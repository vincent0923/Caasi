// Talking Chad in 3D: one big Chad on the farm who moves his beak, wings, eyes and body. Bundled into chad/talk3d.js by talk3d.mjs.
// mount(host, { form, hat, outfit }) returns { mouth(0..1), act(name), listen(on), phone(on), hit(x, y), destroy(), lost }.
// caasi-talk.js decides what happens and makes the sounds, this file only shows it.
import * as THREE from 'three';
import { C, at, ball, box, cone, forms, rod, setHat, setPose, star, turned } from './chad-poly-models.js';
import { dressed } from './outfits.js';

const { sin, cos, abs, min, max, PI, random, atan2, exp } = Math, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const group = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const clamp = (v, a, b) => max(a, min(b, v)), ease = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };
/** 0 before a, 1 between, 0 after b, with soft edges */
const during = (t, a, b, soft = 0.15) => ease((t - a) / soft) * ease((b - t) / soft);

export function chadModel(i, hat, outfit) {
  setPose({ act: 'idle', t: 0 }); setHat(hat || '');
  const name = Object.keys(forms)[i] || 'big', g = outfit ? dressed(name, outfit) : forms[name](); setPose(null); setHat('');
  if (name === 'runner') { g.children[0].rotation.y = 0; g.children[0].position.x = 0; }
  return { g, name };
}
/** The beak opens: finds it by its colour, adds (or takes) the lower half and hangs it on a hinge. */
function openBeak(model) {
  const cones = []; model.traverse((o) => { if (o.isMesh && o.geometry.type !== 'IcosahedronGeometry' && o.material.color.getHex() === C.beak) cones.push(o); });
  const top = cones[0]; if (!top) return null;
  const BIG = 1.5; // a larger beak than on the farm: here it has to talk
  const box3 = new THREE.Box3().setFromBufferAttribute(top.geometry.attributes.position), long0 = box3.max.y - box3.min.y, long = long0 * BIG, wide = (box3.max.x - box3.min.x) * top.scale.x * BIG;
  const P = top.parent, axis = V(0, 1, 0).applyQuaternion(top.quaternion), root = top.position.clone().addScaledVector(axis, -long0 / 2); top.scale.multiplyScalar(BIG); top.position.copy(root).addScaledVector(axis, long / 2);
  const hinge = at(group(), root.x, root.y - wide * 0.1, root.z);
  const low = cone(wide * 0.44, long * 0.86, 4, 0xe8871c, { jitter: 0 }); low.scale.z = 0.5; at(low, 0, -wide * 0.04, long * 0.42, PI / 2); hinge.add(low);
  if (cones[1] && cones[1].parent === P) cones[1].removeFromParent();
  const throat = at(ball(wide * 0.36, wide * 0.34, long * 0.3, 0x7a1424, { detail: 2, jitter: 0, tint: 0 }), root.x, root.y - wide * 0.16, root.z + long * 0.06); throat.scale.y = 0.01;
  const tongue = at(ball(wide * 0.2, wide * 0.07, long * 0.3, 0xf0605a, { detail: 1, jitter: 0 }), 0, wide * 0.05, long * 0.3); hinge.add(tongue);
  P.add(hinge, throat);
  const chin = []; P.children.forEach((o) => { if (o.isMesh && o.geometry.type === 'IcosahedronGeometry' && o.material.color.getHex() === C.red && o.position.y < root.y && o.position.distanceTo(root) < wide * 2) { o.position.y -= wide * 0.22; o.position.z -= long * 0.1; chin.push([o, o.position.y]); } });
  return { P, top, root, wide, long, hinge, throat, chin, tilt: top.rotation.x };
}
const phoneModel = (k) => {
  const g = group(), r = 0xe5383b, o = { jitter: 0, extra: { roughness: 0.3 } };
  g.add(rod([0, -0.34, 0.02], [0, 0.34, 0.02], 0.085, r, 8), at(ball(0.15, 0.13, 0.16, r, o), 0, 0.36, 0.08), at(ball(0.15, 0.13, 0.16, r, o), 0, -0.36, 0.08));
  g.scale.setScalar(k); return g;
};
const cupModel = (k) => {
  const g = group(), o = { jitter: 0, extra: { roughness: 0.35 } };
  g.add(turned([[0, -0.3], [0.17, -0.3], [0.24, 0.26], [0, 0.26]], 0xe5383b, 14, o), turned([[0.196, -0.08], [0.226, 0.1]], 0xffffff, 14, o), turned([[0, 0.25], [0.26, 0.25], [0.26, 0.31], [0, 0.33]], 0xffffff, 14, o), rod([0.02, 0.3, 0], [0.02, 0.62, -0.04], 0.03, 0x4fb4e8, 8));
  g.scale.setScalar(k); return g;
};
const cornModel = (k) => {
  const g = group(), cob = group(); cob.add(ball(0.15, 0.4, 0.15, 0xffc93a, { detail: 1 }));
  for (let y = -4; y < 5; y++) for (let a = 0; a < 9; a++) { const r = 0.155 * Math.sqrt(1 - (y / 5.4) ** 2), f = (a / 9 + (y & 1) / 18) * PI * 2; cob.add(at(ball(0.045, 0.04, 0.04, (a + y) % 3 ? 0xffd451 : 0xf6b71e, { detail: 1, jitter: 0 }), sin(f) * r, y * 0.077, cos(f) * r)); }
  g.add(cob); for (const s of [-1, 1]) g.add(at(ball(0.07, 0.3, 0.13, 0x6fbf4b, { detail: 1 }), s * 0.13, -0.27, 0, 0, 0, s * 0.35)); g.scale.setScalar(k); return g;
};
/** A quiet farm: few big shapes, so that nothing competes with Chad. */
function farm() {
  const g = group(), flat = { jitter: 0.02, tint: 0.06 }, ground = ball(30, 1, 22, 0x8ecb5c, { detail: 5, jitter: 0, tint: 0.03 }); g.add(at(ground, 0, -1, -4));
  for (const [x, z, r, h, c] of [[-13, -20, 11, 3.2, 0x7dbb55], [4, -24, 13, 3.9, 0x74b350], [17, -20, 11, 3, 0x82c158]]) g.add(at(ball(r, h, 5, c, { detail: 3, jitter: 0.1, tint: 0.05 }), x, -0.6, z));
  g.add(at(ball(2.3, 0.05, 1.7, 0xe2bf83, { detail: 4, jitter: 0, tint: 0.04 }), 0, 0, 0.1));
  const barn = group(at(box(4.2, 3, 3, 0xd6483c, flat), 0, 1.5, 0)), roof = (s) => at(box(2.75, 0.2, 3.5, 0x7a4a3a, flat), s * 1.15, 3.65, 0, 0, 0, -s * 0.6); barn.add(roof(-1), roof(1));
  const gable = new THREE.Shape([[-2.1, 0], [2.1, 0], [0, 1.45]].map(([x, y]) => new THREE.Vector2(x, y))), front = new THREE.Mesh(new THREE.ShapeGeometry(gable), new THREE.MeshStandardMaterial({ color: 0xd6483c, roughness: 0.8 }));
  barn.add(at(front, 0, 3, 1.5), at(box(1.6, 2, 0.1, 0xa93228, flat), 0, 1, 1.52), at(box(0.8, 0.8, 0.1, 0x5c3327, flat), 0, 3.35, 1.52));
  for (const [w, h, x, y, r = 0] of [[1.8, 0.14, 0, 2.05], [0.14, 2.1, -0.85, 1], [0.14, 2.1, 0.85, 1], [0.12, 2.45, 0, 1, 0.67], [0.12, 2.45, 0, 1, -0.67], [1, 0.12, 0, 3.8], [1, 0.12, 0, 2.9], [0.12, 0.9, -0.45, 3.35], [0.12, 0.9, 0.45, 3.35]]) barn.add(at(box(w, h, 0.12, 0xfffaf0, { jitter: 0, tint: 0.02 }), x, y, 1.6, 0, 0, r));
  g.add(at(barn, -3.9, -0.3, -8.5, 0, 0.3));
  for (let i = -7; i < 8; i++) g.add(at(box(0.2, 1.05, 0.16, 0xf7efe0, flat), i * 1.15, 0.45, -4.6)); for (const y of [0.4, 0.75]) g.add(at(box(17, 0.13, 0.1, 0xfffaf0, flat), 0, y, -4.55));
  for (const [x, z, s] of [[4.3, -8, 1.1], [7.2, -10, 1.4], [-9.5, -11, 1.4]]) g.add(at(group(rod([0, 0, 0], [0, 1.6 * s, 0], 0.2 * s, 0x9a6540), at(ball(1.25 * s, 1.15 * s, 1.15 * s, 0x58a544, { detail: 1, jitter: 0.12, tint: 0.12 }), 0, 2.4 * s, 0), at(ball(0.8 * s, 0.75 * s, 0.8 * s, 0x6db955, { detail: 1, jitter: 0.1, tint: 0.1 }), 0.6 * s, 3.1 * s, 0.2)), x, -0.4, z));
  const clouds = [[-5, 9.5, -22, 1.2], [6, 8.2, -22, 1], [1, 12.5, -24, 1.4]].map(([x, y, z, s]) => { const c = group(); [[-1.3, 0, 0.8], [-0.3, 0.35, 1.1], [0.9, 0.1, 0.9]].forEach(([a, b, r]) => { const m = ball(r, r * 0.7, r * 0.6, 0xffffff, { jitter: 0.06, tint: 0.02, extra: { emissive: 0xbfd8e6, emissiveIntensity: 0.5 } }); m.castShadow = false; c.add(at(m, a, b, 0)); }); c.scale.setScalar(s); g.add(at(c, x, y, z)); return c; });
  return { g, clouds };
}

