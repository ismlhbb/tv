/// <reference lib="webworker" />
declare const self: ServiceWorkerGlobalScope

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', () => {
  self.clients.claim()
})

// Handle offline scenarios by serving cached content
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') {
    return
  }

  // Don't cache stream URLs
  if (event.request.url.includes('.m3u8') || event.request.url.includes('stream')) {
    return
  }

  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request))
      .catch(() => {
        // Offline fallback if needed
        return new Response('Offline', { status: 503 })
      })
  )
})
