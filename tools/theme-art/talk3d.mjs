#!/usr/bin/env node
// Bundles talk3d.js (Talking Chad) and the parts of three.js it uses into chad/talk3d.js. Maintainer tool.
// Needs a folder with "npm i esbuild three":  NODE_MODULES=/path/to/node_modules node tools/theme-art/talk3d.mjs
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), modules = process.env.NODE_MODULES;
const { build } = createRequire(join(modules, 'x.js'))('esbuild');
await build({ entryPoints: [join(here, 'talk3d.js')], outfile: join(here, '../../chad/talk3d.js'), bundle: true, minify: true, format: 'esm', target: 'es2020', nodePaths: [modules], legalComments: 'inline', logLevel: 'warning' });
