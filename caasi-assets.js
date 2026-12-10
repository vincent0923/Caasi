'use strict';
(function () {
  const ASSET_CACHE = 'caasi-assets-v1';
  const ASSET_KEY = './caasi-assets-bundle.json';
  const SOURCE_URL = 'https://raw.githubusercontent.com/vincent0923/Caasi/442df6533adceb90f7e8eb070b90b059b2a91eae/index.html';

  window.__CAASI_ASSETS__ = window.__CAASI_ASSETS__ || {};

  function applyBundle(bundle) {
    if (!bundle || typeof bundle !== 'object') return;
    Object.assign(window.__CAASI_ASSETS__, bundle);
    if (typeof window.__onCaasiAssetsReady === 'function') {
      window.__onCaasiAssetsReady(window.__CAASI_ASSETS__);
    }
  }

  async function hydrateFromCacheOrRemote() {
    try {
      if (typeof caches !== 'undefined') {
        const cache = await caches.open(ASSET_CACHE);
        const cached = await cache.match(ASSET_KEY);
        if (cached) {
          const data = await cached.json();
          if (data && Object.keys(data).length >= 32) {
            applyBundle(data);
            return;
          }
        }
      }
    } catch (e) {}

    try {
      const res = await fetch(SOURCE_URL, { mode: 'cors', cache: 'force-cache' });
      if (!res.ok) return;
      const html = await res.text();
      const m = html.match(/<script type="application\/json" id="caasi-asset-bundle">([\s\S]*?)<\/script>/);
      if (!m || !m[1]) return;
      const jsonText = m[1].trim();
      const bundle = JSON.parse(jsonText);
      if (typeof caches !== 'undefined') {
        try {
          const cache = await caches.open(ASSET_CACHE);
          await cache.put(ASSET_KEY, new Response(jsonText, { headers: { 'Content-Type': 'application/json' } }));
        } catch (e) {}
      }
      applyBundle(bundle);
    } catch (e) {
      console.warn('Caasi asset hydrate deferred:', e);
    }
  }

  window.__caasiAssetsPromise = hydrateFromCacheOrRemote();

  // Auto-load Dual-Edition Controller & Auto-Version-Refresh module on Kid Edition (parent.html loads it sequentially)
  if (window.CAASI_APP_EDITION !== 'parent') {
    function loadEditionController() {
      if (window.__CAASI_EDITION_LOADED__ || document.querySelector('script[src*="caasi-edition.js"]')) return;
      const s = document.createElement('script');
      s.src = './caasi-edition.js?v=43';
      s.onload = function () {
        if (window.__CAASI_REDEEM_V40_LOADED__ || document.querySelector('script[src*="caasi-redeem.js"]')) return;
        const r = document.createElement('script');
        r.src = './caasi-redeem.js?v=43';
        document.body.appendChild(r);
      };
      document.body.appendChild(s);
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', loadEditionController);
    } else {
      loadEditionController();
    }
  }
})();
