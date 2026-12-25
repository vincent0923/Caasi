/* The kid's pages: quest tiles, check-in, wins. Also the bigger celebrations and the evening reminder. */
(function () {
  'use strict';
  const EVENING = { from: 20 * 60 + 30, times: 3, gap: 10 * 60000, key: 'caasi_evening_v1' };
  const L = (zh, en) => (activeLang() === 'en' ? en : zh);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isToday = (iso) => new Date(iso).toDateString() === familyDate().toDateString();
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const picked = () => window.__todayReviewSelected || (window.__todayReviewSelected = new Set());
  const note = (icon, text) => `<div class="text-center py-10"><div class="text-5xl mb-2">${icon}</div><p class="text-base font-bold">${text}</p></div>`;

  function subIcon(s) {
    const q = state.tasks.find((x) => x.id === s.taskId);
    return (q && q.icon) || (s.initiatedBy === 'parent' ? '🎁' : s.taskId === 'ADHOC' ? '✋' : '⭐');
  }
  function subTitle(s) {
    const q = state.tasks.find((x) => x.id === s.taskId);
    return q && !q.isHomeworkLadder ? taskTitle(q) : s.taskTitle;
  }
  // These need a photo or a choice, so they open the form instead of being ticked
  const needsForm = (q) => q.photoPolicy === 'required' || q.subSingleHint || q.isHomeworkLadder;

  // ===== 1. Quests =====
  /** open, wait (a parent is looking at it), done (no more for now) or late */
  function questStatus(q) {
    if (state.submissions.some((s) => s.taskId === q.id && s.status === 'pending')) return 'wait';
    if ((state.profile.weeklyClaimedIds || []).includes(q.id) || getTaskClaimUsage(q.id).reached) return 'done';
    return isPastDeadline(q) ? 'late' : 'open';
  }
  function questTile(q, i) {
    const st = questStatus(q), usage = getTaskClaimUsage(q.id), repeat = getRepeatInfo(q).mult;
    const small = [];
    if (st === 'wait') small.push(L('爸妈在看', 'Mum & Dad are looking'));
    else if (st === 'done') small.push(usage.daysUntilReset > 0 ? L(`${usage.daysUntilReset} 天后再来`, `Back in ${usage.daysUntilReset} day${usage.daysUntilReset > 1 ? 's' : ''}`) : usage.cap.period === 'day' ? L('今天做完了', 'Done for today') : L('这周做完了', 'Done this week'));
    else if (st === 'late') small.push(L('今天关门了', 'Closed'));
    else {
      if (getDeadlineWindow(q.deadlineType)) small.push(`⏰ ${getCountdownText(q.deadlineType).replace(/([1-9]\d*[dh]) \d+[hm] left/, '$1 left').replace(/([1-9]\d* (天|小时)) \d+ (小时|分)$/, '$1').replace(/ 0 小时|\b0h /, '')}`);
      if (repeat < 1) small.push(`🔁 ${Math.round(repeat * 100)}%`);
      if (q.photoPolicy === 'required') small.push('📸');
      if (usage.cap.max > 1 && usage.cap.max < 6) small.push('●'.repeat(usage.used) + '○'.repeat(usage.cap.max - usage.used));
    }
    const mark = { wait: '⏳', done: '✅', late: '🔒' }[st];
    return `
      <button type="button" ${st === 'done' || st === 'wait' ? `data-quest-info="${st}"` : `data-open-submit="${q.id}"`} class="finch-row kid-tile ${st === 'open' ? '' : 'kid-tile-off'}" style="--i:${i};--tint:${getDomainMeta(q.domain).color}">
        <span class="kid-pic">${q.icon || '⭐'}</span>
        <h3 class="kid-name">${esc(taskTitle(q))}</h3>
        <span class="kid-coins">${cCoinImg('w-5 h-5')} ${getLiveTaskPoints(q)} ${boostPill(q)}</span>
        ${small.length ? `<span class="kid-small">${small.join(' · ')}</span>` : ''}
        ${mark ? `<span class="kid-mark" aria-hidden="true">${mark}</span>` : ''}
      </button>`;
  }
  window.renderChildQuests = function (container) {
    const en = activeLang() === 'en', type = state.domainFilter || 'all', zone = state.zoneFilter || 'all', zonesOpen = state.openFilterMenu === 'zone';
    const order = { open: 0, wait: 1, late: 2, done: 3 };
    const all = state.tasks.filter((q) => q.enabled);
    const list = all.filter((q) => (type === 'all' || q.domain === type) && taskMatchesZone(q, zone))
      .map((q) => [q, order[questStatus(q)]]).sort((a, b) => a[1] - b[1]).map(([q]) => q);
    const pic = (attr, on, icon, label) => `<button type="button" ${attr} aria-pressed="${on}" class="kid-chip ${on ? 'on' : ''}"><span>${icon}</span><small>${label}</small></button>`;
    const z = QUEST_ZONES.find((x) => x.id === zone);
    container.innerHTML = `
      ${renderChildUnboundNotice()}
      <div class="grid grid-cols-5 gap-2 mb-2.5">
        ${pic('data-domain-filter="all"', type === 'all', '🌟', L('全部', 'All'))}
        ${QUEST_DOMAINS.map((d) => pic(`data-domain-filter="${d.id}"`, type === d.id, d.icon, { study: L('学习', 'Learn'), housekeeping: L('家务', 'Home'), health: L('吃饭', 'Eat'), active: L('动一动', 'Move') }[d.id] || (en ? d.labelEn : d.labelZh))).join('')}
      </div>
      <div class="flex gap-2 mb-3">
        <button type="button" data-toggle-filter-menu="zone" aria-expanded="${zonesOpen}" class="btn-3d ${z ? 'btn-blue' : 'btn-white'} flex-1 py-2.5 text-sm font-bold">${z ? `${z.icon} ${en ? z.labelEn : z.labelZh}` : `📍 ${L('哪个房间？', 'Which room?')}`}</button>
        <button id="child-open-adhoc-btn" type="button" class="btn-3d btn-purple flex-1 py-2.5 text-sm font-bold">✋ ${L('我还帮了忙', 'I helped too!')}</button>
      </div>
      ${zonesOpen ? `<div class="pop-card p-2.5 mb-3 grid grid-cols-4 gap-2 kid-drop">
        ${pic('data-zone-filter="all"', zone === 'all', '🏡', L('全部', 'All'))}
        ${QUEST_ZONES.filter((x) => all.some((q) => taskMatchesZone(q, x.id))).map((x) => pic(`data-zone-filter="${x.id}"`, zone === x.id, x.icon, en ? x.labelEn : x.labelZh)).join('')}
      </div>` : ''}
      ${list.length ? `<div class="kid-grid">${list.map(questTile).join('')}</div>` : `
        <div class="pop-card">${note('🔍', L('这里没有任务', 'Nothing here'))}<div class="text-center pb-6"><button type="button" data-reset-all-filters="1" class="btn-3d btn-blue px-5 py-3 text-sm font-bold">${L('看全部', 'Show all')}</button></div></div>`}
    `;
  };

  // ===== 2. Check-in: tap what you did, send everything together =====
  /** Tasks that can be claimed again within days; the weekly ones have their own moment on the quest page */
  const checkInTasks = () => state.tasks.filter((q) => q.enabled && getTaskCap(q).period !== 'week');
  const canPick = (q) => !isPastDeadline(q) && !getTaskClaimUsage(q.id).reached;
  /** Not claimed at all today, or a second go is left ("teeth twice a day") */
  const stillToClaim = () => checkInTasks().filter((q) => canPick(q) && (getTaskCap(q).max > 1 || !state.submissions.some((s) => s.taskId === q.id && s.status !== 'rejected' && isToday(s.createdAt))));

  function pickTile(q, i) {
    const open = canPick(q), on = open && picked().has(q.id), waiting = state.submissions.some((s) => s.taskId === q.id && s.status === 'pending' && isToday(s.createdAt));
    // A box to tick wherever a tap ticks; a camera where the task needs a form of its own
    const box = open && !needsForm(q), mark = !open ? (waiting ? '⏳' : getTaskClaimUsage(q.id).reached ? '✅' : '🔒') : needsForm(q) ? '📷' : '';
    return `
      <button type="button" ${!open ? 'disabled' : needsForm(q) ? `data-open-submit="${q.id}"` : `data-review-toggle="${q.id}"`} aria-pressed="${on}" class="kid-pick ${on ? 'on' : ''} ${open ? '' : 'kid-tile-off'}" style="--i:${i}">
        <span class="kid-pic">${q.icon || '⭐'}</span>
        <span class="kid-name">${esc(taskTitle(q))}</span>
        <span class="kid-coins">${cCoinImg('w-4 h-4')} ${getLiveTaskPoints(q)}</span>
        ${box ? `<span class="kid-mark kid-box ${on ? 'on' : ''}" aria-hidden="true">${on ? '✓' : ''}</span>${waiting ? '<span class="kid-mark kid-again" aria-hidden="true">⏳</span>' : ''}` : mark ? `<span class="kid-mark" aria-hidden="true">${mark}</span>` : ''}
      </button>`;
  }
  function sendBar() {
    const sel = state.tasks.filter((q) => picked().has(q.id)), sum = sel.reduce((n, q) => n + (Number(getLiveTaskPoints(q)) || 0), 0);
    return `<button type="button" data-submit-today-review ${sel.length ? '' : 'disabled'} class="btn-3d ${sel.length ? 'btn-green' : 'btn-white'} w-full py-3.5 text-base font-bold">${sel.length ? `💌 ${L(`送给爸妈（${sel.length} 个）`, `Send ${sel.length} to Mum & Dad`)} · ${cCoinImg('w-5 h-5')} ${sum}` : `☑️ ${L('打勾，再一起送给爸妈', 'Tick, then send to Mum & Dad')}`}</button>`;
  }
  window.renderChildTodayReview = function (container) {
    const rank = (q) => (canPick(q) ? 0 : 1);
    checkInTasks().forEach((q) => { if (!canPick(q)) picked().delete(q.id); });
    const list = checkInTasks().sort((a, b) => rank(a) - rank(b));
    container.innerHTML = `
      ${renderChildUnboundNotice()}
      <div class="flex items-center justify-between gap-2 mb-3 px-1">
        <h2 class="text-xl font-bold">🙋 ${L('今天做了哪些？', 'What did you do today?')}</h2>
        ${picked().size ? `<button type="button" data-review-clear class="btn-3d btn-white px-3 py-2 text-xs font-bold">${L('重选', 'Clear')}</button>` : `<button type="button" data-review-select-all class="btn-3d btn-white px-3 py-2 text-xs font-bold">${L('全选', 'All')}</button>`}
      </div>
      ${list.length ? `<div class="kid-picks">${list.map(pickTile).join('')}</div><div class="kid-sendbar ${picked().size ? '' : 'is-empty'}">${sendBar()}</div>` : `<div class="pop-card">${note('🌈', L('今天没有任务', 'Nothing today'))}</div>`}
    `;
  };

  /** Claims every ticked task that is still allowed. Returns their icons. */
  function sendPicked() {
    const nowIso = stamp(), sent = [];
    [...picked()].forEach((id, i) => {
      const q = state.tasks.find((x) => x.id === id && x.enabled);
      if (!q) return;
      if (isPastDeadline(q)) { refuseLateClaim(q); return; }
      if (getTaskClaimUsage(q.id).reached) return;
      const pts = getLiveTaskPoints(q);
      state.submissions.unshift({
        id: `SUB-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`, taskId: q.id, taskTitle: taskTitle(q), domain: q.domain, rarity: q.rarity,
        initiatedBy: 'child', status: 'pending', basePoints: pts, parentAdjustment: 0, finalPoints: pts,
        childNote: '', checkedSubItems: [], beforePhoto: null, afterPhoto: null, parentNote: '', createdAt: nowIso
      });
      sent.push(q.icon || '⭐');
    });
    window.__todayReviewSelected = new Set();
    if (sent.length) {
      saveState(true);
      Juice.sendOff(sent);
      sendPushNotification('Caasi Approval Needed!', `Check-in: ${sent.length} quest${sent.length > 1 ? 's' : ''} to look at`);
    }
    return sent;
  }

  // ===== 3. My wins: one sticker per finished task =====
  window.renderChildHistory = function (container) {
    const en = activeLang() === 'en', coins = window.__childHistoryTab === 'ledger', limit = window.__childHistoryLimit || 30;
    const tab = (id, on, text) => `<button type="button" data-child-history-tab="${id}" aria-pressed="${on}" class="btn-3d py-3 text-sm font-bold ${on ? 'btn-blue' : 'btn-white'}">${text}</button>`;
    const more = (n) => (n > limit ? `<button type="button" data-child-history-more class="btn-3d btn-white w-full py-3 text-sm font-bold">${L('再看一些', 'Show more')}</button>` : '');
    container.innerHTML = `
      <div class="space-y-3.5">
        <div class="grid grid-cols-2 gap-2">${tab('tasks', !coins, `🏆 ${L('我做到的', 'My wins')}`)}${tab('ledger', coins, `🪙 ${L('我的金币', 'My coins')}`)}</div>
        ${coins ? coinPage(limit, more) : winsPage(en, limit, more)}
      </div>`;
  };
  const isWin = (s) => s.status === 'claimed' || s.status === 'approved_unclaimed';
  function sticker(s, i) {
    const cls = { approved_unclaimed: 'gift', pending: 'wait' }[s.status] || '';
    return `<button type="button" data-sticker="${esc(s.id)}" class="kid-sticker ${cls}" style="--i:${i}" aria-label="${esc(subTitle(s))}">${subIcon(s)}${cls ? `<i>${{ gift: '🎁', wait: '⏳' }[cls]}</i>` : ''}</button>`;
  }
  function winsPage(en, limit, more) {
    const subs = state.submissions.slice().sort((a, b) => new Date(getSubHistoryTs(b) || 0) - new Date(getSubHistoryTs(a) || 0));
    const wins = subs.filter(isWin), waiting = subs.filter((s) => s.status === 'pending');
    const byDay = new Map();
    wins.forEach((s) => { const k = getLocalDateKey(getSubHistoryTs(s)); byDay.set(k, [...(byDay.get(k) || []), s]); });
    const box = (title, list) => (list.length ? `<div class="pop-card p-4"><h3 class="text-base font-bold mb-2.5">${title}</h3><div class="kid-stickers">${list.map(sticker).join('')}</div></div>` : '');
    const days = [];
    let left = limit;
    for (const [k, list] of byDay) {
      if (left <= 0) break;
      const show = list.slice(0, left);
      left -= show.length;
      days.push(`<div class="pop-card p-4">
        <div class="flex items-center justify-between gap-2 mb-2.5"><h3 class="text-base font-bold">${formatDateGroupLabel(k, activeLang())}</h3><span class="kid-coins">${cCoinImg('w-5 h-5')} +${list.reduce((n, s) => n + (Number(s.finalPoints ?? s.basePoints) || 0), 0).toLocaleString()}</span></div>
        <div class="kid-stickers">${show.map(sticker).join('')}</div>
      </div>`);
    }
    const badges = state.profile.badges;
    return `
      ${box(`⏳ ${L('爸妈在看', 'Mum & Dad are looking')}`, waiting)}
      ${days.join('') || `<div class="pop-card">${note('🌱', L('做完一个任务，这里就多一张贴纸', 'Finish a quest to get your first sticker'))}</div>`}
      ${more(wins.length)}
      ${badges.length ? `<div class="pop-card p-4"><h3 class="text-base font-bold mb-2.5">🏅 ${L('我的奖章', 'My badges')}</h3><div class="flex flex-wrap gap-2">${badges.map((b) => `<span class="px-3 py-1.5 rounded-full surface-alt border-2 text-xs font-bold" style="border-color:var(--gold-border);">${esc(badgeText(b))}</span>`).join('')}</div></div>` : ''}`;
  }
  function coinPage(limit, more) {
    const moves = state.ledger.filter((r) => r && Number(r.points ?? r.delta)); // an outfit moves no coins
    // Redemptions saved before v55 used delta and subtitle
    const rows = moves.slice(0, limit).map((r) => {
      const n = Number(r.points ?? r.delta) || 0;
      return `<div class="flex items-center gap-3 py-3">
        <span class="text-2xl shrink-0">${n >= 0 ? '⬆️' : '🎁'}</span>
        <div class="min-w-0 flex-1"><p class="font-bold text-sm">${esc((activeLang() === 'en' ? r.titleEn : r.titleZh) || r.title)}</p><p class="text-xs font-bold text-muted mt-0.5">${formatDateGroupLabel(getLocalDateKey(r.time), activeLang())}</p></div>
        <span class="font-bold text-lg shrink-0 tabular-nums" style="color:${n >= 0 ? 'var(--accent-3)' : 'var(--accent-1)'};">${n >= 0 ? '+' : ''}${n.toLocaleString()}</span>
      </div>`;
    }).join('');
    return `<div class="pop-card px-4 py-1 divide-y divide-[var(--border)]">${rows || note('🪙', L('还没有金币记录', 'No coins yet'))}</div>${more(moves.length)}`;
  }

  function dialog(id, html) {
    let d = document.getElementById(id);
    if (!d) { d = document.createElement('dialog'); d.id = id; document.body.appendChild(d); }
    d.innerHTML = `<div class="pop-card p-5">${html}</div>`;
    if (!d.open) d.showModal();
    return d;
  }
  function openSticker(id) {
    const s = state.submissions.find((x) => x.id === id);
    if (!s) return;
    AudioEngine.tap();
    if (s.status === 'approved_unclaimed') { openNextLootModal(); return; }
    const say = s.status === 'pending' ? L('爸妈还在看', 'Mum & Dad are still looking') : s.parentNote;
    dialog('sticker-dialog', `<div class="text-center space-y-2">
      <div class="kid-pic-big">${subIcon(s)}</div>
      <h3 class="text-xl font-bold">${esc(subTitle(s))}</h3>
      ${isWin(s) ? `<div class="text-2xl font-bold" style="color:var(--accent-gold-dark);">${cCoinImg('w-7 h-7')} +${s.finalPoints ?? s.basePoints}</div>` : ''}
      ${say ? `<p class="text-sm font-bold surface-alt border rounded-2xl p-3">💬 ${esc(say)}</p>` : ''}
      <p class="text-xs font-bold text-muted">${formatTime(getSubHistoryTs(s))}</p>
      <button type="button" data-close-dialog="sticker-dialog" class="btn-3d btn-blue w-full py-3 text-base font-bold">OK</button></div>`);
  }

  // ===== 4. Moving pictures =====
  function layer(cls, html, ms) {
    const el = document.createElement('div');
    el.className = `kid-layer ${cls}`;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = html;
    // An open dialog covers the page, so the picture goes inside it
    (document.querySelector('dialog[open]') || document.body).appendChild(el);
    setTimeout(() => el.remove(), ms);
    return el;
  }
  /** What was done drops into a letter and flies to the parents */
  Juice.sendOff = function (icons) {
    AudioEngine.submit(); Juice.vibrate([20, 30, 20]);
    if (calm()) { showToast(L('已经送给爸爸妈妈', 'Sent to Mum & Dad'), 'success'); return; }
    const some = icons.slice(0, 8);
    layer('kid-letter', `${some.map((x, i) => { const a = (i / some.length) * 6.283 - 1.57; return `<span style="--x:${Math.round(Math.cos(a) * 130)}px;--y:${Math.round(Math.sin(a) * 130)}px;--i:${i}">${x}</span>`; }).join('')}<b>💌</b><p>${L('送给爸爸妈妈啦！', 'Off to Mum & Dad!')}</p>`, 1900);
  };
  /** A big picture of what was done, with a different party every time */
  Juice.celebrate = function (icon, title, extra, picture) {
    if (calm()) { if (extra) showToast(`${title} ${extra}`, 'success'); return; }
    layer('kid-party', `<div class="kid-rays"></div><b>${picture ? `<img src="${esc(picture)}" alt="">` : icon}</b><p>${esc(title)}</p>${extra ? `<p class="kid-extra">${esc(extra)}</p>` : ''}`, extra ? 4200 : 2100).classList.toggle('is-long', Boolean(extra));
    const colors = (THEMES[state.profile.activeTheme] || THEMES.nintendo).confetti;
    const parties = [
      () => { const shapes = [confetti.shapeFromText({ text: icon, scalar: 3 })]; for (let i = 0; i < 5; i++) setTimeout(() => confetti({ particleCount: 7, startVelocity: 12, spread: 160, gravity: 0.7, ticks: 190, scalar: 3, shapes, origin: { x: 0.1 + i * 0.2, y: -0.05 } }), i * 130); },
      () => { for (let i = 0; i < 5; i++) setTimeout(() => confetti({ particleCount: 45, spread: 360, startVelocity: 24, ticks: 80, colors, origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 } }), i * 260); },
      () => { for (let i = 0; i < 12; i++) setTimeout(() => [0, 1].forEach((x) => confetti({ particleCount: 5, angle: x ? 120 : 60, spread: 50, colors, origin: { x, y: 0.75 } })), i * 90); },
      () => confetti({ particleCount: 60, spread: 100, startVelocity: 38, scalar: 1.6, shapes: ['star'], colors: ['#FFD700', '#FFB300', '#FFF3B0'], origin: { y: 0.6 } })
    ];
    Juice.lastParty = (Number(Juice.lastParty ?? Math.floor(Math.random() * 4)) + 1) % parties.length;
    try { parties[Juice.lastParty](); } catch (e) { Juice.confettiBurst(); }
  };
  /** Pages slide in from the side of the tab that was tapped */
  const TAB_ORDER = ['quests', 'review', 'themes', 'history'];
  let lastPage = null;
  function animatePage() {
    const page = `${state.childTab}/${window.__childHistoryTab || ''}/${state.domainFilter}/${state.zoneFilter}`, tab = state.childTab;
    if (page === lastPage?.page) return;
    const view = document.getElementById('view-container'), from = TAB_ORDER.indexOf(lastPage?.tab), to = TAB_ORDER.indexOf(tab);
    if (lastPage) {
      view.style.setProperty('--from', from === to ? '0px' : `${to > from ? 46 : -46}px`);
      view.classList.remove('page-in'); void view.offsetWidth; view.classList.add('page-in');
      clearTimeout(animatePage.t); animatePage.t = setTimeout(() => view.classList.remove('page-in'), 900);
      if (from !== to) document.querySelectorAll(`[data-nav-tab="${tab}"] span:first-child`).forEach((x) => x.classList.add('nav-pop'));
    }
    lastPage = { page, tab };
  }

  // ===== 5. Evening reminder: did you claim everything? =====
  function eveningLog() {
    const day = familyDate().toDateString(), kid = state.activeKidId || '';
    let log = null;
    try { log = JSON.parse(localStorage.getItem(EVENING.key)); } catch (e) {}
    return log && log.day === day && log.kid === kid ? log : { day, kid, shown: 0, at: 0 };
  }
  /** An adult took three or more of today's claims in one go */
  function checkedByAdult() {
    const at = state.submissions.filter((s) => s.initiatedBy === 'child' && isWin(s) && s.approvedAt && isToday(s.createdAt)).map((s) => new Date(s.approvedAt).getTime()).sort((a, b) => a - b);
    return at.some((t, i) => at[i + 2] - t <= 10 * 60000);
  }
  const eveningAsk = () => {
    const list = stillToClaim();
    return `
      <div class="text-center mb-3"><div class="text-5xl">🌙</div><h3 class="text-xl font-bold mt-1">${L('睡前看一看，今天还做了哪些？', 'Before bed: did you do any of these?')}</h3></div>
      <div class="kid-picks kid-picks-scroll">${list.map(pickTile).join('')}</div>
      <div class="mt-3">${sendBar()}</div>
      <button type="button" data-evening="none" class="w-full py-3 mt-1 text-sm font-bold text-muted">${L('没有了', 'None of these')}</button>`;
  };
  const eveningShow = (waiting) => `
      <div class="text-center space-y-3">
        <div class="kid-handover"><span>📱</span><b>👩‍🦰👨</b></div>
        <h3 class="text-xl font-bold">${L('把 iPad 拿给爸爸或妈妈看', 'Show this to Mum or Dad')}</h3>
        <div class="kid-stickers justify-center">${waiting.slice(0, 12).map(sticker).join('')}</div>
        <p class="text-sm font-bold text-muted">${L(`${waiting.length} 个任务等他们点头`, `${waiting.length} waiting for a yes`)}</p>
        <button type="button" data-evening="close" class="btn-3d btn-blue w-full py-3.5 text-base font-bold">${L('好的！', 'OK!')}</button>
      </div>`;
  const waitingList = () => state.submissions.filter((s) => s.status === 'pending');
  function showEvening(step) {
    const waiting = waitingList();
    if (step === 'ask' && stillToClaim().length) dialog('evening-dialog', eveningAsk());
    else if (waiting.length) dialog('evening-dialog', eveningShow(waiting));
    else document.getElementById('evening-dialog')?.close();
  }
  function eveningCheck() {
    const now = familyDate(), log = eveningLog();
    if ((window.CAASI_APP_EDITION || 'kid') !== 'kid' || document.hidden) return false;
    if (now.getHours() * 60 + now.getMinutes() < EVENING.from || log.shown >= EVENING.times || now - log.at < EVENING.gap) return false;
    if (document.querySelector('dialog[open]') || document.querySelector('.kid-layer') || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) return false;
    if (state.kids.length > 1 && !getBoundKidIdForDevice()) return false;
    if (checkedByAdult() || (!stillToClaim().length && !waitingList().length)) return false;
    localStorage.setItem(EVENING.key, JSON.stringify({ ...log, shown: log.shown + 1, at: now.getTime() }));
    window.__todayReviewSelected = new Set();
    showEvening('ask');
    AudioEngine.play('coin');
    return true;
  }
  window.caasiEvening = { check: eveningCheck, done: checkedByAdult, paused: false }; // paused: for the tests, which run at any hour
  const tick = () => { if (!caasiEvening.paused) eveningCheck(); };
  // The first look waits for the family's news, so an approval that is on its way counts
  const later = () => setTimeout(tick, 6000);
  later();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) later(); });
  setInterval(tick, 30000);

  // ===== 5. Buttons that move coins have to be held =====
  // A tap by accident must not send a request, open a chest or buy a theme.
  const HOLD = '#confirm-submit-btn, #claim-loot-confirm-btn, #silver-chest-btn, #gold-chest-btn, #buy-theme-confirm, [data-submit-today-review]', HOLD_MS = 800;
  let held = null, heldDone = false;
  const holdButton = (e) => (state.mode === 'child' && e.target.closest ? e.target.closest(HOLD) : null);
  const letGo = () => { if (!held) return; clearTimeout(held.timer); held.b.classList.remove('is-holding'); held = null; };
  document.addEventListener('pointerdown', (e) => {
    letGo(); heldDone = false;
    const b = holdButton(e);
    if (!b || b.disabled) return;
    b.classList.remove('hold-hint');
    b.classList.add('is-holding');
    AudioEngine.tap();
    held = { b, x: e.clientX, y: e.clientY, timer: setTimeout(() => { letGo(); heldDone = true; Juice.vibrate(30); b.click(); }, HOLD_MS) };
  });
  document.addEventListener('pointermove', (e) => { if (held && Math.hypot(e.clientX - held.x, e.clientY - held.y) > 24) letGo(); });
  ['pointerup', 'pointercancel'].forEach((n) => document.addEventListener(n, letGo));
  document.addEventListener('contextmenu', (e) => { if (holdButton(e)) e.preventDefault(); });
  document.addEventListener('click', (e) => {
    const b = holdButton(e);
    // b.click() above is not trusted; a keyboard or screen reader activates the focused button on purpose
    if (!b || !e.isTrusted || (e.detail === 0 && document.activeElement === b)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (!heldDone) hintHold(b);
  }, true);
  window.hintHold = (b) => {
    b.dataset.hint = b.matches('#buy-theme-confirm') ? L('长按购买', 'Long press to buy') : b.matches('#confirm-submit-btn, [data-submit-today-review]') ? L('长按送出', 'Long press to send') : L('长按领奖', 'Long press to claim');
    b.classList.add('hold-hint');
    setTimeout(() => b.classList.remove('hold-hint'), 1800);
  };

  // The chest shakes where it stands, grows slowly to the middle, then the card unfolds from it
  let opening = false;
  window.openChestSlowly = async function (from) {
    if (opening || document.querySelector('dialog[open]')) return;
    const r = from.getBoundingClientRect(), box = document.getElementById('loot-dialog');
    if (calm() || !r.width || !document.body.animate) { openNextLootModal(); return; }
    opening = true;
    const size = Math.min(230, innerWidth * 0.56), start = Math.max(48, Math.min(r.width, r.height)) / size;
    const x = r.left + r.width / 2 - innerWidth / 2, y = r.top + r.height / 2 - innerHeight / 2;
    const layer = Object.assign(document.createElement('div'), { className: 'kid-layer chest-layer' }), gift = getPendingGift();
    const img = Object.assign(document.createElement('img'), { alt: '', src: (gift && gift.chestImg) || (THEMES[state.profile.activeTheme] || {}).chestImg || ASSET_URI('prop_chest') });
    img.style.width = img.style.height = `${size}px`;
    layer.append(img); document.body.append(layer);
    const at = (k, turn, s) => ({ transform: `translate(${x * (1 - k)}px, ${y * (1 - k)}px) rotate(${turn}deg) scale(${s})` });
    try {
      Juice.vibrate([20, 60, 20, 60, 20, 60, 40]);
      await img.animate([0, -13, 12, -15, 14, -16, 15, -10, 0].map((a) => at(0, a, start)), { duration: 950, fill: 'forwards' }).finished;
      layer.classList.add('is-dark'); AudioEngine.play('coin');
      await img.animate([at(0, 0, start), at(1, -4, 0.92), at(1, 4, 1), at(1, 0, 1.12)], { duration: 1100, easing: 'ease-in-out', fill: 'forwards' }).finished;
    } catch (e) { /* cut short: just open it */ }
    opening = false;
    if (state.mode === 'child' && !document.querySelector('dialog[open]')) {
      box.classList.add('from-chest'); openNextLootModal();
      setTimeout(() => box.classList.remove('from-chest'), 700);
    }
    layer.remove();
  };

  window.askBuyTheme = function (id) {
    const th = THEMES[id], pts = Number(state.profile.currentPoints) || 0;
    if (state.profile.unlockedThemes.includes(id) || pts < th.cost) return;
    AudioEngine.tap();
    dialog('buy-theme-dialog', `<div class="text-center space-y-3">
      <div class="text-5xl">${th.emoji}</div>
      <h3 class="text-xl font-bold">${L(`要买「${esc(th.name)}」吗？`, `Buy ${esc(th.name)}?`)}</h3>
      <p class="text-lg font-bold tabular-nums">${cCoinImg('w-5 h-5')} ${pts.toLocaleString()} → ${(pts - th.cost).toLocaleString()}</p>
      <button type="button" id="buy-theme-confirm" data-theme-id="${esc(id)}" class="btn-3d btn-gold w-full py-3.5 text-base font-bold">👇 ${L('长按购买', 'Long press to buy')} · ${th.cost} C</button>
      <button type="button" data-close-dialog="buy-theme-dialog" class="btn-3d btn-white w-full py-3 text-base font-bold">${L('先不买', 'Not now')}</button></div>`);
  };

  // ===== Taps =====
  document.addEventListener('click', (e) => {
    if (state.mode !== 'child') return;
    const at = (sel) => e.target.closest(sel);
    const evening = () => Boolean(document.getElementById('evening-dialog')?.open);
    const redraw = () => {
      renderShell();
      if (!evening()) return;
      const top = document.querySelector('.kid-picks-scroll')?.scrollTop || 0;
      showEvening('ask');
      const box = document.querySelector('.kid-picks-scroll');
      if (box) box.scrollTop = top;
    };
    const toggle = at('[data-review-toggle]')?.dataset.reviewToggle;
    if (toggle) {
      const on = !picked().delete(toggle);
      if (on) picked().add(toggle);
      AudioEngine.play(on ? 'coin' : 'tap'); Juice.vibrate(12);
      redraw();
      if (on) document.querySelectorAll(`[data-review-toggle="${CSS.escape(toggle)}"]`).forEach((b) => b.classList.add('just-on'));
      return;
    }
    if (at('[data-review-select-all]')) { checkInTasks().filter((q) => canPick(q) && !needsForm(q)).forEach((q) => picked().add(q.id)); AudioEngine.tap(); redraw(); return; }
    if (at('[data-review-clear]')) { picked().clear(); AudioEngine.tap(); redraw(); return; }
    if (at('[data-submit-today-review]')) {
      const was = evening();
      if (!sendPicked().length) { redraw(); return; }
      renderShell();
      if (was) setTimeout(() => showEvening('show'), calm() ? 0 : 1500);
      return;
    }
    const buy = at('#buy-theme-confirm')?.dataset.themeId;
    if (buy) { document.getElementById('buy-theme-dialog').close(); buyThemeNow(buy); return; }
    const ev = at('[data-evening]')?.dataset.evening;
    if (ev) { AudioEngine.tap(); if (ev === 'none' && waitingList().length) showEvening('show'); else document.getElementById('evening-dialog').close(); return; }
    const st = at('[data-sticker]')?.dataset.sticker;
    if (st) { openSticker(st); return; }
    const info = at('[data-quest-info]')?.dataset.questInfo;
    if (info) { AudioEngine.tap(); showToast(info === 'wait' ? L('⏳ 爸爸妈妈正在看', '⏳ Mum & Dad are looking at it') : L('✅ 这个做完啦', '✅ This one is done'), 'info'); }
  });

  const prevRender = window.renderShell;
  window.renderShell = function () {
    const r = prevRender.apply(this, arguments);
    if (state.mode === 'child') animatePage();
    return r;
  };
  renderShell();
})();
