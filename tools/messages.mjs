// Shows the messages sent from the Contact page, newest first. Run from the project folder:
// npx vercel@latest env run -e production --scope gauravjha9038-1640 -- node tools/messages.mjs
// To delete one, add: delete <id>
import { list, get, del } from '@vercel/blob'
const token = process.env.BLOB_READ_WRITE_TOKEN, [command, id] = process.argv.slice(2)
if (command === 'delete') {
  if (!/^[\w-]+$/.test(id || '')) throw new Error('Give the id shown next to the message')
  await del(`contact/${id}.json`, { token })
  console.log('Deleted ' + id)
} else {
  let cursor, files = []
  do { const page = await list({ prefix: 'contact/', cursor, token }); files.push(...page.blobs); cursor = page.hasMore ? page.cursor : null } while (cursor)
  files.sort((a, b) => b.uploadedAt - a.uploadedAt)
  console.log(files.length ? files.length + ' message(s)' : 'No messages yet')
  for (const file of files) {
    const found = await get(file.pathname, { access: 'private', token }); if (!found) continue
    const m = await new Response(found.stream).json()
    console.log(`\n${file.pathname.slice(8, -5)}  [${m.topic}, ${m.lang}]\n${m.message}`)
  }
}
