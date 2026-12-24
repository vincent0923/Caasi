#!/usr/bin/env node
// Bundles scene3d.js and the parts of three.js it uses into both Chad themes. Maintainer tool.
// Needs a folder with "npm i esbuild three":  NODE_MODULES=/path/to/node_modules node tools/theme-art/scene3d.mjs
import { copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), modules = process.env.NODE_MODULES;
const { build } = createRequire(join(modules, 'x.js'))('esbuild');
await build({ entryPoints: [join(here, 'scene3d.js')], outfile: join(here, '../../themes/chad_poly/scene3d.js'), bundle: true, minify: true, format: 'esm', target: 'es2020', nodePaths: [modules], legalComments: 'inline', logLevel: 'warning' });
copyFileSync(join(here, '../../themes/chad_poly/scene3d.js'), join(here, '../../themes/chad/scene3d.js'));
