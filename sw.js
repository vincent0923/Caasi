const CACHE_NAME = 'caasi-v55';
const ASSET_CACHE = 'caasi-assets-v1';
const CORE = [
  './',
  './index.html',
  './parent.html',
  './styles.css?v=55',
  './caasi-assets.js?v=55',
  './caasi-data.js?v=55',
  './caasi-core.js?v=55',
  './caasi-ui.js?v=55',
  './caasi-edition.js?v=55',
  './caasi-redeem.js?v=55',
  './caasi-parent-oura.js?v=55',
  './caasi-adaptive.js?v=55',
  './manifest.webmanifest',
  './manifest-parent.webmanifest',
  './icon-c-coin.svg',
  './icon-c-coin-parent.svg',
  './c-coin.svg'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== ASSET_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
