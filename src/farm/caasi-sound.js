'use strict';
/* Barnyard sounds, made on the device: struck wood and metal, plucked strings, animal and alien throats, noise.
   No audio files and no beeps. caasiSound.make(name, seed) returns the samples; every seed sounds a little different.
   AudioEngine (caasi-data.js) plays them. Notes from a theme.json are played on these instruments too. */
(function initCaasiSound() {
  if (window.caasiSound) return;
  const SR = 32000, TAU = Math.PI * 2, { sin, exp, min, max, abs, floor, PI } = Math;
  let seed = 1;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const rnd = (a, b) => a + rand() * (b - a);
  const nz = () => rand() * 2 - 1;
  const mix = (a, b, t) => a + (b - a) * t;
  const make = (sec) => new Float32Array(floor(sec * SR));
  /** Straight lines through [time, value] points. */
  const line = (...pts) => (t) => { let i = 1; while (i < pts.length - 1 && t > pts[i][0]) i++; const [a, x] = pts[i - 1], [b, y] = pts[i]; return mix(x, y, min(1, max(0, (t - a) / (b - a)))); };

  // ----- Instruments -----
  /** Something that is struck: every mode is [frequency, seconds until silent, loudness]. */
  function strike(o, at, modes, gain, click = 0.3) {
    const s = floor(at * SR);
    for (const [f, dec, a] of modes) { if (f > SR * 0.46) continue; const w = (TAU * f) / SR, k = exp(-6.9 / (dec * SR)); let e = a * gain, ph = 0; const n = min(o.length - s, floor(dec * SR)); for (let i = 0; i < n; i++) { o[s + i] += sin(ph) * e * min(1, i / 12); ph += w; e *= k; } }
    const n = floor(0.004 * SR); for (let i = 0; i < n && s + i < o.length; i++) o[s + i] += nz() * click * gain * (1 - i / n);
  }
  const wood = (f) => [[f, 0.09, 1], [f * 2.71, 0.05, 0.5], [f * 4.9, 0.025, 0.25]];
  const metal = (f, dec = 0.5) => [[f, dec, 1], [f * 1.51, dec * 0.8, 0.45], [f * 2.76, dec * 0.7, 0.6], [f * 4.07, dec * 0.5, 0.35], [f * 5.4, dec * 0.4, 0.3], [f * 7.2, dec * 0.25, 0.18]];
  /** A plucked nylon string. */
  function pluck(o, at, f, sec, gain, bright = 0.5) {
    const s = floor(at * SR), N = max(2, floor(SR / f - 0.5)), frac = SR / f - 0.5 - N, line2 = new Float32Array(N + 1); let last = 0;
    for (let i = 0; i <= N; i++) { last = mix(last, nz(), 0.25 + bright * 0.6); line2[i] = last - (i > N * 0.8 ? last * 0.5 : 0); }
    let p = 0, prev = 0; const n = min(o.length - s, floor(sec * SR)), loss = exp(-6.9 / (sec * f)); let body = 0;
    for (let i = 0; i < n; i++) { const q = (p + 1) % (N + 1), v = mix(line2[p], line2[q], frac), out = (v + prev) * 0.5 * loss; prev = v; line2[p] = out; p = q; body = mix(body, out, 0.35); o[s + i] += (out * 0.75 + body * 0.9) * gain * min(1, (n - i) / 400); }
  }
  /** Air: noise through a moving band-pass. */
  function air(o, at, sec, freq, q, amp) {
    const s = floor(at * SR), n = min(o.length - s, floor(sec * SR)); let lo = 0, ba = 0;
    for (let i = 0; i < n; i++) { const t = i / SR, f = 2 * sin(PI * min(0.24, freq(t) / SR)); const hi = nz() - lo - ba / q; ba += f * hi; lo += f * ba; o[s + i] += ba * amp(t); }
  }
  /** A throat: buzzing cords with a gliding pitch, shaped by three moving resonances. */
  function voice(o, at, sec, pitch, forms, amp, { rough = 0, breath = 0.05, open = 0.35, edge = 0 } = {}) {
    const s = floor(at * SR), n = min(o.length - s, floor(sec * SR)), st = forms.map(() => [0, 0]); let ph = 0, jit = 1, prev = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR; ph += (pitch(t) * jit) / SR; if (ph >= 1) { ph -= 1; jit = 1 + nz() * rough; }
      const g = ph < open ? mix(sin((PI * ph) / open) ** 2, min(1, (ph / open) ** 1.5 * 1.1, (open - ph) * 45), edge) : 0, // edge: the cords snap shut, which buzzes
        src = (g - prev) * 3 + nz() * breath * (0.4 + g); prev = g; let y = 0;
      forms.forEach(([f, bw, a], k) => { const r = exp((-PI * bw) / SR), c = 2 * r * Math.cos((TAU * min(SR * 0.45, f(t))) / SR), z = st[k], v = src * (1 - r) * 4 + c * z[0] - r * r * z[1]; z[1] = z[0]; z[0] = v; y += v * a; });
      o[s + i] += y * amp(t);
    }
  }
  /** A pure whistle with some breath. */
  function whistle(o, at, sec, pitch, amp, breath = 0.12) { const s = floor(at * SR), n = min(o.length - s, floor(sec * SR)); let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR; ph += pitch(t) / SR; o[s + i] += (sin(TAU * ph) + 0.12 * sin(TAU * 2 * ph) + nz() * breath) * amp(t); } }
  const hump = (sec, a = 0.02, r = 0.05) => (t) => max(0, min(1, t / a, (sec - t) / r));
  const fade = (dec) => (t) => exp((-6.9 * t) / dec);
  const flat = (v) => () => v;
  /** A small wooden room, so nothing sounds dry. */
  function room(o, wet = 0.16, size = 1) {
    const sum = new Float32Array(o.length);
    for (const d of [0.0297, 0.0371, 0.0411, 0.0437]) { const N = floor(d * size * SR), b = new Float32Array(N); let p = 0, lp = 0; for (let i = 0; i < o.length; i++) { const v = b[p]; lp = mix(v, lp, 0.35); b[p] = o[i] + lp * 0.72; p = (p + 1) % N; sum[i] += v * 0.25; } }
    for (const d of [0.005, 0.0017]) { const N = floor(d * SR), b = new Float32Array(N); let p = 0; for (let i = 0; i < sum.length; i++) { const v = b[p], x = sum[i] + v * 0.5; b[p] = x; sum[i] = v - x * 0.5; p = (p + 1) % N; } }
    for (let i = 0; i < o.length; i++) o[i] += sum[i] * wet; return o;
  }

  // ----- Animals and people -----
  const bok = (o, at, f = 420, long = 0.09, gain = 1) => voice(o, at, long, line([0, f * 0.8], [long * 0.35, f * 1.25], [long, f * 0.7]), [[line([0, 700], [long * 0.4, 1250], [long, 800]), 120, 1], [flat(2300), 200, 0.7], [flat(3600), 320, 0.35]], (t) => hump(long, 0.008, 0.05)(t) * gain, { rough: 0.05, breath: 0.15 });
  const cackle = (o, at, f = 480, gain = 1) => { const l = rnd(0.26, 0.36); voice(o, at, l, line([0, f * 0.9], [l * 0.25, f * 1.7], [l * 0.7, f * 1.5], [l, f * 0.85]), [[line([0, 800], [l * 0.3, 1600], [l, 1000]), 140, 1], [flat(2700), 220, 0.8], [flat(3900), 350, 0.4]], (t) => hump(l, 0.02, 0.1)(t) * gain, { rough: 0.09, breath: 0.2 }); return l; };
  const crow = (o, at, gain = 1, k = 1) => { const f = [[0, 520], [0.1, 760], [0.16, 640], [0.24, 980], [0.42, 940], [0.5, 1120], [0.9, 1060], [1.15, 620]].map(([t, v]) => [t * k, v]); voice(o, at, 1.15 * k, line(...f), [[line([0, 900], [0.24 * k, 1500], [0.5 * k, 1900], [1.15 * k, 1000]), 170, 1], [flat(2900), 260, 0.7], [flat(4100), 400, 0.4]], (t) => hump(1.15 * k, 0.02, 0.25 * k)(t) * (abs(t - 0.13 * k) < 0.018 || abs(t - 0.45 * k) < 0.016 ? 0.25 : 1) * gain, { rough: 0.04, breath: 0.12 }); };
  const kazoo = (o, at, f, sec, gain) => voice(o, at, sec, (t) => f * (1 + 0.012 * sin(t * 36) - 0.06 * exp(-t * 40)), [[flat(900), 160, 0.9], [flat(1900), 220, 0.9], [flat(3300), 300, 0.7]], (t) => hump(sec, 0.02, 0.04)(t) * gain, { rough: 0.012, breath: 0.1, open: 0.18 });
  const clap = (o, at, gain) => { for (const d of [0, 0.011, 0.021]) air(o, at + d, 0.09, flat(rnd(1100, 1500)), 1.6, (t) => exp(-t * (d > 0.02 ? 45 : 200)) * gain); };
  const coinDrop = (o, at, f, gain) => { let t = at, gap = rnd(0.1, 0.13), g = gain; for (let i = 0; i < 5; i++) { strike(o, t, metal(f * rnd(0.985, 1.015), 0.32 - i * 0.03), g, 0.5); strike(o, t, wood(310), g * 0.5, 0.1); t += gap; gap *= 0.62; g *= 0.6; } };
  const thump = (o, at, f, dec, gain) => { const s = floor(at * SR), n = min(o.length - s, floor(dec * SR)); let ph = 0; for (let i = 0; i < n; i++) { const t = i / SR; ph += (f * (1 + 2.2 * exp(-t * 38))) / SR; o[s + i] += sin(TAU * ph) * exp((-6.9 * t) / dec) * gain; } };
  const pop = (o, at, f, gain) => { whistle(o, at, 0.05, line([0, f], [0.05, f * 3.2]), (t) => hump(0.05, 0.002, 0.02)(t) * gain, 0.05); air(o, at, 0.02, flat(2500), 1, (t) => exp(-t * 300) * gain); };

  // ----- What the app plays -----
  const R = {
    tap() { const o = make(0.16); strike(o, 0, wood(rnd(805, 835)), 0.8, 0.5); return room(o, 0.08); },
    submit() { const o = make(0.5); air(o, 0, 0.13, line([0, 900], [0.13, 4200]), 1.2, (t) => hump(0.13, 0.06, 0.05)(t) * 0.35); pop(o, 0.12, rnd(290, 360), 0.8); bok(o, 0.2, rnd(430, 520), 0.09, 0.8); return room(o); },
    coin() { const o = make(0.85); const f = rnd(1900, 2250); coinDrop(o, 0, f, 0.6); coinDrop(o, 0.07, f * 1.19, 0.45); if (rand() < 0.6) coinDrop(o, 0.16, f * 1.34, 0.35); return room(o, 0.12); },
    fanfare() { // the barnyard band: ukulele, kazoo, washboard, one proud hen
      const o = make(2.1), tune = [[0, 523], [0.16, 523], [0.32, 659], [0.48, 784], [0.72, 659], [0.88, 1046]];
      [[0, 262, 330, 392], [0.32, 349, 440, 523], [0.64, 392, 494, 587], [0.88, 262, 392, 523]].forEach(([t, ...c]) => c.forEach((f, i) => pluck(o, t + i * 0.014, f, t > 0.8 ? 1.1 : 0.5, 0.55, 0.6)));
      tune.forEach(([t, f], i) => kazoo(o, t, f, i === 5 ? 0.55 : i === 3 ? 0.2 : 0.13, 0.34));
      for (const t of [0.16, 0.48, 0.8, 0.96]) clap(o, t, 0.55); for (let i = 0; i < 6; i++) air(o, i * 0.16, 0.05, line([0, 3000], [0.05, 5200]), 2, (t) => hump(0.05, 0.01, 0.02)(t) * 0.16);
      bok(o, 1.45, 430, 0.08, 0.5); bok(o, 1.56, 450, 0.08, 0.5); cackle(o, 1.66, 500, 0.6); return room(o, 0.2);
    },
    redeem() { // an old shop till
      const o = make(1.25); for (let i = 0; i < 6; i++) strike(o, i * 0.022, [[rnd(1500, 2400), 0.03, 1], [rnd(3200, 4400), 0.02, 0.6]], 0.28, 0.6);
      thump(o, 0.14, 120, 0.12, 0.5); strike(o, 0.17, metal(2093, 0.9), 0.5, 0.3); strike(o, 0.175, metal(2637, 0.7), 0.25, 0); air(o, 0.24, 0.24, line([0, 500], [0.24, 1500]), 1.4, (t) => hump(0.24, 0.05, 0.05)(t) * 0.4); strike(o, 0.48, wood(230), 0.8, 0.5);
      for (let i = 0; i < 4; i++) strike(o, 0.5 + i * rnd(0.05, 0.07), metal(rnd(2300, 3300), 0.2), 0.2, 0.3); return room(o, 0.15);
    },
    error() { // a rubber chicken that is sat on
      const o = make(0.62); voice(o, 0, 0.34, line([0, 620], [0.06, 880], [0.34, 330]), [[line([0, 900], [0.34, 600]), 110, 1], [flat(1700), 160, 1], [flat(3000), 300, 0.5]], (t) => hump(0.34, 0.015, 0.09)(t) * 0.9, { rough: 0.02, breath: 0.25, open: 0.15 }); thump(o, 0.33, 85, 0.2, 0.7); return room(o, 0.1);
    },
    evolve() { // cracking egg, slide whistle, rooster
      const o = make(3); let t = 0; for (let i = 0; i < 9; i++) { strike(o, t, [[rnd(2000, 3600), 0.018, 1], [rnd(900, 1300), 0.03, 0.6]], 0.45, 0.9); t += 0.13 * 0.84 ** i; }
      pop(o, t, 260, 0.9); whistle(o, t + 0.04, 0.62, (x) => mix(480, 1750, (x / 0.62) ** 1.4) * (1 + 0.02 * sin(x * 44)), (x) => hump(0.62, 0.04, 0.08)(x) * 0.3);
      [523, 659, 784, 1046].forEach((f, i) => pluck(o, t + 0.68 + i * 0.03, f, 1, 0.45, 0.8)); crow(o, t + 0.74, 0.75, 0.95); return room(o, 0.22);
    },
    // The farm
    /** One key of a music box, n = 1..8 on a scale where any two notes fit together. */
    tick() { const o = make(0.1); strike(o, 0, [[rnd(395, 405), 0.06, 1], [1080, 0.03, 0.35], [1960, 0.015, 0.15]], 0.6, 0.12); return room(o, 0.05); },
    cluck() { const o = make(0.6), f = rnd(380, 500), n = 1 + floor(rand() * 3); let t = 0; for (let i = 0; i < n; i++) { bok(o, t, f * rnd(0.94, 1.06), rnd(0.07, 0.1), 0.8); t += rnd(0.11, 0.17); } return room(o, 0.12); },
    crow() { const o = make(1.5); crow(o, 0, 0.8, 0.85); return room(o, 0.16); },
    peep() { const o = make(0.42); const n = 1 + floor(rand() * 2); for (let i = 0; i < n; i++) { const f = rnd(2500, 3100); whistle(o, i * 0.13, 0.1, line([0, f * 0.8], [0.04, f * 1.15], [0.1, f * 0.85]), (t) => hump(0.1, 0.012, 0.05)(t) * 0.5, 0.04); } return room(o, 0.12); },
    chirp() { const o = make(0.9); for (let i = 0; i < 5; i++) { const f = rnd(3000, 4200), t = i * 0.13 + rnd(0, 0.03); whistle(o, t, 0.08, line([0, f], [0.03, f * 1.25], [0.08, f * 0.9]), (x) => hump(0.08, 0.01, 0.04)(x) * 0.45, 0.03); } return room(o, 0.2); },
    moo() { const o = make(1.5); voice(o, 0, 1.25, line([0, 118], [0.25, 172], [0.8, 160], [1.25, 112]), [[line([0, 280], [0.3, 560], [1.25, 330]), 90, 1], [flat(980), 150, 0.4], [flat(2300), 260, 0.12]], (t) => hump(1.25, 0.16, 0.4)(t) * 0.8, { rough: 0.02, breath: 0.06 }); return room(o, 0.25, 1.4); },
    ribbit() { const o = make(0.6); for (const t0 of [0, 0.2]) voice(o, t0, 0.15, line([0, 150], [0.15, 230]), [[line([0, 600], [0.15, 1300]), 120, 1], [flat(2200), 200, 0.4]], (t) => hump(0.15, 0.02, 0.05)(t) * (0.55 + 0.45 * sin(t * 260)), { rough: 0.04 }); return room(o, 0.12); },
    snore() { const o = make(1.9); air(o, 0, 0.8, line([0, 260], [0.8, 420]), 2.4, (t) => hump(0.8, 0.3, 0.25)(t) * 0.5 * (0.7 + 0.3 * sin(t * 120))); whistle(o, 0.95, 0.7, line([0, 620], [0.7, 480]), (t) => hump(0.7, 0.15, 0.35)(t) * 0.16, 0.3); return room(o, 0.14); },
    rustle() { const o = make(0.6); for (let i = 0; i < 16; i++) { const f = rnd(2800, 6200); air(o, rand() * 0.42, 0.05, flat(f), 1.4, (t) => exp(-t * 70) * rnd(0.3, 0.8)); } return o; },
    thock() { const o = make(0.35); strike(o, 0, [[rnd(210, 260), 0.16, 1], [560, 0.07, 0.45], [980, 0.04, 0.2]], 0.8, 0.15); return room(o, 0.1); },
    knock() { const o = make(0.6); for (const t of [0, 0.15, 0.3]) strike(o, t, wood(rnd(250, 290)), 0.7, 0.3); return room(o, 0.22); },
    plop() { const o = make(0.6); for (const [t, f] of [[0, 330], [0.09, 520], [0.17, 430]]) whistle(o, t, 0.09, line([0, f], [0.09, f * 2.3]), (x) => hump(0.09, 0.006, 0.05)(x) * 0.5, 0.05); return room(o, 0.18); },
    crackle() { const o = make(0.5); for (let i = 0; i < 9; i++) { const t = rand() * 0.38; air(o, t, 0.02, flat(rnd(1500, 4200)), 1.5, (x) => exp(-x * 320) * rnd(0.3, 1)); if (i % 3 === 0) strike(o, t, wood(rnd(380, 700)), 0.35, 0.3); } return room(o, 0.1); },
    strum() { // four soft chords on the old guitar by the fire
      const o = make(5.4); [[131, 196, 262, 330], [98, 196, 247, 392], [110, 165, 262, 330], [87, 175, 262, 349]].forEach((c, b) => [0, 1, 2, 3, 2, 1].forEach((n, i) => { const t = b * 1.2 + i * 0.2 + rnd(0, 0.012); pluck(o, t, c[n] * 1, 1.1, i ? 0.4 : 0.55, 0.45); if (!i) pluck(o, t + 0.02, c[3], 1.1, 0.3, 0.45); })); return room(o, 0.24);
    },
    boing() { const o = make(0.35); whistle(o, 0, 0.18, line([0, 320], [0.18, 720]), (t) => hump(0.18, 0.01, 0.1)(t) * 0.5, 0.03); return room(o, 0.1); },
    sparkle() { const o = make(1.5); [2093, 2349, 2637, 3136, 3520].forEach((f, i) => strike(o, i * 0.07, [[f, 0.8 - i * 0.06, 1], [f * 2.02, 0.3, 0.15]], 0.5, 0.02)); return room(o, 0.25); },
    squawk() { const o = make(0.75); const l = cackle(o, 0, rnd(520, 640), 0.8); cackle(o, l * 0.85, rnd(560, 700), 0.7); return room(o, 0.14); },
    coo() { const o = make(0.7); voice(o, 0, 0.55, (t) => 330 + 60 * sin((t / 0.55) * PI) + 14 * sin(t * 150), [[flat(620), 110, 1], [flat(1500), 200, 0.25], [flat(2600), 300, 0.1]], (t) => hump(0.55, 0.1, 0.2)(t) * 0.7, { rough: 0.02, breath: 0.08 }); return room(o); },
    grumble() { const o = make(0.8); const f = rnd(95, 120); voice(o, 0, 0.62, (t) => f * (1 + 0.25 * sin(t * 13) + 0.2 * exp(-t * 9)), [[(t) => 480 + 220 * sin(t * 19), 100, 1], [(t) => 1150 + 350 * sin(t * 19 + 1), 150, 0.7], [flat(2500), 260, 0.3]], (t) => hump(0.62, 0.03, 0.12)(t) * (0.65 + 0.35 * sin(t * 26)) * 0.9, { rough: 0.05, breath: 0.12 }); return room(o); },
    pump() { const o = make(0.5); for (const [t, f] of [[0, 900], [0.2, 1250]]) { air(o, t, 0.1, line([0, f], [0.1, f * 1.8]), 2, (x) => hump(0.1, 0.03, 0.02)(x) * 0.4); strike(o, t + 0.1, [[f, 0.06, 1], [f * 2.3, 0.04, 0.7], [f * 3.9, 0.03, 0.4]], 0.6, 0.8); } return room(o, 0.1); },
    shot() { const o = make(1); thump(o, 0, 62, 0.34, 1); air(o, 0, 0.5, line([0, 2600], [0.07, 900], [0.5, 260]), 0.7, (t) => exp(-t * 13) * 1.3); pop(o, 0.01, 180, 0.4); return room(o, 0.35, 1.7); },
    clang() { const o = make(1.1), f = rnd(390, 440); strike(o, 0, [[f, 0.7, 0.8], [f * 2.32, 0.9, 1], [f * 2.41, 0.8, 0.7], [f * 4.25, 0.6, 0.7], [f * 6.63, 0.4, 0.5], [f * 9.4, 0.2, 0.3]], 0.6, 0.9); thump(o, 0, 140, 0.1, 0.5); return room(o, 0.15); },
    tink() { const o = make(0.6); strike(o, 0, metal(rnd(1300, 1600), 0.4), 0.6, 0.9); strike(o, 0, wood(520), 0.5, 0.5); return room(o, 0.12); },
    whoosh() { const o = make(0.4); air(o, 0, 0.32, line([0, 500], [0.16, 2100], [0.32, 700]), 2.2, (t) => hump(0.32, 0.12, 0.15)(t) * 0.7 * (0.7 + 0.3 * sin(t * 75))); return o; },
    ufo() { // sneaking closer: a wobbling saw blade over a purring engine
      const o = make(3.6), a = (t) => hump(3.6, 1.8, 0.7)(t); whistle(o, 0, 3.6, (t) => 410 + 70 * sin(t * 5.2) + 26 * sin(t * 13.7) + t * 14, (t) => a(t) * 0.26 * (0.75 + 0.25 * sin(t * 31)), 0.03);
      voice(o, 0, 3.6, (t) => 58 + 6 * sin(t * 5.2), [[(t) => 330 + 200 * sin(t * 5.2), 90, 1], [(t) => 900 + 300 * sin(t * 7), 160, 0.5]], (t) => a(t) * 0.5, { rough: 0.02 }); return room(o, 0.3, 1.5);
    },
    beam() { const o = make(2.8), a = hump(2.8, 0.25, 0.6); for (let i = 0; i < 3; i++) whistle(o, 0, 2.8, (t) => (620 + i * 311) * (1 + 0.1 * (t / 2.8)) * (1 + 0.03 * sin(t * (21 + i * 6))), (t) => a(t) * 0.13 * (0.6 + 0.4 * sin(t * (17 + i * 5))), 0.02); for (let t = 0.1; t < 2.4; t += rnd(0.06, 0.13)) pop(o, t, mix(300, 900, t / 2.4) * rnd(0.9, 1.1), 0.16); return room(o, 0.3, 1.4); },
    lock() { const o = make(0.3); for (const t of [0, 0.09]) whistle(o, t, 0.07, () => 1480, (x) => hump(0.07, 0.01, 0.02)(x) * 0.3, 0); return room(o, 0.1); }, // the aim has found something
    missile() { const o = make(2.6); thump(o, 0, 70, 0.3, 1); air(o, 0, 2.4, line([0, 700], [0.15, 2400], [2.4, 420]), 0.8, (t) => (exp(-t * 5) + 0.45 * hump(2.4, 0.1, 1.6)(t)) * 0.9); whistle(o, 0.1, 2.2, (t) => 1900 - 520 * t, (t) => hump(2.2, 0.2, 1.4)(t) * 0.1, 0.4); return room(o, 0.35, 1.8); },
    zip() { const o = make(1); whistle(o, 0, 0.75, (t) => 420 + 2600 * (t / 0.75) ** 2.4, (t) => hump(0.75, 0.04, 0.45)(t) * 0.35, 0.1); air(o, 0, 0.8, line([0, 400], [0.8, 3600]), 1.3, (t) => hump(0.8, 0.1, 0.5)(t) * 0.4); return room(o, 0.3, 1.5); },
    panic() { // the pilot loses his nerve
      const o = make(2.2); let t = 0; for (let i = 0; i < 11; i++) { const l = rnd(0.07, 0.12), f = rnd(520, 900); voice(o, t, l, line([0, f], [l, f * rnd(0.7, 1.5)]), [[line([0, rnd(500, 900)], [l, rnd(900, 1500)]), 120, 1], [flat(rnd(1800, 2700)), 180, 0.8], [flat(3700), 300, 0.4]], (x) => hump(l, 0.01, 0.03)(x) * 0.6, { rough: 0.03 }); t += l + rnd(0.01, 0.04); }
      whistle(o, 0.2, 1.8, (x) => 760 - 260 * x + 160 * sin(x * 27) + 700 * max(0, x - 1.3) ** 2 * 6, (x) => hump(1.8, 0.05, 0.5)(x) * 0.17, 0.08); for (let i = 0; i < 9; i++) { const at = 0.25 + i * 0.17 + rnd(0, 0.05); thump(o, at, rnd(90, 130), 0.07, 0.5); air(o, at, 0.07, flat(700), 1, (x) => exp(-x * 60) * 0.4); } return room(o, 0.25, 1.4);
    },
    rocket() { const o = make(1.25); whistle(o, 0, 1.1, (t) => 900 + 1500 * (t / 1.1) ** 0.7 + 40 * sin(t * 60), (t) => hump(1.1, 0.1, 0.4)(t) * 0.16, 0.5); return room(o, 0.4, 1.9); },
    boom() { const o = make(2); thump(o, 0, 48, 0.7, 1); air(o, 0, 1, line([0, 900], [1, 140]), 0.8, (t) => exp(-t * 6) * 0.9); for (let i = 0; i < 46; i++) { const at = 0.25 + rand() * 1.2; air(o, at, 0.02, flat(rnd(2500, 6000)), 1.5, (t) => exp(-t * 260) * 0.3 * (1.5 - at)); } return room(o, 0.45, 2); },
    /** The saucer is hit, n = 1..3: a dry tick, a heavy thump, crunching metal, a bell that climbs, and the pilot says ouch. */
    hit(n) {
      n = Number(n) || 1; const last = n === 3, o = make(last ? 2 : 0.95), k = 1 + (n - 1) * 0.16;
      strike(o, 0, [[3300, 0.016, 1], [5400, 0.01, 0.7]], 0.55, 1); thump(o, 0.002, last ? 58 : 80, last ? 0.5 : 0.24, 1.25); thump(o, 0.002, 165, 0.07, 0.6);
      air(o, 0.002, 0.16, line([0, 2800], [0.16, 420]), 0.8, (t) => exp(-t * 30) * 0.95); strike(o, 0.003, [[236 * k, 0.24, 1], [571 * k, 0.18, 0.8], [893 * k, 0.12, 0.5], [1620 * k, 0.07, 0.4]], 0.32, 0.5);
      const f = [1319, 1661, 2093][n - 1]; strike(o, 0.035, [[f, 0.6, 1], [f * 2.76, 0.18, 0.22], [f * 5.4, 0.05, 0.1]], 0.42, 0.02); if (last) [2637, 3136].forEach((g, i) => strike(o, 0.09 + i * 0.055, [[g, 0.6, 1], [g * 2.76, 0.15, 0.2]], 0.32, 0.02));
      const l = 0.15; voice(o, 0.075, l, line([0, 520 * k], [0.05, 980 * k], [l, 430 * k]), [[line([0, 600], [0.05, 1400], [l, 800]), 130, 1], [flat(2500), 200, 0.7]], (t) => hump(l, 0.01, 0.05)(t) * 0.42, { rough: 0.04 });
      if (last) { // the engine dies, bolts fall off
        thump(o, 0, 38, 0.8, 0.9); whistle(o, 0.22, 1.3, (t) => 90 + 980 * exp(-t * 2.1) + 34 * sin(t * (40 - t * 18)), (t) => hump(1.3, 0.05, 0.5)(t) * 0.2, 0.08); for (let i = 0; i < 7; i++) strike(o, 0.3 + i * rnd(0.09, 0.15), metal(rnd(1500, 3400), 0.16), 0.13, 0.4);
      }
      return room(o, 0.12, 1.2);
    },
    shard() { const o = make(1.1); strike(o, 0, wood(420), 0.5, 0.6); [2489, 3322, 4699].forEach((f, i) => strike(o, i * 0.022, [[f, 0.5 - i * 0.1, 1], [f * 1.48, 0.2, 0.4], [f * 2.3, 0.08, 0.3]], 0.42, 0.3)); return room(o, 0.22); }, // glass that snaps into its place
    gem() { // the whole gem lights up
      const o = make(2.6); whistle(o, 0, 0.7, (t) => 220 + 700 * (t / 0.7) ** 2, (t) => hump(0.7, 0.5, 0.05)(t) * 0.16, 0.1); thump(o, 0.68, 65, 0.5, 0.8); [784, 988, 1175, 1568, 1976, 2349, 3136].forEach((f, i) => strike(o, 0.68 + i * 0.05, [[f, 1.4 - i * 0.1, 1], [f * 2.76, 0.4, 0.22], [f * 5.4, 0.1, 0.1]], 0.36, 0.03));
      for (let i = 0; i < 12; i++) strike(o, 1 + rand() * 0.9, [[rnd(3200, 6200), 0.25, 1]], 0.07, 0); return room(o, 0.28, 1.5);
    },
    /** The rocket has found it: crack, a deep punch, a rolling cloud and a rain of tin. */
    blast() {
      const o = make(3); strike(o, 0, [[2600, 0.02, 1], [4700, 0.012, 0.8]], 0.7, 1.4); thump(o, 0, 44, 1.2, 1.5); thump(o, 0, 92, 0.22, 0.9); air(o, 0, 0.3, line([0, 5200], [0.3, 700]), 0.7, (t) => exp(-t * 17) * 1.2);
      air(o, 0.02, 2.2, line([0, 800], [0.4, 330], [2.2, 90]), 0.7, (t) => min(1, t * 40) * exp(-t * 2.8) * 1.1 * (0.8 + 0.2 * sin(t * 23))); for (let i = 0; i < 14; i++) { const at = 0.35 + rand() * 1.3; strike(o, at, metal(rnd(1100, 3600), rnd(0.1, 0.3)), 0.16 * (1.8 - at), 0.5); }
      return room(o, 0.42, 2);
    },
    thunder() { const o = make(3); for (let i = 0; i < 5; i++) { const at = i * rnd(0.12, 0.35), g = rnd(0.4, 1); air(o, at, 2.2, line([0, 420], [0.3, 160], [2.2, 70]), 0.7, (t) => min(1, t * 30) * exp(-t * 2.4) * g); } return room(o, 0.5, 2); }
  };
  /** Notes of a theme: [frequency, start, duration, wave, volume, slideTo]. The wave chooses the instrument. */
  function notes(list) {
    const o = make(max(...list.map((n) => n[1] + n[2])) + 0.7);
    for (const [f, at, sec, wave = 'triangle', vol = 0.15, to] of list) {
      const g = vol * 5, p = (t) => f * ((to || f) / f) ** min(1, t / sec);
      if (wave === 'sawtooth') voice(o, at, sec + 0.08, p, [[(t) => 420 + 500 * sin((t / (sec + 0.08)) * PI), 110, 1], [flat(1300), 180, 0.7], [flat(2700), 300, 0.35]], (t) => hump(sec + 0.08, 0.02, 0.08)(t) * g, { rough: 0.05, breath: 0.12 });
      else if (to) whistle(o, at, sec + 0.05, p, (t) => hump(sec + 0.05, 0.01, 0.06)(t) * g * 0.55);
      else if (wave === 'square') kazoo(o, at, f, sec + 0.03, g * 0.8);
      else if (wave === 'sine') strike(o, at, [[f, sec + 0.4, 1], [f * 3.93, 0.15, 0.35], [f * 9.2, 0.05, 0.12]], g * 0.8, 0.15);
      else pluck(o, at, f, sec + 0.6, g, 0.65);
    }
    return room(o, 0.18);
  }
  // The farmers do not talk, they hum through the nose: two voices, four moods
  for (const [who, base, k] of [['uncle', 112, 1], ['aunt', 205, 1.19]]) {
    const nose = [flat(980 * k), 150, 1.7], high = [flat(2250 * k), 240, 2.4];
    const hum = (o, at, sec, tune, mouth, opt = {}) => { const f = base * rnd(0.96, 1.04), p = line(...tune.map(([t, v]) => [t * sec, v * f])), wob = opt.wob || 0; voice(o, at, sec, (t) => p(t) * (1 + wob * sin(t * 34)), [[line(...mouth.map(([t, v]) => [t * sec, v * k])), 95, 1], nose, high], (t) => hump(sec, opt.a || 0.05, opt.r || 0.14)(t) * (opt.g || 1), { rough: opt.rough || 0.008, breath: opt.breath || 0.04, open: opt.open || 0.4, edge: 0.6 }); };
    Object.assign(R, {
      [`hum-${who}-calm`]() { const o = make(0.85); hum(o, 0, 0.58, [[0, 1.02], [0.3, 1.14], [1, 0.86]], [[0, 290], [0.35, 430], [0.8, 270], [1, 250]]); return room(o, 0.07); },
      [`hum-${who}-fond`]() { const o = make(1.15); hum(o, 0, 0.3, [[0, 1.05], [1, 1.2]], [[0, 270], [0.5, 360], [1, 270]], { r: 0.08, breath: 0.07, g: 0.8 }); hum(o, 0.27, 0.62, [[0, 1.22], [0.4, 1.55], [1, 1.28]], [[0, 270], [0.4, 460], [1, 270]], { a: 0.07, r: 0.25, wob: 0.012, breath: 0.07 }); return room(o, 0.09); },
      [`hum-${who}-angry`]() { const o = make(0.8); hum(o, 0, 0.15, [[0, 0.8], [1, 1.0]], [[0, 300], [1, 420]], { a: 0.015, r: 0.05, rough: 0.1, breath: 0.15, open: 0.22 }); hum(o, 0.13, 0.46, [[0, 1.12], [0.25, 1.24], [1, 0.7]], [[0, 520], [0.3, 640], [1, 330]], { a: 0.015, r: 0.12, rough: 0.09, breath: 0.12, open: 0.2, g: 1.2 }); return room(o, 0.06); },
      [`hum-${who}-sad`]() { const o = make(1.45); hum(o, 0, 1.08, [[0, 1.2], [0.2, 1.34], [0.6, 0.98], [1, 0.76]], [[0, 280], [0.25, 420], [0.7, 290], [1, 240]], { a: 0.09, r: 0.4, wob: 0.022, breath: 0.09 }); return room(o, 0.1); }
    });
  }
  // Talking Chad (caasi-talk.js): he answers the phone, eats, drinks and pays for it. `say` is his throat: pitch, vowels as [time, first, second resonance].
  const say = (o, at, sec, tune, mouth, gain = 1, opt = {}) => voice(o, at, sec, (t) => line(...tune.map(([x, f]) => [x * sec, f]))(t) * (1 + 0.012 * sin(t * 40)), [[line(...mouth.map(([x, f]) => [x * sec, f])), 110, 1], [line(...mouth.map(([x, , f]) => [x * sec, f])), 170, 0.9], [flat(3400), 300, 0.35]], (t) => hump(sec, opt.a || 0.03, opt.r || 0.09)(t) * gain, { rough: 0.03, breath: 0.09, ...opt });
  Object.assign(R, {
    'chad-laugh'(n) { const o = make(1.7), k = 5 + n; let t = 0; for (let i = 0; i < k; i++) { const f = 430 - i * 16 + rnd(-15, 15); air(o, t, 0.06, flat(1500), 1.2, (x) => hump(0.06, 0.02, 0.03)(x) * 0.25); say(o, t + 0.04, 0.12, [[0, f * 1.15], [1, f * 0.85]], [[0, 800, 1500], [1, 720, 1300]], 1 - i * 0.06, { r: 0.05 }); t += 0.17; } return room(o, 0.12); },
    'chad-ugh'(n) { const o = make(1.1), f = 210 + n * 15; say(o, 0, 0.8, [[0, f], [0.2, f * 1.25], [1, f * 0.6]], [[0, 640, 1200], [0.6, 600, 1100], [1, 420, 1000]], 1, { rough: 0.12, breath: 0.2, r: 0.25 }); return room(o, 0.1); },
    'chad-munch'() { const o = make(1.5); for (let i = 0; i < 5; i++) { const t = i * 0.24 + rnd(0, 0.03); air(o, t, 0.08, line([0, 2600], [0.08, 1200]), 1.4, (x) => exp(-x * 40) * 0.8); air(o, t + 0.05, 0.05, flat(rnd(3000, 4600)), 1.5, (x) => exp(-x * 70) * 0.5); strike(o, t, wood(rnd(260, 340)), 0.4, 0.4); } return room(o, 0.06); },
    'chad-gulp'() { const o = make(1.5); for (let i = 0; i < 4; i++) whistle(o, i * 0.32, 0.17, line([0, 420], [0.06, 210], [0.17, 640]), (t) => hump(0.17, 0.015, 0.05)(t) * 0.6, 0.08); return room(o, 0.1); },
    'chad-burp'(n) { const l = 0.7 + n * 0.12, o = make(l + 0.3); voice(o, 0, l, line([0, 88], [l * 0.25, 128 - n * 6], [l, 58]), [[line([0, 420], [l * 0.3, 760], [l, 380]), 120, 1], [flat(1150), 170, 0.7], [flat(2400), 260, 0.3]], (t) => hump(l, 0.03, 0.15)(t) * (0.75 + 0.25 * sin(t * 90)), { rough: 0.2, breath: 0.2, open: 0.25 }); return room(o, 0.12); },
    'chad-toot'(n) { const l = 0.45 + n * 0.16, o = make(l + 0.2); voice(o, 0, l, (t) => (120 + n * 12) * (1 + 0.3 * sin(t * 17) - 0.35 * (t / l)), [[flat(330), 90, 1], [flat(760), 140, 0.6], [flat(1500), 240, 0.3]], (t) => hump(l, 0.015, 0.06)(t) * (0.6 + 0.4 * sin(t * (70 - 30 * t))), { rough: 0.16, breath: 0.3, open: 0.2 }); return room(o, 0.08); },
    'chad-ring'() { const o = make(1.1); for (let i = 0; i < 14; i++) strike(o, i * 0.05, metal(i % 2 ? 1480 : 1760, 0.25), 0.35, 0.2); return room(o, 0.15); },
  });
  // Noises that belong to his voices
  Object.assign(R, {
    /** A dead man wakes up: uuuuh */
    'chad-zombie'(n) { const o = make(0.95), f = 78 + n * 7; say(o, 0, 0.85, [[0, f * 0.8], [0.4, f * 1.35], [1, f * 0.75]], [[0, 330, 800], [0.5, 520, 980], [1, 380, 820]], 1, { rough: 0.3, breath: 0.35, r: 0.2 }); return o; },
    /** Gollum, gollum: it sticks in his throat */
    'chad-gollum'(n) {
      const o = make(1.15); [0.06, 0.6].forEach((t, i) => { const f = 128 + n * 6 - i * 14; air(o, t - 0.05, 0.05, flat(700), 1.5, (x) => hump(0.05, 0.02, 0.02)(x) * 0.7); thump(o, t, 150, 0.06, 0.5);
        say(o, t, 0.2, [[0, f * 1.5], [1, f]], [[0, 380, 750], [0.4, 560, 900], [1, 400, 1050]], 1, { rough: 0.45, breath: 0.6, r: 0.05 }); say(o, t + 0.21, 0.2, [[0, f], [1, f * 0.72]], [[0, 460, 1100], [0.6, 380, 950], [1, 250, 800]], 0.8, { rough: 0.45, breath: 0.5, r: 0.1 }); }); return room(o, 0.12);
    },
    /** Hem-hem */
    'chad-cough'(n) { const o = make(0.85); [0.08, 0.4].forEach((t, i) => { air(o, t, 0.16, line([0, 1500], [0.16, 700]), 0.9, (x) => exp(-x * 24) * 0.9); say(o, t + 0.01, 0.17, [[0, 190 + n * 10], [1, 120]], [[0, 620, 1250], [1, 430, 1100]], 0.8 - i * 0.2, { rough: 0.35, breath: 0.5, r: 0.09 }); }); return room(o, 0.08); },
    'chad-bubbles'(n) { const o = make(0.9); for (let i = 0; i < 6 + n; i++) { const f = rnd(420, 1300), t = 0.03 + i * 0.075 + rnd(0, 0.03); whistle(o, t, 0.07, line([0, f], [0.07, f * 1.9]), (x) => hump(0.07, 0.008, 0.04)(x) * rnd(0.35, 0.6), 0.02); } return room(o, 0.35); }
  });
  /** The square tone of an old arcade machine */
  function chip(o, at, f, sec, gain, wob = 0) { const s = floor(at * SR), n = min(o.length - s, floor(sec * SR)); let ph = 0, y = 0; for (let i = 0; i < n; i++) { const t = i / SR; ph = (ph + (f * (1 + wob * sin(t * 38))) / SR) % 1; y += ((ph < 0.5 ? 1 : -1) - y) * 0.45; o[s + i] += y * gain * min(1, t * 400, (sec - t) * 60) * exp((-2.2 * t) / sec); } }
  // The jumping game (caasi-jump.js). Bells and landings are played faster or slower for higher and lower notes.
  Object.assign(R, {
    /** A rubber band is pulled tighter and tighter, with a ratchet that clicks faster and faster. Cut off when he jumps. */
    'jump-wind'() {
      const o = make(1.9), up = (t) => 1 - exp(-t * 1.3); voice(o, 0, 1.85, (t) => 70 + 190 * up(t) + (t > 1.5 ? 6 * sin(t * 90) : 0), [[(t) => 320 + 900 * up(t), 110, 1], [(t) => 900 + 1500 * up(t), 170, 0.6]], (t) => hump(1.85, 0.05, 0.1)(t) * (0.25 + 0.3 * up(t)), { rough: 0.015, breath: 0.03, open: 0.3 });
      whistle(o, 0, 1.85, (t) => 210 + 560 * up(t), (t) => hump(1.85, 0.08, 0.1)(t) * 0.16, 0.02); let t = 0.02, gap = 0.12; while (t < 1.6) { strike(o, t, wood(500 + 500 * up(t)), 0.3, 0.4); t += gap; gap = max(0.045, gap * 0.93); } return room(o, 0.06);
    },
    'jump-go'() { const o = make(0.6); whistle(o, 0, 0.2, line([0, 480], [0.2, 1650]), (t) => hump(0.2, 0.006, 0.12)(t) * 0.6, 0.03); voice(o, 0, 0.18, (t) => 240 + 160 * exp(-t * 9) + 40 * sin(t * 110) * exp(-t * 10), [[flat(420), 90, 1], [flat(1300), 160, 0.5]], (t) => exp(-t * 22) * 0.5); air(o, 0.03, 0.36, line([0, 700], [0.16, 2400], [0.36, 900]), 2, (t) => hump(0.36, 0.1, 0.2)(t) * 0.35); return room(o, 0.08); },
    'jump-land'() { const o = make(0.45); thump(o, 0, 150, 0.07, 0.45); strike(o, 0.001, [[520, 0.07, 1], [1180, 0.04, 0.5], [2100, 0.02, 0.3]], 0.6, 0.3); strike(o, 0.2, [[760, 0.05, 1], [1600, 0.03, 0.4]], 0.18, 0.3); air(o, 0, 0.06, flat(2600), 0.9, (t) => exp(-t * 70) * 0.25); return room(o, 0.1); },
    'jump-bell'() { const o = make(1.1); strike(o, 0, [[1047, 0.9, 1], [2094, 0.5, 0.35], [2888, 0.3, 0.3], [5650, 0.1, 0.15]], 0.6, 0.12); strike(o, 0.055, [[1568, 0.7, 0.6], [3136, 0.3, 0.2]], 0.5, 0.05); return room(o, 0.22); },
    /** A coin rolls into the slot, drops through, and the machine wakes up */
    'jump-insert'() {
      const o = make(1.7); strike(o, 0.02, metal(1900), 0.35, 0.05); for (let i = 0; i < 9; i++) strike(o, 0.12 + i * 0.045, metal(2500 + i * 60), 0.1 + i * 0.01, 0.1);
      strike(o, 0.58, metal(1500), 0.5, 0.08); thump(o, 0.6, 130, 0.1, 0.7); strike(o, 0.7, metal(1150), 0.35, 0.1); strike(o, 0.76, wood(420), 0.5, 0.3);
      [[0.84, 988, 0.09], [0.93, 1319, 0.55]].forEach(([t, f, d]) => chip(o, t, f, d, 0.3)); return room(o, 0.06);
    },
    'jump-count'() { const o = make(0.3); chip(o, 0, 523, 0.14, 0.4); return o; },
/** Wah, wah, wah, waaaah: a trombone with a mute, and a small cluck of his own at the end */
    'jump-over'() {
      const o = make(3.5); [[0, 0.36, 233], [0.44, 0.36, 220], [0.88, 0.36, 208], [1.32, 1.3, 196]].forEach(([at, sec, f], i) => { const last = i === 3, wah = (t) => (last ? 0.5 + 0.5 * sin(t * 15 - 1.2) : sin((PI * t) / sec));
        voice(o, at, sec, (t) => f * (1 + (last ? 0.03 * sin(t * 15) - 0.12 * max(0, t - 0.7) : -0.03 * (1 - min(1, t * 12)))), [[(t) => 330 + 620 * wah(t), 100, 1], [(t) => 900 + 900 * wah(t), 160, 0.7], [flat(2500), 260, 0.25]], hump(sec, 0.03, last ? 0.35 : 0.08), { edge: 0.5, breath: 0.03 }); });
      say(o, 2.78, 0.1, [[0, 430], [1, 360]], [[0, 620, 1300], [1, 480, 1100]], 0.6, { r: 0.04 }); say(o, 2.95, 0.34, [[0, 470], [0.3, 560], [1, 300]], [[0, 520, 1400], [0.4, 760, 1500], [1, 400, 1000]], 0.7, { rough: 0.1, r: 0.15 }); return room(o, 0.14);
    },
    /** On the edge: wo-wo-wo-woah, and his feet scrabble */
    'jump-edge'(n) {
      const o = make(1.5), f = 400 + n * 25; for (let i = 0; i < 5; i++) { const t = 0.02 + i * 0.2, up = i % 2 ? 1.28 : 0.95; say(o, t, 0.17, [[0, f * up], [0.5, f * up * 1.18], [1, f * up * 0.9]], [[0, 380, 800], [0.5, 690, 1150], [1, 420, 850]], 0.7 + i * 0.07, { rough: 0.05, r: 0.05 }); }
      say(o, 1.03, 0.38, [[0, f * 1.1], [0.7, f * 1.75], [1, f * 1.6]], [[0, 420, 1700], [1, 330, 2100]], 0.9, { rough: 0.12, r: 0.08 }); for (let i = 0; i < 13; i++) strike(o, 0.05 + i * 0.078, wood(820 + (i % 3) * 130), 0.14, 0.25); return room(o, 0.08);
    },
    /** Phew: made it */
    'jump-phew'(n) { const o = make(1.15), f = 400 + n * 22; air(o, 0, 0.12, line([0, 2600], [0.12, 1500]), 1, (x) => hump(0.12, 0.02, 0.05)(x) * 0.35); say(o, 0.09, 0.62, [[0, f * 1.15], [0.18, f * 1.3], [1, f * 0.58]], [[0, 420, 1900], [0.35, 400, 1500], [1, 300, 850]], 0.9, { breath: 0.3, r: 0.3 }); air(o, 0.14, 0.85, line([0, 1900], [0.85, 750]), 1.3, (x) => hump(0.85, 0.12, 0.55)(x) * 0.5); return room(o, 0.1); },
    'jump-fall'() { const o = make(0.95); whistle(o, 0, 0.75, (t) => (1500 * exp(-t * 2.1) + 130) * (1 + 0.03 * sin(t * 55)), (t) => hump(0.75, 0.02, 0.12)(t) * 0.5, 0.04); return room(o, 0.12); },
    'jump-splat'() { const o = make(0.9); thump(o, 0, 55, 0.35, 1.3); air(o, 0, 0.14, line([0, 1800], [0.14, 300]), 0.8, (t) => exp(-t * 28)); strike(o, 0.002, [[180, 0.16, 1], [420, 0.08, 0.5]], 0.5, 0.5); cackle(o, 0.17, 420, 0.75); return room(o, 0.14); }
  });
  function finish(o, peak) { let m = 0; for (const v of o) m = max(m, abs(v)); const k = m ? peak / m : 0, n = o.length, e = min(n, 900); for (let i = 0; i < n; i++) o[i] *= k * min(1, (n - i) / e); return o; }
  // Loudness against each other: small taps stay small
  const LOUD = { 'jump-wind': 0.32, 'jump-go': 0.45, 'jump-land': 0.42, 'jump-bell': 0.3, 'jump-fall': 0.3, 'jump-edge': 0.5, 'jump-insert': 0.5, 'jump-count': 0.28, 'jump-over': 0.55, 'jump-phew': 0.6, 'jump-splat': 0.65, hit: 0.85, blast: 0.9, tap: 0.3, tick: 0.16, peep: 0.3, chirp: 0.25, crow: 0.4, moo: 0.4, ribbit: 0.35, snore: 0.3, rustle: 0.3, thock: 0.35, knock: 0.35, plop: 0.35, boing: 0.25, crackle: 0.25, strum: 0.35, sparkle: 0.25, cluck: 0.4, coo: 0.35, whoosh: 0.35, tink: 0.45, ufo: 0.4, beam: 0.35, rocket: 0.3, lock: 0.25, missile: 0.6, thunder: 0.7, boom: 0.65, shot: 0.8 };
  window.caasiSound = {
    rate: SR, names: Object.keys(R),
    make(name, n = 1) { seed = (n * 7919 + name.length * 104729 + name.charCodeAt(0) * 31) >>> 0; for (let i = 0; i < 5; i++) rand(); return finish(R[name](n), LOUD[name] || (name.startsWith('hum-') ? 0.5 : 0.55)); },
    notes(list, n = 1) { seed = n * 7919; return finish(notes(list), min(0.55, max(...list.map((x) => x[4] || 0.15)) * 3.4)); }
  };
})();
