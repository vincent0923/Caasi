#!/usr/bin/env node
// Renders the still pictures of the Chad 3D theme, and the portraits and farm of both Chad themes. Maintainer tool.
// Run scene3d.mjs first. Needs Playwright on NODE_PATH and three.module.js:
//   THREE_MODULE=/path/to/three/build/three.module.js node tools/theme-art/chad-poly.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(join(process.env.NODE_PATH ?? here, 'x.js'))('playwright');
const themes = join(here, '../../themes');
const files = {
  '/': ['text/html', '<script type="importmap">{"imports":{"three":"/three.js"}}</script><script type="module" src="/render.js"></script>'],
  '/three.js': ['text/javascript', readFileSync(process.env.THREE_MODULE)],
  '/render.js': ['text/javascript', readFileSync(join(here, 'chad-poly-render.js'))],
  '/scene3d.js': ['text/javascript', readFileSync(join(themes, 'chad_poly/scene3d.js'))],
  '/scene2d.js': ['text/javascript', readFileSync(join(themes, 'chad/scene3d.js'))],
  '/outfits.js': ['text/javascript', readFileSync(join(here, 'outfits.js'))],
  '/chad-poly-models.js': ['text/javascript', readFileSync(join(here, 'chad-poly-models.js'))],
};
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error(e.message); process.exitCode = 1; });
await page.route('http://art.local/**', (r) => {
  const f = files[new URL(r.request().url()).pathname];
  return f ? r.fulfill({ contentType: f[0], body: f[1] }) : r.fulfill({ status: 404, body: '' });
});
await page.goto('http://art.local/');
await page.waitForFunction(() => window.ready, null, { timeout: 15000 });
const save = (name, url) => writeFileSync(join(themes, name), Buffer.from(url.split(',')[1], 'base64'));
const pictures = [['egg', 1], ['chick', 'chick'], ['noodle', 2], ['cool', 'cool'], ['puff', 3], ['tall', 5], ['runner', 6], ['flyer', 'fly'], ['big', 'big'], ['big', 7, 'party'], ['big', 8, 'santa'], ['big', 'wealth', 'wealth'], ['king', 9]]; // form, file, hat
for (const [n, file, hat] of pictures) save(`chad_poly/form-${file}.webp`, await page.evaluate((a) => window.renderSprite(...a), [n, hat]));
for (const n of ['robot', 'titan', 'diamond', 'hunter', 'kaiju', 'street', 'rock', 'star']) save(`chad_poly/fit-${n}.webp`, await page.evaluate((a) => window.renderSprite('big', '', a), n));
save('chad_poly/nest.webp', await page.evaluate(() => window.renderSprite('nest')));
for (const [id, style, ext] of [['chad_poly', '', 'webp'], ['chad', 'pixel', 'png']]) {
  const pics = await page.evaluate((s) => window.renderLive(s), style);
  pics.slice(7).forEach(([kind, url]) => save(`${id}/thing-${kind}.${ext}`, url));
  pics.slice(0, 7).forEach((url, i) => save(i < 3 ? `${id}/keeper-${i + 1}.${ext}` : i < 6 ? `${id}/aunt-${i - 2}.${ext}` : `${id}/farm.${ext}`, url));
}
await browser.close();
