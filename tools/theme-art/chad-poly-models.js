// Low-poly 3D models for the "Chad Poly" theme. Runs in the browser page opened by chad-poly.mjs.
// Every shape follows the kid's pen drawings (see tools/theme-art/chad-pixel.py for the pixel version).
import * as THREE from 'three';

const C = {
  white: 0xfffaf0, belly: 0xffefd6, yellow: 0xffd65c, red: 0xf0493e, beak: 0xffa826, leg: 0xf58a2c, ink: 0x2b2430,
  black: 0x453b52, shell: 0xfff1dc, wood: 0xb9763f, gold: 0xffc53a, blue: 0x4fb4e8, green: 0x7cc65a,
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
function face(g, body, y, { gap = 0.24, eye = 0.075, s = 1, lens = 0 } = {}) {
  for (const x of [-gap, gap]) {
    const z = front(body, x, y);
    if (lens) {
      const w = smooth(lens, 0xffffff, 0.35); w.scale.z = 0.5; at(w, x, y, z); g.add(w);
      g.add(at(smooth(lens * 0.62, C.ink), x * 0.94, y, z + lens * 0.24), at(smooth(lens * 0.2, 0xffffff), x * 0.94 - lens * 0.2, y + lens * 0.24, z + lens * 0.8));
    } else {
      const e = smooth(eye, C.ink); e.scale.set(0.9, 1.15, 0.6); g.add(at(e, x, y, z));
      g.add(at(smooth(eye * 0.3, 0xffffff), x - eye * 0.25, y + eye * 0.45, z + eye * 0.5));
    }
    g.add(at(ball(0.09 * s, 0.05 * s, 0.03, 0xffb3a1, { detail: 1 }), x * 1.45, y - 0.17 * s, front(body, x * 1.45, y - 0.17 * s)));
  }
  const by = y - 0.13 * s, bz = front(body, 0, by);
  const beak = cone(0.13 * s, 0.3 * s, 4, C.beak, { jitter: 0 });
  beak.scale.y = 1; beak.scale.x = 1.15;
  g.add(at(beak, 0, by, bz + 0.09 * s, Math.PI / 2, 0, 0));
  g.add(at(ball(0.065 * s, 0.12 * s, 0.05 * s, C.red, { detail: 1 }), 0, by - 0.17 * s, bz + 0.05 * s));
}
function leg(x, top, z = 0) {
  const g = new THREE.Group();
  const y = -top;
  g.add(rod([0, 0, 0], [0, y + 0.06, 0], 0.045, C.leg));
  for (const a of [-0.6, 0, 0.6]) g.add(rod([0, y + 0.05, 0], [Math.sin(a) * 0.24, y + 0.035, Math.cos(a) * 0.24], 0.04, C.leg, 5));
  g.add(rod([0, y + 0.05, 0], [0, y + 0.035, -0.13], 0.035, C.leg, 5));
  const side = x < 0 ? 0 : 0.5;
  return at(g, x, top + Math.max(0, swing(side + 0.25)) * 0.13, z, -swing(side) * 0.75);
}
/** Wing made of three overlapping feathers. side: -1 left, 1 right. lift: 0 hanging, 1 raised. */
function wing(side, x, y, z, { s = 1, lift = 0, color = C.white } = {}) {
  const g = new THREE.Group();
  [[0, 0, 0.34], [-0.13, -0.1, 0.27], [-0.24, -0.17, 0.2]].forEach(([dz, dy, h], i) => {
    g.add(at(ball(0.09, h, 0.16, color, { detail: 1 }), 0.02 * i, dy - 0.12, dz, 0.35 + i * 0.12, 0, 0));
  });
  g.scale.setScalar(s);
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
  return at(g, x, y, z, -0.75, 0, 0);
}

// --- The nine drawings, smallest to biggest ---
const forms = {
  egg() {
    const g = new THREE.Group();
    const body = at(ball(0.56, 0.68, 0.54, C.yellow), 0, 0.86, 0);
    g.add(body, at(comb(0.72), 0, 1.53, 0));
    const pts = [[0, 0.02], [0.36, 0.06], [0.6, 0.26], [0.71, 0.52], [0.7, 0.78]];
    const shell = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 14);
    const p = shell.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.7) p.setY(i, 0.74 + (Math.floor(i / pts.length) % 2 ? 0.17 : -0.09));
    g.add(facet(shell, C.shell, { jitter: 0.015, extra: { side: THREE.DoubleSide } }));
    const eyeY = 1.1, z = front(body, 0.2, eyeY) + 0.06;
    for (const x of [-0.22, 0.22]) {
      const lens = facet(new THREE.CylinderGeometry(0.2, 0.17, 0.07, 7), C.ink, { jitter: 0, extra: { roughness: 0.15 } });
      g.add(at(lens, x, eyeY, z, Math.PI / 2, 0, 0));
      g.add(at(box(0.1, 0.025, 0.01, 0x9fd8ff), x - 0.03, eyeY + 0.07, z + 0.04, 0, 0, 0.6));
      g.add(rod([Math.sign(x) * 0.4, eyeY + 0.05, z - 0.02], [Math.sign(x) * 0.53, eyeY + 0.06, 0], 0.025, C.ink));
    }
    g.add(at(box(0.16, 0.05, 0.05, C.ink), 0, eyeY + 0.05, z));
    const bz = front(body, 0, 0.92);
    g.add(at(cone(0.11, 0.24, 4, C.beak, { jitter: 0 }), 0, 0.93, bz + 0.08, Math.PI / 2));
    return g;
  },
  noodle() {
    const g = new THREE.Group();
    const head = at(ball(0.46, 0.42, 0.42, C.yellow), 0, 1.75, 0);
    g.add(head, turnedAt([[0.15, 0], [0.11, 0.25], [0.11, 0.5], [0.16, 0.72]], C.yellow, 0.86, 8));
    g.add(at(ball(0.48, 0.34, 0.44, C.yellow), 0, 0.72, 0), at(comb(0.72), 0, 2.17, 0));
    g.add(wing(-1, 0.46, 0.86, 0, { s: 0.68, color: C.yellow, lift: 0.18 }), wing(1, 0.46, 0.86, 0, { s: 0.68, color: C.yellow, lift: 0.18 }), leg(-0.18, 0.5), leg(0.18, 0.5));
    face(g, head, 1.8, { gap: 0.17, eye: 0.065, s: 0.85 });
    g.add(tail(0, 0.84, -0.36, C.yellow, 0.42));
    return g;
  },
  puff() {
    const g = new THREE.Group();
    const body = at(ball(0.98, 0.76, 0.8, C.white), 0, 1.13, 0);
    g.add(body, at(comb(0.95), 0, 1.92, 0), wing(-1, 0.93, 1.2, 0, { s: 0.95, lift: 0.12 }), wing(1, 0.93, 1.2, 0, { s: 0.95, lift: 0.12 }));
    g.add(tail(0.2, 1.5, -0.62, C.white, 0.8), leg(-0.3, 0.5), leg(0.3, 0.5));
    face(g, body, 1.28, { gap: 0.36, lens: 0.23, s: 1.15 });
    return g;
  },
  bucket() {
    const g = new THREE.Group();
    const body = at(ball(0.64, 0.82, 0.6, C.white), 0, 1.35, 0);
    g.add(body, at(comb(0.9), 0, 2.18, 0), wing(-1, 0.62, 1.44, 0.08, { s: 0.95, lift: 0.85 }), wing(1, 0.62, 1.44, 0.08, { s: 0.95, lift: 0.85 }));
    face(g, body, 1.68, { gap: 0.22 });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, step = Math.PI / 7;
      const slat = facet(new THREE.CylinderGeometry(0.84, 0.6, 1.08, 1, 1, true, a, step), i % 2 ? C.red : 0xffffff, { jitter: 0, extra: { side: THREE.DoubleSide } });
      g.add(at(slat, 0, 0.56, 0));
    }
    g.add(at(facet(new THREE.TorusGeometry(0.85, 0.065, 6, 14), C.red, { jitter: 0 }), 0, 1.1, 0, Math.PI / 2, 0, Math.PI / 14));
    g.add(at(facet(new THREE.CylinderGeometry(0.33, 0.33, 0.05, 12), C.gold, { jitter: 0 }), 0, 0.57, 0.77, Math.PI / 2 - 0.2), at(star(0.21, C.red), 0, 0.575, 0.8, -0.2));
    return g;
  },
  tall() {
    const g = new THREE.Group();
    const body = turnedAt([[0, 0], [0.42, 0.03], [0.66, 0.24], [0.68, 0.5], [0.52, 0.78], [0.38, 1.05], [0.34, 1.4], [0.34, 1.7], [0.28, 1.95], [0.14, 2.09], [0, 2.12]], C.white, 0.44, 12);
    g.add(body, at(comb(0.95), 0, 2.58, 0), wing(-1, 0.62, 1.12, 0), wing(1, 0.62, 1.12, 0), tail(0.12, 1.16, -0.52, C.black, 1.05), leg(-0.24, 0.55), leg(0.24, 0.55));
    face(g, body, 2.12, { gap: 0.17, s: 0.95 });
    return g;
  },
  runner() {
    const g = new THREE.Group();
    const bird = new THREE.Group();
    const body = at(ball(0.56, 0.52, 0.86, C.white), 0, 1.1, -0.1);
    const neck = turned([[0.42, 0], [0.33, 0.35], [0.27, 0.7], [0.29, 0.95], [0.25, 1.15], [0.12, 1.28], [0, 1.3]], C.white, 10);
    at(neck, 0, 1.18, 0.38, 0.38);
    bird.add(body, neck, at(comb(0.95), 0, 2.42, 0.86, 0.3), wing(-1, 0.52, 1.36, 0.05, { s: 1.1, lift: 0.3 }), wing(1, 0.52, 1.36, 0.05, { s: 1.1, lift: 0.3 }), tail(0, 1.35, -0.84, C.black, 1.1));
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
  party() {
    const g = pear(1.0);
    const body = g.userData.body;
    face(g, body, 1.62, { gap: 0.21 });
    const h = 0.95;
    for (let i = 0; i < 5; i++) {
      const r = (t) => 0.4 * (1 - t);
      g.add(at(facet(new THREE.CylinderGeometry(r((i + 1) / 5) + 0.001, r(i / 5), h / 5, 9), i % 2 ? C.gold : C.blue, { jitter: 0 }), 0.03, 1.98 + (h / 5) * (i + 0.5), 0));
    }
    g.add(at(ball(0.12, 0.12, 0.12, C.red, { detail: 1 }), 0.03, 2.98, 0));
    [[-1.15, 2.4, C.red], [-0.85, 2.95, C.gold], [0.95, 2.75, C.blue], [1.2, 2.15, C.gold], [0.7, 3.2, C.red], [-1.3, 1.75, C.blue], [1.35, 1.6, C.green]].forEach(([x, y, c], i) => g.add(at(box(0.11, 0.07, 0.02, c), x, y, 0.2, i, i * 2, i)));
    g.add(tail(-0.1, 1.05, -0.72, C.white, 0.95));
    return g;
  },
  santa() {
    const g = new THREE.Group();
    const body = turnedAt([[0, 0], [0.45, 0.03], [0.72, 0.28], [0.74, 0.58], [0.56, 0.9], [0.42, 1.15], [0.44, 1.5], [0.42, 1.8], [0.2, 2.0], [0, 2.02]], C.white, 0.36, 12);
    g.add(body, wing(-1, 0.68, 1.12, 0.05), wing(1, 0.68, 1.12, 0.05), tail(0.1, 1.1, -0.6, C.black, 0.9), leg(-0.28, 0.5), leg(0.28, 0.5));
    face(g, body, 1.9, { gap: 0.2 });
    g.add(at(facet(new THREE.TorusGeometry(0.43, 0.12, 6, 12), 0xffffff, { jitter: 0.03 }), 0, 2.2, 0, Math.PI / 2));
    g.add(turnedAt([[0.43, 0], [0.4, 0.22], [0.3, 0.45], [0.2, 0.58], [0, 0.62]], C.red, 2.22, 10));
    g.add(rodTaper([0.08, 2.72, 0], [0.5, 2.68, 0.05], 0.2, 0.13, C.red), rodTaper([0.48, 2.7, 0.05], [0.72, 2.36, 0.1], 0.14, 0.07, C.red), at(ball(0.15, 0.15, 0.15, 0xffffff, { detail: 1 }), 0.74, 2.26, 0.1));
    // Scarf
    g.add(at(facet(new THREE.TorusGeometry(0.44, 0.09, 6, 12), C.green, { jitter: 0.02 }), 0, 1.5, 0, Math.PI / 2), at(box(0.18, 0.42, 0.07, C.green), 0.24, 1.26, 0.52, -0.25, 0.2, 0.12));
    return g;
  },
  king() {
    const g = pear(1.12);
    face(g, g.userData.body, 1.8, { gap: 0.23, eye: 0.085, s: 1.1 });
    // Cape
    const cape = new THREE.LatheGeometry([[0.5, 1.5], [0.8, 1.15], [1.04, 0.65], [1.22, 0.1]].map(([r, y]) => new THREE.Vector2(r, y)), 14, Math.PI * 0.3, Math.PI * 1.4);
    g.add(facet(cape, C.red, { jitter: 0.03, extra: { side: THREE.DoubleSide } }));
    for (let i = 0; i <= 14; i++) { const a = Math.PI * 0.3 + (i / 14) * Math.PI * 1.4; g.add(at(ball(0.15, 0.11, 0.13, i % 3 === 1 ? 0xe9ddcb : 0xffffff, { detail: 1 }), Math.sin(a) * 1.22, 0.12, Math.cos(a) * 1.22)); }
    g.add(at(facet(new THREE.TorusGeometry(0.52, 0.1, 6, 12), 0xffffff, { jitter: 0.03 }), 0, 1.45, 0, Math.PI / 2));
    // Black spiky crown from the drawing on a gold band
    g.add(at(facet(new THREE.CylinderGeometry(0.47, 0.45, 0.17, 12, 1, true), C.gold, { jitter: 0, extra: { side: THREE.DoubleSide, metalness: 0.25, roughness: 0.4 } }), 0, 2.2, 0));
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g.add(at(cone(0.17, 0.62, 4, C.black, { jitter: 0.02 }), Math.sin(a) * 0.4, 2.55, Math.cos(a) * 0.4, Math.cos(a) * 0.24, 0, -Math.sin(a) * 0.24)); }
    [C.red, C.blue, C.green, C.blue, C.red].forEach((c, i) => { const a = (i - 2) * 0.52; g.add(at(ball(0.06, 0.06, 0.04, c, { detail: 1, extra: { roughness: 0.2 } }), Math.sin(a) * 0.47, 2.2, Math.cos(a) * 0.47)); });
    g.userData.turn = -0.3;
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
  const body = turnedAt([[0, 0], [0.5, 0.03], [0.82, 0.26], [0.86, 0.55], [0.68, 0.88], [0.5, 1.12], [0.46, 1.4], [0.38, 1.62], [0.2, 1.76], [0, 1.79]].map(([r, y]) => [r * k, y * k]), C.white, 0.3, 13);
  g.add(body, wing(-1, 0.8 * k, 0.98 * k, 0.12, { s: k }), wing(1, 0.8 * k, 0.98 * k, 0.12, { s: k }), leg(-0.3 * k, 0.42), leg(0.3 * k, 0.42));
  g.userData.body = body;
  return g;
}

