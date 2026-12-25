'use strict';
/* The keeper: a man who looks after the hero and slowly turns against him when important tasks are neglected.
   Part 1 works out his mood from the kid's history (nothing is stored). Part 2 plays the scene on the stage.
   Part 3 takes the daily coins once the hero is caught. Part 4 is the parent card.
   Themes opt in with "scene" in theme.json. Without it only the stage scene is missing. */
(function initCaasiKeeper() {
  if (window.__caasiKeeperLoaded) return;
  const DAYS_TO_CATCH = 21;
  const PACES = { easy: 0.2, normal: 0.33, hard: 0.5 }; // share of all important tasks that counts as keeping up
  const DEFAULT_KEEPER = { cats: ['study', 'housekeeping'], pace: 'normal', fine: 100, paused: false };
  const en = () => activeLang() === 'en';
  const L = (zh, enText) => (en() ? enText : zh);
  const DONE = ['pending', 'approved_unclaimed', 'claimed'];
  const dayNo = (v) => { const d = new Date(v); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); };

  // ===== 1. Mood =====
  // state.keeper is family config. Firebase drops empty arrays, so a missing cats means none.
  const conf = () => (state.keeper ? Object.assign({}, DEFAULT_KEEPER, { cats: [] }, state.keeper) : null);
  const isImportant = (q, c) => q.enabled !== false && (q.critical === true || c.cats.includes(q.domain));
  // Families not upgraded yet still have stars, and until then they count as before
  const weight = (q) => (Number(q.stars) || 1) * (q.critical ? 2 : 1);
  function perDay(q) {
    const cap = getTaskCap(q);
    if (cap.period === 'day') return Math.min(3, cap.max) * (q.deadlineType === 'weekdays_2130' ? 5 / 7 : 1);
    if (cap.period === 'days') return cap.max / (cap.intervalDays || 3);
    if (cap.period === 'week') return cap.max / 7;
    return { daily_2130: 1, weekdays_2130: 5 / 7 }[q.deadlineType] || 1 / 7;
  }
  /* Each day compares the important tasks done (marked ones count twice) with a target.
     Reaching it gives +20 (more for extra work). Doing less than half costs 1/21 of the full mood, so it takes
     three weeks of not keeping up until the hero is caught. One full day of tasks sets him free. */
  function getKeeperState(nowMs = familyNow()) {
    const c = conf();
    const out = { on: Boolean(c && !c.paused), mood: 100, stage: 1, caught: false, chase: 0, target: 0, today: 0, fineDays: [] };
    if (!out.on) return out;
    const byId = new Map(state.tasks.map((q) => [q.id, q]));
    out.target = Math.max(0.3, PACES[c.pace] * state.tasks.filter((q) => isImportant(q, c)).reduce((n, q) => n + weight(q) * perDay(q), 0));
    if (!state.tasks.some((q) => isImportant(q, c))) return out;
    const today = dayNo(nowMs), first = Math.max(dayNo(c.since || nowMs), today - 120);
    const done = {};
    state.submissions.forEach((s) => {
      if (!s || !DONE.includes(s.status)) return;
      const q = byId.get(s.taskId);
      if (q ? !(q.critical || c.cats.includes(q.domain)) : !c.cats.includes(s.domain)) return;
      const d = dayNo(s.createdAt);
      done[d] = (done[d] || 0) + weight(q || s);
    });
    for (let d = first; d <= today; d++) {
      if (out.caught) out.fineDays.push(d);
      const r = (done[d] || 0) / out.target;
      out.mood = Math.min(100, out.mood + Math.min(40, 20 * r * r));
      if (out.caught && out.mood >= 19.9) out.caught = false;
      if (d === today || d === first) continue; // these days are not over or were not complete
      out.mood = Math.max(0, out.mood - (100 / DAYS_TO_CATCH) * Math.min(1, 2 * Math.max(0, 1 - r)));
      if (out.mood < 0.01) { out.mood = 0; out.caught = true; }
    }
    out.today = done[today] || 0;
    out.stage = out.mood >= 75 ? 1 : out.mood >= 50 ? 2 : 3;
    out.chase = out.stage === 3 ? 1 - out.mood / 50 : 0;
    return out;
  }
  // What to do next: marked tasks first, then the ones not done for the longest time
  function getKeeperTasks() {
    const c = conf();
    if (!c || c.paused) return [];
    const last = {};
    state.submissions.forEach((s) => { if (s && DONE.includes(s.status)) last[s.taskId] = Math.max(last[s.taskId] || 0, new Date(s.createdAt).getTime()); });
    const waiting = new Set(state.submissions.filter((s) => s && s.status === 'pending').map((s) => s.taskId));
    return state.tasks.filter((q) => isImportant(q, c) && !waiting.has(q.id) && !getTaskClaimUsage(q.id).reached && !isPastDeadline(q))
      .sort((a, b) => Number(b.critical === true) - Number(a.critical === true) || (last[a.id] || 0) - (last[b.id] || 0));
  }
  Object.assign(window, { getKeeperState, getKeeperTasks, ufoDays: (...a) => ufoDays(...a) });

  // ===== 2. Stage scene =====
  const stageEl = document.querySelector('.finch-stage-bg');
  const heroBtn = document.getElementById('stage-hero-btn');
  const chestBtn = document.getElementById('stage-chest-btn');
  const add = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; };
  // The theme brings the scene: a script that draws the farm and lets everybody act (tools/theme-art/scene3d.js).
  // The app tells it the mood. The buttons follow the figures on the picture.
  const host = add('div', 'scene-live', stageEl);
  add('div', 'scene-wait', stageEl).innerHTML = window.caasiEgg ? caasiEgg() : '';
  const keeperBtn = add('button', 'keeper-actor hidden', stageEl);
  keeperBtn.id = 'stage-keeper-btn'; keeperBtn.type = 'button';
  const ufoBtn = add('button', 'keeper-actor ufo-actor hidden', stageEl);
  ufoBtn.type = 'button';
  let scene = null; // { th, stage, caught, chase }
  let live = null; // { src, play }: play is empty while loading and after a failure
  let losses = 0, fails = 0;
  const keeperSheet = () => scene.th.scene.keeper.stages[scene.stage - 1];
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const resting = () => document.hidden || Boolean(document.querySelector('dialog[open]')) || !stageEl.offsetParent || stageEl.getBoundingClientRect().bottom < 0;
  function follow(el, b, wide) {
    const h = Math.max(44, b.h), w = Math.max(44, b.h * wide);
    Object.assign(el.style, { width: `${Math.round(w)}px`, height: `${Math.round(h)}px`, transform: `translate(${Math.round(b.x - w / 2)}px, ${Math.round(b.y - h)}px)` });
  }
  function layout(at) {
    keeperBtn.style.visibility = at.man ? '' : 'hidden'; // asleep in the house
    if (at.man) follow(keeperBtn, at.man, 0.6); follow(heroBtn, at.hero, 0.9); follow(chestBtn, at.chest, 1.1);
    if (at.chest) gemSlot.style.translate = `${Math.round(at.chest.x)}px ${Math.round(at.chest.y - at.chest.h - 6)}px`;
    ufoBtn.classList.toggle('hidden', !at.ufo);
    if (at.ufo) Object.assign(ufoBtn.style, { width: `${Math.round(at.ufo.w)}px`, height: `${Math.round(at.ufo.h)}px`, transform: `translate(${Math.round(at.ufo.x - at.ufo.w / 2)}px, ${Math.round(at.ufo.y - at.ufo.h)}px)` });
  }
  // The saucer comes every 2 to 5 days. The days follow from the family and the kid, so all devices know the
  // same plan without saving it. Parents see it in a calendar and can switch single days: only those are saved
  // (state.ufoChanges). It comes once on such a day (profile.ufoSeen), from 7 pm on, to make the evening worth a look.
  // A parent who switches today off and on again lets it come once more: state.ufoRuns counts that. ufoSeen is then
  // the day plus a hundredth for every extra run, so the highest number is always the latest visit.
  // Chasing it away is an Easter egg: it leaves a third of an energy gem, never coins. Three make an outfit for Chad. It falls into the chest, where the kid opens it without
  // knowing what is inside (pendingPrizes() in caasi-core.js). A parent can take it back, before and after, and put one there.
  // It looks around for 45 seconds, pulls something up for 15 and needs 20 to get away. Three hits in these 80 seconds and Joe
  // shoots it down. What it gets away with is missing on the farm (missingThings() in caasi-core.js) and costs coins until it is
  // chased away on another evening: every time it returns one thing and the coins.
  // The prize follows from family, kid and number of the gem, so two devices find the same one. The ledger entry (no points) keeps it.
  const OUTFITS = [
    { id: 'robot', icon: '🤖', zh: '高达', en: 'Gundam' }, { id: 'titan', icon: '🦾', zh: '巨型机甲', en: 'Giant mech' },
    { id: 'diamond', icon: '💎', zh: '钻石甲', en: 'Diamond armour', grown: true }, { id: 'hunter', icon: '🚀', zh: '太空猎人', en: 'Space hunter' },
    { id: 'kaiju', icon: '🦖', zh: '小怪兽', en: 'Little monster' }, { id: 'street', icon: '🎤', zh: '爆炸头歌手', en: 'Disco singer' },
    { id: 'rock', icon: '🎸', zh: '摇滚歌手', en: 'Rock star' }, { id: 'star', icon: '⭐', zh: '星星帽英雄', en: 'Star hero' }
  ];
  const outfitPic = (id) => ((THEMES[state.profile.activeTheme] || {}).outfits || THEMES.chad?.outfits || THEMES.chad_poly?.outfits || {})[id] || '';
  /** Diamond armour waits until Chad has grown up */
  const isGrown = () => { const f = (THEMES.chad_poly || THEMES.chad)?.forms; return Boolean(f) && getDisplayTier() >= f.length - 1; };
  function prizesLeft() {
    const p = state.profile, own = [...ownedPrizes(), ...pendingPrizes().map((l) => l.box)], left = OUTFITS.filter((o) => !own.includes(o.id) && (!o.grown || isGrown())).map((o) => o.id);
    return pixelLocked(p) && !own.includes(`chad/${state.pixelLock}`) ? [...left, `chad/${state.pixelLock}`] : left;
  }
  const UFO_START = Math.floor(Date.UTC(2026, 11, 25) / 86400000);
  /** A number that looks random and is the same on every device */
  function dice(text) {
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13;
    return h >>> 0;
  }
  function ufoDays(kidId, from, count) {
    const seed = `${getCloudBaseParts()?.code || ''}/${kidId}`, days = [];
    for (let d = UFO_START, i = 0; d < from + count; i++) {
      d += 2 + (dice(`${seed}/${i}`) % 4);
      if (d >= from && d < from + count) days.push(d);
    }
    const other = new Set(state.ufoChanges || []), res = [];
    for (let d = from; d < from + count; d++) if (days.includes(d) !== other.has(`${kidId}/${d}`)) res.push(d);
    return res;
  }
  const UFO_COSTS = 50; // coins for each thing it gets away with
  const UFO_FROM = 19; // o'clock
  const extraRuns = (kidId, day) => (state.ufoRuns || []).reduce((n, x) => (x.startsWith(`${kidId}/${day}/`) ? Math.max(n, Number(x.split('/').pop()) || 0) : n), 0);
  const visitNo = () => { const today = dayNo(familyNow()); return today + extraRuns(state.activeKidId, today) / 100; };
  let visitId = null;
  const ufoDue = () => window.CAASI_APP_EDITION === 'kid' && state.mode === 'child' && hourNow() >= UFO_FROM && !(state.profile.ufoSeen >= visitNo()) && ufoDays(state.activeKidId, dayNo(familyNow()), 1).length > 0;
  function ufoCame() {
    AudioEngine.prepare(['hit/1', 'hit/2', 'hit/3', 'blast', 'shard', 'gem']);
    if (!ufoDue()) return;
    const today = dayNo(familyNow()), again = extraRuns(state.activeKidId, today);
    visitId = again ? `${today}-${again}` : `${today}`; state.profile.ufoSeen = visitNo();
    saveState(true);
  }
  const EGG_LINES = [
    ['👽', '外星人屁股开花，飞回家啦！', 'You kicked alien butt!'],
    ['🛸', '外星人哭着回家找妈妈啦！', 'You sent the aliens crying home to Mummy!'],
    ['🍗', '想偷鸡？你让他们只闻到了鸡屁！', 'They came for chicken. You gave them chicken farts!'],
    ['🚀', '你把外星人吓得尿裤子啦！', 'You made the aliens pee their space pants!'],
    ['👾', '外星人给你打了一星差评：太凶啦！', 'Alien review of your farm: 1 star, too scary!']
  ];
  /** It got away with something. Coins only if there are any, and the entry remembers how many. */
  function ufoTook(thing) {
    const id = `L-UFO-${visitId}-TAKE`;
    if (visitId === null || state.ledger.some((l) => l && l.id === id)) return;
    visitId = null;
    const points = Math.min(UFO_COSTS, Math.max(0, Number(state.profile.currentPoints) || 0));
    state.profile.currentPoints -= points;
    state.ledger.unshift({ id, type: 'spend', title: '🛸 The UFO took something', points: -points, took: thing, note: '', time: stamp() });
    saveState(true); renderShell();
  }
  function ufoBeaten() {
    const id = `L-UFO-${visitId}`;
    if (visitId === null || state.ledger.some((l) => l && l.id === id)) return;
    const home = missingThings()[0];
    if (home) { // it lets go of one thing, with exactly the coins that it cost
      const points = Math.max(0, -Number(home.points) || 0);
      state.profile.currentPoints = (Number(state.profile.currentPoints) || 0) + points;
      state.ledger.unshift({ id: `${home.id}-HOME`, type: 'earn', title: '🛸 The UFO gave it back', points, took: home.took, note: '', time: stamp() });
    }
    const [icon, zh, eng] = pick(EGG_LINES), shard = prizesLeft().length > 0;
    visitId = null;
    if (shard) state.ledger.unshift({ id, type: 'earn', title: '🛸 Easter egg: aliens sent home!', points: 0, gem: 1, note: 'A piece of an energy gem', time: stamp() });
    if (shard) joinGems();
    if (shard || home) saveState(true);
    AudioEngine.fanfare(); Juice.vibrate([30, 40, 30, 40, 90]);
    Juice.celebrate(icon, L(zh, eng), ' ');
    const big = document.querySelector('.kid-party.is-long:last-of-type b'), n = shard ? (shards() - 1) % 3 + 1 : 0;
    if (big && n) { // the new piece flies in and snaps into its place
      big.innerHTML = gemPic(n, true); setTimeout(() => AudioEngine.ambient('shard'), 520);
      if (n === 3) { setTimeout(() => AudioEngine.ambient('gem'), 760); setTimeout(() => { gemSlot.innerHTML = gemPic(3); gemSlot.className = 'gem-slot is-whole'; setTimeout(showGem, 1500); }, 3900); }
    }
    renderShell(); // the chest begins to glow
  }

  // ----- Energy gems: every victory brings a third of one, a whole one becomes a prize in the chest -----
  // Pieces are ledger entries with `gem`. The prize of gem k has the id L-UFO-GEM<k>, so two devices never make two of it, and
  // pieces that were won on different devices are joined after the next pull.
  const shards = (b = state) => (b.ledger || []).filter((l) => l && l.gem).length;
  function joinGems() {
    let made = 0;
    for (let k = 1; k <= Math.floor(shards() / 3); k++) {
      const id = `L-UFO-GEM${k}`; if (state.ledger.some((l) => l && l.id === id)) continue;
      const left = prizesLeft(); if (!left.length) break;
      state.ledger.unshift({ id, type: 'earn', title: '💎 Energy gem complete', points: 0, box: left[dice(`${getCloudBaseParts()?.code || ''}/${state.activeKidId}/gem/${k}`) % left.length], note: 'A surprise for chasing the UFO away', time: stamp() }); made++;
    }
    return made;
  }
  // The three pieces, each with a light facet, in a field of 100 x 100
  const PIECES = [
    ['50,4 14,28 14,66 47,53 53,40 46,23', '46,14 22,31 22,46', '#8df3ff', '#e6fdff'], ['50,4 86,28 86,66 47,53 53,40 46,23', '78,33 78,52 66,44', '#38bdf5', '#a9ecff'], ['14,66 50,96 86,66 47,53', '30,68 50,84 48,64', '#2f7fe6', '#8cc4ff']
  ].map(([edge, shine, c, light]) => ({ edge, shine, c, light }));
  const inside = (x, y, pts) => { let r = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [c, d] = pts[j]; if ((b > y) !== (d > y) && x < ((c - a) * (y - b)) / (d - b) + a) r = !r; } return r; };
  const drawn = {};
  /** One piece as a picture: facets for the 3D look, 26 dots across for the pixel look */
  function piecePic(i, have) {
    const pixel = THEMES[document.documentElement.dataset.theme]?.scene?.style === 'pixel', key = `${pixel}${i}${have}`, q = PIECES[i];
    if (drawn[key]) return drawn[key];
    if (!pixel) return (drawn[key] = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${have ? `<polygon points="${q.edge}" fill="${q.c}" stroke="#123a6b" stroke-width="3" stroke-linejoin="round"/><polygon points="${q.shine}" fill="${q.light}"/>` : `<polygon points="${q.edge}" fill="#1c1440" fill-opacity=".45" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-dasharray="5 5"/>`}</svg>`)}`);
    const N = 26, c = Object.assign(document.createElement('canvas'), { width: N, height: N }), x = c.getContext('2d'), pts = (t) => t.split(' ').map((v) => v.split(',').map(Number)), edge = pts(q.edge), shine = pts(q.shine), at = (u, v) => inside(((u + 0.5) * 100) / N, ((v + 0.5) * 100) / N, edge);
    for (let u = 0; u < N; u++) for (let v = 0; v < N; v++) { if (!at(u, v)) continue; const rim = !at(u - 1, v) || !at(u + 1, v) || !at(u, v - 1) || !at(u, v + 1); x.fillStyle = have ? (rim ? '#123a6b' : inside(((u + 0.5) * 100) / N, ((v + 0.5) * 100) / N, shine) ? q.light : q.c) : rim && (u + v) % 3 ? 'rgba(255,255,255,.7)' : 'rgba(28,20,64,.5)'; x.fillRect(u, v, 1, 1); }
    return (drawn[key] = c.toDataURL());
  }
  const gemPic = (n, fresh) => `<span class="gem ${fresh ? 'is-fresh' : ''} ${n === 3 ? 'is-full' : ''}" role="img" aria-label="${n}/3">${PIECES.map((q, i) => `<img src="${piecePic(i, false)}" alt="">${i < n ? `<img class="${fresh && i === n - 1 ? 'gem-new' : ''}" src="${piecePic(i, true)}" alt="">` : ''}`).join('')}</span>`;
  // It hangs over the chest while it is not complete
  const gemSlot = add('i', 'gem-slot hidden', stageEl);
  function showGem() { const n = shards() % 3; gemSlot.className = `gem-slot ${n && state.mode === 'child' ? '' : 'hidden'}`; const pic = n ? gemPic(n) : ''; if (gemSlot.innerHTML !== pic) gemSlot.innerHTML = pic; }
  /** The kid opens the chest: now Chad puts it on. No name, just the picture. */
  window.claimPrize = function (id) {
    const won = pendingPrizes().find((l) => l.id === id);
    document.getElementById('loot-dialog').close();
    if (!won) { renderShell(); return; } // a parent was faster
    const o = OUTFITS.find((x) => x.id === won.box);
    state.ledger.unshift({ id: `${id}-GOT`, type: 'earn', title: '🎁 Surprise opened', points: 0, prize: won.box, note: '', time: stamp() });
    state.profile.outfits.push(won.box); if (o) state.profile.outfit = o.id;
    saveState(true);
    AudioEngine.coin(); setTimeout(() => AudioEngine.fanfare(), 210); Juice.vibrate([30, 40, 30, 40, 90]);
    if (o) Juice.celebrate(o.icon, L('获得了新道具！', 'You got something new!'), ' ', outfitPic(o.id));
    else Juice.celebrate(THEMES.chad?.emoji || '🐣', L('获得了新主题！', 'You got a new look!'), ' ', THEMES.chad ? getActiveHeroForm('chad').img : '');
    renderShell();
    openNextSoon(4400);
  };
  // ----- Parents: put a prize into the chest, take it back from there or from the kid. Locked again, it may drop another time. -----
  const bucketOf = (kidId) => (kidId === state.activeKidId ? state : (state.kidData[kidId] ||= { profile: getDefaultState().profile, ledger: [], redemptions: [], submissions: [] }));
  /** got, chest or locked. The pixel theme is free until a parent locks it for the first time. */
  const prizeState = (b, id) => (id === 'chad/null' || ownedPrizes(b).includes(id) ? 'got' : pendingPrizes(b).some((l) => l.box === id) ? 'chest' : 'locked');
  function movePrize(kidId, id) {
    if (id === 'chad/null') { state.pixelLock = familyNow(); saveState(true, false, 'config'); AudioEngine.tap(); renderShell(); return; }
    const b = bucketOf(kidId), at = prizeState(b, id), list = (b.ledger ||= []), ids = new Set(list.filter(Boolean).map((l) => l.id)), put = (e) => list.unshift({ type: 'earn', points: 0, note: '', time: stamp(), ...e });
    if (at === 'locked') put({ id: `L-BOX-${id}-${list.filter((l) => l && l.box === id && String(l.id).startsWith('L-BOX-')).length}`, title: '🎁 A surprise from a parent', box: id }); // two parents at once make the same entry
    else { // everything about this prize ends, or a second box of it would turn up later
      const title = '🔒 Surprise taken back';
      list.filter((l) => l && l.box === id && !ids.has(`${l.id}-GOT`) && !ids.has(`${l.id}-BACK`)).forEach((l) => put({ id: `${l.id}-BACK`, title }));
      const given = list.filter((l) => l && l.prize === id && !ids.has(`${l.id}-OFF`)); given.forEach((l) => put({ id: `${l.id}-OFF`, title, off: id }));
      if (at === 'got' && !given.length) put({ id: `L-OFF-${id}`, title, off: id }); // only in the profile, without an entry
    }
    if (b === state) saveState(true);
    else { b.updatedAt = nextVersion(b.updatedAt); b.dirty = true; saveState(false); pushKidBucketToCloud(kidId).catch(() => {}); }
    AudioEngine.tap(); renderShell();
  }
  // Who was woken by a tap this morning, so nobody is back in bed when the app is opened again
  const AWAKE = 'caasi_awake', morning = () => familyDate().toDateString();
  const woken = () => { try { const w = JSON.parse(localStorage.getItem(AWAKE)); return w && w.day === morning() ? w.who : []; } catch (e) { return []; } };
  const woke = (id) => { try { localStorage.setItem(AWAKE, JSON.stringify({ day: morning(), who: [...new Set([...woken(), id])] })); } catch (e) {} };
  function hourNow() { const d = familyDate(); return d.getHours() + d.getMinutes() / 60; }
  const mood = () => ({
    hour: hourNow(), awake: woken(),
    form: Math.max(0, scene.th.forms.findIndex((f) => f.tier === getActiveHeroForm(scene.th.id).tier)), stage: scene.stage, caught: scene.caught, chase: scene.chase,
    outfit: state.profile.outfits.includes(state.profile.outfit) ? state.profile.outfit : '', ufo: ufoDue(), gone: missingThings().map((l) => l.took), show: window.caasiSky ? window.caasiSky.fireworks() : 0,
    loot: !document.getElementById('stage-chest-dot').classList.contains('hidden'), sky: window.caasiSky ? window.caasiSky.current() : null, still: false
  });
  function stopLive() {
    if (live) [live, live.old].forEach((l) => { if (l && l.play) l.play.destroy(); });
    live = null;
    ufoBtn.classList.add('hidden');
    stageEl.classList.remove('is-live', 'is-flat', 'is-loading');
    [heroBtn, chestBtn, keeperBtn].forEach((el) => el.removeAttribute('style'));
  }
  // old: the scene of the previous revision keeps playing until the new one is ready
  async function startLive(old) {
    const mine = { src: scene.th.scene.live, play: null, old };
    live = mine;
    if (!old) stageEl.classList.add('is-loading'); // no still picture of Chad flashes up while the scene is prepared
    try {
      // The page comes first and its cover fades out: building the farm keeps a phone busy for a moment
      const html = document.documentElement.classList;
      if (html.contains('booting')) { while (html.contains('booting')) await new Promise((r) => setTimeout(r, 40)); await new Promise((r) => setTimeout(r, 260)); }
      const play = await (await import(new URL(mine.src, document.baseURI).href)).mount(host, { style: scene.th.scene.style, visit: ufoCame, won: ufoBeaten, took: ufoTook, woke, shown: () => window.caasiSky.fired(), sound: (name, volume) => { if (name === 'blast') Juice.vibrate([90, 40, 160]); AudioEngine.ambient(name, volume); }, layout, paused: resting });
      if (live !== mine) { play.destroy(); return; }
      mine.play = play; fails = 0;
      play.set(mood()); play.start();
      if (old) { old.play.destroy(); mine.old = null; }
      stageEl.classList.remove('is-loading'); stageEl.classList.add('is-live');
      // Phones may take the graphics memory away while the app is in the background
      play.lost.then(() => { if (live !== mine) return; stopLive(); if (losses++ < 5) renderKeeper(); });
    } catch (e) { // no 3D on this device, or offline before the first download: the still pictures stay
      console.warn('keeper', e);
      if (live === mine) { if (old) live = old; else { stageEl.classList.remove('is-loading'); stageEl.classList.add('is-flat'); } }
      // Often only a busy moment (graphics memory, a slow start): try again after 2, 4, 8, 16, 32 seconds
      if (live === mine && fails < 5) setTimeout(() => { if (live === mine && !mine.play) { live = null; renderKeeper(); } }, 2000 * 2 ** fails++);
    }
  }
  // The saucer gets faster with every hit and would be gone before the finger is lifted, so touching counts, not the click.
  // The scene decides whether it was hit: the ship, a ring around it, and where it was a blink ago.
  let hitAt = 0;
  function hitUfo(x, y) {
    const n = live && live.play && live.play.ufoTap ? live.play.ufoTap(x, y) : 0;
    if (!n) return false;
    hitAt = performance.now();
    if (n < 0) return true; // still reeling from the last one
    Juice.vibrate([[40], [45, 25, 45], [80, 30, 50, 30, 120]][n - 1]);
    const box = stageEl.getBoundingClientRect(), b = ufoBtn.getBoundingClientRect(), mark = add('i', `hit-mark ${n === 3 ? 'is-last' : ''}`, stageEl);
    mark.style.left = `${x ?? b.x + b.width / 2 - box.x}px`; mark.style.top = `${y ?? b.y + b.height / 2 - box.y}px`; setTimeout(() => mark.remove(), 420);
    return true;
  }
  stageEl.addEventListener('pointerdown', (e) => { const r = stageEl.getBoundingClientRect(); if (hitUfo(e.clientX - r.left, e.clientY - r.top)) e.stopPropagation(); }, true);
  stageEl.addEventListener('click', (e) => { if (e.detail && performance.now() - hitAt < 600) { e.stopPropagation(); e.preventDefault(); } }, true); // the same finger, already counted
  ufoBtn.addEventListener('click', (e) => { if (!e.detail) hitUfo(); }); // keyboard
  heroBtn.addEventListener('click', () => { if (live && live.play) live.play.heroTap(); });
  heroBtn.addEventListener('pointerdown', () => { if (live && live.play && live.play.poke) live.play.poke(); }); // every tap counts, also the quick ones
  // Everything else in the picture answers a tap too (see tap() in the scene)
  stageEl.addEventListener('click', (e) => {
    if (!live || !live.play || !live.play.tap || e.target.closest('button')) return;
    const r = stageEl.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (live.play.tap(x, y)) { const ring = add('i', 'stage-tapped', stageEl); ring.style.left = `${x}px`; ring.style.top = `${y}px`; setTimeout(() => ring.remove(), 400); }
  });

  function renderKeeper() {
    const th = THEMES[document.documentElement.dataset.theme];
    const k = getKeeperState();
    const on = state.mode === 'child' && th && th.scene;
    if (!on) {
      scene = null; stopLive();
      keeperBtn.classList.add('hidden');
      return;
    }
    const before = scene;
    scene = { th, stage: k.stage, caught: k.caught, chase: k.chase };
    const s = keeperSheet();
    keeperBtn.classList.remove('hidden');
    keeperBtn.setAttribute('aria-label', en() ? s.nameEn : s.nameZh);
    keeperBtn.style.backgroundImage = `url("${s.portrait}")`; // only visible without 3D
    stageEl.dataset.keeper = k.caught ? 'caught' : k.stage;
    if (!gemSlot.classList.contains('is-whole')) showGem();
    ufoBtn.setAttribute('aria-label', L('飞碟', 'Flying saucer'));
    if (!live || live.src !== th.scene.live) { const old = before && before.th.id === th.id && live && live.play ? live : null; if (!old) stopLive(); startLive(old); } else if (live.play) live.play.set(mood());
    if (before && before.th.id === th.id && k.mood > 0 && (before.caught && !k.caught || before.stage > k.stage)) {
      Juice.confettiBurst();
    }
  }

  // Tapping him starts a little talk. The child asks, he answers from what is really in the app.
  const QUESTIONS = [['todo', '📋', '我现在该做什么？', 'What should I do now?'], ['well', '🌟', '我最近哪里做得好？', 'What did I do well?'], ['more', '🌱', '还有什么可以多做一点？', 'What can I do more of?'], ['day', '🐔', '你白天都在干嘛？', 'What do you do all day?']];
  const DAY_TALK = [
    ['早上我打开鸡舍的门，数一数小鸡，再给它们倒水。你点一下水壶，我就去加水！', 'In the morning I open the barn, count the chickens and give them water. Tap the milk can and I will fetch some!'],
    ['我喂鸡，也抱抱它们。小鸡被轻轻摸一摸，就不害怕了。你多点几下一只鸡，我就把它抱起来。', 'I feed the chickens and I cuddle them. A chicken that is stroked gently feels safe. Tap one a few times and I will pick it up.'],
    ['我修篱笆，摘苹果，还要盯着天上，防着飞碟来偷鸡！', 'I mend the fence, pick apples and watch the sky, in case a UFO comes for my hens!'],
    ['天黑了我就点起篝火，弹弹吉他，烤棉花糖。Chad 总能分到一块。晚上十点我就睡觉。', 'When it gets dark I light the fire, play my guitar and toast marshmallows. Chad always gets a piece. At ten I go to bed.'],
    ['说实话？大部分时间我就站在这里，看看云，听听小鸡叫。挺好的！', 'To be honest? Mostly I stand here, watch the clouds and listen to the chickens. I like it!']
  ];
  let told = Math.floor(Math.random() * DAY_TALK.length);
  const daysAgo = (s) => dayNo(familyNow()) - dayNo(s.createdAt), quote = (q) => L(`「${taskTitle(q)}」`, `"${taskTitle(q)}"`);
  /** What went well in the last seven days: what was done most often, and what an adult wrote about it */
  function wentWell() {
    const n = new Map(), note = state.submissions.find((s) => s && s.parentNote && ['approved_unclaimed', 'claimed'].includes(s.status) && daysAgo(s) < 7);
    state.submissions.forEach((s) => { if (s && ['approved_unclaimed', 'claimed'].includes(s.status) && daysAgo(s) < 7) n.set(s.taskId, (n.get(s.taskId) || 0) + 1); });
    const top = [...n].map(([id, times]) => ({ q: state.tasks.find((x) => x.id === id), times })).filter((x) => x.q).sort((a, b) => b.times - a.times).slice(0, 3);
    return { top, note: note ? note.parentNote : '' };
  }
  /** Can be claimed now, but was not done for a week: important ones first, then the longest pause */
  function couldDoMore() {
    const last = {}; state.submissions.forEach((s) => { if (s && DONE.includes(s.status)) last[s.taskId] = Math.max(last[s.taskId] || 0, new Date(s.createdAt).getTime()); });
    const c = conf() || DEFAULT_KEEPER, now = familyNow();
    return state.tasks.filter((q) => q.enabled !== false && !getTaskClaimUsage(q.id).reached && !isPastDeadline(q) && now - (last[q.id] || 0) > 7 * 86400000)
      .sort((a, b) => Number(isImportant(b, c)) - Number(isImportant(a, c)) || (last[a.id] || 0) - (last[b.id] || 0));
  }
  function answer(topic) {
    const k = getKeeperState(), man = scene.th.scene.keeper, s = keeperSheet(), c = conf() || DEFAULT_KEEPER;
    let list = [], text;
    if (topic === 'hello') text = L('嘿，小朋友！想聊点什么？', 'Hey there! What shall we talk about?');
    else if (topic === 'todo') {
      list = getKeeperTasks().slice(0, 3);
      const coins = Math.max(0, Number(c.fine) || 0);
      if (!list.length && k.stage === 1 && !k.caught) list = state.tasks.filter((q) => q.enabled !== false && !getTaskClaimUsage(q.id).reached && !isPastDeadline(q) && !state.submissions.some((x) => x && x.taskId === q.id && x.status === 'pending')).sort((a, b) => Number(Boolean(b.deadlineType && b.deadlineType !== 'none')) - Number(Boolean(a.deadlineType && a.deadlineType !== 'none'))).slice(0, 3);
      text = !list.length ? L('今天能做的重点任务你都做完了，谢谢你！', 'You did every important quest you can do today. Thank you!') : k.caught ? L(man.caught.sayZh, man.caught.sayEn) : L(s.sayZh, s.sayEn);
      text = text.replace('{tasks}', () => list.slice(0, 2).map(quote).join(L('和', ' or ')));
      if (k.caught && coins) text += L(` 在那之前，每天要交 ${coins} C！`, ` Until then it costs ${coins} coins a day!`);
    } else if (topic === 'well') {
      const { top, note } = wentWell();
      text = top.length ? L('我都看见啦！这七天你做了：', 'I saw it all! In the last seven days you did: ') + top.map(({ q, times }) => `${q.icon || '⭐'} ${quote(q)}${times > 1 ? L(` ${times} 次`, ` ${times} times`) : ''}`).join(L('，', ', ')) + L('。', '.') : L('这几天我还没看到新的。做完一件，爸妈点头以后再来问我！', 'Nothing new these days. Do one thing, and when Mum or Dad says yes, ask me again!');
      if (note) text += L(` 爸妈还写了：“${note}”`, ` Mum or Dad wrote: "${note}"`);
    } else if (topic === 'more') {
      list = couldDoMore().slice(0, 3);
      text = list.length ? L('这几件有一个星期没做了，挑一件试试？', 'These have been waiting for a week. Pick one and try?') : L('每件事你这个星期都做过了！', 'You did every one of them this week!');
    } else { told = (told + 1) % DAY_TALK.length; text = L(...DAY_TALK[told]); }
    document.getElementById('keeper-meter-bar').style.width = `${Math.round(k.mood)}%`;
    dlg.querySelector('.keeper-meter').setAttribute('aria-label', L(`心情 ${Math.round(k.mood)}%`, `Mood ${Math.round(k.mood)}%`));
    document.getElementById('keeper-say').textContent = text;
    const button = (cls, key, value, label) => { const b = document.createElement('button'); b.type = 'button'; b.className = `btn-3d ${cls} w-full py-3 px-3 font-bold text-sm`; b.dataset[key] = value; b.textContent = label; return b; };
    document.getElementById('keeper-tasks').replaceChildren(...list.map((q) => button('btn-green', 'keeperGoto', q.id, `${q.icon || '⭐'} ${taskTitle(q)} ➔`)));
    document.getElementById('keeper-ask').replaceChildren(...QUESTIONS.filter(([id]) => id !== topic).map(([id, icon, zh, eng]) => button('btn-white', 'keeperAsk', id, `${icon} ${L(zh, eng)}`)));
  }
  const dlg = add('dialog', '', document.body);
  dlg.id = 'keeper-dialog';
  dlg.setAttribute('aria-labelledby', 'keeper-name');
  dlg.innerHTML = `<div class="pop-card p-5 text-center">
    <img id="keeper-face" alt="" class="h-36 mx-auto object-contain">
    <h3 id="keeper-name" class="text-xl font-bold mt-1"></h3>
    <div class="keeper-meter mt-2" role="img"><span>😈</span><div><i id="keeper-meter-bar"></i></div><span>😊</span></div>
    <p id="keeper-say" class="text-sm font-bold mt-3 p-3 rounded-2xl surface-alt"></p>
    <div id="keeper-tasks" class="space-y-2 mt-3"></div>
    <div id="keeper-ask" class="space-y-2 mt-3"></div>
    <button type="button" data-keeper-close class="btn-3d btn-white w-full py-3 mt-3 font-bold text-sm"></button></div>`;
  keeperBtn.addEventListener('click', () => {
    if (!scene) return;
    const s = keeperSheet();
    Juice.vibrate(20);
    document.getElementById('keeper-face').src = s.portrait;
    document.getElementById('keeper-name').textContent = en() ? s.nameEn : s.nameZh;
    dlg.querySelector('[data-keeper-close]').textContent = L('拜拜！', 'Bye!');
    if (scene.stage === 1 && !scene.caught) answer('hello'); else answer('todo'); // in trouble he comes to the point
    dlg.showModal();
  });
  dlg.addEventListener('click', (e) => {
    const topic = e.target.closest('[data-keeper-ask]')?.dataset.keeperAsk;
    if (topic) { AudioEngine.tap(); answer(topic); return; }
    const id = e.target.closest('[data-keeper-goto]')?.dataset.keeperGoto;
    if (!id && !e.target.closest('[data-keeper-close]')) return;
    AudioEngine.tap();
    dlg.close();
    if (!id) return;
    Object.assign(state, { childTab: 'quests', domainFilter: 'all', zoneFilter: 'all', openFilterMenu: null });
    renderShell();
    const card = document.querySelector(`#view-container [data-open-submit="${CSS.escape(id)}"]`);
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    card.classList.add('keeper-target');
    setTimeout(() => card.classList.remove('keeper-target'), 3000);
  });

  // ===== 3. Daily coins while the hero is caught =====
  // Only the kid's own app charges, and only on fresh cloud data, so work done on another device counts first.
  // The entry id holds the date: two devices can never charge the same day twice.
  function chargeKeeperDays() {
    const fine = Math.max(0, Number(conf()?.fine) || 0);
    if (window.CAASI_APP_EDITION !== 'kid' || state.mode !== 'child' || !fine) return 0;
    const today = dayNo(familyNow());
    const known = new Set(state.ledger.map((l) => l && l.id));
    const due = getKeeperState().fineDays.filter((d) => d > today - 7 && !known.has(`L-KEEPER-${d}`)); // a week at most after a break
    due.forEach((d) => {
      const points = Math.min(fine, Math.max(0, Number(state.profile.currentPoints) || 0));
      state.profile.currentPoints -= points;
      state.ledger.unshift({ id: `L-KEEPER-${d}`, type: 'spend', title: 'Chad was caught!', points: -points, note: 'Finish important quests to set him free', time: stamp() });
    });
    if (due.length) saveState(true);
    return due.length;
  }
  const basePull = window.pullFromCloud;
  window.pullFromCloud = async function (...args) {
    const ok = await basePull.apply(this, args);
    if (ok && window.CAASI_APP_EDITION === 'kid' && state.mode === 'child' && joinGems()) { saveState(true); renderShell(); }
    if (ok && chargeKeeperDays()) renderShell();
    return ok;
  };

  // ===== 4. Parent card on the Tasks tab =====
  function saveKeeper(change, restart) {
    state.keeper = Object.assign({}, conf() || DEFAULT_KEEPER, change);
    if (restart || !state.keeper.since) state.keeper.since = familyNow();
    AudioEngine.tap();
    saveState(true, false, 'config');
    renderShell();
  }
  function parentCard() {
    const c = conf() || DEFAULT_KEEPER, k = getKeeperState();
    const seg = (name, value, label, on) => `<button type="button" data-keeper-${name}="${value}" aria-pressed="${on}" class="caasi-cap-btn ${on ? 'active' : ''}">${label}</button>`;
    const face = c.paused ? L('⏸ 已暂停', '⏸ Paused') : k.caught ? L('🔒 已抓住 Chad', '🔒 Caught Chad') : [L('😊 善良农场主', '😊 Kind farmer'), L('😐 饿肚子', '😐 Hungry'), L('😈 邪恶厨师', '😈 Evil cook')][k.stage - 1];
    const marked = state.tasks.filter((q) => q.critical && q.enabled !== false).length;
    return `<div class="pop-card p-4 space-y-3" id="keeper-card">
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-sm sm:text-base font-semibold">🧑‍🌾 ${L('重点任务', 'Important tasks')}</h3>
        <span class="text-xs font-semibold px-2 py-1 rounded-full surface-alt border">${face}${c.paused ? '' : ` · ${Math.round(k.mood)}%`}</span>
      </div>
      <p class="text-xs text-muted">${c.paused ? L('已暂停：农场主不会变坏，也不扣分。重新开始时从 100% 算起。', 'Paused: the farmer stays kind and nothing is taken off. Starting again begins at 100%.') : L(`少做重点任务，农场主会慢慢变成厨师，约 ${DAYS_TO_CATCH} 天后抓住 Chad。`, `Skip these and the farmer slowly turns into a cook who catches Chad after about ${DAYS_TO_CATCH} days.`)}</p>
      <div class="flex flex-wrap gap-1.5">${QUEST_DOMAINS.map((d) => seg('cat', d.id, `${d.icon} ${L(d.labelZh, d.labelEn)}`, c.cats.includes(d.id))).join('')}</div>
      <p class="text-xs text-muted">${L(`修改任务时勾选 ⚠️，可以单独标成重点，1 个算 2 个。已标 ${marked} 个。`, `Tick ⚠️ when editing a task to mark it on its own; it counts twice. ${marked} marked.`)}</p>
      <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold">${L('要求', 'Pace')}</span>${[['easy', L('轻松', 'Easy')], ['normal', L('普通', 'Normal')], ['hard', L('严格', 'Hard')]].map(([v, l]) => seg('pace', v, l, c.pace === v)).join('')}
        <span class="text-muted">${c.paused ? '' : L(`每天约 ${k.target.toFixed(1)} 个，今天 ${k.today} 个`, `about ${k.target.toFixed(1)} a day, ${k.today} today`)}</span></div>
      <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold">${L('抓住后每天扣', 'Daily cost once caught')}</span>${[0, 50, 100].map((v) => seg('fine', v, v ? `${v} C` : L('不扣', 'None'), Number(c.fine) === v)).join('')}
        <button type="button" data-keeper-pause class="caasi-cap-btn ml-auto">${c.paused ? L('▶ 重新开始', '▶ Start again') : L('⏸ 暂停（旅行、生病时）', '⏸ Pause (trips, sick days)')}</button></div>
    </div>`;
  }
  function switchUfoDay(kidId, day) {
    const today = dayNo(familyNow()), key = `${kidId}/${day}`, list = state.ufoChanges || [];
    if (day < today) return;
    // Days that are over are not needed any more
    state.ufoChanges = (list.includes(key) ? list.filter((x) => x !== key) : [...list, key]).filter((x) => Number(x.split('/').pop()) >= today - 1);
    // Switched on for today: it may come once more, also when it has been here already
    if (day === today && ufoDays(kidId, today, 1).length) state.ufoRuns = [...(state.ufoRuns || []).filter((x) => Number(x.split('/')[1]) >= today - 1), `${kidId}/${today}/${extraRuns(kidId, today) + 1}`];
    AudioEngine.tap();
    saveState(true, false, 'config');
    renderShell();
  }
  /** Only for parents: a calendar of the next 30 days with a saucer on every day it comes */
  function ufoCard() {
    const today = dayNo(familyNow()), monday = today - (new Date(today * 86400000).getUTCDay() + 6) % 7;
    const clean = (t) => String(t || '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    const fmt = (d, o) => new Date(d * 86400000).toLocaleDateString(L('zh-CN', 'en-AU'), { timeZone: 'UTC', ...o });
    const long = (d) => fmt(d, { month: 'long', day: 'numeric', weekday: 'long' });
    const PIC = { hen: '🐔', tree: '🌳', pine: '🌲', pumpkin: '🎃', can: '🥛', trough: '🪣' };
    const away = (kid) => {
      const list = missingThings(kid.id === state.activeKidId ? state : state.kidData[kid.id] || {});
      return list.length ? `<p class="text-sm font-semibold p-3 rounded-2xl surface-alt mb-2" data-ufo-missing="${list.length}">🛸 ${L('还没还回来', 'Still up there')}：${list.map((l) => `${l.took === 'hen1' ? '🐓' : /hen[34]/.test(l.took) ? '🐤' : PIC[l.took.replace(/\d+$/, '')] || '❔'} <span class="tabular-nums text-muted">${Number(l.points) || 0}</span>`).join(' · ')}</p>` : '';
    };
    const calendar = (kid) => {
      const days = ufoDays(kid.id, today, 30), cells = [];
      for (let d = monday; d < today + 30 || (d - monday) % 7; d++) {
        const n = new Date(d * 86400000).getUTCDate(), on = days.includes(d);
        cells.push(`<button type="button" ${d < today || d >= today + 30 ? 'disabled' : `data-ufo-day="${d}" aria-pressed="${on}"`} class="ufo-day ${d === today ? 'today' : ''} ${d < today || d >= today + 30 ? 'off' : ''}" ${on ? 'data-ufo' : ''} ${d === today ? 'aria-current="date"' : ''} aria-label="${long(d)}${on ? ' UFO' : ''}"><small>${d === monday || n === 1 ? fmt(d, { month: 'short' }) : ''}</small><b>${n}</b>${on ? '<i>🛸</i>' : ''}</button>`);
      }
      const joke = days[0] === today ? `<p class="text-sm font-semibold p-3 rounded-2xl surface-alt mt-2">🤫 ${L('UFO 今晚 7 点后会来！可以逗逗孩子："今晚小心 UFO！要赶走它，不然它会抓走你的鸡！"', 'The UFO comes tonight after 7! You could say: "Watch out for the UFO tonight. Chase it away, or it will take your chicken!"')}</p>` : '';
      return `<div data-ufo-days="${clean(kid.id)}">${state.kids.length > 1 ? `<p class="text-xs font-semibold mb-1.5">${clean(kid.name)}</p>` : ''}
        ${away(kid)}<div class="ufo-month">${[...L('一二三四五六日', 'MTWTFSS')].map((x) => `<small>${x}</small>`).join('')}${cells.join('')}</div>${joke}</div>`;
    };
    return `<div class="pop-card p-4 space-y-3" id="ufo-card">
      <h3 class="text-sm sm:text-base font-semibold">🛸 ${L('UFO 日历', 'UFO calendar')}</h3>
      <p class="text-xs text-muted">${L('晚上 7–10 点，孩子打开农场时来一次。点日期加上或去掉（今天去掉再加，会再来一次）。80 秒内点中 3 次就打跑，不然少一样东西、扣 50 分；以后每打跑一次还一样。', 'Comes once between 7 and 10 pm when the farm is open. Tap a date to add or remove it (today off and on: it comes again). Three hits in 80 seconds chase it away, or one thing is gone and costs 50 coins. Every later win returns one.')}</p>
      ${state.kids.map(calendar).join('')}
      ${state.kids.map((k) => { const n = shards(bucketOf(k.id)) % 3; return `<p class="flex items-center gap-2 text-sm font-semibold" data-gem="${n}">${gemPic(n)}<span>${state.kids.length > 1 ? `${safe(k.name)} ` : ''}${n}/3</span><span class="text-xs text-muted font-normal">${L('打跑一次一片，三片换一件惊喜', 'One piece per victory, three make a surprise')}</span></p>`; }).join('')}
      <button type="button" data-parent-sub="settings:themes" class="btn-3d btn-white w-full py-3 text-sm">🎁 ${L('主题和道具', 'Themes and prizes')} ›</button>
    </div>`;
  }
  const safe = (t) => String(t || '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  /** Only for parents: every outfit and theme, found or not, in one place */
  window.looksCard = () => {
    const cell = (k, at, name, src, id) => `<div class="prize ${at === 'got' ? '' : 'is-locked'}" data-prize="${at}"><img src="${src}" alt="" loading="lazy">${at === 'got' ? '' : `<i aria-hidden="true">${at === 'chest' ? '🎁' : '🔒'}</i>`}<small>${name}</small>${id ? `<button type="button" data-move-prize="${safe(id)}" data-kid="${safe(k.id)}" class="btn-3d ${at === 'locked' ? 'btn-blue' : 'btn-white'} w-full px-1 py-2 text-xs">${at === 'locked' ? L('放进宝箱', 'Into chest') : L('收回', 'Take back')}</button>` : `<p class="text-xs text-muted py-2">${L('一直保留', 'Always kept')}</p>`}</div>`;
    const kid = (k) => {
      const b = bucketOf(k.id), pixel = `chad/${state.pixelLock || null}`, poly = (b.profile?.giftsClaimed || []).includes('chad_poly') || pixel !== 'chad/null' && prizeState(b, pixel) !== 'got';
      return `<div class="pop-card p-4 space-y-3" data-looks="${safe(k.id)}">${state.kids.length > 1 ? `<h3 class="text-base font-semibold">${safe(k.name)}</h3>` : ''}
        <h4 class="text-sm font-semibold">🎨 ${L('主题', 'Themes')}</h4><div class="prizes">${THEMES.chad ? cell(k, prizeState(b, pixel), L('像素', 'Pixel'), THEMES.chad.heroImg, pixel) : ''}${THEMES.chad_poly ? cell(k, poly ? 'got' : 'chest', '3D', THEMES.chad_poly.heroImg) : ''}</div>
        <h4 class="text-sm font-semibold">🎒 ${L('道具', 'Outfits')}</h4><div class="prizes">${OUTFITS.map((o) => cell(k, prizeState(b, o.id), L(o.zh, o.en), outfitPic(o.id), o.id)).join('')}</div></div>`;
    };
    return `<div id="prize-card" class="space-y-3"><p class="text-xs text-muted px-1">${L('🔒 孩子看不到　🎁 在宝箱里，等孩子打开', '🔒 the kid cannot see it　🎁 waits in the chest')}${state.kids.length > 1 && !state.pixelLock ? L('。第一次收回像素主题，对所有孩子生效', '. Taking the pixel theme back for the first time counts for all kids') : ''}</p>${state.kids.map(kid).join('')}</div>`;
  };
  // The kid sees only what was found, and nothing at all before the first one
  const baseThemes = window.renderChildThemes;
  window.renderChildThemes = function (container) {
    baseThemes.apply(this, arguments);
    const p = state.profile, mine = OUTFITS.filter((o) => p.outfits.includes(o.id));
    if (!mine.length || !(THEMES[p.activeTheme] || {}).outfits) return;
    const card = (id, name, src) => { const on = (mine.some((o) => o.id === p.outfit) ? p.outfit : '') === id; return `<button type="button" data-wear="${id}" aria-pressed="${on}" aria-label="${name}" class="wardrobe ${on ? 'is-on' : ''}"><img src="${src}" alt="">${on ? '<i class="on-tick" aria-hidden="true">✓</i>' : ''}</button>`; };
    container.insertAdjacentHTML('afterbegin', `<div id="wardrobe" class="pop-card p-3 mb-3"><div class="wardrobe-grid">${card('', L('不穿', 'Just Chad'), getActiveHeroForm(p.activeTheme).img)}${mine.map((o) => card(o.id, L(o.zh, o.en), outfitPic(o.id))).join('')}</div></div>`);
  };
  const baseTasks = window.renderParentTasks;
  if (typeof baseTasks === 'function') {
    window.renderParentTasks = function (container) {
      baseTasks.apply(this, arguments);
      if (window.CAASI_APP_EDITION !== 'parent') return;
      if (parentSub('tasks') === 'farm') container.firstElementChild.insertAdjacentHTML('beforeend', parentCard() + ufoCard());
    };
  }
  document.addEventListener('click', (e) => {
    const wear = e.target.closest('[data-wear]');
    if (wear) {
      const id = wear.dataset.wear; if (id && !state.profile.outfits.includes(id)) return;
      state.profile.outfit = id; AudioEngine.tap(); Juice.vibrate(20); saveState(true); renderShell();
      if (OUTFITS.find((o) => o.id === id)?.grown && !isGrown()) showToast(L('Chad 长大了才穿得上钻石甲', 'Diamond armour fits only the grown-up Chad'), 'info');
      return;
    }
    const move = e.target.closest('[data-move-prize]');
    if (move) { // what the kid already has goes only after a second tap
      if (move.closest('[data-prize]').dataset.prize === 'got' && !move.dataset.sure) {
        move.dataset.sure = '1'; move.textContent = L('确定收回？', 'Sure?'); move.classList.replace('btn-white', 'btn-red'); AudioEngine.tap();
        setTimeout(() => { if (move.isConnected) { delete move.dataset.sure; move.textContent = L('收回', 'Take back'); move.classList.replace('btn-red', 'btn-white'); } }, 4000);
      } else movePrize(move.dataset.kid, move.dataset.movePrize);
      return;
    }
    const day = e.target.closest('[data-ufo-day]');
    if (day) { switchUfoDay(day.closest('[data-ufo-days]').dataset.ufoDays, Number(day.dataset.ufoDay)); return; }
    const b = e.target.closest('[data-keeper-cat],[data-keeper-pace],[data-keeper-fine],[data-keeper-pause]');
    if (!b) return;
    const c = conf() || DEFAULT_KEEPER, d = b.dataset;
    if (d.keeperCat) saveKeeper({ cats: c.cats.includes(d.keeperCat) ? c.cats.filter((x) => x !== d.keeperCat) : [...c.cats, d.keeperCat] }, true); // other goals, fresh start
    else if (d.keeperPace) saveKeeper({ pace: d.keeperPace });
    else if (d.keeperFine) saveKeeper({ fine: Number(d.keeperFine) });
    else saveKeeper({ paused: !c.paused }, c.paused);
  });

  const baseRender = window.renderShell;
  window.renderShell = function (...args) {
    const res = baseRender.apply(this, args);
    try { renderKeeper(); } catch (e) { console.warn('keeper', e); }
    return res;
  };
  setInterval(() => { if (!document.hidden) renderKeeper(); }, 60000);
  window.__caasiKeeperLoaded = true;
  renderShell();
})();
