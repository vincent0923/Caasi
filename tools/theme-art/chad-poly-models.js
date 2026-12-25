// Low-poly 3D models for the Chad 3D theme. Used by chad-poly-render.js (still pictures) and scene3d.js (live scene).
// userData.part marks the pieces the live scene moves.
// Every shape follows the kid's pen drawings (tools/theme-art/pixel/ has the pixel version).
import * as THREE from 'three';

const C = {
  white: 0xfffaf0, belly: 0xffefd6, yellow: 0xffd65c, red: 0xf0493e, beak: 0xffa826, leg: 0xf58a2c, ink: 0x2b2430,
  black: 0x453b52, shell: 0xfff1dc, wood: 0xb9763f, gold: 0xffc53a, coat: 0xffd866, feather: 0xf3c044, hair: 0x4b352c, blue: 0x4fb4e8, green: 0x7cc65a,
};
const hash = (x, y, z, s = 0) => { const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.3) * 43758.5453; return v - Math.floor(v); };

function material(color, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.72, metalness: 0, flatShading: true, vertexColors: true, ...extra });
}
/** Splits a geometry into single facets, moves its corners a little and tints each facet slightly. */
function facet(geo, color, { jitter = 0.03, tint = 0.05, extra } = {}) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => Math.round(v * 1000) / 1000);
    p.setXYZ(i, x + (hash(x, y, z, 1) - 0.5) * jitter, y + (hash(x, y, z, 2) - 0.5) * jitter, z + (hash(x, y, z, 3) - 0.5) * jitter);
  }
  for (let i = 0; i < p.count; i += 3) {
    const t = 1 - hash(p.getX(i), p.getY(i + 1), p.getZ(i + 2), 4) * tint;
    for (let k = 0; k < 9; k++) col[i * 3 + k] = t;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, material(color, extra));
  m.castShadow = m.receiveShadow = true;
  return m;
}
const at = (m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
const ball = (rx, ry, rz, color, o = {}) => facet(new THREE.IcosahedronGeometry(1, o.detail ?? 2).scale(rx, ry, rz), color, o);
/** Turned shape from a list of [radius, height]. */
const turned = (profile, color, seg = 11, o = {}) => facet(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg), color, o);
const cone = (r, h, seg, color, o) => facet(new THREE.ConeGeometry(r, h, seg), color, o);
const box = (w, h, d, color, o) => facet(new THREE.BoxGeometry(w, h, d), color, { jitter: 0.01, ...o });
const rod = (a, b, r, color, seg = 6) => {
  const [p, q] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
  const m = facet(new THREE.CylinderGeometry(r, r, p.distanceTo(q), seg), color, { jitter: 0 });
  m.position.copy(p).lerp(q, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.sub(p).normalize());
  return m;
};
function smooth(r, color, rough = 0.18) {
  return new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ color, roughness: rough }));
}
/** Depth of the body surface at (x, y), looking from the front. */
function front(body, x, y) {
  body.updateMatrixWorld(true);
  const hit = new THREE.Raycaster(new THREE.Vector3(x, y, 9), new THREE.Vector3(0, 0, -1)).intersectObject(body, true)[0];
  return hit ? hit.point.z : 0;
}

// Set while drawing an animation frame: act = walk | eat | happy | ..., t = 0..1 inside the loop
let pose = null;
const swing = (offset = 0) => (pose?.act === 'walk' ? Math.sin((pose.t + offset) * Math.PI * 2) : 0);

