// Counts answers to "Did your appeal work?". It keeps totals for each month and nothing about the person:
// no name, claim, IP address or time of the answer. The totals are one private JSON file in Vercel Blob.
import { get, put, BlobPreconditionFailedError } from '@vercel/blob'

const allowed = {
  result: ['paid', 'part', 'no', 'waiting'],
  helped: ['yes', 'some', 'no'],
  reason: ['documents', 'waiting-period', 'room-rent', 'partial-payment', 'unclear', 'none'],
  lang: ['en', 'hi', 'bn']
}
const FILE = 'feedback/totals.json'
const reply = (status, error) => new Response(error ? JSON.stringify({ error }) : null, { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export function parseAnswer(body) {
  if (!body || typeof body !== 'object') return null
  const answer = {}
  for (const [key, values] of Object.entries(allowed)) {
    if (!values.includes(body[key])) return null
    answer[key] = body[key]
  }
  return answer
}
export function addAnswer(totals, answer, month) {
  const m = ((totals.months ??= {})[month] ??= { answers: 0, result: {}, helped: {}, lang: {}, resultByReason: {} })
  const bump = (box, key) => { box[key] = (box[key] || 0) + 1 }
  m.answers++
  bump(m.result, answer.result)
  bump(m.helped, answer.helped)
  bump(m.lang, answer.lang)
  bump(m.resultByReason[answer.reason] ??= {}, answer.result)
  return totals
}

export async function POST(request) {
  const origin = request.headers.get('origin')
  if (origin && URL.parse(origin)?.host !== request.headers.get('host')) return reply(403, 'origin')
  const raw = await request.text()
  if (raw.length > 500) return reply(413, 'too_large')
  let answer = null
  try { answer = parseAnswer(JSON.parse(raw)) } catch {}
  if (!answer) return reply(400, 'invalid')
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) return reply(503, 'not_configured')
  const month = new Date().toISOString().slice(0, 7)
  // Two people can answer at once: write only if the file has not changed since it was read, else try again.
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const current = await get(FILE, { access: 'private', useCache: false })
      const totals = current ? await new Response(current.stream).json() : {}
      await put(FILE, JSON.stringify(addAnswer(totals, answer, month), null, 2), {
        access: 'private', contentType: 'application/json',
        ...(current ? { allowOverwrite: true, ifMatch: current.blob.etag } : {})
      })
      return reply(204)
    } catch (error) {
      const raced = error instanceof BlobPreconditionFailedError || /already exists/i.test(error?.message || '')
      if (!raced) { console.error('feedback', error?.name); return reply(502, 'storage') }
      await new Promise(done => setTimeout(done, 60 + Math.random() * 200))
    }
  }
  return reply(503, 'busy')
}
