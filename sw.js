const CACHE_NAME = 'caasi-v57';
const ASSET_CACHE = 'caasi-assets-v1';
const CORE = [
  './',
  './index.html',
  './parent.html',
  './styles.css?v=57',
  './caasi-assets.js?v=57',
  './caasi-data.js?v=57',
  './caasi-core.js?v=57',
  './caasi-ui.js?v=57',
  './caasi-edition.js?v=57',
  './caasi-redeem.js?v=57',
  './caasi-parent-oura.js?v=57',
  './caasi-adaptive.js?v=57',
  './caasi-parent-tools.js?v=57',
  './manifest.webmanifest',
  './manifest-parent.webmanifest',
  './icon-c-coin.svg',
  './icon-c-coin-parent.svg',
  './c-coin.svg',
  './chad/chad-1.png',
  './chad/chad-2.png',
  './chad/chad-3.png',
  './chad/chad-4.png',
  './chad/chad-5.png',
  './chad/chad-6.png',
  './chad/chad-7.png',
  './chad/chad-8.png',
  './chad/chad-9.png',
  './chad/icon-192.png',
  './chad/icon-512.png',
  './chad/icon-parent-192.png',
  './chad/icon-parent-512.png',
  './chad/farm.png',
  './chad/nest.png',
  './chad/jersey-20.woff2'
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
