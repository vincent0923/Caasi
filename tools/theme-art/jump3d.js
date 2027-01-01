// The jumping game in 3D: Chad hops from tile to tile. Bundled into chad/jump3d.js by talk3d.mjs.
// mount(host, { form, hat, outfit, next(n), on(event, data) }) returns { start(), resume(), hurt(), press(at), release(at), cancel(), need, head(), burst(value), destroy(), lost }.
// next(n) names the n-th tile: { id, small, pays }. A coin floats over a tile that pays. caasi-jump.js decides about coins and makes the sounds, this file knows only the jump.
import * as THREE from 'three';
import { at, ball, box, cone, rod, star, turned } from './chad-poly-models.js';
import { chadModel } from './talk3d.js';

const { sin, cos, abs, min, max, PI, random, exp, sqrt, floor } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const group = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const clamp = (v, a, b) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
const H = 0.9, W = 1.6, R = W / 2; // every tile is this high and wide, so only the distance matters

// ----- The tiles: 20 kinds and the present. The top is flat, that is where he stands. -----
const flat = { jitter: 0, tint: 0.03 }, bump = { jitter: 0.03, tint: 0.07 };
const slab = (w, y0, y1, c, o = flat) => at(box(w, y1 - y0, w, c, o), 0, (y0 + y1) / 2, 0);
const disc = (r, y0, y1, c, o = flat, seg = 18) => turned([[0, y0], [r, y0], [r, y1], [0, y1]], c, seg, o);
const round = (r, y0, y1, bulge, c, seg = 14, o = flat) => turned([[0, y0], [r * (1 - bulge), y0], [r, y0 + (y1 - y0) * 0.3], [r, y0 + (y1 - y0) * 0.7], [r * (1 - bulge), y1], [0, y1]], c, seg, o);
/** Something on the two sides the camera sees: f(group) draws on a wall that looks along +z */
const sides = (f) => [0, -PI / 2].map((r) => { const wall = group(), g = group(wall); wall.position.z = R; f(wall); g.rotation.y = r; return g; });
const dot = (r, x, y, c, z = 0.01) => { const m = at(disc(r, 0, 0.03, c, flat, 14), x, y, z, PI / 2); m.castShadow = false; return m; };
const face = (g, y = 0.5, s = 1) => { for (const x of [-0.24, 0.24]) g.add(dot(0.075 * s, x * s, y, 0x2b2430), dot(0.026 * s, (x - 0.025) * s, y + 0.03 * s, 0xffffff, 0.03), dot(0.07 * s, x * 1.75 * s, y - 0.13 * s, 0xff9db0)); const m = at(ball(0.09 * s, 0.06 * s, 0.03, 0xe8483c, { detail: 1, jitter: 0 }), 0, y - 0.13 * s, 0.01); g.add(m); };
const TILES = {
  hay: () => group(slab(W, 0, H, 0xf2c14b, bump), slab(W + 0.03, 0.2, 0.28, 0xc4483c), slab(W + 0.03, 0.62, 0.7, 0xc4483c), ...sides((g) => { for (let i = 0; i < 9; i++) g.add(at(box(0.3, 0.025, 0.05, i % 2 ? 0xd99a2b : 0xffdd80), ((i * 0.37) % 1.3) - 0.62, 0.08 + ((i * 0.23) % 0.76), 0.01, 0, 0, sin(i * 5) * 0.4)); })),
  crate: () => group(slab(W - 0.1, 0.02, H - 0.02, 0xb9763f), ...[-1, 1].flatMap((s) => [at(box(0.18, H, W, 0xdb9f5e), s * (R - 0.09), H / 2, 0), at(box(W, H, 0.18, 0xdb9f5e), 0, H / 2, s * (R - 0.09))]), slab(W - 0.34, H - 0.06, H, 0xc98a4b), ...sides((g) => g.add(at(box(1.5, 0.15, 0.06, 0xe9b679), 0, H / 2, 0, 0, 0, 0.42)))),
  grass: () => group(slab(W, 0, 0.6, 0x9a6b45, bump), slab(W + 0.06, 0.58, H, 0x77c850), ...sides((g) => { for (let i = 0; i < 5; i++) g.add(at(box(0.16, 0.14 + (i % 3) * 0.07, 0.06, 0x77c850), -0.62 + i * 0.31, 0.54, 0)); g.add(at(box(0.14, 0.1, 0.05, 0xc9a27c), -0.3, 0.2, 0), at(box(0.18, 0.1, 0.05, 0x7a5234), 0.35, 0.3, 0)); })),
  milk: () => group(slab(W, 0, H, 0xffffff), slab(W + 0.02, 0, 0.17, 0x5cb8ea), slab(W + 0.02, 0.78, 0.86, 0x5cb8ea), ...sides((g) => face(g, 0.52, 1.1))),
  barrel: () => group(round(R, 0, H, 0.12, 0xb5733d, 14, bump), ...[0.16, 0.68].map((y) => disc(R * 0.99 + 0.02, y, y + 0.09, 0x59616e)), disc(R * 0.8, H - 0.02, H + 0.025, 0xd29a5f)),
  stump: () => group(disc(R * 0.92, 0, H - 0.04, 0x8a5a3a, { jitter: 0.07, tint: 0.12 }, 12), disc(R * 0.84, H - 0.02, H + 0.01, 0xe9c48f), ...[0.58, 0.3].map((r, i) => disc(R * r, H, H + 0.016 + i * 0.004, i ? 0xe9c48f : 0xcf9f66)), at(rod([0, 0, 0], [0.24, 0.12, 0], 0.1, 0x8a5a3a), -0.1, 0.4, R * 0.85, 0, -PI / 2), at(ball(0.17, 0.12, 0.17, 0x77c850, { detail: 1 }), -R * 0.75, 0.12, 0.55)),
  pumpkin: () => { const g = group(); for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; g.add(at(ball(0.36, 0.45, 0.36, i % 2 ? 0xf58a2c : 0xee7a1c, { detail: 2, jitter: 0 }), cos(a) * 0.46, 0.45, sin(a) * 0.46)); } g.add(disc(0.62, 0.7, H, 0xf9a24c), at(ball(0.2, 0.05, 0.12, 0x5da83e, { detail: 1 }), -0.42, H - 0.02, 0.36)); return g; },
  cheese: () => group(slab(W, 0, H, 0xffd34d), ...sides((g) => [[-0.42, 0.6, 0.15], [0.1, 0.3, 0.19], [0.5, 0.65, 0.12], [-0.5, 0.2, 0.09], [0.56, 0.22, 0.08]].forEach(([x, y, r]) => g.add(dot(r, x, y, 0xe0a21e, 0))))),
  melon: () => { const g = group(round(R, 0, H, 0.14, 0x3f9b46, 20)); for (let i = 0; i < 10; i++) { const a = (i / 10) * PI * 2; g.add(at(box(0.12, 0.72, 0.05, 0x9bd86a), sin(a) * (R - 0.012), H / 2, cos(a) * (R - 0.012), 0, a)); } g.add(disc(R * 0.86, H - 0.02, H + 0.004, 0xf4fbe6), disc(R * 0.78, H, H + 0.014, 0xf2525a)); for (let i = 0; i < 9; i++) g.add(at(ball(0.035, 0.015, 0.055, 0x2b2430, { detail: 1, jitter: 0 }), cos(i * 0.7) * 0.46, H + 0.016, sin(i * 0.7) * 0.46, 0, -i * 0.7 + PI / 2)); return g; },
  drum: () => { const g = group(disc(R * 0.95, 0.05, H - 0.05, 0xe5383b), ...[[0, 0.12], [H - 0.14, H - 0.02]].map(([a, b]) => disc(R, a, b, 0xffc53a)), disc(R * 0.92, H - 0.03, H, 0xfffaf0)); for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; g.add(at(box(0.05, 0.72, 0.04, 0xfffaf0), sin(a) * R * 0.97, H / 2, cos(a) * R * 0.97, 0, a, i % 2 ? 0.45 : -0.45)); } return g; },
  blocks: () => { const g = group(), c = [0xf2525a, 0x4fb4e8, 0xffc93a, 0x7cc65a], q = R / 2; [[-1, 1, 0], [1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([x, z, i]) => { g.add(at(box(R - 0.02, H, R - 0.02, c[i]), x * q, H / 2, z * q)); }); g.add(at(star(0.24, 0xffffff), -q, 0.45, R - 0.03), at(ball(0.2, 0.2, 0.05, 0xffffff, { detail: 1, jitter: 0 }), q, 0.45, R), at(box(0.05, 0.3, 0.3, 0xffffff), -R, 0.45, q, PI / 4), at(cone(0.24, 0.05, 3, 0xffffff, { jitter: 0 }), -R, 0.42, -q, 0, 0, PI / 2)); return g; },
  burger: () => { const g = group(round(R * 0.95, 0, 0.24, 0.1, 0xe39a45, 18), disc(R, 0.24, 0.3, 0x86cf4c, { jitter: 0.07, tint: 0.1 }), disc(R * 0.95, 0.3, 0.46, 0x7a4527, bump), disc(R * 0.97, 0.52, 0.58, 0xf2525a), turned([[0, 0.58], [R * 0.97, 0.58], [R * 0.95, 0.76], [R * 0.76, H], [0, H]], 0xeda94f, 18, flat)); g.add(at(box(1.3, 0.05, 1.3, 0xffcf3f), 0, 0.49, 0, 0, 0.5)); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.7 - (i % 3) * 0.02; g.add(at(ball(0.045, 0.025, 0.03, 0xfff1d0, { detail: 1, jitter: 0 }), cos(a) * r, 0.83, sin(a) * r, 0, -a)); } return g; },
  cake: () => { const g = group(disc(R * 0.98, 0, 0.06, 0xffffff), disc(R * 0.9, 0.06, 0.36, 0xf6cf98), disc(R * 0.91, 0.36, 0.46, 0xffffff), disc(R * 0.9, 0.46, 0.7, 0xf6cf98), disc(R * 0.94, 0.68, H, 0xff9dbb)); for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2; g.add(at(ball(0.13, 0.12 + (i % 3) * 0.05, 0.1, 0xff9dbb, { detail: 1, jitter: 0 }), cos(a) * R * 0.88, 0.67, sin(a) * R * 0.88, 0, -a)); if (i % 2) g.add(at(ball(0.075, 0.075, 0.075, 0xe5383b, { detail: 1, jitter: 0 }), cos(a) * R * 0.8, H + 0.03, sin(a) * R * 0.8)); } return g; },
  mushroom: () => { const g = group(turned([[0, 0], [0.42, 0], [0.32, 0.3], [0.4, 0.5], [0, 0.5]], 0xfff1dc, 12, flat), turned([[0, 0.42], [R * 0.8, 0.42], [R, 0.52], [R * 0.95, 0.74], [R * 0.72, H], [0, H]], 0xe5383b, 16, flat)); for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; g.add(at(ball(0.13, 0.13, 0.05, 0xffffff, { detail: 1, jitter: 0 }), sin(a) * R * 0.95, 0.66, cos(a) * R * 0.95, -0.3, a)); } return g; },
  cube: () => { const g = group(slab(W - 0.04, 0.02, H - 0.02, 0x2b2430)), c = [0xf2525a, 0x3f8fe0, 0xffcf3f, 0x57b84a, 0xff9126, 0xffffff], q = W / 3; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { g.add(at(box(q - 0.07, 0.04, q - 0.07, c[(i * 2 + j * 5 + 1) % 6]), (i - 1) * q, H - 0.02, (j - 1) * q)); const h = H / 3; for (const [n, r] of [[0, 0], [3, -PI / 2]]) { const m = group(at(box(q - 0.07, h - 0.05, 0.04, c[(i * 5 + j * 2 + n) % 6]), (i - 1) * q, h * (j + 0.5), R - 0.02)); m.rotation.y = r; g.add(m); } } return g; },
  donut: () => { const g = group(round(R, 0, 0.62, 0.16, 0xe0a058, 20), turned([[0.2, 0.5], [R * 0.99, 0.5], [R * 0.97, 0.76], [R * 0.76, H], [0.24, H], [0.14, 0.8]], 0xff86b0, 20, flat), disc(0.15, 0.5, 0.8, 0x9c5a78)), c = [0xffffff, 0x4fb4e8, 0xffd34d, 0x7cc65a]; for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 0.32 + ((i * 7) % 10) * 0.045; g.add(at(box(0.13, 0.03, 0.045, c[i % 4]), cos(a) * r, H + (r > 0.6 ? -0.03 : 0.01), sin(a) * r, 0, i)); } return g; },
  nest: () => { const g = group(); for (let i = 0; i < 26; i++) { const a = i * 0.77, y = 0.1 + (i % 6) * 0.13; g.add(at(box(0.85, 0.11, 0.11, i % 3 ? 0xb9854a : 0xdcae6b), cos(a) * 0.62, y, sin(a) * 0.62, 0, -a + PI / 2 + sin(i) * 0.3, sin(i * 3) * 0.2)); } for (let i = 0; i < 7; i++) { const a = (i / 7) * PI * 2 + 0.3; g.add(at(ball(0.2, 0.25, 0.2, i % 2 ? 0xfff6e3 : 0xcfeaf5, { detail: 2, jitter: 0 }), cos(a) * 0.62, 0.72, sin(a) * 0.62)); } g.add(disc(0.62, 0, H, 0xdcae6b, bump)); return g; },
  barn: () => group(slab(W, 0, 0.72, 0xd6483c), slab(W + 0.12, 0.7, H, 0x7a4a3a), ...sides((g) => { g.add(at(box(0.66, 0.56, 0.05, 0xa93228), 0, 0.28, 0)); for (const [w, h, x, y, r = 0] of [[0.76, 0.07, 0, 0.58], [0.07, 0.58, -0.35, 0.29], [0.07, 0.58, 0.35, 0.29], [0.05, 0.8, 0, 0.28, 0.85], [0.05, 0.8, 0, 0.28, -0.85]]) g.add(at(box(w, h, 0.07, 0xfffaf0), x, y, 0.01, 0, 0, r)); })),
  gem: () => { const o = { jitter: 0, tint: 0.35, extra: { roughness: 0.12, metalness: 0.1, emissive: 0x1a78c8, emissiveIntensity: 0.35 } }; return group(turned([[0, 0], [R * 0.45, 0], [R, 0.56], [R * 0.8, H], [0, H]], 0x5fd0ff, 8, o)); },
  gold: () => { const g = group(), o = { jitter: 0, tint: 0.12, extra: { roughness: 0.22, metalness: 0.35, emissive: 0xc98200, emissiveIntensity: 0.35 } }; for (let i = 0; i < 6; i++) { const m = disc(R * (0.97 - (i % 2) * 0.05), i * 0.15, i * 0.15 + 0.145, i % 2 ? 0xffb91f : 0xffd34d, o, 22); m.position.set(sin(i * 2) * 0.03, 0, cos(i * 2) * 0.03); g.add(m); } g.add(at(star(0.4, 0xfff1a8), 0, H + 0.005, 0, -PI / 2)); return g; },
  gift: () => { const g = group(slab(W - 0.08, 0, 0.7, 0x8b5cf6), slab(W + 0.04, 0.68, H, 0xa78bfa), at(box(0.3, H + 0.015, W + 0.06, 0xffd34d), 0, H / 2 + 0.005, 0), at(box(W + 0.06, H + 0.015, 0.3, 0xffd34d), 0, H / 2 + 0.005, 0)); for (const s of [-1, 1]) g.add(at(ball(0.24, 0.16, 0.1, 0xffe27a, { detail: 1, jitter: 0 }), 0.42 + s * 0.17, H + 0.1, -0.42 + s * 0.17, 0, -PI / 4, s * 0.4)); return g; }
};
export const tiles = Object.keys(TILES);
const ROUND = new Set(['barrel', 'stump', 'pumpkin', 'melon', 'drum', 'burger', 'cake', 'mushroom', 'donut', 'nest', 'gem', 'gold']);
const SKIES = [['#CFE8F7', '#EAF3EA'], ['#FFE3C9', '#FFF1DC'], ['#D9E6C8', '#F1F6DF'], ['#E3D9F6', '#F6EEFB'], ['#C8ECE4', '#EBF8F1'], ['#FAD6DF', '#FDEFF0'], ['#B9C7F0', '#E4E6FA']];