// --- Chicken parts ---
function comb(s = 1) {
  const g = new THREE.Group();
  g.add(at(ball(0.13, 0.17, 0.09, C.red, { detail: 1 }), 0, 0.03, 0.15), at(ball(0.15, 0.22, 0.1, C.red, { detail: 1 }), 0, 0.09, 0), at(ball(0.12, 0.16, 0.09, C.red, { detail: 1 }), 0, 0.02, -0.16));
  g.scale.setScalar(s);
  return g;
}
function face(g, body, y, { gap = 0.24, eye = 0.075, s = 1, lens = 0, wattle = true } = {}) {
  for (const x of [-gap, gap]) {
    const z = front(body, x, y), e = at(new THREE.Group(), x, y, z);
    e.userData = { part: 'eye' };
    if (lens) {
      const w = smooth(lens, 0xffffff, 0.35); w.scale.z = 0.5;
      e.add(w, at(smooth(lens * 0.62, C.ink), x * -0.06, 0, lens * 0.24), at(smooth(lens * 0.2, 0xffffff), x * -0.06 - lens * 0.2, lens * 0.24, lens * 0.8));
    } else {
      const b = smooth(eye, C.ink); b.scale.set(0.9, 1.15, 0.6);
      e.add(b, at(smooth(eye * 0.3, 0xffffff), -eye * 0.25, eye * 0.45, eye * 0.5));
    }
    g.add(e);
    g.add(at(ball(0.09 * s, 0.05 * s, 0.03, 0xffb3a1, { detail: 1 }), x * 1.45, y - 0.17 * s, front(body, x * 1.45, y - 0.17 * s)));
  }
  const by = y - 0.13 * s, bz = front(body, 0, by);
  const beak = cone(0.13 * s, 0.3 * s, 4, C.beak, { jitter: 0 });
  beak.scale.y = 1; beak.scale.x = 1.15;
  g.add(at(beak, 0, by, bz + 0.09 * s, Math.PI / 2, 0, 0));
  if (wattle) g.add(at(ball(0.065 * s, 0.12 * s, 0.05 * s, C.red, { detail: 1 }), 0, by - 0.17 * s, bz + 0.05 * s));
}
function leg(x, top, z = 0) {
  const g = new THREE.Group();
  const y = -top;
  g.add(rod([0, 0, 0], [0, y + 0.06, 0], 0.045, C.leg));
  for (const a of [-0.6, 0, 0.6]) g.add(rod([0, y + 0.05, 0], [Math.sin(a) * 0.24, y + 0.035, Math.cos(a) * 0.24], 0.04, C.leg, 5));
  g.add(rod([0, y + 0.05, 0], [0, y + 0.035, -0.13], 0.035, C.leg, 5));
  const side = x < 0 ? 0 : 0.5;
  g.userData = { part: 'leg', side: x < 0 ? -1 : 1, top };
  return at(g, x, top + Math.max(0, swing(side + 0.25)) * 0.13, z, -swing(side) * 0.75);
}
/** Wing made of three overlapping feathers. side: -1 left, 1 right. lift: 0 hanging, 1 raised. */
function wing(side, x, y, z, { s = 1, lift = 0, color = C.feather } = {}) {
  const g = new THREE.Group();
  [[0, 0, 0.34], [-0.13, -0.1, 0.27], [-0.24, -0.17, 0.2]].forEach(([dz, dy, h], i) => {
    g.add(at(ball(0.09, h, 0.16, color, { detail: 1 }), 0.02 * i, dy - 0.12, dz, 0.35 + i * 0.12, 0, 0));
  });
  g.scale.setScalar(s);
  g.userData = { part: 'wing', side };
  return at(g, side * x, y, z, 0, 0, side * (0.28 + lift * 2.1 + Math.abs(swing()) * 0.35 + (pose?.act === 'happy' ? 0.5 + pose.t * 0.7 : 0)));
}
function tail(x, y, z, color = C.black, s = 1) {
  const g = new THREE.Group();
  [-0.75, -0.38, 0, 0.38, 0.75].forEach((a, i) => {
    const f = ball(0.1, 0.42 - Math.abs(a) * 0.12, 0.055, color, { detail: 1 });
    f.position.set(Math.sin(a) * 0.3, Math.cos(a) * 0.3, -0.02 * Math.abs(i - 2));
    f.rotation.z = -a;
    g.add(f);
  });
  g.scale.setScalar(s);
  g.userData = { part: 'tail' };
  return at(g, x, y, z, -0.75, 0, 0);
}

