// The live farm of the Chad 3D theme: real-time 3D with a small cast that acts on its own.
// Bundled into themes/chad_poly/scene3d.js by scene3d.mjs. caasi-keeper.js mounts it (see "Live scene" in themes/README.md).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { C, at, ball, box, cage as cageFront, comb, cone, facet, forms, hash, leg, nest, rod, rodTaper, setHat, setPose, smooth, star, tail, tub as tubModel, turned, wing } from './chad-poly-models.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const { sin, cos, PI, abs, max, min, random, hypot, atan2, sqrt } = Math;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => { const k = clamp(t); return k * k * (3 - 2 * k); };
const damp = (a, b, rate, dt) => mix(b, a, Math.exp(-rate * dt));
const turnTo = (a, b, rate, dt) => a + atan2(sin(b - a), cos(b - a)) * (1 - Math.exp(-rate * dt));
const pick = (l) => l[Math.floor(random() * l.length)];
const rnd = (a, b) => a + random() * (b - a);

// ---------- Materials: everything shares two, colours sit in the vertices ----------
function toon(side) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, side });
  m.onBeforeCompile = (s) => {
    // Soft light around the edges lifts the figures off the background
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'float rimK = pow(1.0 - saturate(dot(normalize(normal), normalize(vViewPosition))), 3.0);\noutgoingLight += diffuseColor.rgb * rimK * 0.55;\n#include <opaque_fragment>');
  };
  return m;
}
const MAT = { front: toon(THREE.FrontSide), double: toon(THREE.DoubleSide) };
// Transparent things must not change the alpha channel, because it carries that mark
const soft = (m) => Object.assign(m, { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
const FAR = 1.5; // how far the camera stands back: everything on the farm gets this much smaller
const FIGURE = 0.5; // alpha that marks what gets an outline in the pixel picture
function markFigure(root) {
  root.traverse((o) => {
    const m = o.material; if (!m || m.userData.marked) return; m.userData.marked = true;
    const inner = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { inner.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>\ngl_FragColor.a = ${FIGURE};`); };
    m.customProgramCacheKey = () => `figure ${inner}`;
  });
}
let inked = true; // the pixel look draws its own outlines
const INK = new THREE.MeshBasicMaterial({ color: 0x4a2f2a, side: THREE.BackSide });
INK.onBeforeCompile = (s) => { s.vertexShader = `attribute vec3 grow;\n${s.vertexShader}`.replace('#include <begin_vertex>', 'vec3 transformed = position + grow;'); };

function baked(meshes, inverse) {
  const list = meshes.map((m) => {
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, m.matrixWorld));
    const n = g.attributes.position.count, own = g.attributes.color, col = new Float32Array(n * 3), c = m.material.color;
    for (let i = 0; i < n; i++) { col[i * 3] = c.r * (own ? own.getX(i) : 1); col[i * 3 + 1] = c.g * (own ? own.getY(i) : 1); col[i * 3 + 2] = c.b * (own ? own.getZ(i) : 1); }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', g.attributes.position); out.setAttribute('normal', g.attributes.normal); out.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return out;
  });
  return mergeGeometries(list);
}
function inkShell(geo, width) {
  const p = geo.attributes.position, n = geo.attributes.normal, sum = new Map(), key = (i) => `${Math.round(p.getX(i) * 400)},${Math.round(p.getY(i) * 400)},${Math.round(p.getZ(i) * 400)}`;
  for (let i = 0; i < p.count; i++) { const k = key(i), v = sum.get(k) || V(); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); sum.set(k, v); }
  const grow = new Float32Array(p.count * 3);
  sum.forEach((v) => v.normalize().multiplyScalar(width));
  for (let i = 0; i < p.count; i++) sum.get(key(i)).toArray(grow, i * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', p); g.setAttribute('grow', new THREE.BufferAttribute(grow, 3));
  return new THREE.Mesh(g, INK);
}
/** Merges all meshes below root into one, keeping the marked parts movable. */
function bake(root, { ink = 0, cast = true } = {}) {
  const parts = [], meshes = { front: [], double: [] }, gone = [];
  root.updateMatrixWorld(true);
  (function walk(o) {
    for (const c of o.children) {
      if (c.userData.part) { parts.push(c); continue; }
      if (c.isMesh && !c.userData.keep) { (c.material.side === THREE.DoubleSide ? meshes.double : meshes.front).push(c); gone.push(c); }
      walk(c);
    }
  })(root);
  const inverse = root.matrixWorld.clone().invert(), made = [];
  for (const k of ['front', 'double']) if (meshes[k].length) {
    const m = new THREE.Mesh(baked(meshes[k], inverse), MAT[k]);
    m.castShadow = cast; m.receiveShadow = true;
    made.push(m);
    if (ink && inked && k === 'front') made.push(inkShell(m.geometry, ink));
  }
  parts.forEach((p) => root.attach(p));
  gone.forEach((m) => m.removeFromParent());
  if (made.length) root.add(...made);
  parts.forEach((p) => { p.userData.base = p.rotation.clone(); bake(p, { ink: ink / (p.scale.x || 1), cast }); });
  return root;
}
const group = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const part = (name, x, y, z, ...c) => { const g = at(group(...c), x, y, z); g.userData.part = name; return g; };

// ---------- Farm ----------
const hillAt = (x, z) => (z > -3.2 ? 0 : (-z - 3.2) * 0.035 + max(0, sin(x * 0.24 + 1.4) + 0.55) * min(1, (-z - 3.2) / 9) * 0.95);
const yard = (x, z) => (x / 4.6) ** 2 + ((z - 0.35) / 1.95) ** 2;
function buildFarm() {
  const env = group();
  const geo = new THREE.PlaneGeometry(80, 46, 100, 62).rotateX(-PI / 2).translate(0, 0, -12).toNonIndexed(), p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = Math.round(p.getX(i) * 100) / 100, z = Math.round(p.getZ(i) * 100) / 100;
    const nx = x + (hash(x, z, 1) - 0.5) * 0.5, nz = z + (hash(x, z, 2) - 0.5) * 0.5;
    p.setXYZ(i, nx, hillAt(nx, nz) + (nz < -3 ? (hash(x, z, 3) - 0.5) * 0.12 : 0), nz);
  }
  const col = new Float32Array(p.count * 3), c = new THREE.Color(), d = new THREE.Color();
  for (let i = 0; i < p.count; i += 3) {
    const x = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, z = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
    const n = hash(x, z, 5), wave = sin(x * 0.55 + z * 0.8) * 0.5 + 0.5;
    c.set(0x7fc551).lerp(d.set(0xa3d861), wave * 0.55 + n * 0.25).lerp(d.set(0x5aa84c), n > 0.82 ? 0.45 : 0);
    const y = yard(x, z) + (n - 0.5) * 0.3, path = abs(x + 3.6 + (z + 1) * 0.35) < 0.75 && z < -0.6 && z > -4 ? 0.8 : 9;
    if (min(y, path) < 1) c.set(0xe9c78b).lerp(d.set(0xd8ad6c), n * 0.8); else if (y < 1.22) c.lerp(d.set(0xcdbb6c), 0.55);
    for (let k = 0; k < 3; k++) c.toArray(col, (i + k) * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const land = new THREE.Mesh(geo, toon(THREE.FrontSide));
  // Its own material: the hills get no outline
  land.receiveShadow = true; land.material.userData.marked = true;

  // Barn
  const barn = group(), wall = 0xd8483a, wallDark = 0xb93a30, cream = 0xfff1d8, roof = 0x6b4358;
  barn.add(at(box(3, 2, 2.6, wall), 0, 1, 0));
  for (let i = 0; i < 9; i++) barn.add(at(box(0.03, 2, 0.02, wallDark), -1.32 + i * 0.33, 1, 1.31));
  const gable = new THREE.Shape([[-1.5, 2], [-1.32, 2.7], [0, 3.4], [1.32, 2.7], [1.5, 2]].map(([x, y]) => new THREE.Vector2(x, y)));
  barn.add(at(facet(new THREE.ExtrudeGeometry(gable, { depth: 2.6, bevelEnabled: false }), wall, { jitter: 0 }), 0, 0, -1.3));
  for (const s of [-1, 1]) {
    barn.add(at(box(0.92, 0.13, 3.05, roof), s * 1.5, 2.32, 0, 0, 0, s * -1.32), at(box(1.64, 0.13, 3.05, roof), s * 0.68, 3.1, 0, 0, 0, s * -0.49));
    for (let k = 0; k < 7; k++) barn.add(at(box(1.62, 0.05, 0.05, 0x82566d), s * 0.69, 3.19, -1.35 + k * 0.45, 0, 0, s * -0.49));
    barn.add(at(box(0.1, 2.05, 0.1, cream), s * 1.5, 1, 1.3));
  }
  barn.add(at(box(1.34, 1.5, 0.08, cream), 0, 0.75, 1.32), at(box(1.12, 1.3, 0.08, 0xa8342d), 0, 0.68, 1.36), at(box(0.62, 0.62, 0.08, cream), 0, 2.45, 1.32), at(box(0.42, 0.42, 0.08, 0xffd97a), 0, 2.45, 1.36));
  for (const s of [-1, 1]) barn.add(at(box(0.11, 1.64, 0.05, cream), 0, 0.68, 1.42, 0, 0, s * 0.7));
  barn.add(at(box(0.04, 0.42, 0.03, cream), 0, 2.45, 1.41), at(box(0.42, 0.04, 0.03, cream), 0, 2.45, 1.41));
  at(barn, -4.7, 0, -4.3, 0, 0.5); env.add(barn);
  // Windmill (the sails turn)
  const mill = group();
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) mill.add(rod([x, 0, z], [x * 0.25, 3.5, z * 0.25], 0.045, 0xb9b2a6, 4));
  for (const y of [0.9, 1.8, 2.7]) { const w = 0.5 * (1 - y / 4.7); for (const s of [-1, 1]) mill.add(rod([-w, y, s * w], [w, y, s * w], 0.03, 0xb9b2a6, 4), rod([s * w, y, -w], [s * w, y, w], 0.03, 0xb9b2a6, 4)); }
  at(mill, 4.1, hillAt(4.1, -7) - 0.1, -7); env.add(mill);
  const sails = at(group(), 4.1, hillAt(4.1, -7) + 3.5, -6.7);
  for (let i = 0; i < 10; i++) { const b = at(box(0.2, 0.78, 0.03, i % 2 ? 0xf6efe2 : 0xe05a48), 0, 0.62, 0, 0, 0.35), h = group(b); h.rotation.z = (i / 10) * PI * 2; sails.add(h); }
  sails.add(at(ball(0.13, 0.13, 0.1, 0x7a6a60, { detail: 1 }), 0, 0, 0.03)); bake(sails);

  const tree = (x, z, s, leaf, fruit = true) => {
    const t = group();
    t.add(rodTaper([0, 0, 0], [0.03, 1.3, 0], 0.21, 0.13, 0x8a5a3c), rodTaper([0, 0.9, 0], [0.5, 1.6, 0.1], 0.1, 0.06, 0x8a5a3c));
    [[0, 1.9, 0, 0.95], [0.62, 2.0, 0.1, 0.62], [-0.6, 1.95, 0.12, 0.6], [0.12, 2.6, 0, 0.72], [-0.2, 2.1, 0.55, 0.55]].forEach(([a, b, d2, r], i) => t.add(at(ball(r, r * 0.88, r, new THREE.Color(leaf).offsetHSL(0, 0, (i - 2) * 0.018).getHex(), { detail: 1, jitter: 0.16, tint: 0.16 }), a, b, d2)));
    if (fruit) for (let i = 0; i < 8; i++) { const a = -1.4 + hash(i, x, 1) * 2.8, y = 1.6 + hash(i, x, 2) * 1.2; t.add(at(ball(0.095, 0.1, 0.095, 0xf2473b, { detail: 1 }), sin(a) * 0.98, y, 0.25 + cos(a) * 0.75)); }
    t.scale.setScalar(s); env.add(at(t, x, hillAt(x, z), z, 0, hash(x, z, 1) * 0.6 - 0.3));
  };
  tree(4.7, -2.9, 1.05, 0x55ad4f); tree(6.9, -4.6, 1.15, 0x67b956); tree(-8.4, -4.2, 1.2, 0x5cb053); tree(2.5, -8.8, 0.8, 0x79c062, false); tree(9.8, -3.2, 1.1, 0x55ad4f); tree(-11.4, -3.4, 1.15, 0x67b956);
  const pine = (x, z, s) => { const t = group(rodTaper([0, 0, 0], [0, 0.8, 0], 0.15, 0.12, 0x8a5a3c)); [[0.95, 1], [0.78, 1.55], [0.58, 2.05], [0.36, 2.5]].forEach(([r, y], i) => t.add(at(cone(r, 0.95, 8, new THREE.Color(0x2f8a5c).offsetHSL(0, 0, i * 0.025).getHex(), { jitter: 0.09, tint: 0.12 }), 0, y, 0, 0, i))); t.scale.setScalar(s); env.add(at(t, x, hillAt(x, z), z)); };
  [[-3.4, -9.5, 0.8], [-2.5, -11, 1], [3.6, -10.4, 0.75], [7.6, -10, 1.1], [9, -11.5, 1.3], [-7.6, -10, 1], [-9.4, -11, 1.25], [12.5, -9, 1.2], [-13.5, -8.5, 1.2], [5, -13, 0.9], [-4.6, -13, 1.1], [5.6, -12.4, 0.9]].forEach((a) => pine(...a));
  // Wooden fence like on the concept picture
  const post = (x, z) => env.add(at(box(0.17, 0.95, 0.17, 0x8f6142, { jitter: 0.04 }), x, 0.45, z, 0, hash(x, z, 1) * 0.4, (hash(x, z, 2) - 0.5) * 0.08));
  const rails = (x1, z1, x2, z2) => { for (const y of [0.36, 0.7]) env.add(rod([x1, y + (hash(x1, y, 1) - 0.5) * 0.06, z1 + 0.1], [x2, y + (hash(x2, y, 2) - 0.5) * 0.06, z2 + 0.1], 0.055, y > 0.5 ? 0xa87551 : 0x9b6a48, 5)); };
  const line = [[-2.1, -2.55], [-0.85, -2.7], [0.4, -2.75], [1.65, -2.7], [2.9, -2.55], [3.95, -2.15], [6.2, -2.0], [7.5, -2.1], [8.8, -2.2], [10.1, -2.2]];
  line.forEach(([x, z], i) => { post(x, z); if (i && i !== 6) rails(...line[i - 1], x, z); });
  [[-6.8, -2.3], [-8, -2.2], [-9.3, -2.2], [-10.6, -2.1]].forEach(([x, z], i, l) => { post(x, z); if (i) rails(...l[i - 1], x, z); });
  // Hay bales, trough, milk can, pumpkins
  const bale = (x, y, z, ry, s = 1) => {
    const b = group(box(1.1, 0.62, 0.7, 0xf0c558, { jitter: 0.07, tint: 0.2 }));
    for (const k of [-0.28, 0.28]) b.add(at(box(0.05, 0.655, 0.735, 0x9a6a3c, { jitter: 0 }), k, 0, 0));
    for (let i = 0; i < 26; i++) b.add(at(cone(0.022, 0.2, 3, i % 2 ? 0xffdc7c : 0xd9a63f, { jitter: 0 }), (hash(i, x, 1) - 0.5) * 1.1, (hash(i, x, 2) - 0.5) * 0.66, (hash(i, x, 3) > 0.3 ? 1 : -1) * 0.35, hash(i, x, 4) * 3, 0, hash(i, x, 5) * 6));
    b.scale.setScalar(s); env.add(at(b, x, y, z, 0, ry));
  };
  bale(3.1, 0.31, -1.55, -0.25); bale(3.35, 0.9, -1.62, 0.12, 0.92); bale(4.35, 0.31, -1.2, 0.3); bale(-2.55, 0.29, -2.0, 0.35, 0.9); bale(-7.2, 0.31, -0.9, 0.5); bale(7.4, 0.31, -0.7, -0.4);
  const trough = group(at(box(1.15, 0.08, 0.42, 0x9b6a48), 0, 0.12, 0), at(box(1.15, 0.26, 0.06, 0xa87551), 0, 0.24, 0.22, 0.15), at(box(1.15, 0.26, 0.06, 0x8f6142), 0, 0.24, -0.22, -0.15), at(box(0.06, 0.3, 0.5, 0x8f6142), -0.58, 0.22, 0), at(box(0.06, 0.3, 0.5, 0x8f6142), 0.58, 0.22, 0), at(box(1.08, 0.02, 0.4, 0x7fd0f2), 0, 0.29, 0));
  env.add(at(trough, 1.45, 0, -1.35, 0, -0.08));
  env.add(at(turned([[0, 0], [0.2, 0], [0.22, 0.38], [0.13, 0.5], [0.15, 0.6], [0, 0.6]], 0xb9c6cf, 10), -2.9, 0, -1.35));
  const pumpkin = (x, z, s) => { const g = group(); for (let i = 0; i < 7; i++) { const a = (i / 7) * PI * 2; g.add(at(ball(0.15, 0.19, 0.15, i % 2 ? 0xf58b2c : 0xe87a1f, { detail: 1 }), sin(a) * 0.12, 0.18, cos(a) * 0.12)); } g.add(rod([0, 0.32, 0], [0.04, 0.46, 0], 0.03, 0x5c8a3c, 5)); g.scale.setScalar(s); env.add(at(g, x, 0, z)); };
  pumpkin(-3.45, -1.15, 1); pumpkin(-3.85, -0.8, 0.75); pumpkin(4.95, 0.2, 0.9);
  for (let i = 0; i < 26; i++) { const x = (hash(i, 9, 1) - 0.5) * 24, z = -2 + hash(i, 9, 2) * 5; if (yard(x, z) < 1.35) continue; env.add(at(ball(0.09 + hash(i, 1, 9) * 0.1, 0.07, 0.1, 0xb9b3a8, { detail: 0 }), x, 0.03, z)); }
  for (let i = 0; i < 44; i++) { // flowers
    const x = (hash(i, 4, 1) - 0.5) * 24, z = -2.3 + hash(i, 4, 2) * 5.4; if (yard(x, z) < 1.25) continue;
    const c2 = [0xffffff, 0xffd84d, 0xff8fa0, 0xb99cf0][i % 4], y = 0.2 + hash(i, 4, 3) * 0.1;
    env.add(rod([x, 0, z], [x, y, z], 0.012, 0x4c9a3e, 3)); for (let k = 0; k < 5; k++) env.add(at(ball(0.05, 0.028, 0.05, c2, { detail: 0, jitter: 0 }), x + sin(k * 1.257) * 0.065, y, z + cos(k * 1.257) * 0.065)); env.add(at(ball(0.04, 0.035, 0.04, 0xf5a623, { detail: 0, jitter: 0 }), x, y + 0.02, z));
  }
  bake(env); env.add(land);

  // Grass that moves in the wind
  const blade = mergeGeometries([-1, 0, 1].map((k) => new THREE.ConeGeometry(0.035, 0.3 + (k ? 0 : 0.08), 3).translate(0, 0.15, 0).rotateZ(-k * 0.38).translate(k * 0.05, 0, 0)));
  const grassMat = new THREE.MeshStandardMaterial({ roughness: 0.9 }), wind = { value: 0 };
  grassMat.onBeforeCompile = (s) => { s.uniforms.wind = wind; s.vertexShader = `uniform float wind;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];\ntransformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;'); };
  const spots = []; for (let i = 0; i < 520; i++) { const x = (hash(i, 7, 1) - 0.5) * 26, z = -6.5 + hash(i, 7, 2) * 9.8; if (yard(x, z) > 1.2) spots.push([x, z, i]); }
  const grass = new THREE.InstancedMesh(blade, grassMat, spots.length), m = new THREE.Matrix4(), q = new THREE.Quaternion();
  spots.forEach(([x, z, i], k) => { const s = 0.7 + hash(i, 7, 3) * 0.8; m.compose(V(x, hillAt(x, z), z), q.setFromAxisAngle(V(0, 1, 0), hash(i, 7, 4) * 6), V(s, s, s)); grass.setMatrixAt(k, m); grass.setColorAt(k, c.set(0x5fae3f).lerp(d.set(0xa6dc5c), hash(i, 7, 5))); });
  grass.receiveShadow = true;
  const clouds = [[-1, 6.3, -20, 0.8], [8, 5.6, -20, 0.95], [-9, 6, -21, 0.9], [16, 6.6, -23, 1], [-17, 6.4, -22, 1], [4, 7, -25, 1.3], [-5, 6.9, -25, 1.25], [12, 5.2, -26, 1.1], [-13, 5.1, -26, 1.15], [0, 5, -27, 1.1]].map(([x, y, z, s]) => {
    const g = group();
    [[-1.4, 0, 0.8], [-0.4, 0.42, 1.15], [0.75, 0.3, 0.95], [1.6, -0.05, 0.7], [0.2, -0.2, 1]].forEach(([a, b, r]) => g.add(at(ball(r, r * 0.72, r * 0.7, 0xffffff, { detail: 2, jitter: 0.08, tint: 0.02 }), a, b, 0)));
    bake(g, { cast: false }); g.scale.setScalar(s); g.userData.s = s; g.children.forEach((k) => { k.receiveShadow = false; k.material = CLOUD; }); return at(g, x, y, z);
  });
  return { root: group(env, grass, sails, ...clouds), wind, sails, clouds };
}
const CLOUD = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x9fc4d8, emissiveIntensity: 0.55, roughness: 1 });

// ---------- Birds ----------
function henModel(body, dark, scale) {
  const g = group();
  g.add(at(ball(0.36, 0.34, 0.47, body, { detail: 2 }), 0, 0.66, -0.02, -0.12), at(ball(0.27, 0.3, 0.27, body), 0, 0.72, 0.27));
  const neck = part('neck', 0, 0.78, 0.26);
  neck.add(rodTaper([0, -0.04, 0], [0, 0.36, 0.14], 0.2, 0.115, body), at(ball(0.15, 0.155, 0.16, body), 0, 0.42, 0.16));
  const top = at(comb(0.55), 0, 0.57, 0.17); neck.add(top, at(cone(0.055, 0.15, 4, C.beak, { jitter: 0 }), 0, 0.4, 0.35, PI / 2 + 0.1), at(ball(0.035, 0.075, 0.035, C.red, { detail: 1 }), 0, 0.3, 0.29));
  for (const x of [-1, 1]) { const e = at(group(), x * 0.105, 0.46, 0.255); e.userData.part = 'eye'; e.add(smooth(0.042, 0xffffff), at(smooth(0.028, C.ink), x * 0.012, 0, 0.02)); neck.add(e); }
  g.add(neck);
  for (const s of [-1, 1]) { const w = part('wing', s * 0.33, 0.8, 0.06); w.userData.side = s; [[0, 0.3], [-0.13, 0.25], [-0.25, 0.19]].forEach(([z, h], i) => w.add(at(ball(0.055, h, 0.13, i ? dark : body, { detail: 1 }), 0, -0.14 - i * 0.015, z, 0.75))); g.add(w); }
  const t = part('tail', 0, 0.86, -0.42); [-0.6, -0.2, 0.2, 0.6].forEach((a, i) => { const f = at(ball(0.07, 0.3 - abs(a) * 0.1, 0.04, i % 2 ? dark : body, { detail: 1 }), sin(a) * 0.16, 0.16, -0.05); f.rotation.z = -a * 0.7; t.add(f); }); t.rotation.x = -0.5; g.add(t);
  g.add(leg(-0.15, 0.4), leg(0.15, 0.4));
  g.scale.setScalar(scale);
  return g;
}
function chickModel() {
  const g = group();
  g.add(at(ball(0.3, 0.29, 0.31, 0xffd84f), 0, 0.38, 0)); const n = part('neck', 0, 0.55, 0.06); n.add(at(ball(0.23, 0.22, 0.22, 0xffe06a), 0, 0.14, 0.05), at(cone(0.055, 0.12, 4, C.beak, { jitter: 0 }), 0, 0.12, 0.29, PI / 2));
  for (const x of [-0.11, 0.11]) { const e = part('eye', x, 0.18, 0.235, smooth(0.034, C.ink)); n.add(e); } g.add(n);
  for (const s of [-1, 1]) { const w = part('wing', s * 0.27, 0.46, 0, at(ball(0.05, 0.14, 0.11, 0xf6c437, { detail: 1 }), 0, -0.1, -0.02, 0.4)); w.userData.side = s; g.add(w); }
  g.add(leg(-0.1, 0.2), leg(0.1, 0.2)); g.scale.setScalar(0.42);
  return g;
}
const FORMS = Object.keys(forms);
// He gets a little taller with every form
const SIZE = { egg: 0.4, chick: 0.385, noodle: 0.335, cool: 0.38, puff: 0.42, tall: 0.375, runner: 0.415, flyer: 0.425, big: 0.45, king: 0.45 };
function chadModel(i, hat) {
  setPose({ act: 'idle', t: 0 }); setHat(hat);
  const name = FORMS[i] || FORMS[0], g = forms[name]();
  setPose(null); setHat('');
  if (name === 'runner') { g.children[0].rotation.y = 0; g.children[0].position.x = 0; }
  g.scale.setScalar(SIZE[name]);
  return g;
}
class Bird {
  constructor(model, { ink = 0.02, hop = false, size = 1 } = {}) {
    this.root = group(); this.body = group(); this.tilt = group(this.body); this.root.add(this.tilt);
    const s = model.scale.x; model.scale.setScalar(1);
    bake(model, { ink });
    this.p = { leg: [], wing: [], tail: [], eye: [], neck: [], sit: [] };
    this.seated = Boolean(model.userData.seated); this.waddle = model.userData.waddle || 0.07;
    const HIP = this.seated ? 0 : 0.5; this.hip = HIP;
    const inner = at(group(), 0, -HIP, 0);
    for (const c of [...model.children]) { if (c.userData.part === 'leg') this.root.add(c); else inner.add(c); }
    this.body.add(inner); this.tilt.position.y = HIP;
    this.root.traverse((o) => { if (o.userData.part) this.p[o.userData.part].push(o); });
    this.scale = s * size; this.root.scale.setScalar(this.scale);
    this.height = new THREE.Box3().setFromObject(this.root).max.y;
    Object.assign(this, { hop: hop || !this.p.leg.length, pos: V(), h: 0, v: 0, phase: random(), peck: 0, flap: 0, joy: 0, blink: rnd(1, 4), goal: null, held: false, y: 0, vy: 0, want: 0, shake: 0, think: rnd(0, 3), squash: 0, startled: 0, gaze: 0, wob: 0, duck: 0, sail: 0, glide: 0, tub: false, perch: 0, doze: 0 });
  }
  go(x, z, speed) { if (!this.seated && !this.tub) this.goal = { x, z, speed }; }
  get busy() { return Boolean(this.goal); }
  jump(v = 2.2) { if (this.seated) this.wob = 1; else if (this.y <= 0) this.vy = v; }
  update(dt, time) {
    if (this.goal && !this.held) {
      const dx = this.goal.x - this.pos.x, dz = this.goal.z - this.pos.z, d = hypot(dx, dz);
      if (d < 0.07) { this.goal = null; } else { this.h = turnTo(this.h, atan2(dx, dz), 9, dt); this.v = damp(this.v, min(this.goal.speed, d * 5 + 0.15), 8, dt); }
    }
    if (!this.goal) this.v = damp(this.v, 0, 12, dt);
    if (!this.held) { const lim = max(0, cos(0)); this.pos.x += sin(this.h) * this.v * dt * lim; this.pos.z += cos(this.h) * this.v * dt * lim; }
    this.glide = damp(this.glide, this.sail ? 1 : 0, 6, dt);
    if (this.sail && !this.held) { this.y = damp(this.y, this.sail + sin(time * 2.6) * 0.07, 1.9, dt); this.vy = 0; } // carried by his wings
    else if (this.y > 0 || this.vy > 0) { this.vy -= 9 * dt; this.y += this.vy * dt; if (this.y <= 0) { this.y = 0; this.vy = 0; this.squash = 1; } }
    this.squash = damp(this.squash, 0, 9, dt);
    const run = clamp(this.v / 0.6) * (1 - this.glide), fast = clamp((this.v - 1) / 1.5);
    this.phase += (this.v * dt) / (this.hop ? 0.55 : 0.62 * max(0.6, this.scale / 0.4));
    const w = this.phase * PI * 2;
    this.p.leg.forEach((l) => { const a = w + (l.userData.side > 0 ? PI : 0); l.rotation.x = l.userData.base.x + (this.held ? 0.5 + sin(time * 5 + l.userData.side) * 0.12 : -sin(a) * (0.65 + fast * 0.35) * run); l.position.y = (l.userData.y ??= l.position.y) + max(0, cos(a)) * 0.1 * run; });
    this.peck = damp(this.peck, this.want, 12, dt);
    const flap = max(this.flap, fast * 0.8, this.y > 0.02 ? 0.9 : 0, this.joy * 0.5);
    this.p.wing.forEach((o) => { const s = o.userData.side; o.rotation.z = o.userData.base.z + s * mix(flap * (0.75 + 0.6 * sin(time * 26)) + 0.05 * sin(time * 2.2), 1.45 + 0.28 * sin(time * 6), this.glide); });
    this.p.tail.forEach((o) => { o.rotation.z = o.userData.base.z + sin(time * (3 + run * 9)) * (0.06 + this.joy * 0.25); });
    this.p.neck.forEach((o) => { o.rotation.x = o.userData.base.x + this.peck * 1.45 + fast * 0.35 + (run ? sin(w * 2) * 0.12 * run : 0); });
    this.blink -= dt; if (this.blink < 0) this.blink = rnd(1.8, 5);
    const lid = this.doze ? 0.08 : this.joy > 0.6 ? 0.25 : this.blink < 0.13 ? 0.1 : this.startled ? 1.25 : 1;
    this.p.eye.forEach((o) => { o.scale.y = damp(o.scale.y, lid, 30, dt); });
    const hopY = this.hop ? abs(sin(w / 2)) * 0.32 * run : abs(sin(w)) * 0.05 * run, breathe = sin(time * 2.4 + this.scale * 9) * 0.014;
    const nod = this.p.neck.length ? 0.45 : this.hop ? 0.4 : 0.72;
    this.up = damp(this.up || 0, this.gaze, 5, dt);
    this.tilt.rotation.set(this.peck * nod - this.up * 0.42 + fast * 0.22 - this.joy * 0.08, 0, (this.hop ? 0 : sin(w) * this.waddle * run) + sin(time * 40) * this.shake * 0.06 + sin(time * 7) * this.joy * 0.09 - this.glide * 0.16 * sin(time * 1.7));
    this.tilt.position.y = this.hip + hopY - this.peck * (this.p.neck.length ? 0.03 : 0.06);
    if (this.seated) { // rocks like a roly-poly, leans over the rim to eat, ducks when scared
      this.wob = damp(this.wob, this.joy * 0.45, 1.3, dt); this.duck = damp(this.duck, this.startled && !this.held ? 1 : 0, 9, dt);
      const sway = 0.045 + this.wob * 0.24;
      this.tilt.rotation.set(sin(time * 1.9 + 1) * sway * 0.45 + this.peck * 0.2 - this.up * 0.12, 0, sin(time * (2.3 + this.wob * 4)) * sway + sin(time * 40) * (this.shake + this.duck) * 0.02);
      this.p.sit.forEach((o) => { o.position.y = (o.userData.y ??= o.position.y) - this.duck * 0.42; o.rotation.set(this.peck * 0.95 - this.up * 0.2, sin(time * 0.7) * 0.25 * (1 - this.peck), sin(time * 2.3 - 0.7) * sway * 0.8); });
    }
    this.body.scale.set(1 + this.squash * 0.14 - breathe, 1 - this.squash * 0.18 + breathe, 1 + this.squash * 0.14 - breathe);
    this.perch = damp(this.perch, this.tub === 'in' ? 0.26 : 0, 14, dt);
    if (!this.held) { this.root.position.set(this.pos.x, this.y + this.perch, this.pos.z); this.root.rotation.set(0, this.h, 0); }
  }
}

// ---------- The keeper ----------
const SKIN = [0xf7c39d, 0xf3bd97, 0xf2a789], HAIR = 0x4a3126;
const FACES = { // brow height, brow slant, eyelid (0 open, 1 shut), smile, mouth open, pupil size
  smile: [0.02, -0.12, 0.05, 0.9, 0, 1], laugh: [0.04, -0.15, 0.2, 1, 0.75, 1], love: [0.045, -0.3, 0.82, 1, 0, 1], care: [0.03, -0.3, 0.3, 0.7, 0.1, 1.05], wow: [0.07, -0.1, -0.1, 0.4, 0.6, 1.1],
  bored: [-0.015, 0.12, 0.42, -0.55, 0, 0.95], sly: [-0.01, 0.42, 0.45, 0.55, 0, 0.95], hungry: [0.03, -0.4, 0.3, -0.7, 0.15, 1], drool: [0.05, -0.05, 0, 0.25, 0.45, 1.25], sip: [0.03, 0, 0.75, 0, 0.12, 1],
  rage: [-0.035, 0.8, -0.1, -0.35, 1, 0.55], sneak: [-0.03, 0.75, 0.25, 0.85, 0.12, 0.6], evilgrin: [-0.03, 0.75, 0.05, 1, 0.8, 0.6], dizzy: [0.05, -0.4, 0.55, -0.3, 0.35, 0.5]
};
function plaid() {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), x = c.getContext('2d');
  x.fillStyle = '#c04a36'; x.fillRect(0, 0, 64, 64);
  x.globalAlpha = 0.55; x.fillStyle = '#66261f'; for (const p of [4, 36]) { x.fillRect(p, 0, 14, 64); x.fillRect(0, p, 64, 14); }
  x.globalAlpha = 0.8; x.fillStyle = '#e8a37a'; for (const p of [26, 58]) { x.fillRect(p, 0, 3, 64); x.fillRect(0, p, 64, 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (u, v) => { const k = t.clone(); k.repeat.set(u, v); return new THREE.MeshStandardMaterial({ map: k, roughness: 0.9 }); };
}
const A1 = 0.27, A2 = 0.26, L1 = 0.33, L2 = 0.33, HIPS = 0.72, SHOULDER = V(0.25, 0.5, 0);
const DOWN = V(0, -1, 0), tA = V(), tB = V(), tC = V(), tE = V();
/** Bends a two-piece limb so its end reaches the target. */
function reach(limb, from, to, pole) {
  const { a, b, up, lo, end } = limb;
  tA.copy(to).sub(from); const L = clamp(tA.length(), 0.06, a + b - 0.002); tA.normalize();
  const c = clamp((a * a + L * L - b * b) / (2 * a * L), -1, 1);
  tB.copy(pole).addScaledVector(tA, -pole.dot(tA)).normalize();
  tE.copy(from).addScaledVector(tA, a * c).addScaledVector(tB, a * sqrt(1 - c * c));
  tC.copy(from).addScaledVector(tA, L);
  up.position.copy(from); up.quaternion.setFromUnitVectors(DOWN, tB.copy(tE).sub(from).normalize());
  lo.position.copy(tE); lo.quaternion.setFromUnitVectors(DOWN, tB.copy(tC).sub(tE).normalize());
  end.position.copy(tC);
}
class Man {
  constructor(stage) {
    this.stage = stage;
    const kind = stage === 1, evil = stage === 3, ink = 0.011, skin = SKIN[stage - 1];
    this.root = group(); this.fall = group(); this.root.add(this.fall);
    this.torso = group(); this.head = group(); this.fall.add(this.torso);
    const cloth = plaid(), shirtC = 0xd8c9a6, denim = 0x47739f, trousers = kind ? denim : 0x454b5a;
    const shirtMat = (u, v) => (kind ? cloth(u, v) : null);
    const wear = (geo, u, v) => { const m = facet(geo, shirtC, { jitter: 0.008 }); if (kind) { const k = new THREE.Mesh(geo.index ? geo.toNonIndexed() : geo, shirtMat(u, v)); k.geometry.computeVertexNormals(); k.castShadow = k.receiveShadow = true; k.userData.keep = true; return k; } return m; };
    const tube = (r1, r2, len, c) => at(facet(new THREE.CylinderGeometry(r1, r2, len, 9), c, { jitter: 0.008 }), 0, -len / 2, 0);

    // Body
    const chest = group();
    chest.add(wear(new THREE.LatheGeometry([[0, -0.03], [0.215, -0.03], [0.235, 0.1], [0.225, 0.28], [0.265, 0.45], [0.23, 0.56], [0.1, 0.62], [0, 0.62]].map(([r, y]) => new THREE.Vector2(r, y)), 14).scale(1, 1, 0.86), 6, 3));
    chest.add(at(facet(new THREE.CylinderGeometry(0.09, 0.1, 0.14, 9), skin, { jitter: 0 }), 0, 0.64, 0));
    const wrap = (r0, r1, h, y, half, n, colorAt) => { for (let i = 0; i < n; i++) { const w = (half * 2) / n; const m = facet(new THREE.CylinderGeometry(r0, r1, h, 1, 1, true, -half + i * w, w).scale(1, 1, 0.9), colorAt(i), { jitter: 0, extra: { side: THREE.DoubleSide } }); chest.add(at(m, 0, y, 0)); } };
    if (kind) {
      wrap(0.25, 0.25, 0.2, 0.09, PI, 14, () => denim); wrap(0.268, 0.25, 0.26, 0.31, 0.78, 5, () => denim);
      chest.add(at(box(0.17, 0.12, 0.025, 0x3a669a), 0, 0.33, 0.24, 0.05), at(box(0.17, 0.02, 0.03, 0xf3cf86), 0, 0.385, 0.245, 0.05));
      for (const x of [-0.14, 0.14]) chest.add(rod([x, 0.42, 0.215], [x * 1.05, 0.6, 0.06], 0.028, 0x3a669a), rod([x * 1.05, 0.6, 0.06], [x * 0.7, 0.2, -0.215], 0.028, 0x3a669a), at(smooth(0.026, 0xffcf55), x, 0.42, 0.24));
    } else {
      wrap(0.226, 0.23, 0.12, 0.02, PI, 12, () => trousers);
      const apron = 0xfdfaf3, shade = 0xeee7da;
      wrap(0.268, 0.258, 0.32, 0.32, 0.72, 5, () => apron);
      for (const x of [-1, 1]) chest.add(rod([x * 0.16, 0.47, 0.2], [x * 0.09, 0.64, 0.02], 0.016, shade), rod([x * 0.2, 0.17, 0.155], [x * 0.05, 0.17, -0.215], 0.016, shade), at(ball(0.09, 0.04, 0.025, apron, { detail: 1 }), x * 0.08, 0.17, -0.235, 0, 0, x * 0.5));
      if (evil) chest.add(at(star(0.085, 0xe8412f), 0, 0.34, 0.235, 0.04));
      this.skirt = part('skirt', 0, 0.17, 0);
      for (let i = 0; i < 6; i++) { const w = 1.9 / 6; this.skirt.add(at(facet(new THREE.CylinderGeometry(0.262, evil ? 0.36 : 0.33, 0.44, 1, 2, true, -0.95 + i * w, w).scale(1, 1, 0.92), i % 2 ? shade : apron, { jitter: 0, extra: { side: THREE.DoubleSide } }), 0, -0.22, 0)); }
      this.skirt.add(at(box(0.2, 0.11, 0.02, shade), 0, -0.13, 0.275, -0.12)); chest.add(this.skirt);
    }
    this.chest = bake(chest, { ink }); this.torso.add(chest);

    // Limbs
    const limb = (parent, a, b, up, lo, end) => { [up, lo, end].forEach((g) => { bake(g, { ink }); parent.add(g); }); return { a, b, up, lo, end }; };
    const arm = (s) => {
      const up = group(), lo = group(), hand = group();
      const sleeve = kind ? A1 : A1 * 0.62;
      up.add(at(wear(new THREE.CylinderGeometry(0.088, kind ? 0.08 : 0.092, sleeve, 9), 3, 1.4), 0, -sleeve / 2, 0), at(wear(new THREE.IcosahedronGeometry(0.094, 1), 2, 1), 0, 0, 0));
      if (!kind) up.add(tube(0.062, 0.056, A1, skin)); else up.add(at(facet(new THREE.CylinderGeometry(0.088, 0.088, 0.06, 9), 0xe2a878, { jitter: 0 }), 0, -A1 + 0.02, 0));
      lo.add(smooth(0.058, skin, 0.8), tube(0.056, 0.045, A2, skin));
      hand.add(at(ball(0.062, 0.068, 0.056, skin, { detail: 2, jitter: 0.004 }), 0, -0.02, 0)); for (let i = 0; i < 4; i++) hand.add(at(ball(0.018, 0.038, 0.02, skin, { detail: 1, jitter: 0 }), -0.036 + i * 0.024, -0.075, 0.018)); hand.add(at(ball(0.02, 0.036, 0.022, skin, { detail: 1, jitter: 0 }), s * -0.058, -0.03, 0.03, 0, 0, s * -0.6));
      return limb(this.torso, A1, A2, up, lo, hand);
    };
    const legOf = () => {
      const up = group(tube(0.115, 0.098, L1, trousers)), lo = group(smooth(0.098, trousers, 0.9), tube(0.098, 0.088, L2 - 0.05, trousers), at(facet(new THREE.CylinderGeometry(0.102, 0.105, 0.06, 9), kind ? 0xa9cbe6 : 0x8b8588, { jitter: 0.01 }), 0, -L2 + 0.08, 0)), foot = group();
      if (kind) up.add(at(box(0.1, 0.1, 0.02, 0xd59a62), 0.01, -0.24, 0.105, 0, 0, 0.2));
      foot.add(at(ball(0.088, 0.07, 0.15, 0x7a452b, { detail: 2 }), 0, -0.035, 0.05), at(box(0.15, 0.03, 0.27, 0x4e2b1c), 0, -0.095, 0.05), at(facet(new THREE.CylinderGeometry(0.078, 0.085, 0.1, 9), 0x7a452b), 0, 0.02, 0));
      return limb(this.fall, L1, L2, up, lo, foot);
    };
    this.arms = [arm(-1), arm(1)]; this.legs = [legOf(), legOf()];

    this.makeHead(kind, evil, skin, ink);
    this.head.traverse((o) => { o.receiveShadow = false; }); // the hat must not darken his face
    this.torso.add(this.head); this.head.position.set(0, 0.67, 0.015); this.head.scale.setScalar(1.24);

    // Things he can hold
    this.items = {};
    const item = (name, hand, g) => { bake(g, { ink: 0.008 }); g.visible = false; this.arms[hand].end.add(g); this.items[name] = g; };
    const bowl = group(turned([[0, 0], [0.1, 0.01], [0.17, 0.08], [0.195, 0.16], [0.17, 0.16], [0.14, 0.09]], 0x8d5c38, 10, { extra: { side: THREE.DoubleSide } }), at(ball(0.165, 0.07, 0.165, 0xf7c641, { detail: 2 }), 0, 0.125, 0));
    for (let i = 0; i < 12; i++) bowl.add(at(ball(0.02, 0.02, 0.02, 0xffdf7a, { detail: 0 }), (hash(i, 1, 8) - 0.5) * 0.22, 0.185, (hash(i, 2, 8) - 0.5) * 0.22));
    item('bowl', 0, at(bowl, 0.05, -0.07, 0.07));
    const can = group(facet(new THREE.CylinderGeometry(0.12, 0.14, 0.24, 10), 0x4fb4e8), rodTaper([0, -0.06, 0.12], [0, 0.15, 0.36], 0.036, 0.026, 0x4fb4e8), at(facet(new THREE.CylinderGeometry(0.065, 0.03, 0.05, 8), 0x3a94c8), 0, 0.17, 0.38, 0.85)); can.add(at(facet(new THREE.TorusGeometry(0.1, 0.016, 5, 10, PI), 0x3a94c8, { jitter: 0 }), 0, 0.11, 0, 0, PI / 2)); item('can', 1, at(can, 0, -0.2, 0.02));
    const worm = group(); for (let i = 0; i < 6; i++) worm.add(at(ball(0.032, 0.032, 0.032, i % 2 ? 0xf39393 : 0xe87878, { detail: 1 }), sin(i * 1.1) * 0.03, -0.05 - i * 0.042, 0.02)); item('worm', 1, worm);
    item('spoon', 1, at(group(rod([0, -0.12, 0], [0, 0.3, 0], 0.018, 0xa8713f), at(ball(0.062, 0.088, 0.03, 0xbd8850, { detail: 1 }), 0, 0.36, 0)), 0, 0, 0.03, 0, 0, -2.6));
    item('cup', 1, at(group(facet(new THREE.CylinderGeometry(0.065, 0.055, 0.14, 10), 0xe85a4a, { jitter: 0.004 }), at(facet(new THREE.CylinderGeometry(0.055, 0.055, 0.01, 10), 0xbfe8fb, { jitter: 0 }), 0, 0.068, 0)), 0, 0.02, 0.075));
    const book = group(at(box(0.2, 0.28, 0.03, 0xc8443a), -0.1, 0, 0, 0, 0.3), at(box(0.2, 0.28, 0.03, 0xc8443a), 0.1, 0, 0, 0, -0.3), at(box(0.18, 0.25, 0.03, 0xfff8e8), -0.095, 0, 0.018, 0, 0.3), at(box(0.18, 0.25, 0.03, 0xfff8e8), 0.095, 0, 0.018, 0, -0.3)); // red cookbook, a chicken on the cover
    book.add(at(ball(0.045, 0.04, 0.012, 0xffffff, { detail: 1 }), 0.1, 0.0, -0.022, 0, -0.3), at(ball(0.025, 0.025, 0.012, 0xffffff, { detail: 1 }), 0.128, 0.05, -0.028), at(ball(0.012, 0.016, 0.01, 0xffd84d, { detail: 0 }), 0.15, 0.048, -0.034));
    item('book', 0, at(book, 0.12, 0.03, 0.05, -0.35, PI));
    const pan = group(rod([0, -0.08, 0], [0, 0.2, 0], 0.022, 0x35323c), at(facet(new THREE.CylinderGeometry(0.19, 0.155, 0.065, 14), 0x4b4955, { jitter: 0 }), 0, 0.38, 0, PI / 2), at(facet(new THREE.CylinderGeometry(0.155, 0.155, 0.012, 14), 0x75727f, { jitter: 0 }), 0, 0.38, 0.032, PI / 2)); item('pan', 0, at(pan, 0, 0, 0.02));
    const edge = new THREE.Shape([[-0.035, 0], [0.045, 0], [0.045, 0.22], [-0.028, 0.34]].map(([x, y]) => new THREE.Vector2(x, y)));
    item('knife', 1, at(group(rod([0, -0.07, 0], [0, 0.09, 0], 0.022, 0x3b2a3a), at(facet(new THREE.ExtrudeGeometry(edge, { depth: 0.016, bevelEnabled: false }), 0xe6eef4, { jitter: 0 }), 0, 0.09, -0.008)), 0, 0, 0.02));
    item('key', 1, at(group(at(facet(new THREE.TorusGeometry(0.05, 0.015, 5, 12), C.gold, { jitter: 0 }), 0, -0.13, 0), rod([0, -0.18, 0], [0, -0.32, 0], 0.014, C.gold), at(box(0.05, 0.03, 0.014, C.gold), 0.025, -0.3, 0)), 0, 0, 0.03));

    // The old farm shotgun rests on his shoulder, so it belongs to the body and not to a hand
    const gun = group(rod([-0.022, 0, 0.02], [-0.022, 0, 0.66], 0.021, 0x565b6b), rod([0.022, 0, 0.02], [0.022, 0, 0.66], 0.021, 0x565b6b), at(box(0.075, 0.075, 0.2, 0x8a5a34), 0, -0.012, 0.02), at(box(0.065, 0.045, 0.2, 0xa8713f), 0, -0.035, 0.3), rodTaper([0, -0.01, -0.06], [0, -0.075, -0.28], 0.034, 0.052, 0x8a5a34), at(box(0.09, 0.02, 0.03, 0xf3cf86), 0, 0, 0.5));
    bake(gun, { ink: 0.008 }); gun.visible = false; gun.scale.setScalar(1.2); at(gun, 0.13, 0.5, 0.2); this.torso.add(gun); this.items.gun = gun; this.aimUp = 0.6; this.kick = 0; this.left = false;
    this.root.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    Object.assign(this, { pos: V(), h: 0, v: 0, phase: 0, goal: null, act: 'idle', at: 0, face: 'smile', f: [...FACES.smile], look: null, talk: 0, blink: 2, down: 0, wild: 0 });
    this.cur = { hip: HIPS, lean: 0, twist: 0, roll: 0, hx: 0, hy: 0, hz: 0, L: V(-0.34, 0, 0.06), R: V(0.34, 0, 0.06), gx: 0, gz: 0, kneel: 0 };
  }
  makeHead(kind, evil, skin, ink) {
    const H = this.head, still = group(), fine = group();
    const skullGeo = new THREE.IcosahedronGeometry(1, 5), p = skullGeo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), jaw = y < 0 ? 1 + y * 0.2 : 1; p.setXYZ(i, x * 0.272 * jaw, 0.29 + y * (y < 0 ? 0.285 : 0.3), z * 0.262 * jaw); }
    const skull = new THREE.Mesh(skullGeo, new THREE.MeshStandardMaterial({ color: skin })); skullGeo.computeVertexNormals();
    const smoothN = new THREE.IcosahedronGeometry(1, 5).attributes.position; for (let i = 0; i < p.count; i++) { const n = V(smoothN.getX(i) / 0.272, smoothN.getY(i) / 0.29, smoothN.getZ(i) / 0.262).normalize(); skullGeo.attributes.normal.setXYZ(i, n.x, n.y, n.z); }
    still.add(skull);
    this.surface = (x, y) => front(x, y);
    const front = (x, y) => { const v = (y - 0.29) / (y < 0.29 ? 0.285 : 0.3), jaw = v < 0 ? 1 + v * 0.2 : 1; return sqrt(max(0.02, 1 - v * v - (x / (0.272 * jaw)) ** 2)) * 0.262 * jaw; };
    for (const x of [-1, 1]) still.add(at(ball(0.04, 0.072, 0.052, skin, { detail: 2, jitter: 0.003 }), x * 0.278, 0.28, 0, 0, 0, x * -0.15), at(ball(0.02, 0.042, 0.02, 0xe39a78, { detail: 1, jitter: 0 }), x * 0.292, 0.28, 0.025));
    // Hair: a cap with overlapping locks
    still.add(at(ball(0.285, 0.21, 0.275, HAIR, { detail: 2, jitter: 0.015 }), 0, 0.42, -0.035), at(ball(0.268, 0.25, 0.17, HAIR, { detail: 2, jitter: 0.015 }), 0, 0.31, -0.13));
    const lock = (dir, base, len, r) => { const m = cone(r, len, 4, new THREE.Color(HAIR).offsetHSL(0, 0, (hash(len, r, base.x) - 0.4) * 0.06).getHex(), { jitter: 0.006 }); m.position.copy(base).addScaledVector(dir, len * 0.3); m.quaternion.setFromUnitVectors(V(0, 1, 0), dir); still.add(m); };
    const rows = kind ? [] : evil ? [[0.5, 0.2, 9, 0.3, 1.5], [0.56, 0.11, 6, 0.36, 2.2], [0.42, 0.255, 11, 0.24, 0.8]] : [[0.51, 0.19, 9, 0.17, -0.15], [0.58, 0.1, 6, 0.2, 0.12], [0.42, 0.255, 11, 0.14, -0.7]], sweep = evil ? 0.25 : 0.75, fat = evil ? 0.085 : 0.08;
    rows.forEach(([y, r, n, len, up], k) => { for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2 + k * 0.4; if (k === 2 && cos(a) > 0.45) continue; lock(V(sin(a) + sweep + (hash(i, k, 1) - 0.5) * 0.7, up + (hash(i, k, 2) - 0.5) * 0.4, cos(a) + (hash(i, k, 3) - 0.5) * 0.5).normalize(), V(sin(a) * r, y, cos(a) * r - 0.03), len * (0.8 + hash(i, k, 4) * 0.5), fat); } });
    for (let i = 0; i < 7; i++) { const x = -0.2 + i * 0.066, side = i < 3 ? -0.5 : 0.35; lock(V(side + (hash(i, 6, 1) - 0.5) * 0.5, evil ? -0.35 : -1, evil ? 0.75 : 0.3).normalize(), V(x, 0.5, sqrt(max(0.01, 0.07 - x * x)) - 0.02), 0.15 + hash(i, 6, 2) * 0.05, kind ? 0.05 : 0.062); }
    // Nose, cheeks, glasses
    fine.add(at(ball(0.036, 0.042, 0.05, new THREE.Color(skin).offsetHSL(0, 0.03, -0.045).getHex(), { detail: 2, jitter: 0 }), 0, 0.215, front(0, 0.215) + 0.02));
    for (const x of [-0.165, 0.165]) fine.add(at(ball(0.042, 0.027, 0.012, evil ? 0xd9553f : 0xf59a86, { detail: 2, jitter: 0 }), x, 0.17, front(x, 0.17) - 0.002, 0, x * 3));
    const EX = 0.108, EY = 0.29, ez = front(EX, EY);
    const frame = 0x2d2327;
    for (const s of [-1, 1]) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.0115, 8, 26), new THREE.MeshStandardMaterial({ color: frame }));
      fine.add(at(ring, s * EX, EY, ez + 0.052, 0, s * 0.12), rod([s * (EX + 0.095), EY + 0.02, ez + 0.03], [s * 0.283, EY + 0.03, 0.02], 0.0095, frame, 5));
    }
    fine.add(rod([-0.018, EY + 0.02, ez + 0.062], [0.018, EY + 0.02, ez + 0.062], 0.0105, frame, 5));
    if (kind) {
      const straw = 0xf0c765, hat = group();
      const brim = facet(new THREE.CylinderGeometry(0.47, 0.49, 0.03, 20, 1), straw, { jitter: 0.03, tint: 0.14 });
      hat.add(brim, at(facet(new THREE.CylinderGeometry(0.2, 0.268, 0.21, 12), straw, { tint: 0.12 }), 0, 0.11, 0), at(ball(0.2, 0.045, 0.2, straw, { detail: 1 }), 0, 0.21, 0), at(facet(new THREE.CylinderGeometry(0.262, 0.274, 0.055, 14), 0xb0432f, { jitter: 0 }), 0, 0.045, 0));
      for (let i = 0; i < 22; i++) { const a = (i / 22) * PI * 2; hat.add(at(cone(0.012, 0.09, 3, 0xffdf94, { jitter: 0 }), sin(a) * 0.485, 0, cos(a) * 0.485, PI / 2, 0, -a + (hash(i, 1, 1) - 0.5))); }
      still.add(at(hat, 0, 0.475, -0.03, -0.13, 0, 0.05));
      for (let i = 0; i < 9; i++) { const a = PI * 0.62 + (i / 8) * PI * 0.76; lock(V(sin(a) * 0.5, -0.8, cos(a) * 0.4).normalize(), V(sin(a) * 0.25, 0.32, cos(a) * 0.24 - 0.03), 0.13, 0.05); }
    }
    bake(still, { ink: ink * 0.7 }); bake(fine); H.add(still, fine);
    // Moving face
    this.eyes = [-1, 1].map((s) => {
      const e = at(group(), s * EX, EY, ez - 0.012); e.rotation.y = s * 0.2; e.scale.z = 0.62;
      const white = smooth(0.079, evil ? 0xfff0ec : 0xffffff, 0.3); e.add(white);
      if (evil) for (let i = 0; i < 7; i++) { // he has not slept for days
        const a = i * 0.9 + s, on = (r, b) => { const x = cos(b) * r, y = sin(b) * r; return [x, y, sqrt(max(0, 0.0063 - x * x - y * y))]; };
        e.add(rod(on(0.074, a), on(0.056, a + 0.12), 0.0028, 0xd8362c, 4), rod(on(0.056, a + 0.12), on(0.042, a - 0.05), 0.002, 0xd8362c, 4));
      }
      const pupil = group(at(smooth(0.04, 0x6b3f26, 0.3), 0, 0, 0.0), at(smooth(0.029, 0x1d1216, 0.2), 0, 0, 0.022), at(new THREE.Mesh(new THREE.SphereGeometry(0.0125, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })), 0.016, 0.02, 0.043)); e.add(pupil);
      const lidMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(skin).offsetHSL(0, 0, -0.03), side: THREE.DoubleSide, roughness: 0.8 });
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.0865, 18, 10, 0, PI * 2, 0, PI / 2), lidMat), low = new THREE.Mesh(lid.geometry, lidMat); e.add(lid, low);
      H.add(e); return { e, pupil, lid, low };
    });
    this.brows = [-1, 1].map((s) => { const b = at(group(ball(0.075, evil ? 0.024 : 0.018, 0.02, HAIR, { detail: 2, jitter: 0.003 })), s * 0.112, 0.42, front(0.112, 0.4) + 0.045); bake(b); H.add(b); return b; });
    const N = 14, mk = (color) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 2 * 3), 3)); const idx = []; for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })); H.add(m); return m; };
    this.mouth = { N, inside: mk(0x5a1616), tongue: mk(0xe0605a), teeth: mk(0xffffff), lipT: mk(0x7c3028), lipB: mk(0x7c3028) };
  }
  setMouth(smile, open, wide = 1) {
    const { N, inside, tongue, teeth, lipT, lipB } = this.mouth, cy = 0.118, W = (0.108 + max(0, smile) * 0.02 - open * 0.012) * wide;
    const put = (m, i, x, y1, y2, d) => { const a = m.geometry.attributes.position; a.setXYZ(i * 2, x, y1, this.surface(x, y1) + d); a.setXYZ(i * 2 + 1, x, y2, this.surface(x, y2) + d); a.needsUpdate = true; };
    for (let i = 0; i <= N; i++) {
      const u = (i / N) * 2 - 1, x = u * W, k = 1 - u * u, bend = smile * 0.042 * (u * u - 0.5);
      const top = cy + bend + open * 0.018 * k, bot = cy + bend - open * 0.12 * sqrt(max(0, k)), th = 0.0085 * (1 - u * u * 0.5);
      put(inside, i, x, top, bot, 0.007); put(tongue, i, x, mix(top, bot, 0.62 + u * u * 0.3), bot, open > 0.3 ? 0.009 : -0.05);
      put(teeth, i, x, top, mix(top, bot, clamp(open * 1.2) * 0.3), open > 0.18 ? 0.0105 : -0.05);
      put(lipT, i, x, top + th, top - th, 0.012); put(lipB, i, x, bot + th, bot - th, open > 0.05 ? 0.012 : 0.0115);
    }
  }
  go(x, z, speed) { this.goal = { x, z, speed }; }
  get busy() { return Boolean(this.goal); }
  do(act, face) { this.act = act; this.at = 0; if (face) this.face = face; }
  hold(...names) { Object.entries(this.items).forEach(([k, g]) => { g.visible = names.includes(k); }); }
  /** World position of a point given in body space. */
  world(x, y, z) { return this.torso.localToWorld(V(x, y, z)); }
  update(dt, time) {
    this.at += dt;
    if (this.goal) {
      const dx = this.goal.x - this.pos.x, dz = this.goal.z - this.pos.z, d = hypot(dx, dz);
      if (d < 0.07) this.goal = null; else { this.h = turnTo(this.h, atan2(dx, dz), 7, dt); this.v = damp(this.v, min(this.goal.speed, d * 4 + 0.15), 7, dt); }
    }
    if (!this.goal) this.v = damp(this.v, 0, 11, dt);
    this.pos.x += sin(this.h) * this.v * dt; this.pos.z += cos(this.h) * this.v * dt;
    this.root.position.set(this.pos.x, 0, this.pos.z); this.root.rotation.y = this.h;

    const t = this.at, w = clamp(this.v / 0.5), fast = clamp((this.v - 1.1) / 1), stride = 0.17 + this.v * 0.085, sneaky = this.act === 'sneak';
    this.phase += (this.v * dt) / (stride * 4);
    const ph = this.phase * PI * 2, s = sin(ph), breath = sin(time * 2) * 0.006;
    // Target pose for this moment
    const q = { hip: HIPS - 0.015 + breath, lean: 0.03 + w * 0.04 + fast * 0.24, twist: s * 0.12 * w, roll: 0, hx: 0, hy: 0, hz: 0, L: V(-0.33 - w * 0.01, 0.0 + w * 0.06 + fast * 0.16, 0.07 - s * (0.17 + fast * 0.15) * w), R: V(0.33 + w * 0.01, 0.0 + w * 0.06 + fast * 0.16, 0.07 + s * (0.17 + fast * 0.15) * w), kneel: 0, rate: 11 };
    const bowlArm = () => q.L.set(-0.2, 0.2, 0.33), wob = sin(time * 3);
    let mouth = null;
    switch (this.act) {
      case 'bowl': bowlArm(); break;
      case 'scatter': { // reach into the bowl, swing, let go
        bowlArm(); const k = (t % 1.25) / 1.25; q.lean = 0.12; q.hx = -0.05;
        if (k < 0.35) q.R.set(-0.04, 0.36, 0.36); else { const a = ease((k - 0.35) / 0.35); q.R.set(mix(-0.04, 0.5, a), mix(0.42, 0.14, a), mix(0.42, 0.42, a)); q.twist = mix(0.25, -0.35, a); }
        q.rate = 14; break;
      }
      case 'pour': q.R.set(0.22, 0.26, 0.46); q.L.set(-0.3, 0.1, 0.2); q.lean = 0.2; q.roll = -0.06; q.hx = 0.15; break;
      case 'offer': q.hip = 0.52; q.kneel = 0.7; q.lean = 0.28; q.R.set(0.1, 0.24, 0.5 + wob * 0.015); q.L.set(-0.24, 0.02, 0.26); break;
      case 'pet': q.hip = 0.42; q.kneel = 1; q.lean = 0.36; q.hx = -0.2; q.hz = 0.12; q.R.set(0.1 + sin(t * 4.2) * 0.12, 0.17 + this.petY + abs(cos(t * 4.2)) * 0.03, 0.44); q.L.set(-0.2, 0.0, 0.3); break;
      case 'lift': q.hip = mix(0.42, HIPS, ease(t / 0.9 - 0.45)); q.kneel = 1 - ease(t / 0.9 - 0.45); q.lean = 0.35 * q.kneel; q.L.set(-0.22, 0.16, 0.36); q.R.set(0.22, 0.14, 0.38); break;
      case 'cuddle': q.L.set(-0.17, 0.12, 0.34); q.R.set(0.2, 0.22, 0.4); q.roll = sin(t * 1.9) * 0.09; q.hz = sin(t * 1.9) * 0.12 - 0.12; q.hx = 0.16 + (sin(t * 0.95) > 0.55 ? 0.14 : 0); q.hip += abs(sin(t * 1.9)) * 0.012; q.lean = -0.06; break;
      case 'wave': q.R.set(0.44 + sin(t * 9) * 0.08, 0.92, 0.12); q.hz = 0.1; break;
      case 'rub': q.L.set(-0.06 + cos(t * 4) * 0.07, 0.14 + sin(t * 4) * 0.05, 0.29); q.R.set(0.35, 0.06, 0.15); q.lean = 0.13; q.hx = 0.25; q.roll = wob * 0.02; break;
      case 'drink': { const k = ease(t / 0.7) * (t > 2.6 ? 1 - ease((t - 2.6) / 0.6) : 1); q.R.set(mix(0.3, 0.05, k), mix(0.18, 0.72, k), mix(0.3, 0.33, k)); q.hx = -0.28 * k; q.lean = -0.05 * k; break; }
      case 'read': { q.L.set(-0.12, 0.36, 0.36); q.R.set(0.16, 0.34, 0.34); const peek = sin(t * 1.3) > 0.1; q.hx = peek ? 0.02 : 0.32; this.face = peek ? 'sly' : 'drool'; break; }
      case 'hide': q.L.set(-0.16, 0.14, -0.26); q.R.set(0.18, 0.16, -0.24); q.lean = -0.06; q.hy = 0.5; q.hx = -0.15; q.roll = sin(t * 3) * 0.04; break;
      case 'stir': q.R.set(0.3, 0.36 + sin(t * 3) * 0.02, 0.3); q.L.set(-0.02 + cos(t * 4) * 0.05, 0.14 + sin(t * 4) * 0.04, 0.28); q.hz = wob * 0.05; break;
      case 'chase': q.L.set(-0.46, 0.8 + s * 0.05, -0.08); q.R.set(0.46, 0.3 - s * 0.06, 0.36); q.lean = 0.3; q.hx = -0.22; break;
      case 'sneak': q.hip = 0.6 + abs(s) * 0.03; q.L.set(-0.42, 0.66, -0.02); q.R.set(0.3, 0.26, 0.42); q.lean = 0.4; q.hx = -0.3; q.roll = s * 0.08; break;
      case 'shout': q.L.set(-0.44, 0.88 + sin(t * 16) * 0.05, 0.1); q.R.set(0.46, 0.66 + sin(t * 16 + 1) * 0.05, 0.24); q.lean = 0.12; q.hx = -0.1 + sin(t * 20) * 0.02; break;
      case 'aim': { const u = this.aimUp, k = this.kick * 0.09; q.lean = -0.04 - this.kick * 0.12; q.twist = 0; q.R.set(0.14, 0.42, 0.24 - k); q.L.set(0.08, 0.47 + sin(u) * 0.27, 0.22 + cos(u) * 0.27 - k); q.hz = 0.16; q.rate = 16; break; }
      case 'stoop': q.hip = 0.46; q.kneel = 0.8; q.lean = 0.55; q.R.set(0.24, -0.12, 0.36); q.L.set(-0.24, 0.05, 0.28); q.rate = 14; break;
      case 'throw': { const k = ease((t - 0.16) / 0.16), a = this.left ? q.L : q.R, b = this.left ? q.R : q.L, m = this.left ? -1 : 1; a.set(m * mix(0.42, 0.2, k), mix(0.86, 0.72, k), mix(-0.24, 0.42, k)); b.set(m * -0.34, mix(0.6, 0.2, k), mix(0.34, 0.05, k)); q.twist = m * mix(-0.45, 0.4, k); q.lean = mix(-0.16, 0.24, k); q.rate = 20; break; }
      case 'gaze': q.L.set(-0.3, 0.02, 0.08); q.R.set(0.13, 0.86, 0.3); q.lean = -0.1; q.hx = -0.12; break; // hand above the eyes
      case 'down': q.L.set(-0.46, 0.7, 0.16); q.R.set(0.46, 0.66, 0.18); q.hx = -0.5 + sin(t * 3) * 0.06; break;
      case 'dance': { const b = t * 5.2; q.hip = HIPS - 0.05 - abs(sin(b)) * 0.05; q.roll = sin(b) * 0.14; q.twist = sin(b / 2) * 0.35; q.L.set(-0.4, 0.62 + sin(b) * 0.25, 0.16); q.R.set(0.4, 0.62 - sin(b) * 0.25, 0.16); q.hz = -sin(b) * 0.16; break; }
      case 'key': q.R.set(0.32 + sin(t * 6) * 0.03, 0.62, 0.32); q.L.set(-0.3, 0.12, 0.14); q.hz = 0.12; q.roll = wob * 0.03; break;
      default: q.hz = sin(time * 0.7) * 0.03; if (this.items.spoon.visible) { q.R.set(0.35, 0.06, 0.15); q.L.set(-0.05, 0.13, 0.29); } if (this.items.pan.visible) { q.L.set(-0.36, 0.3, 0.26); q.R.set(0.36, 0.24, 0.3); }
    }
    const c = this.cur, r = q.rate;
    for (const k of ['hip', 'lean', 'twist', 'roll', 'hx', 'hy', 'hz', 'kneel']) c[k] = damp(c[k], q[k], r, dt);
    c.L.lerp(q.L, 1 - Math.exp(-r * dt)); c.R.lerp(q.R, 1 - Math.exp(-r * dt));

    // Look at something with head and eyes
    if (this.look) {
      tA.copy(this.look); const dx = tA.x - this.pos.x, dz = tA.z - this.pos.z, yaw = atan2(sin(atan2(dx, dz) - this.h), cos(atan2(dx, dz) - this.h)), pitch = atan2(1.4 - tA.y, max(0.35, hypot(dx, dz)));
      c.gx = damp(c.gx, clamp(yaw, -1.2, 1.2), 6, dt); c.gz = damp(c.gz, clamp(pitch, this.act === 'gaze' || this.act === 'aim' ? -0.95 : -0.4, 0.45), 6, dt);
    } else { c.gx = damp(c.gx, sin(time * 0.43) * 0.35, 2, dt); c.gz = damp(c.gz, 0.05, 2, dt); }

    const bob = abs(cos(ph)) * (0.02 + fast * 0.05) * w;
    this.torso.position.set(0, c.hip - 0.02 + bob - w * 0.015, 0); this.torso.rotation.set(c.lean, c.twist, c.roll);
    this.head.rotation.set(c.hx - c.lean * 0.7 + c.gz * 0.4, c.hy + c.gx * 0.5 - c.twist - clamp(atan2(sin(this.h), cos(this.h)), -1, 1) * 0.32, c.hz - c.roll * 0.5);
    reach(this.arms[0], tA.clone().copy(SHOULDER).setX(-SHOULDER.x), c.L, V(-0.75, -0.6, -0.5)); reach(this.arms[1], SHOULDER, c.R, V(0.75, -0.6, -0.5));
    // Hands: held things stay upright
    this.arms.forEach((a, i) => { const itemsUp = this.act === 'pour' ? 0.75 : 0; a.end.rotation.set(-c.lean + (i ? itemsUp : 0) + (this.act === 'drink' && i ? -c.hx * -3.2 : 0), i ? -0.1 : 0.1, (this.act === 'chase' || this.act === 'shout' || this.act === 'sneak') ? (i ? -0.25 : 0.35) : 0); });
    this.kick = damp(this.kick, 0, 7, dt); this.items.gun.rotation.x = -this.aimUp - this.kick * 0.25; this.items.gun.position.z = 0.2 - this.kick * 0.1;
    // Legs
    this.legs.forEach((l, i) => {
      const side = i ? 1 : -1, p = (((this.phase + (i ? 0.5 : 0)) % 1) + 1) % 1, duty = mix(0.6, 0.38, fast);
      let z, y = 0, tip = 0;
      if (p < duty) z = mix(stride, -stride, p / duty); else { const k = (p - duty) / (1 - duty); z = mix(-stride, stride, ease(k)); y = sin(k * PI) * (0.09 + fast * 0.2 + (sneaky ? 0.12 : 0)); tip = sin(k * PI) * (0.5 + fast * 0.7) * (k < 0.6 ? 1 : 0.2); }
      z *= w; y *= w;
      if (c.kneel > 0.02) { z = mix(z, i ? 0.2 : -0.3, c.kneel); y = mix(y, i ? 0 : 0.03, c.kneel); tip = i ? tip : mix(tip, 1.2, c.kneel); }
      if (this.act === 'dance') { y = max(0, sin(t * 5.2 + (i ? PI : 0))) * 0.12; }
      const from = V(side * 0.115, c.hip - 0.02 + bob, 0);
      reach(l, from, V(side * (0.13 + (this.act === 'dance' ? 0.05 : 0)), 0.12 + y, z), V(side * 0.12, 0, 1)); l.end.rotation.x = tip;
    });
    this.torso.position.y += 0;
    if (this.skirt) { this.skirt.rotation.x = damp(this.skirt.rotation.x, -c.lean * 0.7 - w * 0.12 - fast * 0.2 + sin(ph * 2) * 0.06 * w, 9, dt); }
    this.fall.rotation.x = this.down * 1.42; this.fall.position.set(0, this.down * 0.12, this.down * -0.55);

    // Face
    const f = FACES[this.face] || FACES.smile; this.talk = max(0, this.talk - dt);
    this.f = this.f.map((v, i) => damp(v, f[i], 9, dt));
    this.blink -= dt; if (this.blink < 0) this.blink = rnd(2, 5);
    const lid = this.blink < 0.14 && this.face !== 'rage' ? 1 : clamp(this.f[2] + sin(time * 0.9) * 0.02, -0.15, 1);
    this.eyes.forEach(({ pupil, lid: up, low }, i) => {
      const jit = this.face === 'rage' ? sin(time * 31 + i) * 0.003 : 0, dizzy = this.face === 'dizzy';
      pupil.position.set(clamp(c.gx * 0.045 + (i ? -0.006 : 0.006), -0.034, 0.034) + jit + (dizzy ? cos(time * 9 + i * 2) * 0.025 : 0), clamp(-c.gz * 0.035, -0.028, 0.028) + (dizzy ? sin(time * 9 + i * 2) * 0.025 : 0), 0.081 - 0.037 * this.f[5]);
      pupil.scale.setScalar(this.f[5]);
      up.rotation.x = mix(-0.75, 1.15, lid); low.rotation.x = PI + mix(0.9, 0.35, max(0, lid)) + (this.f[3] > 0.5 ? -0.22 : 0); up.visible = lid > -0.1;
    });
    this.brows.forEach((b, i) => { const s2 = i ? 1 : -1; b.position.y = 0.412 + this.f[0]; b.position.x = s2 * (0.112 - max(0, this.f[1]) * 0.014); b.rotation.z = s2 * this.f[1] * 0.75; b.rotation.y = s2 * 0.3; });
    const chat = this.talk ? abs(sin(time * 13)) * 0.45 : 0, chew = this.face === 'rage' ? sin(time * 17) * 0.08 : 0;
    this.setMouth(this.f[3], clamp(max(this.f[4] + chew, chat), 0, 1.1), this.act === 'drink' ? 0.55 : 1);
  }
}

