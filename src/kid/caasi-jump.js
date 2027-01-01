'use strict';
/* The jumping game: hold, let go, and Chad hops to the next tile. The longer the hold, the further he flies. Only in the Kid Edition.
   A game costs PRICE coins. Tiles with a coin over them pay once, 2 to 100 by chance; now and then there is a present with an outfit in it. He falls: the coins stay, a countdown runs, and another PRICE lets him go on where he was.
   The figure and the jump are chad/jump3d.js, this file has the coins, the sounds and the buttons.
   Ledger: L-JMP-2-… (paid), …-WIN (all coins of one game in one entry), …-BOX<n> (a present, `box` lands in the chest like those of the UFO). */
(function initCaasiJump() {
  if (window.caasiJump) return;
  const PRICE = 10, PRESENT = 0.01, RUN = 'caasi_jump_run_v1_', BEST_KEY = 'caasi_jump_best_v1';
  /** The 20 kinds: the last five are dear, they only come with a big coin (40 and more). Name and how often among its group */
  const KINDS = [
    ...['hay', 'crate', 'grass', 'milk', 'barrel', 'stump', 'pumpkin', 'cheese', 'melon', 'drum', 'blocks', 'burger', 'cake', 'mushroom', 'cube'].map((id) => ({ id, often: 1, small: 0.97 })),
    ...[['donut', 4], ['nest', 3], ['barn', 3], ['gem', 2], ['gold', 2]].map(([id, often]) => ({ id, often, small: 0.87, dear: true }))
  ];
  window.caasiJump = { open: false, KINDS, PRICE };
  if (window.CAASI_APP_EDITION !== 'kid') return;

  const L = (zh, en) => (activeLang() === 'en' ? en : zh), { random, max, min, floor } = Math;
  const icon = (d) => `<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`, COIN = '<img src="./c-coin.svg" alt="">';
  const ICONS = {
    entry: icon('<path d="M11 3h26l3 8-2 9 4 9v17H6V29l4-9-2-9z" fill="#E5383B"/><path d="M37 3l3 8-2 9 4 9v17h-6V29l-3-9 2-9-3-8z" fill="#B3262C"/><path d="M12 5h22l1 5H11z" fill="#FFD34D"/><path d="M12 12h23v14H12z" fill="#1B2340"/><path d="M14 23h5v3h-5zM27 20h6v6h-6z" fill="#7CC65A"/><path d="M19 13h6v2h2v5h-8z" fill="#FFD65C"/><path d="M27 16h3v2h-3z" fill="#F58A2C"/><path d="M20 12h3v1h-3z" fill="#F0493E"/><path d="M9 29h27l3 6H7z" fill="#3A3550"/><path d="M15 33v-5" stroke="#C9CDD8" stroke-width="2.500"/><circle cx="15" cy="26.500" r="3" fill="#FFD34D"/><circle cx="25" cy="32" r="2" fill="#4FB4E8"/><circle cx="31" cy="32" r="2" fill="#7CC65A"/><path d="M18 37h12v7H18z" fill="#5E1A1E"/><path d="M23 38.500h2v4h-2z" fill="#FFD34D"/>'),
    play: icon('<path d="M13 6l28 18-28 18z" fill="currentColor"/>'), close: icon('<path d="M12 12l24 24M36 12L12 36" stroke="#2B2430" stroke-width="6" stroke-linecap="round"/>'),
    cup: icon('<path d="M14 5h20v13a10 10 0 01-20 0z" fill="#FFC53A"/><path d="M24 5h10v13a10 10 0 01-10 10z" fill="#EFA51F"/><path d="M14 9H6c0 8 3 12 9 12M34 9h8c0 8-3 12-9 12" fill="none" stroke="#EFA51F" stroke-width="3.500"/><path d="M21 27h6v9h-6zM14 36h20v7H14z" fill="#C97F14"/>'),
    foot: icon('<path d="M24 6v24M24 30L9 41M24 30l15 11M24 30v13" fill="none" stroke="#F58A2C" stroke-width="6" stroke-linecap="round"/>'),
    present: icon('<path d="M7 20h34v24H7z" fill="#8B5CF6"/><path d="M4 13h40v9H4z" fill="#A78BFA"/><path d="M20 13h8v31h-8z" fill="#FFD34D"/><path d="M24 13C12 13 10 3 17 3c4 0 7 6 7 10zm0 0c12 0 14-10 7-10-4 0-7 6-7 10z" fill="#FFE27A"/>'),
    hand: icon('<path d="M10 9c0-6 8-6 8 0v14l15 3c5 1 6 4 6 8l-2 12H17L6 32c-3-4 1-7 4-5z" fill="#fff" stroke="#3A3550" stroke-width="2.500" stroke-linejoin="round"/>')
  };
  const box = document.createElement('dialog'); box.className = 'jump-dialog'; box.id = 'jump-dialog';
  box.innerHTML = `<div class="jump-room"></div><div class="jump-score" role="status"></div><div class="jump-hand" hidden aria-hidden="true">${ICONS.hand}</div>
    <div class="jump-card" hidden><div class="jump-won"></div><button type="button" id="jump-start"></button></div><div class="jump-arcade" hidden aria-hidden="true"></div><button type="button" class="jump-close">${ICONS.close}</button>`;
  document.body.appendChild(box);
  const $ = (q) => box.querySelector(q), room = $('.jump-room'), score = $('.jump-score'), card = $('.jump-card'), start = $('#jump-start'), won = $('.jump-won'), hand = $('.jump-hand'), arcade = $('.jump-arcade');
  const entry = document.createElement('button'); entry.type = 'button'; entry.id = 'jump-btn'; entry.className = 'stage-pill h-10 px-3 rounded-2xl active:scale-95 transition-transform'; entry.innerHTML = ICONS.entry; entry.firstChild.style.cssText = 'width:30px;height:30px';
  document.getElementById('kid-lang-btn').before(entry);

  // ===== 1. Coins =====
  /* Only tiles with a coin over them pay. How many there are follows a budget of PAYOUT per game paid, so that after some 30 games he is about even.
     A single game is a matter of LUCK: some are poor, some rich. What the past games paid too little or too much is made up for bit by bit (`left / 8`).
     A better player gets no more in total: his coins are spread over more tiles. About COINS come per game, so most are small. */
  const PAYOUT = 9.9, BIG = 2, COINS = 3.3, SKILL_KEY = 'caasi_jump_skill_v1', GAME = /^L-JMP-2-/; // the games of v90 were far too generous and do not count
  const LUCK = [[0.5, 0.25], [0.3, 0.95], [0.2, 2.95]]; // [chance, times the budget], 1 on average
  const allowed = () => Number(state.jumpCap ?? 200) > 0, coins = () => Number(state.profile.currentPoints) || 0;
  const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }, write = (key, v) => { try { if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* only for this time */ } };
  const skill = () => max(1, (read(SKILL_KEY) || {})[state.activeKidId] || 4); // tiles he reaches per game, on average
  /** What this game may pay on ordinary tiles. Read from the ledger, so all his devices agree. */
  function budget() {
    let left = 0; state.ledger.forEach((l) => { if (!l || !GAME.test(l.id)) return; if (/-WIN$/.test(l.id)) left -= Number(l.points) || 0; else if (l.type === 'spend') left += PAYOUT; });
    let r = random(); const luck = (LUCK.find(([p]) => (r -= p) < 0) || LUCK[1])[1]; return max(4, PAYOUT - BIG + max(-60, min(60, left)) / 8) * luck;
  }
  let game = null; // { id, kid, coins, budget, laid, jumps, boxes }
  /** Pays for the game. The coins won are noted on the device after every jump and booked once at the end, or at the next start if the app was closed. */
  function pay() {
    if (coins() < PRICE) return null;
    game = { id: uid('L-JMP-2-'), kid: state.activeKidId, coins: 0, budget: budget(), laid: 0, jumps: 0, boxes: 0 };
    state.profile.currentPoints = coins() - PRICE; state.ledger.unshift({ id: game.id, type: 'spend', title: '🐔 Jumping game', points: -PRICE, note: '', time: stamp() }); write(RUN + game.kid, game); saveState(true); renderShell();
    return game;
  }
  function settle(g) {
    if (!g || g.kid !== state.activeKidId) return; const id = `${g.id}-WIN`; write(RUN + g.kid, null);
    if (!g.counted) { g.counted = true; write(SKILL_KEY, { ...read(SKILL_KEY), [g.kid]: skill() * 0.85 + (g.jumps || 0) * 0.15 }); }
    if (!(g.coins > 0) || state.ledger.some((l) => l && l.id === id)) return;
    state.profile.currentPoints = coins() + g.coins; state.ledger.unshift({ id, type: 'earn', title: '🐔 Jumping game: coins found', points: g.coins, note: '', time: stamp() });
    saveState(true); renderShell();
  }
  function win(pays) { game.coins += pays; write(RUN + game.kid, game); }
  const pick = (list) => { let r = random() * list.reduce((s, k) => s + k.often, 0); return list.find((x) => (r -= x.often) < 0) || list[0]; };
  const DEAR = KINDS.filter((k) => k.dear), CHEAP = KINDS.filter((k) => !k.dear);
  const bigValue = () => 40 + floor(random() * 61); // 70 on average
  /** What an ordinary coin should be worth on average when `left` is still to be given: who only reaches one or two tiles finds better ones */
  const worth = (left) => max((PAYOUT - BIG) / COINS, left / (skill() > 2 ? skill() : 1));
  /** One such coin: mostly 2 or 3, sometimes 4 to 39 (then 10.7 on average) */
  const value = (w) => (w > 10.7 ? max(2, Math.round(w * (0.4 + 1.2 * random()))) : random() < max(0.05, (w - 2.25) / 8.45) ? 4 + floor(36 * random() ** 4) : random() < 0.75 ? 2 : 3);
  let lastKind = '';
  /** Which tile comes next, and whether it `pays` */
  function next(n) {
    const other = (list) => list.filter((k) => k.id !== lastKind), use = (k, pays) => { lastKind = k.id; return { id: k.id, small: k.small, pays }; };
    const forced = n && window.caasiJump.force && window.caasiJump.force.shift(); if (forced) return use({ small: 1, ...KINDS.find((k) => k.id === forced[0]), id: forced[0] }, forced[1] || 0); // for tests: [kind, coins]
    if (n === 0) { lastKind = 'grass'; return { id: 'grass' }; }
    if (!game) return use(pick(other(CHEAP)), 0);
    if (n > 2 && random() < PRESENT && window.prizesLeft().length) return { id: 'gift', small: 0.9 };
    if (random() < BIG / 70 / skill()) return use(pick(DEAR), bigValue());
    const left = game.budget - game.laid, w = worth(left);
    if (left > 0 && random() < min(0.95, left / w / max(1, skill() * 0.5))) { const v = min(100, value(w)); game.laid += v; return use(pick(other(CHEAP)), v); }
    return use(pick(other(CHEAP)), 0);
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
  let play = null, jumps = 0, run = 0, total = 0, gifts = 0, record = false; // total, gifts, jumps and record go on when he continues; `game` is one coin
  function showScore() { score.innerHTML = !game ? '' : `${COIN}${total + game.coins}${gifts + game.boxes ? ICONS.present : ''}`; score.classList.remove('is-up'); void score.offsetWidth; if (jumps) score.classList.add('is-up'); }
  function on(what, d) {
    if (!game) return;
    if (what === 'tick') { if (typeof navigator.vibrate === 'function') Juice.vibrate(4 + Math.round(d.power * 10)); return; }
    if (what === 'jump') { unwind(); sound('jump-go', 1.15 - d.power * 0.35); buzz(10); hand.hidden = true; return; }
    if (what === 'back') { if (d && d.saved) sound('jump-phew'); else sound('jump-land', 1.1, 0.7); buzz(12); return; }
    if (what === 'edge') { sound('jump-edge'); buzz([20, 50, 20, 50, 20, 50, 20]); return; }
    if (what === 'oops') { sound('jump-fall'); return; }
    if (what === 'fall') { buzz(25); return; }
    if (what === 'splat') { sound('jump-splat'); buzz([90, 40, 60]); over(); return; }
    jumps++; game.jumps++; const k = d.perfect ? min(5, d.streak - 1) : 0;
    if (d.saved) { sound('jump-phew'); buzz(20); } else { sound('jump-land', 0.92 + random() * 0.16); buzz(d.perfect ? [14, 30, 24] : 14); } if (d.perfect) sound('jump-bell', SCALE[k]);
    const best = read(BEST_KEY) || {}; if (jumps > (best[game.kid] || 0)) { record = true; write(BEST_KEY, { ...best, [game.kid]: jumps }); }
    if (d.id === 'gift') {
      if (present()) { play.burst('gift'); AudioEngine.fanfare(); buzz([40, 40, 40, 40, 140]); pop(ICONS.present.replace('<svg', '<svg width="90" height="90"'), 'is-big'); }
    } else if (d.pays) {
      const { pays } = d; win(pays); play.burst(pays); pop(`+${pays}${COIN}`, pays >= 50 ? 'is-big' : '');
      setTimeout(() => sound('coin', 1 + min(0.3, pays / 300), pays >= 20 ? 1 : 0.6), 70); if (pays >= 30) setTimeout(() => sound('sparkle'), 160); if (pays >= 60) { setTimeout(() => AudioEngine.fanfare(), 260); buzz([30, 30, 30, 30, 90]); }
    } else if (d.perfect) pop('★', 'is-star');
    showScore();
  }
  /** The button is the coin slot. `what`: start, continue (the countdown runs) or over */
  function showCard(what) {
    const ended = what !== 'start', go = what === 'continue';
    start.innerHTML = `<span>${PRICE}</span>${COIN}<i aria-hidden="true"></i>`; start.disabled = coins() < PRICE || !play; start.setAttribute('aria-label', go ? L(`继续，再投 ${PRICE} 分`, `Continue, ${PRICE} more coins`) : L(`投币开始，${PRICE} 分`, `Insert ${PRICE} coins to play`));
    const best = (read(BEST_KEY) || {})[state.activeKidId] || 0;
    won.innerHTML = ended ? `<span>${COIN}+${total + game.coins}</span>${gifts + game.boxes ? `<span>${ICONS.present}</span>` : ''}<span>${ICONS.foot}${jumps}</span><span class="${record ? 'is-best' : ''}">${ICONS.cup}${best}</span>` : best ? `<span>${ICONS.cup}${best}</span>` : '';
    card.dataset.what = what; card.classList.toggle('is-over', ended); card.hidden = false;
    if (!go) { arcade.className = 'jump-arcade is-insert'; arcade.innerHTML = `<b>${what === 'over' ? 'GAME OVER' : 'INSERT COIN'}</b>`; arcade.hidden = false; }
  }
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  async function over() {
    const mine = run, here = () => mine === run && box.open && !busy; settle(game); await wait(900); if (!here()) return;
    if (record && jumps > 2) sound('sparkle');
    if (coins() >= PRICE) { // as in the arcade: nine, eight, seven ... He goes on where he fell for another coin
      counting = true; showCard('continue'); arcade.className = 'jump-arcade is-count'; arcade.hidden = false;
      for (let n = 9; n >= 0; n--) {
        arcade.innerHTML = `<b>CONTINUE?</b><strong>${n}</strong>`; sound('jump-count/1', n < 4 ? 1.26 : 1); buzz(n < 4 ? 25 : 10);
        for (let t = 0; t < 10 || start.classList.contains('is-holding') || document.hidden; t++) { await wait(100); if (!here()) return; } // a finger on the button or the app in the background: the clock waits
      }
    }
    await giveUp(mine); if (here()) showCard('over');
  }
  /** Not paid again: Chad with a bump and a plaster, a sad trombone and a little tease, as the old machines did. It is he who wants to go on, nobody is called names. */
  async function giveUp(mine) {
    const poor = coins() < PRICE; counting = false; card.hidden = true; play.hurt(); sound('jump-over/1'); buzz([60, 90, 60, 90, 60, 90, 160]);
    const tease = [['就这样走啦？', 'Leaving already?'], ['哎哟…我还能跳！', 'Ouch... I can still jump!'], ['这点包，小意思！', 'Just a tiny bump!'], ['咯…扶我起来！', 'Bok... help me up!']][floor(random() * 4)];
    arcade.className = 'jump-arcade is-hurt'; arcade.hidden = false; arcade.innerHTML = poor ? '' : `<q>${L(...tease)}</q>`;
    for (let t = 0; t < 36; t++) { await wait(100); if (mine !== run || !box.open) return; }
  }
  let counting = false, busy = false; // the coin is on its way
  async function begin() {
    if (!play || card.hidden || busy) return; if (coins() < PRICE) { AudioEngine.error(); showCard('start'); return; }
    const more = card.dataset.what === 'continue', mine = ++run; busy = true; counting = false; card.hidden = true; arcade.hidden = false; arcade.className = 'jump-arcade is-coin';
    arcade.innerHTML = `<div class="jump-door"><em>${more ? 'CONTINUE' : 'INSERT COIN'}</em><div class="jump-slot"><u>${COIN}</u></div><small>${PRICE} C</small></div>`; sound('jump-insert/1');
    await wait(620); if (mine === run) { buzz([20, 60, 35]); arcade.querySelector('.jump-door').classList.add('is-paid'); arcade.querySelector('em').textContent = 'CREDIT 1'; await wait(800); }
    busy = false; if (mine !== run || !box.open || !play) return; // closed before the coin was through: nothing is paid
    arcade.hidden = true; const last = game; if (!pay()) { game = last; showCard('start'); return; }
    if (more) { total += last.coins; gifts += last.boxes; play.resume(); } else { total = gifts = jumps = 0; record = false; play.start(); hand.hidden = Boolean((read(BEST_KEY) || {})[state.activeKidId] > 2); }
    showScore(); sound('cluck');
  }
  /** As he looks on the farm: his form, today's hat and his outfit */
  const wears = () => { const p = state.profile, th = THEMES.chad_poly || THEMES.chad, own = THEMES[p.activeTheme]; return { form: th ? getDisplayTier(own && own.forms.length === th.forms.length ? own.id : th.id) - 1 : 8, hat: (window.caasiSky && window.caasiSky.hat()) || '', outfit: p.outfit && (p.outfits || []).includes(p.outfit) ? p.outfit : '' }; };
  async function build() {
    const mine = ++run; let made = null;
    try { const { mount } = await import(new URL('./chad/jump3d.js', document.baseURI).href); if (mine !== run || !box.open) return; made = mount(room, { ...wears(), next, on }); } catch (e) { console.warn('jump3d', e); }
    if (!made) { AudioEngine.error(); box.close(); return; } // no 3D on this device; nothing has been paid yet
    play = window.caasiJump.play = made; made.lost.then(() => { if (play === made) box.close(); }); showCard('start');
  }
  function open() {
    if (box.open || !allowed()) return;
    window.caasiJump.open = true; AudioEngine.ensure(); AudioEngine.tap(); settle(read(RUN + state.activeKidId)); game = null; jumps = total = gifts = 0; showScore(); card.hidden = hand.hidden = arcade.hidden = true;
    box.setAttribute('aria-label', L('Chad 跳一跳', 'Jumping game')); $('.jump-close').setAttribute('aria-label', L('关闭', 'Close')); box.showModal(); build();
    AudioEngine.prepare(['jump-wind/1', 'jump-insert/1', 'jump-count/1', 'jump-over/1', 'jump-go', 'jump-land/1', 'jump-land/2', 'jump-land/3', 'jump-bell', 'jump-edge', 'jump-phew', 'jump-splat', 'jump-fall', 'sparkle', 'coin'].flatMap((n) => (n.includes('/') ? [n] : [1, 2, 3].map((i) => `${n}/${i}`))));
  }
  box.addEventListener('close', () => { run++; unwind(); settle(game); game = null; busy = counting = false; window.caasiJump.open = false; if (play) play.destroy(); play = window.caasiJump.play = null; box.querySelectorAll('.jump-pop').forEach((x) => x.remove()); });
  entry.addEventListener('click', open); $('.jump-close').addEventListener('click', async () => { AudioEngine.tap(); if (counting) { const mine = ++run; await giveUp(mine); if (mine !== run) return; } box.close(); }); // leaving the countdown is giving up too; a second tap closes at once
  start.addEventListener('click', begin);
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
