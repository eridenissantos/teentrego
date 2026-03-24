const CACHE_NAME = "entregas-v3" // 🔥 MUDE SEMPRE QUE ATUALIZAR

const urlsToCache = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js"
]

// instala e ativa imediatamente
self.addEventListener("install", e => {
  self.skipWaiting()

  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache)
    })
  )
})

// ativa e limpa cache antigo
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key)
          }
        })
      )
    })
  )

  self.clients.claim() // 🔥 controla o app imediatamente
})

// network first (sempre tenta atualizar)
self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request)
      .then(response => {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(e.request, response.clone())
          return response
        })
      })
      .catch(() => caches.match(e.request))
  )
})