// ---------- Particles ----------
class Bits {
  constructor(scene, kinds) {
    this.k = {};
    const heart = new THREE.Shape(); heart.moveTo(0, -0.5); heart.bezierCurveTo(-0.9, 0.05, -0.5, 0.65, 0, 0.25); heart.bezierCurveTo(0.5, 0.65, 0.9, 0.05, 0, -0.5);
    const geo = { grain: new THREE.IcosahedronGeometry(0.028, 0), drop: new THREE.IcosahedronGeometry(0.024, 0).scale(1, 1.7, 1), dust: new THREE.IcosahedronGeometry(0.1, 1), feather: new THREE.IcosahedronGeometry(0.06, 0).scale(0.45, 1.3, 0.14), heart: new THREE.ExtrudeGeometry(heart, { depth: 0.18, bevelEnabled: false }).scale(0.13, 0.13, 0.13), star: star(0.075, 0xffffff).geometry, fly: new THREE.IcosahedronGeometry(0.022, 0) };
    for (const [name, n, color, basic] of kinds) {
      const m = new THREE.InstancedMesh(geo[name], new (basic ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial)({ color, transparent: name === 'dust', opacity: name === 'dust' ? 0.55 : 1, depthWrite: name !== 'dust' }), n);
      if (name === 'dust') soft(m.material); m.frustumCulled = false; m.count = 0; m.castShadow = name === 'grain'; scene.add(m); this.k[name] = { m, n, list: [] };
    }
    this.o = new THREE.Object3D();
  }
  add(kind, x, y, z, vx, vy, vz, life, o = {}) { const k = this.k[kind]; if (k.list.length >= k.n) k.list.shift(); k.list.push({ x, y, z, vx, vy, vz, life, age: 0, g: 9, size: 1, spin: rnd(-5, 5), r: rnd(0, 6), ...o }); }
  update(dt) {
    for (const { m, list } of Object.values(this.k)) {
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i]; p.age += dt; if (p.age > p.life || p.gone) { list.splice(i, 1); continue; }
        p.vy -= p.g * dt; if (p.drag) { const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy *= d; p.vz *= d; }
        p.x += p.vx * dt + (p.sway ? sin(p.age * 5 + p.r) * p.sway * dt : 0); p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.spin * dt;
        if (p.y < 0.03 && p.g > 0) { p.y = 0.03; p.vx *= 0.3; p.vz *= 0.3; p.vy = p.vy < -1 ? -p.vy * 0.25 : 0; p.spin = 0; p.landed = true; if (p.splash) p.gone = true; }
      }
      m.count = list.length;
      list.forEach((p, i) => { const e = min(1, p.age * 7) * min(1, (p.life - p.age) * 4), s = p.size * (p.grow ? 1 + p.age * p.grow : 1) * max(0.01, e); this.o.position.set(p.x, p.y, p.z); this.o.rotation.set(p.flat ? 0 : p.r, p.flat ? sin(p.r) * 0.4 : p.r * 0.7, p.flat ? sin(p.r * 0.7) * 0.25 : 0); this.o.scale.setScalar(s); this.o.updateMatrix(); m.setMatrixAt(i, this.o.matrix); });
      m.instanceMatrix.needsUpdate = true;
    }
  }
}

