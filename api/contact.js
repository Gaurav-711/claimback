// Saves a message from the Contact page as one private file in Vercel Blob, deleted automatically after 60 days.
// No name, email or IP address is saved. Read the messages with tools/messages.mjs.
import { put } from '@vercel/blob'

const TOPICS = ['mistake', 'language', 'broken', 'idea'], LANGS = ['en', 'hi', 'bn'], MAX = 2000
const reply = (status, error) => new Response(error ? JSON.stringify({ error }) : null, { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

// Slows down spam, which could use up the free storage allowance. Held in memory only, so it is a brake, not a wall.
const HOUR = 3600000, recent = new Map()
function tooMany(key, limit) {
  const now = Date.now(), times = (recent.get(key) || []).filter(t => now - t < HOUR)
  if (times.length >= limit) return true
  if (recent.size > 1000) recent.clear()
  recent.set(key, [...times, now])
  return false
}

export function parseMessage(body) {
  if (!body || typeof body !== 'object' || typeof body.message !== 'string') return null
  // Keeps line breaks and removes other control characters, so a message cannot disturb the terminal it is read in.
  const message = body.message.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g, ' ').trim()
  if (!message || message.length > MAX || !TOPICS.includes(body.topic) || !LANGS.includes(body.lang)) return null
  return { topic: body.topic, lang: body.lang, message }
}

export async function POST(request) {
  const origin = request.headers.get('origin')
  if (origin && URL.parse(origin)?.host !== request.headers.get('host')) return reply(403, 'origin')
  const raw = await request.text()
  if (raw.length > 15000) return reply(413, 'too_large')
  let body = null
  try { body = JSON.parse(raw) } catch {}
  if (body?.website) return reply(204) // a hidden field that only bots fill in
  const message = parseMessage(body)
  if (!message) return reply(400, 'invalid')
  if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) return reply(503, 'not_configured')
  if (tooMany('from ' + (request.headers.get('x-real-ip') || 'unknown'), 5) || tooMany('all', 40)) return reply(429, 'busy')
  const date = new Date().toISOString().slice(0, 10)
  try {
    await put(`contact/${date}-${crypto.randomUUID().slice(0, 8)}.json`, JSON.stringify({ date, ...message }), { access: 'private', contentType: 'application/json', ttlDays: 60 })
    return reply(204)
  } catch (error) {
    console.error('contact', error?.name)
    return reply(502, 'storage')
  }
}
