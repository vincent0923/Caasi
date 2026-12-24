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
    if (cap.period === 'day') return Math.min(3, cap.max);
    if (cap.period === 'days') return cap.max / (cap.intervalDays || 3);
    if (cap.period === 'week') return cap.max / 7;
    return q.deadlineType === 'daily_2130' ? 1 : 1 / 7;
  }
  /* Each day compares the stars done in important tasks with a target.
     Reaching it gives +20 (more for extra work). Doing less than half costs 1/21 of the full mood, so it takes
     three weeks of not keeping up until the hero is caught. One full day of tasks sets him free. */
  function getKeeperState(nowMs = Date.now()) {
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
    return state.tasks.filter((q) => isImportant(q, c) && !waiting.has(q.id) && !getTaskClaimUsage(q.id).reached)
      .sort((a, b) => Number(b.critical === true) - Number(a.critical === true) || (last[a.id] || 0) - (last[b.id] || 0));
  }
  Object.assign(window, { getKeeperState, getKeeperTasks });

  // ===== 2. Stage scene =====
  const stageEl = document.querySelector('.finch-stage-bg');
  const heroBtn = document.getElementById('stage-hero-btn');
  const avatar = document.getElementById('stage-hero-avatar');
  const add = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; };
  const keeperBtn = add('button', 'keeper-actor hidden', stageEl);
  keeperBtn.id = 'stage-keeper-btn'; keeperBtn.type = 'button';
  const keeperSprite = add('span', 'scene-sprite', keeperBtn);
  const keeperBubble = add('span', 'keeper-bubble hidden', keeperBtn);
  const heroSprite = add('span', 'scene-sprite', avatar);
  const cageEl = add('img', 'scene-cage hidden', avatar);
  cageEl.alt = '';
  const propEl = add('span', 'scene-prop hidden', stageEl);
  const TICK = 100;
  const hero = { el: heroBtn, sprite: heroSprite, x: 0, flip: false };
  const keeper = { el: keeperBtn, sprite: keeperSprite, x: -120, flip: false };
  let scene = null; // { theme, form, stage, caught, chase }
  let run = 0; // raising it stops the current script
  const heroForm = () => getActiveHeroForm(scene.th.id);

  function show(a, sheet, name, i) {
    const [from, n] = sheet.frames[name] || sheet.frames.walk;
    const total = Math.max(...Object.values(sheet.frames).map(([f, c]) => f + c));
    if (a.src !== sheet.img) { a.src = sheet.img; a.sprite.style.backgroundImage = `url("${sheet.img}")`; a.sprite.style.backgroundSize = `${total * 100}% 100%`; }
    a.sprite.style.backgroundPosition = `${((from + (i % n)) / (total - 1)) * 100}% 0`;
    a.sprite.style.transform = a.flip ? 'scaleX(-1)' : '';
  }
  const place = (a) => { a.el.style.transform = `translateX(${Math.round(a.x)}px)`; };
  const heroSheet = () => ({ img: heroForm().move, frames: scene.th.scene.heroFrames });
  const keeperSheet = () => scene.th.scene.keeper.stages[scene.stage - 1];
  const sheetOf = (a) => (a === hero ? heroSheet() : keeperSheet());
  function rest(a) {
    if (a === hero) { avatar.classList.remove('is-moving'); hero.flip = false; }
    else show(keeper, keeperSheet(), 'idle', 0);
  }
  const resting = () => document.hidden || state.mode !== 'child' || Boolean(document.querySelector('dialog[open]')) || !stageEl.offsetParent || stageEl.getBoundingClientRect().bottom < 0;
  // One step of a script. Scripts stop here when the scene changes and wait here while nobody can see them.
  async function tick(id, ms = TICK) {
    do await new Promise((r) => setTimeout(r, ms)); while (id === run && resting());
    if (id !== run) throw tick;
  }
  const wait = async (id, ms) => { for (let t = 0; t < ms; t += 500) await tick(id, Math.min(500, ms - t)); };
  async function play(id, a, name, loops = 1, ms = 260) {
    const n = (sheetOf(a).frames[name] || [0, 1])[1];
    if (a === hero) avatar.classList.add('is-moving');
    for (let i = 0; i < n * loops; i++) { show(a, sheetOf(a), name, i); await tick(id, ms); }
    rest(a);
  }
  // speed in pixels per second; until() may end the walk early
  async function walk(id, a, target, speed) {
    if (a === hero) avatar.classList.add('is-moving');
    a.flip = target < a.x;
    for (let i = 0; Math.abs(target - a.x) > 1; i++) {
      const step = (speed * TICK) / 1000;
      a.x += Math.max(-step, Math.min(step, target - a.x));
      show(a, sheetOf(a), 'walk', i); place(a);
      await tick(id);
    }
    a.flip = false;
    rest(a);
  }
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  function say(text, ms = 2600) {
    keeperBubble.textContent = text;
    keeperBubble.classList.remove('hidden');
    clearTimeout(say.timer);
    say.timer = setTimeout(() => keeperBubble.classList.add('hidden'), ms);
  }
  const line = () => { const k = scene.caught ? scene.th.scene.keeper.caught : keeperSheet(); return pick(en() ? k.linesEn : k.linesZh); };
  function prop(name, x) {
    const i = scene.th.scene.props.names.indexOf(name);
    propEl.classList.toggle('hidden', i < 0);
    if (i < 0) return;
    Object.assign(propEl.style, { backgroundImage: `url("${scene.th.scene.props.img}")`, backgroundPosition: `${(i / Math.max(1, scene.th.scene.props.names.length - 1)) * 100}% 0`, left: `${Math.round(x)}px` });
  }
  // Positions: hero.x is an offset from his normal place, keeper.x is his centre on the stage
  function heroHome() { const s = stageEl.getBoundingClientRect(), b = heroBtn.getBoundingClientRect(); return b.left - s.left + b.width / 2 - hero.x; }
  const width = () => stageEl.clientWidth;
  const keeperHome = () => Math.max(34, Math.min(heroHome() - 120, width() * 0.2));

  // Once around the farm: out on the right, back in from the left
  async function lap(id, a, speed, home) {
    await walk(id, a, (a === hero ? width() - heroHome() : width()) + 90, speed);
    a.x = a === hero ? -heroHome() - 90 : -90; place(a);
    await walk(id, a, home, speed);
  }
  const acts = {
    async lap(id) { await lap(id, hero, 130, 0); },
    async stroll(id) {
      const to = (Math.random() < 0.5 ? -1 : 1) * (30 + Math.random() * Math.min(120, width() * 0.15));
      await walk(id, hero, to, 60); await play(id, hero, 'eat', 2); await wait(id, 700); await walk(id, hero, 0, 60);
    },
    async feed(id, food = 'grain', act = 'feed') {
      const home = heroHome();
      await walk(id, hero, 30, 60);
      await walk(id, keeper, Math.max(20, home - 92), 55);
      await Promise.all([play(id, keeper, act, 3, 320), wait(id, 700).then(() => prop(food, home + 78))]);
      say(line());
      await play(id, hero, 'eat', 5);
      await play(id, hero, 'happy', 3, 200);
      prop('', 0);
      await Promise.all([walk(id, keeper, keeperHome(), 55), walk(id, hero, 0, 50)]);
    },
    water: (id) => acts.feed(id, 'water', 'water'),
    worm: (id) => acts.feed(id, 'worm', 'feed'),
    async pet(id) {
      await walk(id, keeper, heroHome() - 62, 55);
      await Promise.all([play(id, keeper, 'pet', 4, 240), play(id, hero, 'happy', 7, 210)]);
      say('❤️', 1800);
      await wait(id, 900);
      await walk(id, keeper, keeperHome(), 55);
    },
    async drink(id) { await play(id, keeper, 'drink', 2, 420); await wait(id, 600); say(line()); },
    async talk(id) { say(line(), 3400); await play(id, keeper, 'talk', 6, 260); },
    async stare(id) { await walk(id, keeper, heroHome() - 80, 30); say(line()); await wait(id, 2600); await walk(id, keeper, keeperHome(), 45); },
    // The longer tasks are neglected, the smaller the gap and the faster he runs
    async chase(id) {
      const gap = 118 - 56 * scene.chase, behind = Math.max(24, heroHome() - gap);
      await walk(id, keeper, behind, 14 + 16 * scene.chase);
      if (Math.random() < 0.6) { say(line()); await wait(id, 1800); }
      const speed = 150;
      const follow = async () => { await wait(id, Math.round(700 - 450 * scene.chase)); await lap(id, keeper, speed - 25 + 25 * scene.chase, behind); };
      await Promise.all([lap(id, hero, speed, 0), follow()]);
    },
    async gloat(id) { say(line(), 3400); await play(id, keeper, 'gloat', 6, 300); }
  };
  const SCRIPTS = { 1: ['feed', 'water', 'worm', 'pet', 'pet', 'lap', 'stroll'], 2: ['drink', 'talk', 'stare', 'stroll', 'lap'], 3: ['chase'] };

  async function direct(id) {
    let previous = '';
    try {
      const target = scene.caught ? heroHome() - 88 : scene.stage === 3 ? Math.max(24, heroHome() - 118 + 56 * scene.chase) : keeperHome();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { keeper.x = target; place(keeper); rest(keeper); return; }
      await walk(id, keeper, target, 60);
      for (;;) {
        await wait(id, 2500 + Math.random() * (scene.stage === 3 ? 3500 : 6000));
        const names = scene.caught ? ['gloat'] : SCRIPTS[scene.stage];
        const name = pick(names.length > 1 ? names.filter((n) => n !== previous) : names);
        previous = name;
        await acts[name](id);
      }
    } catch (e) { if (e !== tick) console.warn('keeper', e); }
  }

  function renderKeeper() {
    const th = THEMES[document.documentElement.dataset.theme];
    const k = getKeeperState();
    const on = state.mode === 'child' && th && th.scene && k.on;
    if (!on) {
      if (scene) { run++; scene = null; hero.x = 0; place(hero); avatar.classList.remove('is-moving'); }
      keeperBtn.classList.add('hidden'); cageEl.classList.add('hidden'); propEl.classList.add('hidden');
      return;
    }
    const before = scene;
    scene = { th, stage: k.stage, caught: k.caught, chase: k.chase };
    keeperBtn.classList.remove('hidden');
    const s = keeperSheet();
    keeperBtn.setAttribute('aria-label', en() ? s.nameEn : s.nameZh);
    if (cageEl.getAttribute('src') !== th.scene.cage) cageEl.src = th.scene.cage;
    cageEl.classList.toggle('hidden', !k.caught);
    keeperBtn.classList.toggle('in-front', k.caught); // his bubble must not hide behind the cage
    // A new coat, a new theme or a rescue starts a new script; small changes are picked up by the next act
    if (before && before.th === th && before.stage === k.stage && before.caught === k.caught) return;
    run++;
    hero.x = 0; place(hero); avatar.classList.remove('is-moving'); propEl.classList.add('hidden');
    if (!before) keeper.x = -90;
    place(keeper); rest(keeper);
    if (before && before.th === th && k.mood > 0 && (before.caught && !k.caught || before.stage > k.stage)) {
      const bubble = document.getElementById('hero-speech-bubble');
      bubble.textContent = before.caught ? L('自由啦！谢谢你！', 'I am free! Thank you!') : L('呼！谢谢你！', 'Phew! Thank you!');
      bubble.classList.remove('hidden');
      setTimeout(() => bubble.classList.add('hidden'), 3000);
      Juice.confettiBurst();
    }
    direct(run);
  }

  // Tapping him explains what is going on
  const dlg = add('dialog', '', document.body);
  dlg.id = 'keeper-dialog';
  dlg.setAttribute('aria-labelledby', 'keeper-name');
  dlg.innerHTML = `<div class="pop-card p-5 text-center">
    <img id="keeper-face" alt="" class="h-36 mx-auto object-contain">
    <h3 id="keeper-name" class="text-xl font-bold mt-1"></h3>
    <div class="keeper-meter mt-2" role="img"><span>😈</span><div><i id="keeper-meter-bar"></i></div><span>😊</span></div>
    <p id="keeper-say" class="text-sm font-bold mt-3 p-3 rounded-2xl surface-alt"></p>
    <div id="keeper-tasks" class="space-y-2 mt-3"></div>
    <button type="button" data-keeper-close class="btn-3d btn-white w-full py-3 mt-3 font-bold text-sm"></button></div>`;
  keeperBtn.addEventListener('click', () => {
    if (!scene) return;
    const k = getKeeperState(), man = scene.th.scene.keeper, s = keeperSheet(), c = conf();
    AudioEngine.tap(); Juice.vibrate(20);
    const list = getKeeperTasks().slice(0, 3);
    const names = list.slice(0, 2).map((q) => L(`「${taskTitle(q)}」`, `"${taskTitle(q)}"`));
    const coins = Math.max(0, Number(c.fine) || 0);
    let text = !list.length ? L('今天能做的重点任务你都做完了，谢谢你！', 'You did every important quest you can do today. Thank you!') : k.caught ? L(man.caught.sayZh, man.caught.sayEn) : L(s.sayZh, s.sayEn);
    text = text.replace('{tasks}', () => names.join(L('和', ' or ')));
    if (k.caught && coins) text += L(` 在那之前，每天要交 ${coins} C！`, ` Until then it costs ${coins} coins a day!`);
    document.getElementById('keeper-face').src = s.portrait;
    document.getElementById('keeper-name').textContent = en() ? s.nameEn : s.nameZh;
    document.getElementById('keeper-meter-bar').style.width = `${Math.round(k.mood)}%`;
    dlg.querySelector('.keeper-meter').setAttribute('aria-label', L(`心情 ${Math.round(k.mood)}%`, `Mood ${Math.round(k.mood)}%`));
    document.getElementById('keeper-say').textContent = text;
    document.getElementById('keeper-tasks').replaceChildren(...list.map((q) => {
      const b = add('button', 'btn-3d btn-green w-full py-3 px-3 font-bold text-sm', dlg);
      b.type = 'button'; b.dataset.keeperGoto = q.id; b.textContent = `${q.icon || '⭐'} ${taskTitle(q)} ➔`;
      return b;
    }));
    dlg.querySelector('[data-keeper-close]').textContent = L('知道啦！', 'OK, OK!');
    dlg.showModal();
  });
  dlg.addEventListener('click', (e) => {
    const id = e.target.closest('[data-keeper-goto]')?.dataset.keeperGoto;
    if (!id && !e.target.closest('[data-keeper-close]')) return;
    AudioEngine.tap();
    dlg.close();
    if (!id) return;
    Object.assign(state, { childTab: 'quests', starFilter: 'all', domainFilter: 'all', zoneFilter: 'all', openFilterMenu: null });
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
    const today = dayNo(Date.now());
    const known = new Set(state.ledger.map((l) => l && l.id));
    const due = getKeeperState().fineDays.filter((d) => d > today - 7 && !known.has(`L-KEEPER-${d}`)); // a week at most after a break
    due.forEach((d) => {
      const points = Math.min(fine, Math.max(0, Number(state.profile.currentPoints) || 0));
      state.profile.currentPoints -= points;
      state.ledger.unshift({ id: `L-KEEPER-${d}`, type: 'spend', title: 'Chad was caught!', points: -points, note: 'Finish important quests to set him free', time: new Date().toISOString() });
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
    if (restart || !state.keeper.since) state.keeper.since = Date.now();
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
      <p class="text-xs text-muted">${L(`重点任务做得少，农场主会慢慢变成厨师去追 Chad，约 ${DAYS_TO_CATCH} 天没跟上就会抓住它。`, `When these are neglected, the farmer slowly turns into a cook who chases Chad and catches him after about ${DAYS_TO_CATCH} days.`)}</p>
      <div class="flex flex-wrap gap-1.5">${QUEST_DOMAINS.map((d) => seg('cat', d.id, `${d.icon} ${L(d.labelZh, d.labelEn)}`, c.cats.includes(d.id))).join('')}</div>
      <p class="text-xs text-muted">${L(`另外，点任务旁的 ⚠️ 可以单独标成重点，分量加倍。已标 ${marked} 个。`, `Tap ⚠️ on a task to mark it on its own; it counts double. ${marked} marked.`)}</p>
      <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold">${L('要求', 'Pace')}</span>${[['easy', L('轻松', 'Easy')], ['normal', L('普通', 'Normal')], ['hard', L('严格', 'Hard')]].map(([v, l]) => seg('pace', v, l, c.pace === v)).join('')}
        <span class="text-muted">${c.paused ? '' : L(`每天约 ${k.target.toFixed(1)}★，今天 ${k.today}★`, `about ${k.target.toFixed(1)}★ a day, ${k.today}★ today`)}</span></div>
      <div class="flex flex-wrap items-center gap-1.5 text-xs"><span class="font-semibold">${L('抓住后每天扣', 'Daily cost once caught')}</span>${[0, 50, 100].map((v) => seg('fine', v, v ? `${v} C` : L('不扣', 'None'), Number(c.fine) === v)).join('')}
        <button type="button" data-keeper-pause class="caasi-cap-btn ml-auto">${c.paused ? L('▶ 重新开始', '▶ Start again') : L('⏸ 放假暂停', '⏸ Pause')}</button></div>
    </div>`;
  }
  const baseTasks = window.renderParentTasks;
  if (typeof baseTasks === 'function') {
    window.renderParentTasks = function (container) {
      baseTasks.apply(this, arguments);
      if (window.CAASI_APP_EDITION !== 'parent') return;
      const head = container.querySelector('.pop-card');
      if (head) head.insertAdjacentHTML('afterend', parentCard());
      container.querySelectorAll('[data-toggle-task]').forEach((b) => {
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