// ---------- Light: the height of the sun in degrees sets the colours, the mood only tints them ----------
const HOURS = [
  { alt: -14, top: 0x081030, mid: 0x16235a, low: 0x2f478c, sun: 0xa9c4ff, power: 1.5, sky: 0x6f8fd8, earth: 0x35436e, fill: 1.3, fog: 0x253a72, front: 1.4 },
  { alt: -6, top: 0x1a2560, mid: 0x5a4a8c, low: 0xc9708a, sun: 0xb9b8ff, power: 1.4, sky: 0x8f97dc, earth: 0x5c4c70, fill: 1.35, fog: 0x6a5a92, front: 1.1 },
  { alt: -0.8, top: 0x3a5a9c, mid: 0xc98aa0, low: 0xffa35a, sun: 0xffa36a, power: 2, sky: 0xc9b2d8, earth: 0xb98668, fill: 1.5, fog: 0xd9a08c, front: 0.95 },
  { alt: 6, top: 0x4f94d6, mid: 0xb8d3e0, low: 0xffcf8f, sun: 0xffc98a, power: 2.9, sky: 0xd8e0ee, earth: 0xe8b884, fill: 1.5, fog: 0xe6d9c0, front: 0.9 },
  { alt: 20, top: 0x3f9fe6, mid: 0x9bdcf8, low: 0xfff3d2, sun: 0xfff0cf, power: 3.3, sky: 0xcfeaff, earth: 0xf2cf9a, fill: 1.6, fog: 0xcfeaf5, front: 0.95 }
].map((h) => { const o = { ...h }; for (const k of ['top', 'mid', 'low', 'sun', 'sky', 'earth', 'fog']) o[k] = new THREE.Color(h[k]); return o; });
const TINT = { hungry: [new THREE.Color(0xffc48a), 0.14], evil: [new THREE.Color(0xc8405c), 0.26] };
const CALM = { alt: 45, track: 0.35, south: true, moon: 0.4, cloud: 0.2, rain: 0, snow: 0, fog: 0, storm: false, wind: 0.2 };

