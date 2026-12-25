// Chad's outfits: what the kid finds when the UFO is chased away. Built for his grown-up shape ("big"), FIT carries them
// over to every other form. Glowing and see-through pieces keep their own material (userData.keep), the rest is baked.
import * as THREE from 'three';
import { C, facet, at, ball, cone, box, rod, rodTaper, smooth, front, star, forms, setHat } from './chad-poly-models.js';
const G = () => new THREE.Group(), PI = Math.PI;
const metal = (r = 0.38, m = 0.25) => ({ jitter: 0, tint: 0.06, extra: { roughness: r, metalness: m } });
const both = { side: THREE.DoubleSide };
const keep = (m) => { m.userData.keep = true; m.castShadow = false; return m; };
const glow = (c) => ({ jitter: 0, tint: 0, extra: { emissive: c, emissiveIntensity: 0.55, roughness: 0.25 } });
// A shell around the head, open where the face is. a = half the opening
const shell = (pts, a, color, o = metal(), seg = 14) => facet(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg, a, PI * 2 - a * 2), color, { ...o, extra: { ...o.extra, ...both } });
const cap = (pts, color, o = metal(), seg = 14) => shell(pts, 0, color, o, seg);
const ring = (r, t, color, o = metal()) => { const m = facet(new THREE.TorusGeometry(r, t, 6, 16), color, o); m.rotation.x = PI / 2; return m; };
const plate = (pts, depth, color, o = metal()) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); return facet(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }), color, o); };

