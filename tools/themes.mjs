#!/usr/bin/env node
// Theme publisher helper (no dependencies). Not loaded by the app.
//   node tools/themes.mjs build    recalculate revisions in themes/index.json after changing any theme
//   node tools/themes.mjs check    verify every theme and that index.json is up to date
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../themes'), archive = join(root, '../archive/themes');
const indexFile = join(root, 'index.json');
const SOUNDS = ['tap', 'submit', 'coin', 'fanfare', 'redeem', 'error', 'evolve'];
const readIndex = () => (existsSync(indexFile) ? JSON.parse(readFileSync(indexFile, 'utf8')) : { format: 1, themes: [] });
const folders = (base = root) => (existsSync(base) ? readdirSync(base).filter((f) => statSync(join(base, f)).isDirectory()).sort() : []);

function rev(id, base = root) {
  const h = createHash('sha256');
  for (const f of readdirSync(join(base, id)).sort()) h.update(f).update(readFileSync(join(base, id, f)));
  return h.digest('hex').slice(0, 12);
}

export function checkThemes() {
  const errors = [];
  const { themes, archived = [] } = readIndex();
  const listed = [...themes, ...archived.map((t) => ({ ...t, base: archive }))];
  for (const id of [...folders(), ...folders(archive)]) if (!listed.some((t) => t.id === id)) errors.push(`${id}: not in index.json, run "node tools/themes.mjs build"`);
  for (const t of listed) {
    const dir = join(t.base ?? root, t.id);
    const err = (m) => errors.push(`${t.id}: ${m}`);
    if (!/^[a-z0-9_]{1,40}$/.test(t.id)) err('the id may only use a-z, 0-9 and _');
    if (!existsSync(join(dir, 'theme.json')) || !existsSync(join(dir, 'theme.css'))) { err('theme.json or theme.css is missing'); continue; }
    if (t.rev !== rev(t.id, t.base)) err('changed since the last build, run "node tools/themes.mjs build"');
    let def;
    try { def = JSON.parse(readFileSync(join(dir, 'theme.json'), 'utf8')); } catch (e) { err(e.message); continue; }
    if (def.id !== t.id) err(`theme.json has id "${def.id}"`);
    for (const k of ['name', 'shortEn', 'shortZh', 'emoji', 'stageImg']) if (!def[k] || typeof def[k] !== 'string') err(`"${k}" is missing`);
    if (!Number.isFinite(def.cost) || def.cost < 0) err('"cost" must be a number');
    for (const k of ['swatches', 'confetti']) if (!Array.isArray(def[k]) || def[k].length < 3 || def[k].some((c) => !/^#[0-9a-f]{6}$/i.test(c))) err(`"${k}" needs at least 3 #RRGGBB colours`);
    const forms = Array.isArray(def.forms) ? def.forms : [];
    if (!forms.length || forms.length > 12) err('"forms" needs 1 to 12 entries');
    const levels = forms.map((f, i) => f.level ?? [0, 5, 15][i]);
    if (levels.some((l, i) => !Number.isInteger(l) || l > 99 || (i ? l <= levels[i - 1] : l !== 0))) err(`form levels must start at 0 and rise: ${levels}`);
    forms.forEach((f, i) => { for (const k of ['img', 'nameEn', 'nameZh']) if (!f[k]) err(`form ${i + 1}: "${k}" is missing`); });
    for (const [f, b] of Object.entries(def.beaks ?? {})) if (!existsSync(join(dir, f)) || !Array.isArray(b) || b.length !== 3 || b.some((n) => !(n > 0 && n < 1))) err(`beaks: "${f}" must be a picture of the theme with [x, y, width] between 0 and 1`);
    if (def.gift) for (const k of ['bannerEn', 'bannerZh', 'teaserEn', 'teaserZh', 'noteEn', 'noteZh', 'claimEn', 'claimZh']) if (!def.gift[k]) err(`gift: "${k}" is missing`);
    for (const [k, notes] of Object.entries(def.sounds ?? {})) {
      if (!SOUNDS.includes(k)) err(`unknown sound "${k}"`);
      if (!Array.isArray(notes) || notes.some((n) => !Array.isArray(n) || n.length < 3 || !(n[0] > 0) || !(n[2] > 0))) err(`sound "${k}": notes are [frequency, start, duration, wave, volume, slideTo]`);
    }
    const css = readFileSync(join(dir, 'theme.css'), 'utf8');
    const sc = def.scene;
    if (sc) {
      if (!sc.live) err('scene: "live" is missing');
      if (sc.keeper?.stages?.length !== 3) err('scene: the keeper needs 3 stages');
      for (const [i, k] of (sc.keeper?.stages ?? []).entries()) for (const f of ['portrait', 'nameEn', 'nameZh', 'sayEn', 'sayZh', 'linesEn', 'linesZh']) if (!k[f]?.length) err(`scene: stage ${i + 1}: "${f}" is missing`);
      for (const f of ['sayEn', 'sayZh', 'linesEn', 'linesZh']) if (!sc.keeper?.caught?.[f]?.length) err(`scene: caught."${f}" is missing`);
    }
    const files = [sc?.live, ...Object.values(sc?.things ?? {}), ...(sc?.keeper?.stages ?? []).flatMap((k) => [k.portrait, k.aunt].filter(Boolean)), def.stageImg, def.campImg, def.chestImg, ...forms.flatMap((f) => [f.img, ...Object.values(f.hats ?? {})]), ...Object.values(def.outfits ?? {}), ...[...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:'))];
    for (const f of files) {
      if (!f || f.startsWith('asset:')) continue;
      if (/^(https?:|\/)|\.\./.test(f) || !existsSync(join(dir, f))) err(`file not in the theme folder: ${f}`);
    }
    for (const [, sel] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\[data-theme="(\w+)"\]/g)) if (sel !== t.id) err(`theme.css styles another theme: ${sel}`);
    const size = readdirSync(dir).reduce((n, f) => n + statSync(join(dir, f)).size, 0);
    if (size > 2e6) err(`${(size / 1e6).toFixed(1)} MB; keep a theme below 2 MB`);
  }
  return errors;
}

const cmd = process.argv[1] === fileURLToPath(import.meta.url) ? process.argv[2] : null;
if (cmd === 'build') {
  const order = readIndex().themes.map((t) => t.id).filter((id) => existsSync(join(root, id)));
  const ids = [...order, ...folders().filter((id) => !order.includes(id))];
  writeFileSync(indexFile, `${JSON.stringify({ format: 1, themes: ids.map((id) => ({ id, rev: rev(id) })), archived: folders(archive).map((id) => ({ id, rev: rev(id, archive) })) }, null, 2)}\n`);
}
if (cmd === 'build' || cmd === 'check') {
  const errors = checkThemes();
  if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
  console.log(`✓ ${readIndex().themes.length} themes: all checks passed`);
} else if (process.argv[1] === fileURLToPath(import.meta.url)) { console.error('Usage: node tools/themes.mjs build | check'); process.exit(2); }