const SPEED = 3.3, LONGEST = 1.6, PERFECT = 0.17; // units per second of holding
export function mount(host, { form = 8, hat = '', outfit = '', next, on = () => {} } = {}) {
  const canvas = document.createElement('canvas'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'default' });
  canvas.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%'; host.appendChild(canvas);
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.08; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60), EYE = V(-1, 1.02, 1).multiplyScalar(14);
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.7), SUN = V(3, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02; sun.shadow.bias = -0.0005; Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 30 });
  scene.add(sun, sun.target, new THREE.HemisphereLight(0xffffff, 0xd9d2e6, 2.1), at(new THREE.DirectionalLight(0xffffff, 0.5), -6, 3, 3));
  const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ color: 0x27304a, opacity: 0.2 })); floorMesh.rotation.x = -PI / 2; floorMesh.receiveShadow = true; scene.add(floorMesh);
  const skies = [0, 1].map(() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;inset:0;transition:opacity 1.6s'; host.insertBefore(d, canvas); return d; }); let sky = -1;
  function paint(n) { const i = floor(n / 8) % SKIES.length; if (i === sky) return; sky = i; skies.reverse(); skies[1].style.background = `linear-gradient(${SKIES[i]})`; skies[1].style.opacity = 1; skies[0].style.opacity = 0; }

  // ----- Chad: root stands on the tile, spin turns him over in the air, body squashes -----
  const { g: model, name } = chadModel(form, hat, outfit), spin = group(), body = group(), turn = group(model), root = group(spin), part = { leg: [], wing: [], eye: [] };
  if (name === 'runner') model.rotation.y = -0.5;
  model.traverse((o) => { if (part[o.userData.part]) part[o.userData.part].push(o); }); model.updateMatrixWorld(true);
  const size = new THREE.Box3().setFromObject(model), k = min(1.2 / size.max.y, 1.12 / max(1, size.max.x - size.min.x)), tall = size.max.y * k, mid = tall * 0.45;
  model.scale.multiplyScalar(k); body.add(turn); spin.add(body); body.position.y = -mid; scene.add(root);
  const rest = new Map(part.wing.map((w) => [w, w.rotation.z])), eyeY = new Map(part.eye.map((e) => [e, e.scale.y]));
  // ----- He gave up: Chad from close by, with a bump on his head and a plaster on it -----
  let sorry = null;
  function hurt() {
    if (sorry) return; const { g: m } = chadModel(form, '', ''), face = group(m), SKIN = { jitter: 0, tint: 0.02 }; if (name === 'runner') m.rotation.y = -0.5; m.scale.multiplyScalar(k); m.updateMatrixWorld(true);
    const from = new THREE.Box3().setFromObject(m), wide = from.max.x - from.min.x, x = (from.max.x + from.min.x) / 2 + wide * 0.17, ray = new THREE.Raycaster(V(x, from.max.y + 1, 0.06), V(0, -1, 0)), on = ray.intersectObject(m, true)[0], top = on ? on.point.y : from.max.y * 0.9;
    const bump = group(at(ball(0.17, 0.25, 0.17, 0xf2525a, { detail: 2, jitter: 0 }), 0, 0.1, 0), at(ball(0.11, 0.1, 0.11, 0xff8f8f, { detail: 2, jitter: 0 }), 0, 0.27, 0.02));
    const strip = (a) => { const q = group(at(box(0.32, 0.1, 0.035, 0xf0c08a, SKIN), 0, 0, 0), at(box(0.1, 0.085, 0.045, 0xfff3de, SKIN), 0, 0, 0)); q.rotation.z = a; return q; }, plaster = at(group(strip(0.75), strip(-0.75)), 0, 0.17, 0.165, -0.25); bump.add(plaster); bump.position.set(x, top, 0.02); bump.rotation.z = -0.2; face.add(bump);
    const cheek = ray.ray; cheek.origin.set((from.max.x + from.min.x) / 2 - wide * 0.24, from.max.y * 0.5, 4); cheek.direction.set(0, 0, -1); const skin = ray.intersectObject(m, true)[0]; if (skin) { const q = strip(-0.5); q.scale.setScalar(0.75); q.position.copy(skin.point).add(V(0, 0, 0.02)); q.rotation.y = -0.35; face.add(q); }
    const eyes = [], wings = []; m.traverse((o) => { if (o.userData.part === 'eye') eyes.push([o, o.scale.y]); if (o.userData.part === 'wing') wings.push([o, o.rotation.z]); });
    sorry = { g: group(face), face, bump, eyes, wings, t: 0 }; sorry.g.position.copy(root.position).setY(0); sorry.g.rotation.y = heading(EYE); scene.add(sorry.g); way.forEach((t) => { t.g.visible = false; }); root.visible = false; mode = 'hurt'; edge = null; sweat = 0;
  }
  function healed() { if (!sorry) return; sorry.g.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); sorry.g.removeFromParent(); sorry = null; root.visible = true; way.forEach((t) => { t.g.visible = true; }); camera.zoom = 1; camera.updateProjectionMatrix(); }
  /** He sways, blinks slowly, holds his head, and the bump throbs */
  function suffer(dt) {
    const s = sorry, t = (s.t += dt), throb = 1 + 0.16 * max(0, sin(t * 7)) ** 3, grow = ease((t - 0.25) / 0.3); s.bump.scale.setScalar(max(0.001, grow * (1 + 0.5 * sin(PI * clamp((t - 0.25) / 0.45, 0, 1))) * throb));
    s.face.rotation.set(0.05 * sin(t * 2.2), 0.28 * sin(t * 1.3), 0.11 * sin(t * 2.6)); const sob = 1 - 0.05 * abs(sin(t * 5)) * (sin(t * 1.1) > 0 ? 1 : 0.2); s.face.scale.set(1 / sqrt(sob), sob, 1 / sqrt(sob));
    s.eyes.forEach(([e, y], i) => { e.scale.y = y * (sin(t * 1.9 + i * 0.25) > 0.75 ? 0.08 : 0.55); }); s.wings.forEach(([o, z], i) => { const side = o.userData.side; o.rotation.z = z + (side * 2.1 - z) * (i ? 0.85 + 0.08 * sin(t * 9) : 0.08); });
  }
  const tear = new THREE.LatheGeometry([[0, -1], [0.6, -0.8], [0.8, -0.3], [0.55, 0.3], [0, 1.5]].map(([x, y]) => new THREE.Vector2(x, y)), 8);
  const drops = group(...[[-0.34, 0.05], [0.36, 0.12], [-0.12, 0.3]].map(([x, y]) => { const m = at(new THREE.Mesh(tear, new THREE.MeshStandardMaterial({ color: 0x58bdf5, emissive: 0x2a8fd0, emissiveIntensity: 0.5, roughness: 0.25 })), x, y, 0); m.scale.setScalar(0.1); return m; })); drops.rotation.y = -PI / 4; scene.add(drops); // sweat round his head, seen from the camera
  const stars = group(...[0, 1, 2, 3, 4].map(() => { const s = star(0.13, 0xffc53a); s.castShadow = false; return s; })); scene.add(stars);

  // ----- Small things that fly about -----
  const bits = group(); scene.add(bits); const softBall = new THREE.IcosahedronGeometry(1, 1), chip = new THREE.BoxGeometry(1, 1, 0.35), coinGeo = new THREE.CylinderGeometry(1, 1, 0.28, 12), ringGeo = new THREE.RingGeometry(0.86, 1, 40);
  const paints = new Map(), look = (c, shine) => { const id = `${c}${shine || ''}`; if (!paints.has(id)) paints.set(id, new THREE.MeshStandardMaterial({ color: c, roughness: shine ? 0.3 : 0.8, flatShading: true, emissive: c, emissiveIntensity: 0.4 })); return paints.get(id); };
  function bit(geo, c, where, v, r, life, { fall = 0, spinBy = 0, to = null, wait = 0, grow = false } = {}) { const m = new THREE.Mesh(geo, geo === ringGeo ? new THREE.MeshBasicMaterial({ color: c, transparent: true, side: THREE.DoubleSide }) : look(c, geo === coinGeo)); m.position.copy(where); m.scale.setScalar(0.0001); m.userData = { v, r, life, t: -wait, fall, spinBy, to, from: where.clone(), grow }; if (geo === ringGeo) m.rotation.x = -PI / 2; bits.add(m); }
  const dust = (where, n, c, push = 1.6) => { for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + random(); bit(softBall, c, V(where.x, where.y + 0.05, where.z), V(cos(a) * push, 0.4 + random() * 0.5, sin(a) * push), 0.07 + random() * 0.06, 0.45 + random() * 0.2); } };
  const ring = (where, c, r, wait = 0) => bit(ringGeo, c, V(where.x, where.y + 0.03 + wait * 0.05, where.z), V(), r, 0.6, { grow: true, wait });

  // ----- The way -----
  const way = []; let count = 0;
  function lay(first) {
    const n = count++, t = next(n), old = way[way.length - 1], hard = clamp((n - 3) / 32, 0, 1), s = first ? 1.12 : clamp(mix(1.06, 0.68, hard) * (t.small || 1) * (0.94 + random() * 0.12), 0.56, 1.12);
    const g = group(TILES[t.id]()); g.scale.set(s, 1, s); const r = R * s, tile = { id: t.id, pays: t.pays || 0, g, r, round: ROUND.has(t.id), squash: 0, vel: 0, age: first ? 9 : 0, n };
    if (old) { const right = way.length < 2 ? true : random() < 0.5, gap = old.r + r + mix(0.35, 0.55, hard) + random() * mix(0.9, 1.75, hard); tile.dir = right ? V(1, 0, 0) : V(0, 0, -1); tile.p = old.p.clone().addScaledVector(tile.dir, gap); } else { tile.dir = V(1, 0, 0); tile.p = V(); }
    if (tile.pays) { const o = { ...flat, extra: { emissive: 0xc98200, emissiveIntensity: 0.4, roughness: 0.3 } }, big = 1.1 + min(0.7, tile.pays / 110); tile.coin = group(at(disc(0.3, -0.04, 0.04, 0xc7780c, flat, 20), 0, 0, 0, PI / 2), at(disc(0.24, -0.05, 0.05, 0xffc53a, o, 20), 0, 0, 0, PI / 2), ...[0.055, -0.055].map((z) => at(star(0.16, 0xfff1a8), 0, 0, z))); tile.coin.scale.set(big / s, big, big / s); tile.coin.position.y = H + 0.38 + big * 0.3; g.add(tile.coin); }
    g.position.copy(tile.p); scene.add(g); way.push(tile);
    while (way.length > 6) { const gone = way.shift(); gone.g.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); gone.g.removeFromParent(); }
    return tile;
  }
  const here = () => way[way.length - 2], goal = () => way[way.length - 1];
  const inside = (tile, p) => { const x = p.x - tile.p.x, z = p.z - tile.p.z; return tile.round ? Math.hypot(x, z) <= tile.r * 0.98 : max(abs(x), abs(z)) <= tile.r; };

  const REACH = 0.28; // this far beside a tile he still gets hold of the edge
  /** Where his feet are when he only just caught the edge (`inner`: how far from the edge), or null */
  function grip(tile, p, inner = 0.03) {
    const x = p.x - tile.p.x, z = p.z - tile.p.z, edge = tile.r - inner, d = tile.round ? Math.hypot(x, z) : max(abs(x), abs(z)); if (d > tile.r + REACH) return null;
    return tile.round ? V(tile.p.x + x * min(1, edge / d), H, tile.p.z + z * min(1, edge / d)) : V(tile.p.x + clamp(x, -edge, edge), H, tile.p.z + clamp(z, -edge, edge));
  }

  // ----- Playing -----
  let mode = 'idle', pressed = 0, power = 0, alive = true, time = 0, yaw = 0, yawV = 0, squash = 0, squashV = 0, fly = null, tumble = null, edge = null, sweat = 0, ticks = 0, blink = 2, cheer = 0, shake = 0, streak = 0, hop = 9;
  const look0 = V(), lookAt = V(); let snap = true;
  const heading = (d) => Math.atan2(d.x, d.z);
  /** How far he has to go, along the way to the next tile */
  const dirTo = () => { const d = goal().p.clone().sub(root.position); d.y = 0; return d; };
  function reset() { healed(); [...way].forEach((t) => { t.g.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); t.g.removeFromParent(); }); way.length = 0; count = 0; lay(true); lay(); root.position.set(0, H, 0); spin.quaternion.identity(); fly = tumble = edge = null; sweat = 0; squash = squashV = streak = 0; mode = 'idle'; snap = true; paint(0); }
  function land() {
    const p = V(fly.to.x, H, fly.to.z), to = goal(), from = here(); root.position.copy(p); spin.quaternion.identity(); fly = null;
    if (inside(to, p)) return arrive(to, p, Math.hypot(p.x - to.p.x, p.z - to.p.z) < PERFECT);
    if (inside(from, p)) return stay(from, p);
    // Only just beside it: he hangs on, sweats and makes it. Further away he drops like a stone
    const tile = [to, from].find((t) => grip(t, p));
    if (tile) { const foot = grip(tile, p), x = p.x - tile.p.x, z = p.z - tile.p.z, side = tile.round ? V(x, 0, z).normalize() : abs(x) > abs(z) ? V(Math.sign(x)) : V(0, 0, Math.sign(z)); edge = { t: 0, tile, from: p.clone(), foot, side, axis: V(0, 1, 0).cross(side), home: grip(tile, p, tile.r * 0.45), drop: 0 }; tile.vel = 2; mode = 'edge'; streak = 0; on('edge'); return; }
    tumble = { t: 0, side: dirOf.clone(), axis: V(0, 1, 0).cross(dirOf), v: -5.5 }; mode = 'fall'; on('fall');
  }
  function arrive(to, p, perfect, saved = false) {
    streak = perfect ? streak + 1 : 0; squashV = saved ? -3.5 : -5.5; to.vel = saved ? 1 : 2.6; hop = saved ? 9 : 0; mode = 'ready'; cheer = perfect ? 0.7 : saved ? 0 : 0.25;
    if (!saved) dust(p, perfect ? 9 : 5, 0xffffff, 1.2); if (perfect) for (let i = 0; i < min(4, streak); i++) ring(p, i % 2 ? 0xffffff : 0xffc53a, to.r * 1.35 + i * 0.3, i * 0.09);
    if (to.coin) { to.coin.traverse((o) => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); to.coin.removeFromParent(); to.coin = null; }
    const jumped = to.n; paint(jumped); lay(); on('land', { id: to.id, pays: to.pays, n: jumped, perfect, streak, saved });
  }
  function stay(from, p, saved = false) { squashV = saved ? -3.5 : -4.5; from.vel = saved ? 1 : 2; hop = saved ? 9 : 0; mode = 'ready'; streak = 0; if (!saved) dust(p, 5, 0xffffff); on('back', { saved }); }
  /** On the edge: he leans out, rows with his wings, nearly goes, pulls himself up and breathes out */
  const STRUGGLE = 1.15, PULL = 0.3;
  function struggle(dt) {
    const e = edge; e.t += dt; const pull = ease((e.t - STRUGGLE) / PULL), fade = 1 - pull, lean = (0.42 * ease(e.t / 0.16) + 0.3 * sin(e.t * 11) * ease(e.t / 0.3) + 0.22 * ease((e.t - 0.7) / 0.3)) * fade, roll = 0.2 * sin(e.t * 17) * fade;
    const foot = e.from.clone().lerp(e.foot, ease(e.t / 0.12)).lerp(e.home, pull); foot.y = H * (1 - e.tile.squash) + 0.22 * sin(PI * clamp((e.t - STRUGGLE) / PULL, 0, 1));
    spin.quaternion.setFromAxisAngle(e.axis, lean).multiply(new THREE.Quaternion().setFromAxisAngle(e.side, roll));
    root.position.copy(foot).add(V(0, mid, 0).applyQuaternion(spin.quaternion)).sub(V(0, mid, 0)); // he turns about his feet, not about his belly
    e.drop -= dt; if (e.drop < 0 && pull < 0.5) { e.drop = 0.075; const a = random() * PI * 2, h = root.position.clone().add(V(0, mid, 0)).add(V(0, tall - mid, 0).applyQuaternion(spin.quaternion)); bit(tear, 0x58bdf5, h, V(cos(a) * 1.3, 1.9 + random(), sin(a) * 1.3), 0.085, 0.6, { fall: 9 }); }
    if (e.t < STRUGGLE + PULL) return;
    edge = null; spin.quaternion.identity(); root.position.copy(e.home); sweat = 1.1;
    const b = root.position.clone().add(V(-0.3, mid * 1.25, 0.3)); for (let i = 0; i < 7; i++) bit(softBall, 0xffffff, b, V(-1.1 - random() * 0.8, 0.25 + random() * 0.5, 1.1 + random() * 0.8), 0.06 + i * 0.012, 0.75, { wait: i * 0.05 });
    if (e.tile === goal()) arrive(e.tile, root.position, false, true); else stay(e.tile, root.position, true);
  }
  const dirOf = V(1, 0, 0);
  function jump(hold) {
    const dir = dirTo().normalize(); dirOf.copy(dir); const d = min(hold, LONGEST) * SPEED, from = root.position.clone();
    fly = { t: 0, from, to: from.clone().addScaledVector(dir, d), sec: 0.4 + d * 0.05, high: 1.35 + d * 0.27, axis: V(0, 1, 0).cross(dir) }; mode = 'fly'; here().vel = -4; squashV = 5; dust(from, 5, 0xffffff, 0.9); on('jump', { power: min(1, hold / LONGEST) });
  }

  let last = performance.now();
  function step() {
    if (!alive) return; requestAnimationFrame(step);
    const t1 = performance.now(), dt = min(0.05, (t1 - last) / 1000); last = t1; if (!dt) return; time += dt; cheer -= dt; shake = max(0, shake - dt * 4);
    const hold = mode === 'hold' ? min((t1 - pressed) / 1000, LONGEST) : 0; power = hold / LONGEST;
    if (mode === 'hold') {
      const want = floor(hold / 0.085); if (want > ticks && hold < LONGEST) { ticks = want; on('tick', { power }); if (ticks % 2) { const a = random() * PI * 2, h = root.position; bit(softBall, 0xffffff, V(h.x + cos(a) * 0.85, H + 0.15 + random() * 0.8, h.z + sin(a) * 0.85), V(), 0.05, 0.32, { to: V(h.x, H + 0.25, h.z) }); } }
    }
    // Springs: Chad and the tile under him give way together
    const press = mode === 'hold' ? 0.4 * (1 - exp(-hold * 2.2)) : 0;
    squashV += ((-press - squash) * (mode === 'hold' ? 520 : 560) - squashV * (mode === 'hold' ? 36 : 21)) * dt; squash += squashV * dt; squash = clamp(squash, -0.6, 0.35);
    for (const t of way) {
      const aim = t === here() && mode === 'hold' ? press * 0.42 : 0; t.vel += ((aim - t.squash) * 380 - t.vel * (aim ? 34 : 14)) * dt; t.squash = clamp(t.squash + t.vel * dt, -0.25, 0.55); t.age += dt; if (t.coin) { t.coin.rotation.y = time * 3.2; t.coin.position.y += 0.18 * dt * cos(time * 3); }
      const fresh = clamp(t.age / 0.5, 0, 1), y = fresh < 1 ? (1 - fresh) ** 2 * 3.2 * abs(cos(fresh * PI * 1.5)) : 0; t.g.position.y = y; const fat = 1 + t.squash * 0.16; t.g.scale.set((t.r / R) * fat, 1 - t.squash, (t.r / R) * fat);
    }
    let flap = 0.05 * sin(time * 2.4), shut = false;
    if (fly) {
      fly.t += dt / fly.sec; const u = min(1, fly.t); root.position.lerpVectors(fly.from, fly.to, u); root.position.y = H + fly.high * (1 - abs(2 * u - 1) ** 2.35); // quick up, then he hangs in the air for a moment
      spin.quaternion.setFromAxisAngle(fly.axis, ease((u - 0.06) / 0.84) * PI * 2); flap = u < 0.5 ? 0.6 + 0.4 * sin(time * 60) : 0.95 + 0.06 * sin(time * 30); squash = mix(squash, 0.16 * (1 - u), 0.35);
      if (floor(fly.t * 14) !== floor((fly.t - dt / fly.sec) * 14) && u < 0.95) bit(softBall, 0xffffff, root.position.clone().add(V(0, mid * 0.6, 0)), V(), 0.09, 0.35);
      if (u >= 1) land(); else if (u > 0.5 && !fly.sure) { const p = V(fly.to.x, H, fly.to.z); fly.sure = true; if (!grip(goal(), p) && !grip(here(), p)) on('oops'); }
    } else if (mode === 'edge') { flap = 0.6 + 0.6 * sin(time * 50); struggle(dt); } else if (mode === 'fall') {
      const f = tumble; f.t += dt; f.v -= 26 * dt; root.position.y += f.v * dt; root.position.addScaledVector(f.side, dt * 1.2);
      spin.quaternion.setFromAxisAngle(f.axis, f.t * 3); flap = 0.6 + 0.6 * sin(time * 55);
      if (root.position.y <= 0) { root.position.y = 0; mode = 'down'; shake = 1; squashV = -9; dust(root.position, 14, 0xffffff, 2.4); on('splat'); }
    } else if (mode === 'down') { root.position.y = 0; const q = new THREE.Quaternion().setFromAxisAngle(tumble.axis, PI / 2); spin.quaternion.slerp(q, 0.4); shut = true; flap = 0.35 + 0.05 * sin(time * 6); }
    else { hop += dt / 0.2; const skip = mode === 'ready' && hop > 0.35 && hop < 1.35 ? 0.13 * sin((hop - 0.35) * PI) : 0; root.position.y = H * (1 - (here() ? here().squash : 0)) + skip; if (cheer > 0) flap = 0.6 + 0.4 * sin(time * 40); }
    // He looks at us while nothing happens and ahead when it counts
    const ahead = heading(mode === 'idle' || mode === 'ready' ? dirTo() : dirOf), us = heading(EYE); let want = mode === 'hold' || fly || mode === 'fall' ? heading(mode === 'hold' ? dirTo() : dirOf) : us + 0.3 * Math.atan2(sin(ahead - us), cos(ahead - us)); if (mode === 'down') want = us;
    yawV += (Math.atan2(sin(want - yaw), cos(want - yaw)) * 170 - yawV * 19) * dt; yaw += yawV * dt; turn.rotation.y = yaw;
    const s = 1 + squash, w = 1 / sqrt(max(0.4, s)), quiver = mode === 'hold' && power > 0.55 ? sin(time * 90) * 0.012 * power : 0; body.scale.set(w, s, w); body.position.y = -mid; body.position.x = quiver; const low = 0.15; spin.position.y = mode === 'down' ? mix(spin.position.y, low + 0.12, 0.4) : mid;
    turn.rotation.z = mode === 'idle' || mode === 'ready' ? 0.03 * sin(time * 1.6) : 0; if (mode === 'idle') body.scale.y *= 1 + 0.018 * sin(time * 3);
    for (const wing of part.wing) { const r = rest.get(wing); wing.rotation.z = r + (wing.userData.side * 2.1 - r) * clamp(flap, -0.1, 1); }
    blink -= dt; if (blink < 0) blink = 1.6 + random() * 3; for (const e of part.eye) e.scale.y = eyeY.get(e) * (shut || blink < 0.1 || sweat > 0.25 ? 0.08 : mode === 'fall' || mode === 'edge' ? 1.35 : mode === 'hold' ? 0.75 : 1); for (const l of part.leg) l.rotation.x = fly ? -0.7 : 0;
    sweat = max(0, sweat - dt); drops.visible = mode === 'edge' || sweat > 0;
    if (drops.visible) { const q = spin.quaternion; drops.position.copy(root.position).add(V(0, mid, 0)).add(V(0, (tall - mid) * 0.8, 0).applyQuaternion(q)); drops.children.forEach((m, i) => { const t = (time * 1.9 + i * 0.33) % 1; m.scale.setScalar(0.1 * min(1, t * 5) * (mode === 'edge' ? 1 : min(1, sweat * 2))); m.position.y = [0.05, 0.12, 0.3][i] + 0.1 - t * 0.22; }); }
    if (sorry) suffer(dt);
    stars.visible = mode === 'down' || mode === 'hurt'; if (stars.visible) { const h = root.position.clone(); if (mode === 'down') h.addScaledVector(tumble.side, mid + 0.35); stars.position.set(h.x, mode === 'down' ? 0.75 : tall + 0.22, h.z); stars.children.forEach((o, i) => { const a = (i / 5) * PI * 2 + time * 4; o.position.set(cos(a) * 0.5, 0.1 * sin(a * 2), sin(a) * 0.5); o.rotation.y = time * 5; }); }
    for (const m of [...bits.children]) { const u = m.userData; u.t += dt; if (u.t < 0) continue; const q = u.t / u.life; if (q >= 1) { if (m.geometry === ringGeo) m.material.dispose(); m.removeFromParent(); continue; } if (u.grow) { m.scale.setScalar(u.r * (0.35 + 0.65 * (1 - (1 - q) ** 3))); m.material.opacity = 1 - q; continue; } if (u.to) m.position.lerpVectors(u.from, u.to, q * q); else { u.v.y -= u.fall * dt; m.position.addScaledVector(u.v, dt); if (!u.fall) u.v.multiplyScalar(exp(-dt * 4)); } m.rotation.y += u.spinBy * dt; m.rotation.x += u.spinBy * 0.6 * dt; m.scale.setScalar(u.r * (u.to ? 1 : min(1, q * 12) * (1 - max(0, q - 0.6) / 0.4))); }
    // The camera follows the middle between here and there
    lookAt.copy(here().p).lerp(goal().p, 0.5); if (mode === 'down' || mode === 'fall') lookAt.lerp(root.position, 0.4); lookAt.y = 0.75; if (mode === 'hurt') { lookAt.copy(root.position).setY(tall * 0.42); camera.zoom += (3.1 - camera.zoom) * (1 - exp(-dt * 7)); camera.updateProjectionMatrix(); } if (snap) { look0.copy(lookAt); snap = false; } else look0.lerp(lookAt, 1 - exp(-dt * 5));
    camera.position.copy(look0).add(EYE); if (shake > 0) camera.position.add(V(sin(time * 70) * 0.09 * shake, cos(time * 83) * 0.09 * shake, 0)); camera.lookAt(camera.position.x - EYE.x, camera.position.y - EYE.y, camera.position.z - EYE.z);
    sun.position.copy(look0).add(SUN); sun.target.position.copy(look0); floorMesh.position.set(look0.x, 0, look0.z); renderer.render(scene, camera);
  }
  function resize() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setPixelRatio(min(window.devicePixelRatio || 1, 2.5)); renderer.setSize(w, h, false); const v = max(8, 6.1 / (w / h)) / 2, u = (v * w) / h; Object.assign(camera, { left: -u, right: u, top: v, bottom: -v }); camera.updateProjectionMatrix(); }
  reset(); const watch = new ResizeObserver(resize); watch.observe(host); resize(); requestAnimationFrame(step);
  return {
    get mode() { return mode; }, get count() { return goal().n; },
    /** Seconds to hold for the middle of the next tile */
    get need() { return Math.hypot(dirTo().x, dirTo().z) / SPEED; },
    /** The same for a jump that only just catches the far edge (for tests) */
    get edge() { return this.need + (goal().r + REACH / 2) / SPEED; },
    start() { reset(); mode = 'ready'; },
    hurt,
    /** After a fall: back on the tile he came from, everything else stays */
    resume() { if (mode !== 'down') return; const t = here(); root.position.set(t.p.x, H, t.p.z); spin.quaternion.identity(); spin.position.y = mid; tumble = null; streak = 0; squashV = 6; hop = 0; t.vel = 2; mode = 'ready'; dust(root.position, 9, 0xffffff, 1.4); },
    press(now) { if (mode !== 'ready') return false; mode = 'hold'; pressed = now; ticks = 0; return true; },
    release(now) { if (mode !== 'hold') return false; jump(max(0.02, (now - pressed) / 1000)); return true; },
    cancel() { if (mode === 'hold') mode = 'ready'; },
    /** Where his head is, in css pixels */
    head() { const p = root.position.clone().add(V(0, tall + 0.25, 0)).project(camera), r = canvas.getBoundingClientRect(); return [r.left + ((p.x + 1) / 2) * r.width, r.top + ((1 - p.y) / 2) * r.height]; },
    /** The tile pays: coins jump out of it, or everything at once for the present */
    burst(value) {
      const p = root.position, n = value === 'gift' ? 34 : min(16, 2 + floor(value / 7)), c = [0xf2525a, 0x4fb4e8, 0xffd34d, 0x7cc65a, 0xa78bfa];
      for (let i = 0; i < n; i++) { const a = random() * PI * 2, v = V(cos(a) * (0.8 + random()), 3.6 + random() * 2, sin(a) * (0.8 + random())); if (value === 'gift') bit(chip, c[i % 5], V(p.x, H + 0.2, p.z), v, 0.09, 1.2, { fall: 8, spinBy: 9 }); else bit(coinGeo, 0xffc53a, V(p.x, H + 0.2, p.z), v, 0.13, 0.85, { fall: 11, spinBy: 12 }); }
      if (value === 'gift' || value >= 50) for (let i = 0; i < 3; i++) ring(p, 0xffc53a, 1.6 + i * 0.5, i * 0.1);
    },
    lost: new Promise((done) => canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (alive) done(); })),
    destroy() { alive = false; watch.disconnect(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); [tear, softBall, chip, coinGeo, ringGeo].forEach((g) => g.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); skies.forEach((d) => d.remove()); }
  };
}
