const CACHE_PREFIX = 'round-merge-v';
const CACHE_NAME = CACHE_PREFIX + '1.0.17';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/rubik-cyrillic.woff2',
  './fonts/rubik-latin.woff2',
  './assets/home/arch-header-v4.webp',
  './assets/home/bg-crystals.webp',
  './assets/home/btn-play-emerald.webp',
  './assets/home/btn-secondary-amber.webp',
  './assets/home/btn-secondary-amethyst.webp',
  './assets/home/ico-cards.webp',
  './assets/home/ico-daily.webp',
  './assets/home/ico-goals.webp',
  './assets/home/ico-worlds.webp',
  './assets/home/ico-top-bolt.webp',
  './assets/home/ico-top-coin.webp',
  './assets/home/ico-top-gear.webp',
  './assets/home/ico-top-gift.webp',
  './assets/home/ico-top-palette.webp',
  './assets/home/ico-top-sound.webp',
  './assets/home/ico-top-sound-off.webp',
  './assets/home/ico-top-trophy.webp',
  './assets/home/ico-hud-ad.webp',
  './assets/home/ico-hud-ad-r.webp',
  './assets/home/ico-hud-home.webp',
  './assets/home/ico-hud-restart.webp',
  './assets/home/ico-hud-swap.webp',
  './assets/home/ico-card-rotate3d.webp',
  './assets/home/ico-card-side-arc.webp',
  './assets/home/ico-boost-magnet.webp',
  './assets/home/ico-boost-remove.webp',
  './assets/home/ico-boost-shake.webp',
  './assets/home/ico-boost-upgrade.webp',
  './assets/home/ui-bottom-dock.webp',
  './assets/home/ui-card-frame-pearl.webp',
  './assets/home/ui-card-frame-prismatic.webp',
  './assets/home/ui-crest-wing-l.webp',
  './assets/home/ui-crest-wing-r.webp',
  './assets/home/ui-crest-ribbon.webp',
  './assets/home/ui-goals-frame.webp',
  './assets/home/ui-logo-plaque.webp',
  './assets/home/ui-modal-frame.webp',
  './assets/home/ui-star-off.webp',
  './assets/home/ui-star-on.webp',
  './assets/home/ui-top-bar.webp',
  './fonts/cormorant-garamond-cyrillic-700-normal.woff2',
  './fonts/cormorant-garamond-latin-700-normal.woff2',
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
  './assets/packs/crystals/icons/tier-12.webp',
  './assets/packs/crystals/cards/card-back.webp',
  './assets/packs/crystals/cards/card-back-n.webp',
  './assets/packs/crystals/cards/card-back-pbr.webp',
  './assets/packs/crystals/cards/card-frame.webp',
  './assets/packs/crystals/cards/card-frame-n.webp',
  './assets/packs/crystals/cards/card-frame-pbr.webp',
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
        Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (new URL(request.url).pathname.endsWith('/sw.js')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => {}));
          }
          return response;
        })
        .catch(() => caches.open(CACHE_NAME).then((cache) => cache.match('./index.html')))
    );
    return;
  }

  if (!['script', 'style', 'image', 'font', 'manifest'].includes(request.destination)) return;
  const cached = caches.open(CACHE_NAME).then((cache) => cache.match(request)).catch(() => null);
  const refresh = fetch(request).then((response) => {
    if (response.status === 200) {
      const copy = response.clone();
      event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {}));
    }
    return response;
  }).catch(() => new Response('', { status: 503 }));
  event.waitUntil(refresh);
  event.respondWith(cached.then((hit) => hit || refresh));
});
