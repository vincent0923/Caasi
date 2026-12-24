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
 * The man from the chase drawing (short hair, round glasses, big ears, moustache) in three moods:
 * 1 = kind farmer with a feed bucket, 2 = hungry, apron on, spoon in hand, 3 = evil cook with frying pan and knife.
 */
function keeper(stage) {
  const whole = new THREE.Group(), g = new THREE.Group(); // g = everything above the hips, so he can bend
  const act = pose?.act, t = pose?.t ?? 0;
  const skin = stage === 3 ? 0xffbd8e : 0xffc79c, hair = 0x5a3a2e, denim = 0x4a78b5, denimDark = 0x3b629a;
  const shirt = stage === 3 ? 0xffffff : 0xe8604c, boots = stage === 3 ? C.ink : 0x7a4b32;
  const fine = (r, color, sq = 1) => ball(r, r * sq, r, color, { detail: 1 });
  const leg = (hip, knee, foot, tip) => whole.add(rodTaper(hip, knee, 0.17, 0.14, denim), at(fine(0.145, denim), ...knee), rodTaper(knee, foot, 0.14, 0.12, denim), at(ball(0.14, 0.11, 0.23, boots, { detail: 1 }), foot[0], foot[1] - 0.04, foot[2] + 0.07, tip));
  if (act === 'walk') {
    for (const [x, o] of [[-0.19, 0], [0.19, 0.5]]) {
      const a = swing(o) * (stage === 3 ? 0.85 : 0.6), up = Math.max(0, swing(o + 0.25)) * (stage === 3 ? 0.4 : 0.22);
      const knee = [x, 0.95 - Math.cos(a) * 0.4, Math.sin(a) * 0.4 + up * 0.35];
      leg([x, 0.95, 0], knee, [x, Math.max(0.16, knee[1] - 0.39 + up), knee[2] + Math.sin(a) * 0.22 - up * 0.9], up);
    }
  } else if (stage === 3 && !pose) {
    leg([-0.17, 0.95, 0.05], [-0.18, 0.72, 0.42], [-0.18, 0.16, 0.42], 0);
    leg([0.17, 0.95, -0.02], [0.19, 0.55, -0.22], [0.19, 0.52, -0.72], 1.35);
  } else {
    leg([-0.19, 0.95, 0], [-0.21, 0.55, 0.04], [-0.22, 0.16, 0], 0);
    leg([0.19, 0.95, 0], [0.21, 0.55, 0.04], [0.23, 0.16, 0], 0);
  }
  g.add(turnedAt([[0, 0], [0.34, 0.02], [0.42, 0.2], [0.4, 0.55], [0.34, 0.85], [0.2, 0.98], [0, 1.0]], shirt, 0.86, 11));
  const wrap = (r0, r1, h, y, half, n, colorAt) => { for (let i = 0; i < n; i++) { const step = (half * 2) / n; g.add(at(facet(new THREE.CylinderGeometry(r0, r1, h, 1, 1, true, -half + i * step, step), colorAt(i), { jitter: 0, extra: { side: THREE.DoubleSide } }), 0, y, 0)); } };
  if (stage < 3) { // overalls
    wrap(0.44, 0.44, 0.3, 0.96, Math.PI, 12, () => denim);
    wrap(0.41, 0.45, 0.42, 1.3, 0.62, 4, () => denim);
    for (const x of [-0.2, 0.2]) g.add(rod([x, 1.48, 0.4], [x * 1.05, 1.76, 0.2], 0.045, denimDark), at(fine(0.05, C.gold), x, 1.47, 0.43));
    if (stage === 1) g.add(at(box(0.24, 0.17, 0.03, denimDark), 0, 1.28, 0.44, -0.08));
  }
  if (stage === 2) wrap(0.46, 0.55, 0.62, 0.98, 1.0, 6, () => 0xfff3dc);
  if (stage === 2) g.add(at(box(0.3, 0.16, 0.03, 0xe9d7b4), 0, 0.95, 0.52, -0.12), rod([-0.44, 1.28, 0.16], [0.44, 1.28, 0.16], 0.03, 0xe9d7b4));
  if (stage === 3) { wrap(0.4, 0.5, 0.86, 1.12, 1.08, 6, (i) => (i % 2 ? 0xffffff : C.red)); g.add(at(star(0.14, C.gold), 0, 1.24, 0.47, -0.08)); }

  // Head
  const head = at(ball(0.43, 0.5, 0.41, skin), 0, 2.25, 0.08);
  g.add(head);
  for (const x of [-0.45, 0.45]) g.add(at(ball(0.1, 0.15, 0.08, skin, { detail: 1 }), x, 2.24, 0.06));
  g.add(at(ball(0.45, 0.3, 0.43, hair, { detail: 1 }), 0, 2.56, 0.02));
  for (let i = 0; i < 5; i++) g.add(at(cone(0.09, 0.24, 4, hair, { jitter: 0.01 }), -0.28 + i * 0.14, 2.52, 0.41 - Math.abs(i - 2) * 0.05, Math.PI - 0.25));
  for (const x of [-0.17, 0.17]) {
    const z = front(head, x, 2.3) + 0.05, side = x < 0 ? -1 : 1;
    const w = smooth(0.12, 0xffffff, 0.3); w.scale.z = 0.35;
    // Kind: big round eyes. Hungry: looks sideways at the chicken under heavy lids. Evil: small pupils, frown.
    const pupil = [0.07, 0.055, 0.048][stage - 1], dx = [0.01, 0.06, 0.03][stage - 1];
    g.add(at(w, x, 2.3, z - 0.02), at(smooth(pupil, C.ink), x + dx, [2.3, 2.27, 2.29][stage - 1], z + 0.02));
    if (stage === 1) g.add(at(smooth(0.022, 0xffffff), x + 0.035, 2.335, z + 0.085));
    if (stage === 2) g.add(at(box(0.24, 0.1, 0.05, skin, { jitter: 0 }), x, 2.375, z + 0.03));
    g.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.025, 6, 14), new THREE.MeshStandardMaterial({ color: C.ink, roughness: 0.3 })), x, 2.3, z + 0.02));
    g.add(at(box(0.22, 0.05, 0.05, hair), x, [2.51, side < 0 ? 2.47 : 2.53, 2.49][stage - 1], z + 0.02, 0, 0, [-0.22, 0.05, 0.38][stage - 1] * side));
  }
  g.add(at(box(0.08, 0.03, 0.03, C.ink), 0, 2.32, 0.55), at(ball(0.09, 0.14, 0.14, 0xffb184, { detail: 1 }), 0, 2.16, 0.55));
  for (const x of [-1, 1]) g.add(at(ball(0.15, 0.055, 0.06, hair, { detail: 1 }), x * 0.1, 2.02, 0.47, 0, 0, x * [0.32, -0.12, -0.32][stage - 1]));
  if (stage === 3 && act === 'gloat') {
    g.add(at(ball(0.16, 0.05 + t * 0.09, 0.03, 0x7d2620, { detail: 1 }), 0, 1.9, 0.42), at(box(0.2, 0.035, 0.03, 0xffffff), 0, 1.94 + t * 0.03, 0.45));
  } else if (stage === 2 && act === 'talk') {
    g.add(at(ball(0.08, 0.03 + t * 0.07, 0.03, 0x7d2620, { detail: 1 }), 0, 1.91, 0.43));
  } else if (stage === 1) {
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.024, 6, 10, Math.PI), new THREE.MeshStandardMaterial({ color: 0x9c3a34, roughness: 0.6 }));
    g.add(at(smile, 0, 1.96, 0.44, -0.2, 0, Math.PI));
    for (const x of [-0.27, 0.27]) g.add(at(ball(0.07, 0.05, 0.03, 0xff9f8a, { detail: 1 }), x, 2.1, 0.42));
  } else if (stage === 2) {
    g.add(at(box(0.15, 0.03, 0.03, 0x9c3a34), 0.02, 1.92, 0.43, 0, 0, 0.12), at(ball(0.035, 0.06, 0.03, 0x8fd3f5, { detail: 1 }), 0.1, 1.87, 0.44)); // drooling a little
  } else {
    g.add(at(ball(0.13, 0.07, 0.03, 0x7d2620, { detail: 1 }), 0, 1.9, 0.42), at(box(0.17, 0.035, 0.03, 0xffffff), 0, 1.935, 0.45));
  }
  if (stage === 1) { // straw hat
    const straw = 0xf0c75e;
    g.add(at(facet(new THREE.CylinderGeometry(0.66, 0.74, 0.06, 13), straw), 0, 2.64, 0.03, -0.12), at(facet(new THREE.CylinderGeometry(0.3, 0.42, 0.34, 11), straw), 0, 2.82, 0.0, -0.12), at(facet(new THREE.CylinderGeometry(0.425, 0.44, 0.09, 11), C.red, { jitter: 0 }), 0, 2.71, 0.01, -0.12));
  }
  if (stage === 3) { // cook's hat, a little crooked
    const hat = new THREE.Group();
    hat.add(facet(new THREE.CylinderGeometry(0.36, 0.34, 0.24, 11), 0xffffff));
    for (const [x, y, z, r] of [[-0.2, 0.26, 0.08, 0.23], [0.2, 0.27, 0.08, 0.23], [0, 0.3, -0.14, 0.25], [0, 0.4, 0.06, 0.24]]) hat.add(at(ball(r, r * 0.85, r, 0xffffff, { detail: 1 }), x, y, z));
    g.add(at(hat, -0.05, 2.8, 0, -0.1, 0, 0.14));
  }

  // Arms: [shoulder, elbow, hand]
  const arm = (sh, el, ha) => g.add(rodTaper(sh, el, 0.13, 0.11, shirt), at(fine(0.112, shirt), ...el), rodTaper(el, ha, 0.11, 0.09, shirt), at(fine(0.12, skin), ...ha));
  if (stage === 1) {
    const pouring = act === 'water';
    if (act === 'feed') { // takes grain from the bucket and scatters it
      const hand = [[0.42, 1.3, 0.5], [-0.1, 1.45, 0.75], [-0.35, 1.2, 0.95]][Math.round(t * 2)];
      arm([-0.34, 1.68, 0], [-0.45, 1.4, 0.35], hand);
      if (t > 0.3) for (let i = 0; i < 9; i++) g.add(at(ball(0.035, 0.035, 0.035, 0xffcf4a, { detail: 0, jitter: 0 }), hand[0] + (hash(i, 1, 2) - 0.5) * 0.5, hand[1] - 0.1 - hash(i, 3, 4) * (t > 0.7 ? 0.9 : 0.25), hand[2] + 0.12 + hash(i, 5, 6) * 0.3));
    } else if (act === 'pet') {
      arm([-0.34, 1.68, 0], [-0.5, 1.4, 0.4], [-0.3 + t * 0.35, 1.22 + Math.abs(t - 0.5) * 0.12, 0.92]);
    } else if (pouring || act === 'walk') {
      arm([-0.34, 1.68, 0], [-0.6, 1.36, 0.1 - swing() * 0.2], [-0.6, 1.08, 0.2 - swing() * 0.35]);
    } else {
      const wave = act === 'idle' ? (t - 0.5) * 0.3 : 0;
      arm([-0.34, 1.68, 0], [-0.66, 1.85, 0.08], [-0.8 + wave, 2.22, 0.2]);
      for (let i = 0; i < 4; i++) g.add(rod([-0.8 + wave, 2.26, 0.2], [-0.9 + wave * 1.6 + i * 0.07, 2.46 - Math.abs(i - 1.5) * 0.03, 0.22], 0.032, skin));
    }
    const held = pouring ? [0.62, 1.42, 0.72] : [0.68, 1.08, 0.34];
    arm([0.34, 1.66, 0], pouring ? [0.6, 1.45, 0.3] : [0.6, 1.36, 0.1], held);
    const bucket = new THREE.Group();
    bucket.add(facet(new THREE.CylinderGeometry(0.27, 0.2, 0.36, 11), 0x9fb4c6, { extra: { metalness: 0.3, roughness: 0.45 } }), at(ball(0.24, 0.11, 0.24, 0xffcf4a, { detail: 1 }), 0, 0.18, 0));
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.018, 6, 14, Math.PI), new THREE.MeshStandardMaterial({ color: 0x6d7f90 }));
    bucket.add(at(handle, 0, 0.16, 0));
    if (pouring) { // watering can instead of the bucket
      const can = new THREE.Group();
      can.add(facet(new THREE.CylinderGeometry(0.2, 0.24, 0.36, 10), C.blue), rodTaper([0, -0.08, 0.2], [0, 0.22, 0.56], 0.06, 0.04, C.blue), at(facet(new THREE.CylinderGeometry(0.1, 0.05, 0.08, 8), C.blue), 0, 0.26, 0.6, 0.85));
      g.add(at(can, held[0], held[1] - 0.24, held[2] + 0.02, 0.45 + t * 0.3));
      for (let i = 0; i < 10; i++) g.add(at(ball(0.028, 0.06, 0.028, 0x8fd3f5, { detail: 0, jitter: 0 }), held[0] + (hash(i, 7, t) - 0.5) * 0.2, held[1] - 0.35 - hash(i, 8, t) * 0.95, held[2] + 0.72 + hash(i, 9, t) * 0.12));
    } else if (act !== 'pet') g.add(at(bucket, 0.68, 0.66, 0.36));
  } else if (stage === 2) {
    arm([-0.34, 1.68, 0], [-0.66, 1.36, 0.14], [-0.2 + (act === 'idle' ? t * 0.3 : 0), 1.16 + (act === 'idle' ? t * 0.08 : 0), 0.56]); // rubbing his belly
    if (act === 'drink') {
      const k = [0, 0.7, 1][Math.round(t * 2)];
      const hand = [0.62 - k * 0.42, 1.5 + k * 0.4, 0.62 + k * 0.06];
      arm([0.34, 1.66, 0], [0.66, 1.46, 0.3], hand);
      const cup = new THREE.Group();
      cup.add(facet(new THREE.CylinderGeometry(0.12, 0.1, 0.24, 9), C.blue), at(facet(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 9), 0xbfe8fb, { jitter: 0 }), 0, 0.12, 0));
      g.add(at(cup, hand[0], hand[1] + 0.1, hand[2] + 0.08, -k * 0.7));
    } else arm([0.34, 1.66, 0], [0.64, 1.42, 0.28], [0.7, 1.74, 0.56]);
    if (act !== 'drink') g.add(rod([0.7, 1.58, 0.57], [0.7, 2.12, 0.57], 0.035, 0xc89a62), at(ball(0.13, 0.17, 0.06, 0xd9ab70, { detail: 1 }), 0.7, 2.24, 0.57));
  } else if (act === 'gloat') { // both fists up, pan and knife put away
    for (const x of [-1, 1]) arm([x * 0.34, 1.68, 0], [x * 0.74, 1.78 + t * 0.12, 0.08], [x * 0.72, 2.2 + t * 0.2, 0.2]);
  } else {
    arm([-0.34, 1.68, 0], [-0.72, 1.95, 0.05], [-0.78, 2.46, 0.08]);
    const pan = new THREE.Group();
    pan.add(rod([0, -0.12, 0], [0, 0.34, 0], 0.045, 0x7a4b32), at(facet(new THREE.CylinderGeometry(0.33, 0.27, 0.11, 13), 0x4a4a58, { jitter: 0, extra: { metalness: 0.35, roughness: 0.4 } }), 0, 0.64, 0, Math.PI / 2), at(facet(new THREE.CylinderGeometry(0.26, 0.26, 0.02, 13), 0x70707f, { jitter: 0 }), 0, 0.64, 0.055, Math.PI / 2));
    g.add(at(pan, -0.8, 2.46, 0.12, 0, 0.2, 0.42));
    arm([0.34, 1.66, 0], [0.62, 1.42, 0.32], [0.73, 1.68, 0.7]);
    const blade = new THREE.Shape([[-0.07, 0], [0.09, 0], [0.09, 0.42], [-0.05, 0.62]].map(([x, y]) => new THREE.Vector2(x, y)));
    const knife = new THREE.Group();
    knife.add(rod([0, -0.14, 0], [0, 0.16, 0], 0.045, 0x3b2a3a), at(facet(new THREE.ExtrudeGeometry(blade, { depth: 0.03, bevelEnabled: false }), 0xdfe8f0, { jitter: 0, extra: { metalness: 0.4, roughness: 0.25 } }), 0, 0.16, -0.015));
    g.add(at(knife, 0.73, 1.7, 0.74, 0.15, 0.3, -0.15));
  }
  g.position.y = -0.95;
  const top = new THREE.Group();
  top.add(g);
  at(top, 0, 0.95, 0, act === 'pet' ? 0.55 : act === 'walk' ? (stage === 3 ? 0.2 : 0.06) : act === 'talk' ? t * 0.07 : 0);
  whole.add(top);
  whole.userData.turn = pose ? (act === 'gloat' ? 0.45 : 0.95) : [0.4, 0.5, 0.62][stage - 1];
  if (act === 'walk') whole.position.y = Math.abs(swing(0.25)) * 0.06;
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
