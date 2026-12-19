const CACHE_NAME = 'round-merge-v0.9.4';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/rubik-cyrillic.woff2',
  './fonts/rubik-latin.woff2',
  './assets/home/arch-header-v4.webp',
  './assets/home/ui-crest-wing-l.webp',
  './assets/home/ui-crest-wing-r.webp',
  './assets/home/ui-crest-ribbon.webp',
  './assets/home/ui-logo-plaque.webp',
  './assets/home/ui-modal-frame.webp',
  './assets/home/ui-card-frame-prismatic.webp',
  './assets/home/btn-arrow-l.webp',
  './assets/home/btn-arrow-r.webp',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/packs/crystals/bg.webp',
  './assets/packs/crystals/ui/frame-sq.webp',
  './assets/packs/crystals/ui/bar-evo.webp',
  './assets/packs/crystals/ui/btn-crimson.webp',
  './assets/packs/crystals/ui/btn-gold.webp',
  './assets/packs/crystals/ui/btn-teal.webp',
  './assets/packs/crystals/icons/tier-1.webp',
  './assets/packs/crystals/icons/tier-2.webp',
  './assets/packs/crystals/icons/tier-3.webp',
  './assets/packs/crystals/icons/tier-4.webp',
  './assets/packs/crystals/icons/tier-5.webp',
  './assets/packs/crystals/icons/tier-6.webp',
  './assets/packs/crystals/icons/tier-7.webp',
  './assets/packs/crystals/icons/tier-8.webp',
  './assets/packs/crystals/icons/tier-9.webp',
  './assets/packs/crystals/icons/tier-10.webp',
  './assets/packs/crystals/icons/tier-11.webp',
  './assets/packs/crystals/cards/tier-11.webp',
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
  if (new URL(request.url).pathname.endsWith('/sw.js')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)));
          }
          return response;
        })
        .catch(() => cached || new Response('', { status: 503 }));

      return cached || networkFetch;
    })
  );
});