/**
 * The keeper: a young man with messy hair and round glasses, with a big head and short legs to look cute.
 * Built at natural size first; CUTE squeezes the parts at the end.
 * 1 = kind farmer (straw hat, checked shirt, dungarees, bowl of grain), 2 = hungry (apron, wooden spoon),
 * 3 = evil (wild hair, shouting, frying pan and knife).
 */
function keeper(stage) {
  const CUTE = { legs: [1.2, 0.56, 1.15], body: [1.2, 0.86, 1.15], head: 1.95 };
  const whole = new THREE.Group(), legs = new THREE.Group(), g = new THREE.Group(); // g = everything above the hips, so he can bend
  const act = pose?.act, t = pose?.t ?? 0;
  const evil = stage === 3, kind = stage === 1, HIP = 1.36;
  const skin = evil ? 0xf2a583 : 0xf6c19c, hair = 0x4a3328, denim = 0x4d7ba6, denimDark = 0x3a6188;
  const shirt = kind ? 0xa9693c : 0xb9ae9c, trousers = kind ? denim : 0x5d5a58, cuff = kind ? 0x9cbcd6 : 0x86827e, boots = 0x74432b;
  const bit = (r, color, sq = 1) => ball(r, r * sq, r, color, { detail: 1, jitter: r * 0.12 });
  const flat = (w, h, d, color) => box(w, h, d, color, { jitter: 0 });

  // Legs: hip, knee, foot; tip = how far the shoe points down
  const leg = (hip, knee, foot, tip) => {
    legs.add(rodTaper(hip, knee, 0.155, 0.12, trousers), at(bit(0.122, trousers), ...knee), rodTaper(knee, foot, 0.12, 0.105, trousers));
    const c = new THREE.Vector3(...foot).lerp(new THREE.Vector3(...knee), 0.12);
    legs.add(at(ball(0.128, 0.06, 0.128, cuff, { detail: 1, jitter: 0.01 }), c.x, c.y, c.z));
    legs.add(at(ball(0.115, 0.1, 0.215, boots, { detail: 1 }), foot[0], foot[1] - 0.06, foot[2] + 0.08, tip));
    if (kind && foot[0] < 0) legs.add(at(flat(0.13, 0.13, 0.03, 0xc08a5a), knee[0], knee[1] - 0.02, knee[2] + 0.115, 0, 0, 0.15));
  };
  const step = (x, o, reach, lift) => {
    const a = swing(o) * reach, up = Math.max(0, swing(o + 0.25)) * lift;
    const knee = [x, HIP - Math.cos(a) * 0.6 + up * 0.25, Math.sin(a) * 0.6 + up * 0.3];
    leg([x, HIP, 0], knee, [x, Math.max(0.17, knee[1] - 0.58 + up), knee[2] + Math.sin(a) * 0.3 - up * 0.85], up * 1.2);
  };
  if (act === 'walk') { step(-0.15, 0, evil ? 0.9 : 0.55, evil ? 0.55 : 0.25); step(0.15, 0.5, evil ? 0.9 : 0.55, evil ? 0.55 : 0.25); }
  else if (evil && !pose) { leg([-0.15, HIP, 0.02], [-0.18, 1.12, 0.56], [-0.18, 0.55, 0.72], -0.25); leg([0.15, HIP, 0], [0.17, 0.88, -0.36], [0.17, 0.86, -0.94], 1.3); }
  else { leg([-0.16, HIP, 0], [-0.19, 0.78, 0.03], [-0.2, 0.17, 0], 0); leg([0.16, HIP, 0], [0.19, 0.78, 0.03], [0.21, 0.17, 0], 0); }

  // Body
  g.add(turnedAt([[0, 0], [0.26, 0.0], [0.27, 0.18], [0.25, 0.4], [0.31, 0.66], [0.29, 0.8], [0.12, 0.9], [0, 0.91]], shirt, HIP - 0.03, 10));
  g.add(rodTaper([0, 2.18, 0], [0, 2.36, 0.04], 0.105, 0.1, skin));
  const wrap = (r0, r1, h, y, half, n, colorAt) => { for (let i = 0; i < n; i++) { const w = (half * 2) / n; g.add(at(facet(new THREE.CylinderGeometry(r0, r1, h, 1, 1, true, -half + i * w, w), colorAt(i), { jitter: 0, extra: { side: THREE.DoubleSide } }), 0, y, 0)); } };
  if (kind) {
    for (let i = 0; i < 9; i++) { const a = -1.5 + i * 0.375; g.add(rod([Math.sin(a) * 0.262, 1.76, Math.cos(a) * 0.262], [Math.sin(a) * 0.312, 2.06, Math.cos(a) * 0.312], 0.012, i % 2 ? 0x5e3a26 : 0xd9a873, 4)); }
    for (const [y, r] of [[1.8, 0.275], [1.92, 0.298], [2.04, 0.316]]) g.add(at(facet(new THREE.TorusGeometry(r, 0.012, 4, 14), 0x5e3a26, { jitter: 0 }), 0, y, 0, Math.PI / 2));
    wrap(0.285, 0.29, 0.34, 1.49, Math.PI, 12, () => denim);
    wrap(0.315, 0.29, 0.34, 1.8, 0.75, 4, () => denim);
    g.add(at(flat(0.2, 0.14, 0.03, denimDark), 0, 1.82, 0.315, 0.06));
    for (const x of [-0.17, 0.17]) g.add(rod([x, 1.94, 0.28], [x * 1.05, 2.2, 0.1], 0.036, denimDark), at(bit(0.036, C.gold), x, 1.94, 0.31));
  } else {
    const cloth = 0xf6f0e4, shade = 0xe6dccb, sway = act === 'walk' ? swing() * 0.05 : 0;
    wrap(0.325, 0.3, 0.44, 1.83, 0.62, 4, () => cloth);
    wrap(0.3, 0.4 + (evil ? 0.06 : 0), 0.78, 1.24, 0.95, 6, (i) => (i % 2 ? shade : cloth));
    g.add(at(flat(0.26, 0.13, 0.03, shade), 0, 1.36 + sway * 0.2, 0.37, -0.12));
    for (const x of [-1, 1]) g.add(rod([x * 0.15, 2.04, 0.26], [x * 0.1, 2.24, 0.06], 0.02, shade), rod([x * 0.24, 1.6, 0.19], [x * 0.2, 1.6, -0.22], 0.02, shade), at(ball(0.1, 0.045, 0.03, cloth, { detail: 1, jitter: 0.01 }), x * 0.09, 1.61, -0.3, 0, 0, x * 0.5));
    if (evil) g.add(at(star(0.1, C.red), 0, 1.86, 0.34, 0.05));
  }

  // Head, built around its own centre
  const h = new THREE.Group();
  const skull = turned([[0, -0.32], [0.13, -0.31], [0.215, -0.22], [0.25, -0.06], [0.25, 0.12], [0.2, 0.28], [0, 0.34]], skin, 11, { jitter: 0.012 });
  h.add(skull);
  for (const x of [-1, 1]) h.add(at(ball(0.045, 0.085, 0.055, skin, { detail: 1, jitter: 0.006 }), x * 0.252, 0, 0, 0, 0, x * -0.15));
  h.add(at(ball(0.27, 0.19, 0.27, hair, { detail: 1 }), 0, 0.22, -0.045));
  h.add(at(ball(0.255, 0.24, 0.16, hair, { detail: 1 }), 0, 0.06, -0.15));
  // Messy tufts: neat fringe under the hat, wild when evil
  const tufts = evil ? 17 : 11;
  for (let i = 0; i < tufts; i++) {
    const a = (i / tufts) * Math.PI * 2, wild = evil ? 1 : 0.55, up = 0.24 + hash(i, 1, 1) * 0.12;
    const len = (0.17 + hash(i, 2, 2) * 0.14) * (evil ? 1.35 : 1);
    if (kind) continue; // under the hat
    const m = cone(0.06, len, 4, hair, { jitter: 0.008 });
    m.position.set(Math.sin(a) * 0.23, up, Math.cos(a) * 0.23 - 0.03);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Math.sin(a) * wild + (hash(i, 3, 3) - 0.5) * 0.6, kind ? 0.1 : 0.8, Math.cos(a) * wild).normalize());
    h.add(m);
  }
  for (let i = 0; i < 5; i++) h.add(at(cone(0.055, 0.17 + hash(i, 5, 1) * 0.06, 4, hair, { jitter: 0.006 }), -0.16 + i * 0.08, 0.2, 0.2 - Math.abs(i - 2) * 0.018, Math.PI - 0.15, 0, (i - 2.4) * 0.16));
  const dark = 0x2b2430;
  for (const x of [-0.105, 0.105]) {
    const z = front(skull, x, 0.03), side = Math.sign(x);
    const white = smooth(evil ? 0.082 : 0.064, 0xffffff, 0.35); white.scale.set(1, kind ? 1 : evil ? 1.05 : 0.8, 0.4);
    const look = evil ? [0, 0] : kind ? [0.012, -0.012] : [0.022, -0.005];
    h.add(at(white, x, 0.03, z), at(smooth(evil ? 0.022 : 0.036, dark), x + look[0], 0.03 + look[1], z + 0.026));
    if (!evil) h.add(at(smooth(0.011, 0xffffff), x + look[0] + 0.012, 0.045 + look[1], z + 0.06));
    if (stage === 2) h.add(at(flat(0.13, 0.05, 0.03, skin), x, 0.083, z + 0.018, 0, 0, side * 0.08)); // heavy lids
    h.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.0135, 6, 18), new THREE.MeshStandardMaterial({ color: dark, roughness: 0.3 })), x, 0.03, z + 0.035));
    h.add(rod([side * 0.2, 0.045, z + 0.02], [side * 0.255, 0.05, 0.02], 0.012, dark, 4));
    h.add(at(flat(0.135, evil ? 0.042 : 0.032, 0.035, hair), x * (evil ? 0.9 : 1.02), [0.165, 0.142, 0.128][stage - 1], z + 0.045, 0, 0, side * [-0.18, 0.2, 0.55][stage - 1]));
  }
  const nz = front(skull, 0, -0.03);
  h.add(rod([-0.012, 0.035, nz + 0.05], [0.012, 0.035, nz + 0.05], 0.012, dark, 4));
  h.add(at(cone(0.045, 0.14, 4, evil ? 0xe8906e : 0xeeb08a, { jitter: 0 }), 0, -0.035, nz + 0.025, 0.35, Math.PI / 4));
  const mz = front(skull, 0, -0.17), lip = 0xa04a3e;
  const open = evil ? (act === 'gloat' ? 0.55 + t * 0.45 : 1) : stage === 2 && act === 'talk' ? 0.15 + t * 0.35 : 0;
  if (open) {
    h.add(at(ball(evil ? 0.105 : 0.06, 0.1 * open, 0.035, 0x6e1d1d, { detail: 1, jitter: 0 }), 0, -0.175, mz));
    if (evil) h.add(at(flat(0.13, 0.026, 0.03, 0xffffff), 0, -0.175 + 0.058 * open, mz + 0.028), at(flat(0.1, 0.022, 0.03, 0xffffff), 0, -0.175 - 0.06 * open, mz + 0.022));
  } else {
    const curve = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.013, 5, 10, Math.PI * 0.8), new THREE.MeshStandardMaterial({ color: lip, roughness: 0.7 }));
    h.add(kind ? at(curve, 0, -0.125, mz + 0.012, -0.15, 0, Math.PI * 1.1) : at(curve, 0, -0.235, mz + 0.012, 0.1, 0, Math.PI * 0.1));
  }
  if (kind) for (const x of [-0.14, 0.14]) h.add(at(ball(0.036, 0.024, 0.012, 0xf09a80, { detail: 1, jitter: 0 }), x, -0.095, front(skull, x, -0.095)));
  if (kind) {
    const straw = 0xe6bd62, brim = facet(new THREE.CylinderGeometry(0.46, 0.5, 0.035, 15), straw, { jitter: 0.04 });
    h.add(at(brim, 0, 0.235, -0.02, -0.1), at(facet(new THREE.CylinderGeometry(0.2, 0.275, 0.24, 10), straw), 0, 0.355, -0.03, -0.1), at(facet(new THREE.CylinderGeometry(0.272, 0.282, 0.06, 10), 0x8a5a36, { jitter: 0 }), 0, 0.27, -0.022, -0.1));
  }
  h.scale.set(...CUTE.body.map((k) => CUTE.head / k));
  at(h, 0, 2.86, 0.07, kind ? 0.08 : evil ? -0.12 : 0.03, 0, kind ? 0.04 : 0);
  g.add(h);

  // Arms: rolled-up sleeve to the elbow, bare forearm, hand with fingers
  const arm = (sh, el, ha) => {
    const mid = new THREE.Vector3(...sh).lerp(new THREE.Vector3(...el), kind ? 1 : 0.62).toArray();
    g.add(at(bit(0.125, shirt), ...sh), rodTaper(sh, mid, 0.12, 0.112, shirt), rodTaper(sh, el, 0.085, 0.075, skin), at(bit(kind ? 0.108 : 0.076, kind ? 0xc98d5a : skin), ...el), rodTaper(el, ha, 0.076, 0.058, skin), at(bit(0.085, skin), ...ha));
  };
  const L = [-0.31, 2.06, 0], R = [0.31, 2.06, 0];
  const grain = (x, y, z, r = 0.026) => at(ball(r, r, r, 0xffcf4a, { detail: 0, jitter: 0 }), x, y, z);
  if (kind) {
    if (act === 'water') { // watering can
      arm(L, [-0.46, 1.7, 0.02], [-0.42, 1.36, 0.12]);
      const held = [0.4, 1.72, 0.62], can = new THREE.Group();
      arm(R, [0.44, 1.74, 0.18], held);
      can.add(facet(new THREE.CylinderGeometry(0.16, 0.19, 0.3, 10), C.blue), rodTaper([0, -0.07, 0.16], [0, 0.18, 0.46], 0.05, 0.034, C.blue), at(facet(new THREE.CylinderGeometry(0.085, 0.04, 0.07, 8), C.blue), 0, 0.21, 0.5, 0.85));
      g.add(at(can, held[0], held[1] - 0.2, held[2] + 0.02, 0.45 + t * 0.3));
      for (let i = 0; i < 12; i++) g.add(at(ball(0.024, 0.055, 0.024, 0x8fd3f5, { detail: 0, jitter: 0 }), held[0] + (hash(i, 7, t) - 0.5) * 0.18, held[1] - 0.3 - hash(i, 8, t) * 1.2, held[2] + 0.6 + hash(i, 9, t) * 0.12));
    } else if (act === 'pet') {
      arm(R, [0.42, 1.74, 0.2], [0.3, 1.5, 0.42]);
      arm(L, [-0.36, 1.74, 0.36], [-0.2 + t * 0.3, 1.44 + Math.abs(t - 0.5) * 0.12, 0.78]);
    } else {
      // Bowl of grain in the left arm, the right hand scatters
      const bowl = new THREE.Group(), b = [0.2, 1.66, 0.46];
      bowl.add(turned([[0, 0], [0.13, 0.01], [0.22, 0.1], [0.255, 0.21], [0.225, 0.21], [0.19, 0.12]], 0x9a6a42, 9, { extra: { side: THREE.DoubleSide } }), at(ball(0.215, 0.085, 0.215, 0xf4c13d, { detail: 1 }), 0, 0.17, 0));
      for (let i = 0; i < 9; i++) bowl.add(grain((hash(i, 1, 8) - 0.5) * 0.28, 0.24, (hash(i, 2, 8) - 0.5) * 0.28, 0.03));
      g.add(at(bowl, b[0], b[1] - 0.06, b[2]));
      arm(R, [0.5, 1.68, 0.14], [0.36, 1.62, 0.52]);
      let hand = [-0.22, 1.52, 0.52];
      if (act === 'walk') hand = [-0.4, 1.36, 0.14 - swing() * 0.32];
      if (act === 'idle') hand = [-0.72 + (t - 0.5) * 0.16, 2.34, 0.2]; // waving
      if (act === 'feed') hand = [[0.02, 1.84, 0.5], [-0.12, 1.6, 0.78], [-0.24, 1.44, 0.9]][Math.round(t * 2)];
      arm(L, act === 'idle' ? [-0.56, 1.96, 0.1] : [-0.46, 1.7, act === 'walk' ? 0.02 - swing() * 0.12 : 0.16], hand);
      if (!pose || (act === 'feed' && t > 0.3)) for (let i = 0; i < 15; i++) g.add(grain(hand[0] + (hash(i, 1, 2) - 0.5) * 0.24, hand[1] - 0.06 - hash(i, 3, 4) * (pose && t < 0.7 ? 0.3 : 1.0), hand[2] + 0.04 + hash(i, 5, 6) * 0.2));
    }
  } else if (stage === 2) {
    const rub = act === 'idle' ? t : 0;
    arm(L, [-0.52, 1.72, 0.12], [-0.12 + rub * 0.18, 1.6 + rub * 0.05, 0.38]); // hand on his belly
    if (act === 'drink') {
      const k = [0, 0.7, 1][Math.round(t * 2)], hand = [0.42 - k * 0.28, 1.8 + k * 0.5, 0.52 - k * 0.02], cup = new THREE.Group();
      arm(R, [0.5, 1.76, 0.24], hand);
      cup.add(facet(new THREE.CylinderGeometry(0.095, 0.08, 0.2, 9), C.blue), at(facet(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 9), 0xbfe8fb, { jitter: 0 }), 0, 0.1, 0));
      g.add(at(cup, hand[0], hand[1] + 0.08, hand[2] + 0.07, -k * 0.7));
    } else {
      arm(R, [0.5, 1.72, 0.2], [0.5, 1.98 + (act === 'talk' ? t * 0.06 : 0), 0.42]);
      g.add(rod([0.47, 1.78, 0.43], [0.56, 2.32, 0.43], 0.026, 0xa8713f), at(ball(0.095, 0.135, 0.045, 0xb9824c, { detail: 1 }), 0.58, 2.42, 0.43, 0, 0, -0.15));
    }
  } else if (act === 'gloat') { // both fists up, pan and knife put away
    for (const x of [-1, 1]) arm([x * 0.31, 2.06, 0], [x * 0.66, 2.04 + t * 0.08, 0.06], [x * 0.74, 2.4 + t * 0.16, 0.14]);
  } else {
    const shake = act === 'idle' ? (t - 0.5) * 0.1 : swing() * 0.05;
    const hand = [-0.74, 2.46 + shake, 0.06];
    arm(L, [-0.66, 2.06, 0.02], hand);
    const pan = new THREE.Group();
    pan.add(rod([0, -0.1, 0], [0, 0.26, 0], 0.032, 0x3c3a44), at(facet(new THREE.CylinderGeometry(0.245, 0.2, 0.09, 12), 0x45434f, { jitter: 0, extra: { metalness: 0.35, roughness: 0.4 } }), 0, 0.48, 0, Math.PI / 2), at(facet(new THREE.CylinderGeometry(0.195, 0.195, 0.02, 12), 0x6b6976, { jitter: 0 }), 0, 0.48, 0.046, Math.PI / 2));
    g.add(at(pan, hand[0], hand[1], hand[2] + 0.04, 0, 0.2, 0.42));
    const grip = [0.66, 1.98 - shake, 0.5];
    arm(R, [0.6, 1.86, 0.16], grip);
    const blade = new THREE.Shape([[-0.055, 0], [0.065, 0], [0.065, 0.3], [-0.045, 0.48]].map(([x, y]) => new THREE.Vector2(x, y))), knife = new THREE.Group();
    knife.add(rod([0, -0.12, 0], [0, 0.12, 0], 0.034, 0x3b2a3a), at(facet(new THREE.ExtrudeGeometry(blade, { depth: 0.025, bevelEnabled: false }), 0xdfe8f0, { jitter: 0, extra: { metalness: 0.4, roughness: 0.25 } }), 0, 0.12, -0.012));
    g.add(at(knife, grip[0], grip[1] + 0.02, grip[2] + 0.03, 0.15, 0.3, -0.15));
  }

  legs.scale.set(...CUTE.legs);
  g.position.y = -HIP;
  const body = new THREE.Group(), top = new THREE.Group();
  body.add(g); body.scale.set(...CUTE.body);
  top.add(body); whole.add(legs);
  at(top, 0, HIP * CUTE.legs[1], 0, act === 'pet' ? 0.62 : evil && act !== 'gloat' && act !== 'idle' ? 0.24 : act === 'walk' ? 0.05 : act === 'talk' ? t * 0.07 : 0);
  whole.add(top);
  whole.userData.turn = pose ? (act === 'gloat' ? 0.45 : 0.85) : [0.3, 0.3, 0.55][stage - 1];
  if (act === 'walk') whole.position.y = Math.abs(swing(0.25)) * 0.05;
  return whole;
}

