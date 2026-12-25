#!/usr/bin/env node
// Release helper (no dependencies). Not loaded by the app.
//   node tools/release.mjs check      verify versions, JS syntax, JSON, SW file list
//   node tools/release.mjs bump 55    rewrite every version marker to v55, then check
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkThemes } from './themes.mjs';
import { checkVendor } from './vendor.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(root, f), 'utf8');

const ASSET = [/(\.(?:js|css)\?v=)(\d+)/g, 'asset ?v='];
const MARKERS = {
  'sw.js': [ASSET, [/(CACHE_NAME = 'caasi-v)(\d+)/g, 'CACHE_NAME']],
  'index.html': [ASSET],
  'parent.html': [ASSET],
  'caasi-edition.js': [[/(APP_VER = 'v)(\d+)/g, 'APP_VER']],
};

function bump(next) {
  for (const [file, markers] of Object.entries(MARKERS)) {
    let text = read(file);
    for (const [re] of markers) text = text.replace(re, `$1${next}`);
    writeFileSync(join(root, file), text);
  }
  console.log(`Bumped all version markers to v${next}. Add a CHANGELOG.md entry.`);
}

function check() {
  const errors = [];
  const version = read('sw.js').match(/CACHE_NAME = 'caasi-v(\d+)'/)?.[1];
  if (!version) errors.push('sw.js: CACHE_NAME not found');

  for (const [file, markers] of Object.entries(MARKERS)) {
    const text = read(file);
    for (const [re, label] of markers) {
      const found = [...text.matchAll(re)].map((m) => m[2]);
      if (!found.length) errors.push(`${file}: no ${label} marker found`);
      for (const v of new Set(found)) {
        if (v !== version) errors.push(`${file}: ${label} is v${v}, expected v${version}`);
      }
    }
  }

  const sw = read('sw.js');
  for (const [, path] of sw.matchAll(/'\.\/([^'?]+)(?:\?[^']*)?'/g)) {
    if (!existsSync(join(root, path))) errors.push(`sw.js: precached file missing: ${path}`);
  }
  const modules = readdirSync(root).filter((f) => /^caasi-.*\.js$/.test(f));
  for (const f of modules) {
    if (!sw.includes(`./${f}?`)) errors.push(`sw.js: ${f} is not precached`);
    if (!read('parent.html').includes(`./${f}?`)) errors.push(`parent.html: ${f} is not loaded`);
  }
  for (const f of [...modules, 'sw.js']) {
    try { execFileSync(process.execPath, ['--check', join(root, f)], { stdio: 'pipe' }); }
    catch (e) { errors.push(`${f}: syntax error\n${e.stderr}`); }
  }
  for (const f of readdirSync(root).filter((x) => x.endsWith('.webmanifest'))) {
    try { JSON.parse(read(f)); } catch (e) { errors.push(`${f}: ${e.message}`); }
  }
  // Two apps on one phone: neither may claim the address of the other
  const [kid, parent] = ['manifest.webmanifest', 'manifest-parent.webmanifest'].map((f) => JSON.parse(read(f))), url = (m) => new URL(m.scope, 'https://x/Caasi/').href;
  if (kid.id === parent.id || url(parent).startsWith(url(kid)) || url(kid).startsWith(url(parent))) errors.push('the two manifests overlap: phones would take both editions for one app');
  // The family wants the same app on every device, whatever its Reduce Motion setting says
  const styles = readdirSync(join(root, 'themes'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => `themes/${d.name}/theme.css`);
  for (const f of [...modules.filter((x) => x !== 'caasi-vendor.js'), 'styles.css', 'index.html', 'parent.html', ...styles]) if (read(f).includes('prefers-reduced-motion')) errors.push(`${f}: prefers-reduced-motion must not change the app`);
  errors.push(...checkVendor());
  errors.push(...checkThemes().map((e) => `themes/${e}`));
  if (!read('CHANGELOG.md').includes(`## v${version} `)) errors.push(`CHANGELOG.md: no entry for v${version}`);

  if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
  console.log(`✓ v${version}: all checks passed`);
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'bump' && /^\d+$/.test(arg ?? '')) { bump(arg); check(); }
else if (cmd === 'check') check();
else { console.error('Usage: node tools/release.mjs check | bump <number>'); process.exit(2); }