// ---------- Pixel look: a small picture, a fixed set of colours, dark outlines ----------
const PALETTE = '2b1e18 4a2f22 70452c 9c6338 c98b4a e8b96a f7dc9c fbe9c2 f9cfa5 eaa87a c9785a a8705c d6a090 fffdf4 efe2ca cdbfae 9a8f8c 63606e 3a3844 f0503f b92f2e 7d1f2a ff8a6b f58b2c ffc23c ffe680 1f4a2c 24604a 2f7d5e 5aa98a 5c7528 879c2e 5a4a5e 2f6b35 10173d 1d2b63 36509a 6c86c9 8795ad 17323a 265048 3d6b5a 4a9140 6fb544 9ccf55 c6e578 1f4f80 3a7ab8 5cb0dc 93d6f2 d0f0fb 2e2350 533a7a 8a4f8c c0567a e97f72 ffb073 f59ab0'.split(' ').map((h) => new THREE.Color().setHex(parseInt(h, 16), THREE.LinearSRGBColorSpace));
function pixelPass(renderer) {
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(4, 4) });
  const u = { map: { value: target.texture }, depth: { value: target.depthTexture }, res: { value: new THREE.Vector2() }, near: { value: 0.5 }, far: { value: 90 }, cut: { value: 0 }, pal: { value: PALETTE } };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D map, depth; uniform vec2 res; uniform float near, far, cut; uniform vec3 pal[${PALETTE.length}];
