/* Talking Chad. Two rules: he repeats what the kid says in one of his seven voices, and on the phone he answers instead (yes, no, a laugh, a groan, a burp).
   Corn and a fizzy drink have consequences, and he does not like to be poked. Only in the Kid Edition.
   It works without a network, pays no coins and changes nothing in the state.
   What the microphone hears stays in the memory of the device until he has said it: never stored, never sent. */
(function initCaasiTalk() {
  'use strict';
  if (window.caasiTalk) return;
  const L = (zh, en) => (activeLang() === 'en' ? en : zh);
  const { min, max, abs, floor, round, sqrt, random, PI } = Math;
  const clamp = (v, a, b) => max(a, min(b, v)), pick = (l) => l[floor(random() * l.length)];
  const LOOK = 'chad_poly'; // he is a real 3D model (chad/talk3d.js). Without WebGL a still picture of this theme moves instead; 'chad' is the pixel one, also complete
  const MIC_KEY = 'caasi_talk_mic_v1'; // '0' on this device when the kid or a parent switched the microphone off

  // ===== 1. Listening and the voice (no page, no state: also used by the tests) =====
  /** Cuts speech out of a stream of blocks. `floorLevel` follows the noise of the car, so only what is clearly louder counts. */
  function makeEar(rate, { onStart = () => {}, onTake }) {
    const SILENCE = 0.5, LONGEST = 8, SHORTEST = 0.25;
    let before = [], take = null, levels = [], quiet = 0, loud = 0, floorLevel = 0.006, first = [];
    const seconds = (list) => list.reduce((n, b) => n + b.length, 0) / rate;
    const reset = () => { before = []; take = null; levels = []; quiet = loud = 0; };
    return {
      reset, get level() { return floorLevel; },
      hear(block) {
        let sum = 0; for (let i = 0; i < block.length; i++) sum += block[i] * block[i];
        const rms = sqrt(sum / block.length), sec = block.length / rate, limit = max(0.014, floorLevel * 2.6);
        if (first) { // how loud is it here? Without this the road itself would count as speech
          first.push(rms); if (first.length * sec >= 0.4) { floorLevel = max(0.003, first.sort((a, b) => a - b)[first.length >> 1]); first = null; }
          return;
        }
        if (!take) {
          before.push(block); while (seconds(before) > 0.3) before.shift();
          loud = rms > limit ? loud + sec : 0;
          if (loud < 0.07) { floorLevel += (rms - floorLevel) * min(1, sec * (rms < floorLevel ? 1.5 : 0.7)); return; }
          take = before; before = []; levels = []; quiet = 0; onStart();
          return;
        }
        take.push(block); levels.push(rms); quiet = rms < limit * 0.6 ? quiet + sec : 0;
        const long = seconds(take) >= LONGEST; if (quiet < SILENCE && !long) return;
        // Eight seconds without a pause is a song or the road: that is the new silence. The even road is nothing to repeat, of a song he takes the end
        if (long) {
          const order = [...levels].sort((a, b) => a - b), usual = order[floor(order.length * 0.4)]; floorLevel = max(floorLevel, usual);
          if (usual > order[floor(order.length * 0.9)] * 0.6) { reset(); onTake(null); return; }
          while (seconds(take) > 3) take.shift();
        }
        const whole = new Float32Array(take.reduce((n, b) => n + b.length, 0)); let at = 0; take.forEach((b) => { whole.set(b, at); at += b.length; });
        const cut = whole.subarray(0, max(0, whole.length - floor(max(0, quiet - 0.12) * rate))), spoken = seconds(take) - quiet - 0.3;
        reset(); onTake(spoken >= SHORTEST ? cut : null);
      }
    };
  }
  /** Makes speech longer without changing its pitch (overlapping grains, each laid where it fits best). Played faster or slower afterwards, only the pitch has changed. */
  function stretch(x, k, rate) {
    const N = floor(rate * 0.04) & ~1, H = N / 2, S = floor(rate * 0.008), frames = max(1, floor((x.length - N - S) / (H / k))), out = new Float32Array(frames * H + N);
    if (x.length < N + S * 2) return x;
    const win = new Float32Array(N); for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * PI * i) / N);
    let prev = 0;
    for (let m = 0; m < frames; m++) {
      const goal = floor((m * H) / k); let from = goal;
      if (m) { let best = -Infinity; for (let d = -S; d <= S; d += 2) { const a = goal + d, b = prev + H; if (a < 0 || a + N > x.length || b + H > x.length) continue; let c = 0, e = 1e-6; for (let i = 0; i < H; i += 4) { c += x[a + i] * x[b + i]; e += x[a + i] * x[a + i]; } const fit = c / sqrt(e); if (fit > best) { best = fit; from = a; } } }
      for (let i = 0; i < N && from + i < x.length; i++) out[m * H + i] += x[from + i] * win[i];
      prev = from;
    }
    return out;
  }
  /** As loud as the other sounds, but noise is not blown up without end. */
  function even(x) { let peak = 0; for (const v of x) peak = max(peak, abs(v)); const g = min(12, 0.75 / (peak || 1)); return x.map((v) => v * g); }
  /** How far the beak is open, every 30 ms. */
  function lips(data, rate) {
    const n = floor(rate * 0.03), out = []; let top = 1e-4;
    for (let i = 0; i < data.length; i += n) { let s = 0; const e = min(data.length, i + n); for (let j = i; j < e; j += 2) s += data[j] * data[j]; const v = sqrt((2 * s) / (e - i)); out.push(v); top = max(top, v); }
    return out.map((v) => min(1, (v / top) * 1.25));
  }
  /* His voices, from low and scary to high and friendly. `speed` moves the pitch and the size of the throat together, `keep` makes up for the lost or won time.
     wob: [times per second, depth] the pitch trembles; drop: it sinks towards the end; growl: [times per second, depth] the cords rattle; drive: distorted;
     air: whispered part; low / high: cut above / below; twin: a second, slightly different voice; hall: echo; before / after: a noise of his own */
  const VOICES = [
    { id: 'giant', speed: 0.56, keep: 0.78, growl: [31, 0.35], drive: 2, low: 2600, twin: 0.97, hall: 0.35 },
    { id: 'zombie', speed: 0.66, keep: 0.88, wob: [1.7, 0.07], drop: 0.2, growl: [47, 0.65], drive: 2.5, air: 0.35, low: 2300, hall: 0.22, before: 'chad-zombie' },
    { id: 'gollum', speed: 0.93, keep: 1.12, wob: [7, 0.03], growl: [78, 0.85], drive: 3, air: 0.45, high: 480, hall: 0.12, after: 'chad-gollum' },
    { id: 'grandpa', speed: 0.76, keep: 1.02, wob: [6.2, 0.05], growl: [24, 0.3], air: 0.25, high: 300, low: 3200, after: 'chad-cough' },
    { id: 'chicken', speed: 1.45, keep: 1.25 },
    { id: 'mermaid', speed: 1.24, keep: 1.55, wob: [5.2, 0.035], air: 0.12, high: 260, twin: 1.007, hall: 0.6, after: 'chad-bubbles' },
    { id: 'mouse', speed: 1.95, keep: 1.7, wob: [11, 0.02], high: 500 }
  ];
  /** Speech in one of his voices, to be played as it is. `extra(name)` returns the samples of a noise of his own. */
  function dress(data, rate, v, extra = () => null) {
    const x = stretch(even(data), v.keep, rate), [wobRate, wob] = v.wob || [0, 0], [growlRate, growl] = v.growl || [0, 0], TAU = 2 * PI;
    const ring = v.hall ? floor(rate * 0.5) : 0, y = new Float32Array(floor(x.length / (v.speed * (1 - wob) * (1 - (v.drop || 0)))) + ring + 2);
    const lp = 1 - Math.exp((-TAU * (v.low || 9000)) / rate), hp = 1 - Math.exp((-TAU * (v.high || 60)) / rate), hiss = 1 - Math.exp((-TAU * 1800) / rate);
    let p = 0, n = 0, turn = 0, jit = 1, env = 0, l1 = 0, l2 = 0, h1 = 0, ns = 0;
    const at = (q) => { const i = floor(q); return i + 1 < x.length ? x[i] + (x[i + 1] - x[i]) * (q - i) : 0; };
    while (p < x.length - 1 && n < y.length - ring) {
      let s = at(p); if (v.twin) s = s * 0.62 + at(max(0, p * v.twin - rate * 0.012 * (v.twin > 1 ? 2 : 0))) * (v.twin > 1 ? 0.5 : 0);
      if (growl) { turn += (growlRate * jit) / rate; if (turn >= 1) { turn -= 1; jit = 0.75 + random() * 0.5; } s *= 1 - growl * (0.5 + 0.5 * Math.cos(TAU * turn)); }
      env += (abs(s) - env) * (abs(s) > env ? 0.02 : 0.0012);
      if (v.air) { const z = random() * 2 - 1; ns += (z - ns) * hiss; s += (z - ns) * env * v.air; }
      if (v.drive) s = Math.tanh(s * v.drive) / Math.tanh(v.drive);
      l1 += (s - l1) * lp; l2 += (l1 - l2) * lp; h1 += (l2 - h1) * hp; y[n] = l2 - h1;
      p += v.speed * (1 + wob * Math.sin((TAU * wobRate * n) / rate)) * (1 - (v.drop || 0) * (p / x.length)); n++;
    }
    let out = y.subarray(0, n + ring);
    if (ring) for (const [sec, g] of [[0.031, 0.5], [0.053, 0.42], [0.089, 0.34], [0.137, 0.24]]) { const d = floor(sec * rate); for (let i = d; i < out.length; i++) out[i] += out[i - d] * g * v.hall; }
    out = even(out);
    const parts = [v.before && extra(v.before), out, v.after && extra(v.after)].filter(Boolean), all = new Float32Array(parts.reduce((s, a) => s + a.length, 0)); let to = 0;
    parts.forEach((a) => { all.set(a, to); to += a.length; }); return all;
  }
  let bag = [], latest = null;
  /** A voice by chance, but all of them have their turn and none comes twice in a row */
  function nextVoice() {
    if (!bag.length) { bag = [...VOICES]; for (let i = bag.length - 1; i > 0; i--) { const j = floor(random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } if (bag[bag.length - 1] === latest) bag.reverse(); }
    return (latest = bag.pop());
  }
  window.caasiTalk = { open: false, makeEar, stretch, dress, VOICES, nextVoice };
  if (window.CAASI_APP_EDITION !== 'kid') return;

  // ===== 2. The page =====
  const icon = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    phone: icon('<path d="M9 6l8-2 5 11-5 4c2 5 6 9 11 11l4-5 11 5-2 8c-1 3-3 4-6 4C19 41 7 29 5 13c0-3 1-6 4-7z" fill="#E5383B"/><path d="M9 6l8-2 5 11-5 4z" fill="#FF6B62"/><path d="M28 30l4-5 11 5-2 8z" fill="#B82A30"/>'),
    corn: icon('<path d="M24 3c7 3 10 11 9 20l-4 15H19l-4-15C14 14 17 6 24 3z" fill="#FFC93A"/><path d="M24 3c7 3 10 11 9 20l-4 15h-5z" fill="#F0AE1C"/><path d="M17 12h14M15 19h18M16 26h16M20 6v24M28 6v24" stroke="#D98F10" stroke-width="1.500"/><path d="M9 20c1 13 6 22 15 25-1-9-6-19-15-25z" fill="#7CC65A"/><path d="M39 20c-1 13-6 22-15 25 1-9 6-19 15-25z" fill="#559C3B"/>'),
    drink: icon('<path d="M27 15l3-12 7-1" fill="none" stroke="#4FB4E8" stroke-width="3.500"/><path d="M10 17h28l-4 28H14z" fill="#E5383B"/><path d="M24 17h14l-4 28H24z" fill="#C22C32"/><path d="M12 26h24l-1 8H13z" fill="#fff"/><path d="M8 12h32v6H8z" fill="#FFFAF0"/>'),
    mic: icon('<rect x="16" y="4" width="16" height="25" rx="8" fill="#6B7280"/><path d="M24 4a8 8 0 018 8v9a8 8 0 01-8 8z" fill="#4B5563"/><path d="M10 22c0 18 28 18 28 0M24 36v8M16 44h16" fill="none" stroke="#2B2430" stroke-width="3.500"/>'),
    close: icon('<path d="M12 12l24 24M36 12L12 36" stroke="#2B2430" stroke-width="6" stroke-linecap="round"/>')
  };
  const box = document.createElement('dialog'); box.className = 'talk-dialog'; box.id = 'talk-dialog';
  box.innerHTML = `<div class="talk-room"></div><button type="button" data-talk="mic">${ICONS.mic}</button><button type="button" data-talk="close">${ICONS.close}</button>
    <div class="talk-bar">${['corn', 'phone', 'drink'].map((id) => `<button type="button" data-talk="${id}">${ICONS[id]}</button>`).join('')}</div>`;
  document.body.appendChild(box);
  const room = box.querySelector('.talk-room'), button = (id) => box.querySelector(`[data-talk="${id}"]`);
  const entry = document.createElement('button'); entry.type = 'button'; entry.id = 'talk-btn'; entry.className = 'stage-pill h-10 px-3 rounded-2xl text-xl whitespace-nowrap active:scale-95 transition-transform';
  entry.innerHTML = '<span aria-hidden="true">🐔🎤</span>';
  document.getElementById('kid-lang-btn').before(entry);
  const now = () => performance.now(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function label() {
    box.setAttribute('aria-label', L('会说话的 Chad', 'Talking Chad'));
    [['corn', '吃玉米', 'Corn'], ['phone', '打电话', 'Phone'], ['drink', '喝汽水', 'Fizzy drink'], ['close', '关闭', 'Close']].forEach(([id, zh, en]) => button(id).setAttribute('aria-label', L(zh, en)));
    entry.setAttribute('aria-label', L('会说话的 Chad', 'Talking Chad'));
  }

  // ===== 3. Chad. Both kinds answer to the same calls: mouth, act, listen, phone, hit, destroy =====
  const look = () => THEMES[LOOK] || THEMES.chad_poly || THEMES.chad || THEMES.nintendo;
  /** As he looks on the farm: his form, today's hat and his outfit */
  function wears() {
    const th = look(), p = state.profile, own = THEMES[p.activeTheme], same = own && own.forms.length === th.forms.length ? own.id : th.id; // both Chad themes grow through the same forms
    return { form: getDisplayTier(same) - 1, hat: (window.caasiSky && window.caasiSky.hat()) || '', outfit: p.outfit && (p.outfits || []).includes(p.outfit) ? p.outfit : '' };
  }
  let chad = null;
  async function build() {
    const mine = run; let made = null;
    try { if (LOOK === 'chad_poly') { const { mount } = await import(new URL('./chad/talk3d.js', document.baseURI).href); if (mine !== run || !box.open) return; made = mount(room, wears()); } } catch (e) { console.warn('talk3d', e); room.innerHTML = ''; }
    if (mine !== run || !box.open) { if (made) made.destroy(); return; }
    chad = made || still(); chad.phone(calling);
    if (made) made.lost.then(() => { if (chad === made) { made.destroy(); chad = still(); chad.phone(calling); } });
  }
  /** Without WebGL: the picture of his form, with an open beak drawn on top at the place given by `beaks` in theme.json */
  function still() {
    const BEAKS = {
      chad: '<path shape-rendering="crispEdges" d="M2 0h16v8h-2v4h-4v4H8v-4H4V8H2z" fill="#4B2A14"/><path shape-rendering="crispEdges" d="M4 0h12v8h-2v2H6V8H4z" fill="#5E1220"/><path shape-rendering="crispEdges" d="M6 10h8v2h-2v2H8v-2H6z" fill="#E08A1E"/><path shape-rendering="crispEdges" d="M8 6h4v4H8z" fill="#E8483C"/>',
      chad_poly: '<path d="M1 0h18L10 16z" fill="#E8891C"/><path d="M3 0h14l-7 11z" fill="#5E1220"/><path d="M6.500 5.500Q10 3 13.500 5.500L10 11z" fill="#F0605A"/>'
    };
    const MOVES = {
      yes: [['none', 'translateY(4%) scaleY(0.9)', 'none', 'translateY(4%) scaleY(0.9)', 'none'], 800], no: [['none', 'rotate(-9deg)', 'rotate(9deg)', 'rotate(-9deg)', 'rotate(7deg)', 'none'], 900],
      laugh: [['none', 'translateY(-4%) rotate(-4deg)', 'rotate(4deg)', 'translateY(-4%) rotate(-4deg)', 'rotate(4deg)', 'none'], 1200], ugh: [['none', 'scale(1.07, 0.84) rotate(-3deg)', 'scale(1.07, 0.84) rotate(-3deg)', 'none'], 1100],
      ouch: [['none', 'translateX(-7%) rotate(-13deg)', 'translateX(5%) rotate(8deg)', 'none'], 420], hop: [['scaleY(0.88)', 'translateY(-20%) scaleY(1.06)', 'scaleY(0.9)', 'none'], 520], fall: [['none', 'rotate(86deg)', 'rotate(86deg)', 'rotate(86deg)', 'rotate(86deg)', 'none'], 3400],
      eat: [['none', 'scaleY(0.95)', 'none', 'scaleY(0.95)', 'none', 'scaleY(0.95)', 'none'], 1600], drink: [['none', 'rotate(-10deg)', 'rotate(-10deg)', 'none'], 1700], burp: [['none', 'scale(1.1, 0.88)', 'scale(0.94, 1.1)', 'none'], 900]
    };
    MOVES.hello = MOVES.yes; MOVES.toot = MOVES.hop; const SIGNS = { eat: '🌽', drink: '🥤', burp: '💨', toot: '💨', fall: '💫' };
    const th = look(), w = wears(), form = th.forms[w.form] || th.forms[0], src = (w.outfit && (th.outfits || {})[w.outfit]) || (form.hats || {})[w.hat] || form.img, mark = (th.beaks || {})[src.replace(/^.*\/|\?.*$/g, '')];
    room.innerHTML = `<div class="talk-flat ${th.id === 'chad' ? 'is-pixel' : ''}"><div><img src="${src}" alt="" draggable="false">${mark ? `<svg viewBox="0 0 20 16" preserveAspectRatio="none" style="left:${(mark[0] - mark[2] / 2) * 100}%;top:${mark[1] * 100}%;width:${mark[2] * 100}%" aria-hidden="true">${BEAKS[th.id] || ''}</svg>` : ''}</div><b aria-hidden="true"></b></div>`;
    room.style.backgroundImage = `url("${th.stageImg}")`;
    const all = room.firstChild, bird = all.firstChild, beak = bird.querySelector('svg'), sign = all.lastChild; let phone = false, timer = 0;
    return {
      mouth(v) { if (beak) beak.style.transform = `scaleY(${v > 0.08 ? 0.25 + v * 0.95 : 0})`; }, listen(on) { bird.style.rotate = on ? '-5deg' : ''; },
      phone(on) { phone = on; sign.textContent = on ? '📞' : ''; },
      act(n) { const [list, duration] = MOVES[n]; bird.getAnimations().forEach((a) => a.cancel()); bird.animate(list.map((transform) => ({ transform })), { duration, easing: 'ease-in-out' }); if (SIGNS[n]) { sign.textContent = SIGNS[n]; clearTimeout(timer); timer = setTimeout(() => { sign.textContent = phone ? '📞' : ''; }, duration); } },
      hit(x, y) { const r = bird.getBoundingClientRect(), at = (y - r.top) / r.height; return x < r.left || x > r.right || at < 0.2 || at > 1 ? '' : at < 0.68 ? 'head' : at < 0.88 ? 'belly' : 'feet'; },
      destroy() { clearTimeout(timer); room.innerHTML = ''; room.style.backgroundImage = ''; }
    };
  }

  // ===== 4. His voice: one sound at a time, and the beak follows it. While he makes a noise he does not listen, or he would answer himself. =====
  let speaking = null, deafUntil = 0, busyUntil = 0, calling = false, run = 0; // run: a new number for every act, so an old one stops
  function hush() { if (speaking) { speaking.src.onended = null; try { speaking.src.stop(); } catch (e) { /* over already */ } speaking = null; } }
  function utter(buffer, mouth = true) {
    const { ctx } = AudioEngine; if (!ctx) return 0;
    hush(); const src = ctx.createBufferSource(); src.buffer = buffer; src.connect(ctx.destination); src.start();
    const mine = speaking = { src, from: ctx.currentTime, lips: mouth ? lips(buffer.getChannelData(0), buffer.sampleRate) : null };
    src.onended = () => { if (speaking === mine) speaking = null; };
    const ms = buffer.duration * 1000; deafUntil = max(deafUntil, now() + ms + 250); if (ear) ear.reset(); if (chad) chad.listen(false);
    return ms;
  }
  const sound = (name, mouth = true) => (window.caasiSound && AudioEngine.ensure() ? utter(AudioEngine.buffer(name), mouth) : 0);
  /** Any speech, the kid's or his own words, comes out in one of his voices */
  function speech(data) {
    const { ctx } = AudioEngine, rate = ctx.sampleRate, noise = (name) => { if (!window.caasiSound || random() < 0.3) return null; const b = AudioEngine.buffer(name), d = b.getChannelData(0), k = b.sampleRate / rate; return Float32Array.from({ length: floor(d.length / k) - 1 }, (_, i) => { const q = i * k, a = floor(q); return d[a] + (d[a + 1] - d[a]) * (q - a); }); };
    const y = dress(data, rate, window.caasiTalk.force || nextVoice(), noise), buf = ctx.createBuffer(1, y.length, rate); buf.getChannelData(0).set(y); return buf;
  }
  const words = {}; // real words, made once with a speech engine (chad/voice)
  async function learn() { for (const w of ['yes', 'no', 'hello']) if (!words[w]) try { const raw = await (await fetch(`./chad/voice/${w}.wav`)).arrayBuffer(); words[w] = (await AudioEngine.ctx.decodeAudioData(raw)).getChannelData(0); } catch (e) { console.warn('voice', w, e); } }
  const say = (w) => (words[w] ? utter(speech(words[w])) : sound('cluck'));
  function tick() {
    if (!box.open) return; requestAnimationFrame(tick);
    if (chad) chad.mouth((speaking && speaking.lips && speaking.lips[floor((AudioEngine.ctx.currentTime - speaking.from) / 0.03)]) || 0);
  }

  // ===== 5. The microphone =====
  let mic = null, ear = null, asking = 0;
  const micWanted = () => { try { return localStorage.getItem(MIC_KEY) !== '0'; } catch (e) { return true; } };
  function showMic() { const on = Boolean(mic), b = button('mic'); b.classList.toggle('is-off', !on); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? L('麦克风开着，点一下关掉', 'Microphone on, tap to switch off') : L('麦克风关着，点一下打开', 'Microphone off, tap to switch on')); }
  function stopMic() {
    asking++; ear = null; if (chad) chad.listen(false);
    if (mic) { mic.nodes.forEach((n) => n.disconnect()); mic.proc.onaudioprocess = null; mic.stream.getTracks().forEach((t) => { t.onended = null; t.stop(); }); mic = null; }
    showMic();
  }
  async function startMic() {
    if (mic || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showMic(); return; }
    const mine = ++asking; let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
      if (mine !== asking || !box.open || document.hidden) { stream.getTracks().forEach((t) => t.stop()); return; }
      const ctx = AudioEngine.ensure(); if (ctx.state !== 'running') ctx.resume().catch(() => {}); // iOS stops the sound while it asks
      const src = ctx.createMediaStreamSource(stream), cut = ctx.createBiquadFilter(), proc = ctx.createScriptProcessor(2048, 1, 1), mute = ctx.createGain();
      cut.type = 'highpass'; cut.frequency.value = 160; mute.gain.value = 0; // the rumble of the road
      src.connect(cut); cut.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
      ear = makeEar(ctx.sampleRate, { onStart: () => { if (chad) chad.listen(true); }, onTake: heard });
      proc.onaudioprocess = (e) => { if (!ear) return; if (now() < max(deafUntil, busyUntil)) { ear.reset(); return; } ear.hear(new Float32Array(e.inputBuffer.getChannelData(0))); };
      mic = { stream, proc, nodes: [src, cut, proc, mute] }; stream.getTracks().forEach((t) => { t.onended = stopMic; }); deafUntil = max(deafUntil, now() + 500);
    } catch (e) { if (stream) stream.getTracks().forEach((t) => t.stop()); if (mine === asking) ear = null; }
    showMic();
  }
  function heard(take) {
    if (chad) chad.listen(false); if (!take || !box.open) return;
    if (calling) answer(); else utter(speech(take));
  }

  // ===== 6. What he does =====
  /** Starts an act; the answer tells whether nothing else has begun since. */
  function act(ms) { const mine = ++run; busyUntil = now() + ms; if (chad) chad.listen(false); return () => mine === run && box.open; }
  const show = (name) => { if (chad) chad.act(name); };
  function call(on) { calling = on; if (chad) chad.phone(on); button('phone').setAttribute('aria-pressed', on); }
  const ANSWERS = ['yes', 'yes', 'yes', 'no', 'no', 'no', 'laugh', 'laugh', 'ugh', 'ugh', 'burp']; let last = '', same = 0;
  async function answer() {
    const alone = act(2500); await wait(250); if (!alone()) return;
    let a = pick(ANSWERS); if (a === last && ++same > 1) a = pick(ANSWERS.filter((x) => x !== last)); if (a !== last) { last = a; same = 0; }
    show(a); if (a === 'burp') await wait(330); if (!alone()) return; busyUntil = now() + (a === 'yes' || a === 'no' ? say(a) : sound(`chad-${a}`)) + 200;
  }
  async function phone() {
    if (calling) { act(300); call(false); sound('thock', false); return; }
    const alone = act(2300); sound('chad-ring', false); Juice.vibrate([60, 40, 60]); await wait(1000); if (!alone()) return;
    call(true); await wait(350); if (!alone()) return; show('hello'); busyUntil = now() + say('hello') + 150;
  }
  async function eat() {
    call(false); const alone = act(4600); show('eat'); await wait(300); if (!alone()) return; sound('chad-munch', false);
    await wait(1900); if (!alone()) return; show('toot'); await wait(420); if (!alone()) return; sound('chad-toot', false); Juice.vibrate(80);
  }
  async function drink() {
    call(false); const alone = act(3700); show('drink'); await wait(350); if (!alone()) return; sound('chad-gulp', false);
    await wait(1750); if (!alone()) return; show('burp'); await wait(350); if (!alone()) return; sound('chad-burp'); Juice.vibrate(80);
  }
  let pokes = [], down = 0; // down: until then he lies on the ground
  async function poke(where) {
    if (now() < down) return; Juice.vibrate(15);
    if (calling) { if (now() > busyUntil) answer(); return; } // without a microphone a tap is the question
    pokes = [...pokes.filter((t) => now() - t < 2600), now()];
    if (pokes.length >= 6) {
      pokes = []; const alone = act(3700); down = now() + 3600; show('fall'); sound('squawk'); await wait(450); if (!alone()) return; sound('thock', false); Juice.vibrate(120); return;
    }
    act(300); const [move, noise] = { head: ['ouch', pick(['squawk', 'error'])], belly: ['laugh', 'chad-laugh'], feet: ['hop', 'boing'] }[where]; show(move); sound(noise, where !== 'feet');
  }

  // ===== 7. Open and close =====
  function open() {
    if (box.open) return;
    window.caasiTalk.open = true; AudioEngine.ensure(); AudioEngine.tap(); pokes = []; down = busyUntil = 0; deafUntil = now() + 1200; // the music fades out first
    label(); box.showModal(); call(false); showMic(); build(); tick(); learn();
    AudioEngine.prepare(['chad-laugh/1', 'chad-laugh/2', 'chad-burp/1', 'chad-ring/1', 'squawk/1', ...['chad-zombie', 'chad-gollum', 'chad-cough', 'chad-bubbles'].flatMap((n) => [1, 2, 3].map((i) => `${n}/${i}`))]);
    if (micWanted()) startMic();
  }
  label(); entry.addEventListener('click', open);
  box.addEventListener('close', () => { run++; window.caasiTalk.open = false; stopMic(); hush(); if (chad) { chad.destroy(); chad = null; } room.innerHTML = ''; });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-talk]'); if (!b) return; const what = b.dataset.talk;
    if (what === 'close') { AudioEngine.tap(); box.close(); return; }
    if (what === 'mic') { const on = !mic; try { localStorage.setItem(MIC_KEY, on ? '1' : '0'); } catch (err) { /* only for this time */ } if (on) startMic(); else stopMic(); return; }
    if (now() > down) ({ phone, corn: eat, drink })[what]();
  });
  room.addEventListener('pointerdown', (e) => { const where = chad && chad.hit(e.clientX, e.clientY); if (where) poke(where); });
  // Leaving the app gives the microphone back at once
  document.addEventListener('visibilitychange', () => { if (!box.open) return; if (document.hidden) { stopMic(); hush(); } else { AudioEngine.ensure(); if (micWanted()) startMic(); } });
})();