const head = {
  // White suit of the space robots: gold horns, red chin, blue vents
  robot() {
    const g = G(), w = 0xf6f4fa;
    g.add(shell([[0.6, 1.2], [0.62, 1.5], [0.6, 1.74]], 0.92, w), cap([[0.61, 1.74], [0.6, 1.9], [0.5, 2.12], [0.3, 2.26], [0, 2.3]], w));
    g.add(at(box(0.2, 0.42, 0.62, w, metal()), 0, 2.2, 0.05), at(box(0.12, 0.15, 0.1, 0x37c4b0, glow(0x1f8a7c)), 0, 2.24, 0.38));
    for (const s of [-1, 1]) {
      g.add(at(plate([[0, 0], [0.09, 0.14], [0.78, 0.66], [0.2, 0.02]].map(([x, y]) => [x * s, y]), 0.05, C.gold, metal(0.3, 0.35)), 0, 1.93, 0.56, -0.1));
      g.add(at(box(0.16, 0.42, 0.34, 0xd9dbe8, metal()), s * 0.62, 1.56, 0.02), at(box(0.06, 0.24, 0.2, 0x3d6fd6, metal()), s * 0.71, 1.56, 0.02));
      g.add(at(box(0.18, 0.13, 0.12, w, metal()), s * 0.4, 1.27, 0.48, 0, s * 0.62));
    }
    g.add(at(box(0.2, 0.16, 0.12, 0xe0453a, metal()), 0, 1.93, 0.6), at(box(0.3, 0.15, 0.14, 0xe0453a, metal()), 0, 1.2, 0.6));
    return g;
  },
  // A walking tower of steel with one burning visor
  titan() {
    const g = G(), n = 0x3b5578, d = 0x2a3c58;
    g.add(shell([[0.66, 1.16], [0.68, 1.46]], 0.6, n, metal(), 10), cap([[0.67, 1.44], [0.67, 1.86], [0.52, 2.1], [0.26, 2.2], [0, 2.2]], n, metal(), 10));
    const vis = keep(facet(new THREE.CylinderGeometry(0.69, 0.69, 0.2, 14, 1, true, -0.85, 1.7), 0xffb02e, { ...glow(0xff8a00), extra: { emissive: 0xff8a00, emissiveIntensity: 0.7, ...both } })); g.add(at(vis, 0, 1.68, 0.02));
    g.add(at(box(0.24, 0.5, 0.5, d, metal()), 0, 2.12, -0.04), at(box(0.9, 0.09, 0.16, d, metal()), 0, 1.86, 0.6), at(box(0.62, 0.09, 0.14, d, metal()), 0, 1.51, 0.63));
    for (const s of [-1, 1]) g.add(at(facet(new THREE.CylinderGeometry(0.2, 0.2, 0.2, 8), 0xd6a23a, metal()), s * 0.72, 1.62, 0, 0, 0, PI / 2), at(box(0.12, 0.62, 0.3, d, metal()), s * 0.62, 2.06, -0.16, -0.2, 0, -s * 0.18), rod([s * 0.62, 2.3, -0.2], [s * 0.7, 2.62, -0.28], 0.03, 0xd6a23a));
    return g;
  },
  // Blocks of diamond
  diamond() {
    const g = G(), a = 0x4fe0d6, b = 0x2fb9b4, c = 0x9cf5ee, W = 0.6, u = 0.3;
    for (let x = -2; x < 2; x++) for (let z = -2; z < 2; z++) g.add(at(box(u, 0.22, u, [a, c, a, b][(x * 3 + z * 5 + 40) % 4], metal(0.2, 0.1)), (x + 0.5) * u, 2.08, (z + 0.5) * u));
    for (let y = 0; y < 3; y++) for (let k = -2; k < 2; k++) {
      const p = (k + 0.5) * u, h = 1.83 - y * u, col = (i) => [a, b, a, c][(k + y * 3 + i + 40) % 4];
      g.add(at(box(0.12, u, u, col(0), metal(0.2, 0.1)), -W, h, p), at(box(0.12, u, u, col(1), metal(0.2, 0.1)), W, h, p), at(box(u, u, 0.12, col(2), metal(0.2, 0.1)), p, h, -W));
      if (y === 0 || k === -2 || k === 1) g.add(at(box(y && Math.abs(p) > 0.3 ? 0.18 : u, u, 0.12, col(3), metal(0.2, 0.1)), y ? Math.sign(p) * 0.51 : p, h, W));
    }
    return g;
  },
  // Space hunter: orange dome, green glass
  hunter() {
    const g = G(), o = 0xef7f2a;
    g.add(shell([[0.62, 1.18], [0.66, 1.5], [0.64, 1.72]], 0.8, o), cap([[0.65, 1.7], [0.62, 1.92], [0.46, 2.16], [0.22, 2.27], [0, 2.28]], o));
    const glass = keep(new THREE.Mesh(new THREE.SphereGeometry(0.665, 16, 8, PI / 2 - 0.82, 1.64, PI / 2 - 0.36, 0.42), new THREE.MeshStandardMaterial({ color: 0x5cf08a, emissive: 0x1fae55, emissiveIntensity: 0.4, transparent: true, opacity: 0.5, roughness: 0.1, depthWrite: false, side: THREE.DoubleSide })));
    g.add(at(glass, 0, 1.6, 0.03));
    for (const s of [-1, 1]) g.add(at(facet(new THREE.CylinderGeometry(0.19, 0.23, 0.18, 8), 0xc83a2e, metal()), s * 0.68, 1.6, 0, 0, 0, PI / 2), at(cone(0.09, 0.46, 4, 0xffd158, metal()), s * 0.72, 1.98, -0.06, -0.2, 0, -s * 0.2));
    g.add(at(box(0.13, 0.1, 0.5, 0xc83a2e, metal()), 0, 2.28, 0.0));
    return g;
  },
  // A hood like a little sea monster
  kaiju() {
    const g = G(), k = 0x4c6b5e, o = { jitter: 0.035, tint: 0.12 };
    g.add(shell([[0.5, 1.12], [0.6, 1.3], [0.62, 1.62], [0.58, 1.86]], 0.85, k, o), cap([[0.6, 1.84], [0.56, 2.0], [0.4, 2.2], [0, 2.32]], k, o));
    g.add(at(ball(0.36, 0.13, 0.26, 0x5d7f70, o), 0, 2.0, 0.5, 0.12));
    for (const x of [-0.27, -0.09, 0.09, 0.27]) g.add(at(cone(0.05, 0.14, 4, 0xffffff, { jitter: 0 }), x, 1.86, 0.66 - Math.abs(x) * 0.35, PI));
    for (const s of [-1, 1]) g.add(at(smooth(0.1, 0xffe27a), s * 0.27, 2.16, 0.42), at(smooth(0.05, C.ink), s * 0.28, 2.17, 0.5));
    [[2.42, -0.16, 0.24], [2.22, -0.48, 0.3], [1.9, -0.66, 0.34]].forEach(([y, z, r]) => g.add(at(plate([[-r, 0], [-r * 0.5, r * 0.9], [0, r * 0.55], [r * 0.15, r * 1.5], [r * 0.5, r * 0.6], [r, r * 0.5], [r * 0.9, 0]], 0.06, 0x5ad1ff, glow(0x1b8fe0)), 0.03, y - 0.1, z, 0, PI / 2, 0)));
    return g;
  },
  afro() { const g = G(); for (const [x, y, z, r] of [[0, 2.24, -0.08, 0.5], [-0.4, 2.12, -0.06, 0.38], [0.4, 2.12, -0.06, 0.38], [-0.5, 1.8, -0.18, 0.3], [0.5, 1.8, -0.18, 0.3], [0, 2.0, -0.42, 0.44], [-0.22, 2.42, 0.02, 0.32], [0.24, 2.42, 0, 0.32], [0, 2.14, 0.26, 0.3]]) g.add(at(ball(r, r * 0.92, r, 0x5a3b2e, { detail: 1, jitter: 0.09, tint: 0.2 }), x, y, z));
    g.add(at(facet(new THREE.TorusGeometry(0.5, 0.055, 6, 16), 0xe0453a, { jitter: 0 }), 0, 1.92, 0.03, PI / 2 + 0.12)); return g; },
  quiff() { const g = G(), h = 0x33283c, o = { jitter: 0.03, tint: 0.2, detail: 1 };
    g.add(cap([[0.51, 1.74], [0.53, 1.9], [0.42, 2.1], [0, 2.18]], h, { jitter: 0.02, tint: 0.18, extra: {} }), at(ball(0.42, 0.24, 0.5, h, o), 0, 2.2, 0.22, -0.35), at(ball(0.34, 0.26, 0.3, 0x453651, o), 0, 2.38, 0.5, -0.2), at(ball(0.2, 0.16, 0.18, 0x5a4a6a, o), 0.04, 2.36, 0.7));
    for (const s of [-1, 1]) g.add(at(box(0.07, 0.34, 0.16, h), s * 0.49, 1.6, 0.12)); return g; },
  star() { const g = G(), r = 0xe23b34;
    g.add(cap([[0.52, 1.82], [0.56, 2.0], [0.48, 2.2], [0.26, 2.32], [0, 2.35]], r, { jitter: 0.015, tint: 0.08, extra: {} }), at(ball(0.4, 0.045, 0.3, 0xc52f2a, { jitter: 0.01 }), 0, 1.87, 0.6, 0.14), at(facet(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 12), 0xffffff, { jitter: 0 }), 0, 2.08, 0.51, PI / 2 - 0.25), at(star(0.16, C.gold), 0, 2.075, 0.53, -0.25)); return g; }
};
/** Glasses, for a head of 0.44 around the eyes. */
const glasses = (kind) => {
  const g = G(), z = 0.5, c = kind === 'gold' ? 0x6b2f8a : C.ink, f = kind === 'gold' ? C.gold : C.ink;
  for (const s of [-1, 1]) {
    if (kind === 'gold') g.add(at(facet(new THREE.CylinderGeometry(0.21, 0.21, 0.06, 10), f, metal(0.3, 0.35)), s * 0.22, 1.63, z, PI / 2));
    g.add(at(kind === 'gold' ? facet(new THREE.CylinderGeometry(0.165, 0.165, 0.08, 10), c, { jitter: 0, extra: { roughness: 0.1 } }) : plate([[-0.21, 0.12], [0.21, 0.12], [0.18, -0.08], [0.08, -0.14], [-0.1, -0.14], [-0.2, -0.05]].map(([x, y]) => [x * s, y]), 0.07, c, { jitter: 0, extra: { roughness: 0.12 } }), s * 0.22, 1.63, z - (kind === 'gold' ? 0 : 0.03), kind === 'gold' ? PI / 2 : 0));
    g.add(at(box(0.1, 0.028, 0.012, 0xbfe6ff), s * 0.22 - 0.05, 1.69, z + 0.055, 0, 0, 0.6), rod([s * 0.41, 1.67, z - 0.03], [s * 0.5, 1.68, 0], 0.025, f));
  }
  g.add(at(box(0.12, 0.045, 0.05, f), 0, 1.68, z));
  return g;
};
// Body gear. b: { body, y(v), k }: y() turns a height on the big Chad into one on this form, front() finds the skin
const skin = (b, v) => front(b.body, 0, b.y(v));
const band = (b, v, t, color) => { const r = skin(b, v); return at(facet(new THREE.CylinderGeometry(r + 0.03, r + 0.035, t * b.k, 18, 1, true), color, { ...metal(0.5, 0.1), extra: { roughness: 0.5, metalness: 0.1, ...both } }), 0, b.y(v), 0); };
const wear = {
  chain(g, b) {
    const r = skin(b, 1.28);
    for (let i = 2; i < 17; i++) { const a = (i / 18 - 0.5) * 3.4, x = Math.sin(a) * r * 0.98, y = b.y(1.28 - Math.cos(a) * 0.17), z = Math.max(-0.1, front(b.body, x, y)) + 0.035; g.add(at(ball(0.05, 0.05, 0.05, C.gold, { detail: 1, ...metal(0.3, 0.4) }), x, y, z)); }
    const z = skin(b, 0.98) + 0.05, m = G(); m.add(at(facet(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 12), C.gold, metal(0.3, 0.4)), 0, 0, 0, PI / 2), at(facet(new THREE.TorusGeometry(0.08, 0.026, 6, 10, PI * 1.45), 0x935c00, { jitter: 0 }), 0, 0, 0.045, 0, 0, PI * 0.28)); m.scale.setScalar(Math.min(1, b.k * 1.2)); g.add(at(m, 0, b.y(0.98), z, -0.35));
  },
  belt(g, b, c = 0x4a2f1e) { g.add(band(b, 0.74, 0.17, c)); const m = G(); m.add(box(0.32, 0.25, 0.07, C.gold, metal(0.3, 0.4)), at(star(0.09, 0xe0453a), 0, 0, 0.03)); m.scale.setScalar(Math.min(1, b.k * 1.2)); g.add(at(m, 0, b.y(0.74), skin(b, 0.74) + 0.05)); },
  // Hangs from the neck and swings with the tail
  cape(g, b, c, trim) {
    const r = skin(b, 1.36), w = Math.max(skin(b, 0.78), r), foot = 0.22, top = b.y(1.4), l = new THREE.LatheGeometry([[r + 0.03, 0], [(r + w) / 2 + 0.1, (foot - top) * 0.24], [w + 0.12, (foot - top) * 0.6], [w + 0.26, foot - top]].map(([q, y]) => new THREE.Vector2(q, y)), 14, PI * 0.36, PI * 1.28), t = G();
    t.add(facet(l, c, { jitter: 0.035, tint: 0.14, extra: both })); t.userData = { part: 'tail' }; g.add(at(t, 0, top, 0));
    for (const s of [-1, 1]) g.add(at(ball(0.09, 0.09, 0.07, trim, metal(0.3, 0.4)), s * r * 0.72, b.y(1.32), front(b.body, s * r * 0.72, b.y(1.32)) + 0.03));
  },
  // Chest plate that leaves the wings free
  chest(g, b, c, d, light, core) {
    g.add(shell([0.8, 1.02, 1.24].map((v) => [skin(b, v) + 0.05, b.y(v)]), 0, c, metal(), 14), band(b, 0.66, 0.16, d));
    const lean = -0.35, m = G(); if (core) m.add(at(facet(new THREE.CylinderGeometry(0.15, 0.17, 0.08, 8), d, metal()), 0, 0, 0, PI / 2), at(keep(facet(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 8), light, glow(light))), 0, 0, 0.02, PI / 2));
    else for (const s of [-1, 1]) m.add(at(box(0.26, 0.13, 0.08, light, metal()), s * 0.24, 0.05, -0.03, 0, s * 0.25)); m.scale.setScalar(Math.min(1, b.k * 1.15)); g.add(at(m, 0, b.y(0.98), skin(b, 0.98) + 0.08, lean));
    for (const s of [-1, 1]) { const p = G(); p.add(ball(0.27, 0.2, 0.27, c, metal()), at(box(0.2, 0.05, 0.3, light, metal()), s * 0.04, 0.18, 0, 0, 0, -s * 0.4)); p.scale.setScalar(b.k * 0.95); g.add(at(p, s * (skin(b, 1.24) + 0.2 * b.k), b.y(1.24), 0)); }
  },
  blocks(g, b) {
    const cs = [0x4fe0d6, 0x2fb9b4, 0x4fe0d6, 0x9cf5ee], u = 0.27 * b.k;
    for (let y = 0; y < 3; y++) { const h = b.y(1.08) - y * u, r = Math.max(front(b.body, 0, h - u / 2), front(b.body, 0, h + u / 2)) + 0.02, n = Math.round((r * PI * 2) / u); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2; if (y === 0 && Math.abs(Math.sin(a)) > 0.86) continue; g.add(at(box(u * 1.08, u, 0.12, cs[(i * 3 + y) % 4], metal(0.2, 0.1)), Math.sin(a) * r, h, Math.cos(a) * r, 0, a)); } }
    for (const s of [-1, 1]) g.add(at(box(0.36 * b.k, 0.2 * b.k, 0.42 * b.k, 0x4fe0d6, metal(0.2, 0.1)), s * (skin(b, 1.24) + 0.18 * b.k), b.y(1.26), 0, 0, 0, -s * 0.2));
  },
};
// Footwear stands on the ground: y = 0 is the sole
const shoe = (c, sole = 0xffffff, stripe = 0xffffff, high = 0.2) => { const p = G(); p.add(at(box(0.3, 0.07, 0.48, sole), 0, 0.04, 0.06), at(ball(0.16, 0.12, 0.25, c, { detail: 1, jitter: 0.01 }), 0, 0.13, 0.1), at(facet(new THREE.CylinderGeometry(0.12, 0.14, high, 8), c, { jitter: 0 }), 0, 0.14 + high / 2, -0.06), at(box(0.31, 0.04, 0.1, stripe), 0, 0.17, 0.08)); return p; };
const boot = (c, d) => { const p = G(); p.add(at(box(0.34, 0.3, 0.38, c, metal()), 0, 0.17, 0.0), at(box(0.42, 0.12, 0.6, d, metal()), 0, 0.06, 0.07)); return p; };