// Holiday hats, brim at y = 0 and about 0.43 wide
let hat = '';
const setHat = (name) => { hat = hats[name] ? name : ''; };
const hats = {
  none: () => new THREE.Group(), // an outfit brings its own head gear, see outfits.js
  party() {
    const g = new THREE.Group();
    for (let i = 0; i < 5; i++) { const r = (t) => 0.42 * (1 - t); g.add(at(facet(new THREE.CylinderGeometry(r((i + 1) / 5) + 0.001, r(i / 5), 0.19, 9), i % 2 ? C.gold : C.blue, { jitter: 0 }), 0, 0.19 * (i + 0.5), 0)); }
    g.add(at(ball(0.12, 0.12, 0.12, C.red, { detail: 1 }), 0, 0.98, 0));
    return g;
  },
  santa() {
    const g = new THREE.Group();
    g.add(at(facet(new THREE.TorusGeometry(0.43, 0.12, 6, 12), 0xffffff, { jitter: 0.03 }), 0, 0, 0, Math.PI / 2), turnedAt([[0.43, 0], [0.4, 0.22], [0.3, 0.45], [0.2, 0.58], [0, 0.62]], C.red, 0.02, 10));
    g.add(rodTaper([0.08, 0.52, 0], [0.5, 0.48, 0.05], 0.2, 0.13, C.red), rodTaper([0.48, 0.5, 0.05], [0.72, 0.16, 0.1], 0.14, 0.07, C.red), at(ball(0.15, 0.15, 0.15, 0xffffff, { detail: 1 }), 0.74, 0.06, 0.1));
    return g;
  },
  // The hat of the God of Wealth: red and gold, a gold ingot in front, a wing on each side
  wealth() {
    const g = new THREE.Group(), gold = { jitter: 0, extra: { metalness: 0.3, roughness: 0.35 } };
    g.add(turnedAt([[0.44, -0.04], [0.46, 0.24], [0.4, 0.3]], C.red, 0, 12), turnedAt([[0.36, 0.24], [0.37, 0.5], [0.28, 0.62], [0, 0.66]], 0xc9302c, 0, 12));
    for (const [r, y] of [[0.455, 0], [0.45, 0.26]]) g.add(at(facet(new THREE.TorusGeometry(r, 0.045, 6, 14), C.gold, gold), 0, y, 0, Math.PI / 2));
    g.add(at(ball(0.2, 0.09, 0.08, C.gold, gold), 0, 0.12, 0.46), at(ball(0.09, 0.1, 0.08, 0xffd968, gold), 0, 0.19, 0.46), at(ball(0.075, 0.075, 0.06, C.red, { detail: 1 }), 0, 0.42, 0.37));
    for (const x of [-1, 1]) g.add(rod([x * 0.4, 0.2, -0.08], [x * 0.68, 0.24, -0.08], 0.035, C.gold), at(ball(0.3, 0.13, 0.04, C.gold, gold), x * 0.86, 0.27, -0.08, 0, 0, x * 0.12), at(ball(0.23, 0.085, 0.05, C.red, { jitter: 0 }), x * 0.86, 0.27, -0.07, 0, 0, x * 0.12));
    return g;
  }
};
/** What he wears on his head: his comb, or today's hat with its brim at height hy. */
function crest(s, x, y, z, hy, hs, rx = 0) {
  if (!hat) return at(comb(s), x, y, z, rx);
  const h = hats[hat](); h.scale.setScalar(hs);
  return at(h, x, hy, z, rx - 0.06);
}
/** The striped bucket he likes to hide in. */
function tub() {
  const g = new THREE.Group();
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, step = Math.PI / 7;
    const slat = facet(new THREE.CylinderGeometry(0.84, 0.6, 1.08, 1, 1, true, a, step), i % 2 ? C.red : 0xffffff, { jitter: 0, extra: { side: THREE.DoubleSide } });
    g.add(at(slat, 0, 0.56, 0));
  }
  g.add(at(facet(new THREE.TorusGeometry(0.85, 0.065, 6, 14), C.red, { jitter: 0 }), 0, 1.1, 0, Math.PI / 2, 0, Math.PI / 14));
  g.add(at(facet(new THREE.CylinderGeometry(0.33, 0.33, 0.05, 12), C.gold, { jitter: 0 }), 0, 0.57, 0.77, Math.PI / 2 - 0.2), at(star(0.21, C.red), 0, 0.575, 0.8, -0.2));
  return g;
}

