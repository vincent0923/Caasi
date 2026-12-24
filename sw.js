const CACHE_NAME = 'caasi-v63';
const ASSET_CACHE = 'caasi-assets-v1';
const THEME_CACHE = 'caasi-themes-v1'; // themes have their own versions and survive app updates
const CORE = [
  './',
  './index.html',
  './parent.html',
  './styles.css?v=63',
  './vendor.css?v=63',
  './caasi-vendor.js?v=63',
  './caasi-assets.js?v=63',
  './caasi-data.js?v=63',
  './caasi-sound.js?v=63',
  './caasi-themes.js?v=63',
  './caasi-core.js?v=63',
  './caasi-ui.js?v=63',
  './caasi-edition.js?v=63',
  './caasi-redeem.js?v=63',
  './caasi-parent-oura.js?v=63',
  './caasi-adaptive.js?v=63',
  './caasi-keeper.js?v=63',
  './caasi-weather.js?v=63',
  './caasi-kid.js?v=63',
  './caasi-parent-tools.js?v=63',
  './manifest.webmanifest',
  './manifest-parent.webmanifest',
  './icon-c-coin.svg',
  './icon-c-coin-parent.svg',
  './c-coin.svg',
  './chad/icon-192.png',
  './chad/icon-512.png',
  './chad/icon-parent-192.png',
  './chad/icon-parent-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![CACHE_NAME, ASSET_CACHE, THEME_CACHE].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// Theme files carry their revision in ?r=, so a cached one never goes stale. index.json lists the revisions.
async function themeFile(request, url) {
  const cache = await caches.open(THEME_CACHE);
  if (url.searchParams.has('r')) {
    const hit = await cache.match(request);
    if (hit) return hit;
  }
  try {
    const res = await fetch(request);
    if (res.ok) {
      const old = (await cache.keys()).filter((k) => k.url !== url.href && new URL(k.url).pathname === url.pathname);
      await Promise.all([cache.put(request, res.clone()), ...old.map((k) => cache.delete(k))]);
    }
    return res;
  } catch (err) {
    // Offline: an older revision is better than nothing
    return (await cache.match(request, { ignoreSearch: true })) || Response.error();
  }
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/themes/')) { e.respondWith(themeFile(e.request, url)); return; }
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
