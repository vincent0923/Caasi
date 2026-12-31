// Runs before Claude edits a file or runs a command. Exit code 2 stops it and shows the reason.
// 1. Generated files are not edited by hand.  2. `main` is live: no forced push, and no push that fails the release check.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const stop = (why) => { console.error(why); process.exit(2); };
const GENERATED = {
  'src/core/vendor.css': 'node tools/vendor.mjs', 'src/core/caasi-vendor.js': 'node tools/vendor.mjs', 'themes/index.json': 'node tools/themes.mjs build',
  ...Object.fromEntries(['talk3d', 'jump3d', 'shared3d'].map((f) => [`chad/${f}.js`, 'node tools/theme-art/talk3d.mjs'])), 'themes/chad/scene3d.js': 'node tools/theme-art/scene3d.mjs', 'themes/chad_poly/scene3d.js': 'node tools/theme-art/scene3d.mjs',
};
let call; try { call = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const { file_path: file, command = '' } = call.tool_input || {};

if (file) { const how = GENERATED[relative(root, file)]; if (how) stop(`This file is generated. Change its source, then run: ${how}`); }

for (const [push] of command.matchAll(/\bgit\s+(?:-C\s+\S+\s+)?push\b[^;&|\n]*/g)) {
  const branch = () => { try { return execFileSync('git', ['branch', '--show-current'], { cwd: root, encoding: 'utf8' }).trim(); } catch { return ''; } };
  const words = push.split(/\s+/).slice(push.split(/\s+/).indexOf('push') + 1), names = words.filter((w) => !w.startsWith('-')).slice(1);
  const live = words.includes('--all') || words.includes('--mirror') || (names.length ? names.some((n) => /(^|[:/+])main$/.test(n) || (n === 'HEAD' && branch() === 'main')) : branch() === 'main');
  if (!live) continue;
  if (words.some((w) => /^(--force|-f$|--mirror$|--delete$|-d$|\+|:)/.test(w))) stop('main is live and its history must stay (the app loads images from commit 442df65): no forced push, no deleting.');
  try { execFileSync(process.execPath, ['tools/release.mjs', 'check'], { cwd: root, stdio: 'pipe' }); } catch (e) { stop(`main is live, and the release check fails:\n${e.stderr}`); }
}