/** Sunglasses on a round head. */
function shades(g, body, y, s = 1) {
  const z = front(body, 0.2 * s, y) + 0.06 * s;
  for (const x of [-0.22 * s, 0.22 * s]) {
    const lens = facet(new THREE.CylinderGeometry(0.2 * s, 0.17 * s, 0.07 * s, 7), C.ink, { jitter: 0, extra: { roughness: 0.15 } });
    g.add(at(lens, x, y, z, Math.PI / 2, 0, 0));
    g.add(at(box(0.1 * s, 0.025 * s, 0.01, 0x9fd8ff), x - 0.03 * s, y + 0.07 * s, z + 0.04 * s, 0, 0, 0.6));
    g.add(rod([Math.sign(x) * 0.4 * s, y + 0.05 * s, z - 0.02], [Math.sign(x) * 0.53 * s, y + 0.06 * s, body.position.z], 0.025 * s, C.ink));
  }
  g.add(at(box(0.16 * s, 0.05 * s, 0.05 * s, C.ink), 0, y + 0.05 * s, z));
}
/** Wraps finished pieces in a marked part that turns around (x, y, z). */
function movable(part, pieces, x, y, z) {
  const g = new THREE.Group();
  pieces.position.set(-x, -y, -z); g.add(pieces); g.userData = { part };
  return at(g, x, y, z);
}

