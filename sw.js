// Lets ClaimBack open offline and on weak internet. It keeps copies of the site's own pages, scripts,
// pictures and fonts, and nothing else: /api/ and uploads always go straight to the network.
// Pages and scripts come from the network first, so a new deploy shows up on the next visit with no
// version number to change here. The saved copy is used only when the network fails or is too slow.
const CACHE = 'claimback-1'
const SLOW = 4000
const keyOf = url => url.origin + url.pathname // never keep what follows "?"
const isOurs = url => url.origin === location.origin && !/^\/(api|_vercel|tools)\//.test(url.pathname) && url.pathname !== '/sw.js'
const isArt = path => /\.(webp|png|svg|woff2?)$/.test(path)
let weakUntil = 0 // after a page had to come from the cache, its scripts come from there too

async function store(key, response) {
  if (response.ok && response.type === 'basic' && !response.redirected) await (await caches.open(CACHE)).put(key, response.clone())
  else if (response.status === 404 || response.status === 410) await (await caches.open(CACHE)).delete(key)
  return response
}
const saved = key => caches.open(CACHE).then(cache => cache.match(key))
const download = async key => store(key, await fetch(key, { cache: 'no-cache' }))

self.addEventListener('install', event => event.waitUntil((async () => {
  const files = new Set()
  for (const page of ['/', '/contact/']) {
    const response = await download(location.origin + page)
    if (!response.ok) throw new Error(page + ' ' + response.status)
    for (const [, file] of (await response.text()).matchAll(/(?:src|href)="([^":]+\.(?:js|css|svg|woff|png|webmanifest))"/g)) {
      const url = new URL(file, location.origin + page)
      if (isOurs(url)) files.add(keyOf(url))
    }
  }
  await Promise.all([...files].map(async key => { const r = await download(key); if (!r.ok) throw new Error(key + ' ' + r.status) }))
  await self.skipWaiting()
})()))

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name !== CACHE) await caches.delete(name)
  await self.clients.claim()
})()))

// app.js lists what the page has loaded, so the first visit is already enough to work offline.
// The guide pages come from the sitemap.
self.addEventListener('message', event => {
  if (!Array.isArray(event.data?.keep)) return
  event.waitUntil((async () => {
    const urls = event.data.keep.map(x => new URL(x, location.origin))
    try {
      const map = await (await fetch('/sitemap.xml')).text()
      for (const [, loc] of map.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(new URL(new URL(loc).pathname, location.origin))
    } catch {}
    for (const key of new Set(urls.filter(isOurs).map(keyOf))) if (!await saved(key)) await download(key).catch(() => {})
  })())
})

async function networkFirst(event, key) {
  const copy = await saved(key)
  if (copy && Date.now() < weakUntil) return copy
  const network = fetch(event.request).then(response => store(key, response))
  if (!copy) return network
  event.waitUntil(network.catch(() => {}))
  let timer
  const slow = new Promise(done => { timer = setTimeout(done, SLOW) })
  const response = await Promise.race([network.catch(() => {}), slow])
  clearTimeout(timer)
  if (response && response.status < 500) return response
  weakUntil = Date.now() + 15000
  return copy
}
async function copyFirst(event, key) {
  const copy = await saved(key)
  const network = fetch(event.request).then(response => store(key, response))
  if (!copy) return network
  event.waitUntil(network.catch(() => {}))
  return copy
}
self.addEventListener('fetch', event => {
  const { request } = event, url = new URL(request.url)
  if (request.method !== 'GET' || !isOurs(url) || request.headers.has('range')) return
  const key = keyOf(url)
  // A page with no copy, opened with no connection, leads to the home page.
  if (request.mode === 'navigate') event.respondWith(networkFirst(event, key).catch(async error => {
    if (url.pathname !== '/' && await saved(location.origin + '/')) return Response.redirect('/')
    throw error
  }))
  else event.respondWith(isArt(url.pathname) ? copyFirst(event, key) : networkFirst(event, key))
})