float dist(ivec2 p){ float z = texelFetch(depth, p, 0).r * 2.0 - 1.0; return 2.0 * near * far / (far + near - z * (far - near)); }
void main(){ ivec2 p = ivec2(gl_FragCoord.xy), top = ivec2(res) - 1; vec4 c = texelFetch(map, p, 0); bool me = c.a < 0.75; float d = dist(p); bool line = false;
  for (int i = 0; i < 4; i++) { ivec2 q = clamp(p + (i == 0 ? ivec2(1,0) : i == 1 ? ivec2(-1,0) : i == 2 ? ivec2(0,1) : ivec2(0,-1)), ivec2(0), top); float step1 = d - dist(q); if (texelFetch(map, q, 0).a < 0.75 && step1 > (me ? 0.3 : 0.0) && !(me && dist(clamp(2 * p - q, ivec2(0), top)) - d > step1 * 0.5)) line = true; } // an even slope (a roof seen from the side) is no edge
  if (line) { gl_FragColor = vec4(pal[0], 1.0); return; }
  if (cut > 0.5 && !me) { gl_FragColor = vec4(0.0); return; }
  vec3 s = clamp(c.rgb, 0.0, 1.0); s = mix(s * 12.92, 1.055 * pow(s, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, s));
  s = clamp(mix(vec3(dot(s, vec3(0.3, 0.59, 0.11))), s, 1.12), 0.0, 1.0);
  int bx = p.x & 1, by = p.y & 1; float b = float((bx ^ by) * 2 + by) / 3.0 - 0.5; if (!me) s += b * 0.045;
  float best = 9.0; vec3 o = s; for (int i = 0; i < ${PALETTE.length}; i++) { vec3 e = s - pal[i]; float k = dot(e * e, vec3(0.9, 1.4, 0.7)); if (k < best) { best = k; o = pal[i]; } }
  gl_FragColor = vec4(o, 1.0); }` }));
  quad.frustumCulled = false; const flat = new THREE.Scene(), eye = new THREE.Camera(); flat.add(quad);
  return { u, size(w, h) { target.setSize(w, h); u.res.value.set(w, h); }, render(scene, cam) { renderer.setClearColor(0, 1); renderer.setRenderTarget(target); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(flat, eye); }, dispose() { target.dispose(); } };
}

export async function mount(host, api) {
  const canvas = document.createElement('canvas'), pixel = api.style === 'pixel'; inked = !pixel;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !pixel, alpha: Boolean(api.debug), powerPreference: 'default', preserveDrawingBuffer: Boolean(api.debug) });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.98;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(27, 1.6, 0.5, 90);
  scene.fog = new THREE.Fog(0xcfeaf5, 13, 46);
  const colours = () => ({ value: new THREE.Color() });
  const skyU = { top: colours(), mid: colours(), low: colours(), sunC: colours(), sunAt: { value: V(0.1, 0.05, -1) }, moonAt: { value: V(0, 0.05, -1) }, day: { value: 1 }, night: { value: 0 }, clear: { value: 1 }, phase: { value: 0.5 }, south: { value: 1 }, time: { value: 0 }, flash: { value: 0 }, moonlight: { value: 0 }, big: { value: pixel ? 1 : 0 } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(70, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, big, moonlight;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 n = normalize(d); float h = n.y;
  vec3 c = mix(low, mid, smoothstep(-0.02, 0.085, h)); c = mix(c, top, smoothstep(0.06, 0.3, h));
  vec2 g = vec2(atan(n.x, -n.z), asin(h)) * mix(46.0, 30.0, big), cell = floor(g); float k = hash(cell);
  if (k > 0.72 + 0.2 * moonlight) { vec2 o = fract(g) - 0.5 - 0.6 * (vec2(hash(cell + 7.0), hash(cell + 13.0)) - 0.5); float r = length(o); float s = mix(smoothstep(0.13 * (k - 0.35) * 1.6, 0.0, r), step(r, 0.09 + 0.08 * hash(cell + 3.0)), big);
    c += vec3(0.95, 0.97, 1.0) * s * night * clear * (0.62 + 0.38 * sin(time * (1.0 + 3.0 * hash(cell + 5.0)) + k * 90.0)); }
  vec3 sa = normalize(sunAt); float s = max(dot(n, sa), 0.0);
  c += sunC * day * clear * (smoothstep(0.99925, 0.9995, s) * 1.1 + pow(s, 260.0) * 0.5 + pow(s, 24.0) * 0.16);
  vec3 ma = normalize(moonAt), rx = normalize(cross(ma, vec3(0.0, 1.0, 0.0))), ry = cross(rx, ma); vec2 m = vec2(dot(n, rx), dot(n, ry)) / 0.036; float r = length(m);
  if (dot(n, ma) > 0.0) { c += vec3(0.5, 0.6, 0.95) * night * clear * exp(-max(r - 1.0, 0.0) * 1.3) * 0.22 * step(1.0, r);
    if (r < 1.0) { float x = m.x * south, e = sqrt(1.0 - m.y * m.y) * cos(phase * 6.2832); float lit = phase < 0.5 ? step(e, x) : step(x, -e);
      float spots = smoothstep(0.30, 0.24, length(m - vec2(-0.3, 0.25))) + smoothstep(0.2, 0.15, length(m - vec2(0.32, -0.3))) + smoothstep(0.15, 0.1, length(m - vec2(0.2, 0.45)));
      vec3 face = vec3(1.0, 0.96, 0.8) * (1.0 - 0.17 * spots); c = mix(c, mix(mix(c, vec3(0.3, 0.36, 0.6), 0.3), face, lit), night * clear); } }
  c += flash * vec3(0.5, 0.52, 0.7); gl_FragColor = vec4(c, 1.0);
#include <colorspace_fragment>
}` }));
  scene.add(sky);
  const hemi = new THREE.HemisphereLight(), sun = new THREE.DirectionalLight(), glow = new THREE.PointLight(0xffb060, 0, 7, 1.6);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 3; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.022; Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -6, near: 1, far: 34 });
  const front = new THREE.DirectionalLight(0xffe6cc, 0.95); front.position.set(0.6, 2.4, 9); scene.add(front);
  // Lantern on the fence and a lit barn window for the night
  const lamp = new THREE.PointLight(0xffb45e, 0, 6.5, 1.5); at(lamp, -2.1, 1.35, -2.2);
  const bulb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 1), new THREE.MeshBasicMaterial({ color: 0xffd98a })), hood = bake(at(group(at(cone(0.16, 0.13, 6, 0x4a4048), 0, 0.17, 0), at(box(0.15, 0.04, 0.15, 0x4a4048), 0, -0.12, 0)), -2.1, 1.1, -2.55)); at(bulb, -2.1, 1.1, -2.55);
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.4), soft(new THREE.MeshBasicMaterial({ color: 0xffd070, opacity: 0 }))); { const q = V(0, 2.45, 1.405).applyAxisAngle(V(0, 1, 0), 0.5); at(pane, -4.7 + q.x, q.y, -4.3 + q.z, 0, 0.5); }
  const near = new THREE.PointLight(0xffd6a8, 0, 3.4, 1.1); // keeps his face readable in the dark
  scene.add(lamp, bulb, hood, pane, near);
  at(glow, -3.9, 1.6, -2.2); scene.add(hemi, sun, glow);
  const farm = buildFarm(); if (pixel) markFigure(farm.root.children[0]); scene.add(farm.root);
  const bits = new Bits(scene, [['grain', 150, 0xffcf45], ['drop', 60, 0x8fd9f8], ['dust', 40, 0xf3dfb8], ['feather', 60, 0xffffff], ['heart', 24, 0xff4d6d, true], ['star', 30, 0xffd84d, true], ['fly', 26, 0xe8ff8a, true]]);
  // Golden egg
  const egg = part('egg', 0, 0, 0), nestG = nest(); nestG.children.slice(0, 2).forEach((m) => egg.add(m)); nestG.add(egg); bake(nestG, { ink: 0.02 }); nestG.scale.setScalar(0.52); at(nestG, 2.75, 0, 1.2); if (pixel) markFigure(nestG); scene.add(nestG);
  // Cage: the front from the model, turned to all four sides
  const cage = group(); for (let i = 0; i < 4; i++) { const f = cageFront(); f.children.slice(-3).forEach((m, k) => { if (k === 0 || i) m.removeFromParent(); }); f.position.set(0, 0, 0); const h = group(at(f, 0, 0, 0.62)); f.scale.x = 0.94; h.rotation.y = (i * PI) / 2; cage.add(h); }
  cage.add(at(box(2.7, 0.12, 2.7, 0xa8713f), 0, 2.74, 0), at(facet(new THREE.TorusGeometry(0.2, 0.05, 6, 12), C.gold, { jitter: 0 }), 0, 2.95, 0)); bake(cage, { ink: 0.02 }); cage.scale.set(0.52, 0.5, 0.52); cage.visible = false; if (pixel) cage.traverse((o) => { if (o.isMesh) o.material = toon(o.material.side); }); scene.add(cage); // no outlines: they would hide Chad

  // Rain and snow fall inside a box around the stage; one instanced mesh each
  const fall = (geo, color, n, opacity) => { const m = new THREE.InstancedMesh(geo, soft(new THREE.MeshBasicMaterial({ color, opacity })), n); m.frustumCulled = false; m.count = 0; scene.add(m); return { m, n, p: Array.from({ length: n }, () => ({ x: rnd(-8, 8), y: rnd(0, 7), z: rnd(-6, 4.5), k: rnd(0.75, 1.25) })) }; };
  const rain = fall(new THREE.BoxGeometry(pixel ? 0.03 : 0.013, 0.42, pixel ? 0.03 : 0.013), pixel ? 0x4f8fc8 : 0xcfe4f7, 460, pixel ? 0.95 : 0.7), snow = fall(new THREE.IcosahedronGeometry(pixel ? 0.045 : 0.035, 0), 0xffffff, 300, 0.95);
  const puddles = [[-1.7, 1.35, 0.55], [1.5, 1.55, 0.42], [0.1, -0.75, 0.5], [-3.2, 0.3, 0.36]].map(([x, z, s], i) => { const g = new THREE.CircleGeometry(1, 9).rotateX(-PI / 2), q = g.attributes.position; for (let k = 1; k < q.count; k++) { const f = k === q.count - 1 ? 1 : 0.75 + hash(k, i, 1) * 0.4; q.setX(k, q.getX(k) * f); q.setZ(k, q.getZ(k) * f * 0.55); } q.setXYZ(q.count - 1, q.getX(1), 0, q.getZ(1)); const m = new THREE.Mesh(g, soft(new THREE.MeshStandardMaterial({ color: 0x86b4d8, roughness: 0.15, opacity: 0.6 }))); m.receiveShadow = true; m.userData.s = s; m.visible = false; scene.add(at(m, x, 0.012, z)); return m; });
  let wet = 0, flash = 0, nextFlash = 4; const o3 = new THREE.Object3D(), air = { ...CALM };
  function drop({ m, n, p }, amount, speed, drift, dt, tilt) {
    m.count = Math.round(n * amount); if (!m.count) return;
    for (let i = 0; i < m.count; i++) { const q = p[i]; q.y -= speed * q.k * dt; q.x += drift * dt * q.k + (tilt ? 0 : sin(time * 1.3 + i) * 0.3 * dt); if (q.y < 0) { if (tilt && i % 9 === 0 && q.z > -2) bits.add('drop', q.x, 0.04, q.z, rnd(-0.4, 0.4), rnd(0.5, 1), rnd(-0.2, 0.2), 0.3, { size: 0.6 }); q.y += 7; q.x = rnd(-8, 8); q.z = rnd(-6, 4.5); } o3.position.set(q.x, q.y, q.z); o3.rotation.z = tilt ? drift / speed : 0; o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); }
    m.instanceMatrix.needsUpdate = true;
  }
  function weather(dt) {
    const s = st.sky || CALM, k = lit ? 1 - Math.exp(-0.9 * dt) : 1;
    for (const n of ['cloud', 'rain', 'snow', 'fog', 'wind']) air[n] = mix(air[n], s[n], k);
    drop(rain, air.rain < 0.03 ? 0 : 0.2 + air.rain * 0.8, 9, -1 - air.wind * 4, dt, true); drop(snow, air.snow < 0.03 ? 0 : 0.3 + air.snow * 0.7, 0.9, -0.2 - air.wind, dt, false);
    wet = mix(wet, air.rain > 0.1 ? 1 : 0, lit ? 1 - Math.exp(-0.25 * dt) : 1); puddles.forEach((m) => { m.visible = wet > 0.05; m.scale.setScalar(m.userData.s * (0.5 + wet * 0.5)); m.material.opacity = 0.6 * wet; });
    flash = max(0, flash - dt * 3.2); if (s.storm && (nextFlash -= dt) < 0) { nextFlash = flash > 0 || random() < 0.7 ? rnd(5, 14) : 0.22; if (flash < 0.05) sound('thunder', 0.8); flash = 1; }
  }

  const st = { sky: null, hat: '', form: -1, stage: 0, caught: false, chase: 0, loot: false, still: false };
  let chad = null, man = null, time = 0, script = null, waitFor = 0, food = [], zoom = 0, zoomTo = 0, lookX = 0, cageY = 0, shakeT = 0;
  const hens = [new Bird(henModel(0xfffaf0, 0xf1e4d0, 0.47)), new Bird(henModel(0xc47a45, 0x8f4f2c, 0.45)), new Bird(henModel(0xfffaf0, 0xf1e4d0, 0.44)), new Bird(chickModel()), new Bird(chickModel())];
  hens.forEach((b, i) => { b.pos.set([-2.6, 1.7, 0.5, 2.2, 2.0][i], 0, [1.1, -0.6, -0.9, -0.2, 0.1][i]); b.h = rnd(-1, 1); b.home = b.pos.clone(); if (pixel) markFigure(b.root); scene.add(b.root); });
  const birds = () => [chad, ...hens], EGG = V(0.45, 0, 0.45); // the egg stays where the cage comes down
  const TUB = V(1.6, 0, 0.05), tub = bake(tubModel(), { ink: 0.02 }); tub.scale.setScalar(0.57); tub.position.copy(TUB); tub.visible = false; if (pixel) markFigure(tub); scene.add(tub);
  const plays = () => tub.visible && !st.caught;

  function setChad(i) {
    const old = chad; chad = new Bird(chadModel(i, st.hat), { hop: false }); chad.chad = true; tub.visible = FORMS[i] === 'puff'; chad.flies = i >= FORMS.indexOf('flyer');
    if (old) { chad.pos.copy(old.pos); chad.h = old.h; old.root.removeFromParent(); puff(old.pos, 12, 'star'); } else { chad.pos.set(0.75, 0, 0.55); chad.h = -0.1; }
    if (chad.seated) { chad.pos.copy(EGG); chad.h = 0.25; }
    if (pixel) markFigure(chad.root); scene.add(chad.root);
  }
  function setMan(stage) {
    const old = man; man = new Man(stage); if (u && old) { u.hit = u.alert; }
    if (old) { man.pos.copy(old.pos); man.h = old.h; old.root.removeFromParent(); puff(V(old.pos.x, 0.8, old.pos.z), 22, 'dust', 1.8); } else man.pos.set(-4.4, 0, 0.1);
    if (pixel) markFigure(man.root); scene.add(man.root);
  }
  const puff = (p, n, kind = 'dust', size = 1) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.3), s = rnd(0.4, 1.3); bits.add(kind, p.x + sin(a) * 0.15, (p.y || 0) + rnd(0.1, 0.4), p.z + cos(a) * 0.15, sin(a) * s, rnd(0.4, 1.5), cos(a) * s, rnd(0.5, 0.9), { g: kind === 'dust' ? -0.2 : 4, drag: 2.5, size, grow: kind === 'dust' ? 1.6 : 0 }); } };
  const hearts = (p, y) => bits.add('heart', p.x + rnd(-0.3, 0.3), y, p.z + 0.25, rnd(-0.12, 0.12), rnd(0.45, 0.7), 0, 1.7, { g: 0, flat: true, size: rnd(0.7, 1.15), sway: 0.25 });
  const feathers = (b, n) => { for (let i = 0; i < n; i++) bits.add('feather', b.pos.x + rnd(-0.15, 0.15), rnd(0.3, 0.7), b.pos.z, rnd(-0.8, 0.8), rnd(0.8, 1.9), rnd(-0.5, 0.5), rnd(1.4, 2.4), { g: 2.2, drag: 2.2, sway: 0.6 }); };
  const sound = (name, volume) => { if (api.sound) api.sound(name, volume); };
  const say = (l) => { if (l) { api.say(l); if (st.stage === 3 && l === 'line') sound('grumble', 0.7); man.talk = 1.3; } };

  // ----- Scripts: yield a number to wait seconds, or a function to wait until it is true -----
  const arrived = (...a) => { const end = time + 9; return () => time > end || a.every((x) => !x.busy); }; // nobody waits forever for somebody who is stuck
  const faceTo = (who, x, z) => { who.faceH = atan2(x - who.pos.x, z - who.pos.z); };
  const toCamera = (who, off = 0) => { who.faceH = off; };
  function* idleBits() { man.hold(); man.do('idle', man.stage === 1 ? 'smile' : man.stage === 2 ? 'bored' : 'sneak'); yield rnd(0.6, 1.4); }
  function* hopTo(to, into) { // in or out of the bucket
    const from = chad.pos.clone(); chad.goal = null; chad.tub = 'hop'; chad.jump(3.5);
    for (let k = 0; k < 1; k += step / 0.72) { chad.pos.lerpVectors(from, to, ease(k)); if (into && k > 0.55) chad.tub = 'in'; yield 0; }
    chad.pos.copy(to); chad.tub = into ? 'in' : false;
  }
  function* nap() { // his favourite game: hide in the bucket and have a rest
    man.go(-0.7, 0.4, 0.7); chad.go(TUB.x - 0.68, TUB.z + 0.4, 0.7); yield arrived(chad); faceTo(chad, TUB.x, TUB.z); yield 0.5;
    yield* hopTo(TUB, true); toCamera(chad, -0.15); puff(V(TUB.x, 0.6, TUB.z), 5, 'star'); chad.wob = 1; yield 1;
    faceTo(man, TUB.x, TUB.z); man.look = V(TUB.x, 0.7, TUB.z); if (man.stage === 1) man.do('wave', 'smile'); chad.doze = 1; yield 4.5; say('line'); yield 1.5;
    chad.doze = 0; chad.startled = 1; chad.jump(1.7); yield 0.9; chad.startled = 0; chad.joy = 1; yield 1.1; chad.joy = 0; man.look = null;
    yield* hopTo(V(TUB.x - 0.8, 0, 0.75), false);
  }
  const kind = {
    nap,
    *feed() {
      const x = clamp(chad.pos.x - 1.25, -2.4, 0.6); man.hold('bowl'); man.do('bowl', 'smile'); man.go(x, 0.35, 0.85); chad.go(x + 1.25, 0.85, 0.5); yield arrived(man, chad);
      man.faceH = 0.6; man.look = V(x + 1.1, 0, 0.9); yield 0.35; man.do('scatter', 'laugh'); say('line'); sound('cluck', 0.7);
      for (let k = 0; k < 4; k++) {
        yield 0.62; const h = man.world(0.45, 0.2, 0.42);
        for (let i = 0; i < 16; i++) bits.add('grain', h.x, h.y, h.z, rnd(0.25, 1.25), rnd(0.2, 1.1), rnd(-0.1, 0.75), rnd(9, 14), { size: rnd(0.8, 1.4), feed: true });
        if (k === 0) [chad, ...hens].forEach((b, i) => { b.eat = { x: x + rnd(0.75, 1.6), z: rnd(0.55, 1.35), until: time + 8.5 - i * 0.3 }; if (chad.seated && i) b.eat = { x: i % 2 ? rnd(-0.45, -0.15) : rnd(1.1, 1.5), z: rnd(0.6, 1.4), until: b.eat.until }; });
        yield 0.63;
      }
      man.do('bowl', 'care'); yield 3; zoomTo = 0.25; yield 2.2; zoomTo = 0;
    },
    *water() {
      man.hold('can'); man.do('idle', 'smile'); man.go(0.45, -1.0, 0.85); yield arrived(man); man.faceH = 1.75; man.look = V(1.45, 0.2, -1.35); man.do('pour', 'care');
      hens.slice(0, 3).forEach((b, i) => { b.eat = { x: 1.05 + i * 0.4, z: -0.85, until: time + 7 }; });
      for (let i = 0; i < 34; i++) { const h = man.world(0.22, 0.3, 0.86); bits.add('drop', h.x + rnd(-0.03, 0.03), h.y, h.z, sin(man.h) * 0.3, 0, cos(man.h) * 0.3, 1.2, { splash: true }); yield 0.07; }
      man.do('idle', 'smile'); yield 1.2;
    },
    *worm() {
      man.hold('worm'); man.do('idle', 'smile'); chad.go(0.7, 0.8, 0.6); man.go(-0.2, 0.38, 0.85); yield arrived(man, chad); faceTo(man, chad.pos.x, chad.pos.z); faceTo(chad, man.pos.x, man.pos.z); man.look = V(chad.pos.x, 0.5, chad.pos.z); man.do('offer', 'wow'); yield 1.3;
      chad.jump(2.4); yield 0.28; man.hold(); man.face = 'laugh'; chad.joy = 1; say('line'); puff(V(chad.pos.x, 0.5, chad.pos.z), 6, 'star'); yield 1.7; chad.joy = 0;
    },
    *pet() {
      man.hold(); man.do('idle', 'smile'); chad.go(0.55, 0.88, 0.5); man.go(-0.02, 0.52, 0.8); yield arrived(man, chad); faceTo(man, chad.pos.x, chad.pos.z + 0.05); toCamera(chad, 0.5); man.look = V(chad.pos.x, chad.height * 0.7, chad.pos.z); man.petY = clamp(chad.height * 0.75 - 0.55, -0.1, 0.3);
      man.do('pet', 'care'); zoomTo = 0.7; yield 0.8; chad.joy = 1; man.face = 'love'; sound('coo', 0.7); for (let i = 0; i < 6; i++) { hearts(chad.pos, chad.height + 0.1); yield 0.55; } say('line'); yield 0.6; chad.joy = 0; zoomTo = 0;
    },
    *cuddle() {
      man.hold(); man.do('idle', 'wow'); man.look = null; chad.go(0.35, 0.7, 0.6); man.go(-0.25, 0.68, 0.9); yield arrived(man, chad); faceTo(man, chad.pos.x, chad.pos.z); man.do('lift', 'care'); chad.jump(1.4); yield 0.35;
      chad.held = true; chad.lift = 0; yield 0.6; man.faceH = 0.12; man.do('cuddle', 'love'); zoomTo = 1; chad.joy = 1; sound('coo', 0.8); yield 0.7; say('line');
      for (let i = 0; i < 9; i++) { hearts(man.pos, 1.75); if (i === 4) man.face = 'laugh'; if (i === 6) man.face = 'love'; yield 0.6; }
      if (chad.seated) { faceTo(man, EGG.x, EGG.z); man.do('lift', 'smile'); zoomTo = 0; yield 0.3; chad.lower = true; yield 0.6; chad.held = chad.lower = false; chad.joy = 0; chad.wob = 1; man.do('wave', 'laugh'); yield 1.6; return; }
      man.do('lift', 'smile'); man.at = 0; zoomTo = 0; yield 0.5; chad.held = false; chad.pos.set(man.pos.x + 0.3, 0, man.pos.z + 0.42); chad.y = 0.45; chad.h = 0.6; chad.joy = 0; man.do('wave', 'laugh'); chad.go(1.4, 0.7, 0.9); yield 1.6;
    },
    *lap() {
      if (chad.seated) { // too young to run: they rock together
        man.hold(); man.go(-0.55, 0.6, 0.8); yield arrived(man); faceTo(man, EGG.x, EGG.z); man.look = V(EGG.x, 0.4, EGG.z); say('line');
        for (let i = 0; i < 4; i++) { man.do('wave', i % 2 ? 'smile' : 'laugh'); chad.wob = 1; chad.joy = 1; yield 0.9; } chad.joy = 0; return;
      }
      man.hold(); man.do('wave', 'laugh'); man.look = chad.root.position; yield* runLap(1.9); man.do('idle', 'smile'); },
    *parade() {
      if (chad.seated) { yield* this.lap(); return; }
      man.hold(); man.go(0.05, -0.1, 0.8); man.do('idle', 'smile'); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; man.do('wave', 'laugh'); say('line'); yield* parade(0.85); man.do('idle', 'smile');
    },
    *fly() {
      if (!chad.flies) { yield* this.parade(); return; }
      man.hold(); man.go(0.05, 0.1, 0.8); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; man.do('wave', 'wow'); yield* flight(1.7); man.do('wave', 'laugh'); say('line'); chad.joy = 1; yield 1.2; chad.joy = 0;
    },
    *stroll() { man.hold(); man.do('idle', 'smile'); man.go(rnd(-2.4, -0.6), rnd(-0.6, 0.6), 0.7); chad.go(rnd(-0.6, 1.9), rnd(0.2, 1.1), 0.55); yield arrived(man, chad); man.faceH = 0.3; man.do('wave', 'smile'); chad.want = 1; yield 0.4; chad.want = 0; yield 0.3; chad.want = 1; yield 0.4; chad.want = 0; yield 1; }
  };
  const ring = (a, k = 1) => [0.05 + sin(a) * 2.25 * k, 0.15 + cos(a) * 0.95 * k];
  function* runLap(speed) { let a = atan2((chad.pos.x - 0.05) / 2.25, (chad.pos.z - 0.15) / 0.95); const end = a + PI * 2; while (a < end) { a += 0.45; chad.go(...ring(a), speed); yield () => !chad.goal || hypot(chad.goal.x - chad.pos.x, chad.goal.z - chad.pos.z) < 0.4; } }
  function* parade(speed) { // once around the yard with the others in a row, so everybody can be seen from all sides
    let a = atan2((chad.pos.x - 0.05) / 2.25, (chad.pos.z - 0.15) / 0.95); const end = a + PI * 2 + 0.3;
    const spot = (i) => ring(a - 0.36 - i * 0.3);
    line = hens.filter((b) => !b.away); line.forEach((b) => { b.eat = null; b.want = 0; });
    while (a < end) {
      const ahead = hypot(chad.pos.x - ring(a)[0], chad.pos.z - ring(a)[1]);
      if (ahead < 0.5) a += (speed * step) / hypot(cos(a) * 2.25, sin(a) * 0.95);
      chad.go(...ring(a + 0.12), speed * (ahead > 0.3 ? 1.35 : 1)); line.forEach((b, i) => { const [x, z] = spot(i), d = hypot(x - b.pos.x, z - b.pos.z); if (d > 0.12) b.go(x, z, clamp(d * 2.2, 0.5, 1.5)); }); yield 0;
    }
    line = null; chad.goal = null;
  }
  function* flight(speed) { // run-up, a round over the yard, landing
    toCamera(chad, 1.2); chad.want = 1; yield 0.3; chad.want = 0; chad.jump(2.6); feathers(chad, 5); sound('squawk', 0.4); yield 0.2; chad.sail = 0.85; yield* runLap(speed); chad.sail = 0.12; yield 0.7; chad.sail = 0; puff(chad.pos, 6);
  }
  let line = null;
  const hungry = {
    nap,
    *rumble() { man.hold('spoon'); man.do('rub', 'hungry'); man.look = null; man.faceH = 0.35; yield 0.8; say('line'); for (let i = 0; i < 6; i++) { man.shiver = 0.25; yield 0.35; } yield 1.2; },
    *book() { man.hold('book'); man.do('idle', 'bored'); man.go(chad.pos.x > 0.4 ? -0.75 : -1.5, 0.35, 0.6); yield arrived(man); man.faceH = 0.55; man.look = chad.root.position; man.do('read', 'sly'); yield 4.5; faceTo(chad, man.pos.x, man.pos.z); chad.startled = 1; yield 0.4; man.do('hide', 'smile'); man.look = V(2, 3, 2); yield 1.8; chad.startled = 0; say('line'); chad.go(clamp(chad.pos.x + 0.9, -1, 2), chad.pos.z, 0.8); man.do('read', 'sly'); yield 1.8; },
    *drink() { man.hold('cup'); man.faceH = 0.4; man.look = null; man.do('drink', 'sip'); yield 3.4; man.do('idle', 'bored'); say('line'); yield 1.6; },
    *stare() { man.hold('spoon'); man.do('stir', 'bored'); const x = chad.pos.x; man.go(clamp(x - 0.95, -2.4, 1), 0.45, 0.5); yield arrived(man); faceTo(man, chad.pos.x, chad.pos.z); man.look = chad.root.position; man.do('stir', 'drool'); zoomTo = 0.6; yield 0.8; say('line'); yield 1.6; faceTo(chad, man.pos.x, man.pos.z); chad.startled = 1; yield 0.6; man.face = 'sly'; chad.go(clamp(x + 1, 0, 2.1), 0.7, 1.4); yield 1.6; chad.startled = 0; zoomTo = 0; man.look = null; },
    *stroll() { man.hold('spoon'); man.do('idle', 'bored'); man.go(rnd(-2.4, 0), rnd(-0.6, 0.6), 0.5); chad.go(rnd(-0.4, 1.9), rnd(0.2, 1.1), 0.55); yield arrived(man, chad); man.faceH = 0.2; yield 1; },
    *lap() { if (chad.seated) { yield* this.stare(); return; } man.look = chad.root.position; man.hold('spoon'); man.do('stir', 'sly'); yield* (chad.flies && random() < 0.5 ? flight(1.6) : runLap(1.7)); },
    *parade() { if (chad.seated) { yield* this.stare(); return; } man.hold('spoon'); man.go(0.05, -0.1, 0.6); man.do('idle', 'bored'); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; man.do('rub', 'drool'); say('line'); yield* parade(0.85); }
  };
  const evil = {
    *chase() {
      if (chad.seated) { yield* this.siege(); return; }
      man.hold('pan', 'knife'); man.do('sneak', 'sneak'); man.look = chad.root.position; const side = chad.pos.x > 0 ? -1 : 1;
      man.go(clamp(chad.pos.x + side * 1.35, -2.6, 2.4), chad.pos.z - 0.1, 0.42 + st.chase * 0.25); yield arrived(man);
      faceTo(man, chad.pos.x, chad.pos.z); chad.startled = 1; faceTo(chad, man.pos.x, man.pos.z); chad.jump(2); yield 0.3; man.do('shout', 'rage'); shakeT = 0.4; say('line'); feathers(chad, 6); sound('squawk', 0.7); hens.forEach((b) => b.jump(1.8)); yield 0.75;
      const dir = side < 0 ? 1 : -1, speed = 2.15, gap = mix(1.15, 0.42, st.chase), laps = 2.2 + st.chase; let a = atan2((chad.pos.x - 0.05) / 2.25, (chad.pos.z - 0.15) / 0.95); const start = a, stumble = random() < 0.5 ? start + dir * PI * 2 * laps * rnd(0.55, 0.9) : null;
      man.do('chase', 'rage'); panic = true;
      while (abs(a - start) < PI * 2 * laps) {
        yield 0; const d = hypot(chad.pos.x - man.pos.x, chad.pos.z - man.pos.z), v = speed * clamp(1.5 - (d - gap) * 0.3, 0.8, 1.35);
        a += (dir * v * step) / hypot(cos(a) * 2.25, sin(a) * 0.95); const t2 = a + dir * 0.35; chad.go(...ring(t2), v * 1.15);
        const b = a - dir * (gap / 1.55); man.go(...ring(b, 0.98), clamp(speed * (0.85 + (d - gap) * 0.6), 1.2, 3));
        if (random() < step * 5) feathers(chad, 1); if (random() < step * 9) puff(V(man.pos.x, 0, man.pos.z), 1); if (random() < step * 6) puff(V(chad.pos.x, 0, chad.pos.z), 1, 'dust', 0.7);
        if (chad.flies) chad.sail = sin((a - start) * 1.1) * dir > 0.25 ? 0.62 : 0;
        if (stumble && dir * (a - stumble) > 0) { yield* trip(dir); break; }
      }
      panic = false; chad.startled = 0; chad.sail = 0; man.goal = null; chad.go(chad.pos.x > 0 ? 1.7 : -1.2, 0.8, 1.6); man.do('idle', 'rage'); yield 1.2; man.do('shout', 'rage'); say('line'); yield 1; man.do('idle', 'sneak'); yield 1.6;
    },
    *siege() { // Chad cannot run yet, so he hides in his shell while the cook sneaks around it
      man.hold('pan', 'knife'); man.do('sneak', 'sneak'); man.look = V(EGG.x, 0.4, EGG.z); man.go(-0.75, 0.5, 0.45 + st.chase * 0.25); yield arrived(man);
      faceTo(man, EGG.x, EGG.z); man.do('shout', 'rage'); shakeT = 0.3; say('line'); chad.startled = 1; chad.wob = 1; feathers(chad, 4); sound('squawk', 0.6); hens.forEach((b) => b.jump(1.8)); yield 1;
      panic = true; man.do('sneak', 'sneak'); let a = atan2(man.pos.x - EGG.x, man.pos.z - EGG.z); const r = mix(1.25, 0.9, st.chase);
      for (let i = 0; i < 14; i++) { a -= 0.5; man.go(EGG.x + sin(a) * r, EGG.z + cos(a) * r * 0.9, 0.95); if (i % 5 === 2) { chad.wob = 0.7; feathers(chad, 1); } yield () => !man.goal || hypot(man.goal.x - man.pos.x, man.goal.z - man.pos.z) < 0.25; }
      yield arrived(man); panic = false; faceTo(man, EGG.x, EGG.z); man.do('idle', 'bored'); yield 1.6; man.do('shout', 'rage'); say('line'); yield 1; man.go(-1.6, 0.2, 0.8); man.do('idle', 'sneak'); yield arrived(man); chad.startled = 0; chad.wob = 0.6; yield 1.8;
    },
    *sulk() { man.hold('pan', 'knife'); man.do('sneak', 'evilgrin'); man.go(2.2, -0.8, 0.6); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; yield 2.2; say('line'); yield 1.2; }
  };
  let panic = false, step = 0;
  function* trip(dir) { // slapstick: he falls over his own feet
    man.goal = null; man.do('down', 'wow'); for (let k = 0; k < 1; k += step / 0.32) { man.down = ease(k); man.pos.x += sin(man.h) * step * 1.6; yield 0; } man.down = 1; puff(V(man.pos.x + sin(man.h) * 0.8, 0, man.pos.z + cos(man.h) * 0.8), 16, 'dust', 1.6); shakeT = 0.35; man.face = 'dizzy'; panic = false; chad.sail = 0; chad.go(...ring(atan2(chad.pos.x / 2.25, chad.pos.z / 0.95) + dir * 1.2), 1.8);
    for (let i = 0; i < 12; i++) { const a = i * 1.1; bits.add('star', man.pos.x + sin(man.h) * 1.25 + sin(a) * 0.3, 0.75, man.pos.z + cos(man.h) * 1.25 + cos(a) * 0.3, 0, 0.12, 0, 0.8, { g: 0, spin: 4, flat: true }); if (i === 5) { chad.startled = 0; faceTo(chad, man.pos.x, man.pos.z); chad.joy = 1; } yield 0.2; }
    chad.joy = 0; for (let k = 1; k > 0; k -= step / 0.6) { man.down = ease(k); yield 0; } man.down = 0;
  }
  const caughtActs = {
    *dance() { man.hold('key'); man.go(-0.95, 0.75, 1); man.do('idle', 'evilgrin'); yield arrived(man); man.faceH = 0.25; man.do('dance', 'evilgrin'); say('line'); yield 3.6; },
    *key() { man.hold('key'); man.go(-0.7, 0.8, 0.8); man.do('idle', 'evilgrin'); yield arrived(man); man.faceH = 0.35; man.look = V(0.45, 0.6, 0.5); man.do('key', 'evilgrin'); say('line'); yield 3; },
    *prowl() { man.hold('key'); man.look = V(0.45, 0.6, 0.45); man.do('sneak', 'evilgrin'); man.go(-0.6, -0.5, 0.7); yield arrived(man); man.go(1.5, -0.5, 0.7); yield arrived(man); man.go(1.65, 0.7, 0.7); yield arrived(man); man.faceH = -0.4; yield 1.4; man.go(-0.8, 1.45, 0.8); yield arrived(man); }
  };
  function* capture() { // the cage drops from above
    chad.held = false; man.hold('pan', 'knife'); man.do('chase', 'rage'); chad.go(0.45, 0.45, 2); man.go(-0.85, 0.6, 2); yield chad.seated ? 0.9 : arrived(chad); toCamera(chad, 0.2); cage.visible = true; cage.position.set(0.45, 0, 0.45); let v = 0; cageY = 5; while (cageY > 0) { v += 14 * step; cageY = max(0, cageY - v * step); yield 0; } puff(V(0.45, 0, 0.45), 26, 'dust', 1.8); shakeT = 0.45; sound('clang', 0.8); feathers(chad, 10); chad.squash = 1; caged = true; yield 0.8;
  }
  function* release() { let v = 0; caged = false; puff(V(0.45, 0.5, 0.45), 18, 'star'); chad.joy = 1; while (cageY < 7) { v += 9 * step; cageY += v * step; yield 0; } cage.visible = false; chad.jump(2.6); hearts(chad.pos, 1); yield 0.8; chad.joy = 0; }
  let caged = false;
  const SETS = { 1: [kind, ['feed', 'cuddle', 'pet', 'feed', 'water', 'worm', 'cuddle', 'lap', 'parade', 'fly', 'stroll']], 2: [hungry, ['rumble', 'book', 'stare', 'drink', 'stroll', 'parade', 'book', 'lap']], 3: [evil, ['chase', 'chase', 'sulk']], 4: [caughtActs, ['dance', 'key', 'prowl']] };
  function* direct() {
    let last = '';
    if (st.caught && !caged) yield* capture(); if (!st.caught && caged) yield* release();
    if (!st.caught && man.stage !== 3) { man.do('idle', man.stage === 1 ? 'smile' : 'bored'); man.go(-1.2, 0.35, 1); yield arrived(man); }
    let first = true;
    for (;;) {
      const [set, names] = SETS[st.caught ? 4 : st.stage]; let n = first && !st.caught ? names[0] : last !== 'nap' && set.nap && plays() && random() < 0.3 ? 'nap' : pick(names.filter((x) => x !== last)); if (set[api.debug?.act]) n = api.debug.act;
      first = false; last = n; yield* set[n](); man.look = null; man.faceH = undefined; yield* idleBits();
    }
  }
  function restart() { panic = false; line = null; zoomTo = 0; if (chad) { chad.sail = 0; chad.held = chad.lower = chad.tub = false; chad.doze = 0; chad.joy = 0; chad.want = 0; chad.startled = 0; chad.goal = null; chad.faceH = undefined; } man.down = 0; man.goal = null; man.look = null; script = direct(); waitFor = 0; }

  // ----- A visitor from space: sneaks up and beams up a hen or an egg. A tap on it makes the keeper fight back -----
  const saucer = group(), hull = group(turned([[0, -0.16], [0.3, -0.15], [0.52, -0.07], [0.86, 0.0], [0.88, 0.035], [0.52, 0.11], [0.36, 0.17], [0, 0.17]], 0xb9c4d8, 18), at(facet(new THREE.TorusGeometry(0.87, 0.035, 6, 20), 0x7d6fd0, { jitter: 0 }), 0, 0.015, 0, PI / 2), at(facet(new THREE.CylinderGeometry(0.2, 0.26, 0.07, 12), 0x6a5fb8, { jitter: 0 }), 0, -0.18, 0));
  const pilot = group(at(ball(0.13, 0.15, 0.12, 0x7fdc62, { detail: 2, jitter: 0.003 }), 0, 0.36, 0), at(ball(0.08, 0.1, 0.07, 0x7fdc62, { detail: 1 }), 0, 0.2, 0)); for (const x of [-1, 1]) pilot.add(at(ball(0.042, 0.06, 0.03, 0x17121e, { detail: 1, jitter: 0 }), x * 0.055, 0.37, 0.1, 0, 0, x * -0.35), rod([x * 0.05, 0.47, 0], [x * 0.09, 0.57, 0], 0.01, 0x7fdc62), at(smooth(0.022, 0xffd84d), x * 0.09, 0.585, 0));
  bake(hull, { ink: 0.018 }); bake(pilot, { ink: 0.01 }); const alive = toon(THREE.FrontSide); alive.emissive.set(0x3f7a30); pilot.traverse((o) => { if (o.isMesh && o.material === MAT.front) o.material = alive; }); if (pixel) { markFigure(hull); markFigure(pilot); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 10, 0, PI * 2, 0, PI / 2), soft(new THREE.MeshStandardMaterial({ color: 0xa5ecff, opacity: 0.34, roughness: 0.1 }))); at(dome, 0, 0.14, 0); dome.scale.y = 1.25;
  const lights = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * PI * 2, m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 1), new THREE.MeshBasicMaterial({ color: 0xffffff })); return at(m, sin(a) * 0.68, -0.055, cos(a) * 0.68); });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.62, 1, 18, 1, true).translate(0, -0.5, 0), soft(new THREE.MeshBasicMaterial({ color: 0xa8ffcf, opacity: 0.4, side: THREE.DoubleSide, fog: false })));
  const pool = new THREE.Mesh(new THREE.CircleGeometry(0.64, 20).rotateX(-PI / 2), soft(new THREE.MeshBasicMaterial({ color: 0xd4ffe4, opacity: 0.5, fog: false })));
  saucer.add(hull, pilot, dome, ...lights); saucer.scale.setScalar(0.72); [saucer, beam, pool].forEach((o) => { o.visible = false; scene.add(o); }); saucer.traverse((o) => { o.frustumCulled = false; });
  const plainEgg = facet(new THREE.IcosahedronGeometry(0.13, 2).scale(0.82, 1.08, 0.82), 0xf6e3c8, { jitter: 0.004 }), layed = bake(group(plainEgg), { ink: 0.014 }); layed.visible = false; if (pixel) markFigure(layed); scene.add(layed);
  let u = null, eggVy = null; const guest = { s: null, w: 0 }, show = { s: null, w: 0 }, thrown = []; let nextVisit = api.debug?.visit ?? rnd(50, 150);
  function run(r, dt) { let guard = 0; if (typeof r.w === 'number') r.w -= dt; while (r.s && guard++ < 4 && (typeof r.w === 'function' ? r.w() : r.w <= 0)) { const n = r.s.next(); if (n.done) { r.s = null; break; } r.w = n.value ?? 0; if (r.w === 0) break; } }
  function* fly(to, secs, free) { const from = u.pos.clone(); for (let k = 0; k < 1; k += step / secs) { if (u.alert && !free) return; u.pos.lerpVectors(from, to, ease(k)); yield 0; } }
  function* hang(secs) { for (let k = 0; k < secs && !u.alert; k += step) yield 0; }
  function* visit() {
    const side = random() < 0.65 ? 1 : -1, here = hens.filter((b) => !b.away), what = api.debug?.loot || (random() < 0.6 ? 'hen' : 'egg');
    u = { pos: V(side * 9, 4.4, -14), alert: false, seen: false, hit: false, hits: 0, wob: 0, beam: 0, cargo: null, egg: false, gone: false, age: 0 }; saucer.visible = true; sound('ufo', 0.8);
    yield* fly(V(side * 4.2, 2.6, -6.5), 3.4); if (!u.alert) yield* hang(0.5);
    u.seen = true; const mine = u, b = what === 'hen' ? pick(here) : null;
    if (b) { u.cargo = b; b.goal = null; b.eat = null; b.want = 0; b.pos.x = clamp(b.pos.x, -2.6, 2); } else { layed.position.set(rnd(-0.3, 1.5), 0.13, rnd(1, 1.35)); layed.visible = true; u.egg = true; puff(layed.position, 5, 'star'); sound('cluck', 0.5); }
    const spot = b ? b.pos : layed.position; script = watch(spot); waitFor = 0;
    yield* fly(V(spot.x, 2.32, spot.z), 3); yield* hang(0.6);
    if (!u.alert) {
      sound('beam', 0.8); for (let k = 0; k < 1 && !u.alert; k += step / 0.5) { u.beam = k; yield 0; }
      if (b) { b.held = true; b.startled = 1; b.flap = 1; feathers(b, 4); sound('squawk', 0.5); }
      for (let k = 0; k < 1 && !u.alert; k += step / 3.4) { u.lift = ease(k) * 2.3; if (b && random() < step * 3) feathers(b, 1); yield 0; }
    }
    if (!u.alert) { // got away with it
      if (b) { b.held = false; b.away = time + rnd(18, 32); b.root.visible = false; b.root.scale.setScalar(b.scale); b.pos.set(-6, 0, 0.4); b.y = 0; b.flap = 0; b.h = 1.5; u.cargo = null; } else { layed.visible = false; u.egg = false; }
      u.lift = 0; puff(V(u.pos.x, u.pos.y - 0.3, u.pos.z), 8, 'star'); while (u.beam > 0) { u.beam = max(0, u.beam - step * 3); yield 0; }
      u.gone = true; u.happy = 1; yield 0.7; sound('zip', 0.8); yield* fly(V(side * -8, 6.5, -12), 1.3, true);
    } else {
      const drop = u.lift || 0; u.beam = 0; u.wob = 1; if (b) { b.held = false; b.flap = 0; b.root.scale.setScalar(b.scale); b.root.rotation.set(0, b.h, 0); if (drop > 0.05) { b.y = drop; b.vy = 0.01; feathers(b, 6); } u.cargo = null; } else eggVy = 0;
      let wait = 0; while (!u.hit && wait < 9) { wait += step; yield 0; }
      sound('panic', 0.9); u.gone = true; u.smoke = 1; const x = u.pos.x;
      yield* fly(V(x + 0.9, 3.1, u.pos.z - 0.6), 0.45, true); yield* fly(V(x - 1, 2.7, u.pos.z - 0.8), 0.45, true); yield* fly(V(x + 0.7, 3.3, u.pos.z - 1.2), 0.45, true); yield* fly(V(x > 0 ? 9 : -9, 6.2, -13), 1.5, true);
    }
    if (u === mine) endVisit();
  }
  function endVisit() { const fought = u && u.alert; [saucer, beam, pool].forEach((o) => { o.visible = false; }); if (u && u.cargo) { u.cargo.held = false; u.cargo.flap = 0; } if (!u || !u.egg || !fought) layed.visible = false; u = null; nextVisit = api.debug?.visit ?? rnd(150, 420); birds().forEach((b) => { b.gaze = 0; b.startled = 0; }); if (!fought) restart(); }
  // Nobody asked him to do anything: everyone just stares
  function* watch(spot) {
    calm(); man.do('idle', 'wow'); man.look = u.pos; const away = spot.x > -0.9 ? -1 : 1; if (abs(man.pos.x - spot.x) < 1.4) { man.go(spot.x + away * 1.6, 0.35, 1.2); yield arrived(man); }
    man.hold(); man.do('gaze', 'wow'); say('ufo'); while (u && !u.gone) { faceTo(man, u.pos.x, u.pos.z + 0.6); yield 0; } man.do('idle', 'wow'); man.look = null; yield 6;
  }
  function calm() { panic = false; zoomTo = 0; chad.held = chad.lower = false; chad.doze = 0; chad.joy = 0; chad.want = 0; chad.goal = null; man.down = 0; man.goal = null; man.shiver = 0; }
  const ITEM = { stone: () => bake(group(ball(0.085, 0.075, 0.08, 0x9a96a0, { detail: 1 })), { ink: 0.01 }), pan: () => man.items.pan.clone(), knife: () => man.items.knife.clone() };
  function launch(kind, from, end, last) { const mesh = ITEM[kind](); mesh.visible = true; if (pixel) markFigure(mesh); scene.add(mesh); thrown.push({ kind, mesh, from, k: 0, end, last, off: end ? V(rnd(-0.2, 0.2), -0.05, 0.3) : V(1.1, 0.75, -0.5), vy: 0, spin: rnd(9, 14) }); sound('whoosh', 0.8); }
  function struck(last, name) { if (!u) return; u.hits++; u.wob = 1.6; bits.add('star', u.pos.x, u.pos.y, u.pos.z + 0.7, 0, 1, 0.5, 0.7, { g: 0, size: 2.2, flat: true }); puff(V(u.pos.x, u.pos.y - 0.2, u.pos.z + 0.5), 8, 'star'); sound(name, 0.9); if (last) u.hit = true; }
  function flyThings(dt) {
    for (let i = thrown.length - 1; i >= 0; i--) {
      const p = thrown[i], m = p.mesh; m.rotation.x -= p.spin * dt; m.rotation.z += p.spin * 0.4 * dt;
      if (p.k < 1 && u) { p.k = min(1, p.k + dt / 0.5); tA.copy(u.pos).add(p.off); m.position.lerpVectors(p.from, tA, p.k); m.position.y += sin(p.k * PI) * 0.35; if (p.k === 1) { p.vx = p.end ? rnd(-0.8, 0.8) : 2; if (p.end) struck(p.last, p.kind === 'pan' ? 'clang' : 'tink'); p.vy = p.end ? 1.6 : 1; } continue; }
      p.k = 1; p.vy -= 9 * dt; m.position.x += (p.vx || 0) * dt; m.position.y += p.vy * dt; m.position.z += (p.end ? 0.25 : -1) * dt;
      if (m.position.y < 0.08) { puff(V(m.position.x, 0, m.position.z), 5); m.removeFromParent(); thrown.splice(i, 1); if (p.end) sound(p.kind === 'pan' ? 'clang' : 'tink', 0.3); }
    }
    if (eggVy !== null) { eggVy -= 9 * dt; layed.position.y += eggVy * dt; layed.rotation.z += dt * 2; if (layed.position.y < 0.13) { layed.position.y = 0.13; if (eggVy < -1.2) { eggVy *= -0.35; } else { eggVy = null; layed.rotation.z = 0; } } }
  }
  const aimAt = () => { faceTo(man, u.pos.x, u.pos.z); man.look = u.pos; man.aimUp = damp(man.aimUp, atan2(u.pos.y - 1.25, hypot(u.pos.x - man.pos.x, u.pos.z - man.pos.z)), 9, step); };
  function* aiming(secs, until) { for (let k = 0; k < secs && u && !(until && until()); k += step) { aimAt(); yield 0; } }
  function* fight() {
    calm(); birds().forEach((b) => { b.goal = null; }); man.hold(); const gone = () => u.hit;
    if (abs(man.pos.x - u.pos.x) < 0.8 || man.pos.z > u.pos.z - 0.25) { man.do('idle', 'rage'); const d = man.pos.x < u.pos.x ? -1 : 1; man.go(clamp(abs(man.pos.x - u.pos.x) < 0.9 ? u.pos.x + d * 1.3 : man.pos.x, -2.8, 2.6), max(-0.9, u.pos.z - 0.5), 2.6); yield arrived(man); }
    if (man.stage === 1) {
      man.hold('gun'); man.do('aim', 'rage'); sound('pump', 0.9); say('fight'); yield* aiming(0.95);
      for (let i = 0; i < 2 && u; i++) {
        man.items.gun.updateWorldMatrix(true, false); const m = man.items.gun.localToWorld(V(0, 0, 0.7)); man.kick = 1; shakeT = 0.22; sound('shot'); puff(m, 9, 'dust', 0.9); bits.add('star', m.x, m.y, m.z, 0, 0, 0, 0.22, { g: 0, size: 3, flat: true });
        for (let k = 0; k < 9; k++) { const t = V(u.pos.x + rnd(-0.5, 0.5), u.pos.y + rnd(-0.3, 0.3), u.pos.z).sub(m).multiplyScalar(5.5); bits.add('grain', m.x, m.y, m.z, t.x, t.y, t.z, 0.2, { g: 0, size: 0.9 }); }
        yield 0.17; struck(i === 1, 'tink'); yield* aiming(i ? 0.3 : 0.75);
      }
    } else if (man.stage === 2) {
      say('fight'); for (let i = 0; i < 5 && u && !gone(); i++) { man.hold(); man.left = false; man.do('stoop', 'rage'); yield 0.42; if (!u) break; man.do('throw', 'rage'); aimAt(); yield 0.24; launch('stone', man.world(0.25, 0.8, 0.35), i > 0, i > 1); yield* aiming(0.4); } yield 0.5;
    } else {
      const order = random() < 0.5 ? ['pan', 'knife'] : ['knife', 'pan']; man.hold('pan', 'knife'); man.do('shout', 'rage'); say('fight'); yield* aiming(0.7);
      for (let i = 0; i < 2 && u; i++) { const n = order[i]; man.left = n === 'pan'; man.do('throw', 'rage'); yield* aiming(0.26); if (!u) break; man.items[n].visible = false; launch(n, man.world(man.left ? -0.25 : 0.25, 0.8, 0.35), true, i === 1); yield* aiming(0.65); }
    }
    man.do('gaze', 'rage'); while (u) { faceTo(man, u.pos.x, u.pos.z + 0.6); yield 0; } man.look = null; man.hold(); // it has fled: a short triumph, then back to his mood
    man.faceH = 0.2; man.do('shout', man.stage === 3 ? 'evilgrin' : 'laugh'); say('won'); if (!caged) chad.jump(2.4); hens.forEach((b) => { if (!b.away) { b.jump(rnd(1.6, 2.4)); b.joy = 1; } }); chad.joy = 1; sound('cluck'); yield 1.8;
    birds().forEach((b) => { b.joy = 0; }); layed.visible = false; restart();
  }
  function ufoTap() { if (!u || !u.seen || u.alert || u.gone) return false; u.alert = true; script = fight(); waitFor = 0; return true; }
  function visitor(dt) {
    if (u) {
      u.age += dt; const t = u.age, w = u.wob; u.wob = damp(u.wob, u.gone && u.smoke ? 1 : 0, 2.2, dt); saucer.position.set(u.pos.x + sin(t * 27) * 0.05 * w, u.pos.y + sin(t * 2.4) * 0.05 + (u.happy ? abs(sin(t * 11)) * 0.12 : 0), u.pos.z);
      saucer.rotation.set(0.16 + sin(t * 1.9) * 0.05 + sin(t * 21) * 0.2 * w, sin(t * 1.1) * 0.3, sin(t * 1.6) * 0.07 + sin(t * 17) * 0.28 * w); pilot.rotation.y = sin(t * 1.7) * 0.7; pilot.position.y = u.alert ? abs(sin(t * 14)) * 0.05 : 0;
      lights.forEach((m, i) => m.material.color.set(u.alert ? (floor(t * 7 + i) % 2 ? 0xff4a4a : 0x5a1a22) : [0xffe066, 0x66f0ff, 0xff7ad0][(i + floor(t * 5)) % 3])); if (u.smoke && random() < dt * 26) bits.add('dust', saucer.position.x, saucer.position.y, saucer.position.z, rnd(-0.3, 0.3), rnd(0, 0.5), 0, 0.9, { g: -0.3, size: 1.1, grow: 1.4 });
      beam.visible = pool.visible = u.beam > 0.02; if (beam.visible) { const y = saucer.position.y - 0.16; beam.position.set(u.pos.x, y, u.pos.z); beam.scale.set(u.beam, y * u.beam, u.beam); beam.material.opacity = (0.36 + sin(t * 19) * 0.06) * u.beam; pool.position.set(u.pos.x, 0.03, u.pos.z); pool.scale.setScalar(u.beam * (1 + sin(t * 9) * 0.05)); pool.material.opacity = 0.5 * u.beam; }
      if (u.cargo && u.cargo.held) { const b = u.cargo, l = u.lift || 0; b.root.position.set(u.pos.x + sin(t * 3) * 0.05, l, u.pos.z); b.root.rotation.set(sin(t * 5) * 0.2, b.h + l * 2.6, sin(t * 6) * 0.2); b.root.scale.setScalar(b.scale * mix(1, 0.4, clamp((l - 1.5) / 0.8))); } else if (u.egg && u.beam) { layed.position.y = 0.13 + (u.lift || 0); layed.rotation.set(t * 2, 0, t * 1.4); layed.scale.setScalar(mix(1, 0.4, clamp(((u.lift || 0) - 1.5) / 0.8))); }
    } else if (!st.still && !guest.s && !(st.stage === 3 && panic && random() < 0.98) && (nextVisit -= dt) < 0) { layed.scale.setScalar(1); layed.rotation.set(0, 0, 0); eggVy = null; guest.s = visit(); guest.w = 0; }
    if (guest.s) run(guest, dt); flyThings(dt);
  }

  // ----- Fireworks over the hill: often on the evenings of public holidays, now and then on other nights -----
  const FIRE = 1800, sparks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(pixel ? 0.12 : 0.085, 0), Object.assign(soft(new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false })), { blendDst: THREE.OneFactor }), FIRE), glowing = []; let spark = 0, nextShow = api.debug?.show ?? -1; const o4 = new THREE.Object3D(), tone = new THREE.Color();
  sparks.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(FIRE * 3), 3); sparks.frustumCulled = false; sparks.count = 0; sparks.renderOrder = -1; scene.add(sparks);
  const HUES = [0xff5a5a, 0xffc93c, 0x5fe08a, 0x5cc8ff, 0xc98bff, 0xff8ad0, 0xfff1c4]; const lit1 = (p) => { if (glowing.length >= FIRE) glowing.shift(); glowing.push({ age: 0, size: 1, g: 0.9, drag: 1.5, ...p }); };
  function burst(x, y, z) {
    const kind2 = pick(['ball', 'ball', 'ring', 'willow', 'heart', 'double']), c = pick(HUES), c2 = pick(HUES), n = kind2 === 'heart' || kind2 === 'ring' ? 44 : 84, power = rnd(3.6, 5), tip = rnd(-0.5, 0.5); spark = 1; sound('boom', 0.45);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * PI * 2; let v;
      if (kind2 === 'heart') v = V(16 * sin(a) ** 3, 13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a), 0).multiplyScalar(power / 15); else if (kind2 === 'ring') v = V(cos(a), sin(a) * 0.45, sin(a)).multiplyScalar(power).applyAxisAngle(V(0, 0, 1), tip); else { const w = 1 - (2 * (i + 0.5)) / n, q = sqrt(1 - w * w), f = i * 2.39996; v = V(q * cos(f), w, q * sin(f)).multiplyScalar(power * rnd(0.86, 1.04) * (kind2 === 'double' && i % 2 ? 0.5 : 1)); }
      const life0 = random(), c0 = random() < 0.4; for (const [f, size] of [[1, 1], [0.93, 0.62], [0.86, 0.4]]) lit1({ x, y, z, vx: v.x * f, vy: v.y * f, vz: v.z * f, size, life: kind2 === 'willow' ? 2.2 + life0 * 0.8 : 1.3 + life0 * 0.6, c: kind2 === 'willow' ? 0xffd27a : kind2 === 'double' && i % 2 ? c2 : c, g: kind2 === 'willow' ? 1.5 : 0.8, twinkle: c0 });
    }
  }
  function* firework() { const x = rnd(-3.5, 8), z = rnd(-24, -18), top = rnd(4, 6) - air.cloud * 0.8, r = { x, y: 0.5, z }; if (random() < 0.5) sound('rocket', 0.4); for (let k = 0; k < 1; k += step / 1.05) { r.y = mix(0.5, top, 1 - (1 - k) ** 2); r.x = x + sin(k * 9) * 0.1; lit1({ x: r.x, y: r.y, z, vx: rnd(-0.15, 0.15), vy: -0.6, vz: 0, life: 0.45, c: 0xffd9a0, size: 0.7 }); yield 0; } burst(r.x, r.y, z); }
  function* display(festive) { const n = festive ? 6 + floor(random() * 5) : 2 + floor(random() * 2); for (let i = 0; i < n; i++) { rockets.push({ s: firework(), w: 0 }); if (festive && random() < 0.35) rockets.push({ s: firework(), w: 0.25 }); yield rnd(0.9, 2.2); } nextShow = festive ? rnd(30, 75) : rnd(420, 900); }
  const rockets = [], floor = Math.floor;
  function fireworks(dt) {
    const sky2 = st.sky || CALM, may = now.alt < -5 && air.rain < 0.25 && air.snow < 0.35 && air.fog < 0.4 && !sky2.storm && !st.still; // nobody lights them in the rain
    if (may && !show.s) { if (nextShow < 0) nextShow = sky2.festive ? rnd(5, 14) : rnd(120, 420); else if ((nextShow -= dt) <= 0) { show.s = display(sky2.festive); show.w = 0; } }
    if (!may) { show.s = null; if (nextShow > 60 && sky2.festive) nextShow = -1; } if (show.s) run(show, dt);
    for (let i = rockets.length - 1; i >= 0; i--) { run(rockets[i], dt); if (!rockets[i].s) rockets.splice(i, 1); } spark = max(0, spark - dt * 1.6);
    const dull = 1 - clamp((air.cloud - 0.6) / 0.4) * 0.45; let n = 0;
    for (let i = glowing.length - 1; i >= 0; i--) { const p = glowing[i]; p.age += dt; if (p.age > p.life) { glowing.splice(i, 1); continue; } const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d - p.g * dt; p.vz *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const k = p.age / p.life, s = p.size * (1 - k * k) * (p.twinkle && k > 0.5 ? 0.45 + 0.55 * abs(sin(p.age * 31)) : 1); o4.position.set(p.x, p.y, p.z); o4.scale.setScalar(max(0.01, s)); o4.updateMatrix(); sparks.setMatrixAt(n, o4.matrix); sparks.setColorAt(n, tone.set(k < 0.06 ? 0xffffff : p.c).multiplyScalar(dull)); n++; }
    sparks.count = n; if (n) { sparks.instanceMatrix.needsUpdate = true; sparks.instanceColor.needsUpdate = true; }
  }
  // Hens live their own life between the scripts
  function henLife(b, i, dt) {
    if (b.away) { if (time > b.away) { b.away = 0; b.root.visible = true; b.pos.set(-4.6, 0, 0.5); b.go(-2.2, 0.7, 1.1); b.think = time + 4; puff(b.pos, 6); } return; }
    if (u && u.seen && !u.gone) { if (b !== u.cargo) { b.want = 0; b.eat = null; const dx = b.pos.x - u.pos.x, near2 = u.beam > 0.02 && hypot(dx, b.pos.z - u.pos.z) < 0.95 && !(b.chad && caged); if (near2 && !b.busy) b.go(b.pos.x + (dx < 0 ? -0.5 : 0.5), clamp(b.pos.z, -0.6, 1.5), 1.3); else if (!near2) b.goal = null; b.gaze = 1; b.startled = 1; faceTo(b, u.pos.x + 0.01, u.pos.z + 0.4); } return; }
    b.gaze = 0;
    if (panic || (st.stage === 3 && !st.caught && man && hypot(b.pos.x - man.pos.x, b.pos.z - man.pos.z) < 0.95)) {
      const dx = b.pos.x - man.pos.x, dz = b.pos.z - man.pos.z, d = hypot(dx, dz) || 1;
      if (d < 1.25 && b.think < time) { b.think = time + 0.5; b.go(clamp(b.pos.x + (dx / d) * 1.4 + rnd(-0.4, 0.4), -3.4, 2.4), clamp(b.pos.z + (dz / d) * 1.1 + rnd(-0.4, 0.4), -1.3, 1.5), 1.9); feathers(b, 2); b.startled = 1; if (random() < 0.4) b.jump(1.8); }
      return;
    }
    if (line && line.includes(b)) { b.startled = 0; return; } // walks behind Chad
    if (!b.chad) b.startled = 0; // his fright belongs to the scripts
    if (b.seated && !b.held && !caged) {
      if (b.eat && time > b.eat.until) b.eat = null;
      if (b.eat) faceTo(b, b.eat.x, EGG.z + 0.8); else if (time > b.think) { b.think = time + rnd(2.5, 5); if (!b.joy && !b.startled) b.pecks = time + rnd(1.2, 2.4); }
      b.want = !b.startled && !b.joy && (b.eat || b.pecks > time) && sin(time * 5.5) > -0.25 ? 1 : 0;
      if (b.peck > 0.8 && random() < dt * 5) { const x = b.pos.x + sin(b.h) * 0.36, z = b.pos.z + cos(b.h) * 0.36, g = bits.k.grain.list.find((p) => p.landed && hypot(p.x - x, p.z - z) < 0.4); if (g) g.gone = true; bits.add('grain', x, 0.08, z, rnd(-0.4, 0.4), rnd(0.5, 1), rnd(0, 0.4), 1.6, { size: 0.8 }); }
      return;
    }
    if (b.eat) {
      const d = hypot(b.eat.x - b.pos.x, b.eat.z - b.pos.z);
      if (time > b.eat.until) { b.eat = null; b.want = 0; } else if (d > 0.22) { if (!b.busy) b.go(b.eat.x, b.eat.z, b.chad ? 0.9 : 1.15); b.want = 0; } else { b.goal = null; b.want = sin(time * 7 + i * 1.7) > -0.1 ? 1 : 0.15; if (b.want === 1 && random() < dt * 5) { const g = bits.k.grain.list.find((p) => p.landed && hypot(p.x - b.pos.x, p.z - b.pos.z) < 0.55); if (g) g.gone = true; } if (random() < dt * 0.5) b.eat.x += rnd(-0.25, 0.25); }
      return;
    }
    if (b.chad) return;
    if (time > b.think) { b.think = time + rnd(1.4, 4.5); const r = random(); if (r < 0.5) { const c = i > 3 ? hens[0].pos : b.home; b.go(clamp(c.x + rnd(-1.1, 1.1), -3.5, 2.5), clamp(c.z + rnd(-0.6, 0.6), -1.4, 1.5), rnd(0.35, 0.7)); } else b.pecks = time + rnd(0.6, 1.6); }
    b.want = !b.busy && b.pecks > time && sin(time * 8 + i) > 0 ? 1 : 0;
  }
  function separate() { const l = birds().filter((b) => !b.held && !b.away); for (let i = 0; i < l.length; i++) { for (let j = i + 1; j < l.length; j++) push(l[i], l[j], l[i].seated ? 0.62 : 0.42); if (l[0].seated && i > 0) { const e = l[i].pos, dx = e.x - EGG.x; if (e.z > EGG.z && abs(dx) < 0.5) e.x += (dx < 0 ? -1 : 1) * 0.012; } if (tub.visible && l[i].tub !== 'in' && l[i].tub !== 'hop') aside(l[i].pos, TUB, 0.56); if (!caged || !l[i].chad) { const m = man.pos; const dx = l[i].pos.x - m.x, dz = l[i].pos.z - m.z, d = hypot(dx, dz) || 1; const r = l[i].chad ? 0.45 : 0.42; if (d < r && man.act !== 'pet' && man.act !== 'lift') { l[i].pos.x += (dx / d) * (r - d) * 0.3; l[i].pos.z += (dz / d) * (r - d) * 0.3; } const nx = l[i].pos.x - 2.75, nz = l[i].pos.z - 1.2, nd = hypot(nx, nz) || 1; if (nd < 0.62) { l[i].pos.x += (nx / nd) * (0.62 - nd) * 0.4; l[i].pos.z += (nz / nd) * (0.62 - nd) * 0.4; } if (caged) { const cx = l[i].pos.x - 0.45, cz = l[i].pos.z - 0.45, cd = hypot(cx, cz) || 1; if (cd < 1.05) { l[i].pos.x += (cx / cd) * (1.05 - cd) * 0.4; l[i].pos.z += (cz / cd) * (1.05 - cd) * 0.4; } } } } }
  function aside(p, from, r) { const dx = p.x - from.x, dz = p.z - from.z, d = hypot(dx, dz) || 1; if (d < r) { p.x += (dx / d) * (r - d) * 0.35; p.z += (dz / d) * (r - d) * 0.35 + 0.002; } }
  function stay() { // the egg does not move; the keeper walks around it
    chad.pos.copy(EGG); if (chad.held || caged || man.act === 'pet' || man.act === 'lift') return;
    const dx = man.pos.x - EGG.x, dz = man.pos.z - EGG.z, d = hypot(dx, dz) || 1; if (d < 0.52) { man.pos.x += (dx / d) * (0.52 - d) * 0.4; man.pos.z += (dz / d) * (0.52 - d) * 0.4; }
  }
  function push(a, b, r) { const dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, d = hypot(dx, dz) || 1; if (d < r) { const k = ((r - d) / d) * 0.25; if (!a.chad) { a.pos.x += dx * k; a.pos.z += dz * k; } if (!b.chad) { b.pos.x -= dx * k; b.pos.z -= dz * k; } } }

  // ----- Light of this hour, this weather and this mood -----
  const col = new THREE.Color(), GREY = new THREE.Color(), now = { power: 3, fill: 1.5, front: 0.95, dir: V(-4.5, 8, 6), evil: 0, dark: 0, alt: 45 }; let lit = false;
  function light(dt) {
    const s = st.sky || CALM, k = lit ? 1 - Math.exp(-1.6 * dt) : 1, mood = st.caught || st.stage === 3 ? 'evil' : st.stage === 2 ? 'hungry' : '';
    now.alt = mix(now.alt, clamp(s.alt, -14, 20), k);
    let i = 0; while (i < HOURS.length - 2 && now.alt > HOURS[i + 1].alt) i++;
    const a = HOURS[i], b = HOURS[i + 1], f = clamp((now.alt - a.alt) / (b.alt - a.alt)), [tint, much] = TINT[mood] || [GREY, 0], cloud = clamp((air.cloud - 0.35) / 0.65), day = clamp((now.alt + 4) / 5), night = clamp((-now.alt - 2) / 7), moonlight = 0.5 - 0.5 * cos(s.moon * PI * 2);
    const paint = (to, name, grey, t2 = 1) => { col.copy(a[name]).lerp(b[name], f); const l = col.r * 0.3 + col.g * 0.55 + col.b * 0.15; col.lerp(GREY.setRGB(l * 0.62, l * 0.68, l * 0.77), cloud * grey); if (much) col.lerp(tint, much * t2 * (0.45 + 0.55 * max(day, 0.25))); to.lerp(col, k); };
    paint(skyU.top.value, 'top', 0.75, 0.8); paint(skyU.mid.value, 'mid', 0.75); paint(skyU.low.value, 'low', 0.8); paint(skyU.sunC.value, 'sun', 0, 0);
    paint(hemi.color, 'sky', 0.5, 0.5); paint(hemi.groundColor, 'earth', 0.5, 0.4); paint(sun.color, 'sun', 0.7, 0.5); paint(scene.fog.color, 'fog', 0.7, 0.7);
    now.power = mix(now.power, mix(a.power, b.power, f) * (1 - cloud * 0.6 - air.rain * 0.15) * mix(1, 0.72 + 0.5 * moonlight, night), k); now.fill = mix(now.fill, mix(a.fill, b.fill, f) * (1 - air.rain * 0.08), k); now.front = mix(now.front, mix(a.front, b.front, f), k);
    // Seen from Melbourne the sun and the moon travel from right to left (they stand in the north)
    const way = (s.track * 2 - 1) * (s.south ? -1 : 1), high = sin(s.track * PI);
    now.dir.lerp(tA.set(way * 7, 3.6 + high * 5, 6), k); sun.intensity = now.power + flash * 2; hemi.intensity = now.fill + flash * 1.6 + spark * 0.5; front.intensity = now.front; sun.position.copy(now.dir).multiplyScalar(1.7);
    const spot = [clamp(way * 0.15 - 0.02, -0.12, 0.13), -0.012 + high * 0.088]; skyU.sunAt.value.set(spot[0], spot[1], -1); skyU.moonAt.value.set(spot[0], spot[1] + 0.018, -1);
    skyU.day.value = day; skyU.night.value = night; skyU.clear.value = (1 - cloud * 0.94) * (1 - air.fog * 0.95); for (const n of ['low', 'mid', 'top']) if (air.fog > 0.02) skyU[n].value.lerp(scene.fog.color, air.fog * (n === 'top' ? 0.6 : 0.95)); skyU.phase.value = clamp(s.moon, 0.09, 0.91); skyU.south.value = s.south ? -1 : 1; skyU.time.value = time; skyU.flash.value = flash; skyU.moonlight.value = moonlight;
    const dim = max(night, cloud * 0.35), flicker = 0.94 + sin(time * 9) * 0.03 + sin(time * 23) * 0.02;
    lamp.intensity = 11 * dim * flicker; near.intensity = 4.2 * night + cloud * 0.8; near.position.set(man.pos.x + 0.25, 1.55, man.pos.z + 1.5); bulb.material.color.setRGB(mix(0.45, 1, dim), mix(0.4, 0.8, dim), mix(0.35, 0.42, dim)); pane.material.opacity = dim * 0.95;
    now.evil = mix(now.evil, mood === 'evil' ? 1 : 0, k); glow.color.set(0xff6a4a); glow.intensity = now.evil * 4.5 * flicker; at(glow, -3.9, 1.6, -2.2);
    if (u && u.beam > 0.02) { glow.color.set(0x9dffc8); glow.intensity = u.beam * 9 * flicker; glow.position.set(u.pos.x, 1.2, u.pos.z); }
    { const back = 11.4 * ((api.debug?.far ?? FAR) - 1); scene.fog.near = mix(13, 7, air.fog) + back; scene.fog.far = mix(mix(46, 34, air.rain), 17, air.fog) + back; }
    CLOUD.color.set(0xffffff).lerp(col.set(0x76809a), cloud * 0.8).multiplyScalar(mix(0.3, 1, day)); CLOUD.emissive.copy(skyU.mid.value).multiplyScalar(mix(0.5, 0.75, day));
    farm.clouds.forEach((c, n) => { const on = clamp((air.cloud * 11 + (air.cloud > 0.08 ? 1 : 0) - n) * 1.5); c.visible = on > 0.02; c.scale.setScalar(c.userData.s * max(0.01, on) * (1 + cloud * 0.35)); });
  }

  // ----- Frame -----
  let W = 0, H = 0, ratio = min(2, devicePixelRatio || 1);
  const post = pixel ? pixelPass(renderer) : null; let art = 1.45; // css pixels per drawn pixel
  function size() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h;
    if (pixel) { const dpr = devicePixelRatio || 1, n = max(1, Math.round(art * dpr)) / dpr, pw = Math.ceil(w / n), ph = Math.ceil(h / n); renderer.setPixelRatio(1); renderer.setSize(pw, ph, false); post.size(pw, ph); Object.assign(canvas.style, { width: `${pw * n}px`, height: `${ph * n}px`, imageRendering: 'pixelated' }); cam.aspect = pw / ph; } else { renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); cam.aspect = w / h; }
    cam.updateProjectionMatrix();
  }
  const render = () => (pixel ? post.render(scene, cam) : renderer.render(scene, cam));
  const scr = V(), boxOf = (x, y0, z, y1) => { scr.set(x, y0, z).project(cam); const by = (1 - scr.y) * 0.5 * H, bx = (scr.x + 1) * 0.5 * W; scr.set(x, y1, z).project(cam); return { x: bx, y: by, h: by - (1 - scr.y) * 0.5 * H }; };
  function advance(dt) {
    step = dt; time += dt; size();
    if (script && !st.still) {
      let guard = 0;
      if (typeof waitFor === 'number') waitFor -= dt;
      while (guard++ < 4 && (typeof waitFor === 'function' ? waitFor() : waitFor <= 0)) { const r = script.next(); waitFor = r.value ?? 0; if (waitFor === 0) break; }
    }
    [chad, ...hens].forEach((b, i) => { henLife(b, i, dt); if (b.faceH !== undefined && !b.busy) { b.h = turnTo(b.h, b.faceH, 7, dt); } if (b.busy) b.faceH = undefined; });
    if (caged) { chad.pos.set(0.45, 0, 0.45); chad.goal = null; chad.shake = 0.4; if (random() < dt * 0.5) chad.jump(1.5); } else chad.shake = 0;
    if (man.faceH !== undefined && !man.busy) man.h = turnTo(man.h, man.faceH, 7, dt); if (man.busy) man.faceH = undefined;
    separate(); if (tub.visible) aside(man.pos, TUB, 0.66); if (chad.seated) stay(); man.update(dt, time);
    if (man.shiver > 0) { man.shiver -= dt; man.chest.scale.set(1 + sin(time * 45) * 0.02, 1, 1 + sin(time * 45) * 0.045); } else man.chest.scale.setScalar(1);
    birds().forEach((b) => b.update(dt, time));
    if (chad.held) { // in his arms
      chad.lift = min(1, max(0, (chad.lift || 0) + dt * (chad.lower ? -1.8 : 1.8))); const e = ease(chad.lift), fit = min(1, 0.72 / chad.height), p = man.world(0.03, 0.02, 0.4);
      man.root.updateMatrixWorld(true); chad.root.position.lerpVectors(chad.pos, p, e); chad.root.scale.setScalar(chad.scale * mix(1, fit, e)); chad.root.rotation.set(-0.12 * e, man.h + 0.35 * e, man.torso.rotation.z * 1.2 * e);
    } else chad.root.scale.setScalar(damp(chad.root.scale.x, chad.scale, 6, dt));
    cage.position.y = cageY; bits.update(dt); farm.wind.value += dt * (0.7 + air.wind * 2.4); farm.sails.rotation.z = farm.sails.rotation.z - dt * (0.35 + air.wind * 3.2); farm.clouds.forEach((c, i) => { c.position.x += dt * (0.05 + air.wind * 0.35 + i * 0.01); if (c.position.x > 24) c.position.x = -24; });
    const e2 = egg; e2.rotation.z = st.loot ? sin(time * 13) * 0.13 * max(0, sin(time * 2.2)) : 0; e2.position.y = st.loot ? abs(sin(time * 3)) * 0.1 : 0; if (random() < dt * (st.loot ? 5 : 0.7)) bits.add('star', 2.75 + rnd(-0.35, 0.35), rnd(0.35, 0.85), 1.4, 0, rnd(0.1, 0.35), 0, 0.8, { g: 0, size: rnd(0.35, 0.8), flat: true });
    visitor(dt); weather(dt); fireworks(dt); light(dt); if (random() < dt * 0.07 && !panic) sound('cluck', 0.22);
    if (now.alt < -7 && air.rain < 0.05 && air.snow < 0.05 && random() < dt * 3) bits.add('fly', rnd(-5, 5), rnd(0.15, 0.9), rnd(-2.5, 2.4), rnd(-0.15, 0.15), rnd(-0.03, 0.12), rnd(-0.1, 0.1), rnd(2.5, 5), { g: 0, sway: 0.35, flat: true, spin: 1 });
    // Camera: calm, a little closer for tender moments
    zoom = damp(zoom, zoomTo, 1.8, dt); lookX = damp(lookX, clamp((man.pos.x + chad.pos.x) / 2, -1.2, 1.2), 1.2, dt); shakeT = max(0, shakeT - dt);
    const sx = shakeT ? sin(time * 70) * shakeT * 0.12 : 0, wide = clamp((cam.aspect - 1.5) / 1.6);
    const far = api.debug?.far ?? FAR; cam.fov = mix(26, 20.5, zoom); cam.position.set((pixel ? 0 : sin(time * 0.12) * 0.35) + lookX * mix(0.25, 0.7, zoom), mix(2.4 + (far - 1) * 1.6, 2.2, zoom) + sx, mix(11.4 * far, 11.4, zoom) - wide * 0.6); cam.lookAt(lookX * mix(0.35, 0.95, zoom) + sx, mix(1.74 + (far - 1) * 1.9, 1.3, zoom), 0); cam.updateProjectionMatrix();
    sky.position.copy(cam.position);
  }
  let frame = 0, last = 0, raf = 0, slow = 0, count = 0, dead = false;
  function draw() { render(); if (frame++ % 2 === 0) api.layout({ hero: boxOf(chad.root.position.x, chad.root.position.y, chad.root.position.z, chad.root.position.y + chad.height), man: boxOf(man.pos.x, 0, man.pos.z, man.down > 0.5 ? 0.7 : 2.05), ufo: u && u.seen && !u.alert && !u.gone ? boxOf(u.pos.x, u.pos.y - 0.3, u.pos.z, u.pos.y + 0.6) : null, guest: u && u.seen ? boxOf(u.pos.x, u.pos.y, u.pos.z, u.pos.y + 0.3).x : null, chest: boxOf(2.75, 0, 1.2, 0.85) }); }
  function loop(ts) {
    if (dead) return; raf = requestAnimationFrame(loop);
    if (api.paused()) { last = 0; return; }
    const dt = last ? (ts - last) / 1000 : 0.016; if (st.still) return; if (last && dt < (pixel ? 0.044 : 0.0145)) return; last = ts;
    for (let k = min(0.1, dt); k > 0.001; k -= 0.05) advance(min(0.05, k)); draw();
    // Weak phones get fewer pixels instead of a slow picture
    if (dt < 0.2 && !pixel) { slow = slow * 0.96 + dt * 0.04; if (++count > 90 && slow > 0.026 && ratio > 1) { ratio = max(1, ratio - 0.35); W = 0; count = 0; } else if (count > 200 && slow > 0.036 && sun.shadow.mapSize.x > 1024) { sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; count = 0; } }
  }
  const lost = new Promise((r) => canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); r(); }));
  const scenePlay = {
    canvas, lost,
    set(n) {
      const wasStage = st.stage, wasCaught = st.caught; const form = n.form, hat = n.sky?.hat || ''; Object.assign(st, { chase: n.chase, loot: n.loot, still: n.still, sky: n.sky ? { ...CALM, ...n.sky } : null });
      if (form !== st.form || hat !== st.hat) { st.form = form; st.hat = hat; setChad(form); if (caged) toCamera(chad, 0.2); }
      const stage = n.caught ? 3 : n.stage; st.caught = n.caught;
      if (stage !== wasStage || n.caught !== wasCaught) { st.stage = stage; const fresh = !man; if (!man || man.stage !== stage) setMan(stage); if (fresh) man.pos.set(-1.6, 0, 0.4);
        if (n.caught && (fresh || n.still)) { caged = true; cage.visible = true; cage.position.set(0.45, 0, 0.45); cageY = 0; chad.h = 0.2; } else if (n.still) { caged = false; cage.visible = false; }
        restart(); }
      if (st.still) { man.h = 0.45; man.hold(...(st.caught ? ['key'] : [['bowl'], ['spoon'], ['pan', 'knife']][stage - 1])); man.do(['bowl', 'rub', 'idle'][stage - 1], ['laugh', 'hungry', 'evilgrin'][stage - 1]); if (raf) { for (let k = 0; k < 30; k++) advance(0.05); draw(); } }
    },
    ufoTap,
    heroTap() { if (!chad.held) { chad.jump(2.5); puff(chad.pos, 5, 'star'); } chad.joy = 1; hearts(chad.pos, chad.height + 0.15); setTimeout(() => { if (!chad.held) chad.joy = 0; }, 900); },
    start() { size(); for (let k = 0; k < (st.still ? 30 : 1); k++) advance(0.03); draw(); raf = requestAnimationFrame(loop); host.appendChild(canvas); },
    destroy() { dead = true; cancelAnimationFrame(raf); canvas.remove(); post?.dispose(); scene.traverse((o) => { o.geometry?.dispose(); }); renderer.dispose(); renderer.forceContextLoss(); },
    /** Still pictures for the theme folder: what = 1..3 (his portrait) or 'farm'. */
    picture(what, w, h, type) {
      const seen = scene.children.map((c) => [c, c.visible]), c2 = new THREE.PerspectiveCamera(21.5, w / h, 0.5, 90), man3 = what !== 'farm';
      this.set({ form: 4, stage: man3 ? what : 1, caught: false, chase: 0, loot: false, still: true });
      if (man3) { man.pos.set(0, 0, 0); man.h = [0.35, 0.3, 0.45][what - 1]; if (what === 3) man.do('chase', 'rage'); lit = false; for (let k = 0; k < 60; k++) { man.look = null; man.pos.set(0, 0, 0); man.goal = null; time = 3; man.blink = 2; step = 0.03; man.update(0.03, time); } }
      lit = false; st.stage = 1; weather(1); light(1);
      scene.children.forEach((c) => { if (!c.isLight) c.visible = man3 ? c === man.root : c === sky || c === farm.root; });
      if (man3) { c2.position.set(0, 1.35, 7); c2.lookAt(0, 1.14, 0); } else { c2.fov = 26; c2.position.set(0, 2.4 + (FAR - 1) * 1.6, 11.4 * FAR); c2.lookAt(0, 1.74 + (FAR - 1) * 1.9, 0); }
      c2.updateProjectionMatrix(); renderer.setPixelRatio(1); renderer.setSize(w, h, false); if (man3) { scene.fog.near = 80; scene.fog.far = 90; }
      if (pixel) { post.size(w, h); post.u.cut.value = man3 ? 1 : 0; post.render(scene, c2); } else { renderer.setClearColor(0, 0); renderer.render(scene, c2); }
      const url = canvas.toDataURL(type, 0.9); seen.forEach(([c, v]) => { c.visible = v; }); W = 0; if (pixel) post.u.cut.value = 0; return url;
    },
    advance, draw, get state() { return { man, chad, hens, st, u, thrown, glowing, info: renderer.info.render }; }
  };
  return scenePlay;
}
