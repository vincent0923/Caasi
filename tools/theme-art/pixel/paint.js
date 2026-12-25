// The picture of the pixel theme. scene3d.js decides what happens and where, this file paints it with sprites:
// every frame is put together pixel by pixel in a small picture, then lit. No WebGL.
// Sprites come from atlas.png / atlas.json (draw.py). One unit of the farm is K pixels wide and KZ pixels deep.
const { sin, cos, PI, abs, max, min, round, floor, hypot, exp, sqrt } = Math;
const clamp = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const hex = (s) => [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
const noise = (a, b) => { const s = sin(a * 127.1 + b * 311.7) * 43758.5453; return s - floor(s); };
const patch = (x, y) => { const a = floor(x), b = floor(y), u = step(0, 1, x - a), v = step(0, 1, y - b); return mix(mix(noise(a, b), noise(a + 1, b), u), mix(noise(a, b + 1), noise(a + 1, b + 1), u), v); };
export const K = 38; const KZ = 12.5, EYE = 122; // EYE: the horizon of far things, above the line z = 0
const SKY = 0, GROUND = 1, FIGURE = 2, FAR = 3, GLOW = 4, CLOUD = 5, SHADED = 8; // what a pixel belongs to decides how it is lit

// Light by the height of the sun: factors for the hills, the ground in the sun, the ground in the shade, the figures
const T = (alt, far, sun, shade, fig) => ({ alt, v: [...far, ...sun, ...shade, ...fig] });
const NIGHT = [[0.2, 0.29, 0.55], [0.23, 0.33, 0.6], [0.17, 0.25, 0.5], [0.42, 0.48, 0.8]], NOON = T(38, [1, 1, 1], [1, 1, 1], [0.62, 0.69, 0.85], [1, 1, 1]);
const TONE = {
  pm: [T(-17, ...NIGHT), T(-13, [0.28, 0.38, 0.74], [0.32, 0.42, 0.78], [0.26, 0.34, 0.68], [0.48, 0.54, 0.9]), T(-10, [0.36, 0.42, 0.88], [0.41, 0.47, 0.92], [0.34, 0.38, 0.8], [0.54, 0.57, 0.98]), T(-7, [0.52, 0.44, 0.84], [0.58, 0.5, 0.88], [0.48, 0.4, 0.78], [0.64, 0.56, 0.94]), T(-4, [0.7, 0.5, 0.74], [0.78, 0.58, 0.8], [0.64, 0.46, 0.72], [0.78, 0.62, 0.86]),
    T(-1, [0.98, 0.66, 0.66], [1.04, 0.78, 0.68], [0.64, 0.5, 0.8], [0.9, 0.7, 0.84]), T(4, [1.12, 0.8, 0.62], [1.32, 1.02, 0.54], [0.52, 0.56, 0.92], [0.98, 0.83, 0.9]), T(14, [1.05, 0.94, 0.82], [1.14, 1.01, 0.78], [0.58, 0.64, 0.9], [1.02, 0.96, 0.92]), NOON],
  am: [T(-15, ...NIGHT), T(-9, [0.4, 0.5, 0.72], [0.45, 0.55, 0.74], [0.38, 0.47, 0.68], [0.58, 0.64, 0.86]), T(-3.5, [0.8, 0.7, 0.86], [0.84, 0.76, 0.88], [0.72, 0.65, 0.82], [0.86, 0.79, 0.92]), T(2, [1.04, 0.9, 0.9], [1.08, 0.95, 0.86], [0.7, 0.68, 0.86], [1, 0.92, 0.92]), T(12, [1.02, 1.01, 0.97], [1.03, 1.02, 0.94], [0.64, 0.7, 0.86], [1.01, 1, 0.98]), NOON]
};
const toneAt = (list, alt) => { let i = 0; while (i < list.length - 2 && alt > list[i + 1].alt) i++; const a = list[i], b = list[i + 1], f = clamp((alt - a.alt) / (b.alt - a.alt)); return a.v.map((v, k) => mix(v, b.v[k], f)); };

// Chad's forms: which way the drawing looks (1 right), and where the wings begin (columns)
const SHAPE = { chick: [-1, 7, 27], noodle: [1, 4, 14], cool: [-1, 11, 34], puff: [-1, 10, 39], tall: [-1, 5, 25], runner: [1], flyer: [-1, 24, 45], big: [1, 14, 99], party: [1, 13, 99], santa: [-1, 9, 26], wealth: [1, 14, 99], king: [-1, 7, 46], egg: [-1] };
const RAMP = { skin: 'E09468 FCC898 FCE4C8', red: 'A81C34 EC4038 FC8C70', blue: '2C4498 4878E0 80ACFC', shirt: 'A89060 DCCCA4 F8F0D8', navy: '242A40 444C64 6C7690', leg: 'D06C14 F88C20 FCB850' };
for (const k in RAMP) { const r = RAMP[k].split(' ').map(hex); RAMP[k] = [...r, r[0].map((v, i) => v * 0.36 + [6, 0, 14][i])]; }

class Pic {
  constructor(w, h, ax = 0, ay = 0) { Object.assign(this, { w, h, ax, ay }); this.c = new Uint8ClampedArray(w * h * 3); this.a = new Uint8Array(w * h); this.v = []; }
  clear() { this.a.fill(0); this.rims = null; }
  set(x, y, c) { x = round(x); y = round(y); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; this.a[i] = 1; this.c[i * 3] = c[0]; this.c[i * 3 + 1] = c[1]; this.c[i * 3 + 2] = c[2]; }
  /** Colours only what is there already. */
  tint(x, y, c) { x = round(x); y = round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h && this.a[y * this.w + x]) this.set(x, y, c); }
  /** Turned, squeezed or bent copy of another picture; its anchor lands on x, y. wt: rows above it stay still while the wings flap. */
  stamp(p, x, y, { ang = 0, flip = false, sx = 1, sy = 1, shear = 0, wing = 0, wl = 0, wr = 99, wt = 0, bend = null, cut = 1e9, tone = null } = {}) {
    const n = cos(ang), m = sin(ang), f = flip ? -1 : 1, R = ang || wing ? hypot(p.w, p.h) * max(sx, sy) + 2 : 0, W = p.w * sx + abs(shear) * p.h + 4;
    const x0 = max(0, floor(x - (R || W))), x1 = min(this.w - 1, floor(x + (R || W))), y0 = max(0, floor(y - (R || p.ay * sy + 8))), y1 = min(this.h - 1, cut, floor(y + (R || (p.h - p.ay) * sy + 8)));
    for (let Y = y0; Y <= y1; Y++) {
      const dy = Y - y, off = bend ? round(bend(-dy)) : 0;
      for (let X = x0; X <= x1; X++) {
        const dx = X - x - off + shear * dy, u = floor((((dx * n + dy * m) / sx) * f) + p.ax + 0.5); if (u < 0 || u >= p.w) continue;
        let v = (-dx * m + dy * n) / sy + p.ay; if (wing && v >= wt) v += wing * max(0, wl - u, u - wr); v = floor(v + 0.5); if (v < 0 || v >= p.h) continue;
        const i = v * p.w + u; if (!p.a[i]) continue; const k = Y * this.w + X; this.a[k] = 1; for (let q = 0; q < 3; q++) this.c[k * 3 + q] = tone ? p.c[i * 3 + q] * tone[q] : p.c[i * 3 + q];
      }
    }
  }
  /** Arms and legs: a line with a thickness, three tones and an outline. */
  limb(pts, r, ramp, { plaid = false, ink = true } = {}) {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), e = r + 1.2, x0 = max(0, floor(min(...xs) - e)), x1 = min(this.w - 1, floor(max(...xs) + e + 1)), y0 = max(0, floor(min(...ys) - e)), y1 = min(this.h - 1, floor(max(...ys) + e + 1)), rim = ink ? r + 1 : r;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      let best = 1e9, bx = 0, by = 0, along = 0, len = 0;
      for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], dx = pts[i + 1][0] - ax, dy = pts[i + 1][1] - ay, L = dx * dx + dy * dy || 1, t = clamp(((x - ax) * dx + (y - ay) * dy) / L), qx = x - ax - dx * t, qy = y - ay - dy * t, d = hypot(qx, qy); if (d < best) { best = d; bx = qx; by = qy; along = len + t * sqrt(L); } len += sqrt(L); }
      if (best > rim) continue; if (best > r) { this.set(x, y, ramp[3]); continue; }
      const l = (-bx * 0.72 - by * 0.55) / r, c = ramp[l > 0.42 ? 2 : l < -0.38 ? 0 : 1]; this.set(x, y, plaid && (floor(along) % 5 === 2 || abs(bx * 0.7 + by * 0.7) < 0.5) ? [c[0] * 0.74, c[1] * 0.62, c[2] * 0.7] : c);
    }
  }
  /** How near each pixel is to the edge that the evening sun reaches (upper left): 1 the edge, 2, 3 inside. */
  rim(flip) {
    this.rims ??= [null, null]; if (this.rims[+flip]) return this.rims[+flip];
    const { w, h, a } = this, r = new Uint8Array(w * h), d = flip ? 1 : -1, open = (x, y) => x < 0 || y < 0 || x >= w || y >= h || !a[y * w + x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!a[i]) continue; if (open(x + d, y) || open(x, y - 1)) r[i] = 1; else if (open(x + 2 * d, y) || open(x, y - 2) || open(x + d, y - 1)) r[i] = 2; else if (open(x + 3 * d, y)) r[i] = 3; }
    return (this.rims[+flip] = r);
  }
  /** When each pixel turns white in the snow: whatever points up first. 255 never. */
  get snow() {
    if (this.sn) return this.sn; const { w, h, a, c } = this, s = this.sn = new Uint8Array(w * h).fill(255);
    for (let x = 0; x < w; x++) { let run = 0; for (let y = 0; y < h; y++) { const i = y * w + x; run = a[i] ? run + 1 : 0; if (!run) continue; const l = c[i * 3] * 0.3 + c[i * 3 + 1] * 0.55 + c[i * 3 + 2] * 0.15, n = noise(x >> 1, y >> 1) * 40; if (run < 6) s[i] = 10 + run * 22 + n; else if (l > 158 && run < 40) s[i] = 130 + n + run; } }
    return s;
  }
}