/** Front of a wooden cage; it is shown over whichever Chad is inside. */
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
const props = {
  grain() { const g = new THREE.Group(); for (let i = 0; i < 26; i++) { const a = hash(i, 1, 1) * 6.28, d = Math.sqrt(hash(i, 2, 2)) * 0.6; g.add(at(ball(0.075, 0.06, 0.075, i % 3 ? 0xffcf4a : 0xeaa92e, { detail: 0, jitter: 0.02 }), Math.cos(a) * d, 0.07 + (0.6 - d) * 0.22, Math.sin(a) * d * 0.7)); } return g; },
  water() { const g = new THREE.Group(); g.add(at(facet(new THREE.CylinderGeometry(0.6, 0.45, 0.28, 12), C.red), 0, 0.16, 0), at(facet(new THREE.CylinderGeometry(0.53, 0.53, 0.03, 12), 0x8fd3f5, { extra: { roughness: 0.1 } }), 0, 0.3, 0)); return g; },
  worm() { const g = new THREE.Group(); for (let i = 0; i < 7; i++) g.add(at(ball(0.13 - Math.abs(i - 3) * 0.008, 0.13, 0.13, i % 2 ? 0xf08a8a : 0xe87474, { detail: 1 }), -0.5 + i * 0.165, 0.13 + Math.max(0, Math.sin(i * 1.05)) * 0.18, 0.05)); g.add(at(smooth(0.03, C.ink), 0.55, 0.2, 0.17)); return g; },
};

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

