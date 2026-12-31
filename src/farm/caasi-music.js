'use strict';
/* Background music of the farm, played live on six small home-made samples like a 16-bit console: every note is one
   sample at another speed, with an echo behind it. The tunes are our own. By day a walk over the fields, after dark a lullaby,
   and something eerie as long as a UFO is about.
   A tune plays twice, then the farm is quiet for a while. Only in the Kid Edition; parents can switch it off (state.music). */
(function initCaasiMusic() {
  if (window.caasiMusic) return;
  const SR = 32000, TAU = Math.PI * 2, { sin, exp, min, max, floor, random } = Math, C5 = 523.25;
  const LEVEL = 0.2, EERIE = 0.24, REST = [25, 50]; // seconds of quiet between two turns

  // ----- Samples: all made at the pitch of C5 (the bass two octaves lower) -----
  const fill = (n, f) => { const o = new Float32Array(floor(n)); for (let i = 0; i < o.length; i++) o[i] = f(i / SR, i); return o; };
  const wave = (t, f, parts) => parts.reduce((s, a, k) => s + a * sin(TAU * f * (k + 1) * t), 0);
  const cycle = SR / 61; // a pitch whose waves fit into whole samples, so the loop is clean: 61 samples a wave
  const INSTRUMENTS = {
    flute: () => ({ f: cycle, loop: [0, 61 * 40 / SR], data: fill(61 * 40, (t) => wave(t, cycle, [0.8, 0.22, 0.13, 0.03])), attack: 0.045, release: 0.12, vib: 5.2 }),
    strings: () => ({ f: cycle, loop: [0, 61 * 160 / SR], data: fill(61 * 160, (t) => [0, 1, -1].reduce((s, d) => s + wave(t, cycle * (1 + d / 160), [0.3, 0.16, 0.09, 0.05, 0.03]) * (d ? 0.5 : 1), 0) * 0.5), attack: 0.35, release: 0.5 }),
    harp() { const f = C5, N = floor(SR / f), line = new Float32Array(N); let s = 7, lp = 0; for (let i = 0; i < N; i++) { s = (s * 16807) % 2147483647; lp += ((s / 1073741824 - 1) - lp) * 0.5; line[i] = lp; } const mean = line.reduce((a, b) => a + b) / N; let p = 0; return { f: SR / (N + 0.5), attack: 0.002, release: 0.15, data: fill(SR * 1.3, (t) => { const q = (p + 1) % N, v = line[p] - mean; line[p] = mean + ((line[p] + line[q]) / 2 - mean) * 0.9965; p = q; return v * 1.5 * min(1, (1.3 - t) * 8); }) }; },
    marimba: () => ({ f: C5, attack: 0.002, release: 0.1, data: fill(SR * 0.7, (t) => 0.8 * sin(TAU * C5 * t) * exp(-t * 8) + 0.25 * sin(TAU * C5 * 3.93 * t) * exp(-t * 26) + 0.08 * sin(TAU * C5 * 9.2 * t) * exp(-t * 70)) }),
    bass: () => ({ f: C5 / 4, attack: 0.006, release: 0.07, data: fill(SR * 1.4, (t) => wave(t, C5 / 4, [0.8, 0.3, 0.14, 0.06]) * exp(-t * 2.4) * min(1, (1.4 - t) * 6)) }),
    shaker: () => ({ f: C5, attack: 0.012, release: 0.03, data: (() => { let a = 0, b = 0; return fill(SR * 0.09, (t) => { const n = random() * 2 - 1, h = n - a; a = n; b += (h - b) * 0.7; return b * 0.5 * exp(-t * 45); }); })() }),
    block: () => ({ f: C5, attack: 0.001, release: 0.03, data: fill(SR * 0.12, (t) => (sin(TAU * 1050 * t) * 0.6 + sin(TAU * 1720 * t) * 0.25) * exp(-t * 55)) }),
    ghost: () => ({ f: cycle, loop: [0, 61 * 80 / SR], data: (() => { let lp = 0; return fill(61 * 80, (t, i) => { lp += ((random() * 2 - 1) - lp) * 0.3; return wave(t, cycle, [0.85, 0.05, 0.05]) + lp * 0.07 * sin((Math.PI * i) / 4880); }); })(), attack: 0.16, release: 0.4, vib: 5.6, deep: 3.2 }),
    glass: () => ({ f: C5, attack: 0.002, release: 0.3, data: fill(SR * 1.6, (t) => [[1, 0.6, 3], [2.76, 0.22, 6], [5.4, 0.1, 13]].reduce((s, [r, a, d]) => s + a * sin(TAU * C5 * r * t) * exp(-t * d), 0) * min(1, (1.6 - t) * 6)) }),
    kick: () => ({ f: C5, attack: 0.002, release: 0.05, data: fill(SR * 0.22, (t) => sin(TAU * (62 * t - 4 * exp(-t * 26) / 2.6)) * exp(-t * 17)) })
  };

  // ----- Tunes: a note and its length in eighths, `-` is a rest, `|` only helps the eye -----
  const A = 'B4.2 D5.1 G5.3 E5.1 D5.1 | A4.2 B4.1 D5.4 -.1 | G4.2 B4.1 E5.3 D5.1 B4.1 |';
  const DAY = {
    beat: 60 / 98, bar: 8, lead: 'flute', swing: 0.12, drums: true,
    parts: {
      I: { chords: 'G C/G G D', tune: '-.8 | -.8 | -.8 | -.4 -.2 A4.1 B4.1' },
      A: { chords: 'G D/F# Em C G Bm C D', tune: `${A} C5.2 E5.2 D5.1 C5.1 B4.1 A4.1 | B4.2 D5.1 G5.3 A5.1 B5.1 | A5.2 F#5.1 D5.4 -.1 | E5.2 G5.1 E5.1 D5.2 C5.2 | D5.3 E5.1 D5.1 A4.1 -.2` },
      Z: { chords: 'G D/F# Em C G C,D G G', tune: `${A} C5.2 E5.2 G5.2 E5.2 | D5.2 B4.1 D5.3 E5.1 G5.1 | E5.2 C5.2 D5.2 F#5.2 | G5.5 E5.1 D5.1 B4.1 | G4.4 -.4` },
      B: { chords: 'C G Am Em C G Am D', tune: 'E5.1 G5.1 C6.3 B5.1 A5.1 G5.1 | B5.2 G5.1 D5.5 | C5.1 E5.1 A5.3 G5.1 E5.1 C5.1 | B4.2 E5.1 G5.4 -.1 | E5.1 G5.1 C6.3 D6.1 C6.1 A5.1 | B5.3 A5.1 G5.2 D5.2 | C5.2 E5.2 A5.2 G5.2 | F#5.3 E5.1 D5.2 -.2' }
    },
    order: 'IAZBZ'
  };
  const NIGHT = {
    beat: 60 / 70, bar: 6, lead: 'flute', swing: 0, drums: false,
    parts: {
      I: { chords: 'D G D A', tune: '-.6 | -.6 | -.6 | -.6' },
      A: { chords: 'D A/C# Bm G D G Em,A D', tune: 'F#5.3 E5.1 D5.2 | E5.4 A4.2 | D5.3 C#5.1 B4.2 | D5.5 -.1 | F#5.3 G5.1 A5.2 | B5.4 G5.2 | E5.3 F#5.1 E5.2 | D5.5 -.1' },
      B: { chords: 'G D Em Bm G D/F# Em A', tune: 'B5.3 A5.1 G5.2 | A5.4 F#5.2 | G5.3 F#5.1 E5.2 | F#5.4 B4.2 | D5.2 G5.2 B5.2 | A5.4 F#5.2 | G5.2 E5.2 B4.2 | C#5.5 -.1' }
    },
    order: 'IABA'
  };
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const pitch = (s) => { const m = /^([A-G])(#?)(\d)?$/.exec(s); return STEP[m[1]] + (m[2] ? 1 : 0) + 12 * (Number(m[3] || 4) - 5); }; // half tones from C5
  /** A tune as a list of [second, instrument, half tones from C5, seconds, loudness]. */
  function compose(song, turn = 0) {
    const out = [], eighth = song.beat / 2; let bar0 = 0;
    const when = (e) => (e + (e % 2 >= 1 ? song.swing : 0)) * eighth, note = (e, name, p, len, vol) => out.push([when(e), name, p, len * eighth, vol]);
    [...song.order].forEach((id, nth) => {
      const { chords, tune } = song.parts[id], bars = chords.split(' '), full = nth > 1;
      bars.forEach((bar, b) => {
        const list = bar.split(','), span = song.bar / list.length;
        list.forEach((ch, i) => {
          const at = bar0 + b * song.bar + i * span, [name, low] = ch.split('/'), minor = name.endsWith('m'), root = pitch(name.replace('m', '')), third = root + (minor ? 3 : 4), fifth = root + 7;
          const deep = pitch(low || name.replace('m', '')) - 24, floorOf = (p) => (p < -29 ? p + 12 : p), up = (p) => (p < -7 ? p + 12 : p); // hands stay close together
          const hand = [root, third, fifth].map(up).sort((x, y) => x - y), arp = song.bar === 6 ? [0, 1, 2, 3, 2, 1] : [0, 2, 1, 2, 3, 2, 1, 2];
          for (let e = 0; e < span; e++) { const k = arp[e]; note(at + e, song.drums && full && e % 2 ? 'marimba' : 'harp', k === 3 ? hand[0] + 12 : hand[k], 2.2, e ? 0.17 : 0.22); }
          note(at, 'bass', floorOf(deep), song.bar === 6 ? 4 : 3, 0.42);
          if (song.drums && span === 8) { note(at + 4, 'bass', floorOf(root - 24 + (b % 2 ? 0 : 7) - (b % 2 ? 0 : 12)), 2.5, 0.3); if (b % 2) note(at + 7, 'bass', floorOf(deep), 1, 0.22); }
          if (id !== 'I') hand.forEach((p) => note(at, 'strings', p, span * 0.96, 0.05));
        });
        if (song.drums && id !== 'I') { const at = bar0 + b * song.bar; for (let e = 0; e < 8; e++) note(at + e, 'shaker', 0, 1, e % 2 ? 0.16 : 0.08); note(at, 'kick', 0, 1, 0.3); note(at + 4, 'kick', 0, 1, 0.2); if (full) { note(at + 2, 'block', 0, 1, 0.07); note(at + 6, 'block', b % 4 === 3 ? 5 : 0, 1, 0.09); } }
      });
      let at = bar0; tune.split(/[\s|]+/).filter(Boolean).forEach((x) => {
        const [n, l] = x.split('.'), len = Number(l);
        if (n !== '-') { const p = pitch(n); note(at, id === 'B' && song.drums && turn % 2 ? 'marimba' : song.lead, p, len * 0.94, 0.27); if (id === 'B' || (id === 'Z' && nth > 2)) note(at, 'harp', p - 12, len, 0.1); }
        at += len;
      });
      bar0 += bars.length * song.bar;
    });
    return { notes: out.sort((x, y) => x[0] - y[0]), length: bar0 * eighth };
  }

  /** The UFO: a running bass and heartbeats, a low drone that slips into chords from far away, glass drops, and a lonely whistle. */
  const WEIRD = {
    beat: 60 / 138, chords: ['Em', 'Cm', 'Em', 'A#m', 'Am', 'B'], // two bars each
    tune: 'B5.6 -.2 | C6.3 B5.5 | G5.6 -.2 | G#5.3 G5.2 D#5.3 | E5.3 F#5.1 G5.4 | B5.7 -.1 | A#5.5 C#6.3 | F5.7 -.1 | E5.3 A5.5 | G#5.6 -.2 | F#5.3 D#5.5 | B4.7 -.1'
  };
  function eerie(turn = 0) {
    const out = [], e8 = WEIRD.beat / 2, note = (e, name, p, len, vol) => out.push([e * e8, name, p, len * e8, vol]), from = turn ? 0 : 16; // the first time two bars without the whistle
    const bars = (at, ch) => {
      const minor = ch.endsWith('m'), root = pitch(ch.replace('m', '')), low = root > 5 ? root - 12 : root, third = root + (minor ? 3 : 4), hand = [root, third, root + 7].map((p) => (p > 0 ? p - 12 : p));
      const deep = low - 24 < -29 ? low - 12 : low - 24; hand.forEach((p) => note(at, 'strings', p, 15.6, 0.09));
      for (let e = 0; e < 16; e++) { note(at + e, 'bass', deep + (e % 8 === 6 ? 12 : 0), 0.9, e % 4 ? 0.2 : 0.38); note(at + e, 'shaker', 0, 1, e % 2 ? 0.12 : 0.05); } // it runs
      for (const e of [0, 1, 6, 8, 9, 14]) note(at + e, 'kick', 0, 1, e % 8 ? 0.26 : 0.42);
      for (let e = 0; e < 16; e++) if (e % 8 !== 3) { const p = hand[[0, 2, 1, 2, 0, 1, 2, 1][e % 8]]; note(at + e, 'glass', p + (p < -5 ? 24 : 12), 1.6, e % 8 === 5 ? 0.15 : 0.08); }
    };
    if (!turn) bars(0, WEIRD.chords[0]); WEIRD.chords.forEach((ch, i) => bars(from + i * 16, ch));
    let at = from; WEIRD.tune.split(/[\s|]+/).forEach((x) => { const [n, l] = x.split('.'), len = Number(l); if (n !== '-') note(at, 'ghost', pitch(n), len * 0.95, 0.3); at += len; });
    const up = [0, 3, 0, 5][turn % 4]; out.forEach((x) => { if (!['kick', 'shaker'].includes(x[1])) x[2] += up; }); // higher every other time
    return { notes: out.sort((x, y) => x[0] - y[0]), length: at * e8 };
  }
  const NAMES = ['day', 'night', 'ufo'], tuneOf = (kind, n) => (Number(kind) === 2 ? eerie(n) : compose(Number(kind) ? NIGHT : DAY, n));

  // ----- Player -----
  const kits = new WeakMap(); // the samples and the echo of an audio context
  function kit(ctx, to) {
    let k = kits.get(ctx); if (k) return k;
    const out = ctx.createGain(), dry = ctx.createGain(), echo = ctx.createDelay(1), back = ctx.createGain(), dull = ctx.createBiquadFilter(), wet = ctx.createGain();
    out.gain.value = 0; echo.delayTime.value = 0.23; back.gain.value = 0.32; wet.gain.value = 0.26; dull.type = 'lowpass'; dull.frequency.value = 2600;
    dry.connect(out); dry.connect(echo); echo.connect(dull); dull.connect(back); back.connect(echo); dull.connect(wet); wet.connect(out); out.connect(to);
    kits.set(ctx, k = { out, dry, wet, back, made: {} }); return k;
  }
  function sound(ctx, k, [, name, half, sec, vol], at) {
    let m = k.made[name]; if (!m) { m = k.made[name] = INSTRUMENTS[name](); m.buffer = ctx.createBuffer(1, m.data.length, SR); m.buffer.getChannelData(0).set(m.data); }
    const src = ctx.createBufferSource(), g = ctx.createGain(), speed = (C5 * 2 ** (half / 12)) / m.f, end = at + max(sec, m.attack + 0.02);
    src.buffer = m.buffer; src.playbackRate.value = speed; if (m.loop) { src.loop = true; [src.loopStart, src.loopEnd] = m.loop; }
    g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol, at + m.attack); g.gain.setValueAtTime(vol, end); g.gain.linearRampToValueAtTime(0.0001, end + m.release);
    if (m.vib && sec > 0.5) for (let t = at + 0.3, i = 0; t < end; t += 0.048, i++) src.playbackRate.linearRampToValueAtTime(speed * (1 + sin(i * 0.048 * TAU * m.vib) * 0.0055 * (m.deep || 1)), t); // long notes sing
    src.connect(g); g.connect(k.dry); src.start(at); src.stop(end + m.release + 0.02);
    return src;
  }
  let now = null, restUntil = 0, turn = 0, was = 0;
  const wanted = () => window.CAASI_APP_EDITION === 'kid' && typeof state !== 'undefined' && state.mode === 'child' && state.music !== false && !(window.caasiTalk && caasiTalk.open) && !(window.caasiJump && caasiJump.open) && !document.hidden && !document.documentElement.classList.contains('booting');
  const dark = () => { const s = window.caasiSky && window.caasiSky.current(); return s ? s.alt < -4 : false; };
  function level(ctx, k, v, sec) { const g = k.out.gain; g.cancelScheduledValues(ctx.currentTime); g.setTargetAtTime(v, ctx.currentTime, sec / 3); }
  function stop(ctx, k, rest = 1.5) { if (!now) return; now.live.forEach((s) => { try { s.stop(ctx.currentTime + 0.5); } catch (e) { /* over already */ } }); level(ctx, k, 0, 0.4); now = null; restUntil = ctx.currentTime + rest; }
  function tick() {
    const ctx = AudioEngine.ctx; if (!ctx || ctx.state !== 'running') return;
    if (!AudioEngine.bus) { AudioEngine.bus = ctx.createGain(); AudioEngine.bus.connect(ctx.destination); } // shares the bus, so a hit silences the music for a moment
    const k = kit(ctx, AudioEngine.bus), t = ctx.currentTime, ufo = Boolean(window.ufoHere && window.ufoHere()), kind = ufo ? 2 : dark() ? 1 : 0;
    if (!wanted()) { stop(ctx, k); return; }
    if (ufo !== (was === 2)) { stop(ctx, k, ufo ? 0.4 : 5); restUntil = t + (ufo ? 0.4 : 5); was = kind; turn = 0; return; } // it is here, or gone: after it a moment of silence
    was = kind; if (now && now.kind !== kind) { stop(ctx, k); return; }
    if (!now) { if (t < restUntil) return; k.wet.gain.value = ufo ? 0.5 : 0.26; k.back.gain.value = ufo ? 0.5 : 0.32; now = { ...tuneOf(kind, turn), kind, from: t + 0.3, i: 0, live: new Set() }; }
    level(ctx, k, ufo ? EERIE : LEVEL, 1);
    while (now.i < now.notes.length && now.from + now.notes[now.i][0] < t + 1.6) {
      const n = now.notes[now.i++], at = now.from + n[0]; if (at < t - 0.05) continue;
      const src = sound(ctx, k, n, max(t, at)), { live } = now; live.add(src); src.onended = () => live.delete(src);
    }
    if (ufo ? t > now.from + now.length - 0.6 : t > now.from + now.length + 1) { turn++; restUntil = t + (ufo || turn % 2 ? 0 : REST[0] + random() * (REST[1] - REST[0])); now = null; }
  }
  setInterval(tick, 500);
  document.addEventListener('visibilitychange', tick);
  window.caasiMusic = {
    compose: tuneOf, get playing() { return now ? NAMES[now.kind] : ''; },
    /** Plays a whole tune into any audio context, for the tests and for listening to it as a file. */
    render(ctx, kind, n = 0) { const k = kit(ctx, ctx.destination), s = tuneOf(kind, n); k.out.gain.value = Number(kind) === 2 ? EERIE : LEVEL; if (Number(kind) === 2) k.wet.gain.value = k.back.gain.value = 0.5; s.notes.forEach((x) => sound(ctx, k, x, x[0])); return s.length; }
  };
})();
