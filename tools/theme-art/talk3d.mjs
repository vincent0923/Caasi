#!/usr/bin/env node
// Bundles talk3d.js (Talking Chad) and jump3d.js (the jumping game) into chad/. What both use, three.js and Chad himself, goes into chad/shared3d.js.
// Maintainer tool. Needs a folder with "npm i esbuild three":  NODE_MODULES=/path/to/node_modules node tools/theme-art/talk3d.mjs
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), modules = process.env.NODE_MODULES;
const { build } = createRequire(join(modules, 'x.js'))('esbuild');
await build({ entryPoints: ['talk3d.js', 'jump3d.js'].map((f) => join(here, f)), outdir: join(here, '../../chad'), splitting: true, chunkNames: 'shared3d', bundle: true, minify: true, format: 'esm', target: 'es2020', nodePaths: [modules], legalComments: 'inline', logLevel: 'warning' });