// --- Chad growing up, smallest to biggest. Chick, cool and flyer fill gaps between the drawings ---
const forms = {
  // Too young to walk: the bird is a part of its own, so it can lean out and duck while the shell stays put
  egg() {
    const g = new THREE.Group(), bird = new THREE.Group();
    const body = at(ball(0.56, 0.68, 0.54, C.yellow), 0, 0.86, 0);
    bird.add(body);
    if (hat) bird.add(crest(0.72, 0, 1.53, 0, 1.31, 0.98));
    else { // the top of the shell is still on his head
      const lid = new THREE.LatheGeometry([[0.6, 1.24], [0.61, 1.36], [0.5, 1.6], [0.3, 1.78], [0, 1.86]].map(([r, y]) => new THREE.Vector2(r, y)), 14), q = lid.attributes.position;
      for (let i = 0; i < q.count; i++) if (q.getY(i) < 1.3) q.setY(i, 1.27 + (Math.floor(i / 5) % 2 ? 0.1 : -0.1));
      bird.add(at(facet(lid, C.shell, { jitter: 0.015, extra: { side: THREE.DoubleSide } }), 0.03, 0.05, -0.05, -0.12, 0, -0.07));
    }
    const pts = [[0, 0.02], [0.36, 0.06], [0.6, 0.26], [0.71, 0.52], [0.7, 0.78]];
    const shell = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 14);
    const p = shell.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.7) p.setY(i, 0.74 + (Math.floor(i / pts.length) % 2 ? 0.17 : -0.09));
    g.add(facet(shell, C.shell, { jitter: 0.015, extra: { side: THREE.DoubleSide } }));
    face(bird, body, 1.08, { gap: 0.21, lens: 0.155, s: 0.82, wattle: false });
    [[0.24, 0.74], [0.3, 0.6], [0.2, 0.48], [0.27, 0.34]].reduce((a, b) => { const on = ([x, y]) => [x, y, front(g, x, y) + 0.004]; g.add(rod(on(a), on(b), 0.013, 0xb99a78, 4)); return b; });
    g.add(movable('sit', bird, 0, 0.5, 0));
    g.userData.seated = true;
    return g;
  },
  // Just hatched: built like the other yellow chicks, but bigger and cooler
  chick() {
    const g = new THREE.Group(), top = new THREE.Group();
    const head = at(ball(0.45, 0.42, 0.42, 0xffdf66), 0, 1.36, 0.08);
    top.add(head);
    if (hat) top.add(crest(0.62, 0, 1.76, 0.08, 1.6, 0.88));
    else for (const a of [-0.55, -0.05, 0.45]) top.add(rod([a * 0.08, 1.74, 0.06], [a * 0.2, 1.93, 0.04], 0.02, C.hair, 4), rod([a * 0.2, 1.93, 0.04], [a * 0.48, 2.05, 0.08], 0.015, C.hair, 4));
    shades(top, head, 1.42, 0.84);
    top.add(at(cone(0.1, 0.22, 4, C.beak, { jitter: 0 }), 0, 1.25, front(head, 0, 1.25) + 0.07, Math.PI / 2));
    g.add(at(ball(0.5, 0.46, 0.5, C.yellow), 0, 0.78, 0), movable('neck', top, 0, 1.05, 0.05));
    g.add(wing(-1, 0.47, 0.92, 0, { s: 0.62, color: 0xf6c437, lift: 0.12 }), wing(1, 0.47, 0.92, 0, { s: 0.62, color: 0xf6c437, lift: 0.12 }));
    g.add(tail(0, 0.92, -0.4, 0xf6c437, 0.34), leg(-0.17, 0.42), leg(0.17, 0.42));
    g.userData.waddle = 0.17;
    return g;
  },
  noodle() {
    const g = new THREE.Group();
    const head = at(ball(0.46, 0.42, 0.42, C.yellow), 0, 1.75, 0);
    g.add(head, turnedAt([[0.15, 0], [0.11, 0.25], [0.11, 0.5], [0.16, 0.72]], C.yellow, 0.86, 8));
    g.add(at(ball(0.48, 0.34, 0.44, C.yellow), 0, 0.72, 0), crest(0.72, 0, 2.17, 0, 1.97, 0.93));
    g.add(wing(-1, 0.46, 0.86, 0, { s: 0.68, color: C.yellow, lift: 0.18 }), wing(1, 0.46, 0.86, 0, { s: 0.68, color: C.yellow, lift: 0.18 }), leg(-0.18, 0.5), leg(0.18, 0.5));
    face(g, head, 1.8, { gap: 0.17, eye: 0.065, s: 0.85 });
    g.add(tail(0, 0.84, -0.36, C.yellow, 0.42));
    return g;
  },
  // Between the drawings: spiky hair, sunglasses, wings on his hips
  cool() {
    const g = new THREE.Group();
    const body = turnedAt([[0, 0], [0.36, 0.02], [0.6, 0.2], [0.64, 0.45], [0.55, 0.72], [0.49, 0.95], [0.5, 1.18], [0.43, 1.42], [0.24, 1.58], [0, 1.62]], C.coat, 0.48, 12);
    g.add(body, tail(0, 0.95, -0.5, C.feather, 0.45), leg(-0.22, 0.52), leg(0.22, 0.52));
    if (hat) g.add(crest(1, 0, 2.1, 0, 1.92, 1));
    else for (const [x, z, h, lean] of [[0, 0.3, 0.5, 0.35], [0, 0.12, 0.72, 0.12], [0.02, -0.08, 0.78, -0.12], [0, -0.28, 0.6, -0.45], [-0.17, 0.2, 0.42, 0.2], [0.17, 0.2, 0.46, 0.2], [-0.2, 0, 0.5, 0], [0.2, 0, 0.56, 0], [-0.17, -0.2, 0.46, -0.3], [0.18, -0.2, 0.46, -0.3], [-0.32, 0.06, 0.28, 0.1], [0.32, 0.06, 0.3, 0.1]]) {
      g.add(at(cone(0.17, h, 4, C.hair, { jitter: 0.03, tint: 0.16 }), x * 1.12 + 0.03, 2.0 - Math.abs(x) * 0.45 - Math.abs(z) * 0.3 + h * 0.36, z, lean, 0.5, -x * 1.5 - 0.12));
    }
    shades(g, body, 1.66, 0.98);
    g.add(at(cone(0.12, 0.26, 4, C.beak, { jitter: 0 }), 0, 1.44, front(body, 0, 1.44) + 0.08, Math.PI / 2));
    for (const side of [-1, 1]) {
      const w = new THREE.Group(), long = (a, b, r, c) => { const m = rodTaper(a, b, r, r * 0.75, c); m.scale.z = 0.6; return m; };
      w.add(long([0, 0.04, 0], [side * 0.3, -0.26, 0.02], 0.13, C.feather), at(ball(0.13, 0.13, 0.1, C.feather, { detail: 1 }), side * 0.31, -0.27, 0.02), long([side * 0.31, -0.27, 0.02], [side * 0.06, -0.46, 0.2], 0.12, C.feather));
      for (const k of [-0.05, 0.03, 0.1]) w.add(rod([side * 0.08, -0.45, 0.2], [side * -0.03, -0.49 - k, 0.27], 0.035, C.feather, 5));
      w.userData = { part: 'wing', side };
      g.add(at(w, side * 0.47, 1.3, 0));
    }
    return g;
  },
  puff() {
    const g = new THREE.Group();
    const body = at(ball(0.98, 0.76, 0.8, C.coat), 0, 1.13, 0);
    g.add(body, crest(0.95, 0, 1.92, 0, 1.76, 1.15), wing(-1, 0.93, 1.2, 0, { s: 0.95, lift: 0.12 }), wing(1, 0.93, 1.2, 0, { s: 0.95, lift: 0.12 }));
    g.add(tail(0.2, 1.5, -0.62, C.coat, 0.8), leg(-0.3, 0.5), leg(0.3, 0.5));
    face(g, body, 1.28, { gap: 0.36, lens: 0.23, s: 1.15 });
    return g;
  },
  tall() {
    const g = new THREE.Group();
    const body = turnedAt([[0, 0], [0.42, 0.03], [0.66, 0.24], [0.68, 0.5], [0.52, 0.78], [0.38, 1.05], [0.34, 1.4], [0.34, 1.7], [0.28, 1.95], [0.14, 2.09], [0, 2.12]], C.coat, 0.44, 12);
    g.add(body, crest(0.95, 0, 2.58, 0, 2.31, 0.76), wing(-1, 0.62, 1.12, 0), wing(1, 0.62, 1.12, 0), tail(0.12, 1.16, -0.52, C.black, 1.05), leg(-0.24, 0.55), leg(0.24, 0.55));
    face(g, body, 2.12, { gap: 0.17, s: 0.95 });
    return g;
  },
  runner() {
    const g = new THREE.Group();
    const bird = new THREE.Group();
    const body = at(ball(0.56, 0.52, 0.86, C.coat), 0, 1.1, -0.1);
    const neck = turned([[0.42, 0], [0.33, 0.35], [0.27, 0.7], [0.29, 0.95], [0.25, 1.15], [0.12, 1.28], [0, 1.3]], C.coat, 10);
    at(neck, 0, 1.18, 0.38, 0.38);
    bird.add(body, neck, crest(0.95, 0, 2.42, 0.86, 2.3, 0.68, 0.3), wing(-1, 0.52, 1.36, 0.05, { s: 1.1, lift: 0.3 }), wing(1, 0.52, 1.36, 0.05, { s: 1.1, lift: 0.3 }), tail(0, 1.35, -0.84, C.black, 1.1));
    for (const x of [-0.24, 0.24]) {
      const w = smooth(0.15, 0xffffff, 0.35); bird.add(at(w, x, 2.12, 0.92));
      bird.add(at(smooth(0.09, C.ink), x * 1.32, 2.13, 0.99), at(smooth(0.028, 0xffffff), x * 1.55, 2.17, 1.04));
    }
    bird.add(at(cone(0.14, 0.38, 4, C.beak, { jitter: 0 }), 0, 2.1, 1.24, Math.PI / 2 - 0.22), at(cone(0.11, 0.27, 4, C.beak, { jitter: 0 }), 0, 1.89, 1.14, Math.PI / 2 + 0.38), at(ball(0.08, 0.17, 0.07, C.red, { detail: 1 }), 0, 1.68, 1.02));
    if (pose) bird.add(leg(-0.22, 0.78, 0), leg(0.22, 0.78, 0));
    else {
      bird.add(rod([-0.2, 0.72, 0.05], [-0.2, 0.42, 0.32], 0.05, C.leg), rod([-0.2, 0.42, 0.32], [-0.2, 0.07, 0.2], 0.045, C.leg));
      for (const a of [-0.5, 0, 0.5]) bird.add(rod([-0.2, 0.06, 0.2], [-0.2 + Math.sin(a) * 0.26, 0.04, 0.2 + Math.cos(a) * 0.26], 0.04, C.leg, 5));
      bird.add(rod([0.2, 0.75, -0.2], [0.2, 0.5, -0.62], 0.05, C.leg), rod([0.2, 0.5, -0.62], [0.2, 0.62, -1.05], 0.045, C.leg));
      for (const a of [-0.5, 0, 0.5]) bird.add(rod([0.2, 0.62, -1.05], [0.2 + Math.sin(a) * 0.3, 0.62 - Math.cos(a) * 0.3 + 0.08, -1.2], 0.04, C.leg, 5));
    }
    bird.rotation.y = Math.PI / 2 - 0.12;
    bird.position.x = -0.1;
    g.add(bird);
    g.userData.turn = 0;
    return g;
  },
  // He found out what his wings are for: eyes wide open, feet off the ground
  flyer() {
    const g = new THREE.Group(), bird = new THREE.Group();
    const body = turnedAt([[0, 0], [0.34, 0.03], [0.57, 0.22], [0.6, 0.5], [0.48, 0.82], [0.4, 1.1], [0.42, 1.36], [0.35, 1.6], [0.18, 1.74], [0, 1.77]], C.coat, 0.44, 12);
    bird.add(body, crest(1, 0, 2.27, 0, 2.04, 0.84), tail(0, 1.0, -0.5, C.feather, 0.9), leg(-0.22, 0.52), leg(0.22, 0.52));
    face(bird, body, 1.86, { gap: 0.24, lens: 0.17, s: 0.01 });
    const z = front(body, 0, 1.66);
    bird.add(at(cone(0.14, 0.32, 4, C.beak, { jitter: 0 }), 0, 1.71, z + 0.1, Math.PI / 2 - 0.25), at(cone(0.11, 0.24, 4, C.beak, { jitter: 0 }), 0, 1.53, z + 0.06, Math.PI / 2 + 0.45), at(ball(0.09, 0.06, 0.06, 0x8f2622, { detail: 1 }), 0, 1.62, z + 0.03));
    for (const x of [-0.06, 0.06]) bird.add(at(ball(0.06, 0.14, 0.06, C.red, { detail: 1 }), x, 1.36, z + 0.04));
    for (const side of [-1, 1]) {
      const w = new THREE.Group(); // hangs along -y; spread out, the feathers fan from the tip to the body
      w.add(at(ball(0.12, 0.42, 0.1, C.coat, { detail: 1 }), 0, -0.34, 0));
      for (let i = 0; i < 7; i++) { const a = i * 0.24, h = 0.46 - i * 0.035; w.add(at(ball(0.1, h, 0.045, i % 2 ? C.feather : C.coat, { detail: 1 }), side * -Math.sin(a) * h * 0.75, -0.72 + i * 0.1 - Math.cos(a) * h * 0.65, -0.02 * i, 0, 0, side * -a)); }
      w.userData = { part: 'wing', side };
      bird.add(at(w, side * 0.42, 1.36, 0, 0, 0, side * (pose ? 0.2 : 1.72)));
    }
    if (!pose) { bird.scale.setScalar(0.86); bird.position.y = 0.5; }
    g.add(bird); if (pose) g.add(...[...bird.children].filter((c) => c.userData.part === 'leg'));
    g.userData.turn = -0.2;
    return g;
  },
  // Grown up. The party and Santa drawings are this one on a holiday
  big() {
    const g = pear(1.0);
    face(g, g.userData.body, 1.62, { gap: 0.21 });
    g.add(crest(1, 0, 2.1, 0, 1.93, 0.96), tail(-0.1, 1.05, -0.72, C.coat, 0.95));
    return g;
  },
  king() {
    const g = pear(1.12);
    face(g, g.userData.body, 1.8, { gap: 0.23, eye: 0.085, s: 1.1 });
    if (hat !== 'none') { // an outfit replaces his own cape
    const cape = new THREE.LatheGeometry([[0.5, 1.5], [0.8, 1.15], [1.04, 0.65], [1.22, 0.1]].map(([r, y]) => new THREE.Vector2(r, y)), 14, Math.PI * 0.3, Math.PI * 1.4);
    g.add(facet(cape, C.red, { jitter: 0.03, extra: { side: THREE.DoubleSide } }));
    for (let i = 0; i <= 14; i++) { const a = Math.PI * 0.3 + (i / 14) * Math.PI * 1.4; g.add(at(ball(0.15, 0.11, 0.13, i % 3 === 1 ? 0xe9ddcb : 0xffffff, { detail: 1 }), Math.sin(a) * 1.22, 0.12, Math.cos(a) * 1.22)); }
    g.add(at(facet(new THREE.TorusGeometry(0.52, 0.1, 6, 12), 0xffffff, { jitter: 0.03 }), 0, 1.45, 0, Math.PI / 2));
    }
    g.userData.turn = -0.3;
    if (hat) { g.add(crest(1, 0, 2.3, 0, 2.16, 1.06)); return g; } // a holiday hat instead of the crown
    // Black spiky crown from the drawing on a gold band
    g.add(at(facet(new THREE.CylinderGeometry(0.47, 0.45, 0.17, 12, 1, true), C.gold, { jitter: 0, extra: { side: THREE.DoubleSide, metalness: 0.25, roughness: 0.4 } }), 0, 2.2, 0));
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g.add(at(cone(0.17, 0.62, 4, C.black, { jitter: 0.02 }), Math.sin(a) * 0.4, 2.55, Math.cos(a) * 0.4, Math.cos(a) * 0.24, 0, -Math.sin(a) * 0.24)); }
    [C.red, C.blue, C.green, C.blue, C.red].forEach((c, i) => { const a = (i - 2) * 0.52; g.add(at(ball(0.06, 0.06, 0.04, c, { detail: 1, extra: { roughness: 0.2 } }), Math.sin(a) * 0.47, 2.2, Math.cos(a) * 0.47)); });
    return g;
  },
};
function turnedAt(profile, color, y, seg) { return at(turned(profile, color, seg), 0, y, 0); }
function rodTaper(a, b, r1, r2, color) {
  const [p, q] = [new THREE.Vector3(...a), new THREE.Vector3(...b)];
  const m = facet(new THREE.CylinderGeometry(r2, r1, p.distanceTo(q), 8), color, { jitter: 0.01 });
  m.position.copy(p).lerp(q, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.sub(p).normalize());
  return m;
}
function star(r, color) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, k = i % 2 ? r * 0.45 : r; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * k, Math.cos(a) * k); }
  return facet(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }), color, { jitter: 0 });
}
/** Big round chicken shared by the party and king forms. */
function pear(k) {
  const g = new THREE.Group();
  const body = turnedAt([[0, 0], [0.5, 0.03], [0.82, 0.26], [0.86, 0.55], [0.68, 0.88], [0.5, 1.12], [0.46, 1.4], [0.38, 1.62], [0.2, 1.76], [0, 1.79]].map(([r, y]) => [r * k, y * k]), C.coat, 0.3, 13);
  g.add(body, wing(-1, 0.8 * k, 0.98 * k, 0.12, { s: k }), wing(1, 0.8 * k, 0.98 * k, 0.12, { s: k }), leg(-0.3 * k, 0.42), leg(0.3 * k, 0.42));
  g.userData.body = body;
  return g;
}