export async function painter(src, map) {
  const image = new Image(); image.src = src; await image.decode();
  const cv = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height }), cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(image, 0, 0);
  const all = cx.getImageData(0, 0, cv.width, cv.height).data, P = {};
  for (const n in map) { const m = map[n], p = P[n] = new Pic(m.w, m.h, m.ax, m.ay); Object.assign(p, { still: true, eyes: m.eyes, hips: m.hips, leg: m.leg || 0, ox: m.ox, oy: m.oy }); for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const i = y * m.w + x, k = ((m.y + y) * cv.width + m.x + x) * 4; if (all[k + 3] > 127) { p.a[i] = 1; p.c[i * 3] = all[k]; p.c[i * 3 + 1] = all[k + 1]; p.c[i * 3 + 2] = all[k + 2]; } } }
  const DARK = hex('241828');
  /** The same bird with its eyes shut (how: 1) or laughing (2). */
  function look(name, how) {
    const p = P[name]; if (!how || !p.eyes || !p.eyes.length) return p; if (p.v[how]) return p.v[how];
    const q = p.v[how] = Object.assign(new Pic(p.w, p.h, p.ax, p.ay), { hips: p.hips, leg: p.leg, ox: p.ox, oy: p.oy }); q.c.set(p.c); q.a.set(p.a); const big = name.includes('puff') ? 5 : name.includes('runner') ? 3 : 0;
    for (const [x, y] of p.eyes) { const at = ((y + (big ? 0 : 2)) * p.w + x - (big ? big + 2 : 2)) * 3, skin = [...p.c.slice(at, at + 3)], r = big || 1.6; for (let b = -floor(r) - 1; b <= r + 1; b++) for (let a = -floor(r) - 1; a <= r + 1; a++) if (hypot(a - (big ? 0 : 0.5), b) <= r + 0.7) q.tint(x + a, y + b, skin); const w = big ? big - 1 : 1; for (let a = -w; a <= w + (big ? 0 : 1); a++) { const m = big ? 0 : 0.5, k = (abs(a - m) / (w + m)) ** 2 * (big ? 2 : 1); q.tint(x + a, y + (how === 2 ? k - (big ? 1 : 0) : big ? 1 - k : 0), DARK); } }
    return q;
  }

  // ----- Picture and view -----
  let W = 0, H = 0, CX = 0, G = 0, img = null, out = null, cls = null, warm = null, ctx = null, px = null, lay = null;
  const scaleAt = (z) => mix(K, (K * 17.1) / (17.1 - z), step(-4.2, -7, z));
  const V = { x: 0, y: 0 };
  function at(p) { const f = step(-4.2, -7, p.z), s = (K * 17.1) / (17.1 - min(p.z, 5)); V.x = CX + p.x * mix(K, s, f); V.y = mix(G + p.z * KZ - p.y * K, G - EYE - (p.y - 3.2) * s, f); return V; }
  function size(canvas, w, h) { W = w; H = h; CX = w >> 1; G = h - 40; canvas.width = w; canvas.height = h; ctx = canvas.getContext('2d'); img = ctx.createImageData(w, h); out = img.data; px = new Uint32Array(out.buffer); lay = { key: '', px: new Uint32Array(w * h), cls: new Uint8Array(w * h) }; cls = new Uint8Array(w * h); warm = new Uint8Array(w * h); for (let i = 3; i < out.length; i += 4) out[i] = 255; }
  function dot(x, y, c, k = GLOW, a = 1) { x = round(x); y = round(y); if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x, o = i * 4; if (a < 1) { out[o] += (c[0] - out[o]) * a; out[o + 1] += (c[1] - out[o + 1]) * a; out[o + 2] += (c[2] - out[o + 2]) * a; } else { out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; } if (k >= 0) cls[i] = k; }
  let snowOn = 0, gold = 0;
  const whole = (p) => { const u = new Uint32Array(p.w * p.h); for (let i = 0; i < u.length; i++) u[i] = (255 << 24) | (p.c[i * 3 + 2] << 16) | (p.c[i * 3 + 1] << 8) | p.c[i * 3]; return u; };
  /** Puts a picture on the farm. shear: leans over (trees), a: how solid. */
  function blit(p, x, y, { flip = false, k = FIGURE, shear = 0, sx = 1, sy = 1, snow = 0, a = 1, cut = 1e9, x0 = -1e9, x1 = 1e9, edge = true } = {}) {
    x = round(x); y = round(y); const sn = snow > 0.02 ? p.snow : null, lim = snow * 235, rim = gold > 0.02 && edge && k !== GLOW && k !== CLOUD ? p.rim(flip) : null, plain = sx === 1 && sy === 1, w2 = p.w * sx, h2 = p.h * sy, left = flip ? (p.w - 1 - p.ax) * sx : p.ax * sx;
    if (plain && !sn && a === 1 && p.still) {
      const u32 = p.u32 ??= whole(p), X0 = x - left, i0 = max(0, -X0, x0 - X0), i1 = min(p.w, W - X0, x1 + 1 - X0);
      for (let Y = max(0, y - p.ay), end = min(H, cut, y - p.ay + p.h); Y < end; Y++) { const v = Y - y + p.ay, dx = shear ? round(shear * (p.ay - v)) : 0, row = Y * W + X0 + dx; for (let i = max(i0, i0 - dx, -X0 - dx), n = min(i1, W - X0 - dx); i < n; i++) { const q = v * p.w + (flip ? p.w - 1 - i : i); if (p.a[q]) { px[row + i] = u32[q]; cls[row + i] = k | (rim ? rim[q] << 4 : 0); } } }
      return;
    }
    const Y0 = max(0, floor(y - p.ay * sy)), Y1 = min(H, cut, floor(y - p.ay * sy) + round(h2));
    for (let Y = Y0; Y < Y1; Y++) {
      const v = plain ? Y - y + p.ay : floor((Y + 0.5 - (y - p.ay * sy)) / sy); if (v < 0 || v >= p.h) continue; const dx = shear ? round(shear * (p.ay - v) * sy) : 0, X0 = floor(x - left + dx);
      for (let i = 0, n = round(w2); i < n; i++) {
        const X = X0 + i; if (X < 0 || X >= W || X < x0 || X > x1) continue; let u = plain ? i : floor((i + 0.5) / sx); if (flip) u = p.w - 1 - u; const q = v * p.w + u; if (!p.a[q]) continue;
        const o = (Y * W + X) * 4; if (a < 1) { for (let c = 0; c < 3; c++) out[o + c] += (p.c[q * 3 + c] - out[o + c]) * a; if (a > 0.5) cls[Y * W + X] = k; continue; }
        if (sn && sn[q] < lim) { const e = sn[q] > lim - 26; out[o] = e ? 196 : 244; out[o + 1] = e ? 212 : 248; out[o + 2] = e ? 240 : 255; } else { out[o] = p.c[q * 3]; out[o + 1] = p.c[q * 3 + 1]; out[o + 2] = p.c[q * 3 + 2]; }
        cls[Y * W + X] = k | (rim ? rim[q] << 4 : 0);
      }
    }
  }
  /** The shadow of a picture on the ground: leaned over along the light. */
  function shadow(p, x, y, sh, flip = false, sy = 1) {
    const f = flip ? -1 : 1; for (let v = 0; v < p.h; v++) { const up = (p.ay - v) * sy; if (up < -1) continue; const gy = round(y + up * sh.y), off = x + up * sh.x; for (let r = 0; r < 2; r++) { const Y = gy + r - 1; if (Y < 0 || Y >= H) continue; for (let u = 0; u < p.w; u++) if (p.a[v * p.w + u]) { const X = round(off + (u - p.ax) * f), i = Y * W + X; if (X >= 0 && X < W && cls[i] === GROUND) cls[i] |= SHADED; } } }
  }
  function pool(x, y, rx, ry, f) { for (let Y = max(0, floor(y - ry)); Y <= min(H - 1, y + ry); Y++) { const w = sqrt(max(0, 1 - ((Y - y) / ry) ** 2)) * rx; for (let X = max(0, round(x - w)); X <= min(W - 1, round(x + w)); X++) f(Y * W + X, X, Y); } }
  function light(x, y, r, k, flat = 1.35) { pool(x, y, r, r / flat, (i, X, Y) => { const q = 1 - hypot(X - x, (Y - y) * flat) / r; if (q > 0) warm[i] = min(255, warm[i] + round((floor(q * 9) / 9) ** 1.3 * k * 255)); }); }

  // ----- the farmer: put together from his parts for every pose, the skeleton of scene3d.js moves them -----
  const doll = new Pic(170, 150, 85, 130), bird = new Pic(150, 150, 75, 118), HIP = 24.5, UP = 14.5, HEAD = 30;
  const FACE = { white: hex('F8F8FF'), shade: hex('C8D0EC'), ring: hex('201420'), lid: hex('E8AC80'), nose: hex('B06848'), lip: hex('6C2820'), in: hex('701820'), tongue: hex('E8605C') }, BROW = hex('382018');
  function drawFarmer(man, pet, time) {
    const D = doll, ox = D.ax, oy = D.ay, c = man.cur, s = sin(man.h), n = cos(man.h), st = man.stage; D.clear();
    const hip = HIP + (man.torso.position.y - 0.7) * 34, lean = c.lean, yawT = man.h + c.twist, sT = sin(yawT), nT = cos(yawT), topX = sin(lean) * UP * sT * 1.05 - sin(c.roll) * UP * nT, topY = sin(lean) * nT * 5 + abs(sin(lean)) * 2;
    const down = man.down > 0.5;
    // Long hair hangs behind the body when she faces us, and on her back when she turns round
    const yaw0 = man.h + c.twist + man.head.rotation.y, hairX = ox + topX * 1.25 + sin(lean) * sT * 3, hairY = oy - hip - HEAD + topY * 1.2, seen = abs(Math.atan2(sin(yaw0), cos(yaw0))), hairAt = seen < 0.95 ? 'f' : seen < 2.1 ? 's' : 'b';
    const mane = (at) => { if (man.aunt && hairAt === at) D.stamp(P[`mane${st}${at}`], hairX - (at === 'f' ? sin(yaw0) * 4 : 0), hairY, { flip: sin(yaw0) < 0, shear: clamp(lean * sT * 0.4 + sin(time * 1.7) * 0.03, -0.35, 0.35) }); };
    mane('f');
    // legs
    const legs = man.legs.map((l, i) => { const side = i ? 1 : -1, f = l.end.position, k = l.lo.position, map = (p, w = 38) => [ox + (p.x * nn(n) + p.z * s) * w, oy - 5 - (p.y - 0.12) * (HIP - 4) / 0.58 + (-p.x * s + p.z * n) * 7]; return { side, foot: map(f), knee: map(k), hip: [ox + side * 6 * n, oy - hip - 1], d: -side * s + f.z * n * 2 }; }).sort((a, b) => a.d - b.d), side2 = abs(s) > 0.5;
    for (const l of legs) { l.knee[1] = clamp(l.knee[1], l.hip[1] + 2, l.foot[1]); D.limb([l.hip, l.knee, [l.foot[0], l.foot[1] - 1]], 4.4, st === 1 ? RAMP.blue : RAMP.navy); D.stamp(side2 ? P.boots : P.bootf, l.foot[0], l.foot[1], { flip: side2 && s < 0 }); }
    // arms: shoulder, elbow and hand in the picture
    const arms = man.arms.map((a, i) => { const side = i ? 1 : -1, sx = ox + topX + side * (man.aunt ? 10.2 : 11.5) * (0.35 + 0.65 * abs(nT)) * Math.sign(nT || 1), sy = oy - hip - UP + 1 + topY, m = (p) => { const x = p.x - side * man.shoulder.x, y = p.y - 0.5, dep = -x * sT + p.z * nT; return [sx + (x * nT + p.z * sT) * 36, sy - y * (y > 0 ? 32 : 37) + dep * 6]; }, e = a.lo.position, h = a.end.position; return { i, s: [sx, sy], e: m(e), h: m(h), d: -side * 0.5 * sT + h.z * nT, face: h.y > 0.55 && h.z > 0.2 }; });
    const arm = (a) => { const cloth = st === 1 ? RAMP.red : RAMP.shirt, mid = [mix(a.e[0], a.h[0], 0.72), mix(a.e[1], a.h[1], 0.72)]; if (st === 1) D.limb([a.s, a.e, mid], 3.7, cloth, { plaid: true }); else { D.limb([a.s, a.e, a.h], 2.6, RAMP.skin); D.limb([a.s, [mix(a.s[0], a.e[0], 0.75), mix(a.s[1], a.e[1], 0.75)]], 3.9, cloth); } D.limb([a.h, [a.h[0] + 0.1, a.h[1]]], 2.9, RAMP.skin); };
    const dir = s < -0.12 ? -1 : 1, it = man.items, things = (a, front) => {
      const on = (k) => it[k].visible, [x, y] = a.h; if (a.i === 0) { if (on('bowl')) D.stamp(P.bowl, x + 3 * dir, y - 1); if (on('book')) D.stamp(P.book, x + 6 * dir, y - 2, { ang: 0.06 * dir }); if (on('pan')) D.stamp(P.pan, x, y, { ang: x < ox + topX ? -0.95 : 0.95 }); }
      else { if (on('can')) D.stamp(P.wcan, x, y, { flip: dir < 0, ang: (man.act === 'pour' ? 0.6 : 0) * dir }); for (const k of ['worm', 'cup', 'key']) if (on(k)) D.stamp(P[k], x, y); if (on('spoon')) D.stamp(P.spoon, x, y, { ang: -0.3 * dir }); if (on('knife')) D.stamp(P.knife, x, y, { ang: 0.3 + a2(a) * 0.5 }); }
    }, a2 = (a) => clamp((a.h[0] - a.s[0]) / 30, -1, 1);
    const back = nT < -0.3, bent = (t) => topX * clamp(t / UP), view = (() => { const q = abs(Math.atan2(sT, nT)); return q < 0.42 ? 'f' : q < 1.05 ? 'q' : q < 2.1 ? 's' : 'b'; })();
    const behind = arms.filter((a) => a.d < 0), before = arms.filter((a) => a.d >= 0); for (const a of behind) { if (!back) things(a); arm(a); if (back) things(a); }
    const body = () => D.stamp(P[`${man.aunt ? 'u' : 't'}${st}${view}`], ox, oy - hip, { flip: sT < 0, bend: bent, shear: 0 }); body(); mane('s');
    if (it.guitar.visible) D.stamp(P.guitar, ox + topX * 0.4 + 1, oy - hip - 6, { ang: -0.36, flip: false });
    if (it.stick.visible) { const h = arms[1].h, a = (0.12 + 0.05 * sin(time * 2)) * -dir; D.stamp(P.stick, h[0], h[1], { flip: dir < 0, ang: a }); if (man.marsh.visible) { const c2 = man.marsh.material.color, t = [c2.r, c2.g, c2.b].map((v) => v ** 0.45); D.stamp(P.marsh, h[0] + cos(a) * 38 * dir, h[1] + sin(a) * 38 * dir, { tone: t }); } }
    // head
    const yaw = man.h + c.twist + man.head.rotation.y, sH = sin(yaw), nH = cos(yaw), tilt = clamp(-man.head.rotation.z * nH * 0.55 + c.roll * 0.3, -0.3, 0.3), hx0 = ox + topX * 1.25 + sin(lean) * sT * 3, hy0 = oy - hip - HEAD + topY * 1.2, look2 = clamp(man.head.rotation.x + lean * 0.4, -0.5, 0.5), skin = st === 3 ? [1, 0.9, 0.86] : null, o = { shear: tilt, tone: skin };
    const ears = [-1, 1].map((e) => ({ x: hx0 + e * 13.4 * nH - (nH > -0.3 ? sH * 5.5 : 0), d: -e * sH, e })); const lob = (e) => D.stamp(P.ear, e.x, hy0, { ...o, flip: e.x < hx0 });
    ears.filter((e) => e.d <= 0.45).forEach(lob); D.stamp(nH < -0.3 ? P.headb : P.head, hx0, hy0, o); mane('b');
    if (nH >= -0.3) {
      const fx = sH * 7.6, fy = clamp(look2 * 5, -2, 3), at2 = (x, y) => [hx0 + x - y * tilt, hy0 + y + fy], put = (x, y, q) => { const [X, Y] = at2(x, y); D.tint(X, Y, skin ? q.map((v, i) => v * skin[i]) : q); }, f = man.f, lid = man.lid ?? f[2], big = f[5] > 0.75;
      for (const e of [-1, 1]) {
        if (nH < 0.3 && e * sH > 0) continue; // from the side one eye is enough
        const ex = round(fx + e * 6.4 * mix(0.45, 1, max(0, nH))), closed = lid > 0.72, cover = lid > 0.12 ? round(lid * 8) - 4 : -9;
        for (let b = -6; b <= 6; b++) for (let a = -6; a <= 6; a++) { const d = hypot(a, b); if (d > 5.45) continue; put(ex + a, b, d > 4.35 ? FACE.ring : closed || b <= cover ? FACE.lid : a + b > 4 ? FACE.shade : st === 3 && d > 3.4 && (a * 3 + b * 5) % 4 === 0 ? [240, 150, 140] : FACE.white); }
        if (closed) for (let a = -3; a <= 3; a++) put(ex + a, f[3] > 0.6 ? round((a * a) / 5) : 1, FACE.ring);
        else { const dz = man.face === 'dizzy' ? [cos(time * 9 + e) * 2, sin(time * 9 + e) * 2] : [clamp(c.gx * 1.7 - e * 0.7, -2, 2), clamp(c.gz * 2.6, -1.5, 1.5)], px = round(ex + dz[0]), py = round(dz[1]); for (let b = big ? -1 : 0; b <= (big ? 2 : 1); b++) for (let a = big ? -1 : 0; a <= 1; a++) if (py + b > cover) put(px + a, py + b, DARK); if (big && py - 1 > cover) put(px - 1, py - 1, FACE.white); }
        const lift = -6.3 - f[0] * 22, sl = f[1]; if (abs(sl) > 0.3 || f[0] > 0.04) for (let a = -4; a <= 4; a++) { const y = lift - sl * a * -e * 0.85; put(ex + a, y, BROW); if (st === 3) put(ex + a, y - 1, BROW); }
      }
      for (let a = -1; a <= 1; a++) put(round(fx) + a, -1, FACE.ring);
      const m = fx >= 0 ? 1 : -1; for (const [a, b] of [[1, 2], [1, 3], [2, 4], [3, 5], [2, 6], [1, 6]]) put(round(fx * 1.15) + a * m, b, FACE.nose);
      const open = clamp(man.open ?? f[4], 0, 1.1), cxm = round(fx * 1.05), mw = 4; // the mouth sits a little to one side, like in the drawing
      for (let a = -mw; a <= mw; a++) { const q = 1 - (a / mw) ** 2, bend = -f[3] * 1.9 * (1 - q) + f[3] * 0.7, top = round(9.5 + bend), deep = open > 0.14 ? round(open * 5.5 * sqrt(max(0, q))) : 0; put(cxm + a, top, FACE.lip); for (let b = 1; b <= deep; b++) put(cxm + a, top + b, b === 1 && open > 0.3 ? FACE.white : b > deep * 0.6 ? FACE.tongue : FACE.in); if (deep) put(cxm + a, top + deep + 1, FACE.lip); }
      if (f[3] > 0.6 || st === 3) for (const e of [-1, 1]) for (let a = 0; a < 3; a++) put(round(fx) + e * 9 + a - 1, 7, st === 3 ? [226, 92, 70] : [246, 160, 134]);
    }
    ears.filter((e) => e.d > 0.45).forEach(lob);
    if (man.aunt && hairAt !== 'b') for (const e of [-1, 1]) { if (hairAt === 's' && e * sH < 0) continue; D.stamp(P.strand, hx0 + (hairAt === 's' ? -sH * 5 : e * 13 * nH - sH * 3), hy0, { flip: hairAt === 's' ? sH < 0 : e > 0, shear: tilt }); }
    D.stamp(P[['hat', 'mess', 'spike'][st - 1]], hx0, hy0 + clamp(look2 * 2, -1, 1), { shear: tilt, flip: sH < 0 });
    before.sort((a, b) => a.d - b.d); for (const a of before) { const first = ['bowl', 'book', 'cup'].some((k) => it[k].visible && (k === 'cup') === (a.i === 1)); if (first && !back) { arm(a); things(a); } else { things(a); arm(a); } }
    if (pet) { const e = drawBird(pet, time, true); D.stamp(e, ox + topX + 4 * dir, oy - hip + 3, { ang: 0.05 * sin(time * 1.3) }); for (const a of arms) D.limb([[mix(a.e[0], a.h[0], 0.75), mix(a.e[1], a.h[1], 0.75)], a.h], 2.9, RAMP.skin); } // he lies in his arms, the hands are on top
    if (it.tube.visible) { const a = man.items.tube.rotation.x; D.stamp(P.tube, ox + topX + 5 * dir - man.kick * 3 * dir, oy - hip - UP - 3, { flip: dir < 0, ang: a * dir }); arm(arms[0]); }
    if (down) return D; return D;
  }
  const nn = (v) => v;

  // ----- Chad, hens and chicks -----
  const kindOf = (b) => b.flat;
  function drawBird(b, time, held = false) {
    const D = bird; D.clear(); const f = kindOf(b), chad = b.chad, x = D.ax, y = D.ay, right = (b.right = sin(b.h) > 0.2 ? true : sin(b.h) < -0.2 ? false : b.right ?? true), name = chad ? `c_${held ? 'h_' : ''}${f.name}` : f.name;
    const how = b.asleep || b.doze ? 1 : b.joy > 0.6 ? 2 : b.blink < 0.13 ? 1 : 0, r = b.tilt.rotation, sl = b.sl, S = b.body.scale;
    const shape = SHAPE[f.name] || [-1], flip = (shape[0] > 0) !== right, dir = right ? 1 : -1;
    if (b.tub === 'in') { D.stamp(look(worn(b, 'c_tub'), b.doze ? 1 : how), x, y + 1, { ang: snap(b.roll.x * 0.6), sx: S.x, sy: S.y }); return D; }
    if (f.name === 'egg') {
      const sit = b.p.sit[0], up = (sit.position.y - (sit.userData.y ?? sit.position.y)) * b.scale * K * 1.7, ang = snap(r.z * 1.1 + r.x * 0.5 * dir), sx = S.x, sy = S.y;
      const plain = P[held ? 'c_h_egg' : 'c_egg'], head = look(worn(b, held ? 'c_h_egg' : 'c_egg'), how), rim = plain.h * 0.42, lean = clamp(snap(b.peck * 0.45 * dir + sit.rotation.z), -0.42, 0.42); head.ay = round((head.oy || 0) + plain.h - rim); // he turns around the rim of the shell
      D.stamp(head, x + sin(ang) * rim + b.peck * 3 * dir, y - rim * sy * cos(ang) - clamp(up, -9, 4) + b.peck * 3, { flip, ang: ang + lean, sx, sy }); D.stamp(P[held ? 'c_h_egg_shell' : 'c_egg_shell'], x, y, { ang, sx, sy, flip }); return D;
    }
    if (!chad) { // hens and chicks have a picture for pecking and one for sleeping
      const p = P[name + (sl > 0.5 ? 's' : b.peck > 0.5 ? 'p' : '')], leg = name === 'chk' ? 3 : 6, h = (1 - clamp(sl * 1.6)) * leg, lift = (b.tilt.position.y - b.hip) * b.scale * K;
      if (h > 1.5) legs(b, x, y, [-2 * (leg / 5), 2.4 * (leg / 5)], h + (held ? -2 : 0), dir, 0.9, held);
      D.stamp(p, x, y - h - lift + (sl > 0.5 ? 1 : 0), { flip, ang: snap(r.z * 0.9 + (b.peck <= 0.5 ? r.x * 0.35 * dir : 0) - b.gaze * 0.28 * dir), sx: S.x, sy: S.y }); return D;
    }
    const p = look(worn(b, name), how), base = P[name], back = P[`${worn(b, name)}_b`], full = p.leg || 8, h = held ? 0 : full * (1 - clamp(sl * 1.5)), lift = held ? 0 : max(0, (b.tilt.position.y - b.hip) * b.scale * K) , ang = held ? 0 : snap(r.x * (f.name === 'runner' ? 0.55 : 0.72) * dir + r.z);
    if (back) D.stamp(back, x, y - h - lift, { flip, ang, sx: S.x, sy: S.y }); // the cape hangs behind his legs
    if (h > 2) legs(b, x, y, p.hips.map((q) => (q - p.ax) * (flip ? -1 : 1)), h, dir, f.name === 'runner' || f.name === 'puff' ? 1.4 : 1.2, false);
    const wing = p.w > 20 && shape.length > 1 && b.p.wing.length ? clamp(b.p.wing[1].rotation.z, -0.3, 1.6) * (f.name === 'flyer' ? 0.6 : 0.75) : 0, k = base.w / P[`c_${f.name}`].w, ox = p.ox || 0;
    D.stamp(p, x, y - h - lift, { flip, ang, sx: S.x, sy: S.y, wing, wl: (shape[1] || 0) * k + ox, wr: (shape[2] || 99) * k + ox, wt: p.oy ? p.oy + base.h * 0.4 : 0 }); return D;
  }
  const snap = (a) => round(a / 0.07) * 0.07; // turns in small steps, so the pixels do not crawl
  /** The name of his picture with today's outfit on. */
  const worn = (b, name) => (b.flat.fit && P[`${name}+${b.flat.fit}`] ? `${name}+${b.flat.fit}` : name);
  function legs(b, x, y, at2, h, dir, r, held) {
    const w = b.phase * PI * 2, run = b.s.run, air = b.y > 0.03 && !b.sail ? 1 : 0; at2.slice(0, 2).forEach((q, i) => {
      const a = w + (i ? PI : 0), dx = held ? 1 : sin(a) * h * 0.62 * run * dir + (air ? (i ? 2 : -2) : 0) - (b.glide || 0) * 5 * dir, dy = max(0, cos(a)) * 3.4 * run - (air ? -2 : 0), fx = x + q * 0.9 + dx, fy = y - 2 - dy, k = r > 1 ? 3 : 2;
      D3(bird, [[x + q * 0.8, y - h - 3], [x + q * 0.85 + dx * 0.55 + (run > 0.3 ? 1.5 * dir : 0), y - h * 0.5 - dy * 0.5], [fx, fy]], r, [[fx - k + (dir > 0 ? 1 : 0), fy + 1.6], [fx + k * 0.3 * dir, fy + 1.8], [fx + k - (dir < 0 ? 1 : 0), fy + 1.6]]); const boot = P[`boot_${b.flat.fit}`]; if (boot) bird.stamp(boot, fx, fy + 2, { flip: dir < 0, sx: k > 2 ? 1 : 0.8, sy: h < 7 ? 0.7 : 1 }); });
  }
  const TOE = RAMP.leg; const D3 = (D, line, r, toes) => { for (const [a, b] of toes) D.limb([line[2], [a, b]], 0.5, TOE); D.limb(line, r - 0.45, TOE); for (const [a, b] of toes) { D.limb([line[2], [a, b]], 0.4, TOE, { ink: false }); } };

  // ----- One frame -----
  const stars = Array.from({ length: 150 }, (_, i) => ({ x: noise(i, 1), y: noise(i, 2) ** 1.3, k: noise(i, 3), t: noise(i, 4) * 6.3 })), tufts = [], srgb = (c) => [c.r, c.g, c.b].map((v) => 255 * clamp(v <= 0.0031308 ? v * 12.92 : 1.055 * max(0, v) ** (1 / 2.4) - 0.055));
  for (let i = 0; i < 130; i++) { const x = (noise(i, 7) - 0.5) * 24, near = i % 3; tufts.push({ x, tall: i % 4 === 1, z: near ? 2.15 + noise(i, 8) * 1 : -2.2 + noise(i, 8) * 0.9, flower: i % 5 === 0 ? floor(noise(i, 9) * 4) : -1 }); }
  const PIPS = { heart: ['heart', 'heart1'], star: ['star', 'star1'], note: ['note', 'note1'], zed: ['zed', 'zed1'] }, FIXED = [];
  for (const x of [-10.6, -6.2, -1.75, 2.65, 7.1, 11.5]) if (abs(x + 6.2) > 1) FIXED.push(['fence', x - 0.1, -2.55, 0]);
  FIXED.push(['fence', -14.9, -2.55, 0]);
  let sunXY = null; const ICON = { '🌽': 'd_corn', '⭐': 'd_star', '🛸': 'd_ufo', '🌈': 'd_bow', '🍎': 'd_apple', '🐛': 'd_worm', '🌻': 'd_sun' };
  let flagPic = null, flagOf = null;

  /** Draws the ground once, into the layer that every frame starts from. */
  function ground0(w, sh) {
    const keepC = cls, keepO = out; cls = lay.cls; out = new Uint8ClampedArray(lay.px.buffer); cls.fill(0);
    const land = P.land, sn = snowOn > 0.02, lx = land.ax - CX;
    for (let Y = max(0, G - land.ay); Y < H; Y++) { const v = Y - G + land.ay; for (let X = 0; X < W; X++) { let q = X + lx; if (q < 0) q = -q; if (q >= land.w) q = 2 * land.w - 2 - q; const i = v * land.w + clamp(q, 0, land.w - 1); if (!land.a[i]) continue; const o = (Y * W + X) * 4, dirt = land.c[i * 3] > land.c[i * 3 + 1]; let s = false; if (sn) s = drift[i] < (snowOn * (dirt ? 1.0 : 1.35) - (dirt ? 0.12 : 0.08)) * 255; if (s) { const e = drift[i] % 64 > 47; out[o + 3] = 255; out[o] = e ? 214 : 240; out[o + 1] = e ? 226 : 246; out[o + 2] = e ? 246 : 255; } else { out[o + 3] = 255; out[o] = land.c[i * 3]; out[o + 1] = land.c[i * 3 + 1]; out[o + 2] = land.c[i * 3 + 2]; } cls[Y * W + X] = land.c[i * 3 + 2] > land.c[i * 3] + 14 && Y < G - 40 ? FAR : GROUND; } }
    const cast = (p, q, dy = 0) => { const v = at(q); shadow(p, round(v.x), round(v.y + dy), sh); };
    FIXED.forEach(([n, x, z]) => cast(P[n], { x, y: 0, z })); cast(P.log, { x: w.SEAT.x - 0.04, y: 0, z: w.SEAT.z }, 2);
    let trees = 0; for (const o of w.farm.pieces) { const p = o.home, far = p.z < -6, n = o.kind === 'tree' ? trees++ : 0; if (o.gone || o.held) continue; if (o.kind === 'tree' && !far) cast(P[`tree${n % 2}`], p); else if (o.kind === 'pumpkin') cast(P[o.size > 0.8 ? 'pump0' : 'pump1'], p); else if (o.kind === 'can' || o.kind === 'trough') cast(P[o.kind], p, 2); else if (o.kind === 'barn') cast(P.barn, p); }
    cls = keepC; out = keepO;
  }

  function frame(w) {
    const { man, chad, hens, farm, now, air, sky, time, u, bits } = w, alt = now.alt, rising = w.rising; snowOn = w.snowOn; const cloud = clamp((air.cloud - 0.35) / 0.65), fair = 1 - cloud * 0.8;
    warm.fill(0);
    // light of this moment
    const L = toneAt(TONE[rising ? 'am' : 'pm'], alt), wet = air.rain * 0.12, grey = [1 - cloud * 0.2 - wet, 1 - cloud * 0.16 - wet, 1 - cloud * 0.08 - wet], mood = [mix(1, 1.0, now.evil), mix(1, 0.8, now.evil), mix(1, 0.86, now.evil)], moon = 0.75 + 0.35 * sky.moonlight.value, night = step(-4, -14, alt), fl = 1 + w.flash * 0.7;
    if (w.hungry) { mood[1] *= 0.96; mood[2] *= 0.86; }
    for (let i = 0; i < 12; i++) { const c = i % 3; if (i >= 3 && i < 6) L[i] = mix(L[i], (L[i] + L[i + 3]) / 2, cloud * 0.55); if (i >= 6 && i < 9) L[i] = mix(L[i], L[i - 3], cloud * 0.8); L[i] *= grey[c] * mood[c] * mix(1, moon, night) * fl; }
    gold = rising ? 0 : fair * step(13, 5, alt) * step(-3.2, 0.5, alt); const goldC = [252, 178, 58];
    // sky
    const top = srgb(sky.top.value), mid = srgb(sky.mid.value), low = srgb(sky.low.value), hill = G - 78, sat = 1 + 0.16 * step(0, 20, alt) * (1 - cloud) * (1 - air.fog);
    for (let y = 0; y < H; y++) {
      const band = floor(clamp(y / hill) * 26) / 26, t = band, c = [0, 1, 2].map((i) => (t < 0.55 ? mix(top[i], mid[i], step(0, 1, t / 0.55)) : mix(mid[i], low[i], (t - 0.55) / 0.45))), l = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11, r = c.map((v) => clamp(l + (v - l) * sat + w.flash * 80, 0, 255)), o = y * W * 4;
      out[o] = r[0]; out[o + 1] = r[1]; out[o + 2] = r[2]; px.fill(px[y * W], y * W, y * W + W);
    } cls.fill(SKY);
    const nightK = sky.night.value, clear = sky.clear.value, mx = CX + 4, my = G - EYE - 30, pulse = sky.pulse.value;
    if (nightK * clear > 0.04) stars.forEach((s, i) => { if (i > 150 * (0.45 + 0.55 * nightK)) return; const x = s.x * W, y = s.y * hill * 0.96, a = nightK * clear * (0.45 + 0.55 * s.k) * (0.68 + 0.32 * sin(time * (1 + 2 * s.k) + s.t)); dot(x, y, [255, 255, 250], SKY, a); if (s.k > 0.9) for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dot(x + p, y + q, [150, 176, 240], SKY, a * 0.55); });
    sunXY = null; const dusk = sky.dusk.value;
    if (nightK * clear > 0.05) {
      const r = 10 * pulse, a = nightK * clear; pool(mx, my, 46, 46, (i, X, Y) => { const q = 1 - hypot(X - mx, Y - my) / 46; const k = floor(max(0, q) * 7) / 7; if (k) dot(X, Y, [110, 140, 230], SKY, k ** 1.6 * 0.42 * a); });
      const ph = sky.phase.value, e = cos(ph * 2 * PI); pool(mx, my, r, r, (i, X, Y) => { const v = (Y - my) / r, uu = ((X - mx) / r) * sky.south.value, ed = sqrt(max(0, 1 - v * v)) * e, on = ph < 0.5 ? uu > ed : uu < -ed, spot = [[-3, -3, 2.6], [3, 3, 2.3], [2, -5, 1.6], [-2, 4, 1.5]].some(([p, q, z]) => hypot(X - mx - p, Y - my - q) < z); dot(X, Y, on ? (spot ? [222, 214, 178] : [250, 244, 212]) : [70, 86, 140], SKY, on ? a : a * 0.35); }); sunXY = [mx, my, 14];
    } else if (!rising && alt > -6 && alt < 34) {
      const x = CX - 118, y = G - 112 - alt * 5.6, R = mix(13, 24, dusk), a = clear * step(-6, -3, alt); pool(x, y, R * 4.4, R * 4.4, (i, X, Y) => { const q = floor((1 - hypot(X - x, Y - y) / (R * 4.4)) * 10) / 10; if (q > 0) { const o = i * 4, k = q ** 1.6 * (0.2 + 0.32 * dusk) * a; out[o] += 235 * k; out[o + 1] += 140 * k; out[o + 2] += 50 * k; } });
      const sc = [[1, 'F87020', 'FFF0B0'], [0.88, 'FC8C28', 'FFF6C8'], [0.7, 'FCA838', 'FFFADC'], [0.48, 'FCC850', 'FFFFF0']].map(([z, p, q]) => [z, hex(p).map((v, i) => mix(hex(q)[i], v, clamp(dusk * 1.4)))]); pool(x, y, R, R, (i, X, Y) => { const d = hypot(X - x, Y - y) / R; let c = sc[0][1]; for (const [z, k] of sc) if (d <= z) c = k; dot(X, Y, c, SKY, a); }); sunXY = [x, y, R];
    }
    shine(w, false);
    farm.clouds.forEach((c) => { if (!c.visible) return; const s = c.scale.x * 0.95, v = at(c.position); blit(P[`cloud${s > 0.95 ? 0 : s > 0.72 ? 1 : 2}`], v.x, v.y + 8, { k: CLOUD, sy: 1 + (c.userData.sq ? clamp(c.userData.sq.x, -0.3, 0.3) : 0), sx: s < 0.4 ? 0.6 : 1 }); });
    // hills and meadow
    const d = now.dir, tall = max(d.y, 2.2), sh = { x: clamp(-d.x / tall, -0.5, 0.5), y: clamp(((-d.z / tall) * KZ) / K, -0.34, 0.5) }; if (!rising && alt < 20 && alt > -4.5) { const k = step(20, 6, alt); sh.x = mix(sh.x, 0.62, k); sh.y = mix(sh.y, 0.4, k); }
    if (abs(sh.y) < 0.14) sh.y = 0.14; sh.x = round(sh.x * 100) / 100; sh.y = round(sh.y * 100) / 100;
    // ground with the shadows of all that never moves: kept until snow or sun have changed
    const key = `${round(snowOn * 50)},${sh.x},${sh.y},${farm.pieces.map((o) => (o.gone || o.held ? 1 : '')).join()}`; if (lay.key !== key) { lay.key = key; ground0(w, sh); }
    for (let i = W * max(0, G - P.land.ay); i < px.length; i++) if (lay.cls[i]) { px[i] = lay.px[i]; cls[i] = lay.cls[i]; }
    const sheen = srgb(sky.mid.value); if (w.wet > 0.05) for (const m of w.puddles) { const v = at(m.position), r = m.scale.x * K; pool(v.x, v.y, r, r * 0.3, (i, X, Y) => { if ((cls[i] & 7) !== GROUND) return; const e = hypot((X - v.x) / r, (Y - v.y) / (r * 0.3)); dot(X, Y, e > 0.86 ? [150, 118, 84] : (X + Y * 3) % 17 < 3 && e < 0.6 ? [236, 246, 255] : sheen.map((s) => s * 0.9 + 10), -1, w.wet * 0.75); }); }

    // everything that stands on the farm, from back to front
    const items = [], add = (z, f) => items.push({ z, f });
    const stand = (p, x, y, z, o = {}, cast = false) => { if (cast) shadow(p, round(x), round(y), sh, o.flip, o.sy); add(z, () => blit(p, x, y, { snow: 0, ...o })); };
    const ground = (x, y, r) => pool(x, y, r, r * 0.3, (i) => { if (cls[i] === GROUND) cls[i] |= SHADED; });
    FIXED.forEach(([n, x, z]) => { const v = at({ x, y: 0, z }); stand(P[n], v.x, v.y, z, { snow: snowOn }); });
    { const v = at({ x: w.SEAT.x - 0.04, y: 0, z: w.SEAT.z }); stand(P.log, v.x, v.y + 2, w.SEAT.z - 0.12, { snow: snowOn * 0.8 }); }
    { const v = at({ x: 4.1, y: 0, z: -7 }), hub = at(farm.sails.position), hxx = hub.x, hyy = hub.y; stand(P.mill, hxx, hyy + 86, -7, { snow: snowOn, k: FAR }); let a = (-farm.sails.rotation.z) % (PI / 2); if (a < 0) a += PI / 2; add(-6.9, () => blit(P[`sail${min(8, floor(a / (PI / 18)))}`], hxx, hyy, { k: FAR })); void v; }
    { const v = at({ x: -2.1, y: 0, z: -2.5 }), x = v.x, y = v.y, lit = w.lamp; stand(P.lamp, x, y - 26, -2.5, { snow: snowOn }); if (lit > 0.1) add(-2.49, () => blit(P.lampon, x + 1, y - 26, { k: GLOW, a: clamp(lit) })); if (lit > 0.1) light(x, y - 32, 40, 0.4 * lit); }
    let trees = 0; for (const o of farm.pieces) {
      const p = o.g.position, v = at(p), x = v.x, y = v.y, lean = -(o.g.rotation.z - o.turn), m = o.held ? o.small : 1, sy = o.g.scale.y / o.size / m, far = o.home.z < -6, s2 = snowOn * o.snow, opt = { shear: abs(lean) > 0.004 ? lean * -0.9 : 0, sy: (abs(sy - 1) > 0.015 ? sy : 1) * m, sx: (abs(sy - 1) > 0.015 ? 2 - sy : 1) * m, snow: s2, k: far ? FAR : FIGURE };
      if (o.gone) { if (o.kind === 'tree') trees++; continue; }
      if (o.kind === 'tree') { const n = trees++; stand(P[far ? 'tree2' : `tree${n % 2}`], x, y, p.z, opt); }
      else if (o.kind === 'pine') stand(P[o.size < 0.82 ? 'pine0' : o.size < 1.05 ? 'pine1' : 'pine2'], x, y, p.z, opt);
      else if (o.kind === 'pumpkin') stand(P[o.size > 0.8 ? 'pump0' : 'pump1'], x, y, p.z, opt);
      else if (o.kind === 'can' || o.kind === 'trough') stand(P[o.kind], x, y + 2, p.z, opt);
      else if (o.kind === 'fire') stand(P.hearth, x, y + 4, p.z, { ...opt, snow: 0 });
      else if (o.kind === 'barn') {
        stand(P.barn, x, y, p.z, opt); const open = clamp(-farm.door.rotation.y / 1.9) * 21, pane = w.pane, X = x - 24, Y = y - 1;
        add(p.z + 0.01, () => { if (open > 2 && pane > 0.2) for (let a = 0; a < 48; a++) for (let b = 0; b < 52; b++) if (a > 23 - open && a < 24 + open) dot(X + a, Y - b, b < 8 ? [212, 132, 60] : [120, 62, 40], GLOW, 0.7 * pane); for (const e of [0, 1]) blit(P.door, X + e * 24 + (e ? open : -open), Y, { x0: X - 21, x1: X + 68 }); if (pane > 0.08) blit(P.pane, round(x) - 10, round(y) - 89 * opt.sy, { k: GLOW, a: clamp(pane * 1.2) }); });
        if (pane > 0.05) { light(x, y - 78, 74, 0.8 * pane); light(x, y - 6, 60, 0.45 * pane, 1.8); }; if (now.evil > 0.05) light(x + 8, y - 10, 90, 0.3 * now.evil);
      }
    }
    farm.apples.forEach((a) => { if (!(a.show > 0.15)) return; const v = at(a.pos), x = v.x, y = v.y; add(a.state === 'fall' ? a.pos.z + 0.3 : a.tr.g.position.z + 0.02, () => blit(P.apple, x, y, { sx: a.show < 0.7 ? 0.6 : 1, sy: a.show < 0.7 ? 0.6 : 1, k: a.tr.g.position.z < -6 ? FAR : FIGURE })); });
    tufts.forEach((t, i) => { const e = (t.x / 4.9) ** 2 + ((t.z - 0.35) / 2.2) ** 2; if (e < 1 || snowOn > 0.75) return; const v = at({ x: t.x, y: 0, z: t.z }), pk = farm.poke.value, near = pk.z * exp(-((t.x - pk.x) ** 2 + (t.z - pk.y) ** 2) * 1.2), a = sin(farm.wind.value * 1.7 + t.x * 0.9) * 0.6 + near * 1.6 * sin(pk.w * 11), x = v.x, y = v.y; add(t.z, () => { if (t.flower >= 0) blit(P[`flower${t.flower}`], x + round(a * 0.8), y - 3); else blit(P[`${t.tall ? 'reed' : 'tuft'}${a < -0.35 ? 0 : a > 0.35 ? 2 : 1}`], x, y, { edge: false }); void i; }); });
    if (!w.empty) { const v = at(w.nest.position), x = v.x, y = v.y, e = w.egg, ang = e.rotation.z, up = e.position.y * 20; ground(x, y - 2, 22); add(w.nest.position.z - 0.02, () => { blit(P.nestb, x, y - 5, { snow: snowOn * 0.6 }); blit(P.gegg, x, y - 6 - up, { shear: -ang * 1.3 }); blit(P.nestf, x, y, { snow: snowOn * 0.6 }); }); }
    if (!w.empty && w.tub.visible && chad.tub !== 'in') { const v = at(w.tub.position), x = v.x, y = v.y; stand(P.tubf, x, y, w.tub.position.z, {}, true); const hop = chad.tub === 'hop'; add(w.tub.position.z - (hop ? 0.01 : 0.01), () => blit(P.tubb, x, y)); }
    // birds
    if (!w.empty) {
    const inArms = w.pet && w.pet.held && (w.pet.lift || 0) > 0.55 ? w.pet : null;
    for (const b of [...hens, chad]) {
      if (b.away || b === inArms || !b.root.visible) continue; const r = b.root, v = at(r.position), x = v.x, y = v.y + (b.tub === 'in' ? b.perch * K : 0), s = clamp(r.scale.x / b.scale, 0.3, 1), g = at({ x: r.position.x, y: 0, z: r.position.z }), gx = g.x, gy = g.y, spin = b.held && (b === u?.thing?.b || b !== w.pet);
      const pic = drawBird(b, time), own = b.pic ??= new Pic(bird.w, bird.h, bird.ax, bird.ay); own.a.set(pic.a); own.c.set(pic.c); own.rims = null; ground(gx, gy - 1, b.chad ? 13 : b.flat.name === 'chk' ? 5 : 12); shadow(own, gx, gy, sh); add(r.position.z + (b.tub === 'hop' ? 0.05 : 0), () => blit(own, x, y, { sx: s, sy: s, shear: spin ? sin(time * 5) * 0.25 : 0 }));
    }
    if (!man.home) { const D = drawFarmer(man, inArms, time), v = at(man.root.position), x = v.x, y = v.y, s = man.root.scale.x > 0.97 ? 1 : man.root.scale.x; ground(x, y - 1, 15 * s); shadow(D, x, y, sh, false, s); add(man.pos.z + (man.seat ? 0.05 : 0), () => blit(D, x, y, { sx: s, sy: s })); }
    }
    if (w.critter.on) { const g = w.animals[w.critter.on]; if (g && g.visible) { const v = at(g.position), x = v.x, y = v.y, s = clamp(g.scale.y, 0.05, 1.3); ground(x, at({ x: g.position.x, y: 0, z: g.position.z }).y, 9); add(g.position.z, () => blit(P[w.critter.on], x, y, { flip: sin(g.rotation.y) > 0, sx: clamp(g.scale.x, 0.05, 1.3), sy: s })); } }
    if (w.cage.visible) { const v = at(w.cage.position), x = v.x, y = v.y; ground(x, at({ x: 0.45, y: 0, z: 0.45 }).y, 28); add(1.02, () => blit(P.cage, x, y + 5)); }
    // campfire
    const F = at({ x: w.CAMP.x, y: 0, z: w.CAMP.z }), fx = round(F.x), fy = round(F.y); if (w.fire > 0.03) { const f = w.fire, k = (0.88 + 0.08 * sin(time * 11) + 0.05 * sin(time * 17.3)) * f; if (f > 0.36) { const s = clamp((f - 0.3) / 0.7) * (0.92 + w.blaze * 0.4); add(w.CAMP.z + 0.01, () => blit(P[`flame${floor(time * 8) % 4}`], fx, fy - 3, { k: GLOW, sx: s, sy: s })); } else add(w.CAMP.z + 0.01, () => { for (let i = 0; i < 9; i++) if (sin(time * 3 + i * 2) > -0.5) dot(fx - 6 + i * 1.5, fy - 4 - (i % 3), [250, 110, 40]); }); light(fx, fy - 10, 100 + 30 * w.blaze, clamp(k * (0.95 + w.blaze * 0.3))); }
    // flag
    if (w.flag.on) { const base = at(w.POLE), px = round(base.x), py = round(G - 34), h = 128; add(-4, () => { for (let i = 0; i < h; i++) { dot(px, py - i, [232, 228, 220], FAR); dot(px + 1, py - i, [150, 146, 156], FAR); } for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [-1, 1], [2, 0], [2, 1]]) dot(px + a, py - h - b + 1, [252, 208, 64], FAR); const f = flagPicture(w.flag.on, w.flagPicture), y0 = py - h * mix(0.34, 0.97, step(0, 1, w.flag.up)) + 1; for (let X = 0; X < f.w; X++) { const wv = X / f.w, dy = round(sin(wv * 7 - time * 3.2) * 2.2 * min(1, wv * 1.6)), sl = cos(wv * 7 - time * 3.2); for (let Y = 0; Y < f.h; Y++) { const i = (Y * f.w + X) * 4, s = 1 + sl * 0.1 * min(1, wv * 1.6); dot(px + 2 + X, y0 + Y + dy, [f.d[i] * s, f.d[i + 1] * s, f.d[i + 2] * s], FIGURE); } } }); }
    items.sort((a, b) => a.z - b.z); for (const i of items) i.f();
    // small solid things: they are lit like the farm
    const SOLID = { grain: [252, 206, 72], drop: [150, 220, 250], snow: [255, 255, 255], marsh: null, feather: 'feather', leaf: 'leaf', dust: 'dust' };
    for (const k in SOLID) for (const p of bits.k[k].list) { const v = at(p), s = min(1, p.age * 7) * min(1, (p.life - p.age) * 4) * p.size; if (s < 0.2) continue; const c = SOLID[k]; if (k === 'marsh') blit(P.marsh, v.x, v.y); else if (typeof c === 'string') blit(P[k === 'dust' && s * (1 + p.age * (p.grow || 0)) < 1.1 ? 'dust1' : k], v.x, v.y, { flip: sin(p.r) > 0, a: k === 'dust' ? clamp((p.life - p.age) * 1.6, 0, 0.8) : 1, edge: false }); else { dot(v.x, v.y, c, FIGURE); if (k !== 'grain' || s > 1) dot(v.x + (k === 'drop' ? 0 : 1), v.y + (k === 'drop' ? 1 : 0), c, FIGURE); if (k === 'snow' && s > 1) dot(v.x, v.y + 1, c, FIGURE); } }
    if (w.sparrow.visible) { const v = at(w.sparrow.position); blit(P[`spar${floor(time * 9) % 2}`], v.x, v.y, { flip: sin(w.sparrow.rotation.y) > 0 }); }
    if (u) saucer(w, u);
    shine(w, true); if (w.rocket) missile(w.rocket);

    // ----- Light: every pixel by what it belongs to -----
    const cl = [mix(0.32, 1, step(-9, 6, alt)) * grey[0], mix(0.36, 1, step(-9, 6, alt)) * grey[1], mix(0.62, 1, step(-9, 6, alt)) * grey[2]], sc = srgb(sky.sunC.value), ck = dusk * 0.62; for (let i = 0; i < 3; i++) cl[i] *= mix(1, (sc[i] / 255) * (alt < -4 ? 0.8 : 1.05), ck); if (cloud) for (let i = 0; i < 3; i++) cl[i] *= 1 - cloud * 0.28;
    const fog = air.fog, fc = srgb(sky.low.value), GW = [1.05, 0.72, 0.36], tone = [null, L.slice(3, 6), L.slice(9, 12), L.slice(0, 3), null, cl], shade = L.slice(6, 9), fogK = [0.2, fog * 0.45, fog * 0.22, fog * 0.85, fog * 0.15, fog * 0.7], hk = haze(w);
    for (let k = 0; k < 7; k++) { const m = k === 6 ? shade : tone[k]; if (!m) continue; const f = k === 6 ? GROUND : k, a = fog > 0.02 ? fogK[f] : 0, h = hk && f === FAR ? hk[3] : 0; for (let c = 0; c < 3; c++) for (let v = 0; v < 256; v++) { let x = v * m[c]; x += (fc[c] - x) * a; if (h) x += (hk[c] - x) * h; TAB[(k * 3 + c) * 256 + v] = x; } }
    for (let i = 0, o = 0, n = W * H; i < n; i++, o += 4) {
      const c = cls[i], k = c & 7, g = warm[i]; if (k === SKY) { if (g) { out[o] += g * 0.22; out[o + 1] += g * 0.12; } continue; } if (k === GLOW) continue;
      if (!g && c < 16) { const t = (c & SHADED ? 6 : k) * 768; out[o] = TAB[t + out[o]]; out[o + 1] = TAB[t + 256 + out[o + 1]]; out[o + 2] = TAB[t + 512 + out[o + 2]]; continue; }
      const m = c & SHADED ? shade : tone[k], q = g / 255; let r = out[o] * (m[0] + q * GW[0]), e = out[o + 1] * (m[1] + q * GW[1]), b = out[o + 2] * (m[2] + q * GW[2]);
      const rim = c >> 4; if (rim) { if (rim === 1) { const a = gold * 0.86; r += (goldC[0] - r) * a; e += (goldC[1] - e) * a; b += (goldC[2] - b) * a; } else if (rim === 2) { const a = gold * 0.5; r += (252 - r) * a; e += (192 - e) * a; b += (64 - b) * a; } else { r *= 1 + 0.25 * gold; e *= 1 + 0.08 * gold; b *= 1 - 0.2 * gold; } }
      if (fog > 0.02) { const a = fogK[k]; r += (fc[0] - r) * a; e += (fc[1] - e) * a; b += (fc[2] - b) * a; } if (hk && k === FAR) { r += (hk[0] - r) * hk[3]; e += (hk[1] - e) * hk[3]; b += (hk[2] - b) * hk[3]; }
      out[o] = r; out[o + 1] = e; out[o + 2] = b;
    }
    // ----- What shines, falls or floats in front -----
    if (u && u.beam > 0.02) beam(w, u, time);
    for (const k of ['spark', 'fly']) for (const p of bits.k[k].list) { const v = at(p), s = min(1, p.age * 5) * min(1, (p.life - p.age) * 2), c = k === 'spark' ? [252, 176, 60] : [232, 255, 138]; if (k === 'fly' && sin(p.age * 6 + p.r) < -0.2) continue; dot(v.x, v.y, c, -1, s); if (k === 'fly') for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) dot(v.x + a, v.y + b, c, -1, s * 0.3); }
    for (const k in PIPS) for (const p of bits.k[k].list) { const v = at(p), s = min(1, p.age * 7) * min(1, (p.life - p.age) * 4) * p.size * (1 + p.age * (p.grow || 0)); if (s > 0.25) blit(P[PIPS[k][s > (k === 'star' ? 1 : 0.8) ? 0 : 1]], v.x, v.y, { k: GLOW, sx: s > 2 ? 2 : 1, sy: s > 2 ? 2 : 1 }); }
    for (const [f, len, c, a] of [[w.rain, 6, [186, 214, 244], 0.62], [w.snow, 1, [255, 255, 255], 0.95]]) for (let i = 0; i < f.m.count; i++) { const q = f.p[i], x = CX + (q.x / 8) * W * 0.54, y = (1 - q.y / 7) * H + q.z * 4; if (len > 1) { const sl = -(1 + air.wind * 4) / 9; for (let j = 0; j < len + q.k * 3; j++) dot(x - sl * j, y - j, c, -1, a * (1 - j / 14)); } else { dot(x, y, c, -1, a); if (q.k > 1) { dot(x + 1, y, c, -1, a); dot(x, y + 1, c, -1, a); dot(x + 1, y + 1, c, -1, a); } } }
    for (const p of bits.k.chip.list) { const v = at(p), n = max(1, round(p.size * 1.3)), c = p.r % 2 > 1 ? [201, 210, 230] : [125, 111, 208]; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) dot(v.x + a, v.y + b, c, GLOW); }
    for (let i = 0; i < w.alarm.n; i++) { const v = at(w.alarm.at), d = i - (w.alarm.n - 1) / 2; blit(P.bang, v.x + round(d * 8), v.y + round(abs(d) * 1.5), { k: GLOW }); }
    if (w.dream.who) { const v = at(w.dream.m.position), o = w.dream.m.material.opacity; if (o > 0.12) { const s = o > 0.55 ? 1 : 0.7; blit(P.bubble, v.x - 10, v.y + 14, { k: GLOW, sx: s, sy: s }); if (s === 1) blit(P[ICON[w.dream.icon] || 'd_star'], v.x + 5, v.y - 7, { k: GLOW }); } }
    // the colours of the old consoles: 32 steps
    for (let i = 0; i < px.length; i++) { const p = px[i]; px[i] = (p & 0xfff8f8f8) | ((p >>> 5) & 0x070707); }
    ctx.putImageData(img, round(w.sway), round(w.shake));
  }
  const TAB = new Uint8ClampedArray(7 * 768);
  const drift = new Uint8Array(P.land.w * P.land.h); for (let i = 0; i < drift.length; i++) { const x = i % P.land.w, y = floor(i / P.land.w); drift[i] = clamp((patch(x / 26, y / 8) * 0.6 + patch(x / 8 + 40, y / 3) * 0.4 - 0.18) * 1.55) * 255; } // where the snow stays first
  const haze = (w) => { const k = w.sky.dusk.value; if (w.rising || k < 0.05) return null; const c = srgb(w.sky.low.value); return [...c, 0.22 * k]; };
  /** Fireworks far away, or sparks in front of the farm */
  function shine(w, front) {
    for (const p of w.glowing) { if (Boolean(p.near) !== front) continue; const v = at(p), k = p.age / p.life, c = k < 0.06 ? [255, 255, 255] : [(p.c >> 16) & 255, (p.c >> 8) & 255, p.c & 255], s = p.size * (1 - k * k) * (p.twinkle && k > 0.5 ? 0.45 + 0.55 * abs(sin(p.age * 31)) : 1); if (s < 0.12) continue; dot(v.x, v.y, c, GLOW, clamp(s * 1.3)); if (s > 0.62) { dot(v.x + 1, v.y, c, GLOW, 0.75); dot(v.x, v.y + 1, c, GLOW, 0.75); } }
  }
  const glowAt = (x, y, rx, ry, c, a) => pool(x, y, rx, ry, (i, X, Y) => { const q = 1 - hypot((X - x) / rx, (Y - y) / ry); if (q > 0) dot(X, Y, c, -1, floor(q * 6 + ((X + Y) & 1) * 0.5) / 6 * a); });
  /** The ship: a soft glow around it, chasing lights on its edge and a beating light below, to be seen from far away */
  function saucer(w, u) {
    const v = at(w.saucer.position), x = v.x, y = v.y, s = (scaleAt(w.saucer.position.z) / K) * w.saucer.scale.x * 0.62, a = w.saucer.rotation.z, red = u.alert, t = u.age, beat = 0.55 + 0.45 * sin(t * (red ? 15 : 5)), hues = [hex('FFE066'), hex('66F0FF'), hex('FF7AD0')];
    glowAt(x, y, 78 * s, 40 * s, red ? [255, 130, 110] : [150, 225, 255], 0.55); if (u.shield) { const R = 84 * s * (1 + 0.05 * sin(t * 16)), r2 = 46 * s; pool(x, y - 8 * s, R, r2, (i, X, Y) => { const e = hypot((X - x) / R, (Y - y + 8 * s) / r2); if (e > 0.93 || (e > 0.8 && (X + Y) % 2)) dot(X, Y, [150, 245, 255], GLOW, 0.85); }); } glowAt(x, y + 14 * s, 46 * s, 26 * s, red ? [255, 74, 74] : hues[floor(t * 1.6) % 3], 0.4 + 0.4 * beat);
    D4.clear(); D4.stamp(P.pilot, D4.ax, D4.ay - 18 - w.pilot.position.y * 40, { flip: w.pilot.rotation.y < 0 }); D4.stamp(P.ufo, D4.ax, D4.ay, { ang: snap(-a) }); if (w.hurt) for (let i = 0; i < D4.a.length; i++) if (D4.a[i]) { const k = i * 3, v = w.hurt === 'white'; D4.c[k] = 255; D4.c[k + 1] = v ? 255 : 72 + (D4.c[k + 1] >> 2); D4.c[k + 2] = v ? 255 : 56 + (D4.c[k + 2] >> 2); } blit(D4, x, y, { sx: s, sy: (s * w.saucer.scale.y) / w.saucer.scale.x, edge: false });
    const ca = cos(a), sa = sin(-a), q = max(1, round(3.2 * s)); for (let i = 0; i < 9; i++) { const e = (i - 4) / 4, lx = e * 66, ly = 4 + 8 * sqrt(1 - e * e * 0.9), c = red ? (floor(t * 7 + i) % 2 ? [255, 90, 80] : [110, 30, 40]) : i < u.hits * 3 ? (noise(floor(t * 12), i) < 0.12 ? [255, 176, 96] : [42, 26, 34]) : hues[(i + floor(t * 5)) % 3], X = x + (lx * ca - ly * sa) * s, Y = y + (lx * sa + ly * ca) * s; for (let m = 0; m < q; m++) for (let n = 0; n < q; n++) dot(X + m, Y + n, c, GLOW); if (!red || floor(t * 7 + i) % 2) for (const [m, n] of [[-1, 0], [q, 0], [0, -1], [0, q]]) dot(X + m, Y + n, c, -1, 0.5); }
    const dy = y - 30 * s, r = 30 * s; pool(x - 30 * s * sa, dy, r, r, (i, X, Y) => { if (Y > y - 20 * s) return; const e = hypot(X - x + 30 * s * sa, Y - dy) / r; if (e > 0.92) dot(X, Y, [200, 240, 255], GLOW, 0.8); else dot(X, Y, [165, 236, 255], -1, X < x - 10 * s && Y < dy - 12 * s ? 0.6 : 0.22); });
  }
  function missile(r) {
    const a = at(r.pos), x = a.x, y = a.y, b = at({ x: r.pos.x - r.vel.x * 0.05, y: r.pos.y - r.vel.y * 0.05, z: r.pos.z - r.vel.z * 0.05 }), l = hypot(b.x - x, b.y - y) || 1, dx = (b.x - x) / l, dy = (b.y - y) / l; glowAt(x + dx * 7, y + dy * 7, 9, 9, [255, 170, 60], 0.9);
    for (let i = -4; i <= 9; i++) for (const o of [-1, 0, 1]) { if ((i === -4 || i > 7) && o) continue; const c = i < -2 ? [240, 72, 60] : i < 5 ? (o > 0 ? [180, 186, 206] : [250, 250, 255]) : i < 7 ? [255, 236, 130] : [255, 160, 50]; dot(x + dx * i - dy * o, y + dy * i + dx * o, c, GLOW); }
  }
  const D4 = new Pic(200, 130, 100, 76);
  /** From the ship to the place on the ground, also across the picture */
  function beam(w, u, time) { if (!u.spot) return; const v = at(w.saucer.position), x0 = v.x, y0 = v.y + 8, g = at(u.spot), x1 = g.x, y1 = g.y, len = (y1 - y0) * u.beam; for (let Y = floor(y0); Y < y0 + len; Y++) { const k = (Y - y0) / (y1 - y0), x = mix(x0, x1, k), r = mix(10, 24, k) * mix(0.6, 1, u.beam); for (let X = floor(x - r); X <= x + r; X++) dot(X, Y, [168, 255, 207], -1, (0.26 + ((Y + floor(time * 30)) % 9 < 2 ? 0.14 : 0) + (abs(X - x) > r - 1.5 ? 0.2 : 0)) * u.beam); } if (u.beam > 0.9) pool(x1, y1, 26, 7, (i, X, Y) => dot(X, Y, [212, 255, 228], -1, 0.3)); }
  function flagPicture(which, make) { if (flagOf === which) return flagPic; flagOf = which; const big = make(which), h = 30, w = round((big.width / big.height) * h), c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(big, 0, 0, w, h); return (flagPic = { w, h, d: x.getImageData(0, 0, w, h).data }); }
  /** A still picture of the farmer without the farm. */
  function portrait(man, w, h, canvas) { const D = drawFarmer(man, null, 0); canvas.width = w; canvas.height = h; const c = canvas.getContext('2d'), im = c.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x - (w >> 1) + D.ax, v = y - h + 3 + D.ay; if (u < 0 || v < 0 || u >= D.w || v >= D.h || !D.a[v * D.w + u]) continue; const i = (v * D.w + u) * 3, o = (y * w + x) * 4; im.data[o] = D.c[i]; im.data[o + 1] = D.c[i + 1]; im.data[o + 2] = D.c[i + 2]; im.data[o + 3] = 255; } c.putImageData(im, 0, 0); }
  /** One sprite alone on a square picture, standing at the bottom */
  function alone(name, canvas) { const D = P[name], n = max(D.w, D.h) + 2, c = Object.assign(canvas, { width: n, height: n }).getContext('2d'), im = c.createImageData(n, n), ox = (n - D.w) >> 1, oy = n - D.h - 1; for (let i = 0; i < D.w * D.h; i++) { if (!D.a[i]) continue; const o = ((floor(i / D.w) + oy) * n + (i % D.w) + ox) * 4; im.data.set([D.c[i * 3], D.c[i * 3 + 1], D.c[i * 3 + 2], 255], o); } c.putImageData(im, 0, 0); }
  /** Where a pixel of the picture lies on the ground. */
  const groundAt = (x, y) => (y > G - 46 ? [(x - CX) / K, (y - G) / KZ] : null), skyAt = (x, y, z, to) => { const s = (K * 17.1) / (17.1 - z); return to.set((x - CX) / s, 3.2 + (G - EYE - y) / s, z); };
  return { size, frame, at, scaleAt, groundAt, skyAt, portrait, alone, disc: () => sunXY, heightOf: (n) => (P[`c_${n}`] ? (P[`c_${n}`].h + (P[`c_${n}`].leg || 0)) / K : 0), get w() { return W; }, get h() { return H; } };
}
