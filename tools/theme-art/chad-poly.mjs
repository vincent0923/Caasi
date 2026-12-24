#!/usr/bin/env node
// Renders the "Chad Poly" theme art into themes/chad_poly/. Maintainer tool, not used by the app.
// Needs Playwright on NODE_PATH and three.module.js:
//   THREE_MODULE=/path/to/three/build/three.module.js node tools/theme-art/chad-poly.mjs [outDir]
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const { chromium } = createRequire(join(process.env.NODE_PATH ?? here, 'x.js'))('playwright');
const out = process.argv[2] ?? join(here, '../../themes/chad_poly');
const files = {
  '/': ['text/html', '<script type="importmap">{"imports":{"three":"/three.js"}}</script><script type="module" src="/models.js"></script>'],
  '/three.js': ['text/javascript', readFileSync(process.env.THREE_MODULE)],
  '/models.js': ['text/javascript', readFileSync(join(here, 'chad-poly-models.js'))],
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
mkdirSync(out, { recursive: true });
const save = (name, url) => writeFileSync(join(out, name), Buffer.from(url.split(',')[1], 'base64'));
const names = await page.evaluate(() => window.formNames);
for (const [i, n] of names.entries()) save(`form-${i + 1}.webp`, await page.evaluate((x) => window.renderSprite(x), n));
save('nest.webp', await page.evaluate(() => window.renderSprite('nest')));
for (const n of [1, 2, 3]) save(`keeper-${n}-still.webp`, await page.evaluate((i) => window.renderSprite(`keeper-${i}`), n));
save('cage.webp', await page.evaluate(() => window.renderSprite('cage')));
save('props.webp', await page.evaluate(() => window.renderProps()));
// Animation strips. The frame numbers are listed under "scene" in theme.json.
const strip = (file, name, acts) => page.evaluate(([n, a]) => window.renderStrip(n, a), [name, acts]).then((url) => save(file, url));
for (const [i, n] of names.entries()) await strip(`move-${i + 1}.webp`, n, [['walk', 6], ['eat', 3], ['happy', 2]]);
await strip('keeper-1.webp', 'keeper-1', [['walk', 6], ['idle', 2], ['feed', 3], ['water', 2], ['pet', 3]]);
await strip('keeper-2.webp', 'keeper-2', [['walk', 6], ['idle', 2], ['drink', 3], ['talk', 2]]);
await strip('keeper-3.webp', 'keeper-3', [['walk', 6], ['idle', 2], ['gloat', 2]]);
save('farm.webp', await page.evaluate(() => window.renderFarm()));
await browser.close();
