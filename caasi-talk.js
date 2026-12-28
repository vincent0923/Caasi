/* Talking Chad: he says what the kid says in his own voice, answers the phone, eats, drinks, mixes potions and hates to be poked.
   Only in the Kid Edition. It works without a network, pays no coins and changes nothing in the state.
   What the microphone hears stays in the memory of the device until he has said it: never stored, never sent. */
(function initCaasiTalk() {
  'use strict';
  if (window.caasiTalk) return;
  const L = (zh, en) => (activeLang() === 'en' ? en : zh);
  const { min, max, abs, floor, round, sqrt, random, PI } = Math;
  const clamp = (v, a, b) => max(a, min(b, v)), pick = (l) => l[floor(random() * l.length)];
  const LOOK = 'chad_poly'; // his style on this page, whatever theme the kid has chosen. 'chad' is the pixel one, also complete
  const MIC_KEY = 'caasi_talk_mic_v1'; // '0' on this device when the kid or a parent switched the microphone off

  // ===== 1. Listening and the voice (no page, no state: also used by the tests) =====
  /** Cuts speech out of a stream of blocks. `floorLevel` follows the noise of the car, so only what is clearly louder counts. */
  function makeEar(rate, { onStart = () => {}, onTake }) {
    const SILENCE = 0.6, LONGEST = 8, SHORTEST = 0.25;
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
        // Eight seconds without a pause is a song or the road. Nobody can repeat that: it is reported as long, and the usual level is the new silence
        if (long) { floorLevel = max(floorLevel, levels.sort((a, b) => a - b)[floor(levels.length * 0.4)]); reset(); onTake(null, true); return; }
        const whole = new Float32Array(take.reduce((n, b) => n + b.length, 0)); let at = 0; take.forEach((b) => { whole.set(b, at); at += b.length; });
        const cut = whole.subarray(0, max(0, whole.length - floor(max(0, quiet - 0.12) * rate))), spoken = seconds(take) - quiet - 0.3;
        reset(); onTake(spoken >= SHORTEST ? cut : null);
      }
    };
  }
  /** Makes speech longer without changing its pitch (overlapping grains, each laid where it fits best). Played faster it becomes a small bird. */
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
  window.caasiTalk = { open: false, makeEar, stretch };
  if (window.CAASI_APP_EDITION !== 'kid') return;

  // ===== 2. The page =====
  const box = document.createElement('dialog'); box.className = 'talk-dialog'; box.id = 'talk-dialog';
  box.innerHTML = `<div class="talk-stage"><div class="talk-top"><button type="button" data-talk="mic"><span aria-hidden="true">🎤</span></button><button type="button" data-talk="close"><span aria-hidden="true">✕</span></button></div>
    <div class="talk-room"><div class="talk-chad"><div class="talk-tint"><div class="talk-body"><img alt="" draggable="false"><svg class="talk-beak" viewBox="0 0 20 16" preserveAspectRatio="none" aria-hidden="true"></svg></div></div><span class="talk-prop" aria-hidden="true"></span></div></div>
    <div class="talk-bar"></div></div>`;
  document.body.appendChild(box);
  const $ = (s) => box.querySelector(s), room = $('.talk-room'), chad = $('.talk-chad'), tint = $('.talk-tint'), body = $('.talk-body'), pic = $('img'), beak = $('.talk-beak'), prop = $('.talk-prop'), bar = $('.talk-bar'), micBtn = $('[data-talk="mic"]');
  const entry = document.createElement('button'); entry.type = 'button'; entry.id = 'talk-btn'; entry.className = 'stage-pill h-10 px-3 rounded-2xl text-xl whitespace-nowrap active:scale-95 transition-transform';
  entry.innerHTML = '<span aria-hidden="true">🐔🎤</span>';
  document.getElementById('kid-lang-btn').before(entry);

  const TOOLS = [['phone', '📞', '打电话', 'Phone'], ['corn', '🌽', '吃玉米', 'Corn'], ['drink', '🥤', '喝汽水', 'Fizzy drink'], ['beans', '🫘', '吃豆子', 'Beans'], ['lab', '🧪', '调药水', 'Potions'], ['paper', '📰', '看报纸', 'Newspaper']];
  const POTIONS = [['r', '#EF4444', '红', 'Red'], ['y', '#FACC15', '黄', 'Yellow'], ['g', '#22C55E', '绿', 'Green'], ['b', '#3B82F6', '蓝', 'Blue'], ['p', '#A855F7', '紫', 'Purple']];
  let mode = 'play', poured = [], idleAt = 0, busyUntil = 0, pokes = [], voicePitch = 1, frame = 0, run = 0; // run: a new number for every act, so an old one stops
  const now = () => performance.now(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
  function drawBar() {
    const lab = mode === 'lab';
    bar.innerHTML = lab ? `${POTIONS.map(([id, c, zh, en]) => `<button type="button" data-potion="${id}" aria-label="${L(zh, en)}" aria-pressed="${poured.includes(id)}"><svg viewBox="0 0 24 32" aria-hidden="true"><path d="M8 2h8v9l6 13c1 3-1 6-4 6H6c-3 0-5-3-4-6l6-13z" fill="#fff" stroke="#2B1E18" stroke-width="2"/><path d="M6.500 17h11l3 7.500c.6 2-.5 3.500-2.500 3.500H6c-2 0-3.100-1.500-2.500-3.500z" fill="${c}"/><path d="M7 2h10" stroke="#2B1E18" stroke-width="3"/></svg></button>`).join('')}<button type="button" data-talk="lab" aria-label="${L('返回', 'Back')}"><span aria-hidden="true">↩</span></button>`
      : TOOLS.map(([id, icon, zh, en]) => `<button type="button" data-talk="${id}" aria-label="${L(zh, en)}" aria-pressed="${mode === id}"><span aria-hidden="true">${icon}</span></button>`).join('');
    box.setAttribute('aria-label', L('会说话的 Chad', 'Talking Chad')); $('[data-talk="close"]').setAttribute('aria-label', L('关闭', 'Close'));
  }
  function setMode(m) { mode = m; poured = []; hold(m === 'phone' ? '📞' : m === 'paper' ? '📰' : '', m); drawBar(); }
  function hold(icon, cls = '') { prop.textContent = icon; prop.className = `talk-prop ${cls ? `is-${cls}` : ''}`; }

  // Chad as he looks now. The empty border of the picture is cut off, so he stands on the ground and fills the room.
  let shape = null;
  const BEAKS = {
    chad: '<path shape-rendering="crispEdges" d="M2 0h16v8h-2v4h-4v4H8v-4H4V8H2z" fill="#4B2A14"/><path shape-rendering="crispEdges" d="M4 0h12v8h-2v2H6V8H4z" fill="#5E1220"/><path shape-rendering="crispEdges" d="M6 10h8v2h-2v2H8v-2H6z" fill="#E08A1E"/><path shape-rendering="crispEdges" d="M8 6h4v4H8z" fill="#E8483C"/>',
    chad_poly: '<path d="M1 0h18L10 16z" fill="#E8891C"/><path d="M3 0h14l-7 11z" fill="#5E1220"/><path d="M6.500 5.500Q10 3 13.500 5.500L10 11z" fill="#F0605A"/>'
  };
  const look = () => THEMES[LOOK] || THEMES.chad_poly || THEMES.chad || THEMES.nintendo;
  function dress() {
    const th = look(), p = state.profile, now = THEMES[p.activeTheme], same = now && now.forms.length === th.forms.length ? now.id : th.id; // both Chad themes grow through the same forms, so he keeps the one chosen there
    const form = th.forms[getDisplayTier(same) - 1] || th.forms[0], hat = form.hats && window.caasiSky && form.hats[window.caasiSky.hat()];
    const src = (p.outfit && (p.outfits || []).includes(p.outfit) && (th.outfits || {})[p.outfit]) || hat || form.img;
    box.querySelector('.talk-stage').style.backgroundImage = `url("${th.stageImg}")`;
    box.classList.toggle('is-pixel', th.id === 'chad'); beak.innerHTML = BEAKS[th.id] || '';
    const mark = (th.beaks || {})[src.replace(/^.*\/|\?.*$/g, '')] || null;
    pic.onload = () => {
      const w = pic.naturalWidth, h = pic.naturalHeight; let x0 = 0, y0 = 0, x1 = w, y1 = h;
      try {
        const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = c.getContext('2d'); g.drawImage(pic, 0, 0);
        const a = g.getImageData(0, 0, w, h).data; x0 = w; y0 = h; x1 = y1 = 0;
        for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (a[(y * w + x) * 4 + 3] > 40) { x0 = min(x0, x); x1 = max(x1, x + 2); y0 = min(y0, y); y1 = max(y1, y + 2); }
        if (x1 <= x0) { x0 = y0 = 0; x1 = w; y1 = h; }
      } catch (e) { /* a picture from elsewhere: use all of it */ }
      shape = { w, h, x0, y0, bw: x1 - x0, bh: y1 - y0, mark }; place();
    };
    if (pic.getAttribute('src') !== src) pic.src = src; else if (pic.complete && pic.naturalWidth) pic.onload();
  }
  function place() {
    if (!shape || !box.open) return;
    const { w, h, x0, y0, bw, bh, mark } = shape, k = min((room.clientWidth * 0.86) / bw, (room.clientHeight * 0.8) / bh), px = (v) => `${v * k}px`;
    Object.assign(chad.style, { width: px(bw), height: px(bh) }); chad.style.setProperty('--lie', px(-bh / 2)); chad.style.setProperty('--up', px(-bw * 0.45)); // so that he lies in the middle, on the ground
    Object.assign(pic.style, { width: px(w), height: px(h), left: px(-x0), top: px(-y0) });
    const [mx, my, mw] = mark || [(x0 + bw / 2) / w, (y0 + bh * 0.35) / h, 0], x = mx * w - x0, y = my * h - y0;
    Object.assign(beak.style, { left: px(x - (mw * w) / 2), top: px(y), width: px(mw * w), height: px(mw * w * 0.95) });
    prop.style.left = px(x); prop.style.top = px(y); prop.style.fontSize = `${clamp(bh * k * 0.3, 56, 170)}px`;
  }
  new ResizeObserver(place).observe(room);

  // ----- Moves -----
  const MOVES = {
    nod: [[{ transform: 'none' }, { transform: 'translateY(4%) scaleY(0.9)' }, { transform: 'none' }, { transform: 'translateY(4%) scaleY(0.9)' }, { transform: 'none' }], 700],
    shake: [[{ transform: 'none' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(9deg)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(7deg)' }, { transform: 'none' }], 800],
    laugh: [[0, 1, 2, 3, 4, 5].flatMap((i) => [{ transform: `translateY(0) rotate(${i % 2 ? 4 : -4}deg)` }, { transform: 'translateY(-4%) scaleY(1.04)' }]).concat({ transform: 'none' }), 1300],
    ugh: [[{ transform: 'none' }, { transform: 'scaleY(0.84) scaleX(1.07) rotate(-3deg)', offset: 0.35 }, { transform: 'scaleY(0.84) scaleX(1.07) rotate(-3deg)', offset: 0.75 }, { transform: 'none' }], 1000],
    ouch: [[{ transform: 'none' }, { transform: 'translateX(-7%) rotate(-13deg)' }, { transform: 'translateX(5%) rotate(8deg)' }, { transform: 'none' }], 420],
    hop: [[{ transform: 'scaleY(0.88)' }, { transform: 'translateY(-20%) scaleY(1.06)' }, { transform: 'scaleY(0.9)' }, { transform: 'none' }], 520],
    fall: [[{ transform: 'none' }, { transform: 'translate(var(--lie), var(--up)) rotate(86deg)', offset: 0.14 }, { transform: 'translate(var(--lie), var(--up)) rotate(80deg)', offset: 0.19 }, { transform: 'translate(var(--lie), var(--up)) rotate(86deg)', offset: 0.24 }, { transform: 'translate(var(--lie), var(--up)) rotate(86deg)', offset: 0.82 }, { transform: 'translateY(-10%) rotate(-8deg)', offset: 0.93 }, { transform: 'none' }], 3400],
    chew: [[0, 1, 2, 3, 4].flatMap(() => [{ transform: 'none' }, { transform: 'scaleY(0.95) scaleX(1.03)' }]).concat({ transform: 'none' }), 1250],
    sip: [[{ transform: 'none' }, { transform: 'rotate(-10deg)', offset: 0.2 }, { transform: 'rotate(-10deg)', offset: 0.85 }, { transform: 'none' }], 1400],
    burp: [[{ transform: 'none' }, { transform: 'scale(1.1, 0.88)' }, { transform: 'scale(0.94, 1.1)' }, { transform: 'scale(1.03, 0.98)' }, { transform: 'none' }], 900]
  };
  let moving = null;
  function move(name) { if (moving) moving.cancel(); const [frames, duration] = MOVES[name]; moving = tint.animate(frames, { duration, easing: 'ease-in-out' }); return duration; }
  function puff(icon, n = 1, spread = 1, at = 0.3) {
    for (let i = 0; i < n; i++) {
      const e = document.createElement('i'); e.className = 'talk-puff'; e.textContent = icon; e.style.left = '50%'; e.style.top = `${at * 100}%`; chad.appendChild(e);
      const a = random() * PI * 2, d = 40 + random() * 110 * spread;
      e.animate([{ transform: 'translate(-50%, -50%) scale(0.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 50}px)) scale(1.1)`, opacity: 0 }], { duration: 900 + random() * 600, easing: 'ease-out' }).onfinish = () => e.remove();
    }
  }

  // ----- His voice: one sound at a time, and the beak follows it. While he makes a noise he does not listen, or he would answer himself. -----
  let speaking = null, deafUntil = 0;
  function hush() { if (speaking) { speaking.src.onended = null; try { speaking.src.stop(); } catch (e) { /* over already */ } speaking = null; } }
  function utter(buffer, speed = 1, { mouth = true, volume = 1 } = {}) {
    const ctx = AudioEngine.ctx; if (!ctx) return 0;
    hush(); const src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = buffer; src.playbackRate.value = speed; g.gain.value = volume; src.connect(g); g.connect(ctx.destination); src.start();
    const mine = speaking = { src, speed, from: ctx.currentTime, lips: mouth ? lips(buffer.getChannelData(0), buffer.sampleRate) : null };
    src.onended = () => { if (speaking === mine) speaking = null; };
    const ms = (buffer.duration / speed) * 1000; deafUntil = max(deafUntil, now() + ms + 250); idleAt = now(); if (ear) ear.reset(); chad.classList.remove('is-listening');
    return ms;
  }
  function sound(name, opt) { if (!window.caasiSound || !AudioEngine.ensure()) return 0; return utter(AudioEngine.buffer(name), name.startsWith('chad-') ? sqrt(voicePitch) : 1, opt); }
  function tick() {
    if (!box.open) { frame = 0; return; }
    frame = requestAnimationFrame(tick);
    let open = 0; if (speaking && speaking.lips) open = speaking.lips[floor(((AudioEngine.ctx.currentTime - speaking.from) * speaking.speed) / 0.03)] || 0;
    beak.style.transform = `scaleY(${open > 0.08 ? 0.25 + open * 0.95 : 0})`; body.style.transform = `scale(${1 - open * 0.02}, ${1 + open * 0.05})`;
    if (mode === 'play' && now() - idleAt > 40000 && now() > busyUntil) { idleAt = now(); setMode('paper'); sound('rustle', { mouth: false }); }
  }

  // ===== 3. The microphone =====
  let mic = null, ear = null, asking = 0;
  const micWanted = () => { try { return localStorage.getItem(MIC_KEY) !== '0'; } catch (e) { return true; } };
  function showMic() { const on = Boolean(mic); micBtn.classList.toggle('is-off', !on); micBtn.setAttribute('aria-pressed', on); micBtn.setAttribute('aria-label', on ? L('麦克风开着，点一下关掉', 'Microphone on, tap to switch off') : L('麦克风关着，点一下打开', 'Microphone off, tap to switch on')); }
  function stopMic() {
    asking++; ear = null; chad.classList.remove('is-listening');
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
      ear = makeEar(ctx.sampleRate, { onStart: () => { idleAt = now(); chad.classList.add('is-listening'); if (mode === 'paper') setMode('play'); }, onTake: heard });
      proc.onaudioprocess = (e) => { if (!ear) return; if (now() < max(deafUntil, busyUntil)) { ear.reset(); return; } ear.hear(new Float32Array(e.inputBuffer.getChannelData(0))); };
      mic = { stream, proc, nodes: [src, cut, proc, mute] }; stream.getTracks().forEach((t) => { t.onended = stopMic; }); deafUntil = max(deafUntil, now() + 700);
    } catch (e) { if (stream) stream.getTracks().forEach((t) => t.stop()); if (mine === asking) ear = null; }
    showMic();
  }
  function heard(take, long) {
    chad.classList.remove('is-listening'); if (!(take || long) || !box.open) return;
    idleAt = now(); if (mode === 'phone') { answer(); return; }
    if (long) { review(); return; }
    const { ctx } = AudioEngine, data = stretch(even(take), 1.25, ctx.sampleRate), buf = ctx.createBuffer(1, data.length, ctx.sampleRate); buf.getChannelData(0).set(data);
    utter(buf, 1.45 * voicePitch);
  }

  // ===== 4. What he does =====
  /** Starts an act; `still()` tells whether nothing else has begun since. */
  function act(ms) { const mine = ++run; busyUntil = now() + ms; idleAt = now(); chad.classList.remove('is-listening'); return () => mine === run && box.open; }
  const ANSWERS = [['chad-yes', 'nod'], ['chad-no', 'shake'], ['chad-laugh', 'laugh'], ['chad-ugh', 'ugh'], ['chad-burp', 'burp']]; let last = '', same = 0, calls = 0;
  async function answer() {
    const still = act(1500); await wait(350); if (!still()) return;
    if (++calls > 4 && random() < 0.12) { setMode('play'); sound('clang', { mouth: false }); move('shake'); return; } // he has had enough and hangs up
    let a = pick(ANSWERS); if (a[0] === 'chad-burp') a = pick(ANSWERS); /* rare, so it stays funny */ if (a[0] === last && ++same > 1) a = pick(ANSWERS.filter((x) => x[0] !== last)); if (a[0] !== last) { last = a[0]; same = 0; }
    busyUntil = now() + sound(a[0]) + 150; move(a[1]); if (a[1] === 'burp') puff('💨', 5, 1.2);
  }
  /** What he thinks of the song on the radio */
  function review() {
    const [name, how, icon] = pick([['chad-burp', 'burp', '💨'], ['chad-toot', 'hop', '💨'], ['chad-laugh', 'laugh', '😂'], ['chad-no', 'shake', '👎'], ['chad-ugh', 'ugh', '😱'], ['cluck', 'laugh', '🎵']]);
    act(1500); busyUntil = now() + sound(name) + 300; move(how); puff(icon, 5, 1.3);
  }
  async function phone() {
    if (mode === 'phone') { act(300); setMode('play'); sound('thock', { mouth: false }); return; }
    setMode('play'); const still = act(2600); calls = 0; hold('📞', 'ringing');
    for (let i = 0; i < 2; i++) { sound('chad-ring', { mouth: false }); Juice.vibrate([60, 40, 60]); await wait(950); if (!still()) return; }
    setMode('phone'); busyUntil = now() + sound('chad-hello'); move('nod');
  }
  async function eat(id) {
    const icon = { corn: '🌽', beans: '🫘', drink: '🥤' }[id]; setMode('play'); const still = act(id === 'corn' ? 2300 : 3600); hold(icon, 'food'); await wait(260); if (!still()) return;
    if (id === 'drink') { sound('chad-gulp', { mouth: false }); move('sip'); } else { sound('chad-munch'); move('chew'); }
    await wait(1350); if (!still()) return; hold('');
    if (id === 'corn') { sound('cluck'); move('hop'); puff('💛', 4); return; }
    await wait(450); if (!still()) return;
    if (id === 'drink') { sound('chad-burp'); move('burp'); puff('💨', 5, 1.2); } else { sound('chad-toot', { mouth: false }); move('hop'); puff('💨', 7, 1.3, 0.8); }
    Juice.vibrate(80);
  }
  function paper() { if (mode === 'paper') { act(300); setMode('play'); sound('rustle', { mouth: false }); return; } act(500); setMode('paper'); sound('rustle', { mouth: false }); }
  let paperTaps = 0;
  function poke(x, y) {
    idleAt = now(); Juice.vibrate(15);
    if (mode === 'phone') { if (now() > busyUntil) answer(); return; } // without a microphone a tap is the question
    if (mode === 'paper') { if (++paperTaps % 3) { sound('grumble'); move('ouch'); } else { act(700); setMode('play'); sound('squawk'); move('ugh'); puff('📰', 5, 1.4); } return; }
    if (mode === 'fallen') return;
    pokes = [...pokes.filter((t) => now() - t < 2600), now()];
    if (pokes.length >= 6) { pokes = []; fall(); return; }
    if (now() < busyUntil && prop.textContent) return; // his beak is full
    act(350);
    if (y > 0.8) { sound('boing', { mouth: false }); move('hop'); } else if (y > 0.5) { sound('chad-laugh'); move('laugh'); } else { sound(pokes.length > 3 ? 'squawk' : pick(['cluck', 'error', 'squawk'])); move('ouch'); if (pokes.length > 3) puff('💢', 1, 0.4, 0.15); }
  }
  async function fall() {
    setMode('play'); const still = act(3400); mode = 'fallen'; setTimeout(() => { if (mode === 'fallen') mode = 'play'; }, 3400); sound('squawk'); move('fall'); await wait(480);
    if (!still()) return; sound('thock', { mouth: false }); puff('💫', 6); Juice.vibrate(120); await wait(900); if (still()) puff('💫', 4);
    await wait(1450); if (still()) sound('chad-ugh');
  }
  // Two potions, ten mixtures: [class, sound, sign, voice]
  const MIX = { by: ['big', 'chad-ugh', '💪', 0.62], ry: ['small', 'peep', '✨', 1.5], gr: ['boom', 'boom', '💥', 1], bg: ['float', 'zip', '🎈', 1.2], br: ['rainbow', 'sparkle', '🌈', 1], gy: ['green', 'ribbit', '🐸', 0.8], bp: ['ice', 'tink', '🧊', 1.1], pr: ['love', 'coo', '💖', 1.1], py: ['flip', 'boing', '💫', 1.3], gp: ['ghost', 'ufo', '👻', 0.8] };
  let effectEnds = 0;
  function clearEffect() { clearTimeout(effectEnds); chad.className = 'talk-chad'; voicePitch = 1; }
  async function pour(id) {
    if (poured.includes(id) || poured.length > 1) return;
    clearEffect(); poured.push(id); drawBar(); const still = act(900); sound('chad-pour', { mouth: false }); hold('🧪', 'food'); if (poured.length < 2) return;
    await wait(850); if (!still()) return;
    const [cls, noise, icon, tone] = MIX[[...poured].sort().join('')]; poured = []; drawBar(); hold(''); busyUntil = now() + 900;
    chad.classList.add(`fx-${cls}`); voicePitch = tone; puff(icon, cls === 'boom' ? 12 : 7, 1.6); sound(noise, { volume: noise === 'ufo' ? 0.6 : 1 }); if (cls === 'boom') { move('fall'); busyUntil = now() + 3400; Juice.vibrate([80, 40, 160]); }
    effectEnds = setTimeout(clearEffect, 12000); // long enough to talk with the new voice
  }

  // ===== 5. Open and close =====
  function open() {
    if (box.open) return;
    window.caasiTalk.open = true; AudioEngine.ensure(); AudioEngine.tap(); clearEffect(); pokes = []; paperTaps = 0; idleAt = now(); busyUntil = 0; deafUntil = now() + 1200; // the music fades out first
    box.showModal(); setMode('play'); showMic(); dress(); place(); if (!frame) tick();
    AudioEngine.prepare(['chad-yes/1', 'chad-no/1', 'chad-laugh/1', 'chad-laugh/2', 'chad-munch/1', 'chad-burp/1', 'chad-ring/1', 'squawk/1']);
    if (micWanted()) startMic();
  }
  // In the car there may be no network, and with another theme nobody else has fetched these pictures: store them while there is one
  let stored = '';
  function store() {
    const th = THEMES[LOOK]; if (!th || stored === th.stageImg || ('serviceWorker' in navigator && !navigator.serviceWorker.controller)) return;
    stored = th.stageImg;
    [th.stageImg, ...th.forms.flatMap((f) => [f.img, ...Object.values(f.hats || {})]), ...Object.values(th.outfits || {})].forEach((src) => { new Image().src = src; });
    const icons = new FontFace('Talk Icons', `url("${th.stageImg.replace(/[^/]+(\?.*)$/, 'icons.woff2$1')}")`); // the signs in the same style
    icons.load().then((f) => document.fonts.add(f)).catch(() => {});
  }
  window.addEventListener('online', () => { stored = ''; });
  setTimeout(store, 4000); setInterval(store, 15000);
  entry.addEventListener('click', open);
  box.addEventListener('close', () => { run++; window.caasiTalk.open = false; stopMic(); hush(); clearEffect(); if (moving) moving.cancel(); mode = 'play'; chad.querySelectorAll('.talk-puff').forEach((e) => e.remove()); });
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.potion) { pour(b.dataset.potion); return; }
    const what = b.dataset.talk;
    if (what === 'close') { AudioEngine.tap(); box.close(); return; }
    if (what === 'mic') { const on = !mic; try { localStorage.setItem(MIC_KEY, on ? '1' : '0'); } catch (err) { /* only for this time */ } if (on) startMic(); else stopMic(); return; }
    if (mode === 'fallen') return;
    if (what === 'phone') phone(); else if (what === 'paper') paper(); else if (what === 'lab') { act(200); sound('tink', { mouth: false }); setMode(mode === 'lab' ? 'play' : 'lab'); } else eat(what);
  });
  chad.addEventListener('pointerdown', (e) => { const r = chad.getBoundingClientRect(); poke((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); });
  // Leaving the app gives the microphone back at once
  document.addEventListener('visibilitychange', () => { if (!box.open) return; if (document.hidden) { stopMic(); hush(); } else { AudioEngine.ensure(); if (micWanted()) startMic(); } });
})();
