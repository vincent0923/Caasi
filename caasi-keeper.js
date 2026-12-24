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
  const weight = (q) => getTaskStars(q) * (q.critical ? 2 : 1);
  function perDay(q) {
    const cap = getTaskCap(q);
    if (cap.period === 'day') return Math.min(3, cap.max) * (q.deadlineType === 'weekdays_2130' ? 5 / 7 : 1);
    if (cap.period === 'days') return cap.max / (cap.intervalDays || 3);
    if (cap.period === 'week') return cap.max / 7;
    return { daily_2130: 1, weekdays_2130: 5 / 7 }[q.deadlineType] || 1 / 7;
  }
  /* Each day compares the stars done in important tasks with a target.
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
    const stars = {};
    state.submissions.forEach((s) => {
      if (!s || !DONE.includes(s.status)) return;
      const q = byId.get(s.taskId);
      if (q ? !(q.critical || c.cats.includes(q.domain)) : !c.cats.includes(s.domain)) return;
      const d = dayNo(s.createdAt);
      stars[d] = (stars[d] || 0) + weight(q || s);
    });
    for (let d = first; d <= today; d++) {
      if (out.caught) out.fineDays.push(d);
      const r = (stars[d] || 0) / out.target;
      out.mood = Math.min(100, out.mood + Math.min(40, 20 * r * r));
      if (out.caught && out.mood >= 19.9) out.caught = false;
      if (d === today || d === first) continue; // these days are not over or were not complete
      out.mood = Math.max(0, out.mood - (100 / DAYS_TO_CATCH) * Math.min(1, 2 * Math.max(0, 1 - r)));
      if (out.mood < 0.01) { out.mood = 0; out.caught = true; }
    }
    out.today = stars[today] || 0;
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
  const keeperBubble = add('span', 'keeper-bubble hidden', stageEl);
  let scene = null; // { th, stage, caught, chase }
  let live = null; // { src, play }: play is empty while loading and after a failure
  let losses = 0;
  const keeperSheet = () => scene.th.scene.keeper.stages[scene.stage - 1];
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const resting = () => document.hidden || Boolean(document.querySelector('dialog[open]')) || !stageEl.offsetParent || stageEl.getBoundingClientRect().bottom < 0;
  // What he says besides the lines of the theme, by mood: [Chinese, English], or lists to choose from
  const SAYINGS = {
    ufo: [['那是什么呀？', 'What is that?'], ['它在找吃的吗？', 'Is it hungry too?'], ['谁来抢我的鸡？', 'Who wants my chicken?']],
    fight: [['离我的鸡远一点！', 'Hands off my hens!'], ['走开！吃我一石头！', 'Shoo! Have a rock!'], ['那是我的晚餐！', 'That is MY dinner!']],
    morning: [['早上好！睡得真香。', 'Good morning! I slept well.'], ['早……有早饭吗？', 'Morning... any breakfast?'], ['早啊，小鸡……', 'Morning, little chicken...']],
    sing: [['♪ 小鸡小鸡，咯咯哒… ♪', '♪ Cluck, cluck, little star ♪'], ['♪ 肚子饿，咕噜噜… ♪', '♪ Rumble, rumble, tummy ♪'], ['♪ 嘿嘿嘿… ♪', '♪ Heh heh heh ♪']],
    share: [['来，分你一块棉花糖！', 'Here, have some marshmallow!'], ['这块是我的。', 'This one is mine.'], ['吃吧，吃胖点……', 'Eat up, eat up...']],
    care: [[['乖乖，我在呢。', '羽毛真软呀。', '摸摸头，不怕不怕。', '今天过得好吗，小家伙？', '你是我的小宝贝。'], ['I am right here, little one.', 'Your feathers are so soft.', 'There, there.', 'Did you have a nice day?', 'You are so dear to me.']], [['嗯……抱着真暖和。', '我不会吃你的……真的。'], ['Mmm... so warm to hold.', 'I will not eat you... I promise.']], [['乖乖别动……'], ['Hold still...']]],
    won: [['大家都安全啦！', 'Everyone is safe!'], ['哼，别再来了！', 'And stay away!'], ['哈！跑得真快！', 'Ha! Look at it run!']]
  };
  function say(topic = 'line', ms = 2600) {
    if (!scene) return;
    const k = scene.caught ? scene.th.scene.keeper.caught : keeperSheet();
    keeperBubble.textContent = SAYINGS[topic] ? [L(...SAYINGS[topic][scene.stage - 1])].flatMap((x) => (Array.isArray(x) ? pick(x) : x))[0] : pick(en() ? k.linesEn : k.linesZh);
    keeperBubble.classList.remove('hidden');
    clearTimeout(say.timer);
    say.timer = setTimeout(() => keeperBubble.classList.add('hidden'), ms);
  }
  function follow(el, b, wide) {
    const h = Math.max(44, b.h), w = Math.max(44, b.h * wide);
    Object.assign(el.style, { width: `${Math.round(w)}px`, height: `${Math.round(h)}px`, transform: `translate(${Math.round(b.x - w / 2)}px, ${Math.round(b.y - h)}px)` });
  }
  function layout(at) {
    keeperBtn.style.visibility = at.man ? '' : 'hidden'; // asleep in the house
    if (at.man) follow(keeperBtn, at.man, 0.6); else keeperBubble.classList.add('hidden'); follow(heroBtn, at.hero, 0.9); follow(chestBtn, at.chest, 1.1);
    ufoBtn.classList.toggle('hidden', !at.ufo);
    if (at.ufo) { const h = Math.max(72, at.ufo.h * 1.4); follow(ufoBtn, { x: at.ufo.x, y: at.ufo.y + (h - at.ufo.h) / 2, h }, 1.6); } // it moves and small fingers miss, so the target is bigger than the saucer
    if (at.man && keeperBubble.offsetWidth) {
      const half = keeperBubble.offsetWidth / 2 + 6;
      const beside = at.guest == null ? 0 : (at.guest > at.man.x ? -1 : 1) * (half - 14); // do not cover the saucer
      const x = Math.max(half, Math.min(stageEl.clientWidth - half, at.man.x + beside));
      keeperBubble.style.transform = `translate(${Math.round(x - half + 6)}px, ${Math.round(Math.max(56, at.man.y - at.man.h - 26))}px)`;
    }
  }
  // The saucer comes every 2 to 5 days. The days follow from the family and the kid, so all devices know the
  // same plan without saving it, and parents can look it up. It comes once on such a day (profile.ufoSeen).
  // Chasing it away is an Easter egg: coins at once, no review. The entry id holds the day, so it is paid once.
  const EGG = 150, UFO_START = Math.floor(Date.UTC(2026, 11, 25) / 86400000);
  function ufoDays(kidId, from, count) {
    const seed = `${getCloudBaseParts()?.code || ''}/${kidId}`, days = [];
    for (let d = UFO_START, i = 0; d < from + count; i++) {
      let h = 2166136261;
      for (const c of `${seed}/${i}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
      h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13;
      d += 2 + ((h >>> 0) % 4);
      if (d >= from && d < from + count) days.push(d);
    }
    return days;
  }
  let visitDay = null;
  const ufoDue = () => {
    const today = dayNo(familyNow());
    return window.CAASI_APP_EDITION === 'kid' && state.mode === 'child' && state.profile.ufoSeen !== today && ufoDays(state.activeKidId, today, 1).length > 0;
  };
  function ufoCame() {
    if (!ufoDue()) return;
    visitDay = state.profile.ufoSeen = dayNo(familyNow());
    saveState(true);
  }
  const EGG_LINES = [
    ['👽', '外星人屁股开花，飞回家啦！', 'You kicked alien butt!'],
    ['🛸', '外星人哭着回家找妈妈啦！', 'You sent the aliens crying home to Mummy!'],
    ['🍗', '想偷鸡？你让他们只闻到了鸡屁！', 'They came for chicken. You gave them chicken farts!'],
    ['🚀', '你把外星人吓得尿裤子啦！', 'You made the aliens pee their space pants!'],
    ['👾', '外星人给你打了一星差评：太凶啦！', 'Alien review of your farm: 1 star, too scary!']
  ];
  function ufoBeaten() {
    const id = `L-UFO-${visitDay}`;
    if (visitDay === null || state.ledger.some((l) => l && l.id === id)) return;
    visitDay = null;
    const prevLevel = getLevelInfo().level, [icon, zh, eng] = pick(EGG_LINES);
    state.profile.currentPoints += EGG; state.profile.totalXP += EGG;
    state.ledger.unshift({ id, type: 'earn', title: '🛸 Easter egg: aliens sent home!', points: EGG, note: 'A surprise for chasing the UFO away', time: stamp() });
    saveState(true);
    AudioEngine.fanfare(); Juice.vibrate([30, 40, 30, 40, 90]); Juice.coinFountain(14);
    Juice.celebrate(icon, L(zh, eng), `🥚 ${L('彩蛋奖励', 'Easter egg')} +${EGG} C`);
    renderShell(); checkEvolutionUnlock(prevLevel);
  }
  // Who was woken by a tap this morning, so nobody is back in bed when the app is opened again
  const AWAKE = 'caasi_awake', morning = () => familyDate().toDateString();
  const woken = () => { try { const w = JSON.parse(localStorage.getItem(AWAKE)); return w && w.day === morning() ? w.who : []; } catch (e) { return []; } };
  const woke = (id) => { try { localStorage.setItem(AWAKE, JSON.stringify({ day: morning(), who: [...new Set([...woken(), id])] })); } catch (e) {} };
  const hourNow = () => { const d = familyDate(); return d.getHours() + d.getMinutes() / 60; };
  const mood = () => ({
    hour: hourNow(), awake: woken(),
    form: Math.max(0, scene.th.forms.findIndex((f) => f.tier === getActiveHeroForm(scene.th.id).tier)), stage: scene.stage, caught: scene.caught, chase: scene.chase,
    ufo: ufoDue(), show: window.caasiSky ? window.caasiSky.fireworks() : 0,
    loot: !document.getElementById('stage-chest-dot').classList.contains('hidden'), sky: window.caasiSky ? window.caasiSky.current() : null, still: matchMedia('(prefers-reduced-motion: reduce)').matches
  });
  function stopLive() {
    if (live) [live, live.old].forEach((l) => { if (l && l.play) l.play.destroy(); });
    live = null;
    ufoBtn.classList.add('hidden');
    stageEl.classList.remove('is-live', 'is-flat', 'is-loading');
    keeperBubble.classList.add('hidden');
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
      const play = await (await import(new URL(mine.src, document.baseURI).href)).mount(host, { style: scene.th.scene.style, say, visit: ufoCame, won: ufoBeaten, woke, shown: () => window.caasiSky.fired(), sound: (name, volume) => AudioEngine.ambient(name, volume), layout, paused: resting });
      if (live !== mine) { play.destroy(); return; }
      mine.play = play;
      play.set(mood()); play.start();
      if (old) { old.play.destroy(); mine.old = null; }
      stageEl.classList.remove('is-loading'); stageEl.classList.add('is-live');
      // Phones may take the graphics memory away while the app is in the background
      play.lost.then(() => { if (live !== mine) return; stopLive(); if (losses++ < 5) renderKeeper(); });
    } catch (e) { // no 3D on this device, or offline before the first download: the still pictures stay
      console.warn('keeper', e);
      if (live === mine) { if (old) live = old; else { stageEl.classList.remove('is-loading'); stageEl.classList.add('is-flat'); } }
    }
  }
  ufoBtn.addEventListener('click', () => { if (live && live.play && live.play.ufoTap && live.play.ufoTap()) { Juice.vibrate([20, 30, 40]); ufoBtn.classList.add('hidden'); } });
  heroBtn.addEventListener('click', () => { if (live && live.play) live.play.heroTap(); });
  heroBtn.addEventListener('pointerdown', () => { if (live && live.play && live.play.poke) live.play.poke(); }); // every tap counts, also the quick ones
  window.stageAsleep = () => Boolean(live && live.play && live.play.asleep && live.play.asleep());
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
    ufoBtn.setAttribute('aria-label', L('飞碟', 'Flying saucer'));
    if (!live || live.src !== th.scene.live) { const old = before && before.th.id === th.id && live && live.play ? live : null; if (!old) stopLive(); startLive(old); } else if (live.play) live.play.set(mood());
    if (before && before.th.id === th.id && k.mood > 0 && (before.caught && !k.caught || before.stage > k.stage)) {
      const bubble = document.getElementById('hero-speech-bubble');
      bubble.textContent = before.caught ? L('自由啦！谢谢你！', 'I am free! Thank you!') : L('呼！谢谢你！', 'Phew! Thank you!');
      bubble.classList.remove('hidden');
      setTimeout(() => bubble.classList.add('hidden'), 3000);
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
      <p class="text-xs text-muted">${L(`少做重点任务，农场主会慢慢变成厨师，约 ${DAYS_TO_CATCH} 天后抓住 Chad。`, `Skip these and the farmer slowly turns into a cook who catches Chad after about ${DAYS_TO_CATCH} days.`)}</p>
      <div class="flex flex-wrap gap-1.5">${QUEST_DOMAINS.map((d) => seg('cat', d.id, `${d.icon} ${L(d.labelZh, d.labelEn)}`, c.cats.includes(d.id))).join('')}</div>
      <p class="text-xs text-muted">${L(`在「工具」里点任务旁的 ⚠️，可以单独标成重点。已标 ${marked} 个。`, `Tap ⚠️ next to a task under Tools to mark it on its own. ${marked} marked.`)}</p>
      <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold">${L('要求', 'Pace')}</span>${[['easy', L('轻松', 'Easy')], ['normal', L('普通', 'Normal')], ['hard', L('严格', 'Hard')]].map(([v, l]) => seg('pace', v, l, c.pace === v)).join('')}
        <span class="text-muted">${c.paused ? '' : L(`每天约 ${k.target.toFixed(1)}★，今天 ${k.today}★`, `about ${k.target.toFixed(1)}★ a day, ${k.today}★ today`)}</span></div>
      <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold">${L('抓住后每天扣', 'Daily cost once caught')}</span>${[0, 50, 100].map((v) => seg('fine', v, v ? `${v} C` : L('不扣', 'None'), Number(c.fine) === v)).join('')}
        <button type="button" data-keeper-pause class="caasi-cap-btn ml-auto">${c.paused ? L('▶ 重新开始', '▶ Start again') : L('⏸ 放假暂停', '⏸ Pause')}</button></div>
    </div>`;
  }
  /** Only for parents: a calendar of the next 30 days with a saucer on every day it comes */
  function ufoCard() {
    const today = dayNo(familyNow()), monday = today - (new Date(today * 86400000).getUTCDay() + 6) % 7;
    const clean = (t) => String(t || '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
    const fmt = (d, o) => new Date(d * 86400000).toLocaleDateString(L('zh-CN', 'en-AU'), { timeZone: 'UTC', ...o });
    const long = (d) => fmt(d, { month: 'long', day: 'numeric', weekday: 'long' });
    const calendar = (kid) => {
      const days = ufoDays(kid.id, today, 30), cells = [];
      for (let d = monday; d < today + 30 || (d - monday) % 7; d++) {
        const n = new Date(d * 86400000).getUTCDate(), on = days.includes(d);
        cells.push(`<div class="ufo-day ${d === today ? 'today' : ''} ${d < today || d >= today + 30 ? 'off' : ''}" ${on ? 'data-ufo' : ''} ${d === today ? 'aria-current="date"' : ''} aria-label="${long(d)}${on ? ' UFO' : ''}"><small>${d === monday || n === 1 ? fmt(d, { month: 'short' }) : ''}</small><b>${n}</b>${on ? '<i>🛸</i>' : ''}</div>`);
      }
      const joke = days[0] === today ? `<p class="text-sm font-semibold p-3 rounded-2xl surface-alt mt-2">🤫 ${L('UFO 今天会来！可以逗逗孩子："今天小心 UFO！要赶走它，不然它会抓走你的鸡！"', 'The UFO comes today! You could say: "Watch out for the UFO today. Chase it away, or it will take your chicken!"')}</p>` : '';
      return `<div data-ufo-days="${clean(kid.id)}">${state.kids.length > 1 ? `<p class="text-xs font-semibold mb-1.5">${clean(kid.name)}</p>` : ''}
        <div class="ufo-month">${[...L('一二三四五六日', 'MTWTFSS')].map((x) => `<small>${x}</small>`).join('')}${cells.join('')}</div>${joke}</div>`;
    };
    return `<div class="pop-card p-4 space-y-3" id="ufo-card">
      <h3 class="text-sm sm:text-base font-semibold">🛸 ${L('UFO 日历', 'UFO calendar')}</h3>
      <p class="text-xs text-muted">${L(`有 🛸 的那天，孩子打开 Chad 农场就会遇到一次。点它就能赶走，马上得 ${EGG} C。孩子看不到这个日历。`, `On a 🛸 day it comes once while the kid has the Chad farm open. A tap chases it away and pays ${EGG} C at once. The kid cannot see this calendar.`)}</p>
      ${state.kids.map(calendar).join('')}
    </div>`;
  }
  const baseTasks = window.renderParentTasks;
  if (typeof baseTasks === 'function') {
    window.renderParentTasks = function (container) {
      baseTasks.apply(this, arguments);
      if (window.CAASI_APP_EDITION !== 'parent') return;
      if (parentSub('tasks') === 'farm') container.firstElementChild.insertAdjacentHTML('beforeend', parentCard() + ufoCard());
      if (parentSub('tasks') === 'tools') container.querySelectorAll('[data-toggle-task]').forEach((b) => {
        const q = state.tasks.find((x) => x.id === b.dataset.toggleTask);
        const label = L('标成重点', 'Mark as important');
        if (q) b.insertAdjacentHTML('beforebegin', `<button type="button" data-toggle-critical="${b.dataset.toggleTask}" title="${label}" aria-label="${label}" aria-pressed="${q.critical === true}" class="btn-3d ${q.critical ? 'btn-gold' : 'btn-white'} w-8 h-8 text-xs flex items-center justify-center" ${q.critical ? '' : 'style="opacity:.55"'}>⚠️</button>`);
      });
    };
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toggle-critical],[data-keeper-cat],[data-keeper-pace],[data-keeper-fine],[data-keeper-pause]');
    if (!b) return;
    const c = conf() || DEFAULT_KEEPER, d = b.dataset;
    if (d.toggleCritical) {
      const q = state.tasks.find((x) => x.id === d.toggleCritical);
      if (!q) return;
      q.critical = !q.critical;
      AudioEngine.tap(); saveState(true, false, 'config'); renderShell();
    } else if (d.keeperCat) saveKeeper({ cats: c.cats.includes(d.keeperCat) ? c.cats.filter((x) => x !== d.keeperCat) : [...c.cats, d.keeperCat] }, true); // other goals, fresh start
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
