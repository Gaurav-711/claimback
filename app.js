// Starts sw.js on every page, so the site opens offline. install.js has the "Install ClaimBack" prompt.
if ('serviceWorker' in navigator) addEventListener('load', async () => {
  try {
    await navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
    const ready = await navigator.serviceWorker.ready
    const keep = [location.origin + location.pathname, ...performance.getEntriesByType('resource').map(x => x.name)]
    ready.active.postMessage({ keep })
  } catch {}
})
