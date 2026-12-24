'use strict';
/* Theme loader. Themes are data in themes/<id>/ (theme.json, theme.css, images), not part of the app version:
   publishing a changed themes/ folder reaches every device without an app update. Format: themes/README.md. */
(function () {
  const STORE_KEY = 'caasi_themes_v1'; // last downloaded themes, so the app starts with them at once and offline
  const FORMAT = 1;
  const CHECK_MS = 10 * 60000;
  const DEFAULT_LEVELS = [0, 5, 15];
  let packs = []; // [{ id, rev, def, css }] in display order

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
    const s = def.scene, okFrames = (f) => f && Array.isArray(f.walk) && Object.values(f).every((x) => Array.isArray(x) && x.length === 2);
    return Boolean(s && okFrames(s.heroFrames) && isText(s.cage) && s.props && isText(s.props.img) && Array.isArray(s.props.names) && def.forms.every((f) => isText(f.move))
      && s.keeper && s.keeper.caught && [s.keeper.caught.sayEn, s.keeper.caught.sayZh].every(isText) && [s.keeper.caught.linesEn, s.keeper.caught.linesZh].every((l) => Array.isArray(l) && l.length) && Array.isArray(s.keeper.stages) && s.keeper.stages.length === 3
      && s.keeper.stages.every((k) => k && okFrames(k.frames) && [k.img, k.portrait, k.nameEn, k.nameZh, k.sayEn, k.sayZh].every(isText) && [k.linesEn, k.linesZh].every((l) => Array.isArray(l) && l.length)));
  }
  const fileUrl = (pack, name) => `./themes/${pack.id}/${name}?r=${pack.rev}`;
  // "asset:name" is an image of the old bundle (caasi-assets.js); anything else is a file next to theme.json
  function imageUrl(pack, ref) {
    if (!ref) return '';
    return ref.startsWith('asset:') ? ASSET_URI(ref.slice(6)) : fileUrl(pack, ref.replace(/^\.\//, ''));
  }

  function rebuild() {
    const list = packs.some((p) => p.id === 'nintendo') ? packs : [...packs, { id: 'nintendo', rev: '0', def: BASE_THEME, css: '' }];
    Object.keys(THEMES).forEach((id) => delete THEMES[id]);
    list.forEach(({ id, def }) => {
      THEMES[id] = Object.assign({}, def, {
        scene: hasScene(def) ? JSON.parse(JSON.stringify(def.scene)) : null,
        ownLevels: def.forms.some((f) => f.level !== undefined),
        forms: def.forms.map((f, i) => Object.assign({ gearEn: '', gearZh: '' }, f, { tier: i + 1, level: f.level ?? DEFAULT_LEVELS[i] }))
      });
    });
    window.resolveThemeImages();
  }
  window.resolveThemeImages = function () {
    Object.values(THEMES).forEach((th) => {
      const pack = packs.find((p) => p.id === th.id) || { id: th.id, rev: '0', def: BASE_THEME };
      th.forms.forEach((f, i) => { f.img = imageUrl(pack, pack.def.forms[i].img); f.move = imageUrl(pack, pack.def.forms[i].move); });
      if (th.scene) {
        const src = pack.def.scene;
        th.scene.cage = imageUrl(pack, src.cage);
        th.scene.props.img = imageUrl(pack, src.props.img);
        th.scene.keeper.stages.forEach((k, i) => { k.img = imageUrl(pack, src.keeper.stages[i].img); k.portrait = imageUrl(pack, src.keeper.stages[i].portrait); });
      }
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
    if (pack) [...THEMES[id].forms.flatMap((f) => [f.img, f.move]), THEMES[id].chestImg, ...(sc ? [sc.cage, sc.props.img, ...sc.keeper.stages.flatMap((k) => [k.img, k.portrait])] : [])].forEach((src) => { if (src && !src.startsWith('data:')) new Image().src = src; });
  };

  async function load(entry) {
    const old = packs.find((p) => p.id === entry.id);
    if (old && old.rev === entry.rev) return old;
    try {
      const [j, c] = await Promise.all(['theme.json', 'theme.css'].map((n) => fetch(fileUrl(entry, n))));
      if (!j.ok || !c.ok) return old;
      const def = await j.json();
      return isUsable(def, entry.id) ? { id: entry.id, rev: entry.rev, def, css: await c.text() } : old;
    } catch (e) { return old; }
  }
  let running = null;
  async function check() {
    try {
      const res = await fetch('./themes/index.json', { cache: 'no-cache' });
      if (!res.ok) return false;
      const index = await res.json();
      if (index.format !== FORMAT || !Array.isArray(index.themes)) return false;
      const entries = index.themes.filter((t) => t && /^[a-z0-9_]{1,40}$/.test(t.id) && /^[a-z0-9]{1,40}$/.test(t.rev));
      const next = (await Promise.all(entries.map(load))).filter(Boolean);
      const key = (l) => l.map((p) => `${p.id}@${p.rev}`).join();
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
