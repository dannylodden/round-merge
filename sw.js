const CACHE_NAME = 'round-merge-v0.3.8';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/apple-touch-icon.png',
  './assets/ui/bg-omniheroes.webp',
  './assets/ui/frame-sq.webp',
  './assets/ui/bar-evo.webp',
  './assets/ui/btn-crimson.webp',
  './assets/ui/btn-gold.webp',
  './assets/ui/btn-teal.webp',
  './assets/tiers-royal/tier-1.webp',
  './assets/tiers-royal/tier-2.webp',
  './assets/tiers-royal/tier-3.webp',
  './assets/tiers-royal/tier-4.webp',
  './assets/tiers-royal/tier-5.webp',
  './assets/tiers-royal/tier-6.webp',
  './assets/tiers-royal/tier-7.webp',
  './assets/tiers-royal/tier-8.webp',
  './assets/tiers-royal/tier-9.webp',
  './assets/tiers-royal/tier-10.webp',
  './assets/tiers-royal/tier-11.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith('http')) return;
  if (request.url.endsWith('/sw.js')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html') || caches.match('./'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && (response.status === 200 || response.type === 'opaque')) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