function cage() {
  const g = new THREE.Group(), wood = 0xa8713f, dark = 0x7f5230;
  for (let i = 0; i < 7; i++) g.add(at(box(0.1, 2.5, 0.1, i % 2 ? wood : 0xb98049), -1.2 + i * 0.4, 1.36, 0.6));
  for (const y of [0.12, 2.6]) g.add(at(box(2.75, 0.2, 0.2, dark), 0, y, 0.62));
  for (const x of [-1.3, 1.3]) g.add(at(box(0.18, 2.6, 0.18, dark), x, 1.36, 0.62), at(box(0.14, 0.14, 1.2, dark), x, 2.6, 0));
  g.add(at(box(2.7, 0.1, 1.2, wood), 0, 2.72, 0.05));
  g.add(at(box(0.3, 0.3, 0.12, C.gold, { extra: { metalness: 0.4, roughness: 0.35 } }), 0, 1.3, 0.72), at(box(0.07, 0.12, 0.02, C.ink), 0, 1.28, 0.79));
  g.userData.turn = 0;
  return g;
}
function nest() {
  const g = new THREE.Group();
  const eggShape = (s, c) => { const m = ball(0.5 * s, 0.68 * s, 0.5 * s, c, { jitter: 0.01, extra: c === C.gold ? { metalness: 0.3, roughness: 0.35 } : {} }); return m; };
  g.add(at(eggShape(1, C.gold), 0, 0.86, 0), at(star(0.2, 0xfff6cf), 0, 0.92, 0.5, -0.1));
  for (let i = 0; i < 90; i++) {
    const a = hash(i, 1, 2) * Math.PI * 2, y = 0.12 + hash(i, 5, 2) * 0.42, r = 0.62 + y * 0.42 + (hash(i, 2, 8) - 0.5) * 0.12, b = a + 0.55 + hash(i, 3, 3) * 0.35;
    g.add(rod([Math.sin(a) * r, y, Math.cos(a) * r], [Math.sin(b) * r, y + (hash(i, 7, 7) - 0.5) * 0.22, Math.cos(b) * r], 0.045, [0xd79a4e, 0xb9763f, 0xe8b768][i % 3], 4));
  }
  g.add(at(turned([[0, 0.02], [0.5, 0.04], [0.72, 0.25], [0.8, 0.5], [0.66, 0.42], [0, 0.3]], 0xa9672f, 12), 0, 0, 0));
  return g;
}

const setPose = (p) => { pose = p; };
export { C, hash, facet, at, ball, turned, cone, box, rod, rodTaper, smooth, front, star, comb, leg, wing, tail, forms, setHat, tub, cage, nest, setPose, swing };