export function mount(host, { form = 8, hat = '', outfit = '' } = {}) {
  const canvas = document.createElement('canvas'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' });
  canvas.style.cssText = 'display:block;width:100%;height:100%'; host.appendChild(canvas);
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.12; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 0.1, 80);
  { const c = Object.assign(document.createElement('canvas'), { width: 2, height: 256 }), x = c.getContext('2d'), l = x.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, '#4FA9E8'); l.addColorStop(0.7, '#BFE6F8'); l.addColorStop(1, '#E8F6FA'); x.fillStyle = l; x.fillRect(0, 0, 2, 256); scene.background = new THREE.CanvasTexture(c); scene.background.colorSpace = THREE.SRGBColorSpace; }
  const sun = new THREE.DirectionalLight(0xfff1d8, 2.6); sun.position.set(-4, 8, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02; sun.shadow.bias = -0.0004; Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 5, bottom: -3, near: 1, far: 24 });
  scene.add(sun, new THREE.HemisphereLight(0xdff1ff, 0xf1dcb4, 2.3), at(new THREE.DirectionalLight(0xffffff, 0.7), 2, 2, 9));
  const { g: land, clouds } = farm(); scene.add(land);

  // ----- Chad: his legs stand, his body moves on the hips -----
  const { g: model, name } = chadModel(form, hat, outfit), seated = Boolean(model.userData.seated), hip = seated ? 0.05 : 0.5;
  const drop = group(), lift = group(), body = at(group(), 0, hip, 0), inner = at(group(), 0, -hip, 0), chad = group(drop); drop.add(lift); lift.add(body); body.add(inner);
  const part = { leg: [], wing: [], tail: [], eye: [], sit: [] };
  for (const c of [...model.children]) (c.userData.part === 'leg' ? lift : inner).add(c);
  chad.traverse((o) => { if (part[o.userData.part]) part[o.userData.part].push(o); }); scene.add(chad);
  const beak = openBeak(chad); chad.updateMatrixWorld(true);
  const size = new THREE.Box3().setFromObject(chad), tall = size.max.y, k = clamp(tall / 2.4, 0.6, 1.1);
  const side = name === 'runner' ? 0.75 : 0; chad.rotation.y = side; // his face is in profile only when he runs
  const wing = (s) => part.wing.find((w) => w.userData.side === s), arm = wing(-1), rest = new Map(part.wing.map((w) => [w, { z: w.rotation.z, x: w.rotation.x, s: w.scale.x, pz: w.position.z }]));
  // Where his ear is: the side of the head at the height of the eyes
  const P = beak ? beak.P : inner, face = beak ? beak.root.clone() : V(0, tall * 0.75, 0.4), ear = V(-0.4 * k, face.y + 0.12 * k, face.z - (name === 'runner' ? 0.75 : 0.3) * k);
  { chad.rotation.y = 0; chad.updateMatrixWorld(true); const from = P.localToWorld(V(-3, ear.y, ear.z)), hit = new THREE.Raycaster(from, V(1, 0, 0)).intersectObject(P, true).find((h) => !part.wing.some((w) => { let o = h.object; while (o && o !== w) o = o.parent; return o; })); if (hit) ear.x = P.worldToLocal(hit.point.clone()).x; chad.rotation.y = side; }
  const phone = phoneModel(k * 0.95); at(phone, ear.x - 0.1 * k, face.y + 0.08 * k, ear.z + 0.2 * k, 0.45, 0.5, -0.1); P.add(phone);
  const cup = cupModel(k), corn = cornModel(k); P.add(cup, corn);
  const inArm = arm ? arm.parent.worldToLocal(P.localToWorld(V(ear.x - 0.1 * k, face.y + 0.02 * k, ear.z + 0.1 * k))) : V(), reach = arm ? V().subVectors(inArm, arm.position) : V(0, 1, 0);
  let up = atan2(reach.x, -reach.y); if (up > 0) up -= PI * 2; const longer = clamp(Math.hypot(reach.x, reach.y) / (0.5 * (rest.get(arm)?.s || 1)), 1, 1.7);
  const stars = group(...[0, 1, 2, 3, 4].map((i) => { const s = star(0.16 * k, 0xffc53a); s.userData.a = (i / 5) * PI * 2; s.castShadow = false; return s; })); scene.add(stars);
  const flash = group(); scene.add(flash);
  function puff(where, color, n, spread, size1 = 0.2) {
    for (let i = 0; i < n; i++) {
      const m = ball(1, 1, 1, color, { detail: 1, extra: { transparent: true, opacity: 0.85, emissive: color, emissiveIntensity: 0.25 } }); m.castShadow = m.receiveShadow = false;
      m.position.copy(where); m.scale.setScalar(0.05); m.userData = { v: V((random() - 0.5) * spread.x + spread.dx, random() * spread.y, (random() - 0.5) * spread.x + spread.dz), t: -i * 0.05, s: size1 * k * (0.6 + random() * 0.7) }; flash.add(m);
    }
  }

  // ----- Moving: every act names a goal for each joint, springs carry him there -----
  const J = {}; for (const n of ['nod', 'roll', 'yaw', 'tall', 'y', 'armL', 'armR', 'fall']) J[n] = { v: 0, d: 0 };
  J.nod.k = J.roll.k = J.yaw.k = 150; J.tall.k = 260; J.y.k = 300; J.armL.k = J.armR.k = 170; J.fall.k = 120;
  let act = '', since = 0, listening = false, calling = false, mouth = 0, jaw = 0, blink = 2, time = 0, eyes = 1, alive = true, tip = 1, did = 0;
  const once = (n) => { if (did >= n) return false; did = n; return true; };
  const ACTS = {
    yes: [1.1, (t, g) => { g.nod = 0.34 * abs(sin(t * PI * 2.6)); }],
    no: [1.3, (t, g) => { g.yaw = 0.62 * sin(t * PI * 3.6) * during(t, 0, 1.3); g.eyes = 0.75; }],
    hello: [0.9, (t, g) => { g.nod = 0.2 * sin(t * PI * 2); g.armR = 0.7 * during(t, 0, 0.9); }],
    laugh: [1.7, (t, g) => { const h = during(t, 0, 1.6); g.nod = -0.26 * h; g.tall = 0.075 * sin(t * 34) * h; g.roll = 0.09 * sin(t * 11) * h; g.armL = g.armR = (0.4 + 0.22 * sin(t * 30)) * h; g.eyes = 1 - 0.88 * h; }],
    ugh: [1.6, (t, g) => { const h = during(t, 0, 1.5, 0.25); g.yaw = -0.75 * h; g.nod = -0.2 * h; g.tall = -0.07 * h; g.eyes = 1 - 0.6 * h; }],
    burp: [1.4, (t, g) => { const wind = during(t, 0, 0.35, 0.2), out = during(t, 0.35, 1.05, 0.08); g.tall = -0.15 * wind + 0.09 * out; g.nod = 0.22 * wind - 0.2 * out; g.roll = 0.05 * sin(t * 60) * out; g.armL = g.armR = 0.35 * out; if (t > 0.4 && once(1)) puff(mouthAt(), 0xb6dc6a, 9, { x: 2.2, y: 0.9, dx: 1.1, dz: 0.8 }, 0.15); }],
    drink: [1.9, (t, g) => { g.nod = -0.32 * during(t, 0.3, 1.75, 0.25); g.tall = 0.025 * sin(t * 20); g.eyes = 0.45; g.item = cup; g.at = during(t, 0, 1.85, 0.28); }],
    eat: [1.9, (t, g) => { g.nod = 0.1 * during(t, 0.2, 1.7) * (1 + sin(t * 26)); g.item = corn; g.at = during(t, 0, 1.85, 0.28); g.small = ease((t - 0.4) / 1.3); g.jaw = t > 0.3 && t < 1.75 ? 0.5 + 0.5 * sin(t * 26) : 0; if (t > 0.5 && once(1)) crumbs(); if (t > 0.95 && once(2)) crumbs(); if (t > 1.4 && once(3)) crumbs(); }],
    toot: [2, (t, g) => { const wait = during(t, 0, 0.42, 0.12), oh = during(t, 0.85, 1.95, 0.2); g.tall = -0.16 * wait; g.eyes = 1 + 0.35 * wait; g.y = 0.5 * k * during(t, 0.42, 0.7, 0.12); g.armL = g.armR = 0.7 * during(t, 0.42, 0.8, 0.1); g.yaw = 0.55 * oh; g.nod = 0.1 * oh; if (oh) g.eyes = 1 - 0.5 * oh; if (t > 0.42 && once(1)) puff(V(0, 0.55 * k, -0.5 * k), 0xc9d98a, 14, { x: 3, y: 0.9, dx: 0, dz: -0.2 }, 0.3); }],
    hop: [0.6, (t, g) => { g.tall = -0.13 * during(t, 0, 0.12, 0.06); g.y = 0.45 * k * during(t, 0.1, 0.4, 0.12); g.armL = g.armR = 0.8 * during(t, 0.08, 0.5, 0.1); }],
    ouch: [0.55, (t, g) => { g.eyes = 1 - 0.85 * during(t, 0, 0.45, 0.06); g.armL = g.armR = 0.25 * during(t, 0, 0.4, 0.08); }],
    fall: [3.6, (t, g) => { g.fall = tip * (t < 2.9 ? 1 : 0); g.eyes = t < 2.8 ? 0.1 : 1; g.armL = g.armR = 0.6 * during(t, 0, 0.5, 0.1); g.stars = during(t, 0.5, 2.9, 0.2); if (t > 0.38 && once(1)) puff(V(tip * -0.9 * k, 0.1, 0.2), 0xe8d2a4, 9, { x: 2.4, y: 0.7, dx: 0, dz: 0.4 }, 0.22); }]
  };
  const mouthAt = () => P.localToWorld(beak ? V(face.x, face.y, face.z + beak.long) : face.clone());
  const crumbs = () => puff(mouthAt(), 0xffd451, 5, { x: 1.6, y: 0.9, dx: 0, dz: 0.5 }, 0.06);
  let last = performance.now();
  function step() {
    if (!alive) return; requestAnimationFrame(step);
    const t1 = performance.now(), dt = min(0.05, (t1 - last) / 1000); last = t1; time += dt; since += dt; if (!dt) return;
    const g = { nod: 0.02 * sin(time * 1.7), roll: 0.018 * sin(time * 0.9), yaw: 0.05 * sin(time * 0.55), tall: 0.012 * sin(time * 2.4), y: 0, armL: 0.03 * sin(time * 2.4), armR: 0.03 * sin(time * 2.4), fall: 0, eyes: 1, jaw: 0, at: 0, small: 0, stars: 0 };
    if (listening && !act) { g.roll = -0.15; g.nod = 0.1; g.yaw = 0.12; g.eyes = 1.15; if (!calling) g.armL = 1; }
    if (act) { const [sec, f] = ACTS[act]; if (since > sec) act = ''; else f(since, g); }
    if (calling) g.armL = 1;
    for (const n in J) { const j = J[n], damp = 2 * Math.sqrt(j.k) * (n === 'fall' ? 0.75 : 0.5); j.d += ((g[n] - j.v) * j.k - j.d * damp) * dt; j.v += j.d * dt; }
    // Talking: the beak, and the body goes with it a little
    jaw += (max(mouth, g.jaw) - jaw) * min(1, dt * 28); const s = 1 + J.tall.v + mouth * 0.05;
    if (beak) { beak.hinge.rotation.x = jaw * 0.95; beak.top.rotation.x = beak.tilt - jaw * 0.3; beak.throat.scale.y = max(0.01, jaw); beak.chin.forEach(([o, y]) => { o.position.y = y - jaw * beak.wide * 0.6; }); }
    body.rotation.set(J.nod.v - mouth * 0.05, J.yaw.v, J.roll.v); body.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); lift.position.y = max(0, J.y.v); drop.rotation.z = J.fall.v * -1.5; drop.scale.setScalar(1 - abs(J.fall.v) * 0.14); drop.position.set(J.fall.v * -tall * 0.36, abs(J.fall.v) * 0.45 * k, 0);
    for (const w of part.wing) { const r = rest.get(w), left = w === arm, v = left ? J.armL.v : J.armR.v, hand = left && (calling || listening) && act !== 'fall', to = left ? up : w.userData.side * 2.3; w.rotation.z = r.z + (to - r.z) * v; w.position.z = r.pz + (hand ? 0.42 * k * clamp(v, 0, 1) : 0); w.scale.setScalar(r.s * (1 + (hand ? longer - 1 : 0.1) * clamp(v, 0, 1))); }
    blink -= dt; if (blink < 0) blink = 1.8 + random() * 3.2; eyes += (g.eyes * (blink < 0.12 ? 0.08 : 1) - eyes) * min(1, dt * 30); part.eye.forEach((e) => { e.scale.y = max(0.06, eyes); });
    part.tail.forEach((o) => { o.rotation.z = 0.12 * sin(time * 3) + J.roll.d * 0.03; }); part.leg.forEach((l) => { l.rotation.x = abs(J.fall.v) * 0.5 * sin(time * 9 + l.position.x * 9) + (J.y.v > 0.05 ? -0.4 : 0); });
    phone.visible = calling; for (const it of [cup, corn]) { it.visible = g.item === it && g.at > 0.02; if (it.visible) { const a = g.at; if (it === cup) at(it, face.x, face.y - (0.62 + (1 - a) * 1.6) * k, face.z + (beak ? beak.long : 0.3) + 0.06 * k, 0.1); else { at(it, face.x + (0.35 - g.small * 0.3) * k, face.y - (0.1 + (1 - a) * 1.8) * k, face.z + (beak ? beak.long : 0.3) + 0.1 * k, 0, 0, PI / 2); it.scale.set(k, k * (1 - g.small * 0.75), k); } } }
    stars.visible = g.stars > 0.02; if (stars.visible) { const h = P.localToWorld(V(0, face.y + 0.3 * k, 0)); stars.position.set(h.x, h.y + 0.55 * k, h.z + 0.2); stars.children.forEach((o) => { const a = o.userData.a + time * 3.4; o.position.set(cos(a) * 0.6 * k, 0.08 * sin(a * 2), sin(a) * 0.35 * k); o.rotation.y = time * 4; o.scale.setScalar(g.stars); }); }
    [...flash.children].forEach((m) => { const u = m.userData; u.t += dt; if (u.t < 0) return; if (u.t > 1.1) { m.geometry.dispose(); m.material.dispose(); m.removeFromParent(); return; } m.position.addScaledVector(u.v, dt); u.v.multiplyScalar(exp(-dt * 2)); m.scale.setScalar(u.s * (0.4 + ease(u.t / 0.5))); m.material.opacity = 0.85 * (1 - ease((u.t - 0.4) / 0.7)); });
    clouds.forEach((c, i) => { c.position.x += dt * (0.08 + i * 0.03); if (c.position.x > 14) c.position.x = -14; });
    renderer.render(scene, camera);
  }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(min(window.devicePixelRatio || 1, 2.5)); renderer.setSize(w, h, false); // sharp on every screen
    // He fills two thirds of the height, unless the screen is narrow
    const wide = max(1.9 * k, min(size.max.x - size.min.x, 3)), half = Math.tan((camera.fov * PI) / 360), dist = max(tall / 0.7, wide / 0.9 / (w / h)) / 2 / half;
    camera.aspect = w / h; const seen = dist * half * 2; camera.position.set(0, tall * 0.5 + dist * 0.12, dist); camera.lookAt(0, seen * 0.5 - seen * 0.17, 0); camera.updateProjectionMatrix();
  }
  const watch = new ResizeObserver(resize); watch.observe(host); resize(); requestAnimationFrame(step);
  return {
    get busy() { return act; },
    mouth(v) { mouth = v; }, listen(on) { listening = on; }, phone(on) { calling = on; },
    act(n) { act = n; since = 0; did = 0; if (n === 'fall') tip = J.roll.d > 0 ? -1 : 1; },
    /** A finger at (x, y) in css pixels: which part of him is there? He gives way to the other side. */
    hit(x, y) {
      const r = canvas.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, 1 - ((y - r.top) / r.height) * 2), camera);
      const h = ray.intersectObject(chad, true)[0]; if (!h) return '';
      const high = h.point.y / tall, dir = clamp(h.point.x / (0.4 * k), -1, 1) || 0.4;
      if (act !== 'fall') { if (high > 0.58) { J.roll.d += dir * 9; J.yaw.d -= dir * 11; J.nod.d -= 3; } else if (high > 0.24) { J.tall.d -= 5; J.roll.d += dir * 4; } }
      return high > 0.58 ? 'head' : high > 0.24 ? 'belly' : 'feet';
    },
    lost: new Promise((done) => canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); if (alive) done(); })),
    destroy() { alive = false; watch.disconnect(); scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); scene.background.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); }
  };
}
