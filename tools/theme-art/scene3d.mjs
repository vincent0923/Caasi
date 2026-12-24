#!/usr/bin/env node
// Bundles scene3d.js and the parts of three.js it uses into both Chad themes: once for the 3D picture, once
// with the sprites of pixel/ (run pixel/draw.py after changing those). Maintainer tool.
// Needs a folder with "npm i esbuild three":  NODE_MODULES=/path/to/node_modules node tools/theme-art/scene3d.mjs
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), modules = process.env.NODE_MODULES;
const { build } = createRequire(join(modules, 'x.js'))('esbuild');
// The pixel theme needs only the mathematics of three.js, not the renderer
const core = { name: 'core', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: join(modules, 'three/build/three.core.js') })); } };
for (const [id, flat] of [['chad_poly', false], ['chad', true]]) await build({ entryPoints: [join(here, 'scene3d.js')], outfile: join(here, `../../themes/${id}/scene3d.js`), define: { FLAT: String(flat) }, plugins: flat ? [core] : [], loader: { '.png': flat ? 'dataurl' : 'empty', '.json': flat ? 'json' : 'empty' }, bundle: true, minify: true, format: 'esm', target: 'es2020', nodePaths: [modules], legalComments: 'inline', logLevel: 'warning' });
