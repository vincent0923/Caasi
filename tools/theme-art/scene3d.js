// The live farm of both Chad themes: a small cast that acts on its own.
// Bundled by scene3d.mjs. caasi-keeper.js mounts it (see "Live scene" in themes/README.md).
// FLAT is set while bundling: false draws everything in real-time 3D (chad_poly), true hands the picture to pixel/paint.js (chad).
// What happens on the farm is the same in both, so the invisible skeleton of the 3D figures also moves the sprites.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { C, at, ball, box, cage as cageFront, comb, cone, facet, forms, hash, leg, nest, rod, rodTaper, setHat, setPose, smooth, star, tub as tubModel, turned } from './chad-poly-models.js';
import { dressed } from './outfits.js';
import { painter } from './pixel/paint.js';
import atlasImage from './pixel/atlas.png';
import atlasMap from './pixel/atlas.json';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const { sin, cos, PI, abs, max, min, random, hypot, atan2, sqrt } = Math;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => { const k = clamp(t); return k * k * (3 - 2 * k); };
const damp = (a, b, rate, dt) => mix(b, a, Math.exp(-rate * dt));
const turnTo = (a, b, rate, dt) => a + atan2(sin(b - a), cos(b - a)) * (1 - Math.exp(-rate * dt));
const pick = (l) => l[Math.floor(random() * l.length)];
const rnd = (a, b) => a + random() * (b - a);
const floor3 = Math.floor;
const hold = (k, edge = 0.25) => ease(k / edge) * (1 - ease((k - 1 + edge) / edge)); // up, stay, down again
/** Something elastic: a kick sets it swinging, then it settles. Never write sin(time * speed) with a speed that changes: that jumps. */
class Spring { constructor(k = 200, c = 9) { Object.assign(this, { k, c, x: 0, v: 0 }); } kick(v) { this.v += v; } step(dt, to = 0) { this.v += ((to - this.x) * this.k - this.v * this.c) * dt; this.x += this.v * dt; return this.x; } }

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
// Things that stand outside can carry snow on whatever points up; each piece has its own amount
const cover = { value: 0 };
function outdoor(side) {
  const m = toon(side), inner = m.onBeforeCompile;
  m.onBeforeCompile = (s) => {
    inner(s); s.uniforms.cover = cover;
    s.vertexShader = `varying float upK; varying vec3 onGround;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nupK = normalize(mat3(modelMatrix) * objectNormal).y; onGround = (modelMatrix * vec4(position, 1.0)).xyz;');
    s.fragmentShader = `uniform float cover; varying float upK; varying vec3 onGround;\n${s.fragmentShader}`.replace('#include <color_fragment>', '#include <color_fragment>\nfloat yd = pow(onGround.x / 4.6, 2.0) + pow((onGround.z - 0.35) / 1.95, 2.0);\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.95, 1.0), cover * smoothstep(0.3, 0.6, upK) * (onGround.y < 0.05 ? smoothstep(0.7, 1.7, yd) : 1.0));');
  };
  return m;
}
const OUT = { front: outdoor(THREE.FrontSide), double: outdoor(THREE.DoubleSide) };
let snowOn = 0; // how much snow lies on the farm
const wears = (o, piece) => o.traverse((m) => { if (m.isMesh) m.onBeforeRender = () => { cover.value = snowOn * (piece ? piece.snow : 1); m.material.uniformsNeedUpdate = true; }; });
const soft = (m) => Object.assign(m, { transparent: true, depthWrite: false });
const FAR = 1.5; // how far the camera stands back: everything on the farm gets this much smaller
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
function bake(root, { ink = 0, cast = true, mat = MAT } = {}) {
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
  if (!FLAT) for (const k of ['front', 'double']) if (meshes[k].length) {
    const m = new THREE.Mesh(baked(meshes[k], inverse), mat[k]);
    m.castShadow = cast; m.receiveShadow = true;
    made.push(m);
    if (ink && k === 'front') made.push(inkShell(m.geometry, ink));
  }
  parts.forEach((p) => root.attach(p));
  gone.forEach((m) => m.removeFromParent());
  if (made.length) root.add(...made);
  parts.forEach((p) => { p.userData.base = p.rotation.clone(); bake(p, { ink: ink / (p.scale.x || 1), cast, mat }); });
  return root;
}
const group = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const part = (name, x, y, z, ...c) => { const g = at(group(...c), x, y, z); g.userData.part = name; return g; };

// ---------- Farm ----------
const hillAt = (x, z) => (z > -3.2 ? 0 : (-z - 3.2) * 0.035 + max(0, sin(x * 0.24 + 1.4) + 0.55) * min(1, (-z - 3.2) / 9) * 0.95);
const CAMP = { x: -2.35, y: 0, z: 0.95 }, SEAT = { x: -2.72, z: 0.16 }; // campfire, and the log beside it
const yard = (x, z) => (x / 4.6) ** 2 + ((z - 0.35) / 1.95) ** 2;
function buildFarm() {
  const env = group(), pieces = [], apples = [];
  /** A thing that can be touched: it stands on its own and swings on a spring. */
  const loose = (kind, g, h, r, k = 90, c = 3.2) => { const o = { kind, g, h, r, busy: 0, snow: 1, turn: g.rotation.z, size: g.scale.x, swing: new Spring(k, c), puff: new Spring(180, 8) }; pieces.push(o); return o; };
  let land; if (!FLAT) {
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
  land = new THREE.Mesh(geo, outdoor(THREE.FrontSide)); land.receiveShadow = true;
  }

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
  barn.add(at(box(1.34, 1.5, 0.08, cream), 0, 0.75, 1.32), at(box(1.1, 1.28, 0.06, 0x3a2028, { jitter: 0 }), 0, 0.67, 1.345), at(box(0.62, 0.62, 0.08, cream), 0, 2.45, 1.32), at(box(0.42, 0.42, 0.08, 0xffd97a), 0, 2.45, 1.36));
  const cap = part('cap', 0, 0, 0, ...[-1, 1].map((d) => at(box(1.72, 0.2, 3.16, 0xffffff), d * 0.7, 3.2, 0, 0, 0, d * -0.47)), at(ball(0.32, 0.16, 1.58, 0xffffff, { detail: 1 }), 0, 3.52, 0)); cap.visible = false; barn.add(cap);
  const door = part('door', -0.56, 0.68, 1.39, at(box(1.12, 1.3, 0.05, 0xa8342d), 0.56, 0, 0)); for (const s of [-1, 1]) door.add(at(box(0.11, 1.6, 0.04, cream), 0.56, 0, 0.035, 0, 0, s * 0.7)); barn.add(door);
  barn.add(at(box(0.04, 0.42, 0.03, cream), 0, 2.45, 1.41), at(box(0.42, 0.04, 0.03, cream), 0, 2.45, 1.41));
  at(barn, ...(FLAT ? [-3.62, 0, -2.95] : [-4.7, 0, -4.3, 0, 0.5])); const house = loose('barn', barn, 1.6, 1.75, 160, 7);
  // Windmill (the sails turn)
  const mill = group();
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) mill.add(rod([x, 0, z], [x * 0.25, 3.5, z * 0.25], 0.045, 0xb9b2a6, 4));
  for (const y of [0.9, 1.8, 2.7]) { const w = 0.5 * (1 - y / 4.7); for (const s of [-1, 1]) mill.add(rod([-w, y, s * w], [w, y, s * w], 0.03, 0xb9b2a6, 4), rod([s * w, y, -w], [s * w, y, w], 0.03, 0xb9b2a6, 4)); }
  at(mill, 4.1, hillAt(4.1, -7) - 0.1, -7); env.add(mill);
  const sails = at(group(), 4.1, hillAt(4.1, -7) + 3.5, -6.7);
  for (let i = 0; i < 10; i++) { const b = at(box(0.2, 0.78, 0.03, i % 2 ? 0xf6efe2 : 0xe05a48), 0, 0.62, 0, 0, 0.35), h = group(b); h.rotation.z = (i / 10) * PI * 2; sails.add(h); }
  sails.add(at(ball(0.13, 0.13, 0.1, 0x7a6a60, { detail: 1 }), 0, 0, 0.03)); bake(sails, { mat: OUT });

  const tree = (x, z, s, leaf, fruit = true) => {
    const t = group();
    t.add(rodTaper([0, 0, 0], [0.03, 1.3, 0], 0.21, 0.13, 0x8a5a3c), rodTaper([0, 0.9, 0], [0.5, 1.6, 0.1], 0.1, 0.06, 0x8a5a3c));
    [[0, 1.9, 0, 0.95], [0.62, 2.0, 0.1, 0.62], [-0.6, 1.95, 0.12, 0.6], [0.12, 2.6, 0, 0.72], [-0.2, 2.1, 0.55, 0.55]].forEach(([a, b, d2, r], i) => t.add(at(ball(r, r * 0.88, r, new THREE.Color(leaf).offsetHSL(0, 0, (i - 2) * 0.018).getHex(), { detail: 1, jitter: 0.16, tint: 0.16 }), a, b, d2)));
    t.scale.setScalar(s); at(t, x, hillAt(x, z), z, 0, hash(x, z, 1) * 0.6 - 0.3); const tr = loose('tree', t, 1.75 * s, 1.25 * s, 60, 2.6);
    if (fruit) for (let i = 0; i < 8; i++) { const a = -1.4 + hash(i, x, 1) * 2.8, y = 1.6 + hash(i, x, 2) * 1.2; apples.push({ tr, on: FLAT ? V(sin(a) * 0.72, y * 0.85 + 0.2, 0.25) : V(sin(a) * 0.98, y, 0.25 + cos(a) * 0.75), pos: V(), v: V(), state: 'on', t: 0, size: s }); }
  };
  tree(4.7, -2.9, 1.05, 0x55ad4f); tree(6.9, -4.6, 1.15, 0x67b956); tree(-8.4, -4.2, 1.2, 0x5cb053); tree(2.5, -8.8, 0.8, 0x79c062, false); tree(9.8, -3.2, 1.1, 0x55ad4f); tree(-11.4, -3.4, 1.15, 0x67b956);
  const pine = (x, z, s) => { const t = group(rodTaper([0, 0, 0], [0, 0.8, 0], 0.15, 0.12, 0x8a5a3c)); [[0.95, 1], [0.78, 1.55], [0.58, 2.05], [0.36, 2.5]].forEach(([r, y], i) => t.add(at(cone(r, 0.95, 8, new THREE.Color(0x2f8a5c).offsetHSL(0, 0, i * 0.025).getHex(), { jitter: 0.09, tint: 0.12 }), 0, y, 0, 0, i))); t.scale.setScalar(s); at(t, x, hillAt(x, z), z); if (z > -11.2 && abs(x) < 8) loose('pine', t, 1.6 * s, 0.95 * s, 70, 3); else env.add(t); };
  [[-3.4, -9.5, 0.8], [-2.5, -11, 1], [3.6, -10.4, 0.75], [7.6, -10, 1.1], [9, -11.5, 1.3], [-7.6, -10, 1], [-9.4, -11, 1.25], [12.5, -9, 1.2], [-13.5, -8.5, 1.2], [5, -13, 0.9], [-4.6, -13, 1.1], [5.6, -12.4, 0.9]].forEach((a) => pine(...a));
  if (!FLAT) { // Wooden fence like on the concept picture
  const post = (x, z) => env.add(at(box(0.17, 0.95, 0.17, 0x8f6142, { jitter: 0.04 }), x, 0.45, z, 0, hash(x, z, 1) * 0.4, (hash(x, z, 2) - 0.5) * 0.08));
  const rails = (x1, z1, x2, z2) => { for (const y of [0.36, 0.7]) env.add(rod([x1, y + (hash(x1, y, 1) - 0.5) * 0.06, z1 + 0.1], [x2, y + (hash(x2, y, 2) - 0.5) * 0.06, z2 + 0.1], 0.055, y > 0.5 ? 0xa87551 : 0x9b6a48, 5)); };
  const line = [[-2.1, -2.55], [-0.85, -2.7], [0.4, -2.75], [1.65, -2.7], [2.9, -2.55], [3.95, -2.15], [6.2, -2.0], [7.5, -2.1], [8.8, -2.2], [10.1, -2.2]];
  line.forEach(([x, z], i) => { post(x, z); if (i && i !== 6) rails(...line[i - 1], x, z); });
  [[-6.8, -2.3], [-8, -2.2], [-9.3, -2.2], [-10.6, -2.1]].forEach(([x, z], i, l) => { post(x, z); if (i) rails(...l[i - 1], x, z); });
  }
  // Fireplace with a log to sit on, trough, milk can, pumpkins
  const hearth = group(); for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; hearth.add(at(ball(0.075 + hash(i, 5, 1) * 0.025, 0.06, 0.07, i % 2 ? 0x9a939c : 0x7f7a86, { detail: 1 }), sin(a) * 0.29, 0.04, cos(a) * 0.29, 0, a)); }
  for (let i = 0; i < 5; i++) { const a = i * 1.257 + 0.3; hearth.add(rod([sin(a) * 0.24, 0.05, cos(a) * 0.24], [sin(a) * -0.03, 0.27, cos(a) * -0.03], 0.034, i % 2 ? 0x6b4630 : 0x7d5236)); }
  at(hearth, CAMP.x, 0, CAMP.z); loose('fire', hearth, 0.25, 0.42, 200, 9);
  env.add(rod([SEAT.x - 0.5, 0.15, SEAT.z - 0.12], [SEAT.x + 0.42, 0.15, SEAT.z - 0.04], 0.14, 0x8a5f3d), ...[[-0.505, -0.12], [0.425, -0.04]].map(([x, z]) => at(ball(0.012, 0.118, 0.118, 0xe0bb84, { detail: 1 }), SEAT.x + x, 0.15, SEAT.z + z)));
  const trough = group(at(box(1.15, 0.08, 0.42, 0x9b6a48), 0, 0.12, 0), at(box(1.15, 0.26, 0.06, 0xa87551), 0, 0.24, 0.22, 0.15), at(box(1.15, 0.26, 0.06, 0x8f6142), 0, 0.24, -0.22, -0.15), at(box(0.06, 0.3, 0.5, 0x8f6142), -0.58, 0.22, 0), at(box(0.06, 0.3, 0.5, 0x8f6142), 0.58, 0.22, 0), at(box(1.08, 0.02, 0.4, 0x7fd0f2), 0, 0.29, 0));
  at(trough, 1.45, 0, -1.35, 0, -0.08); loose('trough', trough, 0.25, 0.5, 260, 10);
  loose('can', at(group(turned([[0, 0], [0.2, 0], [0.22, 0.38], [0.13, 0.5], [0.15, 0.6], [0, 0.6]], 0xb9c6cf, 10)), -2.9, 0, -1.35), 0.3, 0.3, 120, 3.5);
  const pumpkin = (x, z, s) => { const g = group(); for (let i = 0; i < 7; i++) { const a = (i / 7) * PI * 2; g.add(at(ball(0.15, 0.19, 0.15, i % 2 ? 0xf58b2c : 0xe87a1f, { detail: 1 }), sin(a) * 0.12, 0.18, cos(a) * 0.12)); } g.add(rod([0, 0.32, 0], [0.04, 0.46, 0], 0.03, 0x5c8a3c, 5)); g.scale.setScalar(s); loose('pumpkin', at(g, x, 0, z), 0.2 * s, 0.32 * s, 110, 3); };
  pumpkin(-3.45, -1.15, 1); pumpkin(-3.85, -0.8, 0.75); pumpkin(4.95, 0.2, 0.9);
  if (!FLAT) for (let i = 0; i < 26; i++) { const x = (hash(i, 9, 1) - 0.5) * 24, z = -2 + hash(i, 9, 2) * 5; if (yard(x, z) < 1.35) continue; env.add(at(ball(0.09 + hash(i, 1, 9) * 0.1, 0.07, 0.1, 0xb9b3a8, { detail: 0 }), x, 0.03, z)); }
  if (!FLAT) for (let i = 0; i < 44; i++) { // flowers
    const x = (hash(i, 4, 1) - 0.5) * 24, z = -2.3 + hash(i, 4, 2) * 5.4; if (yard(x, z) < 1.25) continue;
    const c2 = [0xffffff, 0xffd84d, 0xff8fa0, 0xb99cf0][i % 4], y = 0.2 + hash(i, 4, 3) * 0.1;
    env.add(rod([x, 0, z], [x, y, z], 0.012, 0x4c9a3e, 3)); for (let k = 0; k < 5; k++) env.add(at(ball(0.05, 0.028, 0.05, c2, { detail: 0, jitter: 0 }), x + sin(k * 1.257) * 0.065, y, z + cos(k * 1.257) * 0.065)); env.add(at(ball(0.04, 0.035, 0.04, 0xf5a623, { detail: 0, jitter: 0 }), x, y + 0.02, z));
  }
  bake(env, { mat: OUT }); if (land) env.add(land); wears(env);
  const counted = {}; pieces.forEach((o) => { bake(o.g, { mat: OUT }); wears(o.g, o); o.home = o.g.position.clone(); o.id = `${o.kind}${(counted[o.kind] = (counted[o.kind] ?? -1) + 1)}`; }); wears(sails);
  const red = new THREE.InstancedMesh(FLAT ? undefined : baked([ball(0.095, 0.1, 0.095, 0xf2473b, { detail: 1 })], new THREE.Matrix4()), MAT.front, apples.length); red.castShadow = true; red.frustumCulled = false; apples.forEach((a, i) => { a.tr.g.updateWorldMatrix(true, false); const p = a.tr.g.localToWorld(a.pos.copy(a.on)); red.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)); });

  // Grass that moves in the wind
  const wind = { value: 0 }, poke = { value: new THREE.Vector4(0, 0, 0, 0) }; // poke: a place in the grass, and how hard it is ruffled
  const grassMat = new THREE.MeshStandardMaterial({ roughness: 0.9 }); let grass = group();
  if (!FLAT) {
  const blade = mergeGeometries([-1, 0, 1].map((k) => new THREE.ConeGeometry(0.035, 0.3 + (k ? 0 : 0.08), 3).translate(0, 0.15, 0).rotateZ(-k * 0.38).translate(k * 0.05, 0, 0)));
  grassMat.onBeforeCompile = (s) => { s.uniforms.wind = wind; s.uniforms.poke = poke; s.vertexShader = `uniform float wind; uniform vec4 poke;\n${s.vertexShader}`.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat ph = instanceMatrix[3][0] * 0.9 + instanceMatrix[3][2];\ntransformed.x += (sin(wind * 1.7 + ph) * 0.09 + sin(wind * 3.9 + ph * 2.0) * 0.025) * position.y * 3.0;\nvec2 away = vec2(instanceMatrix[3][0], instanceMatrix[3][2]) - poke.xy; transformed.x += poke.z * exp(-dot(away, away) * 1.6) * sin(poke.w * 11.0 + ph) * position.y * 1.5;'); };
  const c = new THREE.Color(), d = new THREE.Color(), spots = []; for (let i = 0; i < 520; i++) { const x = (hash(i, 7, 1) - 0.5) * 26, z = -6.5 + hash(i, 7, 2) * 9.8; if (yard(x, z) > 1.2) spots.push([x, z, i]); }
  grass = new THREE.InstancedMesh(blade, grassMat, spots.length); const m = new THREE.Matrix4(), q = new THREE.Quaternion();
  spots.forEach(([x, z, i], k) => { const s = 0.7 + hash(i, 7, 3) * 0.8; m.compose(V(x, hillAt(x, z), z), q.setFromAxisAngle(V(0, 1, 0), hash(i, 7, 4) * 6), V(s, s, s)); grass.setMatrixAt(k, m); grass.setColorAt(k, c.set(0x5fae3f).lerp(d.set(0xa6dc5c), hash(i, 7, 5))); });
  grass.receiveShadow = true;
  }
  const clouds = [[2.9, 6.3, -20, 0.8], [8, 5.6, -20, 0.95], [-9, 6, -21, 0.9], [16, 6.6, -23, 1], [-17, 6.4, -22, 1], [4, 7, -25, 1.3], [-5, 6.9, -25, 1.25], [12, 5.2, -26, 1.1], [-13, 5.1, -26, 1.15], [0, 5, -27, 1.1]].map(([x, y, z, s]) => {
    const g = group();
    if (!FLAT) [[-1.4, 0, 0.8], [-0.4, 0.42, 1.15], [0.75, 0.3, 0.95], [1.6, -0.05, 0.7], [0.2, -0.2, 1]].forEach(([a, b, r]) => g.add(at(ball(r, r * 0.72, r * 0.7, 0xffffff, { detail: 2, jitter: 0.08, tint: 0.02 }), a, b, 0)));
    bake(g, { cast: false }); g.scale.setScalar(s); g.userData.s = s; g.children.forEach((k) => { k.receiveShadow = false; k.material = CLOUD; }); return at(g, x, y, z);
  });
  return { root: group(env, grass, sails, red, ...pieces.map((o) => o.g), ...clouds), wind, sails, clouds, pieces, apples, red, poke, grassMat, house, door, cap };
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
function roosterModel() {
  const g = henModel(0xc4532c, 0x7d2f22, 0.52), neck = g.children.find((c) => c.userData.part === 'neck'), old = g.children.find((c) => c.userData.part === 'tail');
  neck.add(at(comb(0.85), 0, 0.6, 0.17), at(ball(0.19, 0.2, 0.17, 0xf2a93a), 0, 0.12, 0.06), at(ball(0.05, 0.12, 0.04, C.red, { detail: 1 }), 0, 0.26, 0.3)); old.clear();
  [[-0.5, 0x1f6b57], [-0.22, 0x2b8a6c], [0, 0x174f45], [0.22, 0x2b8a6c], [0.5, 0x1f6b57]].forEach(([a, c], i) => { const h = 0.62 - abs(a) * 0.35; old.add(rodTaper([a * 0.2, 0, 0], [a * 0.5, h, -0.16], 0.085, 0.07, c), rodTaper([a * 0.5, h, -0.16], [a * 0.75, h + 0.02 - (i % 2) * 0.05, -0.5], 0.07, 0.015, c)); });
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
const FORMS = Object.keys(forms), OUTFITS = ['robot', 'titan', 'diamond', 'hunter', 'kaiju', 'street', 'rock', 'star'];
// He gets a little taller with every form
const SIZE = { egg: 0.4, chick: 0.385, noodle: 0.335, cool: 0.38, puff: 0.42, tall: 0.375, runner: 0.415, flyer: 0.425, big: 0.45, king: 0.45 };
function chadModel(i, hat, outfit) {
  setPose({ act: 'idle', t: 0 }); setHat(hat);
  const name = FORMS[i] || FORMS[0], g = outfit && !FLAT ? dressed(name, outfit) : forms[name]();
  setPose(null); setHat('');
  if (name === 'runner') { g.children[0].rotation.y = 0; g.children[0].position.x = 0; }
  g.scale.setScalar(SIZE[name]);
  return g;
}
class Bird {
  constructor(model, { ink = 0.02, hop = false, size = 1, flat = null } = {}) {
    this.flat = flat; // which sprite the pixel theme uses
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
    this.height = flat ? flat.height : new THREE.Box3().setFromObject(this.root).max.y;
    Object.assign(this, { hop: hop || !this.p.leg.length, pos: V(), h: 0, v: 0, phase: random(), peck: 0, flap: 0, joy: 0, blink: rnd(1, 4), goal: null, held: false, y: 0, vy: 0, want: 0, shake: 0, think: rnd(0, 3), startled: 0, gaze: 0, wob: 0, duck: 0, sail: 0, glide: 0, tub: false, perch: 0, doze: 0, asleep: false, sl: 0, crouch: 0, leap: 0, act: null, actAt: rnd(1, 4) });
    this.sq = new Spring(210, 9.5); this.roll = new Spring(70, 3.6); // body stretch and a push from the side
    this.t = { beat: rnd(0, 6), rock: rnd(0, 6), tail: 0, flap: 0, sleep: rnd(0, 6) }; this.s = { joy: 0, wob: 0, scare: 0, run: 0 }; // running phases and softened moods
  }
  go(x, z, speed) { if (!this.seated && !this.tub && !this.asleep) this.goal = { x, z, speed }; }
  get busy() { return Boolean(this.goal); }
  /** He bends his knees first, then he takes off. */
  jump(v = 2.2, now = false) { if (this.asleep) return; if (this.seated) { this.wob = 1; this.sq.kick(-1.6); } else if (this.y <= 0 && !this.crouch) { this.leap = v; this.crouch = now ? 0.001 : 0.13; } }
  /** A push that does not wake him. */
  nudge(k = 1) { this.roll.kick((random() < 0.5 ? -1 : 1) * 1.5 * k); this.sq.kick(-0.6 * k); }
  // Small things to do while nothing happens, never the same twice in a row
  idle(dt) {
    const free = !this.goal && !this.held && !this.asleep && !this.doze && !this.startled && !this.want && !this.sail && this.y <= 0 && !this.gaze && this.joy < 0.5;
    if (!free) { this.act = null; this.actAt = rnd(1.2, 3); return { yaw: 0, roll: 0, up: 0, wing: 0, hop: 0, nod: 0 }; }
    if (!this.act && (this.actAt -= dt) < 0) { const list = ['look', 'look', 'tilt', 'bop', 'fluff', 'stretch'].filter((n) => n !== this.lastAct); this.act = { n: this.lastAct = pick(list), t: 0, side: random() < 0.5 ? -1 : 1 }; }
    const o = { yaw: 0, roll: 0, up: 0, wing: 0, hop: 0, nod: 0 }, a = this.act; if (!a) return o;
    const long = { look: 2.6, tilt: 1.9, bop: 1.15, fluff: 1.3, stretch: 1.8 }[a.n], k = (a.t += dt) / long; if (k >= 1) { this.act = null; this.actAt = this.chad ? rnd(1, 3.2) : rnd(3, 8); return o; }
    if (a.n === 'look') o.yaw = a.side * 0.6 * (k < 0.5 ? hold(k * 2, 0.3) : -hold(k * 2 - 1, 0.3)); // one side, then the other
    else if (a.n === 'tilt') { o.roll = a.side * 0.2 * hold(k, 0.22); o.up = 0.03 * hold(k, 0.22); }
    else if (a.n === 'bop') { const b = abs(sin(k * PI * 2)); o.hop = b * 0.16; o.up = (b - 0.45) * 0.1 * hold(k, 0.15); o.wing = b * 0.5; }
    else if (a.n === 'fluff') { const b = sin(k * PI); o.roll = sin(k * PI * 6) * 0.085 * b; o.wing = b * 0.35; o.up = -0.04 * b; }
    else { const b = hold(k, 0.3); o.up = 0.085 * b; o.wing = b * 0.9; o.nod = -0.16 * b; }
    return o;
  }
  update(dt, time) {
    if (this.goal && !this.held) {
      const dx = this.goal.x - this.pos.x, dz = this.goal.z - this.pos.z, d = hypot(dx, dz);
      if (d < 0.07) { this.goal = null; } else { this.h = turnTo(this.h, atan2(dx, dz), 7, dt); this.v = damp(this.v, min(this.goal.speed, d * 5 + 0.15), 6, dt); }
    }
    if (!this.goal) this.v = damp(this.v, 0, 9, dt);
    if (!this.held) { this.pos.x += sin(this.h) * this.v * dt; this.pos.z += cos(this.h) * this.v * dt; }
    if (this.asleep && !this.seated && !this.held) this.h = turnTo(this.h, this.bedH, 1.6, dt);
    const m = this.s, t = this.t, I = this.small ??= { yaw: 0, roll: 0, up: 0, wing: 0, hop: 0, nod: 0 }, next = this.idle(dt);
    for (const k in I) I[k] = damp(I[k], next[k], k === 'roll' ? 9 : 18, dt); // a small move that is cut short ends softly, not in one frame
    m.joy = damp(m.joy, this.joy, 5, dt); m.scare = damp(m.scare, this.startled ? 1 : 0, 8, dt); this.sl = damp(this.sl, this.asleep ? 1 : 0, 2.2, dt);
    this.glide = damp(this.glide, this.sail ? 1 : 0, 6, dt);
    if (this.crouch && (this.crouch -= dt) <= 0) { this.crouch = 0; this.vy = this.leap; this.sq.kick(2.1); }
    if (this.sail && !this.held) { this.y = damp(this.y, this.sail + sin(time * 2.6) * 0.07, 1.9, dt); this.vy = 0; } // carried by his wings
    else if (this.y > 0 || this.vy > 0) { this.vy -= 9 * dt; this.y += this.vy * dt; if (this.y <= 0) { this.sq.kick(max(-3, this.vy * 1.05)); this.y = 0; this.vy = 0; } }
    const run = m.run = clamp(this.v / 0.6) * (1 - this.glide), fast = clamp((this.v - 1) / 1.5), fly = max(this.y > 0.02 ? 0.9 : 0, this.flap, fast * 0.8);
    this.phase += (this.v * dt) / (this.hop ? 0.55 : 0.62 * max(0.6, this.scale / 0.4));
    t.beat += dt * (2.6 + m.joy * 4.4); t.tail += dt * (2.6 + run * 7 + m.joy * 5); t.flap += dt * (fly > 0.3 ? 23 : 10); t.sleep += dt * 1.35;
    const w = this.phase * PI * 2, sl = this.sl;
    this.p.leg.forEach((l) => { const a = w + (l.userData.side > 0 ? PI : 0); l.visible = sl < 0.7; l.rotation.x = l.userData.base.x + (this.held ? 0.5 + sin(time * 2.4 + l.userData.side) * 0.12 : -sin(a) * (0.65 + fast * 0.35) * run); l.position.y = (l.userData.y ??= l.position.y) + max(0, cos(a)) * 0.1 * run; });
    this.peck = damp(this.peck, this.want, this.chad ? 9 : 12, dt);
    this.flapS = damp(this.flapS || 0, max(fly, m.joy * 0.5, I.wing), 12, dt);
    this.p.wing.forEach((o) => { const s = o.userData.side; o.rotation.z = o.userData.base.z + s * mix(this.flapS * (0.75 + (I.wing && !fly ? 0.12 : 0.6) * sin(t.flap)) + 0.05 * sin(t.beat * 0.9), 1.45 + 0.28 * sin(time * 6), this.glide); });
    this.p.tail.forEach((o) => { o.rotation.z = o.userData.base.z + sin(t.tail) * (0.06 + m.joy * 0.2) * (1 - sl); });
    // The head follows the body a little later
    this.p.neck.forEach((o) => { o.rotation.x = o.userData.base.x + this.peck * 1.45 + fast * 0.35 + sin(w * 2) * 0.12 * run + sin(t.beat - 0.9) * 0.03 + I.nod - this.sq.x * 0.5 + sl * (this.chad ? 0.35 : 0.5); o.rotation.y = I.yaw + sl * (this.chad ? 0 : 1.1); o.rotation.z = I.roll * 0.7 + sl * 0.12; });
    this.blink -= dt; if (this.blink < 0) this.blink = random() < 0.2 ? 0.32 : rnd(1.8, 5); // sometimes twice
    const lid = this.asleep || this.doze ? 0.08 : this.joy > 0.6 ? 0.25 : this.blink < 0.13 ? 0.1 : this.startled ? 1.2 : 1;
    this.p.eye.forEach((o) => { o.scale.y = damp(o.scale.y, lid, 24, dt); });
    const calm = 1 - run, hopY = (this.hop ? abs(sin(w / 2)) * 0.32 * run : abs(sin(w)) * 0.05 * run) + (abs(sin(t.beat)) * 0.13 * m.joy + I.hop) * calm * (1 - sl), headless = this.p.neck.length ? 0.35 : 1;
    const nod = this.p.neck.length ? 0.45 : this.hop ? 0.4 : 0.72, side = this.roll.step(dt);
    this.up = damp(this.up || 0, this.gaze, 5, dt);
    this.tilt.rotation.set(this.peck * nod - this.up * 0.42 + fast * 0.22 - m.joy * 0.08 + I.nod * 0.5 + sl * 0.06, I.yaw * 0.5 * headless, (this.hop ? 0 : sin(w) * this.waddle * run) + sin(time * 5) * this.shake * 0.05 + sin(t.beat) * m.joy * 0.09 * calm + I.roll * headless + side - this.glide * 0.16 * sin(time * 1.7));
    this.tilt.position.y = this.hip + hopY - this.peck * (this.p.neck.length ? 0.03 : 0.06) - sl * (this.p.leg.length ? 0.27 : 0);
    if (this.seated) { // rocks like a roly-poly, leans over the rim to eat, ducks when scared and peeps out again
      this.wob = damp(this.wob, this.joy * 0.45, 1.3, dt); m.wob = damp(m.wob, this.wob, 7, dt); t.rock += dt * (1.8 + m.wob * 2.4);
      const hide = this.startled && !this.held ? 1 - 0.5 * hold((time * 0.28) % 1, 0.3) : sl * 0.32; this.duck = damp(this.duck, hide, 6, dt);
      const sway = (0.04 + m.wob * 0.2) * (1 - sl * 0.7);
      this.tilt.rotation.set(sin(t.rock * 0.8 + 1) * sway * 0.45 + this.peck * 0.2 - this.up * 0.12, 0, sin(t.rock) * sway + side);
      this.p.sit.forEach((o) => { o.position.y = (o.userData.y ??= o.position.y) - this.duck * 0.42 + sin(t.beat) * 0.018 + max(0, I.up) * 1.2 + I.hop * 0.8; o.rotation.set(this.peck * 0.95 - this.up * 0.2 + I.nod + sl * 0.12, (sin(time * 0.7) * 0.12 + I.yaw * 1.2) * (1 - this.peck) * (1 - sl), sin(t.rock - 0.8) * sway * 0.8 + I.roll + side * 0.6 + sl * 0.13); });
    }
    // Breathing, bouncing, stretching: wide when low, slim when tall
    const tall = this.sq.step(dt, this.crouch ? -0.17 : 0) + sin(t.beat) * (0.016 + m.joy * 0.03) * (1 - sl) + sin(t.sleep) * 0.045 * sl + I.up - m.scare * 0.05;
    this.body.scale.set(1 - tall * 0.55, 1 + tall, 1 - tall * 0.55);
    this.perch = damp(this.perch, this.tub === 'in' ? 0.26 : 0, 14, dt);
    if (!this.held) { this.root.position.set(this.pos.x, this.y + this.perch, this.pos.z); this.root.rotation.set(0, this.h, 0); }
  }
}

// ---------- The keeper ----------
const SKIN = [0xf7c39d, 0xf3bd97, 0xf2a789], HAIR = 0x4a3126;
const FACES = { // brow height, brow slant, eyelid (0 open, 1 shut), smile, mouth open, pupil size
  smile: [0.02, -0.12, 0.05, 0.9, 0, 1], laugh: [0.04, -0.15, 0.2, 1, 0.75, 1], love: [0.045, -0.3, 0.82, 1, 0, 1], care: [0.03, -0.3, 0.3, 0.7, 0.1, 1.05], wow: [0.07, -0.1, -0.1, 0.4, 0.6, 1.1],
  bored: [-0.015, 0.12, 0.42, -0.55, 0, 0.95], sly: [-0.01, 0.42, 0.45, 0.55, 0, 0.95], hungry: [0.03, -0.4, 0.3, -0.7, 0.15, 1], drool: [0.05, -0.05, 0, 0.25, 0.45, 1.25], sip: [0.03, 0, 0.75, 0, 0.12, 1],
  sad: [0.05, -0.5, 0.3, -0.85, 0, 1.1], yawn: [0.05, -0.25, 0.97, 0, 0.95, 1], sleepy: [0.01, -0.1, 0.62, 0.2, 0, 0.95],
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
const A1 = 0.27, A2 = 0.26, L1 = 0.33, L2 = 0.33, HIPS = 0.72, CHILD = V(0, 1.7, 9); // CHILD: where the child looks in from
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
  /** aunt: the same clothes, but long hair, narrower shoulders, a waist and slimmer arms */
  constructor(stage, aunt = false) {
    this.stage = stage; this.aunt = aunt; this.hi = 0; this.shoulder = V(aunt ? 0.222 : 0.25, 0.5, 0);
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
    if (aunt) {
      const wide = (y) => 1 + 0.1 * Math.exp(-(((y - 0.02) / 0.1) ** 2)) - 0.17 * Math.exp(-(((y - 0.27) / 0.12) ** 2)) - 0.12 * Math.exp(-(((y - 0.52) / 0.12) ** 2));
      chest.children.forEach((m) => { if (!m.isMesh) return; const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const k = wide(p.getY(i)); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } p.needsUpdate = true; });
      if (this.skirt) this.skirt.scale.set(0.96, 1, 0.96);
    }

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
    if (aunt) { this.arms.forEach(({ up, lo, end }) => { for (const g of [up, lo]) g.scale.set(0.84, 1, 0.84); end.scale.setScalar(0.9); }); this.legs.forEach(({ up, lo }) => { up.scale.set(0.95, 1, 0.95); lo.scale.set(0.9, 1, 0.9); }); }

    this.eyes = []; this.brows = []; if (!FLAT) this.makeHead(kind, evil, skin, ink);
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

    // The rocket launcher rests on his shoulder, so it belongs to the body and not to a hand
    const launcher = group(rod([0, 0, -0.62], [0, 0, 0.66], 0.078, 0x6f8a4a), rod([0, 0, 0.6], [0, 0, 0.72], 0.098, 0x4e6236), rodTaper([0, 0, -0.58], [0, 0, -0.74], 0.08, 0.12, 0x4e6236), rod([0, 0, 0.12], [0, 0, 0.18], 0.084, 0xf3cf86), at(box(0.05, 0.17, 0.07, 0x3a4152), 0, -0.13, 0.1), at(box(0.07, 0.11, 0.15, 0x3a4152), -0.1, 0.08, 0.2), at(box(0.075, 0.07, 0.02, 0x66f0ff), -0.1, 0.09, 0.29));
    bake(launcher, { ink: 0.008 }); launcher.visible = false; launcher.scale.setScalar(1.1); at(launcher, 0.16, 0.58, 0.12); this.torso.add(launcher); this.items.tube = launcher; this.aimUp = 0.6; this.kick = 0;
    // Campfire things: both lie in his arms, so they belong to the body as well
    const wood = 0xb8733a, guitar = group(at(facet(new THREE.CylinderGeometry(0.175, 0.175, 0.085, 14), wood, { jitter: 0 }), -0.12, 0, 0, PI / 2), at(facet(new THREE.CylinderGeometry(0.13, 0.13, 0.085, 12), wood, { jitter: 0 }), 0.09, 0, 0, PI / 2), at(facet(new THREE.CylinderGeometry(0.16, 0.16, 0.01, 14), 0xe6ab62, { jitter: 0 }), -0.12, 0, 0.042, PI / 2), at(facet(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 12), 0xe6ab62, { jitter: 0 }), 0.09, 0, 0.042, PI / 2), at(facet(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 10), 0x4a2c1e, { jitter: 0 }), 0.0, 0, 0.044, PI / 2), at(box(0.42, 0.042, 0.03, 0x5c3826), 0.38, 0, 0.04), at(box(0.12, 0.07, 0.03, wood), 0.63, 0, 0.03), at(box(0.03, 0.09, 0.02, 0x4a2c1e), -0.18, 0, 0.05));
    bake(guitar, { ink: 0.008 }); at(guitar, 0.0, 0.24, 0.32, 0, -0.12, 0.33); guitar.visible = false; this.torso.add(guitar); this.items.guitar = guitar;
    const stick = group(rodTaper([0, 0, -0.08], [0, 0, 0.72], 0.014, 0.009, 0x7d5236)); bake(stick, { ink: 0.005 }); this.marsh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.09, 10).rotateX(PI / 2), new THREE.MeshStandardMaterial({ color: 0xffffff })); this.marsh.position.z = 0.71; stick.add(this.marsh);
    at(stick, 0.15, 0.2, 0.38, -0.12); stick.visible = false; this.torso.add(stick); this.items.stick = stick;
    this.root.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    Object.assign(this, { pos: V(), h: 0, v: 0, phase: 0, goal: null, act: 'idle', at: 0, face: 'smile', f: [...FACES.smile], look: null, talk: 0, blink: 2, down: 0, wild: 0 });
    this.cur = { hip: HIPS, lean: 0, twist: 0, roll: 0, hx: 0, hy: 0, hz: 0, L: V(-0.34, 0, 0.06), R: V(0.34, 0, 0.06), gx: 0, gz: 0, kneel: 0, sit: 0 };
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
    if (this.aunt) this.longHair(kind, evil, still);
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
  /** Long hair: tidy, messy or wild. It hangs from the head and follows its own weight (see update). */
  longHair(kind, evil, still) {
    const tone = (i) => new THREE.Color(HAIR).offsetHSL(0, 0, (hash(i, 9, 2) - 0.4) * 0.05).getHex(), rough = kind ? 0 : evil ? 1 : 0.55;
    const lock = (to, x, z, len, r, i, out = 0) => { // a soft strand with a pointed end
      const a = out + (hash(i, 7, 1) - 0.5) * 0.5 * rough, l = len * (1 + (hash(i, 7, 2) - 0.5) * 0.35 * rough), g = group(at(ball(r, l * 0.5, r * 0.8, tone(i), { detail: 2, jitter: 0.006 }), 0, -l * 0.45, 0), at(cone(r * 0.72, l * 0.36, 5, tone(i), { jitter: 0.004 }), 0, -l * 0.95, 0, PI));
      to.add(at(g, x, 0, z, 0, 0, a));
    };
    this.mane = part('mane', 0, 0.36, -0.13); this.strands = part('strands', 0, 0.36, 0.02);
    for (let i = 0; i < 7; i++) { const x = (i - 3) / 3; lock(this.mane, x * 0.225, -0.1 + x * x * 0.1, 0.74 - abs(x) * 0.06, 0.088, i, x * (0.08 + rough * 0.22)); }
    for (let i = 0; i < 4; i++) { const x = (i - 1.5) / 1.5; lock(this.mane, x * 0.14, -0.15, 0.6, 0.075, i + 10, x * 0.1 * (1 + rough * 2)); }
    for (const s of [-1, 1]) { lock(this.strands, s * 0.262, 0.07, 0.6, 0.05, s + 20, s * (0.03 + rough * 0.12)); lock(this.strands, s * 0.278, -0.02, 0.64, 0.06, s + 30, s * (0.06 + rough * 0.2)); }
    still.add(this.mane, this.strands);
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
  /** A child tapped: a hum, a face and a small move, no words. mood: calm, fond, angry or sad */
  greet(mood) { if (this.hi > 0) return false; this.hi = 1.5; this.feel = mood; return true; }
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
    const q = { hip: HIPS - 0.015 + breath, lean: 0.03 + w * 0.04 + fast * 0.24, twist: s * 0.12 * w, roll: 0, hx: 0, hy: 0, hz: 0, sit: 0, L: V(-0.33 - w * 0.01, 0.0 + w * 0.06 + fast * 0.16, 0.07 - s * (0.17 + fast * 0.15) * w), R: V(0.33 + w * 0.01, 0.0 + w * 0.06 + fast * 0.16, 0.07 + s * (0.17 + fast * 0.15) * w), kneel: 0, rate: 11 };
    const bowlArm = () => q.L.set(-0.2, 0.2, 0.33), wob = sin(time * 3);
    switch (this.act) {
      case 'bowl': bowlArm(); break;
      case 'scatter': { // reach into the bowl, swing, let go
        bowlArm(); const k = (t % 1.25) / 1.25; q.lean = 0.12; q.hx = -0.05;
        if (k < 0.35) q.R.set(-0.04, 0.36, 0.36); else { const a = ease((k - 0.35) / 0.35); q.R.set(mix(-0.04, 0.5, a), mix(0.42, 0.14, a), mix(0.42, 0.42, a)); q.twist = mix(0.25, -0.35, a); }
        q.rate = 14; break;
      }
      case 'pour': q.R.set(0.22, 0.26, 0.46); q.L.set(-0.3, 0.1, 0.2); q.lean = 0.2; q.roll = -0.06; q.hx = 0.15; break;
      case 'offer': q.hip = 0.52; q.kneel = 0.7; q.lean = 0.28; q.R.set(0.1, 0.24, 0.5 + wob * 0.015); q.L.set(-0.24, 0.02, 0.26); break;
      // Bends down for him and straightens up again; he is petted in his arms, never on the ground
      case 'lift': { const down = 1 - ease(t / 0.9 - 0.45); q.hip = mix(HIPS, 0.6, down); q.lean = 0.72 * down; q.hx = -0.25 * down; q.L.set(-0.2, 0.12, 0.36); q.R.set(0.2, 0.1, 0.38); break; }
      case 'cuddle': { // one arm underneath, the other hand strokes from his head down his back
        const k = (t * 0.62) % 1, stroke = clamp(k / 0.7), back = k > 0.7 ? sin((k - 0.7) / 0.3 * PI) : 0;
        q.L.set(0.06, 0.03, 0.4); q.R.set(0.22 + back * 0.05, mix(0.62, 0.3, k > 0.7 ? 1 - (k - 0.7) / 0.3 : stroke), 0.5 + back * 0.05); q.roll = sin(t * 1.3) * 0.05; q.hz = -0.14 + sin(t * 1.3) * 0.05; q.hx = 0.2; q.lean = -0.07; break; }
      case 'strum': { const b = t * 7; q.sit = 1; q.lean = 0.05; q.L.set(-0.12 + sin(b) * 0.02, 0.2 + sin(b) * 0.075, 0.43); q.R.set(0.4 - (floor3(t / 1.7) % 3) * 0.05, 0.42 - (floor3(t / 1.7) % 3) * 0.02, 0.35); q.roll = sin(t * 1.75) * 0.05; q.hz = sin(t * 1.75) * 0.13; q.hx = 0.08; break; }
      case 'roast': q.sit = 1; q.lean = 0.12; q.R.set(0.15, 0.2, 0.36); q.L.set(-0.22, 0.08, 0.3); q.roll = wob * 0.012; q.hx = 0.1; break;
      case 'munch': { const k = clamp(t / 0.6); q.sit = 1; q.R.set(mix(0.2, 0.05, k), mix(0.3, 0.7, k) + max(0, sin(t * 5)) * 0.015, 0.33); q.L.set(-0.24, 0.06, 0.28); q.hz = wob * 0.04; q.lean = 0; break; }
      case 'toss': { const k = ease((t - 0.45) / 0.25); q.sit = 1; q.R.set(mix(0.42, 0.3, k), mix(0.6, 0.5, k), mix(-0.05, 0.48, k)); q.L.set(-0.24, 0.06, 0.28); q.lean = 0.12 * k; q.rate = 16; break; }
      case 'yawn': { const k = hold(t / 2.4, 0.3); q.L.set(-0.34 - k * 0.12, mix(0.05, 0.98, k), 0.06); q.R.set(mix(0.33, 0.1, k), mix(0.05, 0.62, k), mix(0.08, 0.34, k)); q.lean = -0.1 * k; q.hx = -0.22 * k; q.hz = 0.08 * k; q.rate = 7; break; }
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
      case 'cheer': { const b = t * 9; q.hip = HIPS - 0.04 - abs(sin(b)) * 0.05; q.lean = -0.08; q.R.set(0.16, 0.66 + sin(b) * 0.04, 0.24); q.L.set(-0.42, 0.95 + sin(b) * 0.07, 0.06); q.hx = -0.12; q.roll = sin(b / 2) * 0.05; q.rate = 13; break; }
      case 'gaze': q.L.set(-0.3, 0.02, 0.08); q.R.set(0.13, 0.86, 0.3); q.lean = -0.1; q.hx = -0.12; break; // hand above the eyes
      case 'down': q.L.set(-0.46, 0.7, 0.16); q.R.set(0.46, 0.66, 0.18); q.hx = -0.5 + sin(t * 3) * 0.06; break;
      case 'dance': { const b = t * 5.2; q.hip = HIPS - 0.05 - abs(sin(b)) * 0.05; q.roll = sin(b) * 0.14; q.twist = sin(b / 2) * 0.35; q.L.set(-0.4, 0.62 + sin(b) * 0.25, 0.16); q.R.set(0.4, 0.62 - sin(b) * 0.25, 0.16); q.hz = -sin(b) * 0.16; break; }
      case 'key': q.R.set(0.32 + sin(t * 6) * 0.03, 0.62, 0.32); q.L.set(-0.3, 0.12, 0.14); q.hz = 0.12; q.roll = wob * 0.03; break;
      default: q.hz = sin(time * 0.7) * 0.03; if (this.items.spoon.visible) { q.R.set(0.35, 0.06, 0.15); q.L.set(-0.05, 0.13, 0.29); } if (this.items.pan.visible) { q.L.set(-0.36, 0.3, 0.26); q.R.set(0.36, 0.24, 0.3); }
    }
    if (this.hi > 0) {
      this.hi -= dt; const k = 1.5 - this.hi; if (this.feel === 'sad') { q.hx += 0.32; q.hz += 0.1; q.lean += 0.06; } else if (this.feel === 'angry') { q.twist += sin(k * 26) * 0.09 * max(0, 1 - k); q.lean += 0.1; } else { q.hip -= 0.07 * max(0, sin(k * 11)) * (k < 0.6 ? 1 : 0); q.hz += sin(k * 6) * 0.1; }
      if (['calm', 'fond'].includes(this.feel) && ['idle', 'bowl', 'gaze', 'rub'].includes(this.act) && !this.items.knife.visible && !this.items.tube.visible) { q.R.set(0.44 + sin(k * 11) * 0.08, 0.92, 0.12); q.rate = 14; }
    }
    const c = this.cur, r = q.rate; if (q.sit) q.hip = 0.37 + breath;
    for (const k of ['sit', 'hip', 'lean', 'twist', 'roll', 'hx', 'hy', 'hz', 'kneel']) c[k] = damp(c[k], q[k], r, dt);
    c.L.lerp(q.L, 1 - Math.exp(-r * dt)); c.R.lerp(q.R, 1 - Math.exp(-r * dt));

    // Look at something with head and eyes
    const look = this.hi > 0 ? CHILD : this.look;
    if (look) {
      tA.copy(look); const dx = tA.x - this.pos.x, dz = tA.z - this.pos.z, yaw = atan2(sin(atan2(dx, dz) - this.h), cos(atan2(dx, dz) - this.h)), pitch = atan2(1.4 - tA.y, max(0.35, hypot(dx, dz)));
      c.gx = damp(c.gx, clamp(yaw, -1.2, 1.2), 6, dt); c.gz = damp(c.gz, clamp(pitch, this.act === 'gaze' || this.act === 'aim' ? -0.95 : -0.4, 0.45), 6, dt);
    } else { c.gx = damp(c.gx, sin(time * 0.43) * 0.35, 2, dt); c.gz = damp(c.gz, 0.05, 2, dt); }

    const bob = abs(cos(ph)) * (0.02 + fast * 0.05) * w;
    this.torso.position.set(0, c.hip - 0.02 + bob - w * 0.015, 0); this.torso.rotation.set(c.lean, c.twist, c.roll);
    this.head.rotation.set(c.hx - c.lean * 0.7 + c.gz * 0.4, c.hy + c.gx * 0.5 - c.twist - clamp(atan2(sin(this.h), cos(this.h)), -1, 1) * 0.32, c.hz - c.roll * 0.5);
    reach(this.arms[0], tA.clone().copy(this.shoulder).setX(-this.shoulder.x), c.L, V(-0.75, -0.6, -0.5)); reach(this.arms[1], this.shoulder, c.R, V(0.75, -0.6, -0.5));
    // Hands: held things stay upright
    this.arms.forEach((a, i) => { const itemsUp = this.act === 'pour' ? 0.75 : 0; a.end.rotation.set(-c.lean + (i ? itemsUp : 0) + (this.act === 'drink' && i ? -c.hx * -3.2 : 0), i ? -0.1 : 0.1, (this.act === 'chase' || this.act === 'shout' || this.act === 'sneak') ? (i ? -0.25 : 0.35) : 0); });
    this.kick = damp(this.kick, 0, 7, dt); this.items.tube.rotation.x = this.act === 'cheer' ? -1.15 + sin(this.at * 9) * 0.12 : -this.aimUp - this.kick * 0.2; this.items.tube.position.z = 0.12 - this.kick * 0.1;
    // Legs
    this.legs.forEach((l, i) => {
      const side = i ? 1 : -1, p = (((this.phase + (i ? 0.5 : 0)) % 1) + 1) % 1, duty = mix(0.6, 0.38, fast);
      let z, y = 0, tip = 0;
      if (p < duty) z = mix(stride, -stride, p / duty); else { const k = (p - duty) / (1 - duty); z = mix(-stride, stride, ease(k)); y = sin(k * PI) * (0.09 + fast * 0.2 + (sneaky ? 0.12 : 0)); tip = sin(k * PI) * (0.5 + fast * 0.7) * (k < 0.6 ? 1 : 0.2); }
      z *= w; y *= w;
      if (c.kneel > 0.02) { z = mix(z, i ? 0.2 : -0.3, c.kneel); y = mix(y, i ? 0 : 0.03, c.kneel); tip = i ? tip : mix(tip, 1.2, c.kneel); }
      if (this.act === 'dance') { y = max(0, sin(t * 5.2 + (i ? PI : 0))) * 0.12; }
      if (c.sit > 0.02) { z = mix(z, 0.4, c.sit); y = mix(y, 0, c.sit); }
      const from = V(side * 0.115, c.hip - 0.02 + bob, 0);
      reach(l, from, V(side * (0.13 + (this.act === 'dance' ? 0.05 : 0)), 0.12 + y, z), V(side * (0.12 + c.sit * 0.2), c.sit * 1.2, 1)); l.end.rotation.x = tip;
    });
    if (this.mane) { // hangs straight down, but rests on the back
      const up = this.head.rotation, back = max(0, -c.lean) + this.v * 0.12, sway = sin(time * 1.7) * 0.025 + sin(ph * 2) * 0.05 * w;
      this.mane.rotation.x = damp(this.mane.rotation.x, clamp(-up.x + back, -0.5, 0.7), 7, dt); this.mane.rotation.z = damp(this.mane.rotation.z, -up.z * 0.8 + sway, 7, dt); this.strands.rotation.x = -up.x * 0.8; this.strands.rotation.z = -up.z * 0.6;
    }
    if (this.skirt) { this.skirt.rotation.x = damp(this.skirt.rotation.x, -c.lean * 0.7 - w * 0.12 - fast * 0.2 + sin(ph * 2) * 0.06 * w, 9, dt); }
    this.fall.rotation.x = this.down * 1.42; this.fall.position.set(0, this.down * 0.12, this.down * -0.55);

    // Face
    const f = this.hi > 0 ? FACES[{ fond: 'love', angry: 'rage', sad: 'sad' }[this.feel] || (this.stage === 1 ? 'smile' : 'bored')] : FACES[this.face] || FACES.smile; this.talk = max(0, this.talk - dt);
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
    this.lid = lid; const chat = this.talk ? abs(sin(time * 13)) * 0.45 : 0, chew = this.face === 'rage' ? sin(time * 17) * 0.08 : 0;
    this.open = clamp(max(this.f[4] + chew, chat), 0, 1.1); if (!FLAT) this.setMouth(this.f[3], this.open, this.act === 'drink' ? 0.55 : 1);
  }
}

// ---------- Particles ----------
class Bits {
  constructor(scene, kinds) {
    this.k = {};
    const heart = new THREE.Shape(); heart.moveTo(0, -0.5); heart.bezierCurveTo(-0.9, 0.05, -0.5, 0.65, 0, 0.25); heart.bezierCurveTo(0.5, 0.65, 0.9, 0.05, 0, -0.5);
    const geo = { chip: new THREE.BoxGeometry(0.11, 0.11, 0.11), grain: new THREE.IcosahedronGeometry(0.028, 0), drop: new THREE.IcosahedronGeometry(0.024, 0).scale(1, 1.7, 1), dust: new THREE.IcosahedronGeometry(0.1, 1), feather: new THREE.IcosahedronGeometry(0.06, 0).scale(0.45, 1.3, 0.14), heart: new THREE.ExtrudeGeometry(heart, { depth: 0.18, bevelEnabled: false }).scale(0.13, 0.13, 0.13), star: star(0.075, 0xffffff).geometry, fly: new THREE.IcosahedronGeometry(0.022, 0), snow: new THREE.IcosahedronGeometry(0.07, 0), leaf: new THREE.IcosahedronGeometry(0.06, 0).scale(1, 0.25, 0.6), spark: new THREE.IcosahedronGeometry(0.018, 0), marsh: new THREE.IcosahedronGeometry(0.05, 1), note: mergeGeometries([new THREE.SphereGeometry(0.05, 8, 6).scale(1.2, 0.85, 0.6).toNonIndexed(), new THREE.BoxGeometry(0.018, 0.2, 0.018).translate(0.05, 0.1, 0).toNonIndexed(), new THREE.BoxGeometry(0.08, 0.04, 0.018).rotateZ(-0.5).translate(0.085, 0.18, 0).toNonIndexed()]), zed: mergeGeometries([[0, 0.5, 0.9, 0], [0, 0, 1.15, 0.86], [0, -0.5, 0.9, 0]].map(([x, y, w, a]) => new THREE.BoxGeometry(w, 0.2, 0.12).rotateZ(a).translate(x, y, 0))).scale(0.13, 0.13, 0.13) };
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
      m.count = list.length; if (FLAT) continue;
      list.forEach((p, i) => { const e = min(1, p.age * 7) * min(1, (p.life - p.age) * 4), s = p.size * (p.grow ? 1 + p.age * p.grow : 1) * max(0.01, e); this.o.position.set(p.x, p.y, p.z); this.o.rotation.set(p.flat ? 0 : p.r, p.flat ? sin(p.r) * 0.4 : p.r * 0.7, p.flat ? sin(p.r * 0.7) * 0.25 : 0); this.o.scale.setScalar(s); this.o.updateMatrix(); m.setMatrixAt(i, this.o.matrix); });
      m.instanceMatrix.needsUpdate = true;
    }
  }
}

// ---------- Light: the height of the sun in degrees sets the colours, the mood only tints them ----------
// The picture looks west: mornings are lit from behind the viewer and only the far sky blushes, evenings have the sunset in it
const NIGHT = { alt: -14, top: 0x050a22, mid: 0x0e1840, low: 0x1e3268, sun: 0x9db8f5, power: 1.05, sky: 0x5570b8, earth: 0x28335a, fill: 0.95, fog: 0x18264f, front: 0.85 };
const DAY = [
  { alt: 38, top: 0x3f9fe6, mid: 0x9bdcf8, low: 0xeef8ee, sun: 0xfff2d6, power: 3.3, sky: 0xcfeaff, earth: 0xf2cf9a, fill: 1.6, fog: 0xcfeaf5, front: 0.95 },
  { alt: 62, top: 0x1f7fd8, mid: 0x6cc4f6, low: 0xd6f2ff, sun: 0xffffff, power: 3.6, sky: 0xc4e6ff, earth: 0xead0a0, fill: 1.6, fog: 0xc4e8fa, front: 0.9 }
];
const HOURS = { am: [NIGHT,
  { alt: -9, top: 0x12285a, mid: 0x2f6a9a, low: 0x7fb0b8, sun: 0x9ac0e8, power: 0.6, sky: 0x7aa4cc, earth: 0x44586c, fill: 1.15, fog: 0x446c90, front: 0.95 }, // first light
  { alt: -3.5, top: 0x3a5c9c, mid: 0xf0a0b4, low: 0x7088bc, sun: 0xffc4c0, power: 0.7, sky: 0xc4b4dc, earth: 0x8c7c98, fill: 1.4, fog: 0xa8a4c8, front: 1 }, // dawn: a pink belt over the shadow of the earth
  { alt: 2, top: 0x5c8ed0, mid: 0xffc4b0, low: 0xb8a8d4, sun: 0xffb488, power: 2.5, sky: 0xe8ccd8, earth: 0xd8a888, fill: 1.4, fog: 0xdcc0cc, front: 0.85 }, // sunrise
  { alt: 12, top: 0x5ab0e6, mid: 0xbfe8ee, low: 0xfff4dc, sun: 0xffe9c0, power: 3, sky: 0xd8f0f4, earth: 0xe4d4a0, fill: 1.55, fog: 0xdcf0ec, front: 0.85 }, // fresh morning
  ...DAY], pm: [{ ...NIGHT, alt: -17 },
  // After sunset the whole place, sky and ground, goes from orange to purple, blue-violet and deep blue before it is dark
  { alt: -13, top: 0x091340, mid: 0x142a70, low: 0x2a4690, sun: 0x90a8f4, power: 0.9, sky: 0x4460c8, earth: 0x202c62, fill: 1, fog: 0x1c3074, front: 0.88 }, // last blue
  { alt: -10, top: 0x10206a, mid: 0x2348ac, low: 0x5078d4, sun: 0x8ea4f8, power: 0.75, sky: 0x4060e4, earth: 0x283688, fill: 1.12, fog: 0x2a48a0, front: 0.9 }, // deep blue
  { alt: -7, top: 0x25267c, mid: 0x5546b4, low: 0xa06ac4, sun: 0xa89af8, power: 0.65, sky: 0x6c58e4, earth: 0x44349a, fill: 1.22, fog: 0x5548a4, front: 0.95 }, // blue-violet
  { alt: -4.5, top: 0x35297e, mid: 0x8c409c, low: 0xec6484, sun: 0xe89ac0, power: 0.6, sky: 0xa858d8, earth: 0x74388c, fill: 1.32, fog: 0x844e98, front: 1.02 }, // purple
  { alt: -2, top: 0x3f4090, mid: 0xb85c88, low: 0xff8246, sun: 0xff9a7a, power: 0.8, sky: 0xd888b0, earth: 0xa45468, fill: 1.4, fog: 0xb8708a, front: 1.1 }, // afterglow
  { alt: 0, top: 0x3c5aa4, mid: 0xe08a7c, low: 0xff9238, sun: 0xff8040, power: 2.2, sky: 0xd0a8b8, earth: 0xc0805c, fill: 1.45, fog: 0xe09a74, front: 1.15 }, // sunset
  { alt: 7, top: 0x4a8acc, mid: 0xe8c79c, low: 0xffc46a, sun: 0xffb862, power: 3, sky: 0xe2d4cc, earth: 0xe8a868, fill: 1.45, fog: 0xecc896, front: 1.15 }, // golden hour
  { alt: 18, top: 0x4a9ade, mid: 0xb4dcec, low: 0xffe6b0, sun: 0xffdfa6, power: 3.3, sky: 0xd8e8f2, earth: 0xf0c888, fill: 1.55, fog: 0xdde6dc, front: 1.1 }, // late afternoon
  ...DAY] };
for (const h of new Set([...HOURS.am, ...HOURS.pm])) for (const k of ['top', 'mid', 'low', 'sun', 'sky', 'earth', 'fog']) h[k] = new THREE.Color(h[k]);
const TINT = { hungry: [new THREE.Color(0xffc48a), 0.14], evil: [new THREE.Color(0xc8405c), 0.26] };
const CALM = { alt: 45, track: 0.35, south: true, moon: 0.4, cloud: 0.2, rain: 0, snow: 0, fog: 0, storm: false, wind: 0.2 };

// Sunset of the low-poly theme: a golden edge on the side of the sun, drawn from the depth of the picture
function rimPass(renderer) {
  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(4, 4) });
  const u = { map: { value: target.texture }, depth: { value: target.depthTexture }, res: { value: new THREE.Vector2() }, sunP: { value: new THREE.Vector2(0.7, 0.6) }, k: { value: 0 }, wide: { value: 1.8 }, haze: { value: 0 }, gold: { value: new THREE.Color(0xffb04a) } };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform sampler2D map, depth; uniform vec2 res, sunP; uniform float k, wide, haze; uniform vec3 gold;
float dist(vec2 p){ float z = texture2D(depth, p / res).r * 2.0 - 1.0; return 90.0 / (90.5 - z * 89.5); }
void main(){ vec2 p = gl_FragCoord.xy; vec4 c = texture2D(map, p / res); float d = dist(p); vec2 to = sunP * res - p; float far = length(to / res.y); vec2 dir = normalize(to);
  dir = normalize(dir + vec2(-0.25, 0.75)); float rim = 0.0; // light comes from behind and above, a little from the sun's side
  if (d < 60.0) for (int i = 1; i <= 6; i++) { float s = float(i) / 6.0; for (int j = -1; j <= 1; j++) { float a = float(j) * 0.7; vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dir * wide * s; float gap = dist(p + q) - d; rim += step(0.42 + d * 0.012, gap) * (1.0 - s * 0.75) * (j == 0 ? 1.0 : 0.6); } }
  rim = clamp(rim / 3.2, 0.0, 1.0) * mix(1.0, 0.45, smoothstep(0.25, 1.3, far)) * smoothstep(60.0, 20.0, d);
  c.rgb = mix(c.rgb, gold * (1.5 + 0.8 * rim), rim * k); c.rgb += gold * haze * exp(-far * far * 9.0) * (d < 60.0 ? 0.55 : 0.12);
  gl_FragColor = vec4(c.rgb, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }));
  quad.frustumCulled = false; const flat = new THREE.Scene(), eye = new THREE.Camera(); flat.add(quad);
  return { u, dispose() { target.depthTexture.dispose(); target.dispose(); quad.geometry.dispose(); quad.material.dispose(); }, size(w, h) { target.setSize(w, h); u.res.value.set(w, h); }, render(scene, cam) { renderer.setRenderTarget(target); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(flat, eye); } };
}

export async function mount(host, api) {
  const canvas = document.createElement('canvas'), art = FLAT ? await painter(atlasImage, atlasMap) : null, renderer = FLAT ? null : new THREE.WebGLRenderer({ canvas, antialias: true, alpha: Boolean(api.debug), powerPreference: 'default', preserveDrawingBuffer: Boolean(api.debug) });
  if (!FLAT) { renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.98; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; }
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(27, 1.6, 0.5, 90);
  scene.fog = new THREE.Fog(0xcfeaf5, 13, 46);
  const colours = () => ({ value: new THREE.Color() });
  const skyU = { top: colours(), mid: colours(), low: colours(), sunC: colours(), sunAt: { value: V(0.1, 0.05, -1) }, moonAt: { value: V(0, 0.05, -1) }, day: { value: 1 }, night: { value: 0 }, clear: { value: 1 }, phase: { value: 0.5 }, south: { value: 1 }, time: { value: 0 }, flash: { value: 0 }, moonlight: { value: 0 }, dusk: { value: 0 }, pulse: { value: 1 } };
  const sky = FLAT ? group() : new THREE.Mesh(new THREE.SphereGeometry(70, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 d; void main(){ d = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec3 d; uniform vec3 top, mid, low, sunC, sunAt, moonAt; uniform float day, night, clear, phase, south, time, flash, moonlight, pulse, dusk;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){ vec3 n = normalize(d); float h = n.y;
  vec3 c = mix(low, mid, smoothstep(-0.02, 0.085, h)); c = mix(c, top, smoothstep(0.06, 0.3, h));
  vec2 g = vec2(atan(n.x, -n.z), asin(h)) * 46.0, cell = floor(g); float k = hash(cell);
  if (k > 0.72 + 0.2 * moonlight) { vec2 o = fract(g) - 0.5 - 0.6 * (vec2(hash(cell + 7.0), hash(cell + 13.0)) - 0.5); float r = length(o); float s = smoothstep(0.13 * (k - 0.35) * 1.6, 0.0, r);
    c += vec3(0.95, 0.97, 1.0) * s * night * clear * (0.62 + 0.38 * sin(time * (1.0 + 3.0 * hash(cell + 5.0)) + k * 90.0)); }
  vec3 sa = normalize(sunAt); float s = max(dot(n, sa), 0.0);
  c += sunC * day * clear * (pow(s, 260.0) * 0.4 + pow(s, 24.0) * 0.16 + pow(s, 9.0) * 0.3 * dusk * exp(-max(h, 0.0) * 7.0));
  { vec3 q = n - sa; q.y *= 1.0 + 0.1 * dusk; float r2 = length(q) / mix(0.03, 0.062, dusk); // near the horizon it swells and turns into the yolk of a salted egg
    vec3 yolk = mix(vec3(1.0, 0.97, 0.86), mix(vec3(1.0, 0.5, 0.07), vec3(1.0, 0.25, 0.02), smoothstep(0.1, 1.0, r2)), smoothstep(0.02, 0.3, dusk));
    c = mix(c, yolk, (1.0 - smoothstep(0.96, 1.02, r2)) * step(0.0, dot(n, sa)) * clear * smoothstep(0.0, 0.25, day)); }
  vec3 ma = normalize(moonAt), rx = normalize(cross(ma, vec3(0.0, 1.0, 0.0))), ry = cross(rx, ma); vec2 m = vec2(dot(n, rx), dot(n, ry)) / (0.025 * pulse); float r = length(m);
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
  const haze = (() => { const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 1, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,0.75)'); g.addColorStop(0.35, 'rgba(255,255,255,0.28)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
  const halo = (x, y, z, size, k, c = 0xffa94a) => { const m = at(new THREE.Mesh(new THREE.PlaneGeometry(size, size), soft(new THREE.MeshBasicMaterial({ map: haze, color: c, opacity: 0, fog: false, toneMapped: false }))), x, y, z); m.userData.k = k; m.renderOrder = 3; scene.add(m); return m; };
  const halos = [halo(pane.position.x + 0.05, pane.position.y, pane.position.z + 0.1, 1.7, 0.8), halo(-2.1, 1.12, -2.45, 1.2, 0.8)], fireHalo = halo(CAMP.x, 0.4, CAMP.z + 0.05, 2.4, 0.6, 0xff8a35);
  const near = new THREE.PointLight(0xffd6a8, 0, 3.4, 1.1); // keeps his face readable in the dark
  scene.add(lamp, bulb, hood, pane, near);
  at(glow, -3.9, 1.6, -2.2); scene.add(hemi, sun, glow);
  const farm = buildFarm(); scene.add(farm.root);
  const bits = new Bits(scene, [['grain', 150, 0xffcf45], ['drop', 60, 0x8fd9f8], ['dust', 40, 0xf3dfb8], ['feather', 60, 0xffffff], ['heart', 24, 0xff4d6d, true], ['star', 30, 0xffd84d, true], ['fly', 40, 0xe8ff8a, true], ['snow', 60, 0xffffff], ['leaf', 40, 0x7cc25a], ['zed', 14, 0xffffff, true], ['spark', 50, 0xffa03c, true], ['marsh', 8, 0xfff1dc], ['chip', 60, 0xc9d2e6, true], ['note', 12, 0xffe08a, true]]);
  // Golden egg
  const egg = part('egg', 0, 0, 0), nestG = nest(); nestG.children.slice(0, 2).forEach((m) => egg.add(m)); nestG.add(egg); bake(nestG, { ink: 0.02 }); nestG.scale.setScalar(0.52); at(nestG, 2.75, 0, 1.2); scene.add(nestG);
  // Cage: the front from the model, turned to all four sides
  const cage = group(); for (let i = 0; i < 4; i++) { const f = cageFront(); f.children.slice(-3).forEach((m, k) => { if (k === 0 || i) m.removeFromParent(); }); f.position.set(0, 0, 0); const h = group(at(f, 0, 0, 0.62)); f.scale.x = 0.94; h.rotation.y = (i * PI) / 2; cage.add(h); }
  cage.add(at(box(2.7, 0.12, 2.7, 0xa8713f), 0, 2.74, 0), at(facet(new THREE.TorusGeometry(0.2, 0.05, 6, 12), C.gold, { jitter: 0 }), 0, 2.95, 0)); bake(cage, { ink: 0.02 }); cage.scale.set(0.52, 0.5, 0.52); cage.visible = false; scene.add(cage);

  // Rain and snow fall inside a box around the stage; one instanced mesh each
  const fall = (geo, color, n, opacity) => { const m = new THREE.InstancedMesh(geo, soft(new THREE.MeshBasicMaterial({ color, opacity })), n); m.frustumCulled = false; m.count = 0; scene.add(m); return { m, n, p: Array.from({ length: n }, () => ({ x: rnd(-8, 8), y: rnd(0, 7), z: rnd(-6, 4.5), k: rnd(0.75, 1.25) })) }; };
  const rain = fall(new THREE.BoxGeometry(0.013, 0.42, 0.013), 0xcfe4f7, 460, 0.7), snow = fall(new THREE.IcosahedronGeometry(0.035, 0), 0xffffff, 300, 0.95);
  const puddles = [[-1.7, 1.35, 0.55], [1.5, 1.55, 0.42], [0.1, -0.75, 0.5], [-3.2, 0.3, 0.36]].map(([x, z, s], i) => { const g = new THREE.CircleGeometry(1, 9).rotateX(-PI / 2), q = g.attributes.position; for (let k = 1; k < q.count; k++) { const f = k === q.count - 1 ? 1 : 0.75 + hash(k, i, 1) * 0.4; q.setX(k, q.getX(k) * f); q.setZ(k, q.getZ(k) * f * 0.55); } q.setXYZ(q.count - 1, q.getX(1), 0, q.getZ(1)); const m = new THREE.Mesh(g, soft(new THREE.MeshStandardMaterial({ color: 0x86b4d8, roughness: 0.15, opacity: 0.6 }))); m.receiveShadow = true; m.userData.s = s; m.visible = false; scene.add(at(m, x, 0.012, z)); return m; });
  let wet = 0, flash = 0, nextFlash = 4; const o3 = new THREE.Object3D(), air = { ...CALM };
  function drop({ m, n, p }, amount, speed, drift, dt, tilt) {
    m.count = Math.round(n * amount); if (!m.count) return;
    for (let i = 0; i < m.count; i++) { const q = p[i]; q.y -= speed * q.k * dt; q.x += drift * dt * q.k + (tilt ? 0 : sin(time * 1.3 + i) * 0.3 * dt); if (q.y < 0) { if (tilt && i % 9 === 0 && q.z > -2) bits.add('drop', q.x, 0.04, q.z, rnd(-0.4, 0.4), rnd(0.5, 1), rnd(-0.2, 0.2), 0.3, { size: 0.6 }); q.y += 7; q.x = rnd(-8, 8); q.z = rnd(-6, 4.5); } if (FLAT) continue; o3.position.set(q.x, q.y, q.z); o3.rotation.z = tilt ? drift / speed : 0; o3.updateMatrix(); m.setMatrixAt(i, o3.matrix); }
    m.instanceMatrix.needsUpdate = true;
  }
  function weather(dt) {
    const s = st.sky || CALM, k = lit ? 1 - Math.exp(-0.9 * dt) : 1;
    for (const n of ['cloud', 'rain', 'snow', 'fog', 'wind']) air[n] = mix(air[n], s[n], k);
    drop(rain, air.rain < 0.03 ? 0 : 0.2 + air.rain * 0.8, 9, -1 - air.wind * 4, dt, true); drop(snow, air.snow < 0.03 ? 0 : 0.3 + air.snow * 0.7, 0.9, -0.2 - air.wind, dt, false);
    wet = mix(wet, air.rain > 0.1 ? 1 : 0, lit ? 1 - Math.exp(-0.25 * dt) : 1); puddles.forEach((m) => { m.visible = wet > 0.05; m.scale.setScalar(m.userData.s * (0.5 + wet * 0.5)); m.material.opacity = 0.6 * wet; });
    flash = max(0, flash - dt * 3.2); if (s.storm && (nextFlash -= dt) < 0) { nextFlash = flash > 0 || random() < 0.7 ? rnd(5, 14) : 0.22; if (flash < 0.05) sound('thunder', 0.8); flash = 1; }
  }

  const st = { hour: 12, awake: [], sky: null, hat: '', outfit: '', form: -1, stage: 0, caught: false, chase: 0, loot: false, still: false };
  let chad = null, man = null, time = 0, script = null, waitFor = 0, zoom = 0, zoomTo = 0, lookX = 0, cageY = 0, shakeT = 0, stop = 0, slow2 = 0, jolt = 0, clock = 0;
  const sprite = (name, height) => (FLAT ? { flat: { name, height } } : {}), hens = [new Bird(henModel(0xfffaf0, 0xf1e4d0, 0.47), sprite('hen', 0.95)), new Bird(roosterModel(), sprite('roo', 1.05)), new Bird(henModel(0xfffaf0, 0xf1e4d0, 0.44), sprite('hen', 0.95)), new Bird(chickModel(), sprite('chk', 0.5)), new Bird(chickModel(), sprite('chk', 0.5))];
  hens.forEach((b, i) => { b.pos.set([-2.6, 1.7, 0.5, 2.2, 2.0][i], 0, [1.1, -0.6, -0.9, -0.2, 0.1][i]); b.h = rnd(-1, 1); b.home = b.pos.clone(); scene.add(b.root); });
  const birds = () => [chad, ...hens], EGG = V(0.45, 0, 0.45); // the egg stays where the cage comes down
  const TUB = V(1.6, 0, 0.05), tub = bake(tubModel(), { ink: 0.02 }); tub.scale.setScalar(0.57); tub.position.copy(TUB); tub.visible = false; scene.add(tub);
  const plays = () => tub.visible && !st.caught;

  function setChad(i) {
    const old = chad, fit = OUTFITS.includes(st.outfit) && (st.outfit !== 'diamond' || i >= FORMS.indexOf('big')) ? st.outfit : ''; // the diamond armour fits the grown-up only
    const look = FORMS[i] === 'big' && st.hat && !fit ? st.hat : FORMS[i] || FORMS[0]; chad = new Bird(chadModel(i, st.hat, fit), { hop: false, ...sprite(look, FLAT ? art.heightOf(look) : 0) }); if (FLAT) chad.flat.fit = fit; chad.chad = true; tub.visible = FORMS[i] === 'puff'; chad.flies = i >= FORMS.indexOf('flyer');
    if (old) { chad.pos.copy(old.pos); chad.h = old.h; old.root.removeFromParent(); puff(old.pos, 12, 'star'); } else { chad.pos.set(0.75, 0, 0.55); chad.h = -0.1; }
    if (old && old.asleep) { chad.asleep = true; chad.sl = 1; chad.bedH = old.bedH ?? old.h; }
    if (chad.seated) { chad.pos.copy(EGG); chad.h = 0.25; }
    scene.add(chad.root);
  }
  function setMan(stage) {
    const old = man; man = new Man(stage, st.aunt); man.home = Boolean(old && old.home); if (u && old) { u.hit = u.alert; }
    if (old) { man.pos.copy(old.pos); man.h = old.h; old.root.removeFromParent(); if (!man.home) puff(V(old.pos.x, 0.8, old.pos.z), 22, 'dust', 1.8); } else man.pos.set(-4.4, 0, 0.1);
    scene.add(man.root);
  }
  const puff = (p, n, kind = 'dust', size = 1) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.3), s = rnd(0.4, 1.3); bits.add(kind, p.x + sin(a) * 0.15, (p.y || 0) + rnd(0.1, 0.4), p.z + cos(a) * 0.15, sin(a) * s, rnd(0.4, 1.5), cos(a) * s, rnd(0.5, 0.9), { g: kind === 'dust' ? -0.2 : 4, drag: 2.5, size, grow: kind === 'dust' ? 1.6 : 0 }); } };
  const hearts = (p, y) => bits.add('heart', p.x + rnd(-0.3, 0.3), y, p.z + 0.25, rnd(-0.12, 0.12), rnd(0.45, 0.7), 0, 1.7, { g: 0, flat: true, size: rnd(0.7, 1.15), sway: 0.25 });
  const feathers = (b, n) => { for (let i = 0; i < n; i++) bits.add('feather', b.pos.x + rnd(-0.15, 0.15), rnd(0.3, 0.7), b.pos.z, rnd(-0.8, 0.8), rnd(0.8, 1.9), rnd(-0.5, 0.5), rnd(1.4, 2.4), { g: 2.2, drag: 2.2, sway: 0.6 }); };
  // Left alone, the animals are quiet: one short call every one and a half to three minutes. A tap is answered at once, and a UFO alarms them
  const CALLS = ['cluck', 'squawk', 'coo', 'peep', 'moo']; let quietTill = rnd(20, 60), touched = -99;
  const sound = (name, volume) => {
    if (CALLS.includes(name) && !u && time - touched > 12) { if (time < quietTill) return; quietTill = time + rnd(90, 180); }
    if (api.sound) api.sound(name, volume);
  };

  // ----- Scripts: yield a number to wait seconds, or a function to wait until it is true -----
  const arrived = (...a) => { const end = time + 9; return () => time > end || a.every((x) => !x.busy); }; // nobody waits forever for somebody who is stuck
  const faceTo = (who, x, z) => { who.faceH = atan2(x - who.pos.x, z - who.pos.z); };
  const toCamera = (who, off = 0) => { who.faceH = off; };
  function* idleBits() { man.hold(); man.do('idle', man.stage === 1 ? 'smile' : man.stage === 2 ? 'bored' : 'sneak'); yield rnd(0.6, 1.4); }
  function* hopTo(to, into) { // in or out of the bucket
    const from = chad.pos.clone(); chad.goal = null; chad.tub = 'hop'; chad.jump(3.5, true);
    for (let k = 0; k < 1; k += step / 0.72) { chad.pos.lerpVectors(from, to, ease(k)); if (into && k > 0.55) chad.tub = 'in'; yield 0; }
    chad.pos.copy(to); chad.tub = into ? 'in' : false;
  }
  function* nap() { // his favourite game: hide in the bucket and have a rest
    man.go(-0.7, 0.4, 0.7); chad.go(TUB.x - 0.68, TUB.z + 0.4, 0.7); yield arrived(chad); faceTo(chad, TUB.x, TUB.z); yield 0.5;
    yield* hopTo(TUB, true); toCamera(chad, -0.15); puff(V(TUB.x, 0.6, TUB.z), 5, 'star'); chad.wob = 1; yield 1;
    faceTo(man, TUB.x, TUB.z); man.look = V(TUB.x, 0.7, TUB.z); if (man.stage === 1) man.do('wave', 'smile'); chad.doze = 1; yield 4.5; yield 1.5;
    chad.doze = 0; chad.startled = 1; chad.jump(1.7); yield 0.9; chad.startled = 0; chad.joy = 1; yield 1.1; chad.joy = 0; man.look = null;
    yield* hopTo(V(TUB.x - 0.8, 0, 0.75), false);
  }
  // Evenings at the campfire
  const toLog = function* (face) { man.hold(); man.do('idle', 'smile'); man.go(SEAT.x + 0.05, SEAT.z + 0.36, 0.8); yield arrived(man); man.goal = null; man.faceH = face; man.look = null; man.do('roast'); const a = man.pos.clone(); for (let k = 0; k < 1; k += step / 0.45) { man.pos.x = mix(a.x, SEAT.x, k); man.pos.z = mix(a.z, SEAT.z, k); man.seat = true; yield 0; } };
  const offLog = function* () { man.hold(); man.do('idle', 'smile'); const a = man.pos.clone(); for (let k = 0; k < 1; k += step / 0.4) { man.pos.z = mix(a.z, SEAT.z + 0.36, k); yield 0; } man.seat = false; };
  const gather = () => { if (!chad.seated) chad.go(-1.25, 1.05, 0.7); hens.forEach((b, i) => { b.eat = null; b.think = time + 14; if (!b.busy && i !== 1) b.go([-1.55, 0, -0.95, -1.65, -1.05][i], [0.35, 0, 0.6, 1.35, 1.45][i], 0.6); }); };
  function* guitar() {
    yield* toLog(0.3); man.hold('guitar'); man.do('strum', 'smile'); gather(); yield 0.8; 
    for (let r = 0; r < 3; r++) { sound('strum', 0.8); if (r === 1) { man.face = 'love'; chad.joy = 1; if (!chad.seated) toCamera(chad, 0); } for (let i = 0; i < 8; i++) { const p = man.world(0.1, 0.5, 0.4); bits.add('note', p.x + rnd(-0.1, 0.4), p.y, p.z, rnd(0.05, 0.3), rnd(0.3, 0.5), 0, 2.2, { g: 0, sway: 0.4, flat: true, size: rnd(0.8, 1.2) }); if (r) { const b = pick(hens); if (random() < 0.4 && !b.busy && !b.away) b.jump(1.3); } yield 0.6; } }
    chad.joy = 0; man.face = 'laugh'; yield 0.8; yield* offLog();
  }
  function* roast(share = true) {
    const raw = new THREE.Color(0xffffff), done = new THREE.Color(0xd9964a), seat = () => atan2(CAMP.x - SEAT.x, CAMP.z - SEAT.z) - 0.05;
    yield* toLog(seat()); man.marsh.visible = true; man.marsh.material.color.copy(raw); man.hold('stick'); man.do('roast', share ? 'care' : 'drool'); gather(); man.look = V(CAMP.x, 0.6, CAMP.z);
    for (let k = 0; k < 1; k += step / 6) { man.marsh.material.color.lerpColors(raw, done, k); man.items.stick.rotation.z += step * 1.2; if (random() < step * 3) flick(1); yield 0; }
    man.hold(); man.look = null; man.faceH = 0.35; man.do('munch', 'laugh'); man.talk = 1.8; yield 2.2;
    if (!share) { man.do('munch', 'drool'); man.talk = 2; yield 2.4; yield* offLog(); return; }
    for (let i = 0; i < 2; i++) { // a piece for Chad, then one for the others
      const b = i ? hens.find((q) => !q.away && !q.asleep) : chad; if (!b) break; const x = b.pos.x + (b.seated ? -0.3 : -0.28), z = b.pos.z + 0.3; faceTo(man, b.pos.x, b.pos.z); man.look = V(b.pos.x, 0.4, b.pos.z); man.do('toss', 'smile'); yield 0.6;
      const h = man.world(0.3, 0.5, 0.48), T = 0.75, m = { landed: false }; bits.add('marsh', h.x, h.y, h.z, (x - h.x) / T, (4.5 * T * T - h.y) / T, (z - h.z) / T, 5, m); const bit = bits.k.marsh.list.at(-1); yield T;
      sound('plop', 0.2); if (i) hens.forEach((q) => { q.eat = { x: x + rnd(-0.2, 0.2), z: z + rnd(-0.1, 0.2), until: time + 2.6 }; }); else b.eat = { x, z, until: time + 1.9 };
      man.do('roast', 'laugh'); yield 1.7; bit.gone = true; puff(V(x, 0.05, z), 4, 'star', 0.7); if (!i) { chad.joy = 1; chad.jump(1.9); voiceOf(chad); hearts(chad.pos, chad.height + 0.2); } yield 1.3; chad.joy = 0;
    }
    man.look = null; man.faceH = 0.35; man.do('munch', 'love'); man.talk = 1.2; yield 1.8; yield* offLog();
  }
  const kind = {
    nap, guitar, roast,
    *feed() {
      const x = clamp(chad.pos.x - 1.25, -1.7, 0.6); man.hold('bowl'); man.do('bowl', 'smile'); man.go(x, 0.35, 0.85); chad.go(x + 1.25, 0.85, 0.5); yield arrived(man, chad);
      man.faceH = 0.6; man.look = V(x + 1.1, 0, 0.9); yield 0.35; man.do('scatter', 'laugh'); sound('cluck', 0.7);
      for (let k = 0; k < 4; k++) {
        yield 0.62; const h = man.world(0.45, 0.2, 0.42);
        for (let i = 0; i < 16; i++) bits.add('grain', h.x, h.y, h.z, rnd(0.25, 1.25), rnd(0.2, 1.1), rnd(-0.1, 0.75), rnd(9, 14), { size: rnd(0.8, 1.4), feed: true });
        if (k === 0) [chad, ...hens].forEach((b, i) => { b.eat = { x: x + rnd(0.75, 1.6), z: rnd(0.55, 1.35), until: time + 8.5 - i * 0.3 }; if (chad.seated && i) b.eat = { x: i % 2 ? rnd(-0.45, -0.15) : rnd(1.1, 1.5), z: rnd(0.6, 1.4), until: b.eat.until }; });
        yield 0.63;
      }
      man.do('bowl', 'care'); yield 3; zoomTo = 0.25; yield 2.2; zoomTo = 0;
    },
    *water() { // fetches water at the milk can, fills the trough, and they come to drink
      if (farm.pieces.some((o) => (o.kind === 'can' || o.kind === 'trough') && (o.gone || o.held))) { yield* this.amble(); return; }
      man.hold(); man.do('idle', 'smile'); man.go(-2.35, -1.05, 0.95); yield arrived(man); faceTo(man, -2.9, -1.35); man.do('stoop', 'smile'); sound('plop', 0.4); yield 0.8;
      man.hold('can'); man.do('idle', 'smile'); man.go(0.45, -1.0, 0.85); yield arrived(man); man.faceH = 1.75; man.look = V(1.45, 0.2, -1.35); man.do('pour', 'care');
      hens.slice(0, 3).forEach((b, i) => { b.eat = { x: 1.05 + i * 0.4, z: -0.85, until: time + 7 }; });
      for (let i = 0; i < 34; i++) { const h = man.world(0.22, 0.3, 0.86); bits.add('drop', h.x + rnd(-0.03, 0.03), h.y, h.z, sin(man.h) * 0.3, 0, cos(man.h) * 0.3, 1.2, { splash: true }); yield 0.07; }
      man.do('idle', 'smile'); yield 1.2;
    },
    *worm() {
      man.hold('worm'); man.do('idle', 'smile'); chad.go(0.7, 0.8, 0.6); man.go(-0.2, 0.38, 0.85); yield arrived(man, chad); faceTo(man, chad.pos.x, chad.pos.z); faceTo(chad, man.pos.x, man.pos.z); man.look = V(chad.pos.x, 0.5, chad.pos.z); man.do('offer', 'wow'); yield 1.3;
      chad.jump(2.4); yield 0.28; man.hold(); man.face = 'laugh'; chad.joy = 1; puff(V(chad.pos.x, 0.5, chad.pos.z), 6, 'star'); yield 1.7; chad.joy = 0;
    },
    /** b: the bird that was petted again and again on the screen */
    *cuddle(b = chad) {
      man.hold(); man.do('idle', 'wow'); man.look = null; b.eat = null; b.want = 0; if (!b.seated) b.go(clamp(b.pos.x, -1.2, 1), clamp(b.pos.z, 0.3, 0.9), 0.6); yield 0.15; man.go((b.goal ? b.goal.x : b.pos.x) - 0.6, (b.goal ? b.goal.z : b.pos.z) - 0.02, 1); yield arrived(man, b); faceTo(man, b.pos.x, b.pos.z); man.do('lift', 'care'); b.jump(1.4); yield 0.35;
      pet = b; b.held = true; b.lift = 0; yield 0.6; man.faceH = 0.12; man.do('cuddle', 'love'); zoomTo = 1; b.joy = 1; sound(b.chad ? 'coo' : hens.indexOf(b) > 2 ? 'peep' : 'coo', 0.8); yield 0.7; 
      for (let i = 0; i < 12; i++) { hearts(man.pos, 1.75); if (i === 4) man.face = 'laugh'; if (i === 6) { man.face = 'love'; } yield 0.6; }
      if (b.seated) { faceTo(man, EGG.x, EGG.z); man.do('lift', 'smile'); zoomTo = 0; yield 0.3; b.lower = true; yield 0.6; letGo(); b.joy = 0; b.wob = 1; man.do('wave', 'laugh'); yield 1.6; return; }
      man.do('lift', 'smile'); man.at = 0; zoomTo = 0; yield 0.5; letGo(); b.pos.set(man.pos.x + 0.3, 0, man.pos.z + 0.42); b.y = 0.45; b.h = 0.6; b.joy = 0; man.do('wave', 'laugh'); b.go(b.pos.x + 0.9, 0.7, 0.9); b.think = time + 3; yield 1.6;
    },
    /** What he does most of the day: nothing. He stands there, looks around, and Chad and the hens do as they like. */
    *stand() {
      man.hold(); man.do('idle', 'smile'); free = true;
      for (let i = 0, n = 2 + floor3(random() * 3); i < n; i++) { man.faceH = rnd(-0.5, 0.7); man.look = pick([null, null, chad.root.position, (hens.find((b) => !b.away) || chad).root.position, V(rnd(-3, 4), 3.4, -4)]); if (random() < 0.12) { man.do('yawn', 'yawn'); yield 2.4; man.do('idle', 'smile'); } yield rnd(3.5, 6.5); }
      free = false;
    },
    *amble() { man.hold(); man.do('idle', 'smile'); free = true; man.go(rnd(-1.7, 0.4), rnd(-0.7, 0.5), 0.55); yield arrived(man); man.faceH = rnd(-0.3, 0.6); yield rnd(2, 4); free = false; },
    *lap() {
      if (chad.seated) { // too young to run: they rock together
        man.hold(); man.go(-0.55, 0.6, 0.8); yield arrived(man); faceTo(man, EGG.x, EGG.z); man.look = V(EGG.x, 0.4, EGG.z); 
        for (let i = 0; i < 4; i++) { man.do('wave', i % 2 ? 'smile' : 'laugh'); chad.wob = 1; chad.joy = 1; yield 0.9; } chad.joy = 0; return;
      }
      man.hold(); man.do('wave', 'laugh'); man.look = chad.root.position; yield* runLap(1.9); man.do('idle', 'smile'); },
    *parade() {
      if (chad.seated) { yield* this.lap(); return; }
      man.hold(); man.go(0.05, -0.1, 0.8); man.do('idle', 'smile'); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; man.do('wave', 'laugh'); yield* parade(0.85); man.do('idle', 'smile');
    },
    *fly() {
      if (!chad.flies) { yield* this.parade(); return; }
      man.hold(); man.go(0.05, 0.1, 0.8); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; man.do('wave', 'wow'); yield* flight(1.7); man.do('wave', 'laugh'); chad.joy = 1; yield 1.2; chad.joy = 0;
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
    *roast() { yield* roast(false); },
    nap,
    *rumble() { man.hold('spoon'); man.do('rub', 'hungry'); man.look = null; man.faceH = 0.35; yield 0.8; for (let i = 0; i < 6; i++) { man.shiver = 0.25; yield 0.35; } yield 1.2; },
    *book() { man.hold('book'); man.do('idle', 'bored'); man.go(chad.pos.x > 0.4 ? -0.75 : -1.5, 0.35, 0.6); yield arrived(man); man.faceH = 0.55; man.look = chad.root.position; man.do('read', 'sly'); yield 4.5; faceTo(chad, man.pos.x, man.pos.z); chad.startled = 1; yield 0.4; man.do('hide', 'smile'); man.look = V(2, 3, 2); yield 1.8; chad.startled = 0; chad.go(clamp(chad.pos.x + 0.9, -1, 2), chad.pos.z, 0.8); man.do('read', 'sly'); yield 1.8; },
    *drink() { man.hold('cup'); man.faceH = 0.4; man.look = null; man.do('drink', 'sip'); yield 3.4; man.do('idle', 'bored'); yield 1.6; },
    *stare() { man.hold('spoon'); man.do('stir', 'bored'); const x = chad.pos.x; man.go(clamp(x - 0.95, -2.4, 1), 0.45, 0.5); yield arrived(man); faceTo(man, chad.pos.x, chad.pos.z); man.look = chad.root.position; man.do('stir', 'drool'); zoomTo = 0.6; yield 0.8; yield 1.6; faceTo(chad, man.pos.x, man.pos.z); chad.startled = 1; yield 0.6; man.face = 'sly'; chad.go(clamp(x + 1, 0, 2.1), 0.7, 1.4); yield 1.6; chad.startled = 0; zoomTo = 0; man.look = null; },
    *stroll() { man.hold('spoon'); man.do('idle', 'bored'); man.go(rnd(-2.4, 0), rnd(-0.6, 0.6), 0.5); chad.go(rnd(-0.4, 1.9), rnd(0.2, 1.1), 0.55); yield arrived(man, chad); man.faceH = 0.2; yield 1; },
    *lap() { if (chad.seated) { yield* this.stare(); return; } man.look = chad.root.position; man.hold('spoon'); man.do('stir', 'sly'); yield* (chad.flies && random() < 0.5 ? flight(1.6) : runLap(1.7)); },
    *parade() { if (chad.seated) { yield* this.stare(); return; } man.hold('spoon'); man.go(0.05, -0.1, 0.6); man.do('idle', 'bored'); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; man.do('rub', 'drool'); yield* parade(0.85); }
  };
  const evil = {
    *chase() {
      if (chad.seated) { yield* this.siege(); return; }
      man.hold('pan', 'knife'); man.do('sneak', 'sneak'); man.look = chad.root.position; const side = chad.pos.x > 0 ? -1 : 1;
      man.go(clamp(chad.pos.x + side * 1.35, -2.6, 2.4), chad.pos.z - 0.1, 0.42 + st.chase * 0.25); yield arrived(man);
      faceTo(man, chad.pos.x, chad.pos.z); chad.startled = 1; faceTo(chad, man.pos.x, man.pos.z); chad.jump(2); yield 0.3; man.do('shout', 'rage'); shakeT = 0.4; feathers(chad, 6); sound('squawk', 0.7); hens.forEach((b) => b.jump(1.8)); yield 0.75;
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
      panic = false; chad.startled = 0; chad.sail = 0; man.goal = null; chad.go(chad.pos.x > 0 ? 1.7 : -1.2, 0.8, 1.6); man.do('idle', 'rage'); yield 1.2; man.do('shout', 'rage'); yield 1; man.do('idle', 'sneak'); yield 1.6;
    },
    *siege() { // Chad cannot run yet, so he hides in his shell while the cook sneaks around it
      man.hold('pan', 'knife'); man.do('sneak', 'sneak'); man.look = V(EGG.x, 0.4, EGG.z); man.go(-0.75, 0.5, 0.45 + st.chase * 0.25); yield arrived(man);
      faceTo(man, EGG.x, EGG.z); man.do('shout', 'rage'); shakeT = 0.3; chad.startled = 1; chad.wob = 1; feathers(chad, 4); sound('squawk', 0.6); hens.forEach((b) => b.jump(1.8)); yield 1;
      panic = true; man.do('sneak', 'sneak'); let a = atan2(man.pos.x - EGG.x, man.pos.z - EGG.z); const r = mix(1.25, 0.9, st.chase);
      for (let i = 0; i < 14; i++) { a -= 0.5; man.go(EGG.x + sin(a) * r, EGG.z + cos(a) * r * 0.9, 0.95); if (i % 5 === 2) { chad.wob = 0.7; feathers(chad, 1); } yield () => !man.goal || hypot(man.goal.x - man.pos.x, man.goal.z - man.pos.z) < 0.25; }
      yield arrived(man); panic = false; faceTo(man, EGG.x, EGG.z); man.do('idle', 'bored'); yield 1.6; man.do('shout', 'rage'); yield 1; man.go(-1.6, 0.2, 0.8); man.do('idle', 'sneak'); yield arrived(man); chad.startled = 0; chad.wob = 0.6; yield 1.8;
    },
    *sulk() { man.hold('pan', 'knife'); man.do('sneak', 'evilgrin'); man.go(2.2, -0.8, 0.6); yield arrived(man); man.faceH = 0.1; man.look = chad.root.position; yield 2.2; yield 1.2; }
  };
  let panic = false, step = 0;
  function* trip(dir) { // slapstick: he falls over his own feet
    man.goal = null; man.do('down', 'wow'); for (let k = 0; k < 1; k += step / 0.32) { man.down = ease(k); man.pos.x += sin(man.h) * step * 1.6; yield 0; } man.down = 1; puff(V(man.pos.x + sin(man.h) * 0.8, 0, man.pos.z + cos(man.h) * 0.8), 16, 'dust', 1.6); shakeT = 0.35; man.face = 'dizzy'; panic = false; chad.sail = 0; chad.go(...ring(atan2(chad.pos.x / 2.25, chad.pos.z / 0.95) + dir * 1.2), 1.8);
    for (let i = 0; i < 12; i++) { const a = i * 1.1; bits.add('star', man.pos.x + sin(man.h) * 1.25 + sin(a) * 0.3, 0.75, man.pos.z + cos(man.h) * 1.25 + cos(a) * 0.3, 0, 0.12, 0, 0.8, { g: 0, spin: 4, flat: true }); if (i === 5) { chad.startled = 0; faceTo(chad, man.pos.x, man.pos.z); chad.joy = 1; } yield 0.2; }
    chad.joy = 0; for (let k = 1; k > 0; k -= step / 0.6) { man.down = ease(k); yield 0; } man.down = 0;
  }
  const caughtActs = {
    *dance() { man.hold('key'); man.go(-0.95, 0.75, 1); man.do('idle', 'evilgrin'); yield arrived(man); man.faceH = 0.25; man.do('dance', 'evilgrin'); yield 3.6; },
    *key() { man.hold('key'); man.go(-0.7, 0.8, 0.8); man.do('idle', 'evilgrin'); yield arrived(man); man.faceH = 0.35; man.look = V(0.45, 0.6, 0.5); man.do('key', 'evilgrin'); yield 3; },
    *prowl() { man.hold('key'); man.look = V(0.45, 0.6, 0.45); man.do('sneak', 'evilgrin'); man.go(-0.6, -0.5, 0.7); yield arrived(man); man.go(1.5, -0.5, 0.7); yield arrived(man); man.go(1.65, 0.7, 0.7); yield arrived(man); man.faceH = -0.4; yield 1.4; man.go(-0.8, 1.45, 0.8); yield arrived(man); }
  };
  function* capture() { // the cage drops from above
    chad.held = false; man.hold('pan', 'knife'); man.do('chase', 'rage'); chad.go(0.45, 0.45, 2); man.go(-0.85, 0.6, 2); yield chad.seated ? 0.9 : arrived(chad); toCamera(chad, 0.2); cage.visible = true; cage.position.set(0.45, 0, 0.45); let v = 0; cageY = 5; while (cageY > 0) { v += 14 * step; cageY = max(0, cageY - v * step); yield 0; } puff(V(0.45, 0, 0.45), 26, 'dust', 1.8); shakeT = 0.45; sound('clang', 0.8); feathers(chad, 10); chad.squash = 1; caged = true; yield 0.8;
  }
  function* release() { let v = 0; caged = false; puff(V(0.45, 0.5, 0.45), 18, 'star'); chad.joy = 1; while (cageY < 7) { v += 9 * step; cageY += v * step; yield 0; } cage.visible = false; chad.jump(2.6); hearts(chad.pos, 1); yield 0.8; chad.joy = 0; }
  let caged = false;
  const SETS = { 1: [kind, ['stand', 'amble', 'stand', 'parade', 'amble', 'fly']], 2: [hungry, ['rumble', 'book', 'stare', 'drink', 'stroll', 'parade', 'book', 'lap']], 3: [evil, ['chase', 'chase', 'sulk']], 4: [caughtActs, ['dance', 'key', 'prowl']] };
  function* direct() {
    let last = '';
    if (st.caught && !caged) yield* capture(); if (!st.caught && caged) yield* release();
    if (!wishes && !st.caught && man.stage !== 3) { man.do('idle', man.stage === 1 ? 'smile' : 'bored'); man.go(-1.2, 0.35, 1); yield arrived(man); }
    let first = true;
    for (;;) {
      if (wishes) { const w = wishes; wishes = null; doing = w.name; yield* kind[w.name](w.b); doing = ''; man.look = null; man.faceH = undefined; first = false; yield* idleBits(); continue; }
      const [set, names] = SETS[st.caught ? 4 : st.stage]; let n = first && !st.caught ? names[0] : last !== 'nap' && set.nap && plays() && random() < 0.3 ? 'nap' : pick(names.filter((x) => x !== last)); if (campfire() && st.stage < 3 && !st.caught && random() < 0.6) n = last === 'roast' && set.guitar ? 'guitar' : last === 'guitar' || !set.guitar || random() < 0.5 ? 'roast' : 'guitar'; if (set[api.debug?.act]) n = api.debug.act;
      first = false; last = doing = n; yield* set[n](); man.look = null; man.faceH = undefined; yield* idleBits();
    }
  }
  let pet = null, free = false, doing = '', wishes = null; // free: Chad does what he likes. wishes: what the child asked for with a tap
  function letGo() { if (pet) { pet.held = pet.lower = false; pet.root.scale.setScalar(pet.scale); } pet = null; }
  /** The child wants something of him. He leaves what he is doing if it is nothing important, else it comes next. */
  function ask(name, b) {
    if (st.stage === 3 || st.caught || u || man.home || leaving || chad.asleep || st.still || doing === name) return false;
    wishes = { name, b }; if (['stand', 'amble', 'stroll', 'rumble', 'stare', 'drink', 'book'].includes(doing) || (name === 'cuddle' && ['feed', 'water'].includes(doing))) restart(); return true;
  }
  function restart() { letGo(); free = doing = ''; man.seat = false; panic = false; line = null; zoomTo = 0; if (chad) { chad.sail = 0; chad.held = chad.lower = chad.tub = false; chad.doze = 0; chad.joy = 0; chad.want = 0; chad.startled = 0; chad.goal = null; chad.faceH = undefined; } man.down = 0; man.goal = null; man.look = null; script = leaving ? goHome() : man.home || chad.asleep ? alone() : direct(); waitFor = 0; }

  // ----- A visitor from space: a big ship with lights, far out in the sky. It cruises, swoops down and beams up a hen or an egg,
  // then cruises on for a while. A tap on it sends it running, and the keeper fires a homing rocket when it is far away -----
  const saucer = group(), hull = group(turned([[0, -0.16], [0.3, -0.15], [0.52, -0.07], [0.86, 0.0], [0.88, 0.035], [0.52, 0.11], [0.36, 0.17], [0, 0.17]], 0xb9c4d8, 18), at(facet(new THREE.TorusGeometry(0.87, 0.035, 6, 20), 0x7d6fd0, { jitter: 0 }), 0, 0.015, 0, PI / 2), at(facet(new THREE.CylinderGeometry(0.2, 0.26, 0.07, 12), 0x6a5fb8, { jitter: 0 }), 0, -0.18, 0));
  const pilot = group(at(ball(0.13, 0.15, 0.12, 0x7fdc62, { detail: 2, jitter: 0.003 }), 0, 0.36, 0), at(ball(0.08, 0.1, 0.07, 0x7fdc62, { detail: 1 }), 0, 0.2, 0)); for (const x of [-1, 1]) pilot.add(at(ball(0.042, 0.06, 0.03, 0x17121e, { detail: 1, jitter: 0 }), x * 0.055, 0.37, 0.1, 0, 0, x * -0.35), rod([x * 0.05, 0.47, 0], [x * 0.09, 0.57, 0], 0.01, 0x7fdc62), at(smooth(0.022, 0xffd84d), x * 0.09, 0.585, 0));
  bake(hull, { ink: 0.018 }); bake(pilot, { ink: 0.01 }); const alive = toon(THREE.FrontSide); alive.emissive.set(0x3f7a30); const metal = toon(THREE.FrontSide); metal.emissive.set(0x1c2038); alive.fog = metal.fog = false; hull.traverse((o) => { if (o.isMesh && o.material === MAT.front) o.material = metal; }); pilot.traverse((o) => { if (o.isMesh && o.material === MAT.front) o.material = alive; }); 
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.38, 18, 10, 0, PI * 2, 0, PI / 2), soft(new THREE.MeshStandardMaterial({ color: 0xa5ecff, opacity: 0.34, roughness: 0.1 }))); at(dome, 0, 0.14, 0); dome.scale.y = 1.25;
  const lights = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * PI * 2, m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 1), new THREE.MeshBasicMaterial({ color: 0xffffff })); return at(m, sin(a) * 0.68, -0.055, cos(a) * 0.68); }), SHIP = 2.7; // how big it is; everything about it is measured for a size of 0.72
  const aura = halo(0, 0, 0, 1, 1, 0x9fe8ff), under = halo(0, 0, 0, 1, 1, 0xfff0a0), bubble = group(...[[0.13, THREE.FrontSide, 0x8df3ff], [0.34, THREE.BackSide, 0x5cc8ff]].map(([opacity, side, color], i) => new THREE.Mesh(new THREE.IcosahedronGeometry(i ? 1.06 : 1, 2), new THREE.MeshBasicMaterial({ color, side, transparent: true, opacity, depthWrite: false, fog: false, toneMapped: false })))); bubble.visible = false; scene.add(bubble); [aura, under].forEach((o) => { o.visible = false; }); lights.forEach((m) => { m.scale.setScalar(1.5); m.material.fog = false; m.material.toneMapped = false; });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.62, 1, 18, 1, true).translate(0, -0.5, 0), soft(new THREE.MeshBasicMaterial({ color: 0xa8ffcf, opacity: 0.4, side: THREE.DoubleSide, fog: false })));
  const pool = new THREE.Mesh(new THREE.CircleGeometry(0.64, 20).rotateX(-PI / 2), soft(new THREE.MeshBasicMaterial({ color: 0xd4ffe4, opacity: 0.5, fog: false })));
  saucer.add(hull, pilot, dome, ...lights); saucer.scale.setScalar(SHIP); [saucer, beam, pool].forEach((o) => { o.visible = false; scene.add(o); }); saucer.traverse((o) => { o.frustumCulled = false; });
  let u = null; const guest = { s: null, w: 0 }, show = { s: null, w: 0 }; let nextVisit = api.debug?.visit ?? rnd(12, 30); // counts only while the app says a visit is due
  function run(r, dt) { let guard = 0; if (typeof r.w === 'number') r.w -= dt; while (r.s && guard++ < 4 && (typeof r.w === 'function' ? r.w() : r.w <= 0)) { const n = r.s.next(); if (n.done) { r.s = null; break; } r.w = n.value ?? 0; if (r.w === 0) break; } }
  const shipOut = () => { [saucer, beam, pool, aura, under, bubble].forEach((o) => { o.visible = false; }); };
  /** Steers to a place: it has weight, so it leans into every turn. Stops early when the kid taps it (unless free). */
  function* fly(x, y, z, secs, free, pull = 1.5) { u.to.set(x, y, z); u.pull = pull; for (let k = 0; k < secs; k += step * (free ? 1 : u.fast)) { if (!free && (u.alert || u.age > u.until)) return; yield 0; } }
  /** Long curves over the hills, from one side to the other, with all lights on */
  function* cruise(turns, pull) { for (let i = 0; i < turns && !u.alert; i++) { u.side *= -1; yield* fly(u.side * rnd(3, 11), rnd(4.6, 11), rnd(-46, -26), rnd(2.2, 3.6), false, pull); } }
  // What it can take: hens and everything loose on the farm. Not the farmer, not Chad, and not what the farmer lives in or sits at.
  const LOOSE = ['tree', 'pine', 'pumpkin', 'can', 'trough'], falling = []; let gone = null, nextBack = 2.5;
  const things = [...hens.map((b, i) => ({ id: `hen${i}`, b })), ...farm.pieces.filter((o) => LOOSE.includes(o.kind)).map((o) => ({ id: o.id, o }))];
  const isGone = (t) => (t.b ? t.b.stolen : t.o.gone);
  const homeOf = (t) => (t.o ? t.o.home : V(t.b.home.x, 0, t.b.home.z));
  /** Holds something in the air: up is how much of the way it went, for the size and the turning */
  function hang(t, x, y, z, small, turn) {
    if (t.b) { const b = t.b; b.held = true; b.root.position.set(x, y, z); b.root.rotation.set(sin(turn * 1.7) * 0.2, b.h + turn, sin(turn * 2) * 0.2); b.root.scale.setScalar(b.scale * small); return; }
    const o = t.o; o.held = true; o.small = small; o.g.position.set(x, y, z); o.g.rotation.z = o.turn + sin(turn * 2) * 0.16; o.g.scale.setScalar(o.size * small);
  }
  /** Back on the ground, as if nothing had happened */
  function put(t, x, z) {
    if (t.b) { const b = t.b; b.held = b.stolen = false; b.away = 0; b.flap = 0; b.y = 0; b.root.visible = true; b.root.scale.setScalar(b.scale); b.root.rotation.set(0, b.h, 0); b.pos.set(x, 0, z); b.think = time + 3; return; }
    const o = t.o; o.held = o.gone = false; o.small = 1; o.g.visible = true; o.g.position.copy(o.home); o.g.rotation.z = o.turn; o.g.scale.setScalar(o.size);
  }
  function remove(t) {
    if (t.b) { const b = t.b; b.held = false; b.stolen = true; b.away = 1e9; b.flap = 0; b.y = 0; b.asleep = false; b.eat = b.goal = null; b.root.visible = false; b.root.scale.setScalar(b.scale); b.pos.set(-6, 0, 0.4); return; }
    const o = t.o; o.held = false; o.gone = true; o.small = 1; o.g.visible = false; o.g.position.copy(o.home); o.g.scale.setScalar(o.size);
  }
  /** Sinks slowly to its place, like a feather */
  function sink(t, from, secs) { const h = u && u.thing === t && t.b ? u.spot : homeOf(t); falling.push({ t, from: from.clone(), to: V(h.x, t.o ? t.o.home.y : 0, h.z), small: t.small || 1, k: 0, secs }); if (t.b) { t.b.stolen = false; t.b.away = 0; t.b.held = true; t.b.flap = 1; t.b.root.visible = true; } else { t.o.gone = false; t.o.held = true; t.o.g.visible = true; } }
  function sinking(dt) {
    for (let i = falling.length - 1; i >= 0; i--) {
      const f = falling[i]; f.k = min(1, f.k + dt / f.secs); const k = f.k, e = k * k * (3 - 2 * k), sway = sin(k * 14) * 0.35 * (1 - k);
      if (random() < dt * 14) lit1({ x: mix(f.from.x, f.to.x, e) + rnd(-0.4, 0.4), y: mix(f.from.y, f.to.y, k) + rnd(0, 0.8), z: mix(f.from.z, f.to.z, e) + 0.3, vx: rnd(-0.2, 0.2), vy: rnd(0, 0.4), vz: 0, life: rnd(0.5, 0.9), size: 0.8, c: pick([0xffe066, 0xfff6d0, 0x9fe8ff]), g: 0.2, near: true });
      hang(f.t, mix(f.from.x, f.to.x, e) + sway, mix(f.from.y, f.to.y, k), mix(f.from.z, f.to.z, e), mix(f.small, 1, e), sin(k * 9) * (1 - k) * 0.8);
      if (k === 1) { falling.splice(i, 1); put(f.t, f.to.x, f.to.z); puff(V(f.to.x, f.to.y + 0.15, f.to.z + 0.2), 9, 'dust', 0.9); sound('plop', 0.5); if (f.t.b) { voiceOf(f.t.b); f.t.b.jump(1.6); feathers(f.t.b, 3); } else { f.t.o.busy = 1.2; f.t.o.puff.kick(-1.6); f.t.o.swing.kick(0.5); } }
    }
  }
  /** The app tells what is up there. What is missing in the list comes down again. */
  function setGone(list, atOnce) {
    if (!list) return; const first = gone === null; gone = list;
    for (const t of things) { const want = list.includes(t.id); if (falling.some((f) => f.t === t) || (u && (u.thing === t || u.aboard === t))) continue; if (want && !isGone(t)) remove(t); else if (!want && isGone(t)) { if (first || atOnce) { const h = homeOf(t); put(t, h.x, h.z); } else { t.small = 0.5; sink(t, homeOf(t).setY ? V(homeOf(t).x + rnd(-1, 1), 6.5, homeOf(t).z) : homeOf(t), 4); sound('sparkle', 0.6); } } }
  }
  /** Kind of a thing, for its picture: thing-<kind> in the theme folder */
  const kindOf = (id) => ({ hen1: 'roo', hen3: 'chick', hen4: 'chick' })[id] || id.replace(/\d+$/, '');
  /** The saucer appears behind the hills */
  function ship(side, more) {
    u = { pos: V(side * 17, 9, -36), vel: V(), to: V(side * 5, 7, -24), pull: 0.9, side, alert: false, seen: false, hit: false, hits: 0, safe: 0, won: false, wob: 0, beam: 0, lift: 0, thing: null, aboard: null, fast: 2.3, shield: false, zig: V(), turn: 0, jink: 0, next: 1, trail: [], until: 1e9, spot: null, gone: false, age: 0, ...more };
    saucer.visible = aura.visible = under.visible = true; sound('ufo', 0.8); return u;
  }
  // OMEN: so many seconds before it comes the music changes
  const ROAM = api.debug?.roam ?? 45, TAKE = 15, FLEE = 20, OMEN = 15, HITS = 3, SHIELD = 3; // looking for something, pulling it up, getting away; how many taps drive it off, and how long nothing can hurt it after a hit
  const seenOn = (t) => { cam.updateMatrixWorld(); const p = (t.b ? t.b.root.position : t.o.home), [x] = where(p); return x > W * 0.06 && x < W * 0.94 && p.z > -6; };
  function* visit() {
    const side = random() < 0.65 ? 1 : -1;
    const mine = ship(side); yield* fly(side * 5, 7, -24, 3.2, false, 0.9); u.seen = true; st.ufo = false; api.visit?.(); script = watch(); waitFor = 0;
    u.until = u.age + ROAM; while (!u.alert && u.age < u.until) yield* cruise(1); u.until = 1e9;
    const free = things.filter((t) => !isGone(t) && !falling.some((f) => f.t === t) && !(t.b && (t.b.asleep || t.b.held))), here = free.filter(seenOn), t = free.find((x) => x.id === api.debug?.loot) || (here.length ? pick(here) : free.length ? pick(free) : null);
    if (!u.alert && t) { // comes down: fifteen seconds to pull something up
      const start = u.age, b = t.b; u.thing = t; if (b) { b.goal = null; b.eat = null; b.want = 0; b.pos.x = clamp(b.pos.x, -2.6, 2); }
      const spot = u.spot = (b ? b.pos : t.o.home).clone(); if (b) spot.y = 0; sound('ufo', 0.9); yield* fly(spot.x * 0.5 + side * 0.4, 4.7, -7.5, 3.4, false, 1.7); gust = max(gust, 4);
      if (!u.alert) {
        sound('beam', 0.8); for (let k = 0; k < 1 && !u.alert; k += step / 0.5) { u.beam = k; yield 0; } u.beam = 1;
        if (!u.alert) { u.lifting = true; if (b) { b.held = true; b.startled = 1; b.flap = 1; feathers(b, 4); sound('squawk', 0.5); } else { sound('rustle', 0.5); farm.apples.forEach((a) => { if (a.tr === t.o && a.state === 'on') { a.state = 'wait'; a.t = rnd(0, 2); } }); } }
        const secs = TAKE - (u.age - start); for (let k = 0, hum = 0; k < 1 && !u.alert; k += step / secs) { u.lift = ease(k); if (b && random() < step * 3) feathers(b, 1); if ((hum += step) > 3) { hum = 0; sound('beam', 0.5); } yield 0; }
      }
      if (!u.alert) { u.thing = null; u.lifting = false; u.lift = 0; remove(t); u.aboard = t; puff(V(u.pos.x, u.pos.y - 1, u.pos.z), 8, 'star'); sound('sparkle', 0.4); while (u.beam > 0) { u.beam = max(0, u.beam - step * 3); yield 0; } u.spot = null; }
    }
    if (!u.alert) { u.until = u.age + FLEE; if (u.aboard) u.happy = 1; while (!u.alert && u.age < u.until) yield* cruise(1, 1.25); } // away over the hills with it, and it can still be hit
    if (!u.alert) { // got away: only now it is lost
      u.gone = true; const id = u.aboard?.id; u.aboard = null; if (id) api.took?.(id); yield 0.6; sound('zip', 0.8); yield* fly(side * -26, 13, -34, 2.2, true, 1.8);
    } else {
      u.beam = 0; u.wob = 0.6; u.happy = 0; if (u.aboard) { t.small = 0.45; u.aboard = null; sink(t, u.pos, 4.5); } else if (u.lifting) { const p = t.b ? t.b.root.position : t.o.g.position; t.small = mix(1, 0.45, u.lift); sink(t, p, max(0.7, 3.4 * u.lift)); if (t.b) feathers(t.b, 6); } u.lifting = false; u.thing = null;
      sound('zip', 0.6); u.side = u.pos.x > man.pos.x ? 1 : -1; yield* fly(u.side * 4.6, 7.2, -25, 1.6, true, 2.4); // far away, where it feels safe
      for (let w = 0; !u.hit && w < 16; w += step) { const t = u.age; u.to.set(u.side * (stinger ? 3 + sin(t * 3.4) * 2.6 : 3.6 + sin(t * 0.9) * 1.2), stinger ? 6 + sin(t * 5) * 1.7 : 6.8, -24); u.pull = stinger ? 3 : 1.7; yield 0; }
      if (!u.hit) struck(); u.gone = true; u.smoke = 1; sound('panic', 0.8); const x = u.pos.x, d = x > 0 ? 1 : -1;
      yield* fly(x - d * 1.6, u.pos.y - 1.2, -25, 0.6, true, 3.4); yield* fly(x + d * 1.2, u.pos.y + 0.5, -27, 0.7, true, 3.4); yield* fly(d * 26, 7.5, -38, 2.6, true, 1.3);
    }
    if (u === mine) endVisit();
  }
  /** An important task was approved: it brings back what that task was for (st.back). Nobody can hit it now. */
  const owed = () => things.find((t) => st.back.includes(t.id) && isGone(t));
  function* bringBack() {
    const side = random() < 0.65 ? 1 : -1, mine = ship(side, { friend: true, fast: 1 }); yield* fly(side * 5, 7, -24, 3.2, true, 0.9); u.seen = true; script = watch(); waitFor = 0; yield* fly(side * -3, 7, -22, 1.8, true, 1.1);
    for (let t; (t = owed());) {
      const b = t.b, spot = u.spot = homeOf(t).clone(); spot.y = 0; if (b) spot.x = clamp(spot.x, -2.6, 2); yield* fly(spot.x * 0.5 + side * 0.4, 4.7, -7.5, 3.2, true, 1.7);
      sound('beam', 0.8); for (let k = 0; k < 1; k += step / 0.5) { u.beam = k; yield 0; } u.beam = 1; u.lift = 1; u.thing = t; u.lifting = true;
      if (b) { b.stolen = false; b.held = true; b.away = 0; b.flap = 1; b.root.visible = true; } else { t.o.gone = false; t.o.held = true; t.o.g.visible = true; }
      for (let k = 0, hum = 0; k < 1; k += step / 5) { u.lift = 1 - ease(k); if (b && random() < step * 3) feathers(b, 1); if ((hum += step) > 2.5) { hum = 0; sound('beam', 0.5); } yield 0; }
      u.lifting = false; u.thing = null; u.lift = 0; put(t, spot.x, spot.z); puff(V(spot.x, 0.15, spot.z + 0.2), 9, 'dust', 0.9); puff(V(spot.x, 0.8, spot.z + 0.3), 10, 'star'); sound('plop', 0.5); sound('sparkle', 0.7);
      if (b) { voiceOf(b); b.jump(2); feathers(b, 3); hearts(b.pos, b.height + 0.15); } else { t.o.busy = 1.2; t.o.puff.kick(-1.6); t.o.swing.kick(0.5); } if (!caged && !chad.asleep) chad.jump(2.2);
      api.returned?.(t.id); while (u.beam > 0) { u.beam = max(0, u.beam - step * 3); yield 0; } u.spot = null; yield 0.4;
    }
    u.happy = 1; yield* fly(side * 3, 6.6, -18, 1.6, true, 1.5); u.gone = true; sound('zip', 0.8); yield* fly(side * -26, 13, -34, 2.2, true, 1.8); if (u === mine) endVisit();
  }
  function endVisit() { const fought = u && u.alert; shipOut(); u = null; nextVisit = api.debug?.visit ?? rnd(12, 30); birds().forEach((b) => { b.gaze = 0; b.startled = 0; }); if (!fought) restart(); }
  // Nobody asked him to do anything: everyone just stares
  function* watch() {
    calm(); man.hold(); man.do('gaze', 'wow'); man.look = u.pos; let moved = false, next = time + 6;
    while (u && !u.gone) {
      if (u.spot && !moved && abs(man.pos.x - u.spot.x) < 1.2) { moved = true; man.do('idle', 'wow'); man.go(u.spot.x + (u.spot.x > -0.9 ? -1.6 : 1.6), 0.35, 1.2); yield arrived(man); man.do('gaze', 'wow'); }
      else if (time > next && !u.spot) { next = time + rnd(5, 9); const r = random(); if (r < 0.45) { man.do('idle', 'wow'); man.go(rnd(-1.6, 0.8), rnd(-0.4, 0.5), 1); yield arrived(man); } else if (r < 0.75) { man.do('wave', u.friend ? 'laugh' : 'rage'); for (let k = 0; k < 1.6 && u && !u.spot; k += step) { faceTo(man, u.pos.x, u.pos.z); yield 0; } } if (!u) break; man.do('gaze', 'wow'); }
      if (u) faceTo(man, u.pos.x, u.pos.z); yield 0;
    } man.do('idle', 'wow'); man.look = null; yield 6;
  }
  function calm() { letGo(); panic = false; zoomTo = 0; chad.held = chad.lower = false; chad.doze = 0; chad.joy = 0; chad.want = 0; chad.goal = null; man.down = 0; man.goal = null; man.shiver = 0; }
  // The rocket climbs out of the tube, turns after the ship and does not let go. What it brings home falls into the chest.
  let stinger = null, gift = null; const rocket = bake(group(rod([0, 0, -0.3], [0, 0, 0.26], 0.075, 0xf2f2f6), rodTaper([0, 0, 0.26], [0, 0, 0.5], 0.075, 0.005, 0xf0483c), at(box(0.34, 0.02, 0.14, 0xf0483c), 0, 0, -0.26), at(box(0.02, 0.34, 0.14, 0xf0483c), 0, 0, -0.26)), { ink: 0.014 }), burn = halo(0, 0, 0, 1, 1, 0xffa040); rocket.visible = burn.visible = false; scene.add(rocket);
  function fire(from) { stinger = { pos: from.clone(), vel: V(u.side * 4, 4.4, -1.5), t: 0 }; }
  function struck() {
    if (!u || u.hit) return; u.hit = true; u.wob = 1.6; stinger = null; rocket.visible = burn.visible = false; shakeT = 0.3; spark = 1; impact(3); slow2 = 0.35; sound('blast', 1); const { x, y, z } = u.pos;
    for (let i = 0; i < 150; i++) { const w = 1 - (2 * (i + 0.5)) / 150, q = sqrt(1 - w * w), f = i * 2.39996, v = rnd(3, 11); lit1({ x, y, z: z + 1.5, vx: q * cos(f) * v, vy: w * v, vz: q * sin(f) * v * 0.4, life: rnd(0.8, 1.8), size: rnd(1.3, 2.8), c: pick([0xffe066, 0xff9a3c, 0xfff6d0, 0xff6a4a]), g: 0.8, twinkle: i % 3 === 0, near: true }); }
    for (let i = 0; i < 12; i++) bits.add('dust', x + rnd(-1.4, 1.4), y + rnd(-0.7, 0.7), z + 1.6, rnd(-1.4, 1.4), rnd(-0.5, 1), 0, rnd(1, 1.8), { g: -0.2, size: 3.4, grow: 1.4 });
    gift = { from: V(x, y - 0.6, z + 1), k: 0 };
  }
  function won() { if (!u || !u.won) { if (u) u.won = true; api.won?.(); } }
  function flyThings(dt) {
    if (stinger && u && !u.hit) {
      const r = stinger; r.t += dt; tA.copy(u.pos).sub(r.pos); const far = tA.length(), speed = mix(6, 17, min(1, r.t / 0.9)); tA.multiplyScalar(speed / max(far, 0.01)); tA.x += sin(r.t * 5) * 3.4 * clamp((far - 5) / 10); tA.y += cos(r.t * 4) * 2.4 * clamp((far - 5) / 10); r.vel.lerp(tA, 1 - Math.exp(-dt * mix(0.8, 7, clamp((r.t - 0.35) / 1.3)))); r.pos.addScaledVector(r.vel, dt);
      rocket.visible = burn.visible = true; const size = 1 + clamp(-r.pos.z / 16) * 1.6; rocket.position.copy(r.pos); rocket.scale.setScalar(size); rocket.lookAt(tB.copy(r.pos).add(r.vel)); tB.copy(r.vel).normalize().multiplyScalar(-0.45 * size).add(r.pos); burn.position.copy(tB); burn.quaternion.copy(cam.quaternion); burn.scale.setScalar(size * rnd(1.3, 1.8)); burn.material.opacity = 0.95;
      bits.add('dust', tB.x, tB.y, tB.z, rnd(-0.2, 0.2), rnd(-0.1, 0.2), 0, rnd(1.2, 2), { g: -0.05, size: 0.8 * size, grow: 1 }); for (let i = 0; i < 2; i++) lit1({ x: tB.x, y: tB.y, z: tB.z, vx: rnd(-0.5, 0.5), vy: rnd(-0.5, 0.5), vz: rnd(0, 1), life: 0.3, size: 0.7, c: 0xffc060, near: true });
      if (far < speed * dt + 1.4 || r.t > 4.5) struck();
    } else if (stinger) { stinger = null; rocket.visible = burn.visible = false; }
    if (gift) { // a piece of a gem, it stops over the chest
      const g = gift; g.k = min(1, g.k + dt / 1.9); const e = g.k * g.k * (1.6 - 0.6 * g.k), x = mix(g.from.x, 2.75, e), y = mix(g.from.y, 1.15, e) + sin(g.k * PI) * 1.3, z = mix(g.from.z, 1.3, e);
      for (let i = 0; i < 3; i++) lit1({ x: x + rnd(-0.06, 0.06), y: y + rnd(-0.06, 0.06), z, vx: rnd(-0.4, 0.4), vy: rnd(-0.1, 0.6), vz: 0, life: rnd(0.4, 0.8), size: mix(2, 1, e), c: pick([0x38bdf5, 0xe6fdff, 0x8df3ff]), g: 0.4, near: true });
      if (g.k === 1) { gift = null; puff(V(2.75, 1.15, 1.4), 14, 'star'); sound('sparkle', 0.8); won(); }
    }
  }
  const aimAt = () => { man.faceH = u.side * 1.85; man.look = u.pos; man.aimUp = damp(man.aimUp, 0.72 + sin(time * 2.3) * 0.05, 9, step); }; // from the side, so everybody sees what is on his shoulder. The rocket finds its way anyway
  const DOWN = V(0, -1, 0);
  function* aiming(secs, until) { for (let k = 0; k < secs && u && !(until && until()); k += step) { aimAt(); yield 0; } }
  function* fight() {
    calm(); birds().forEach((b) => { b.goal = null; }); man.hold(); man.do('idle', 'rage'); man.look = u.pos; faceTo(man, u.pos.x, u.pos.z); yield 0.9; alarm.n = 0; sound('pump', 0.7); // three marks are up: enough!
    man.go(clamp(man.pos.x, -1.5, 0.7), 0.2, 2.8); yield arrived(man); man.hold('tube'); man.do('aim', 'rage'); sound('thock', 0.5);
    yield* aiming(6, () => u.hit || u.pos.z < -19); for (let i = 0; i < 4 && u && !u.hit; i++) { sound('lock', i === 3 ? 0.9 : 0.6); u.lock = i + 1; yield* aiming(i === 3 ? 0.55 : 0.32); }
    if (u && !u.hit) {
      man.items.tube.updateWorldMatrix(true, false); const m = man.items.tube.localToWorld(V(0, 0, 0.72)), back = man.items.tube.localToWorld(V(0, 0, -0.7)); man.kick = 1; shakeT = 0.25; sound('missile'); fire(m); bits.add('star', m.x, m.y, m.z, 0, 0, 0, 0.22, { g: 0, size: 3, flat: true });
      for (let k = 0; k < 14; k++) bits.add('dust', back.x, back.y, back.z, rnd(-0.7, 0.7) + (back.x - m.x) * 1.5, rnd(-0.6, 0.5), rnd(0.2, 1.4), rnd(0.8, 1.5), { g: -0.2, size: 1.3, grow: 1.6 });
      yield* aiming(6, () => u.hit);
    }
    man.hold('tube'); man.faceH = 0.2; man.look = null; man.do('cheer', man.stage === 3 ? 'evilgrin' : 'laugh'); if (!caged) chad.jump(2.4); hens.forEach((b) => { if (!b.away && !b.y) { b.jump(rnd(1.6, 2.4)); b.joy = 1; } }); chad.joy = 1; sound('cluck'); yield 2.1;
    man.hold(); man.do(man.stage === 3 ? 'rub' : 'dance', man.stage === 3 ? 'evilgrin' : 'laugh'); yield 2.2; while (u) yield 0;
    birds().forEach((b) => { b.joy = 0; }); restart();
  }
  // ----- What a hit feels like: the picture stands still for a moment, the ship flashes white, then red, gets dented and is
  // knocked away from the finger, the camera jolts, blocks fly off. Then everything goes on, after the last hit in slow motion.
  const skins = []; saucer.traverse((o) => { if (o.isMesh) skins.push([o, o.material]); });
  const [WHITE, RED] = [0xffffff, 0xff4838].map((color) => new THREE.MeshBasicMaterial({ color, fog: false, toneMapped: false })), dent = new Spring(260, 9), hurt = { t: 0, c: '' };
  function impact(force) { stop = [0.09, 0.11, 0.17][force - 1]; jolt = [0.6, 0.72, 1][force - 1]; hurt.t = stop + 0.18; dent.kick(5 + force * 2); if (force === 3) slow2 = 0.5; }
  function hurting(dt) {
    hurt.t = max(0, hurt.t - dt); const c = !hurt.t ? '' : hurt.t > 0.13 ? 'white' : 'red'; if (c !== hurt.c && !FLAT) skins.forEach(([o, m]) => { o.material = c ? (c === 'white' ? WHITE : RED) : m; }); hurt.c = c;
    const d = clamp(dent.step(dt), -0.3, 0.3); saucer.scale.set(SHIP * (1 + d), SHIP * (1 - d), SHIP * (1 + d));
  }
  /** Where a finger may touch: the ship and a good ring around it, and where it was a moment ago, because fingers are slower than eyes */
  function reach(p) { const [x, y] = where(p), k = scaleOf(p) * SHIP; return [x, y - k * 0.12, max(28, k * (FLAT ? 1.02 : 0.88) + 5), max(22, k * (FLAT ? 0.6 : 0.45) + 5)]; }
  const touches = (x, y) => [u.pos, ...u.trail.map((q) => q.p)].some((p) => { const [a, b, w, h] = reach(p); return hypot((x - a) / w, (y - b) / h) < 1; });
  /** A finger beside it: away from there, before the next one comes */
  function dodge(x, y) {
    const [a, b] = where(u.pos), k = scaleOf(u.pos), dx = a - x, dy = b - y; if (hypot(dx, dy) > max(150, W * 0.3)) return;
    const right = a < W * 0.25 ? 1 : a > W * 0.75 ? -1 : random() < 0.7 ? Math.sign(dx) || 1 : -Math.sign(dx) || 1; jink(right * rnd(0.35, 0.8) * W / k, (dy > 0 ? -1 : 1) * rnd(1.2, 4));
  }
  function jink(dx, dy, secs = rnd(0.28, 0.5)) { u.zig.set(u.pos.x + dx, clamp(u.pos.y + dy, 3.8, 12), u.spot ? u.to.z : clamp(u.pos.z + rnd(-8, 8), -46, -25)); u.turn = secs; u.jink = secs; }
  /** x, y in css pixels, or nothing for a sure hit. Every one costs it a third of its lights and makes it 30 % faster. The third is too much for it. */
  function ufoTap(x, y) {
    if (!u || u.friend || !u.seen || u.alert || u.gone) return 0; if (x !== undefined) cam.updateMatrixWorld(); if (x !== undefined && !touches(x, y)) { dodge(x, y); return 0; } if (u.age < u.safe) { if (clock - (u.ping ?? -9) > 0.15) { u.ping = clock; sound('tink', 0.3); } return -1; }
    u.hits++; u.fast *= 1.3; u.safe = u.age + SHIELD; u.turn = 0.35; u.wob = 1.5; const n = u.hits, [cx] = where(u.pos), away = x === undefined || abs(x - cx) < 4 ? (random() < 0.5 ? -1 : 1) : Math.sign(cx - x); impact(n); sound(`hit/${n}`, 1);
    u.vel.x += away * rnd(4, 5.5); u.vel.y += rnd(1.5, 3); if (!u.thing) u.to.x = (u.pos.x > 0 ? -1 : 1) * rnd(2.5, 5); const at1 = V(u.pos.x - away * 0.5, u.pos.y, u.pos.z + 1.5);
    for (let i = 0; i < 26 + n * 10; i++) { const a = rnd(0, PI * 2), v = rnd(2, 6 + n); lit1({ x: at1.x, y: at1.y, z: at1.z, vx: cos(a) * v, vy: sin(a) * v, vz: 0, life: rnd(0.3, 0.8), size: rnd(0.8, 1.7), c: pick([0xffe066, 0xff9a3c, 0xfff6d0]), g: 1.6, near: true }); }
    for (let i = 0; i < 6 + n * 4; i++) bits.add('chip', at1.x, at1.y, at1.z, away * rnd(-3, 1) + rnd(-1.5, 1.5), rnd(1, 5), rnd(0, 1.5), rnd(0.8, 1.4), { g: 8, size: rnd(1.2, 2.8) });
    alarm.n = n; alarm.pop.kick(9); if (n >= HITS) { u.alert = true; script = fight(); waitFor = 0; } return n;
  }
  // One exclamation mark over the farmer's head for every hit
  const alarm = { n: 0, pop: new Spring(170, 9), at: V() }, marks = [0, 1, 2].map(() => { const m = group(rodTaper([0, 0.1, 0], [0, 0.34, 0], 0.03, 0.062, 0xff4a3a), at(ball(0.042, 0.042, 0.042, 0xff4a3a, { detail: 1 }), 0, 0, 0)); bake(m, { ink: 0.02 }); m.traverse((o) => { if (o.material && o.material.emissive) { o.material = o.material.clone(); o.material.emissive.set(0xff3020); o.material.emissiveIntensity = 0.7; } }); m.visible = false; scene.add(m); return m; });
  function alarms(dt) {
    if (!u || u.gone) alarm.n = 0; const y = alarm.pop.step(dt); alarm.at.set(man.root.position.x, man.root.position.y + 2.4 + max(0, y) * 0.5, man.root.position.z + 0.1);
    marks.forEach((m, i) => { m.visible = i < alarm.n && !FLAT; if (m.visible) { m.position.copy(alarm.at); m.position.x += (i - (alarm.n - 1) / 2) * 0.27; m.rotation.z = -(i - (alarm.n - 1) / 2) * 0.16; m.scale.setScalar(1.5 * (1 + y)); } });
  }
  function visitor(dt) {
    if (u) {
      u.age += dt; const t = u.age, w = u.wob, v = u.vel, h = min(dt, 0.05); let k = u.pull * (u.alert || u.gone ? 1 : u.fast); u.wob = damp(u.wob, u.gone && u.smoke ? 1 : 0, 2.2, dt);
      u.shield = t < u.safe && !u.alert && !u.gone; if (u.shield) { // hit, and now it darts about; all over the sky
        if ((u.turn -= dt) < 0) { u.turn = rnd(0.25, 0.5); const near3 = u.spot ? 0.5 : 1; u.zig.set((random() < 0.8 ? (u.pos.x > 0 ? -1 : 1) : Math.sign(u.pos.x)) * rnd(5, 14) * near3, u.spot ? rnd(3.6, 6.4) : rnd(3.8, 12), u.spot ? u.to.z : rnd(-46, -25)); }
      }
      else if (u.seen && !u.alert && !u.gone && !u.friend) { // never in a straight line for long: feints, sudden stops, other heights
        u.jink -= dt; if ((u.next -= dt) < 0) { u.next = rnd(0.18, 0.42); if (random() < 0.12) { v.multiplyScalar(0.15); jink(0, 0, 0.18); } else jink((random() < 0.6 ? -Math.sign(v.x) || 1 : Math.sign(v.x) || 1) * rnd(0.3, 0.75) * W / scaleOf(u.pos), rnd(-4, 4)); }
      }
      const to = u.shield || u.jink > 0 ? u.zig : u.to; if (u.shield || u.jink > 0) k = 18; if (u.seen && !u.alert && !u.gone) { const q = scaleOf(u.pos), mid = u.pos.x + (W / 2 - where(u.pos)[0]) / q, wide = max(1, W / 2 / q - SHIP * 1.1); to.x = clamp(to.x, mid - wide, mid + wide); }
      for (let i = 0; i < 4; i++) { const q = h / 4; v.x += ((to.x - u.pos.x) * k * k - 2 * k * v.x) * q; v.y += ((to.y - u.pos.y) * k * k - 2 * k * v.y) * q; v.z += ((to.z - u.pos.z) * k * k - 2 * k * v.z) * q; u.pos.addScaledVector(v, q); } // small steps, or a slow phone throws it out of the sky
      u.trail = [{ p: u.pos.clone(), t: clock }, ...u.trail.filter((q) => clock - q.t < 0.1)];
      if (u.seen && !u.gone) { if (u.pos.z > -7) { u.pos.z = -7; v.z = min(0, v.z); } // the whole ship stays in the picture, however flat the screen is
        const [x, y] = where(u.pos), k = scaleOf(u.pos), high = SHIP * (FLAT ? 1.05 : 0.7) * k + 5 - y, wide = max(24, SHIP * (FLAT ? 0.9 : 0.8) * k), soft2 = min(1, dt * 18);
        if (high > 0) { u.pos.y -= max(high * soft2, high - 6) / k; v.y = min(v.y, 0); } const side = max(0, wide - x) - max(0, x + wide - W); if (side) { u.pos.x += (Math.sign(side) * max(abs(side) * soft2, abs(side) - 6)) / k; if (v.x * side < 0) v.x = 0; }
      }
      const S = SHIP; bubble.visible = u.shield && !FLAT; saucer.position.set(u.pos.x + sin(t * 27) * 0.14 * w, u.pos.y + sin(t * 1.3) * 0.16 + (u.happy ? abs(sin(t * 11)) * 0.4 : 0), u.pos.z);
      saucer.rotation.set(0.2 + sin(t * 0.9) * 0.05 + clamp(v.z * 0.03, -0.25, 0.25) + sin(t * 17) * 0.16 * w, sin(t * 0.5) * 0.3, clamp(-v.x * 0.075, -0.6, 0.6) + sin(t * 1.1) * 0.04 + sin(t * 13) * 0.24 * w); pilot.rotation.y = sin(t * 1.7) * 0.7; pilot.position.y = u.alert ? abs(sin(t * 14)) * 0.05 : 0;
      if (bubble.visible) { bubble.position.copy(saucer.position); bubble.rotation.set(0, t * 2, saucer.rotation.z); const q = S * (1.32 + sin(t * 16) * 0.05); bubble.scale.set(q, q * 0.72, q); }
      const on = u.alert ? [0xff4a4a, 0xff8a5a] : [0xffe066, 0x66f0ff, 0xff7ad0]; lights.forEach((m, i) => m.material.color.set(u.alert ? (floor(t * 7 + i) % 2 ? on[0] : 0x5a1a22) : i < u.hits * 3 ? (random() < 0.12 ? 0xffb060 : 0x2a1a22) : on[(i + floor(t * 5)) % 3])); // seen from far away: a soft glow around it and a beating light below
      const beat = 0.55 + 0.45 * sin(t * (u.alert ? 15 : 5)); aura.material.color.set(u.alert ? 0xff7a66 : 0x9fe8ff); under.material.color.set(on[u.alert ? 0 : floor(t * 1.6) % 3]); for (const [o, size, a, y] of [[aura, u.shield ? 4.4 + sin(t * 16) * 0.4 : 3.5, u.shield ? 0.95 : 0.34, 0.05], [under, 1.7, 0.5 + 0.45 * beat, -0.2]]) { o.position.set(saucer.position.x, saucer.position.y + y * S, saucer.position.z + (y < 0 ? S * 0.5 : -S)); o.quaternion.copy(cam.quaternion); o.scale.setScalar(size * S); o.material.opacity = a; }
      if (random() < dt * (u.smoke ? 40 : u.hits * 5)) bits.add('dust', saucer.position.x + rnd(-0.6, 0.6), saucer.position.y, saucer.position.z + 1, rnd(-0.3, 0.3), rnd(0, 0.7), 0, 1.7, { g: -0.3, size: 2.6, grow: 1.4 });
      beam.visible = pool.visible = u.beam > 0.02 && Boolean(u.spot); if (beam.visible) { tA.copy(saucer.position); tA.y -= 0.16 * S; tB.copy(u.spot).sub(tA); const len = tB.length(); beam.position.copy(tA); beam.quaternion.setFromUnitVectors(DOWN, tB.multiplyScalar(1 / len)); beam.scale.set(u.beam * 1.5, len * u.beam, u.beam * 1.5); beam.material.opacity = (0.36 + sin(t * 19) * 0.06) * u.beam; pool.position.set(u.spot.x, 0.03, u.spot.z); pool.scale.setScalar(u.beam * 1.5 * (1 + sin(t * 9) * 0.05)); pool.material.opacity = 0.5 * u.beam; }
      if (u.lifting && u.thing) { // up the beam, smaller and smaller
        const l = u.lift, e = l * l, y0 = u.thing.o ? u.thing.o.home.y : 0; hang(u.thing, mix(u.spot.x, u.pos.x, e) + sin(t * 3) * 0.05, y0 + l * (u.pos.y - 0.4 - y0), mix(u.spot.z, u.pos.z, e), mix(1, 0.45, l), l * 9);
      }
    } else if (owed() && !st.still && !man.home && !chad.asleep && !leaving && !guest.s) { if ((nextBack -= dt) < 0) { nextBack = 2; guest.s = bringBack(); guest.w = 0; }
    } else if ((st.ufo || api.debug?.visit != null) && !st.still && !man.home && !chad.asleep && !leaving && !guest.s && !(st.stage === 3 && panic && random() < 0.98) && (nextVisit -= dt) < 0) { guest.s = visit(); guest.w = 0; }
    if (guest.s) run(guest, dt); flyThings(dt); sinking(dt); alarms(dt);
  }

  // ----- Fireworks over the hill: one show whenever the app asks for it (n.show: 1 small, 2 big) -----
  const FIRE = 1800, sparks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.085, 0), Object.assign(soft(new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false })), { blendDst: THREE.OneFactor }), FIRE), glowing = []; let spark = 0, nextShow = api.debug?.show ?? rnd(3, 6); const o4 = new THREE.Object3D(), tone = new THREE.Color();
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
  function* display(big) { const n = big ? 18 + floor(random() * 6) : 10 + floor(random() * 4); for (let i = 0; i < n; i++) { rockets.push({ s: firework(), w: 0 }); if (random() < (big ? 0.5 : 0.3)) rockets.push({ s: firework(), w: 0.25 }); yield rnd(0.9, 2.2); } nextShow = rnd(3, 6); }
  const rockets = [], floor = Math.floor;
  function fireworks(dt) {
    const sky2 = st.sky || CALM, may = now.alt < -5 && air.rain < 0.25 && air.snow < 0.35 && air.fog < 0.4 && !sky2.storm && !st.still; // nobody lights them in the rain
    const ask = st.show || (api.debug?.show != null ? 2 : 0); if (may && ask && !show.s && (nextShow -= dt) <= 0) { show.s = display(ask === 2); show.w = 0; st.show = 0; api.shown?.(); }
    if (!may) show.s = null; if (show.s) run(show, dt);
    for (let i = rockets.length - 1; i >= 0; i--) { run(rockets[i], dt); if (!rockets[i].s) rockets.splice(i, 1); } spark = max(0, spark - dt * 1.6);
    const dull = 1 - clamp((air.cloud - 0.6) / 0.4) * 0.45; let n = 0;
    for (let i = glowing.length - 1; i >= 0; i--) { const p = glowing[i]; p.age += dt; if (p.age > p.life) { glowing.splice(i, 1); continue; } const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy = p.vy * d - p.g * dt; p.vz *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (FLAT) continue; const k = p.age / p.life, s = p.size * (1 - k * k) * (p.twinkle && k > 0.5 ? 0.45 + 0.55 * abs(sin(p.age * 31)) : 1); o4.position.set(p.x, p.y, p.z); o4.scale.setScalar(max(0.01, s)); o4.updateMatrix(); sparks.setMatrixAt(n, o4.matrix); sparks.setColorAt(n, tone.set(k < 0.06 ? 0xffffff : p.c).multiplyScalar(dull)); n++; }
    sparks.count = n; if (n) { sparks.instanceMatrix.needsUpdate = true; sparks.instanceColor.needsUpdate = true; }
  }
  // Hens live their own life between the scripts
  function henLife(b, i, dt) {
    if (b.asleep) return;
    if (b.away) { if (time > b.away) { b.away = 0; b.root.visible = true; b.pos.set(-4.6, 0, 0.5); b.go(-2.2, 0.7, 1.1); b.think = time + 4; puff(b.pos, 6); } return; }
    if (u && u.seen && !u.gone) { if (b !== u.thing?.b) { b.want = 0; b.eat = null; const dx = b.pos.x - u.pos.x, near2 = u.beam > 0.02 && hypot(dx, b.pos.z - u.pos.z) < 0.95 && !(b.chad && caged); if (near2 && !b.busy) b.go(b.pos.x + (dx < 0 ? -0.5 : 0.5), clamp(b.pos.z, -0.6, 1.5), 1.3); else if (!near2) b.goal = null; b.gaze = 1; b.startled = 1; faceTo(b, u.pos.x + 0.01, u.pos.z + 0.4); } return; }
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
      b.want = !b.startled && !b.joy && (b.eat || b.pecks > time) && sin(time * 3.4) > -0.1 ? 1 : 0;
      if (b.peck > 0.8 && random() < dt * 5) { const x = b.pos.x + sin(b.h) * 0.36, z = b.pos.z + cos(b.h) * 0.36, g = bits.k.grain.list.find((p) => p.landed && hypot(p.x - x, p.z - z) < 0.4); if (g) g.gone = true; bits.add('grain', x, 0.08, z, rnd(-0.4, 0.4), rnd(0.5, 1), rnd(0, 0.4), 1.6, { size: 0.8 }); }
      return;
    }
    if (b.eat) {
      const d = hypot(b.eat.x - b.pos.x, b.eat.z - b.pos.z);
      if (time > b.eat.until) { b.eat = null; b.want = 0; } else if (d > 0.22) { if (!b.busy) b.go(b.eat.x, b.eat.z, b.chad ? 0.9 : 1.15); b.want = 0; } else { b.goal = null; b.want = sin(time * (b.chad ? 4.2 : 6) + i * 1.7) > -0.1 ? 1 : 0.1; if (b.want === 1 && random() < dt * 5) { const g = bits.k.grain.list.find((p) => p.landed && hypot(p.x - b.pos.x, p.z - b.pos.z) < 0.55); if (g) g.gone = true; } if (random() < dt * 0.5) b.eat.x += rnd(-0.25, 0.25); }
      return;
    }
    if (b.held || (b.chad && ((!man.home && !free) || caged))) return;
    if (time > b.think) { b.think = time + rnd(1.4, 4.5); const r = random(); if (r < 0.5) { const c = b.chad ? EGG : i > 3 && !hens[0].stolen ? hens[0].pos : b.home; b.go(clamp(c.x + rnd(-1.1, 1.1), -3.5, 2.5), clamp(c.z + rnd(-0.6, 0.6), -1.4, 1.5), rnd(0.35, 0.7)); } else b.pecks = time + rnd(0.6, 1.6); }
    b.want = !b.busy && b.pecks > time && sin(time * 8 + i) > 0 ? 1 : 0;
  }
  function separate() { const l = birds().filter((b) => !b.held && !b.away); for (let i = 0; i < l.length; i++) { for (let j = i + 1; j < l.length; j++) push(l[i], l[j], l[i].seated ? 0.62 : 0.42); if (l[0].seated && i > 0) { const e = l[i].pos, dx = e.x - EGG.x; if (e.z > EGG.z && abs(dx) < 0.5) e.x += (dx < 0 ? -1 : 1) * 0.012; } if (tub.visible && l[i].tub !== 'in' && l[i].tub !== 'hop') aside(l[i].pos, TUB, 0.56); if (!caged || !l[i].chad) { const m = man.pos; const dx = l[i].pos.x - m.x, dz = l[i].pos.z - m.z, d = hypot(dx, dz) || 1; const r = l[i].chad ? 0.45 : 0.42; if (d < r && man.act !== 'lift') { l[i].pos.x += (dx / d) * (r - d) * 0.3; l[i].pos.z += (dz / d) * (r - d) * 0.3; } const nx = l[i].pos.x - 2.75, nz = l[i].pos.z - 1.2, nd = hypot(nx, nz) || 1; if (nd < 0.62) { l[i].pos.x += (nx / nd) * (0.62 - nd) * 0.4; l[i].pos.z += (nz / nd) * (0.62 - nd) * 0.4; } if (caged) { const cx = l[i].pos.x - 0.45, cz = l[i].pos.z - 0.45, cd = hypot(cx, cz) || 1; if (cd < 1.05) { l[i].pos.x += (cx / cd) * (1.05 - cd) * 0.4; l[i].pos.z += (cz / cd) * (1.05 - cd) * 0.4; } } } } }
  function aside(p, from, r) { const dx = p.x - from.x, dz = p.z - from.z, d = hypot(dx, dz) || 1; if (d < r) { p.x += (dx / d) * (r - d) * 0.35; p.z += (dz / d) * (r - d) * 0.35 + 0.002; } }
  function stay() { // the egg does not move; the keeper walks around it
    chad.pos.copy(EGG); if (chad.held || caged || man.act === 'lift') return;
    const dx = man.pos.x - EGG.x, dz = man.pos.z - EGG.z, d = hypot(dx, dz) || 1; if (d < 0.52) { man.pos.x += (dx / d) * (0.52 - d) * 0.4; man.pos.z += (dz / d) * (0.52 - d) * 0.4; }
  }
  function push(a, b, r) { const dx = a.pos.x - b.pos.x, dz = a.pos.z - b.pos.z, d = hypot(dx, dz) || 1; if (d < r) { const k = ((r - d) / d) * 0.25; if (!a.chad) { a.pos.x += dx * k; a.pos.z += dz * k; } if (!b.chad) { b.pos.x -= dx * k; b.pos.z -= dz * k; } } }

  // ----- Day and night: from 22:00 everybody sleeps, 6:00 to 8:00 a tap wakes them, at 8:00 they wake up by themselves -----
  const awake = new Set(), DOOR = V(FLAT ? -3.62 : -3.86, 0, -2.75), BEDS = [[-0.6, 0.8], [1.85, 0.75], [-0.4, -0.3], [1.2, 1.35], [-0.15, 1.3]], idOf = (b) => (b.chad ? 'chad' : `hen${hens.indexOf(b)}`);
  const late = () => st.hour >= 22 || st.hour < 8, mayWake = () => st.hour >= 6 && st.hour < 8, sleeps = (id) => late() && !(mayWake() && awake.has(id));
  let leaving = false, doorTo = 0, nextZed = 0;
  const zeds = (p, y, n = 1) => { for (let i = 0; i < n; i++) bits.add('zed', p.x + 0.15 + i * 0.12, y + i * 0.16, p.z + 0.2, 0.1, 0.24, 0, 2.6, { g: 0, sway: 0.18, spin: 0.4, r: 0, flat: true, size: 0.75 + i * 0.25, grow: 0.25 }); };
  const voiceOf = (b) => sound(b.chad ? (FORMS.indexOf('tall') <= st.form ? pick(['cluck', 'crow']) : st.form < 2 ? 'peep' : 'cluck') : b === hens[1] ? 'crow' : hens.indexOf(b) > 2 ? 'peep' : 'cluck', b === hens[1] || b.chad ? 0.5 : 0.6);
  function lieDown(b) { b.asleep = true; b.bedAt = b.upAt = 0; Object.assign(b, { goal: null, eat: null, want: 0, joy: 0, startled: 0, gaze: 0, sail: 0, pecks: 0, faceH: undefined, bedH: rnd(-0.6, 0.6) }); }
  function wake(b) { b.asleep = false; b.bedAt = b.upAt = 0; b.think = time + rnd(1, 2.5); b.actAt = 0.7; b.sq.kick(1.4); if (mayWake()) { awake.add(idOf(b)); api.woke?.(idOf(b)); } if (b.chad) restart(); }
  /** The first picture after opening: nobody has to walk to bed. */
  function settle() {
    if (!late()) return;
    if (sleeps('keeper') && !st.still) { man.home = true; man.pos.copy(DOOR); }
    birds().forEach((b, i) => { if (!sleeps(idOf(b))) return; if (i) { b.pos.set(BEDS[i - 1][0], 0, BEDS[i - 1][1]); b.h = rnd(-0.7, 0.7); } else if (!b.seated) { b.pos.set(0.45, 0, 0.45); b.h = 0.2; } lieDown(b); b.sl = 1; });
  }
  function* goHome() {
    man.hold(); man.do('yawn', 'yawn'); man.look = null; yield 2.4; man.do('idle', 'sleepy'); man.go(-3.1, -0.9, 0.9); yield arrived(man); man.go(DOOR.x, DOOR.z, 0.75); doorTo = 1; yield arrived(man);
    man.home = true; leaving = false; man.goal = null; yield 0.25; doorTo = 0; sound('knock', 0.25); restart();
  }
  function* comeOut() {
    doorTo = 1; sound('knock', 0.3); yield 0.5; man.home = false; man.pos.copy(DOOR); man.h = 0.6; man.hold(); man.do('idle', 'sleepy'); man.look = null; man.go(-3.1, -0.9, 0.8); yield arrived(man); doorTo = 0; man.go(-1.9, 0.3, 0.8); yield arrived(man);
    man.faceH = 0.25; man.do('yawn', 'yawn'); yield 2.5; man.do('wave', man.stage === 3 ? 'evilgrin' : 'smile'); yield 1.8; restart();
  }
  function* alone() { // one of the two is still in bed
    for (;;) {
      if (man.home) { yield 1; continue; }
      man.hold(); man.do('idle', man.stage === 3 ? 'sneak' : 'smile'); man.go(rnd(-2.4, -0.7), rnd(-0.5, 0.7), 0.6); yield arrived(man); man.faceH = 0.3; man.do(pick(['wave', 'yawn']), pick(['smile', 'yawn'])); yield 2.4; man.do('idle', 'smile'); yield rnd(1, 3);
    }
  }
  const dream = (() => { // what they dream of, in a small cloud
    const paint = (icon) => { const c = Object.assign(document.createElement('canvas'), { width: 128, height: 112 }), x = c.getContext('2d'); x.fillStyle = '#ffffff'; for (const [a, b, q] of [[40, 40, 27], [70, 32, 30], [94, 48, 25], [66, 56, 30], [38, 86, 8], [27, 101, 5]]) { x.beginPath(); x.arc(a, b, q, 0, 7); x.fill(); } x.font = '44px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#000'; x.fillText(icon, 67, 47); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.92), soft(new THREE.MeshBasicMaterial({ fog: false, toneMapped: false, opacity: 0 }))), seen = {}; m.visible = false; m.renderOrder = 5; scene.add(m);
    return { m, who: null, t: 0, next: 2, start(b) { const icon = pick(b.chad ? ['🌽', '⭐', '🛸', '🌈', '🍎'] : ['🌽', '🐛', '🍎', '🌻']); this.icon = icon; if (!FLAT) { m.material.map = seen[icon] ??= paint(icon); m.material.needsUpdate = true; } this.who = b; this.t = 0; } };
  })();
  function bedtime(dt) {
    const quiet = !u && !guest.s && !st.still;
    if (quiet) {
      birds().forEach((b, i) => {
        const id = idOf(b), want = sleeps(id);
        if (want && !b.asleep) { if (b.chad ? !man.home || b.held || b.tub : b.away || b.held) return; b.bedAt ||= time + (b.chad ? 1.5 : rnd(1, 9)); if (time > b.bedAt) { if (i && !b.bedGo) { b.bedGo = time + 6; b.eat = null; b.go(...BEDS[i - 1], 0.5); } if (!i || !b.busy || time > b.bedGo) { b.bedGo = 0; lieDown(b); if (b.chad) restart(); } } }
        if (!want && b.asleep) { b.upAt ||= time + (b === hens[1] ? 0.6 : rnd(1.5, 7)); if (time > b.upAt) { wake(b); if (b === hens[1]) sound('crow', 0.45); } }
      });
      if (sleeps('keeper') && !man.home && !leaving && !chad.held && !u) { leaving = true; restart(); }
      if (!sleeps('keeper') && man.home && !man.up) { man.up = true; script = comeOut(); waitFor = chad.asleep ? 0.2 : rnd(1, 3); } if (!man.home) man.up = false;
    }
    farm.door.rotation.y = damp(farm.door.rotation.y, -1.9 * doorTo, 6, dt);
    const abed = birds().filter((b) => b.asleep); if ((nextZed -= dt) < 0) { nextZed = rnd(1, 2.2); if (abed.length) { const b = pick(abed); if (b !== dream.who) zeds(b.pos, b.height + 0.05); } if (man.home && random() < 0.6) zeds(V(-3.6, 0, -2.6), 2.6, 2); }
    if (dream.who) { const b = dream.who, k = (dream.t += dt) / 4.6; if (k >= 1 || !b.asleep) { dream.who = null; dream.m.visible = false; dream.next = rnd(1.5, 4); } else { const e = hold(k, 0.2); dream.m.visible = true; dream.m.material.opacity = e * 0.92; dream.m.scale.setScalar(0.55 + e * 0.35); dream.m.position.set(b.pos.x + 0.42, b.height + 0.42 + sin(time * 1.4) * 0.03, b.pos.z + 0.1); if (!FLAT) dream.m.quaternion.copy(cam.quaternion); } } else if (abed.length && (dream.next -= dt) < 0) dream.start(random() < 0.5 && chad.asleep ? chad : pick(abed));
  }

  // ----- Everything on the farm answers a tap. One thing does one move at a time; more taps wait until it is over -----
  const moonSp = new Spring(120, 5), critter = { on: null, s: null, w: 0 }, tweet = { s: null, w: 0 }, meteor = { s: null, w: 0 }; let gust = 0, ruffle = 0;
  const fur = (c, d) => { const g = group(at(ball(0.15, 0.14, 0.21, c, { detail: 1 }), 0, 0.16, -0.02), at(ball(0.115, 0.11, 0.12, c, { detail: 1 }), 0, 0.29, 0.17), at(ball(0.022, 0.018, 0.016, 0xe58a8a, { detail: 0, jitter: 0 }), 0, 0.285, 0.29)); for (const x of [-1, 1]) g.add(at(smooth(0.02, C.ink), x * 0.062, 0.32, 0.262), at(ball(0.05, 0.035, 0.09, d, { detail: 0 }), x * 0.09, 0.04, 0.06)); return g; };
  const MODELS = {
    rabbit() { const g = fur(0xf0e2cf, 0xe0ccb2); for (const x of [-1, 1]) g.add(at(ball(0.034, 0.14, 0.024, 0xf0e2cf, { detail: 1 }), x * 0.05, 0.48, 0.13, -0.16, 0, x * -0.16), at(ball(0.018, 0.1, 0.014, 0xf0a8a0, { detail: 1 }), x * 0.052, 0.48, 0.152, -0.16, 0, x * -0.16)); g.add(at(ball(0.06, 0.06, 0.06, 0xffffff, { detail: 1 }), 0, 0.2, -0.23)); return g; },
    mouse() { const g = fur(0xa9a3a8, 0xd9a9a0); for (const x of [-1, 1]) g.add(at(ball(0.07, 0.07, 0.02, 0xc9b4b8, { detail: 1 }), x * 0.09, 0.4, 0.14)); g.add(rod([0, 0.1, -0.2], [0.05, 0.2, -0.45], 0.014, 0xd9a9a0, 4)); g.scale.setScalar(0.72); return g; },
    frog() { const c = 0x5fb84a, g = group(at(ball(0.16, 0.11, 0.17, c, { detail: 1 }), 0, 0.12, 0), at(ball(0.13, 0.07, 0.1, 0xc9e79a, { detail: 1 }), 0, 0.09, 0.09)); for (const x of [-1, 1]) g.add(at(ball(0.05, 0.05, 0.05, c, { detail: 1 }), x * 0.08, 0.23, 0.07), at(smooth(0.026, C.ink), x * 0.082, 0.24, 0.108), at(ball(0.05, 0.05, 0.12, 0x4a9c3a, { detail: 0 }), x * 0.16, 0.06, -0.04, 0, x * 0.5)); return g; },
    hedgehog() { const g = group(at(ball(0.12, 0.11, 0.18, 0xe8c9a0, { detail: 1 }), 0, 0.13, 0.06), at(smooth(0.024, C.ink), 0, 0.13, 0.25)); for (const x of [-1, 1]) g.add(at(smooth(0.016, C.ink), x * 0.05, 0.18, 0.2)); for (let i = 0; i < 34; i++) { const a = (hash(i, 1, 1) - 0.5) * 2.9, b = hash(i, 1, 2) * 2 - 0.55, d = V(sin(a), cos(a), 0).multiplyScalar(cos(b * 0.8)).add(V(0, 0, -sin(b))).normalize(), k = cone(0.035, 0.15, 4, i % 3 ? 0x7a5540 : 0x5c3d2e, { jitter: 0 }); k.position.set(d.x * 0.13, 0.13 + d.y * 0.12, -0.04 + d.z * 0.17); k.quaternion.setFromUnitVectors(V(0, 1, 0), d); g.add(k); } return g; }
  };
  const zoo = {}; const animal = (n) => { if (!zoo[n]) { zoo[n] = group(bake(MODELS[n](), { ink: 0.012 })); zoo[n].visible = false; scene.add(zoo[n]); } return zoo[n]; };
  const sparrow = (() => { const g = group(at(ball(0.13, 0.12, 0.19, 0x4f8fd0, { detail: 1 }), 0, 0, 0), at(ball(0.1, 0.08, 0.13, 0xffe2b8, { detail: 1 }), 0, -0.045, 0.04), at(ball(0.1, 0.1, 0.1, 0x4f8fd0, { detail: 1 }), 0, 0.09, 0.17), at(cone(0.03, 0.09, 4, C.beak, { jitter: 0 }), 0, 0.08, 0.3, PI / 2), at(box(0.1, 0.02, 0.2, 0x35689e), 0, 0.02, -0.25, 0.2)); for (const x of [-1, 1]) { g.add(at(smooth(0.018, C.ink), x * 0.06, 0.115, 0.245)); const w = part('wing', x * 0.1, 0.05, 0, at(ball(0.17, 0.02, 0.09, 0x35689e, { detail: 1 }), x * 0.15, 0, 0)); w.userData.side = x; g.add(w); } bake(g, { ink: 0.012 }); g.visible = false; scene.add(g); return g; })();
  function* flyOff(from) { // a small bird leaves the tree, looks around in the air and is gone
    const side = from.x > 0 ? -1 : 1, a = from.clone(), b = V(from.x + side * 2.4, from.y + 0.5, min(from.z + 2.6, -1)), c = V(from.x + side * 9, from.y + 3.4, from.z - 3); sparrow.visible = true; sound('chirp', 0.6);
    for (let k = 0; k < 1; k += step / 3.4) { const p = a.clone().lerp(b, min(1, k * 1.6)).lerp(b.clone().lerp(c, k), k); p.y += sin(k * 15) * 0.09; tA.copy(p).sub(sparrow.position); sparrow.position.copy(p); if (k > 0.01) { sparrow.rotation.y = turnTo(sparrow.rotation.y, atan2(tA.x, tA.z), 8, step); } sparrow.children.forEach((o) => { if (o.userData.side) o.rotation.z = o.userData.side * sin(time * 24) * 0.8; }); yield 0; }
    sparrow.visible = false;
  }
  function* visitGrass(name, x, z) { // hops out of the grass, looks at you, hops away
    const g = animal(name), dir = x > 0 ? 1 : -1; critter.on = name; g.visible = true; let px = x, pz = z, h = -dir * 0.3; const small = name === 'hedgehog' ? 0.95 : 1;
    const hopTo2 = function* (nx, nz, high, secs) { const ax = px, az = pz, to = atan2(nx - ax, nz - az); sound('boing', 0.25); for (let k = 0; k < 1; k += step / secs) { h = turnTo(h, to, 14, step); px = mix(ax, nx, k); pz = mix(az, nz, k); const y = sin(k * PI) * high, sq = 1 + (y / (high || 1) - 0.4) * 0.22; g.position.set(px, y, pz); g.rotation.set((k - 0.5) * 0.5, h, 0); g.scale.set(small * (1.1 - sq * 0.1), small * sq, small); yield 0; } };
    ruffle = 1; yield* hopTo2(x + dir * 0.1, z + 0.35, 0.5, 0.42); g.scale.setScalar(small);
    for (let k = 0; k < 1; k += step / 1.5) { h = turnTo(h, sin(k * 6) * 0.5, 5, step); g.rotation.set(0, h, sin(k * 12) * 0.05); g.scale.y = small * (1 + sin(k * 19) * 0.03); yield 0; } if (name === 'frog') sound('ribbit', 0.4);
    if (name === 'hedgehog') { const ax = px, az = pz; for (let k = 0; k < 1; k += step / 2.6) { px = ax + dir * k * 1.9; pz = az - k * 0.5; h = turnTo(h, dir * 1.8, 6, step); g.position.set(px, 0, pz); g.rotation.set(0, h, sin(k * 40) * 0.07); yield 0; } } else for (let i = 0; i < 4; i++) { yield* hopTo2(px + dir * 0.62, pz - 0.16, 0.32, 0.36); yield 0.05; }
    farm.poke.value.x = px; farm.poke.value.y = pz; ruffle = 0.8; sound('rustle', 0.3); for (let k = 0; k < 1; k += step / 0.25) { g.scale.setScalar(small * max(0.01, 1 - k)); yield 0; } g.visible = false; critter.on = null;
  }
  function* shootingStar(x, y) { // cast from the place that was touched
    const p = skyAt(x, y), d = x > W / 2 ? -1 : 1; for (let k = 0; k < 1; k += step / 1.1) { p.x += d * step * 7; p.y -= step * 2.1; for (let i = 0; i < 2; i++) lit1({ x: p.x + rnd(-0.05, 0.05), y: p.y + rnd(-0.05, 0.05), z: p.z, vx: d * 0.6, vy: -0.1, vz: 0, g: 0.1, life: 0.7, size: 0.8, c: i ? 0xcfe0ff : 0xfff3c0 }); yield 0; }
  }
  const crumbs = (kindOf, c, n, spread, o) => { for (let i = 0; i < n; i++) bits.add(kindOf, c.x + rnd(-spread, spread), c.y + rnd(-spread, spread) * 0.6, c.z + rnd(0, spread), rnd(-0.4, 0.4), rnd(-0.2, 0.8), rnd(0, 0.5), rnd(1.2, 2.4), { g: 3, drag: 1.5, sway: 0.4, ...o }); };
  const TOUCH = {
    tree(o, c) { o.busy = 1.6; o.swing.kick(0.62); sound('rustle', 0.5); if (snowOn * o.snow > 0.3) { shed(o, c, 1); return; } crumbs('leaf', c, 7, 0.8 * o.size, { g: 1.6 }); const mine = farm.apples.filter((a) => a.tr === o && a.state === 'on'); for (let i = 0; i < 2 && mine.length; i++) { const a = mine.splice(Math.floor(random() * mine.length), 1)[0]; a.state = 'wait'; a.t = 0.2 + i * 0.3; } if (!tweet.s && !sleeps('hen0') && random() < 0.6) { sparrow.position.copy(c); tweet.s = flyOff(c); tweet.w = 0.15; } },
    pine(o, c) { o.busy = 1.4; o.swing.kick(0.5); sound('rustle', 0.35); if (snowOn * o.snow > 0.3) shed(o, c, 0.8); else crumbs('leaf', c, 5, 0.6, { g: 1.6 }); },
    pumpkin(o) { o.busy = 1.1; o.swing.kick(3.4); o.puff.kick(-1.6); sound('thock', 0.5); },
    can(o) { o.busy = 1.3; o.swing.kick(2.6); sound('tink', 0.35); ask('water'); },
    fire(o) { o.busy = 0.8; if (campfire()) ask(random() < 0.5 ? 'guitar' : 'roast'); if (fireOn > 0.1) { blaze = 1; sound('crackle', 0.5); flick(16); } else { o.puff.kick(-1); sound('thock', 0.3); puff(CAMP, 5, 'dust', 0.7); } },
    trough(o, c) { o.busy = 0.8; ask('water'); o.puff.kick(-1.2); sound('plop', 0.45); for (let i = 0; i < 14; i++) bits.add('drop', c.x + rnd(-0.4, 0.4), 0.35, c.z, rnd(-0.7, 0.7), rnd(1.2, 2.4), rnd(0, 0.7), 1, { splash: true, size: 1.1 }); },
    barn(o) {
      o.busy = 1.6; const slide = snowOn * o.snow > 0.3; if (slide) { o.snow = 0; const f = V(-3.7, 2.7, -2.6); for (let i = 0; i < 34; i++) bits.add('snow', f.x + rnd(-1.6, 1.4), f.y + rnd(-0.5, 0.5), f.z + rnd(-0.6, 0.4), rnd(-0.3, 0.5), rnd(-0.4, 0.3), rnd(0.2, 1), rnd(1, 1.8), { size: rnd(0.8, 2.2), g: 6 }); sound('whoosh', 0.4); }
      if (man.home && !man.up) { if (mayWake()) { awake.add('keeper'); api.woke?.('keeper'); sound('knock', 0.5); o.puff.kick(1); } else { o.puff.kick(-0.5); o.swing.kick(0.12); zeds(V(-3.6, 0, -2.6), 2.6, 3); sound('snore', 0.6); } return; }
      o.puff.kick(0.9); sound('knock', 0.5); if (!slide && random() < 0.6) sound('moo', 0.45);
    }
  };
  function shed(o, c, k) { o.snow = 0; crumbs('snow', c, 16, 0.8 * k, { size: 1.3, g: 5, sway: 0 }); }
  /** Every tap on a bird counts: one makes him feed them, three in a row make him pick that one up */
  function poke(b) { touched = time; if (b.asleep || b.held) return; b.pokes = (b.pokes || []).filter((t) => time - t < 2.6); b.pokes.push(time); if (b.pokes.length >= 3) { b.pokes = []; ask('cuddle', b); } else if (b.pokes.length === 1 && doing !== 'cuddle' && !(wishes && wishes.name === 'cuddle')) ask('feed'); }
  function henTap(b) {
    if (b !== u?.thing?.b) poke(b); if (b.lock > time || b.held) return; b.lock = time + 1.1;
    if (b.asleep) { if (mayWake()) { wake(b); voiceOf(b); if (b === hens[1]) hens.forEach((h) => { if (h.asleep) h.upAt = time + rnd(0.8, 2.5), awake.add(idOf(h)), api.woke?.(idOf(h)); }); } else { b.nudge(); zeds(b.pos, b.height + 0.05); sound('snore', 0.3); } return; } // the rooster wakes the others
    voiceOf(b); if (b === u?.thing?.b) return; if (!b.busy) toCamera(b, 0); if (b === hens[1]) { b.gaze = 1; b.lock = time + 1.8; b.crowTo = time + 1.1; b.sq.kick(1.6); } else { b.jump(1.9); feathers(b, 2); }
  }
  /** x, y in css pixels of the picture. Tells what was hit. */
  function tap(x, y) {
    if (!W || !man) return ''; touched = time; cam.updateMatrixWorld();
    const near2 = (p, r0, least = 20) => { const [a, b] = where(p); return hypot(a - x, b - y) / max(least, r0 * scaleOf(p)); };
    let best = null, score = 1; for (const b of hens) { if (b.away || b.held) continue; const d = near2(V(b.root.position.x, b.root.position.y + b.height * 0.5, b.root.position.z), b.height * 0.7, 22); if (d < score) { score = d; best = b; } }
    let got = null; for (const o of farm.pieces) { if (o.gone || o.held) continue; const c = V(o.g.position.x, o.g.position.y + o.h, o.g.position.z), d = near2(c, o.r, 14); const small = o.r < 0.6; if (d < 1 && (!got || (small && got.o.r >= 0.6) || (small === (got.o.r < 0.6) && d < got.d))) got = { o, c, d }; }
    if (best && !(got && got.o.r < 0.6 && got.d < score)) { henTap(best); return idOf(best) === 'hen1' ? 'rooster' : hens.indexOf(best) > 2 ? 'chick' : 'hen'; }
    if (got) { if (got.o.busy <= 0) TOUCH[got.o.kind](got.o, got.c); return got.o.kind; }
    if (tub.visible && near2(V(TUB.x, 0.3, TUB.z), 0.42, 18) < 1) { if (!chad.tub) { sound('thock', 0.35); if (plays()) ask('nap'); } return 'bucket'; }
    if (near2(farm.sails.position, 0.95) < 1) { if (gust < 1) { gust = 9; sound('whoosh', 0.35); } return 'mill'; }
    if (near2(V(-2.1, 1.1, -2.55), 0.2, 18) < 1) { if (lampOn < 0.2) { lampOn = 1; sound('tink', 0.25); } return 'lantern'; }
    const land = groundAt(x, y);
    if (land && land[1] > -7) {
      const [gx, gz] = land;
      if (yard(gx, gz) < 1.1) { puff(V(gx, 0, gz), 4, 'dust', 0.8); { const b = hens.filter((h) => !h.asleep && !h.away && !h.held && !h.eat && !u && !panic).sort((p, q) => hypot(p.pos.x - gx, p.pos.z - gz) - hypot(q.pos.x - gx, q.pos.z - gz))[0]; if (b) { b.go(clamp(gx, -3.4, 2.4), clamp(gz, -1.3, 1.6), 1.1); b.think = time + 3; b.pecks = time + 3; } } return 'yard'; }
      if (ruffle < 0.15) { farm.poke.value.set(gx, gz, 0, 0); ruffle = 1; sound('rustle', 0.35); if (sleeps('hen0') || now.alt < -7) for (let i = 0; i < 6; i++) bits.add('fly', gx + rnd(-0.4, 0.4), 0.2, gz + rnd(-0.3, 0.3), rnd(-0.3, 0.3), rnd(0.2, 0.6), rnd(-0.2, 0.2), rnd(2, 4), { g: 0, sway: 0.4, flat: true }); if (!sleeps('hen0') && !critter.s && snowOn < 0.3) { critter.s = visitGrass(pick(air.rain > 0.1 ? ['frog'] : ['rabbit', 'rabbit', 'frog', 'hedgehog']), clamp(gx, -4.4, 4.4), clamp(gz, -2, 2.3)); critter.w = 0.12; } else if (snowOn >= 0.3) crumbs('snow', V(gx, 0.2, gz), 8, 0.3, { size: 0.8, sway: 0 }); }
      return 'grass';
    }
    if (u && u.seen && !u.alert && !u.gone) { sound('whoosh', 0.4); return 'miss'; } // so close!
    let sky1 = null, best2 = 1; for (const c of farm.clouds) if (c.visible) { const q = near2(c.position, 1.9 * c.scale.x, 16); if (q < best2) { best2 = q; sky1 = c; } }
    if (sky1) { const c = sky1.userData; if (!(c.rush > 0.3)) { c.rush = 2.6; (c.sq ??= new Spring(90, 5)).kick(-1.6); sound('whoosh', 0.2); if (air.rain > 0.1) for (let i = 0; i < 12; i++) bits.add('drop', sky1.position.x + rnd(-1.5, 1.5), sky1.position.y - 0.8, sky1.position.z, 0, -1, 0, 1.5, { size: 4 }); } return 'cloud'; }
    const disc = discAt();
    if (disc && hypot(disc[0] - x, disc[1] - y) < max(20, disc[2])) { if (abs(moonSp.v) < 0.2) { moonSp.kick(2.2); sound('sparkle', 0.35); const at1 = skyAt(disc[0], disc[1]); for (let i = 0; i < 10; i++) lit1({ x: at1.x, y: at1.y, z: at1.z, vx: sin(i * 0.63) * 2.2, vy: cos(i * 0.63) * 2.2, vz: 0, g: 0, life: 0.9, size: 0.7, c: 0xfff0b0 }); } return now.alt < -2 ? 'moon' : 'sun'; }
    if (now.alt < -5 && !meteor.s) { meteor.s = shootingStar(x, y); meteor.w = 0; sound('sparkle', 0.35); } else if (now.alt >= -5 && !tweet.s) { sparrow.position.set(x > W / 2 ? 5 : -5, 4.4, -7); tweet.s = flyOff(sparrow.position.clone()); tweet.w = 0; }
    return 'sky';
  }
  let lampOn = 0;
  function playground(dt) {
    gust = damp(gust, 0, 0.9, dt); lampOn = damp(lampOn, 0, 1.4, dt); ruffle = damp(ruffle, 0, 1.7, dt); farm.poke.value.z = ruffle * 1.4; farm.poke.value.w += dt; moonSp.step(dt);
    for (const o of farm.pieces) { if (o.gone || o.held) continue; o.busy -= dt; o.snow = min(1, o.snow + dt / 45); if (!o.busy && !o.swing.v) continue; o.g.rotation.z = o.turn + o.swing.step(dt) * (o.kind === 'tree' || o.kind === 'pine' ? 1 : 0.8); const y = o.puff.step(dt) + (o.kind === 'barn' && man.home ? sin(time * 1.3) * 0.008 : 0); o.g.scale.set(o.size * (1 - y * 0.4), o.size * (1 + y), o.size * (1 - y * 0.4)); }
    { const k = snowOn * farm.house.snow; farm.cap.visible = k > 0.12; farm.cap.scale.set(1, mix(0.95, 1, clamp(k)), 1); }
    for (const c of farm.clouds) if (c.userData.rush) { c.userData.rush = damp(c.userData.rush, 0, 0.7, dt); c.userData.sq.step(dt); }
    for (const w of [critter, tweet, meteor]) if (w.s) run(w, dt);
    hens.forEach((b) => { if (b.crowTo && time > b.crowTo) { b.crowTo = 0; b.gaze = 0; } else if (b.crowTo) b.gaze = 1; });
    farm.apples.forEach((a, i) => {
      a.t -= dt; const s1 = a.size; let k = 1;
      if (a.state === 'on' || a.state === 'wait' || a.state === 'grow') { a.tr.g.updateWorldMatrix(false, false); a.pos.copy(a.on); a.tr.g.localToWorld(a.pos); if (a.state === 'wait' && a.t < 0) { a.state = 'fall'; a.t = rnd(12, 18); a.v.set(rnd(-0.5, 0.5), 0.3, rnd(0.5, 1.1)); } if (a.state === 'grow') { k = clamp(1 + a.t / 4); if (a.t < -4 || k >= 1 && a.t > 0) a.state = 'on'; k = clamp(-a.t / 4); if (k >= 1) a.state = 'on'; } }
      else { a.v.y -= 9 * dt; a.pos.addScaledVector(a.v, dt); const floorY = hillAt(a.pos.x, a.pos.z) + 0.09 * s1; if (a.pos.y < floorY) { a.pos.y = floorY; if (a.v.y < -1.2) sound('thock', 0.12); a.v.y = a.v.y < -0.8 ? a.v.y * -0.38 : 0; a.v.x *= 1 - min(1, dt * 1.4); a.v.z *= 1 - min(1, dt * 1.4); } k = clamp(a.t); if (a.t < 0) { a.state = 'grow'; a.t = 0; } }
      a.show = k * (a.tr.gone && a.state !== 'fall' ? 0 : 1) * (snowOn > 0.4 && a.state !== 'fall' ? 0 : 1); if (FLAT) return; o3.position.copy(a.pos); o3.rotation.set(a.pos.z * 8, 0, -a.pos.x * 8); o3.scale.setScalar(max(0.001, s1 * a.show)); o3.updateMatrix(); farm.red.setMatrixAt(i, o3.matrix); o3.scale.setScalar(1); o3.rotation.set(0, 0, 0);
    });
    farm.red.instanceMatrix.needsUpdate = true;
  }

  // ----- National flags behind the farmhouse, on the right day -----
  const POLE = V(-2.75, 0.3, -6.4), flag = { on: '', up: 0 }, pole = bake(group(rod([0, 0, 0], [0, 5.1, 0], 0.04, 0xe8e4dc), at(ball(0.08, 0.08, 0.08, C.gold, { detail: 1 }), 0, 5.14, 0)), { ink: 0.012 }); at(pole, POLE.x, POLE.y, POLE.z); pole.visible = false; scene.add(pole);
  function flagPicture(which) { // drawn after the official construction sheets
    const W2 = which === 'cn' ? 480 : 640, H2 = 320, c = Object.assign(document.createElement('canvas'), { width: W2, height: H2 }), x = c.getContext('2d');
    const star5 = (cx, cy, r, n, inner, turn) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = turn + (i * PI) / n, q = i % 2 ? r * inner : r; x.lineTo(cx + sin(a) * q, cy - cos(a) * q); } x.closePath(); x.fill(); };
    if (which === 'cn') { const u1 = 16; x.fillStyle = '#ee1c25'; x.fillRect(0, 0, W2, H2); x.fillStyle = '#ffff00'; star5(5 * u1, 5 * u1, 3 * u1, 5, 0.382, 0); for (const [a, b] of [[10, 2], [12, 4], [12, 7], [10, 9]]) star5(a * u1, b * u1, u1, 5, 0.382, atan2(5 - a, b - 5)); return c; }
    x.fillStyle = '#00008b'; x.fillRect(0, 0, W2, H2); x.save(); x.beginPath(); x.rect(0, 0, 320, 160); x.clip(); const cross = (col1, w) => { x.strokeStyle = col1; x.lineWidth = w; x.beginPath(); x.moveTo(0, 0); x.lineTo(320, 160); x.moveTo(320, 0); x.lineTo(0, 160); x.stroke(); };
    cross('#fff', 32); // the red saltire is set off to one side in every quarter
    x.save(); x.beginPath(); for (const [a, b] of [[[160, 80], [0, 80], [0, 160], [160, 160]].slice(0, 0)].filter((v) => v.length)) x.moveTo(a, b); for (const t of [[0, 80, 0, 160], [320, 80, 320, 0], [160, 0, 0, 0], [160, 160, 320, 160]]) { x.moveTo(160, 80); x.lineTo(t[0], t[1]); x.lineTo(t[2], t[3]); x.closePath(); } x.clip(); cross('#e4002b', 21.4); x.restore();
    x.fillStyle = '#fff'; x.fillRect(0, 53.3, 320, 53.4); x.fillRect(133.3, 0, 53.4, 160); x.fillStyle = '#e4002b'; x.fillRect(0, 64, 320, 32); x.fillRect(144, 0, 32, 160); x.restore();
    x.fillStyle = '#fff'; star5(160, 240, 48, 7, 4 / 9, 0); for (const [a, b, r, n] of [[480, 320 * 5 / 6, 320 / 14, 7], [400, 140, 320 / 14, 7], [480, 320 / 6, 320 / 14, 7], [480 + 640 / 9, 320 * 89 / 240, 320 / 14, 7], [512, 320 * 13 / 24, 320 / 24, 5]]) star5(a, b, r, n, n === 5 ? 0.382 : 4 / 9, 0); return c;
  }
  let cloth = null;
  function flags(dt) {
    const want = (st.sky && st.sky.flag) || '';
    if (want !== flag.on) { flag.on = want; flag.up = lit ? 0 : 0.35; if (cloth) { cloth.removeFromParent(); cloth.geometry.dispose(); cloth.material.map.dispose(); cloth.material.dispose(); cloth = null; } pole.visible = Boolean(want); if (want && !FLAT) { const t = new THREE.CanvasTexture(flagPicture(want)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const len = want === 'cn' ? 1.65 : 2; cloth = new THREE.Mesh(new THREE.PlaneGeometry(len, want === 'cn' ? 1.1 : 1, 16, 4).translate(len / 2, 0, 0), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.9, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.22 })); cloth.userData.len = len; cloth.frustumCulled = false; scene.add(cloth); } }
    if (want) flag.up = min(1, flag.up + dt / 14); if (!cloth) return; cloth.position.set(POLE.x + 0.04, POLE.y + mix(1.6, 4.5, ease(flag.up)), POLE.z);
    const a = cloth.geometry.attributes.position, L = cloth.userData.len; for (let i = 0; i < a.count; i++) { const f = a.getX(i) / L, g = min(1, f * 1.6); a.setZ(i, sin(f * 7 - time * (3.2)) * 0.13 * g); } a.needsUpdate = true; cloth.rotation.z = -0.1 + sin(time * 0.9) * 0.03;
  }

  // ----- Campfire: burns from sunset until the farmer goes to bed, then it glows -----
  const flameMat = [0xff7a22, 0xffb52e, 0xfff0a0].map((c) => new THREE.MeshBasicMaterial({ color: c, fog: false, toneMapped: false })), flame = group(...[[0, 0, 0.17, 0.52, 0], [0.09, 0.03, 0.1, 0.32, 0], [-0.09, 0.02, 0.1, 0.36, 0], [0.01, 0.07, 0.11, 0.36, 1], [0, 0.11, 0.06, 0.2, 2]].map(([x, z, r, h, m]) => { const f = at(new THREE.Mesh(new THREE.ConeGeometry(r, h, 6).translate(0, h / 2, 0), flameMat[m]), x, 0.08, z); f.userData.r = rnd(0, 6); return f; }));
  at(flame, CAMP.x, 0, CAMP.z); const ember = at(new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 1).scale(1.2, 0.4, 1.2), new THREE.MeshBasicMaterial({ color: 0xff5a1e, fog: false })), CAMP.x, 0.05, CAMP.z), fireLight = at(new THREE.PointLight(0xff8a3c, 0, 6.5, 1.35), CAMP.x + 0.05, 0.75, CAMP.z + 0.15); scene.add(flame, ember, fireLight);
  let fireOn = 0, blaze = 0; const wantFire = () => (now.alt < 0.5 && air.rain < 0.15 && air.snow < 0.5 && !st.still ? (man.home || chad.asleep && late() ? 0.3 : 1) : 0), campfire = () => wantFire() === 1;
  const flick = (n) => { for (let i = 0; i < n; i++) bits.add('spark', CAMP.x + rnd(-0.1, 0.1), rnd(0.3, 0.5), CAMP.z + rnd(-0.08, 0.1), rnd(-0.2, 0.2), rnd(0.6, 1.5), rnd(-0.1, 0.1), rnd(0.8, 1.8), { g: -0.1, sway: 0.5, drag: 0.6 }); };
  function flames(dt) {
    fireOn = lit ? damp(fireOn, wantFire(), 1.2, dt) : wantFire(); blaze = damp(blaze, 0, 2, dt); const on = fireOn > 0.03; flame.visible = fireOn > 0.36; ember.visible = on; fireHalo.visible = on; const f = 0.88 + sin(time * 11) * 0.06 + sin(time * 17.3) * 0.05;
    flame.children.forEach((c, i) => { const w = time * (5 + i * 0.7) + c.userData.r, k = clamp((fireOn - 0.3) / 0.7) * (1 + blaze * 0.5); c.scale.set(k * (1 + sin(w * 1.3) * 0.12), k * (0.9 + sin(w * 1.9) * 0.2), k); c.rotation.set(0, w * 0.2, sin(w) * 0.13 - air.wind * 0.2); });
    ember.scale.setScalar(0.85 + f * 0.15); fireLight.intensity = fireOn * f * (7 + blaze * 5); fireHalo.material.opacity = fireOn * f * (0.5 + blaze * 0.2); if (flame.visible) { if (random() < dt * 4) flick(1); if (random() < dt * 0.35) sound('crackle', 0.15); }
  }

  // ----- Light of this hour, this weather and this mood -----
  const SHADE = new THREE.Color(0x7f8cff), SHADE2 = new THREE.Color(0x5a64c8), GOLD = new THREE.Color(0xffa526), fromLeft = V(-0.3, 0.37, -0.88), frontC = front.color.clone(), base = { sky: hemi.color.clone(), earth: hemi.groundColor.clone(), sun: sun.color.clone() }; let lowSun = 0;
  const col = new THREE.Color(), GREY = new THREE.Color(), now = { power: 3, fill: 1.5, front: 0.95, dir: V(-4, 8, 6), evil: 0, dark: 0, alt: 45 }; let lit = false;
  function light(dt) {
    const s = st.sky || CALM, k = lit ? 1 - Math.exp(-1.6 * dt) : 1, mood = st.caught || st.stage === 3 ? 'evil' : st.stage === 2 ? 'hungry' : '';
    now.alt = mix(now.alt, clamp(s.alt, -18, 62), k);
    const az = (s.az ?? (s.south ? 90 - 180 * s.track : 90 + 180 * s.track)) * PI / 180, rising = sin(az) > 0.001, list = HOURS[rising ? 'am' : 'pm']; // az: from north over east
    let i = 0; while (i < list.length - 2 && now.alt > list[i + 1].alt) i++;
    const a = list[i], b = list[i + 1], f = clamp((now.alt - a.alt) / (b.alt - a.alt)), [tint, much] = TINT[mood] || [GREY, 0], cloud = clamp((air.cloud - 0.35) / 0.65), day = clamp((now.alt + 4) / 5), night = clamp((-now.alt - 2) / 7), moonlight = 0.5 - 0.5 * cos(s.moon * PI * 2);
    const paint = (to, name, grey, t2 = 1) => { col.copy(a[name]).lerp(b[name], f); const l = col.r * 0.3 + col.g * 0.55 + col.b * 0.15; col.lerp(GREY.setRGB(l * 0.62, l * 0.68, l * 0.77), cloud * grey); if (much) col.lerp(tint, much * t2 * (0.45 + 0.55 * max(day, 0.25))); to.lerp(col, k); };
    paint(skyU.top.value, 'top', 0.75, 0.8); paint(skyU.mid.value, 'mid', 0.75); paint(skyU.low.value, 'low', 0.8); paint(skyU.sunC.value, 'sun', 0, 0);
    paint(base.sky, 'sky', 0.5, 0.5); paint(base.earth, 'earth', 0.5, 0.4); paint(base.sun, 'sun', 0.7, 0.5); paint(scene.fog.color, 'fog', 0.7, 0.7);
    now.power = mix(now.power, mix(a.power, b.power, f) * (1 - cloud * 0.6 - air.rain * 0.15) * mix(1, 0.72 + 0.5 * moonlight, night), k); now.fill = mix(now.fill, mix(a.fill, b.fill, f) * (1 - air.rain * 0.08), k); now.front = mix(now.front, mix(a.front, b.front, f), k);
    // Real directions: north is to the right, east behind the viewer. At night the moon stands in the middle of the picture
    const el = now.alt * PI / 180, dusk = Math.exp(-((now.alt / 7) ** 2)); if (now.alt > -4.5) tA.set(cos(el) * cos(az), max(0.28, sin(el)), cos(el) * sin(az)); else tA.set(0.1, 0.74, -0.66);
    const west = !rising; if (west && now.alt > -4.5) tA.lerp(fromLeft, THREE.MathUtils.smoothstep(40 - now.alt, 0, 25)); // the sun goes down on the left, behind the barn
    now.rising = rising; now.dir.lerp(tA.normalize().multiplyScalar(11), k); sun.intensity = now.power + flash * 2; hemi.intensity = now.fill + flash * 1.6 + spark * 0.5; front.intensity = now.front;
    // Warm and cool: what the low sun reaches turns gold, the shade turns a little blue. Clouds take it away.
    const fair = west ? 1 - cloud * cloud : 0, q = fair * 0.95 * Math.exp(-((now.alt / 9) ** 2)) * clamp((now.alt + 5) / 5), up = clamp((now.alt + 0.6) / 2.4); lowSun = fair * dusk * clamp((now.alt + 6.5) / 5);
    const after = rising ? 0 : clamp(-now.alt / 3), set = west ? clamp((now.alt + 7) / 3) : 0; // after sunset the ground takes the colour of the sky
    hemi.color.copy(base.sky).lerp(SHADE, 0.75 * q); hemi.groundColor.copy(base.earth).lerp(SHADE2, 0.7 * q); front.color.copy(frontC).lerp(SHADE, 0.3 * q).lerp(base.sky, 0.8 * after); sun.color.copy(base.sun).lerp(GOLD, 0.6 * q);
    front.intensity *= 1 + 0.55 * lowSun; hemi.intensity *= mix(1, mix(1.25, 1, up), set) * (1 + 0.14 * lowSun); sun.intensity *= mix(1, mix(0.12, (1 + 1.3 * lowSun) * (1 + 0.55 * q), up), set);
    sun.position.copy(now.dir).multiplyScalar(1.7);
    skyU.sunAt.value.set(west ? now.alt * 0.004 - 0.2 : clamp(cos(az) * 0.08, -0.035, 0.035) - 0.005, (now.alt + 1) * 0.0155 - 0.068, rising ? 1 : -1); skyU.moonAt.value.set(0, 0.092, -1); skyU.dusk.value = rising ? 0 : dusk;
    skyU.day.value = day; skyU.night.value = rising ? night : clamp((-now.alt - 4.5) / 8); // the first stars come out when it turns blue
    skyU.clear.value = (1 - cloud * 0.94) * (1 - air.fog * 0.95); for (const n of ['low', 'mid', 'top']) if (air.fog > 0.02) skyU[n].value.lerp(scene.fog.color, air.fog * (n === 'top' ? 0.6 : 0.95)); skyU.phase.value = s.moon; skyU.pulse.value = 1 + max(-0.3, moonSp.x); skyU.south.value = s.south ? -1 : 1; skyU.time.value = time; skyU.flash.value = flash; skyU.moonlight.value = moonlight;
    const dim = max(night, cloud * 0.35), flicker = 0.94 + sin(time * 9) * 0.03 + sin(time * 23) * 0.02;
    lamp.intensity = (11 * dim + lampOn * 14) * flicker; near.intensity = 4.2 * night + cloud * 0.8; { const who = man.home ? chad.pos : man.pos; near.position.set(who.x + 0.25, 1.55, who.z + 1.5); } bulb.material.color.setRGB(mix(0.45, 1, dim), mix(0.4, 0.8, dim), mix(0.35, 0.42, dim)); pane.material.opacity = damp(pane.material.opacity, dim * (man.home ? 0.6 : 1), 3, dt); halos.forEach((h) => { h.material.opacity = pane.material.opacity * h.userData.k * flicker; }); snowOn = lit ? damp(snowOn, s.cover || 0, 0.8, dt) : s.cover || 0; farm.grassMat.emissive.setRGB(0.5, 0.56, 0.64).multiplyScalar(snowOn * mix(0.3, 1, day));
    now.evil = mix(now.evil, mood === 'evil' ? 1 : 0, k); glow.color.set(0xffa448).lerp(col.set(0xff6a4a), now.evil); glow.intensity = (now.evil * 4.5 + (1 - now.evil) * dim * (man.home ? 3 : 6.5)) * flicker; at(glow, -3.75, 1.7, -2.1);
    if (u && u.beam > 0.02) { glow.color.set(0x9dffc8); glow.intensity = u.beam * 9 * flicker; glow.position.set(u.pos.x, 1.2, u.pos.z); }
    { const back = 11.4 * ((api.debug?.far ?? FAR) - 1); scene.fog.near = mix(13, 7, air.fog) + back; scene.fog.far = mix(mix(46, 34, air.rain), 17, air.fog) + back; }
    CLOUD.color.set(0xffffff).lerp(skyU.sunC.value, dusk * 0.55).lerp(col.set(0x76809a), cloud * 0.8).multiplyScalar(mix(0.3, 1, day)); CLOUD.emissive.copy(skyU.mid.value).multiplyScalar(mix(0.5, 0.75, day));
    farm.clouds.forEach((c, n) => { const on = clamp((air.cloud * 11 + (air.cloud > 0.08 ? 1 : 0) - n) * 1.5); c.visible = on > 0.02; { const q = c.userData.sq ? c.userData.sq.x : 0, k = c.userData.s * max(0.01, on) * (1 + cloud * 0.35); c.scale.set(k * (1 - q * 0.6), k * (1 + q), k); } });
  }

  // ----- Frame -----
  let W = 0, H = 0, ratio = min(2, devicePixelRatio || 1);
  let rim = null, weak = false, dot = 1; // dot: css pixels per drawn pixel of the pixel theme
  function size() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h;
    if (FLAT) { const dpr = devicePixelRatio || 1; dot = max(1, Math.round((h * dpr) / 240)) / dpr; const pw = Math.ceil(w / dot), ph = Math.ceil(h / dot); art.size(canvas, pw, ph); Object.assign(canvas.style, { width: `${pw * dot}px`, height: `${ph * dot}px`, imageRendering: 'pixelated' }); return; }
    renderer.setPixelRatio(ratio); renderer.setSize(w, h, false); if (rim) sizeRim(w, h); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  const sizeRim = (w, h) => { rim.size(w * ratio, h * ratio); rim.u.wide.value = 1.8 * ratio; };
  const render = () => {
    if (FLAT) { scene.updateMatrixWorld(); return art.frame(all()); }
    if (lowSun < 0.03 || weak) { rim?.dispose(); rim = null; return renderer.render(scene, cam); } // costs nothing the rest of the day
    if (!rim) { if (!renderer.extensions.has('EXT_color_buffer_float') && !renderer.extensions.has('EXT_color_buffer_half_float')) { weak = true; return renderer.render(scene, cam); } rim = rimPass(renderer); const c = renderer.getSize(new THREE.Vector2()); sizeRim(c.x, c.y); }
    tB.copy(skyU.sunAt.value).normalize().multiplyScalar(40).add(cam.position).project(cam); rim.u.sunP.value.set((tB.x + 1) / 2, (tB.y + 1) / 2); rim.u.k.value = 0.75 * lowSun; rim.u.haze.value = 0.16 * lowSun; rim.render(scene, cam);
  };
  // Everything pixel/paint.js needs to know
  const all = () => ({ man, chad, hens, farm, now, air, sky: skyU, time, st, u, bits, snowOn, flash, wet, puddles, glowing, rocket: stinger, alarm, flag, flagPicture, POLE, CAMP, SEAT, tub, cage, critter, animals: zoo, sparrow, saucer, pilot, rain, snow, dream, blaze, rising: now.rising, fire: fireOn, hungry: st.stage === 2, nest: nestG, egg, pet, lamp: min(1, bulb.material.color.r - 0.45 + lampOn), pane: pane.material.opacity, shake: (shakeT ? sin(time * 70) * shakeT * 8 : 0) + cos(clock * 53) * jolt * jolt * 5, sway: sin(clock * 61) * jolt * jolt * 6, hurt: hurt.c, empty });
  // Between the farm and the picture: where = [x, y] in css pixels, scaleOf = css pixels of one unit there
  const scr = V(), ray = new THREE.Raycaster(), cast = (x, y) => ray.setFromCamera(new THREE.Vector2((x / W) * 2 - 1, 1 - (y / H) * 2), cam); let empty = false;
  const where = (p) => { if (FLAT) { const v = art.at(p); return [v.x * dot, v.y * dot]; } scr.copy(p).project(cam); return [(scr.x + 1) * 0.5 * W, (1 - scr.y) * 0.5 * H]; };
  const scaleOf = (p) => (FLAT ? art.scaleAt(p.z) * dot : (H * 0.5) / (Math.tan((cam.fov * PI) / 360) * cam.position.distanceTo(p)));
  const groundAt = (x, y) => { if (FLAT) return art.groundAt(x / dot, y / dot); cast(x, y); const o = ray.ray.origin, d = ray.ray.direction, k = d.y < -0.001 ? -o.y / d.y : 99; return k < 40 ? [o.x + d.x * k, o.z + d.z * k] : null; };
  const skyAt = (x, y) => { if (FLAT) return art.skyAt(x / dot, y / dot, -8, V()); cast(x, y); return ray.ray.at(24, V()); };
  const discAt = () => { // sun or moon: x, y, radius
    if (FLAT) { const d = art.disc(); return d && d.map((v) => v * dot); } if (now.alt >= -2 && skyU.sunAt.value.z >= 0) return null;
    const p = V().copy(now.alt < -2 ? skyU.moonAt.value : skyU.sunAt.value).normalize().multiplyScalar(60).add(cam.position); return [...where(p), 3 * scaleOf(p)];
  };
  const boxOf = (x, y0, z, y1) => { const [bx, by] = where(V(x, y0, z)); return { x: bx, y: by, h: by - where(V(x, y1, z))[1] }; };
  function advance(dt) {
    size(); clock += dt; jolt = max(0, jolt - dt * 2.4); hurting(dt);
    if (stop > 0) { stop -= dt; return; } if (slow2 > 0) { slow2 -= dt; dt *= 0.35; }
    step = dt; time += dt;
    if (script && !st.still) {
      let guard = 0;
      if (typeof waitFor === 'number') waitFor -= dt;
      while (guard++ < 4 && (typeof waitFor === 'function' ? waitFor() : waitFor <= 0)) { const r = script.next(); waitFor = r.value ?? 0; if (waitFor === 0) break; }
    }
    [chad, ...hens].forEach((b, i) => { henLife(b, i, dt); if (b.faceH !== undefined && !b.busy) { b.h = turnTo(b.h, b.faceH, 7, dt); } if (b.busy) b.faceH = undefined; });
    if (caged) { chad.pos.set(0.45, 0, 0.45); chad.goal = null; chad.shake = chad.asleep ? 0 : 0.6; if (random() < dt * 0.5) chad.jump(1.5); } else chad.shake = 0;
    if (man.faceH !== undefined && !man.busy) man.h = turnTo(man.h, man.faceH, 7, dt); if (man.busy) man.faceH = undefined;
    bedtime(dt); playground(dt);
    separate(); birds().forEach((b) => { if (!b.held && !b.seated) aside(b.pos, CAMP, 0.55); }); if (!man.seat) { aside(man.pos, CAMP, 0.52); aside(man.pos, SEAT, 0.34); } flames(dt); if (tub.visible) aside(man.pos, TUB, 0.66); if (chad.seated) stay(); man.update(dt, time); { const k = mix(1, 0.66, clamp((-1.2 - man.pos.z) / 1.7)); man.root.scale.setScalar(k); man.root.visible = !man.home; }
    if (man.shiver > 0) { man.shiver -= dt; man.chest.scale.set(1 + sin(time * 17) * 0.015, 1, 1 + sin(time * 17) * 0.035); } else man.chest.scale.setScalar(1);
    birds().forEach((b) => b.update(dt, time));
    if (pet && pet.held) { // in his arms
      pet.lift = min(1, max(0, (pet.lift || 0) + dt * (pet.lower ? -1.8 : 1.8))); const e = ease(pet.lift), fit = min(1, 0.72 / pet.height), p = man.world(0.03, 0.02, 0.4);
      man.root.updateMatrixWorld(true); pet.root.position.lerpVectors(pet.pos, p, e); pet.root.scale.setScalar(pet.scale * mix(1, fit, e)); pet.root.rotation.set(-0.12 * e, man.h + 0.35 * e, man.torso.rotation.z * 1.2 * e);
    } if (pet !== chad) chad.root.scale.setScalar(damp(chad.root.scale.x, chad.scale, 6, dt));
    cage.position.y = cageY; bits.update(dt); farm.wind.value += dt * (0.7 + air.wind * 2.4); farm.sails.rotation.z = farm.sails.rotation.z - dt * (0.35 + air.wind * 3.2 + gust); farm.clouds.forEach((c, i) => { c.position.x += dt * (0.05 + air.wind * 0.35 + i * 0.01 + (c.userData.rush || 0)); if (c.position.x > 24) c.position.x = -24; });
    const e2 = egg; e2.rotation.z = st.loot ? sin(time * 13) * 0.13 * max(0, sin(time * 2.2)) : 0; e2.position.y = st.loot ? abs(sin(time * 3)) * 0.1 : 0; if (random() < dt * (st.loot ? 5 : 0.7)) bits.add('star', 2.75 + rnd(-0.35, 0.35), rnd(0.35, 0.85), 1.4, 0, rnd(0.1, 0.35), 0, 0.8, { g: 0, size: rnd(0.35, 0.8), flat: true });
    flags(dt); visitor(dt); weather(dt); fireworks(dt); light(dt); if (random() < dt * 0.07 && !panic && !sleeps('hen0')) sound('cluck', 0.22);
    if (now.alt < -7 && air.rain < 0.05 && air.snow < 0.05 && random() < dt * 3) bits.add('fly', rnd(-5, 5), rnd(0.15, 0.9), rnd(-2.5, 2.4), rnd(-0.15, 0.15), rnd(-0.03, 0.12), rnd(-0.1, 0.1), rnd(2.5, 5), { g: 0, sway: 0.35, flat: true, spin: 1 });
    // Camera: calm, a little closer for tender moments
    unbreak(); zoom = damp(zoom, zoomTo, 1.8, dt); lookX = damp(lookX, clamp(((man.home ? 0 : man.pos.x) + chad.pos.x) / 2, -1.2, 1.2), 1.2, dt); shakeT = max(0, shakeT - dt);
    const sx = shakeT ? sin(time * 70) * shakeT * 0.12 : 0, wide = clamp((cam.aspect - 1.5) / 1.6);
    const far = api.debug?.far ?? FAR; cam.fov = mix(26, 20.5, zoom); cam.position.set(sin(time * 0.12) * 0.35 + lookX * mix(0.25, 0.7, zoom), mix(2.4 + (far - 1) * 1.6, 2.2, zoom) + sx, mix(11.4 * far, 11.4, zoom) - wide * 0.6); cam.lookAt(lookX * mix(0.35, 0.95, zoom) + sx, mix(1.74 + (far - 1) * 1.9, 1.3, zoom), 0); cam.updateProjectionMatrix();
    sky.position.copy(cam.position);
  }
  // One broken number would spread to the camera and leave the picture black until the app is opened again
  function unbreak() {
    [man, ...birds()].forEach((b) => { if (!Number.isFinite(b.h)) b.h = 0; if (!Number.isFinite(b.pos.x + b.pos.y + b.pos.z)) { b.goal = null; b.pos.set(b === man ? -1.6 : 0.6, 0, 0.5); } });
    if (!Number.isFinite(lookX)) lookX = 0; if (!Number.isFinite(zoom)) zoom = zoomTo = 0;
  }
  let frame = 0, last = 0, raf = 0, slow = 0, count = 0, dead = false;
  function draw() { if (jolt && !FLAT) { const k = jolt * jolt; cam.rotateZ(sin(clock * 47) * k * 0.02); cam.translateX(sin(clock * 61) * k * 0.16); cam.translateY(cos(clock * 53) * k * 0.13); } render(); if (frame++ % 2 === 0) api.layout({ hero: boxOf(chad.root.position.x, chad.root.position.y, chad.root.position.z, chad.root.position.y + chad.height), man: man.home ? null : boxOf(man.pos.x, 0, man.pos.z, man.down > 0.5 ? 0.7 : 2.05 * man.root.scale.x), ufo: u && u.seen && !u.friend && !u.alert && !u.gone ? ((r) => ({ x: r[0], y: r[1] + r[3], w: r[2] * 2, h: r[3] * 2 }))(reach(u.pos)) : null, chest: boxOf(2.75, 0, 1.2, 0.85) }); }
  function loop(ts) {
    if (dead) return; raf = requestAnimationFrame(loop);
    if (api.paused()) { last = 0; return; }
    const dt = last ? (ts - last) / 1000 : 0.016; if (st.still) return; if (last && dt < (FLAT ? 0.044 : 0.0145)) return; last = ts;
    for (let k = min(0.1, dt); k > 0.001; k -= 0.05) advance(min(0.05, k)); draw();
    // Weak phones get fewer pixels instead of a slow picture
    if (dt < 0.2 && !FLAT) { slow = slow * 0.96 + dt * 0.04; if (++count > 90 && slow > 0.026 && ratio > 1) { ratio = max(1, ratio - 0.35); W = 0; count = 0; } else if (count > 200 && slow > 0.03 && rim) { weak = true; count = 0; } else if (count > 200 && slow > 0.036 && sun.shadow.mapSize.x > 1024) { sun.shadow.mapSize.set(1024, 1024); sun.shadow.map?.dispose(); sun.shadow.map = null; count = 0; } }
  }
  const lost = new Promise((r) => canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); r(); }));
  const scenePlay = {
    canvas, lost,
    set(n) {
      const wasStage = st.stage, wasCaught = st.caught, swap = Boolean(n.aunt) !== Boolean(st.aunt); const form = n.form, hat = n.sky?.hat || '', outfit = n.outfit || ''; if (n.ufo && !st.ufo && api.debug?.visit == null) nextVisit = OMEN + rnd(4, 12); Object.assign(st, { aunt: Boolean(n.aunt), chase: n.chase, loot: n.loot, still: n.still, ufo: Boolean(n.ufo), show: n.show || 0, sky: n.sky ? { ...CALM, ...n.sky } : null });
      if (form !== st.form || hat !== st.hat || outfit !== st.outfit) { st.form = form; st.hat = hat; st.outfit = outfit; setChad(form); if (caged) toCamera(chad, 0.2); }
      if (typeof n.hour === 'number') st.hour = n.hour; if (n.awake) n.awake.forEach((x) => awake.add(x));
      const stage = n.caught ? 3 : n.stage; st.caught = n.caught;
      if (stage !== wasStage || n.caught !== wasCaught || swap) { st.stage = stage; const fresh = !man; if (!man || swap || man.stage !== stage) setMan(stage); if (fresh) man.pos.set(-1.6, 0, 0.4);
        if (n.caught && (fresh || n.still)) { caged = true; cage.visible = true; cage.position.set(0.45, 0, 0.45); cageY = 0; chad.h = 0.2; } else if (n.still) { caged = false; cage.visible = false; }
        if (fresh) settle(); restart(); }
      setGone(n.gone, n.still); st.back = n.back || []; st.back.filter((id) => !things.some((t) => t.id === id)).forEach((id) => setTimeout(() => api.returned?.(id))); // a thing that this picture does not have
      if (st.still) { man.h = 0.45; man.hold(...(st.caught ? ['key'] : [['bowl'], ['spoon'], ['pan', 'knife']][stage - 1])); man.do(['bowl', 'rub', 'idle'][stage - 1], ['laugh', 'hungry', 'evilgrin'][stage - 1]); if (raf) { for (let k = 0; k < 30; k++) advance(0.05); draw(); } }
    },
    get visitor() { if (!u && st.ufo && nextVisit <= OMEN && !st.still && !man?.home && !chad?.asleep && !leaving) return 'soon'; return u && !(u.gone && u.age > (u.left ??= u.age) + 1.2) ? (u.friend ? 'friend' : 'here') : ''; },
    ufoTap, tap, poke: () => poke(chad), asleep: () => Boolean(chad && chad.asleep),
    /** He or she hums. Tells the mood, or '' while the last hum is still going on. */
    manTap() {
      if (!man || man.home || st.still) return '';
      const mood = man.stage === 3 || (u && u.seen && !u.gone && !u.friend) ? 'angry' : pet ? 'fond' : hens.some((b) => b.stolen) ? 'sad' : man.stage === 1 && time - (man.hummed ?? -9) < 5 ? 'fond' : 'calm';
      if (!man.greet(mood)) return ''; man.hummed = time; sound(`hum-${man.aunt ? 'aunt' : 'uncle'}-${mood}`); if (mood === 'fond') hearts(man.pos, 2); return mood;
    },
    heroTap() {
      touched = time;
      if (chad.asleep) { if (mayWake()) { wake(chad); voiceOf(chad); } else { chad.nudge(); zeds(chad.pos, chad.height + 0.1, 2); sound('snore', 0.5); } return; }
      voiceOf(chad); if (chad.seated) chad.sq.kick(1.2);
      if (!chad.held) { chad.jump(2.5); puff(chad.pos, 5, 'star'); } chad.joy = 1; hearts(chad.pos, chad.height + 0.15); setTimeout(() => { if (!chad.held) chad.joy = 0; }, 900); },
    start() { size(); for (let k = 0; k < (st.still ? 30 : 1); k++) advance(0.03); draw(); raf = requestAnimationFrame(loop); host.appendChild(canvas); },
    destroy() { dead = true; cancelAnimationFrame(raf); canvas.remove(); rim?.dispose(); scene.traverse((o) => { o.geometry?.dispose(); }); renderer?.dispose(); renderer?.forceContextLoss(); },
    /** What the UFO may take, one of each kind, each alone on an empty picture */
    kinds: () => [...new Set(things.map((t) => kindOf(t.id)))],
    thingPicture(kind, size, type) {
      const t = things.find((x) => kindOf(x.id) === kind); if (FLAT) { art.alone(t.b ? t.b.flat.name : t.o.kind === 'tree' ? 'tree0' : t.o.kind === 'pine' ? 'pine1' : t.o.kind === 'pumpkin' ? 'pump0' : t.o.kind, canvas); W = 0; return canvas.toDataURL(type); }
      this.set({ form: 4, stage: 1, caught: false, chase: 0, loot: false, still: true }); st.stage = 1; lit = false; weather(1); light(1);
      const seen = scene.children.map((c) => [c, c.visible]), g = t.b ? t.b.root : t.o.g, home = g.parent, pos = g.position.clone(), rot = g.rotation.clone(); seen.forEach(([c]) => { if (!c.isLight) c.visible = false; });
      scene.add(g); g.visible = true; g.position.set(0, 0, 0); if (t.b) g.rotation.set(0, 0.75, 0); g.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(g), mid = b.getCenter(V()), r = b.getSize(V()).length() / 2, c2 = new THREE.OrthographicCamera(-r, r, r, -r, 0.1, 60); c2.position.set(mid.x, mid.y + 3, mid.z + 14); c2.lookAt(mid); c2.zoom = 1.2; c2.updateProjectionMatrix(); scene.fog.near = 80; scene.fog.far = 90;
      renderer.setPixelRatio(1); renderer.setSize(size, size, false); renderer.setClearColor(0, 0); renderer.render(scene, c2); const url = canvas.toDataURL(type, 0.85);
      home.add(g); g.position.copy(pos); g.rotation.copy(rot); seen.forEach(([c, v]) => { c.visible = v; }); W = 0; return url;
    },
    /** Still pictures for the theme folder: what = 1..3 (his portrait) or 'farm'. */
    picture(what, w, h, type, aunt = false) {
      const seen = scene.children.map((c) => [c, c.visible]), c2 = new THREE.PerspectiveCamera(21.5, w / h, 0.5, 90), man3 = what !== 'farm';
      this.set({ form: 4, stage: man3 ? what : 1, aunt, caught: false, chase: 0, loot: false, still: true });
      if (man3) { man.pos.set(0, 0, 0); man.h = [0.35, 0.3, 0.45][what - 1]; if (what === 3) man.do('chase', 'rage'); lit = false; for (let k = 0; k < 60; k++) { man.look = null; man.pos.set(0, 0, 0); man.goal = null; time = 3; man.blink = 2; step = 0.03; man.update(0.03, time); } }
      lit = false; st.stage = 1; weather(1); light(1);
      if (FLAT) { if (man3) art.portrait(man, w, h, canvas); else { art.size(canvas, w, h); empty = true; fireOn = 0; render(); empty = false; } W = 0; return canvas.toDataURL(type, 0.9); }
      scene.children.forEach((c) => { if (!c.isLight) c.visible = man3 ? c === man.root : c === sky || c === farm.root; });
      if (man3) { c2.position.set(0, 1.35, 7); c2.lookAt(0, 1.14, 0); } else { c2.fov = 26; c2.position.set(0, 2.4 + (FAR - 1) * 1.6, 11.4 * FAR); c2.lookAt(0, 1.74 + (FAR - 1) * 1.9, 0); }
      c2.updateProjectionMatrix(); renderer.setPixelRatio(1); renderer.setSize(w, h, false); if (man3) { scene.fog.near = 80; scene.fog.far = 90; }
      renderer.setClearColor(0, 0); renderer.render(scene, c2);
      const url = canvas.toDataURL(type, 0.9); seen.forEach(([c, v]) => { c.visible = v; }); W = 0; return url;
    },
    advance, draw, get state() { return { alarm, doing, pet, fire: fireOn, sun: sun.position, sunAt: skyU.sunAt.value, farm, critter, awake, touches: (x, y) => { cam.updateMatrixWorld(); return touches(x, y); }, snowOn, apples: farm.apples, line, where: (p) => { cam.updateMatrixWorld(); return where(p); }, man, chad, hens, st, u, get rocket() { return stinger; }, glowing, golden: !!rim, warm: sun.color, shade: hemi.color, mid: skyU.mid.value, info: renderer ? renderer.info.render : null }; }
  };
  return scenePlay;
}
