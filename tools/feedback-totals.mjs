// Shows the counts from "Did your appeal work?". Run from the project folder:
// npx vercel@latest env run -e production --scope gauravjha9038-1640 -- node tools/feedback-totals.mjs
import { get } from '@vercel/blob'
const file = await get('feedback/totals.json', { access: 'private', useCache: false, token: process.env.BLOB_READ_WRITE_TOKEN })
console.log(file ? await new Response(file.stream).text() : 'No answers yet')