// Things he holds. The grip is at 0, the blade goes up along y
const hold = {
  robot() { const g = G(); g.add(at(facet(new THREE.CylinderGeometry(0.06, 0.07, 0.42, 8), 0xe9e9f4, metal()), 0, 0, 0), at(facet(new THREE.CylinderGeometry(0.095, 0.075, 0.1, 8), 0x3d6fd6, metal()), 0, 0.23, 0));
    g.add(at(keep(facet(new THREE.CapsuleGeometry(0.055, 1.35, 3, 8), 0xffffff, glow(0xffb3dc))), 0, 1.0, 0));
    for (const [r, o] of [[0.1, 0.5], [0.16, 0.2]]) g.add(at(keep(new THREE.Mesh(new THREE.CapsuleGeometry(r, 1.35, 4, 12), new THREE.MeshBasicMaterial({ color: 0xff5fb4, transparent: true, opacity: o, depthWrite: false }))), 0, 1.0, 0)); return g; },
  titan() { const g = G(), st = 0xb9c4d6; g.add(at(facet(new THREE.CylinderGeometry(0.07, 0.07, 0.4, 8), 0x1d2b45, metal()), 0, 0, 0), at(box(0.46, 0.12, 0.2, 0xd6a23a, metal()), 0, 0.23, 0));
    for (let i = 0; i < 6; i++) { const y = 0.42 + i * 0.235, w = 0.3 - i * 0.022; g.add(at(box(w, 0.2, 0.09, i % 2 ? st : 0xdfe6f1, metal(0.25, 0.4)), 0, y, 0), at(box(0.07, 0.07, 0.11, 0xff9a2e, glow(0xff8a00)), 0, y + 0.115, 0)); for (const q of [-1, 1]) g.add(at(cone(0.06, 0.12, 4, st, metal()), q * (w / 2 + 0.03), y, 0, 0, 0, -q * PI / 2)); }
    g.add(at(cone(0.13, 0.26, 4, 0xdfe6f1, metal(0.25, 0.4)), 0, 1.9, 0, 0, PI / 4)); return g; },
  diamond() { const g = G(), u = 0.125, q = (x, y, c) => g.add(at(box(u, u, u, c, metal(0.2, 0.1)), (x - y) * u * 0.7071, (x + y) * u * 0.7071, 0, 0, 0, PI / 4)); // little cubes on a diagonal, like the game it comes from
    [[-1, -1], [0, 0], [1, 1]].forEach(([x, y]) => q(x, y, 0x7a4d26)); [[2, 2], [3, 1], [1, 3], [4, 1], [1, 4], [3, 2], [2, 3]].forEach(([x, y]) => q(x, y, 0x1d8f92));
    for (let i = 3; i < 11; i++) { q(i, i, 0xb4fbf4); q(i + 1, i, 0x4fe0d6); q(i, i + 1, 0x4fe0d6); } q(11, 11, 0xd8fffb); return g; },
  hunter() { const g = G(), o = 0x5a9a5e; g.add(at(keep(facet(new THREE.CylinderGeometry(0.2, 0.17, 0.5, 10), o, metal()), 0, 0, 0), at(facet(new THREE.CylinderGeometry(0.235, 0.235, 0.12, 10), 0x3c6f44, metal()), 0, 0.05, 0), at(facet(new THREE.CylinderGeometry(0.15, 0.2, 0.2, 10), 0x83c486, metal()), 0, 0.35, 0), at(facet(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 10), 0xffe27a, glow(0xffc53a))), 0, 0.45, 0));
    for (const a of [0, PI / 2, PI, -PI / 2]) g.add(at(box(0.06, 0.3, 0.06, 0xffd158, metal()), Math.sin(a) * 0.2, 0.15, Math.cos(a) * 0.2, 0, a)); return g; },
  street() { return mic(C.gold, 0xffe9a8); },
  rock() { const g = mic(0x2b2430, 0xd9dbe8); g.add(at(facet(new THREE.CylinderGeometry(0.03, 0.03, 1.12, 8), 0xc4c8d8, metal(0.25, 0.5)), 0, -0.72, 0), at(facet(new THREE.CylinderGeometry(0.24, 0.27, 0.06, 12), 0x33283c, metal()), 0, -1.27, 0)); return g; },
};
function mic(c, top) { const g = G(); g.add(at(facet(new THREE.CylinderGeometry(0.085, 0.055, 0.46, 8), c, metal(0.3, 0.3)), 0, 0.04, 0), at(ring(0.115, 0.03, 0xffffff), 0, 0.3, 0, PI / 2), at(ball(0.145, 0.16, 0.145, top, { detail: 1, ...metal(0.35, 0.4), tint: 0.25 }), 0, 0.4, 0)); return g; }
const LOOKS = {
  robot: { head: head.robot, chest: (g, b) => wear.chest(g, b, 0xf6f4fa, 0x3d6fd6, 0xffc53a), feet: () => boot(0xf6f4fa, 0xe0453a), hold: hold.robot, lean: [0.25, 0, -0.12] },
  titan: { head: head.titan, chest: (g, b) => wear.chest(g, b, 0x3b5578, 0x2a3c58, 0xff9a2e, true), feet: () => boot(0x3b5578, 0x2a3c58), hold: hold.titan, lean: [0.2, 0, -0.1] },
  diamond: { head: head.diamond, chest: (g, b) => wear.blocks(g, b), feet: () => boot(0x4fe0d6, 0x2fb9b4), hold: hold.diamond, lean: [0.15, 0.42, -0.12] },
  hunter: { head: head.hunter, chest: (g, b) => wear.chest(g, b, 0xef7f2a, 0xc83a2e, 0x5cf08a, true), feet: () => boot(0xef7f2a, 0xc83a2e), hold: hold.hunter, lean: [1.25, 0, -0.75] },
  kaiju: { head: head.kaiju, feet: () => boot(0x4c6b5e, 0x5d7f70) },
  street: { head: head.afro, eyes: 'gold', chest: (g, b) => wear.chain(g, b), feet: () => shoe(0xe0453a), hold: hold.street, lean: [-0.35, 0, 0.5], high: true },
  rock: { head: head.quiff, eyes: 'dark', chest: (g, b) => { wear.cape(g, b, 0x453651, 0xd8d8e6); wear.belt(g, b, 0x33283c); }, feet: () => shoe(0x33283c, 0x5a4a6a, C.gold, 0.3), hold: hold.rock, lean: [0, 0, 0], high: true },
  star: { head: head.star, chest: (g, b) => { wear.cape(g, b, 0x3d6fd6, C.gold); wear.belt(g, b, 0xe23b34); }, feet: () => shoe(0xe23b34, 0xffffff, C.gold) },
};
// Where things go on each form. head: [x, y, z of the point between the eyes, size, size sideways, lean]; body: [height of the chest, size]
const FIT = {
  egg: { head: [0, 1.1, 0, 1.12] }, chick: { head: [0, 1.4, 0.08, 0.93], body: [0.8, 0.6], feet: 0.75 }, noodle: { head: [0, 1.78, 0, 0.93], body: [0.75, 0.5], feet: 0.75 },
  cool: { head: [0, 1.66, 0, 1.06], body: [1.05, 0.85] }, puff: { head: [0, 1.32, 0, 1.45, 1.9], body: [0.72, 0.42] }, tall: { head: [0, 2.1, 0, 0.78], body: [1.02, 0.95] },
  runner: { head: [0, 2.1, 0.84, 0.68, 0.68, 0.12] }, flyer: { head: [0, 1.84, 0, 0.88], body: [1.0, 0.85] }, big: { head: [0, 1.62, 0, 1], body: [1.02, 1] }, king: { head: [0, 1.8, 0, 1.1], body: [1.14, 1.12] },
};
/** Builds a form with an outfit on. */
export function dressed(form, name) {
  const o = LOOKS[name], f = FIT[form]; if (!o || !f) return forms[form]();
  setHat('none'); const g = forms[form](); setHat('');
  const find = (part, side) => { let r = null; g.traverse((c) => { if (c.userData.part === part && (side === undefined || c.userData.side === side)) r ??= c; }); return r; };
  // the head
  const [x, y, z, s, wide = s, lean = 0] = f.head, h = G(), gear = o.head(); gear.position.y = -1.62; if (o.eyes) { const e = glasses(o.eyes); e.position.y = -1.62; h.add(e); } h.add(gear);
  if (name === 'diamond') h.children.at(-1).position.y += 0.1;
  h.scale.set(wide, s, form === 'puff' ? 1.55 : s); at(h, x, y, z, lean); (form === 'runner' ? g.children[0] : find('neck')?.children[0] || find('sit')?.children[0] || g).add(h);
  // the body
  if (f.body && o.chest) { const root = form === 'flyer' ? g.children[0] : g, solid = root.children.filter((c) => c.isMesh), body = g.userData.body || solid[form === 'noodle' ? 2 : 0], [c, k] = f.body; o.chest(root, { body, k, y: (v) => c + (v - 1.02) * k }); }
  // the feet
  if (!g.userData.seated && o.feet) for (const side of [-1, 1]) { const l = find('leg', side); if (!l) continue; const p = o.feet(); p.scale.setScalar(f.feet || 1); l.add(at(p, 0, -(l.userData.top ?? l.position.y), 0, 0, side * 0.12)); }
  // what he holds: the wing reaches forward to the grip
  const w = o.hold && !g.userData.seated && find('wing', 1);
  if (w) {
    const k = form === 'big' || form === 'king' || form === 'puff' ? 1 : form === 'chick' || form === 'noodle' ? 0.66 : 0.85, arm = G(), to = (o.high ? new THREE.Vector3(-0.1, 0.05, 0.86) : new THREE.Vector3(0.24, -0.38, 0.48)).multiplyScalar(k);
    if (o.high && form === 'puff') to.z = 1.05; const a = rodTaper([0, 0, 0], to.toArray(), 0.19 * k, 0.13 * k, C.feather), it = o.hold(); it.scale.setScalar(k);
    if (name === 'rock') it.scale.y = (w.position.y + to.y) / 1.3; // the stand reaches the ground
    arm.add(a, at(ball(0.16 * k, 0.14 * k, 0.16 * k, C.feather, { detail: 1 }), ...to.toArray()), at(it, ...to.toArray(), ...o.lean)); arm.userData = { part: 'wing', side: 1 };
    w.parent.add(at(arm, w.position.x - 0.06, w.position.y, w.position.z)); w.removeFromParent();
  }
  return g;
}
