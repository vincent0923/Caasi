'use strict';
/* The jumping game: hold, let go, and Chad hops to the next tile. The longer the hold, the further he flies. Only in the Kid Edition.
   A game costs PRICE coins. Tiles with a coin over them pay once, by their kind; now and then there is a present with an outfit in it. He falls: the game is over, the coins stay.
   The figure and the jump are chad/jump3d.js, this file has the coins, the sounds and the buttons.
   Ledger: L-JMP-2-… (paid), …-WIN (all coins of one game in one entry), …-BOX<n> (a present, `box` lands in the chest like those of the UFO). */
(function initCaasiJump() {
  if (window.caasiJump) return;
  const PRICE = 10, PRESENT = 0.01, RUN = 'caasi_jump_run_v1_', BEST_KEY = 'caasi_jump_best_v1';
  /** The 20 kinds: what they pay and how often they come. Those that pay more are rarer and a little smaller. */
  const KINDS = [
    ['hay', 5, 9], ['crate', 5, 9], ['grass', 5, 9], ['milk', 5, 9], ['barrel', 5, 9], ['stump', 10, 6], ['pumpkin', 10, 6], ['cheese', 10, 6], ['melon', 10, 6], ['drum', 15, 5],
    ['blocks', 15, 5], ['burger', 20, 4], ['cake', 20, 4], ['mushroom', 25, 4], ['cube', 30, 3], ['donut', 40, 2], ['nest', 50, 1.5], ['barn', 60, 1.2], ['gem', 75, 0.8], ['gold', 100, 0.5]
  ].map(([id, pays, often]) => ({ id, pays, often, small: 1 - Math.min(0.2, pays / 400) }));
  const PAYS = Object.fromEntries(KINDS.map((k) => [k.id, k.pays]));
  window.caasiJump = { open: false, KINDS, PRICE };
  if (window.CAASI_APP_EDITION !== 'kid') return;

  const L = (zh, en) => (activeLang() === 'en' ? en : zh), { random, max, min, floor } = Math;
  const icon = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`, COIN = '<img src="./c-coin.svg" alt="">';
  const ICONS = {
    entry: icon('<path d="M4 31l11-6 11 6-11 6z" fill="#8EDB62"/><path d="M4 31l11 6v9L4 40z" fill="#8A5A3A"/><path d="M26 31l-11 6v9l11-6z" fill="#A87148"/><path d="M27 21l9-5 9 5-9 5z" fill="#FFE27A"/><path d="M27 21l9 5v9l-9-5z" fill="#E0A21E"/><path d="M45 21l-9 5v9l9-5z" fill="#FFC93A"/><path d="M14 20Q18 3 34 12" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 5.500" stroke-linecap="round"/><path d="M8 27c-3-9 0-15 6-15s9 6 6 15z" fill="#FFD65C"/><path d="M11 12l2-5 2 3 2-3 1 6z" fill="#F0493E"/><path d="M19 18l6 2-6 2z" fill="#F58A2C"/><circle cx="16.500" cy="17.500" r="1.500" fill="#2B2430"/>'),
    play: icon('<path d="M13 6l28 18-28 18z" fill="currentColor"/>'), close: icon('<path d="M12 12l24 24M36 12L12 36" stroke="#2B2430" stroke-width="6" stroke-linecap="round"/>'),
    cup: icon('<path d="M14 5h20v13a10 10 0 01-20 0z" fill="#FFC53A"/><path d="M24 5h10v13a10 10 0 01-10 10z" fill="#EFA51F"/><path d="M14 9H6c0 8 3 12 9 12M34 9h8c0 8-3 12-9 12" fill="none" stroke="#EFA51F" stroke-width="3.500"/><path d="M21 27h6v9h-6zM14 36h20v7H14z" fill="#C97F14"/>'),
    foot: icon('<path d="M24 6v24M24 30L9 41M24 30l15 11M24 30v13" fill="none" stroke="#F58A2C" stroke-width="6" stroke-linecap="round"/>'),
    present: icon('<path d="M7 20h34v24H7z" fill="#8B5CF6"/><path d="M4 13h40v9H4z" fill="#A78BFA"/><path d="M20 13h8v31h-8z" fill="#FFD34D"/><path d="M24 13C12 13 10 3 17 3c4 0 7 6 7 10zm0 0c12 0 14-10 7-10-4 0-7 6-7 10z" fill="#FFE27A"/>'),
    hand: icon('<path d="M10 9c0-6 8-6 8 0v14l15 3c5 1 6 4 6 8l-2 12H17L6 32c-3-4 1-7 4-5z" fill="#fff" stroke="#3A3550" stroke-width="2.500" stroke-linejoin="round"/>')
  };
  const box = document.createElement('dialog'); box.className = 'jump-dialog'; box.id = 'jump-dialog';
  box.innerHTML = `<div class="jump-room"></div><div class="jump-score" role="status"></div><div class="jump-hand" hidden aria-hidden="true">${ICONS.hand}</div>
    <div class="jump-card" hidden><div class="jump-won"></div><button type="button" id="jump-start"></button></div><button type="button" class="jump-close">${ICONS.close}</button>`;
  document.body.appendChild(box);
  const $ = (q) => box.querySelector(q), room = $('.jump-room'), score = $('.jump-score'), card = $('.jump-card'), start = $('#jump-start'), won = $('.jump-won'), hand = $('.jump-hand');
  const entry = document.createElement('button'); entry.type = 'button'; entry.id = 'jump-btn'; entry.className = 'stage-pill h-10 px-3 rounded-2xl active:scale-95 transition-transform'; entry.innerHTML = ICONS.entry; entry.firstChild.style.cssText = 'width:30px;height:30px';
  document.getElementById('kid-lang-btn').before(entry);

  // ===== 1. Coins =====
  /* Only tiles with a coin over them pay. How many there are follows a budget, so that in the long run the game takes a little more than it gives:
     PAYOUT per game on ordinary tiles, and BIG per game on the rare tiles of 40 and more. What was not won stays in the budget of the next games, what was won
     above it is held back later. One game can still go either way. A better player gets no more in total: his coins are spread over more tiles. */
  const PAYOUT = 8.4, BIG = 1, SKILL_KEY = 'caasi_jump_skill_v1', GAME = /^L-JMP-2-/; // the games of v90 were far too generous and do not count
  const allowed = () => Number(state.jumpCap ?? 200) > 0, coins = () => Number(state.profile.currentPoints) || 0;
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }, write = (key, v) => { try { if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* only for this time */ } };
  const skill = () => max(1, (read(SKILL_KEY) || {})[state.activeKidId] || 4); // tiles he reaches per game, on average
  /** What this game may pay on ordinary tiles. Read from the ledger, so all his devices agree. */
  function budget() {
    let left = 0; state.ledger.forEach((l) => { if (!l || !GAME.test(l.id)) return; if (/-WIN$/.test(l.id)) left -= (Number(l.points) || 0) - (Number(l.big) || 0); else if (l.type === 'spend') left += PAYOUT; });
    return PAYOUT + min(60, left);
  }
  let game = null; // { id, kid, coins, big (of these from tiles of 40 and more), budget, laid, jumps, boxes }
  /** Pays for the game. The coins won are noted on the device after every jump and booked once at the end, or at the next start if the app was closed. */
  function pay() {
    if (coins() < PRICE) return null;
    game = { id: uid('L-JMP-2-'), kid: state.activeKidId, coins: 0, big: 0, budget: budget(), laid: 0, jumps: 0, boxes: 0 };
    state.profile.currentPoints = coins() - PRICE; state.ledger.unshift({ id: game.id, type: 'spend', title: '🐔 Jumping game', points: -PRICE, note: '', time: stamp() }); write(RUN + game.kid, game); saveState(true); renderShell();
    return game;
  }
  function settle(g) {
    if (!g || g.kid !== state.activeKidId) return; const id = `${g.id}-WIN`; write(RUN + g.kid, null);
    if (!g.counted) { g.counted = true; write(SKILL_KEY, { ...read(SKILL_KEY), [g.kid]: skill() * 0.85 + (g.jumps || 0) * 0.15 }); }
    if (!(g.coins > 0) || state.ledger.some((l) => l && l.id === id)) return;
    state.profile.currentPoints = coins() + g.coins; state.ledger.unshift({ id, type: 'earn', title: '🐔 Jumping game: coins found', points: g.coins, big: g.big || 0, note: '', time: stamp() });
    saveState(true); renderShell();
  }
  function win(pays) { game.coins += pays; if (pays >= 40) game.big += pays; write(RUN + game.kid, game); }
  const pick = (list) => { let r = random() * list.reduce((s, k) => s + k.often, 0); return list.find((x) => (r -= x.often) < 0) || list[0]; }, mean = (list) => list.reduce((s, k) => s + k.pays * k.often, 0) / list.reduce((s, k) => s + k.often, 0);
  const DEAR = KINDS.filter((k) => k.pays >= 40), CHEAP = KINDS.filter((k) => k.pays < 40);
  let lastKind = '';
  /** Which tile comes next, and whether it `pays` */
  function next(n) {
    const other = (list) => list.filter((k) => k.id !== lastKind), use = (k, pays) => { lastKind = k.id; return { id: k.id, small: k.small, pays }; };
    const forced = n && window.caasiJump.force && window.caasiJump.force.shift(); if (forced) return use(KINDS.find((k) => k.id === forced) || { id: forced }, PAYS[forced] || 0); // for tests
    if (n === 0) { lastKind = 'grass'; return { id: 'grass' }; }
    if (!game) return use(pick(other(CHEAP.map((k) => ({ ...k, often: 1 })))), 0);
    if (n > 2 && random() < PRESENT && window.prizesLeft().length) return { id: 'gift', small: 0.9 };
    if (random() < BIG / mean(DEAR) / skill()) { const k = pick(DEAR); return use(k, k.pays); } // these never stand there without a coin
    const left = game.budget - game.laid, fits = other(CHEAP).filter((k) => k.pays <= max(5, left + 10));
    if (left > 0 && random() < min(0.95, left / mean(fits) / max(1, skill() * 0.5))) { const k = pick(fits); game.laid += k.pays; return use(k, k.pays); }
    return use(pick(other(CHEAP.map((k) => ({ ...k, often: 1 })))), 0);
  }
  function present() {
    const left = window.prizesLeft(); if (!left.length) return false;
    game.boxes++; state.ledger.unshift({ id: `${game.id}-BOX${game.boxes}`, type: 'earn', title: '🎁 Found in the jumping game', points: 0, box: left[floor(random() * left.length)], note: '', time: stamp() }); saveState(true); return true;
  }

  Object.assign(window.caasiJump, { pay, settle, next, win, budget });

  // ===== 2. Sound and touch =====
  let winding = null;
  function sound(name, speed = 1, volume = 1) {
    if (!window.caasiSound || !AudioEngine.ensure()) return null;
    const { ctx } = AudioEngine, src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = AudioEngine.buffer(name); src.playbackRate.value = speed; g.gain.value = volume; src.connect(g); g.connect(ctx.destination); src.start(); return { src, g };
  }
  function unwind() { if (!winding) return; const { ctx } = AudioEngine, { src, g } = winding; winding = null; g.gain.setTargetAtTime(0, ctx.currentTime, 0.012); src.stop(ctx.currentTime + 0.08); }
  // iPhones know no vibrate(), but a switch that flips gives a small tick. iPads have no motor at all: there the picture shakes and squashes instead.
  const flip = document.createElement('label'); flip.setAttribute('aria-hidden', 'true'); flip.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden'; flip.innerHTML = '<input type="checkbox" switch tabindex="-1">'; box.appendChild(flip); flip.addEventListener('click', (e) => e.stopPropagation());
  const buzz = (p) => { if (typeof navigator.vibrate === 'function') Juice.vibrate(p); else flip.click(); };
  const SCALE = [1, 1.122, 1.26, 1.498, 1.682, 2]; // a scale on which every step fits
  function pop(html, kind = '') { const [x, y] = play.head(), r = box.getBoundingClientRect(), el = document.createElement('div'); el.className = `jump-pop ${kind}`; el.innerHTML = html; el.style.left = `${min(r.width - 100, max(100, x - r.left))}px`; el.style.top = `${max(90, y - r.top)}px`; box.appendChild(el); setTimeout(() => el.remove(), 1100); }

  // ===== 3. The game =====
  let play = null, jumps = 0, run = 0;
  function showScore() { score.innerHTML = !game ? '' : `${COIN}${game.coins}${game.boxes ? ICONS.present : ''}`; score.classList.remove('is-up'); void score.offsetWidth; if (jumps) score.classList.add('is-up'); }
  function on(what, d) {
    if (!game) return;
    if (what === 'tick') { if (typeof navigator.vibrate === 'function') Juice.vibrate(4 + Math.round(d.power * 10)); return; }
    if (what === 'jump') { unwind(); sound('jump-go', 1.15 - d.power * 0.35); buzz(10); hand.hidden = true; return; }
    if (what === 'back') { sound('jump-land', 1.1, 0.7); buzz(12); return; }
    if (what === 'oops') { sound('jump-fall'); return; }
    if (what === 'fall') { buzz(25); return; }
    if (what === 'splat') { sound('jump-splat'); buzz([90, 40, 60]); over(); return; }
    game.jumps = ++jumps; const k = d.perfect ? min(5, d.streak - 1) : 0;
    sound('jump-land', 0.92 + random() * 0.16); buzz(d.perfect ? [14, 30, 24] : 14); if (d.perfect) sound('jump-bell', SCALE[k]);
    const best = read(BEST_KEY) || {}; if (jumps > (best[game.kid] || 0)) { game.best = true; write(BEST_KEY, { ...best, [game.kid]: jumps }); }
    if (d.id === 'gift') {
      if (present()) { play.burst('gift'); AudioEngine.fanfare(); buzz([40, 40, 40, 40, 140]); pop(ICONS.present.replace('<svg', '<svg width="90" height="90"'), 'is-big'); }
    } else if (d.pays) {
      const { pays } = d; win(pays); play.burst(pays); pop(`+${pays}${COIN}`, pays >= 50 ? 'is-big' : '');
      setTimeout(() => sound('coin', 1 + min(0.3, pays / 300), pays >= 20 ? 1 : 0.6), 70); if (pays >= 30) setTimeout(() => sound('sparkle'), 160); if (pays >= 60) { setTimeout(() => AudioEngine.fanfare(), 260); buzz([30, 30, 30, 30, 90]); }
    } else if (d.perfect) pop('★', 'is-star');
    showScore();
  }
  function showCard(ended) {
    const can = coins() >= PRICE;
    start.innerHTML = `${ICONS.play}<span>${PRICE}</span>${COIN}`; start.disabled = !can || !play; start.setAttribute('aria-label', L(`开始，${PRICE} 分`, `Play, ${PRICE} coins`));
    const best = (read(BEST_KEY) || {})[state.activeKidId] || 0;
    won.innerHTML = ended ? `${`<span>${COIN}+${game.coins}</span>`}${game.boxes ? `<span>${ICONS.present}</span>` : ''}<span>${ICONS.foot}${jumps}</span><span class="${game.best ? 'is-best' : ''}">${ICONS.cup}${best}</span>` : best ? `<span>${ICONS.cup}${best}</span>` : '';
    card.classList.toggle('is-over', ended); card.hidden = false;
  }
  function over() {
    const mine = run, g = game; settle(g);
    setTimeout(() => { if (mine !== run || !box.open) return; showCard(true); if (g.best && jumps > 2) sound('sparkle'); else if (g.coins) sound('coin'); }, 900);
  }
  function begin() {
    if (!play || card.hidden) return; if (!pay()) { AudioEngine.error(); showCard(false); return; }
    run++; jumps = 0; card.hidden = true; play.start(); showScore(); hand.hidden = Boolean((read(BEST_KEY) || {})[state.activeKidId] > 2); sound('cluck');
  }
  /** As he looks on the farm: his form, today's hat and his outfit */
  const wears = () => { const p = state.profile, th = THEMES.chad_poly || THEMES.chad, own = THEMES[p.activeTheme]; return { form: th ? getDisplayTier(own && own.forms.length === th.forms.length ? own.id : th.id) - 1 : 8, hat: (window.caasiSky && window.caasiSky.hat()) || '', outfit: p.outfit && (p.outfits || []).includes(p.outfit) ? p.outfit : '' }; };
  async function build() {
    const mine = ++run; let made = null;
    try { const { mount } = await import(new URL('./chad/jump3d.js', document.baseURI).href); if (mine !== run || !box.open) return; made = mount(room, { ...wears(), next, on }); } catch (e) { console.warn('jump3d', e); }
    if (!made) { AudioEngine.error(); box.close(); return; } // no 3D on this device; nothing has been paid yet
    play = window.caasiJump.play = made; made.lost.then(() => { if (play === made) box.close(); }); showCard(false);
  }
  function open() {
    if (box.open || !allowed()) return;
    window.caasiJump.open = true; AudioEngine.ensure(); AudioEngine.tap(); settle(read(RUN + state.activeKidId)); game = null; jumps = 0; showScore(); card.hidden = hand.hidden = true;
    box.setAttribute('aria-label', L('Chad 跳一跳', 'Jumping game')); $('.jump-close').setAttribute('aria-label', L('关闭', 'Close')); box.showModal(); build();
    AudioEngine.prepare(['jump-wind/1', 'jump-go', 'jump-land/1', 'jump-land/2', 'jump-land/3', 'jump-bell', 'jump-splat', 'jump-fall', 'sparkle', 'coin'].flatMap((n) => (n.includes('/') ? [n] : [1, 2, 3].map((i) => `${n}/${i}`))));
  }
  box.addEventListener('close', () => { run++; unwind(); settle(game); game = null; window.caasiJump.open = false; if (play) play.destroy(); play = window.caasiJump.play = null; box.querySelectorAll('.jump-pop').forEach((x) => x.remove()); });
  entry.addEventListener('click', open); $('.jump-close').addEventListener('click', () => { AudioEngine.tap(); box.close(); }); start.addEventListener('click', begin);
  // Hold and let go, anywhere on the picture. The time comes from the events, so a slow frame does not spoil a jump.
  let finger = null; const when = (e) => (e.timeStamp > 0 && Math.abs(performance.now() - e.timeStamp) < 2000 ? e.timeStamp : performance.now());
  function press(id, t) { if (finger !== null || !play || !play.press(t)) return; finger = id; unwind(); winding = sound('jump-wind/1'); buzz(10); }
  function release(id, t) { if (finger !== id) return; finger = null; unwind(); if (play) play.release(t); }
  function drop() { finger = null; unwind(); if (play) play.cancel(); }
  room.addEventListener('pointerdown', (e) => { if (e.button) return; try { room.setPointerCapture(e.pointerId); } catch (err) { /* a made-up event */ } press(e.pointerId, when(e)); });
  room.addEventListener('pointerup', (e) => release(e.pointerId, when(e))); room.addEventListener('pointercancel', (e) => { if (finger === e.pointerId) drop(); });
  box.addEventListener('contextmenu', (e) => e.preventDefault());
  box.addEventListener('keydown', (e) => { if (e.code === 'Space' && !card.contains(e.target)) { e.preventDefault(); if (!e.repeat) press('key', when(e)); } }); box.addEventListener('keyup', (e) => { if (e.code === 'Space') release('key', when(e)); });
  document.addEventListener('visibilitychange', () => { if (box.open && document.hidden) drop(); });

  const label = () => { entry.setAttribute('aria-label', L('Chad 跳一跳', 'Jumping game')); entry.classList.toggle('hidden', !allowed()); };
  const baseRender = window.renderShell; window.renderShell = function (...args) { const res = baseRender.apply(this, args); label(); return res; };
  label(); setTimeout(() => { if (!box.open) settle(read(RUN + state.activeKidId)); }, 4000); // the app was closed in the middle of a game
})();
