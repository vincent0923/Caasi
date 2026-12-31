const CACHE_NAME = 'caasi-v91';
const ASSET_CACHE = 'caasi-assets-v1';
const FONT_CACHE = 'caasi-fonts-v1';
const THEME_CACHE = 'caasi-themes-v1'; // themes have their own versions and survive app updates
const CORE = [
  './',
  './index.html',
  './parent.html',
  './src/core/styles.css?v=91',
  './src/core/vendor.css?v=91',
  './src/core/caasi-boot.js?v=91',
  './src/core/caasi-vendor.js?v=91',
  './src/core/caasi-assets.js?v=91',
  './src/core/caasi-data.js?v=91',
  './src/farm/caasi-sound.js?v=91', './src/farm/caasi-music.js?v=91',
  './src/core/caasi-themes.js?v=91',
  './src/core/caasi-core.js?v=91',
  './src/core/caasi-ui.js?v=91',
  './src/core/caasi-edition.js?v=91',
  './src/core/caasi-redeem.js?v=91',
  './src/parent/caasi-parent-oura.js?v=91',
  './src/core/caasi-adaptive.js?v=91',
  './src/farm/caasi-keeper.js?v=91',
  './src/farm/caasi-weather.js?v=91',
  './src/kid/caasi-kid.js?v=91',
  './src/kid/caasi-talk.js?v=91',
  './src/kid/caasi-jump.js?v=91',
  './src/parent/caasi-parent-tools.js?v=91',
  './manifest.webmanifest',
  './manifest-parent.webmanifest',
  './chad/talk3d.js', './chad/jump3d.js', './chad/shared3d.js', './chad/voice/yes.wav', './chad/voice/no.wav', './chad/voice/hello.wav',
  './c-coin.svg',
  './chad/icon-192.png',
  './chad/icon-512.png',
  './chad/icon-parent-192.png',
  './chad/icon-parent-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME), version = CACHE_NAME.replace('caasi-', '');
    await cache.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })));
    // Right after a release the server can still hand out old pages. Then this fails, the old version stays, and the browser tries again.
    for (const u of ['./', './index.html', './parent.html']) if (!(await (await cache.match(u)).text()).includes(`caasi-core.js?${version.replace('v', 'v=')}`)) { await caches.delete(CACHE_NAME); throw new Error(`${u} is not ${version} yet`); }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => ![CACHE_NAME, ASSET_CACHE, THEME_CACHE, FONT_CACHE].includes(k)).map((k) => caches.delete(k))))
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
// The app opens from what is stored on the device, without asking the server first. All files of a version are stored
// together when it is installed, so they always fit. The browser looks for a new sw.js at every start; the new version
// is fetched in the background and the page reloads once (caasi-ui.js).
const files = new Set(CORE.map((u) => new URL(u, self.location.href).href));
async function appFile(request, url) {
  const page = request.mode === 'navigate' || url.pathname.endsWith('.html');
  if (page || files.has(url.href)) {
    const hit = await (await caches.open(CACHE_NAME)).match(request, { ignoreSearch: page });
    if (hit) return hit;
  }
  try {
    const res = await fetch(request, { cache: 'no-cache' });
    if (res.ok) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(page ? url.origin + url.pathname : request, copy)); }
    return res;
  } catch (err) { return (await caches.match(request, { ignoreSearch: page })) || Response.error(); }
}
async function font(request) {
  const cache = await caches.open(FONT_CACHE), hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (['fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname)) { e.respondWith(font(e.request)); return; }
  if (url.origin !== self.location.origin) return;
  e.respondWith(url.pathname.includes('/themes/') ? themeFile(e.request, url) : appFile(e.request, url));
});