function farm(scene) {
  const ground = new THREE.PlaneGeometry(60, 40, 44, 30).rotateX(-Math.PI / 2);
  const p = ground.attributes.position;
  const hill = (x, z) => (z > -3 ? 0 : (-z - 3) * 0.1 + Math.max(0, Math.sin(x * 0.28 + 1.2) + 0.5) * Math.min(1, (-z - 3) / 8) * 1.7);
  for (let i = 0; i < p.count; i++) p.setY(i, hill(p.getX(i), p.getZ(i)));
  const land = facet(ground, 0x86cc5e, { jitter: 0.16, tint: 0.13 });
  scene.add(land);
  scene.add(at(facet(new THREE.CircleGeometry(4.4, 18).rotateX(-Math.PI / 2).scale(1, 1, 0.62), 0xf0cf94, { jitter: 0.1, tint: 0.08 }), 0, 0.1, 3.4));
  const barn = new THREE.Group();
  const wall = 0xe0503f;
  barn.add(at(box(3, 2, 2.6, wall), 0, 1, 0));
  const roofShape = new THREE.Shape([[-1.5, 2], [-1.32, 2.7], [0, 3.4], [1.32, 2.7], [1.5, 2]].map(([x, y]) => new THREE.Vector2(x, y)));
  barn.add(at(facet(new THREE.ExtrudeGeometry(roofShape, { depth: 2.6, bevelEnabled: false }), wall, { jitter: 0 }), 0, 0, -1.3));
  for (const s of [-1, 1]) {
    barn.add(at(box(0.9, 0.14, 3, 0x7c4a63), s * 1.5, 2.32, 0, 0, 0, s * -1.32), at(box(1.62, 0.14, 3, 0x7c4a63), s * 0.68, 3.1, 0, 0, 0, s * -0.49));
  }
  barn.add(at(box(1.3, 1.45, 0.08, 0xfff3dc), 0, 0.72, 1.32), at(box(1.08, 1.25, 0.08, 0xb23a33), 0, 0.66, 1.36), at(box(0.56, 0.56, 0.08, 0xfff3dc), 0, 2.45, 1.32), at(box(0.36, 0.36, 0.08, 0x5c3550), 0, 2.45, 1.36));
  for (const s of [-1, 1]) barn.add(at(box(0.12, 1.6, 0.05, 0xfff3dc), 0, 0.68, 1.42, 0, 0, s * 0.7));
  at(barn, -6.3, 0.15, -3.2, 0, 0.42); barn.scale.setScalar(1.12); scene.add(barn);
  const tree = (x, z, s, c) => {
    const t = new THREE.Group();
    t.add(rodTaper([0, 0, 0], [0, 1.3, 0], 0.22, 0.15, 0x9a6440), at(ball(1.05, 0.95, 1, c, { detail: 1, jitter: 0.2 }), 0, 1.95, 0), at(ball(0.72, 0.66, 0.7, c, { detail: 1, jitter: 0.15 }), 0.42, 2.7, 0.1));
    for (const [a, y] of [[0.4, 1.8], [-0.5, 2.1], [0.1, 2.5]]) t.add(at(ball(0.13, 0.13, 0.13, C.red, { detail: 1 }), Math.sin(a) * 1.02, y, Math.cos(a) * 0.98));
    t.scale.setScalar(s); scene.add(at(t, x, hill(x, z), z));
  };
  tree(6.4, -2.6, 1.35, 0x4fae5a); tree(9.2, -5, 1.2, 0x5fb95f); tree(-11, -6.5, 1.3, 0x5fb95f); tree(3.2, -11, 1, 0x6dbf68);
  const pine = (x, z, s) => { const t = new THREE.Group(); [1.1, 1.75, 2.35].forEach((y, i) => t.add(at(cone(0.95 - i * 0.22, 1.1, 7, 0x3f9a68, { jitter: 0.08 }), 0, y, 0))); t.add(rodTaper([0, 0, 0], [0, 0.8, 0], 0.16, 0.14, 0x9a6440)); t.scale.setScalar(s); scene.add(at(t, x, hill(x, z), z)); };
  [[-2.6, -11, 1], [-1.2, -12.5, 1.2], [0.4, -12, 0.9], [11.5, -9, 1.2], [-9, -11, 1.1], [6.2, -12.5, 1.1]].forEach((a) => pine(...a));
  for (let x = -3.4; x <= 4.7; x += 0.9) { scene.add(at(box(0.22, 1.05, 0.12, 0xfffaf0), x, 0.55, -1.7), at(cone(0.17, 0.2, 4, 0xfffaf0, { jitter: 0 }), x, 1.16, -1.7, 0, Math.PI / 4)); }
  for (const y of [0.42, 0.8]) scene.add(at(box(8.6, 0.13, 0.07, 0xfff0d8), 0.65, y, -1.62));
  for (let i = 0; i < 46; i++) {
    const x = (hash(i, 1, 1) - 0.5) * 22, z = hash(i, 2, 2) * 6 - 0.8;
    if ((x / 4.9) ** 2 + ((z - 3.4) / 3.1) ** 2 < 1) continue;
    if (i % 3) for (const k of [-1, 0, 1]) scene.add(at(cone(0.05, 0.28, 3, 0x5fae45, { jitter: 0 }), x + k * 0.08, 0.2, z, 0, 0, -k * 0.35));
    else { const c = [0xffffff, C.gold, 0xff8a7a][i % 9 / 3]; for (let k = 0; k < 5; k++) scene.add(at(ball(0.07, 0.04, 0.07, c, { detail: 0 }), x + Math.sin(k * 1.257) * 0.1, 0.24, z + Math.cos(k * 1.257) * 0.1)); scene.add(at(ball(0.06, 0.05, 0.06, C.beak, { detail: 0 }), x, 0.27, z)); }
  }
  for (const [x, y, z, s] of [[-7, 7.6, -16, 1.25], [1.6, 8.6, -18, 0.95], [12, 7.4, -17, 1.3]]) {
    for (const [dx, dy, r] of [[-1.3, 0, 0.8], [0, 0.35, 1.2], [1.3, 0.05, 0.9], [0.5, -0.2, 0.9]]) { const m = ball(r * s, r * s * 0.72, r * s * 0.7, 0xffffff, { detail: 1, jitter: 0.12, tint: 0.03, extra: { emissive: 0x8fb8cc, emissiveIntensity: 0.35 } }); m.castShadow = false; scene.add(at(m, x + dx * s, y + dy * s, z)); }
  }
  const sun = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 1), new THREE.MeshStandardMaterial({ color: 0xffd84d, emissive: 0xffc533, emissiveIntensity: 0.6, flatShading: true }));
  scene.add(at(sun, 6.6, 8.1, -19));
}

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

