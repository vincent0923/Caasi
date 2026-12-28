'use strict';
/* Theme loader. Themes are data in themes/<id>/ (theme.json, theme.css, images), not part of the app version:
   publishing a changed themes/ folder reaches every device without an app update. Format: themes/README.md. */
(function () {
  const STORE_KEY = 'caasi_themes_v1'; // last downloaded themes, so the app starts with them at once and offline
  const FORMAT = 1;
  const CHECK_MS = 10 * 60000;
  const DEFAULT_LEVELS = [0, 5, 15];
  let packs = []; // [{ id, rev, def, css }] in display order
  let listed = null; // ids on the server, null until it has answered
  // Archived themes stay on the server. Only parents see them, until a parent releases one for the family.
  function released() {
    try { return (typeof state === 'undefined' ? JSON.parse(localStorage.getItem('starquest_pwa_state_v11')) : state)?.releasedThemes || []; } catch (e) { return []; }
  }
  const isParent = window.CAASI_APP_EDITION === 'parent';
  /** True for a theme the kid may not use any more, not for one that has not been downloaded yet */
  window.themeIsGone = (id) => Boolean(listed) && !listed.some((t) => t.id === id && (!t.archived || released().includes(id)));
  window.archivedThemes = () => packs.filter((p) => p.archived).map((p) => THEMES[p.id]);
  // A check that is already running does not know the new choice, so one more follows it
  window.refreshThemes = () => { rebuild(); Promise.resolve(running).then(() => window.checkThemes()); };

  const isText = (v) => typeof v === 'string' && v.length > 0;
  // A broken theme must never break the app: it is skipped and the previous copy stays
  function isUsable(def, id) {
    return Boolean(def) && def.id === id && isText(def.name) && isText(def.shortEn) && isText(def.shortZh) && isText(def.emoji)
      && Number.isFinite(def.cost) && isText(def.stageImg) && [def.swatches, def.confetti].every((l) => Array.isArray(l) && l.length >= 3)
      && Array.isArray(def.forms) && def.forms.length > 0 && def.forms.every((f, i) => f && isText(f.img) && isText(f.nameEn) && isText(f.nameZh) && Number.isFinite(f.level ?? DEFAULT_LEVELS[i]))
      && (def.forms[0].level ?? 0) === 0
      && Object.values(def.sounds || {}).every((l) => Array.isArray(l) && l.every((n) => Array.isArray(n) && n.length >= 3))
      && (!def.gift || ['bannerEn', 'bannerZh', 'teaserEn', 'teaserZh', 'noteEn', 'noteZh', 'claimEn', 'claimZh'].every((k) => isText(def.gift[k])));
  }
  // The moving scene is an extra: without a valid one the theme shows its still pictures
  function hasScene(def) {
    const s = def.scene, k = s && s.keeper, lines = (x) => [x.linesEn, x.linesZh].every((l) => Array.isArray(l) && l.length);
    return Boolean(s && isText(s.live) && k && k.caught && [k.caught.sayEn, k.caught.sayZh].every(isText) && lines(k.caught)
      && Array.isArray(k.stages) && k.stages.length === 3 && k.stages.every((x) => x && [x.portrait, x.nameEn, x.nameZh, x.sayEn, x.sayZh].every(isText) && lines(x)));
  }
  const fileUrl = (pack, name) => `./${pack.archived ? 'archive/' : ''}themes/${pack.id}/${name}?r=${pack.rev}`;
  // "asset:name" is an image of the old bundle (caasi-assets.js); anything else is a file next to theme.json
  function imageUrl(pack, ref) {
    if (!ref) return '';
    return ref.startsWith('asset:') ? ASSET_URI(ref.slice(6)) : fileUrl(pack, ref.replace(/^\.\//, ''));
  }

  function rebuild() {
    const list = packs.some((p) => p.id === 'nintendo') ? packs : [...packs, { id: 'nintendo', def: BASE_THEME, hidden: true }], open = released();
    Object.getOwnPropertyNames(THEMES).forEach((id) => delete THEMES[id]);
    list.forEach(({ id, def, hidden, archived }) => {
      // The base theme and the archive can be looked up but are not in the list: the kid cannot see or choose them
      Object.defineProperty(THEMES, id, { configurable: true, writable: true, enumerable: !hidden && (!archived || open.includes(id)), value: Object.assign({}, def, {
        scene: hasScene(def) ? JSON.parse(JSON.stringify(def.scene)) : null,
        ownLevels: def.forms.some((f) => f.level !== undefined),
        forms: def.forms.map((f, i) => Object.assign({ gearEn: '', gearZh: '' }, f, { tier: i + 1, level: f.level ?? DEFAULT_LEVELS[i] }))
      }) });
    });
    window.resolveThemeImages();
  }
  window.resolveThemeImages = function () {
    Object.getOwnPropertyNames(THEMES).map((id) => THEMES[id]).forEach((th) => {
      const pack = packs.find((p) => p.id === th.id) || { id: th.id, rev: '0', def: BASE_THEME };
      th.forms.forEach((f, i) => {
        f.img = imageUrl(pack, pack.def.forms[i].img);
        if (f.hats) f.hats = Object.fromEntries(Object.entries(f.hats).map(([k, v]) => [k, imageUrl(pack, v)]));
      });
      if (th.scene) {
        const src = pack.def.scene;
        th.scene.live = imageUrl(pack, src.live);
        if (src.things) th.scene.things = Object.fromEntries(Object.entries(src.things).map(([k, v]) => [k, imageUrl(pack, v)]));
        th.scene.keeper.stages.forEach((k, i) => { const from = src.keeper.stages[i]; k.portrait = imageUrl(pack, from.portrait); if (from.aunt) k.aunt = imageUrl(pack, from.aunt); });
      }
      if (pack.def.outfits) th.outfits = Object.fromEntries(Object.entries(pack.def.outfits).map(([k, v]) => [k, imageUrl(pack, v)]));
      th.heroImg = th.forms[0].img;
      th.stageImg = imageUrl(pack, pack.def.stageImg);
      th.campImg = imageUrl(pack, pack.def.campImg || pack.def.stageImg);
      th.chestImg = imageUrl(pack, pack.def.chestImg);
    });
  };

  const styleEl = document.head.appendChild(Object.assign(document.createElement('style'), { id: 'caasi-theme-css' }));
  let shown = '';
  window.useThemeStyles = function (id) {
    const pack = packs.find((p) => p.id === id);
    const key = pack ? `${id}@${pack.rev}` : '';
    if (key === shown) return;
    shown = key;
    styleEl.textContent = pack ? pack.css.replace(/url\((["']?)\.\/([^"')]+)\1\)/g, (m, q, name) => `url("${fileUrl(pack, name)}")`) : '';
    // Fetch the other forms too, so the service worker has them for offline use
    const sc = pack && THEMES[id].scene;
    if (pack) [...THEMES[id].forms.flatMap((f) => [f.img, ...Object.values(f.hats || {})]), THEMES[id].chestImg, ...(sc ? sc.keeper.stages.map((k) => k.portrait) : [])].forEach((src) => { if (src && !src.startsWith('data:')) new Image().src = src; });
  };

  async function load(entry) {
    const old = packs.find((p) => p.id === entry.id);
    if (old && old.rev === entry.rev && Boolean(old.archived) === entry.archived) return old;
    try {
      const [j, c] = await Promise.all(['theme.json', 'theme.css'].map((n) => fetch(fileUrl(entry, n))));
      if (!j.ok || !c.ok) return old;
      const def = await j.json();
      return isUsable(def, entry.id) ? { id: entry.id, rev: entry.rev, archived: entry.archived, def, css: await c.text() } : old;
    } catch (e) { return old; }
  }
  let running = null;
  async function check() {
    try {
      const res = await fetch('./themes/index.json', { cache: 'no-cache' });
      if (!res.ok) return false;
      const index = await res.json();
      if (index.format !== FORMAT || !Array.isArray(index.themes)) return false;
      const valid = (l, archived) => (Array.isArray(l) ? l : []).filter((t) => t && /^[a-z0-9_]{1,40}$/.test(t.id) && /^[a-z0-9]{1,40}$/.test(t.rev)).map((t) => ({ id: t.id, rev: t.rev, archived }));
      const all = [...valid(index.themes, false), ...valid(index.archived, true)], entries = all.filter((t) => !t.archived || isParent || released().includes(t.id));
      const next = (await Promise.all(entries.map(load))).filter(Boolean);
      listed = all;
      const key = (l) => l.map((p) => `${p.id}@${p.rev}${p.archived ? 'a' : ''}`).join();
      if (!next.length || key(next) === key(packs)) return false;
      packs = next;
      rebuild();
      try { localStorage.setItem(STORE_KEY, JSON.stringify(packs)); } catch (e) {}
      if (typeof isUserInteractingWithUI === 'function' && isUserInteractingWithUI()) window.__caasiPendingRender = true;
      else if (typeof renderShell === 'function') renderShell();
      return true;
    } catch (e) { return false; }
  }
  window.checkThemes = () => running || (running = check().finally(() => { running = null; }));

  try {
    packs = JSON.parse(localStorage.getItem(STORE_KEY) || '[]').filter((p) => p && isText(p.rev) && typeof p.css === 'string' && isUsable(p.def, p.id));
  } catch (e) { packs = []; }
  rebuild();
  window.checkThemes();
  setInterval(window.checkThemes, CHECK_MS);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') window.checkThemes(); });
})();