function lights(scene, span) {
  scene.add(new THREE.HemisphereLight(0xe8f4ff, 0xffd9b0, 2.35));
  const sun = new THREE.DirectionalLight(0xfff0d6, 2.5);
  sun.position.set(-4, 7, 6).multiplyScalar(span / 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, far: span * 6 });
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xbfe0ff, 0.9);
  rim.position.set(5, 3, -4);
  scene.add(rim);
}
function shoot(scene, camera, w, h) {
  renderer.setPixelRatio(1);
  renderer.setSize(w * 2, h * 2);
  renderer.render(scene, camera);
  const out = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const ctx = out.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(renderer.domElement, 0, 0, w, h);
  return out;
}

window.formNames = Object.keys(forms);
const build = (name) => (name === 'nest' ? nest() : name === 'cage' ? cage() : props[name] ? props[name]() : name.startsWith('keeper-') ? keeper(Number(name.slice(7))) : forms[name]());
function draw(name, w, h, view) {
  const scene = new THREE.Scene();
  const model = build(name);
  model.rotation.y = model.userData.turn ?? (props[name] || name === 'nest' ? 0 : -0.42);
  if (pose && forms[name]) {
    const { act, t } = pose, hops = name === 'egg' || name === 'bucket', wrap = new THREE.Group();
    model.rotation.y = name === 'runner' ? 0 : act === 'happy' ? 0.35 : 0.98; // walk to the right
    if (act === 'walk') { model.position.y = Math.abs(swing()) * (hops ? 0.24 : 0.07); model.rotation.z = swing() * (hops ? 0.1 : 0.05); }
    if (act === 'happy') model.position.y = t * 0.14;
    if (act === 'eat') { const a = [0.2, 0.5, 0.38][Math.round(t * 2)] * (hops ? 0.7 : 1); wrap.rotation.z = -a; wrap.position.set(-1.2 * Math.sin(a), hops ? 0.14 : 0.1, 0); }
    wrap.add(model); scene.add(wrap);
  } else scene.add(model);
  lights(scene, 4);
  const width = view * (w / h);
  const cam = new THREE.OrthographicCamera(-width / 2, width / 2, view, 0, 0.1, 40);
  const tilt = 0.14;
  cam.position.set(0, Math.sin(tilt) * 12 - 0.09, Math.cos(tilt) * 12);
  cam.rotation.x = -tilt;
  return shoot(scene, cam, w, h);
}
window.renderSprite = (name) => { const [w, h, view] = name === 'nest' ? [360, 324, 2.05] : [480, 512, 3.42]; return draw(name, w, h, view).toDataURL('image/webp', 0.9); };
/** One row of frames: [[act, count], ...] */
window.renderStrip = (name, acts, w = 270, h = 288) => {
  const frames = acts.flatMap(([act, n]) => Array.from({ length: n }, (_, i) => ({ act, t: act === 'walk' ? i / n : n > 1 ? i / (n - 1) : 0 })));
  const out = Object.assign(document.createElement('canvas'), { width: w * frames.length, height: h });
  frames.forEach((f, i) => { pose = f; out.getContext('2d').drawImage(draw(name, w, h, 3.42), i * w, 0); });
  pose = null;
  return out.toDataURL('image/webp', 0.84);
};
window.renderProps = () => {
  const out = Object.assign(document.createElement('canvas'), { width: 480, height: 80 });
  Object.keys(props).forEach((n, i) => out.getContext('2d').drawImage(draw(n, 160, 80, 0.75), i * 160, 0));
  return out.toDataURL('image/webp', 0.88);
};
window.renderFarm = () => {
  const scene = new THREE.Scene();
  const sky = Object.assign(document.createElement('canvas'), { width: 4, height: 256 });
  const x = sky.getContext('2d'), grad = x.createLinearGradient(0, 0, 0, 256);
  [[0, '#58b8ee'], [0.45, '#a5dcf5'], [0.7, '#fdeccb'], [1, '#fdeccb']].forEach((s) => grad.addColorStop(...s));
  x.fillStyle = grad; x.fillRect(0, 0, 4, 256);
  scene.background = new THREE.CanvasTexture(sky);
  scene.background.colorSpace = THREE.SRGBColorSpace;
  farm(scene);
  lights(scene, 14);
  const cam = new THREE.PerspectiveCamera(33, 2, 0.1, 100);
  cam.position.set(0, 4.2, 15.5);
  cam.lookAt(0, 2.55, 0);
  return shoot(scene, cam, 1600, 800).toDataURL('image/webp', 0.86);
};
window.ready = true;
