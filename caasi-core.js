'use strict';
const cCoinImg = (cls = 'w-4 h-4') => `<img src="./c-coin.svg" alt="C" class="inline-block align-[-3px] shrink-0 ${cls}">`;

function getDefaultState() {
  return {
    mode: 'child',
    lang: { child: 'en', parent: 'zh' }, // INDEPENDENT PER-ROLE LANGUAGE!
    childTab: 'quests',
    shopSubTab: 'themes',
    parentTab: 'approvals',
    activeParent: 'dad',
    domainFilter: 'all',
    rarityFilter: 'all',
    starFilter: 'all',
    zoneFilter: 'all',
    openFilterMenu: null,
    updatedAt: Date.now(),
    swapFrom: 'points',
    swapTo: 'st',
    swapUnits: 1,
    profile: {
      currentPoints: 0, screenTimeMins: 0, pocketMoneyAud: 0,
      totalXP: 0, masteryXP: 0, baseLevel: 0, completedQuests: 0,
      bedtimeStreak: 0, weeklyPoints: 0,
      silverClaimed: false, goldClaimed: false, weeklyClaimedIds: [],
      activeTheme: 'nintendo', unlockedThemes: ['nintendo'],
      selectedFormTier: null,
      badges: []
    },
    security: { pin: '202688', recoveryQuestion: '我们家的复原密语 / Family Secret Word?', recoveryAnswer: 'FAMILY', failedAttempts: 0, lockoutUntil: 0 },
    notifications: { ntfyTopic: '', dadTopic: '', mumTopic: '', webhookUrl: '', browserEnabled: false },
    cloudSync: { dbUrl: 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app', familyCode: '' },
    tasks: JSON.parse(JSON.stringify(DEFAULT_TASKS)),
    submissions: [],
    redemptions: [],
    ledger: []
  };
}

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const merged = Object.assign(getDefaultState(), parsed);
    merged.profile = Object.assign(getDefaultState().profile, parsed.profile || {});
    merged.profile.screenTimeMins = Math.max(0, Number(merged.profile.screenTimeMins) || 0);
    merged.profile.pocketMoneyAud = Math.max(0, Number(merged.profile.pocketMoneyAud) || 0);
    merged.lang = Object.assign(getDefaultState().lang, parsed.lang || {});
    merged.cloudSync = Object.assign(getDefaultState().cloudSync, parsed.cloudSync || {});
    if (!merged.cloudSync.dbUrl) merged.cloudSync.dbUrl = 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app';
    // Refresh preset task Simplified Chinese titles & subItems without losing user progress
    if (Array.isArray(merged.tasks)) {
      const defMap = {};
      DEFAULT_TASKS.forEach(d => { defMap[d.id] = d; });
      merged.tasks = merged.tasks.map(t => defMap[t.id]
        ? Object.assign({}, t, { title: defMap[t.id].title, titleEn: defMap[t.id].titleEn, domain: defMap[t.id].domain, stars: defMap[t.id].stars, zone: defMap[t.id].zone, zones: defMap[t.id].zones, subItems: defMap[t.id].subItems, subItemsEn: defMap[t.id].subItemsEn })
        : Object.assign({ stars: getTaskStars(t), zone: t.zone || 'kid_room' }, t));
      // Auto-add newly introduced preset tasks (e.g. Milk, WuKong HW, Garden) if not present
      const existingIds = new Set(merged.tasks.map(x => x.id));
      DEFAULT_TASKS.forEach(d => { if (!existingIds.has(d.id)) merged.tasks.push(JSON.parse(JSON.stringify(d))); });
    }
    return merged;
  } catch (e) { return getDefaultState(); }
}

function activeLang() {
  return state.mode === 'parent' ? (state.lang.parent || 'zh') : (state.lang.child || 'en');
}
function T() { return I18N[activeLang()] || I18N.en; }
function taskTitle(t) { return activeLang() === 'en' ? (t.titleEn || t.title) : (t.title || t.titleEn); }
function taskDesc(t) { return activeLang() === 'en' ? (t.descEn || t.desc || '') : (t.desc || t.descEn || ''); }
function taskSubs(t) { return activeLang() === 'en' ? (t.subItemsEn || t.subItems || []) : (t.subItems || t.subItemsEn || []); }

function getCloudEndpoint() {
  const base = (state.cloudSync.dbUrl || '').trim().replace(/\/+$/, '');
  const code = (state.cloudSync.familyCode || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
  if (!base || !base.startsWith('https://') || !code) return null;
  return `${base}/starquest_families/${code}.json`;
}

async function pushToCloud() {
  const url = getCloudEndpoint();
  if (!url) return;
  try {
    const payload = {
      updatedAt: state.updatedAt,
      profile: state.profile,
      tasks: state.tasks,
      submissions: state.submissions,
      redemptions: state.redemptions,
      ledger: state.ledger,
      security: state.security
    };
    await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  } catch (e) { /* Fail gracefully when offline */ }
}

async function pullFromCloud(silent = true) {
  const url = getCloudEndpoint();
  if (!url) return;
  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const remote = await res.json();
    if (remote && remote.updatedAt && remote.updatedAt > (state.updatedAt || 0)) {
      state.updatedAt = remote.updatedAt;
      if (remote.profile) state.profile = Object.assign(state.profile, remote.profile);
      if (remote.tasks) state.tasks = remote.tasks;
      if (remote.submissions) state.submissions = remote.submissions;
      if (remote.redemptions) state.redemptions = remote.redemptions;
      if (remote.ledger) state.ledger = remote.ledger;
      if (remote.security) state.security = remote.security;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));



renderShell();
      if (!silent) showToast(activeLang() === 'en' ? 'Synced latest family data from cloud!' : '已从云端同步最新家庭数据！', 'success');
    }
  } catch (e) {}
}

function saveState(syncCloud = true) {
  state.updatedAt = Date.now();
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { showToast('Storage nearly full', 'warn'); }
  if (syncCloud) pushToCloud();
}

// Auto-poll cloud every 6s when Firebase Realtime DB is configured
let cloudPollTimer = null;
function startCloudPolling() {
  if (cloudPollTimer) clearInterval(cloudPollTimer);
  cloudPollTimer = setInterval(() => { if (getCloudEndpoint()) pullFromCloud(true); }, 6000);
}
startCloudPolling();

function applyTheme(themeId) {
  const t = THEMES[themeId] ? themeId : 'nintendo';
  const th = THEMES[t];
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.lang = activeLang() === 'en' ? 'en' : 'zh-CN';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', th.swatches[0]);
  // Swap Home Stage backdrop & Home Hero character to match the active theme's full art style!
  const stageBgEl = document.querySelector('.finch-stage-bg');
  if (stageBgEl && th.stageImg) stageBgEl.style.backgroundImage = `url('${th.stageImg}')`;
  const heroImgEl = document.querySelector('#stage-hero-avatar img');
  const activeForm = getActiveHeroForm(t);
  if (heroImgEl && activeForm && activeForm.img) {
    heroImgEl.src = activeForm.img;
    heroImgEl.style.filter = getHeroAuraFilter(activeForm.tier, th);
  }
}

// ==========================================
// 4. NOTIFICATIONS & HELPERS
// ==========================================
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container'); if (!container) return;
  // Prevent toast stacking spam on rapid taps: dedupe same message & cap at 2 visible
  Array.from(container.children).forEach(ch => { if (ch.textContent === msg) ch.remove(); });
  while (container.children.length >= 2) container.firstElementChild.remove();
  const colors = { info: 'bg-[#1E293B] text-white border-[#38BDF8]', success: 'bg-[#16A34A] text-white border-[#15803D]', gold: 'bg-[#FFC800] text-[#3B2000] border-[#CA8A04]', warn: 'bg-[#DC2626] text-white border-[#991B1B]' };
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-4 py-3 rounded-2xl border-b-4 shadow-lg font-extrabold text-sm flex items-center gap-2 transition-all ${colors[type] || colors.info}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(-8px)'; setTimeout(() => el.remove(), 220); }, 3200);
}

async function sendPushNotification(title, body, targetRole = 'all') {
  if (state.notifications.browserEnabled && 'Notification' in window && Notification.permission === 'granted') {
    try { new Notification(title, { body }); } catch (e) {}
  }
  const topics = new Set();
  const shared = (state.notifications.ntfyTopic || '').trim();
  const dadT = (state.notifications.dadTopic || '').trim();
  const mumT = (state.notifications.mumTopic || '').trim();
  if (targetRole === 'dad') { if (dadT) topics.add(dadT); else if (shared) topics.add(shared); }
  else if (targetRole === 'mum') { if (mumT) topics.add(mumT); else if (shared) topics.add(shared); }
  else { if (shared) topics.add(shared); if (dadT) topics.add(dadT); if (mumT) topics.add(mumT); }

  for (const tp of topics) {
    try {
      const headers = { 'Title': title };
      if (targetRole === 'dad' || targetRole === 'mum') headers['Priority'] = 'high';
      await fetch(`https://ntfy.sh/${encodeURIComponent(tp)}`, { method: 'POST', headers, body });
    } catch (e) {}
  }
  const hook = (state.notifications.webhookUrl || '').trim();
  if (hook && hook.startsWith('https://')) { try { await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, body, targetRole, timestamp: new Date().toISOString() }) }); } catch (e) {} }
}


function getHomeworkTier(dayIndex) {
  // 1=Mon (1100), 2=Tue (800), 3=Wed (500), 4=Thu (200)
  if (dayIndex === 1) return { day: 1, pts: 1100, labelEn: 'Mon Night (+900 Early!)', labelZh: '周一晚完成（早3天 +900!）' };
  if (dayIndex === 2) return { day: 2, pts: 800, labelEn: 'Tue Night (+600 Early!)', labelZh: '周二晚完成（早2天 +600!）' };
  if (dayIndex === 3) return { day: 3, pts: 500, labelEn: 'Wed Night (+300 Early!)', labelZh: '周三晚完成（早1天 +300!）' };
  return { day: 4, pts: 200, labelEn: 'Thu Night (On Time)', labelZh: '周四晚完成（准时达标）' };
}
function getLiveTaskPoints(q) {
  if (!q.isHomeworkLadder) return q.basePoints;
  const d = new Date().getDay();
  return getHomeworkTier(d >= 1 && d <= 4 ? d : 4).pts;
}

const RARITY_MASTERY_XP = { common: 10, rare: 25, epic: 60, legendary: 100 };

function getMasteryGainForTask(taskId, rarity) {
  if (rarity && RARITY_MASTERY_XP[rarity]) return RARITY_MASTERY_XP[rarity];
  const found = (state && state.tasks || []).find(t => t.id === taskId);
  if (found && RARITY_MASTERY_XP[found.rarity]) return RARITY_MASTERY_XP[found.rarity];
  return 25;
}

function getLevelInfo() {
  const p = (state && state.profile) || {};
  const mastery = Math.max(0, Number(p.masteryXP) || 0);
  const baseLv = Math.max(0, Math.min(99, Number(p.baseLevel) || 0));
  const earnedLv = Math.floor(mastery / 100);
  const level = Math.max(0, Math.min(99, baseLv + earnedLv));
  const currentInLevel = level >= 99 ? 100 : (mastery % 100);
  const titles = T().titles;
  const titleIdx = level === 0 ? 0 : Math.min(titles.length - 1, Math.floor(level / 3));
  return { level, currentInLevel, needed: 100, pct: Math.min(100, currentInLevel), title: titles[titleIdx], completedQuests: Number(p.completedQuests) || 0, masteryXP: mastery };
}

function getEvolutionInfo(levelOverride) {
  const lv = (typeof levelOverride === 'number') ? levelOverride : getLevelInfo().level;
  if (lv >= 15) return { tier: 3, maxTier: 3, nextLv: 15, prevLv: 15, pct: 100, roman: 'III' };
  if (lv >= 5) return { tier: 2, maxTier: 3, nextLv: 15, prevLv: 5, pct: Math.min(100, Math.round(((lv - 5) / 10) * 100)), roman: 'II' };
  return { tier: 1, maxTier: 3, nextLv: 5, prevLv: 0, pct: Math.min(100, Math.round((lv / 5) * 100)), roman: 'I' };
}

function getDisplayTier() {
  const maxUnlocked = getEvolutionInfo().tier;
  const chosen = state.profile.selectedFormTier;
  if (chosen && chosen >= 1 && chosen <= maxUnlocked) return chosen;
  return maxUnlocked;
}

function getActiveHeroForm(themeId) {
  const th = THEMES[themeId] || THEMES.nintendo;
  const tier = getDisplayTier();
  return (th.forms && th.forms[tier - 1]) ? th.forms[tier - 1] : { tier: 1, img: th.heroImg, nameEn: th.shortEn, nameZh: th.shortZh, gearEn: '', gearZh: '' };
}

function getHeroAuraFilter(tier, th) {
  if (tier >= 3) return `drop-shadow(0 0 18px ${th.swatches[1]}) drop-shadow(0 0 8px ${th.swatches[2] || '#FFC800'}) drop-shadow(0 10px 12px rgba(0,0,0,0.55))`;
  if (tier === 2) return `drop-shadow(0 0 12px ${th.swatches[1]}) drop-shadow(0 8px 10px rgba(0,0,0,0.5))`;
  return 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))';
}

function checkEvolutionUnlock(prevLevel) {
  const oldTier = getEvolutionInfo(prevLevel).tier;
  const newTier = getEvolutionInfo().tier;
  if (newTier > oldTier) {
    state.profile.selectedFormTier = newTier;
    saveState();
    const th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
    const oldForm = th.forms[oldTier - 1] || th.forms[0];
    const newForm = th.forms[newTier - 1] || th.forms[0];
    const lang = activeLang();
    document.getElementById('evo-reveal-kicker').textContent = lang === 'en' ? `STAGE ${newTier === 3 ? 'III MAX' : 'II'} EVOLUTION!` : `第 ${newTier} 阶段形态进化觉醒！`;
    document.getElementById('evo-reveal-name').textContent = lang === 'en' ? newForm.nameEn : newForm.nameZh;
    document.getElementById('evo-reveal-gear').textContent = `✨ ${lang === 'en' ? newForm.gearEn : newForm.gearZh}`;
    document.getElementById('evo-reveal-old-img').src = oldForm.img;
    document.getElementById('evo-reveal-new-img').src = newForm.img;
    document.getElementById('close-evo-reveal-btn').textContent = lang === 'en' ? '🚀 AWESOME!' : '🚀 太帅了！';
    setTimeout(() => {
      AudioEngine.evolve();
      Juice.vibrate([40, 50, 40, 50, 120]);
      Juice.confettiBurst();
      const dlg = document.getElementById('evo-reveal-dialog');
      if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
    }, 480);
  }
}

function openEvoArmoryModal() {
  const th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  const lang = activeLang();
  const lv = getLevelInfo();
  const evo = getEvolutionInfo(lv.level);
  const activeTier = getDisplayTier();
  document.getElementById('evo-armory-emoji').textContent = th.emoji;
  document.getElementById('evo-armory-title').textContent = lang === 'en' ? `${th.shortEn} · LV.${lv.level}` : `${th.shortZh} · LV.${lv.level}`;
  document.getElementById('evo-armory-sub').textContent = lang === 'en'
    ? `Quests Done: ${lv.completedQuests} · Level grows by quest quality!`
    : `已完成 ${lv.completedQuests} 个任务 · 等级由任务数量与品质决定！`;
  document.getElementById('evo-prog-label').textContent = evo.tier >= 3
    ? (lang === 'en' ? '👑 MAX EVOLUTION UNLOCKED!' : '👑 已解锁终极形态！')
    : (lang === 'en' ? `Stage ${evo.roman} ➔ ${evo.tier === 1 ? 'II (LV.5)' : 'III (LV.15)'}` : `形态 ${evo.roman} ➔ ${evo.tier === 1 ? 'II (LV.5)' : 'III (LV.15)'}`);
  document.getElementById('evo-prog-xp').textContent = evo.tier >= 3 ? `LV.${lv.level} (${lv.currentInLevel}/100 XP)` : `LV.${lv.level} / LV.${evo.nextLv}`;
  document.getElementById('evo-prog-bar').style.width = `${evo.pct}%`;

  const thresholds = ['LV.0', 'LV.5', 'LV.15'];
  document.getElementById('evo-forms-grid').innerHTML = (th.forms || []).map((f, idx) => {
    const unlocked = evo.tier >= f.tier;
    const isEquipped = activeTier === f.tier;
    const roman = ['I', 'II', 'III'][idx];
    return `
      <div class="rounded-2xl p-2 border-2 flex flex-col items-center text-center gap-1.5 ${isEquipped ? 'pop-card-gold' : 'surface-alt'}" style="border-color:${isEquipped ? 'var(--accent-gold)' : 'var(--border)'};">
        <span class="text-[10px] font-black px-2 py-0.5 rounded-full ${unlocked ? 'bg-[#FFC800] text-[#3B2000]' : 'bg-black/20 text-muted'}">${f.tier === 3 ? '👑 III' : '⚡ ' + roman}</span>
        <div class="h-24 w-full flex items-end justify-center relative">
          <img src="${f.img}" alt="${unlocked ? f.nameEn : 'Locked'}" class="h-24 w-auto object-contain ${isEquipped ? 'float-bob' : ''}" style="${unlocked ? 'filter:drop-shadow(0 6px 8px rgba(0,0,0,0.4));' : 'filter:brightness(0) opacity(0.55) drop-shadow(0 0 8px rgba(255,200,0,0.45));'}">
        </div>
        <div class="text-[11px] font-black leading-tight min-h-[28px] flex items-center">${unlocked ? (lang === 'en' ? f.nameEn : f.nameZh) : '🔒 ???'}</div>
        <div class="text-[9px] font-bold text-muted leading-tight min-h-[22px]">${unlocked ? (lang === 'en' ? f.gearEn : f.gearZh) : thresholds[idx]}</div>
        ${unlocked
          ? `<button type="button" data-select-evo="${f.tier}" ${isEquipped ? 'disabled' : ''} class="btn-3d ${isEquipped ? 'btn-white' : 'btn-blue'} w-full py-1 text-[10px] font-black">${isEquipped ? '✓ ON' : (lang === 'en' ? 'USE' : '换上')}</button>`
          : `<div class="w-full py-1 text-[10px] font-black text-muted opacity-70">🔒</div>`
        }
      </div>
    `;
  }).join('');

  const badges = state.profile.badges || [];
  document.getElementById('evo-badges-row').innerHTML = badges.length
    ? badges.map(b => `<span class="px-2 py-1 rounded-full text-[10px] font-black surface-alt border">${b}</span>`).join('')
    : `<span class="text-[11px] font-bold text-muted">${lang === 'en' ? '🏆 Common +10 · Rare +25 · Epic +60 · Legendary +100 Mastery XP' : '🏆 补救 +10 · 日常 +25 · 史诗 +60 · 传说 +100 升级经验（100升1级）'}</span>`;

  const dlg = document.getElementById('evo-armory-dialog');
  if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
}

function getCountdownText(dl) {
  const lang = activeLang();
  if (dl === 'none') return T().noDl;
  const now = new Date();
  let target = new Date(now);
  if (dl === 'daily_2130') { target.setHours(21, 30, 0, 0); if (target <= now) target.setDate(target.getDate() + 1); }
  else if (dl === 'weekly_thu') { target.setDate(now.getDate() + ((4 - now.getDay() + 7) % 7)); target.setHours(21, 0, 0, 0); if (target <= now) target.setDate(target.getDate() + 7); }
  else if (dl === 'weekly_sun') { target.setDate(now.getDate() + ((7 - now.getDay()) % 7)); target.setHours(21, 0, 0, 0); if (target <= now) target.setDate(target.getDate() + 7); }
  const diffMs = target - now, totalHrs = Math.floor(diffMs / 3600000), days = Math.floor(totalHrs / 24), hrs = totalHrs % 24, mins = Math.floor((diffMs % 3600000) / 60000);
  if (lang === 'en') return days > 0 ? `${days}d ${hrs}h left` : `${hrs}h ${mins}m left`;
  return days > 0 ? `剩 ${days} 天 ${hrs} 小时` : `剩 ${hrs} 小时 ${mins} 分`;
}

function getDomainMeta(domain) {
  const d = QUEST_DOMAINS.find(x => x.id === domain);
  if (d) return { label: activeLang() === 'en' ? `${d.icon} ${d.labelEn}` : `${d.icon} ${d.labelZh}`, color: d.color };
  const colors = { housekeeping: '#0284C7', study: '#7C3AED', health: '#059669', extra: '#EA580C', adhoc: '#EA580C' };
  return { label: (T().domains && T().domains[domain]) || '⚡ Extra', color: colors[domain] || '#0284C7' };
}
function getRarityMeta(rarity) {
  const colors = { legendary: '#D97706', epic: '#9333EA', rare: '#0284C7', common: '#64748B' };
  return { label: T().rarities[rarity] || T().rarities.rare, color: colors[rarity] || '#0284C7' };
}
function formatTime(iso) {
  return new Date(iso).toLocaleString(activeLang() === 'en' ? 'en-AU' : 'zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function compressImageFile(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 480; let w = img.width, h = img.height;
        if (w > h && w > maxSide) { h = Math.round(h * maxSide / w); w = maxSide; }
        else if (h >= w && h > maxSide) { w = Math.round(w * maxSide / h); h = maxSide; }
        const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', 0.65));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// ==========================================
// 5. RENDER SHELL & VIEWS
// ==========================================
let lastRenderedPoints = state.profile.currentPoints;
let parentAdhocPoints = 200;

function renderShell() {
  applyTheme(state.profile.activeTheme);
  const t = T();
  const lang = activeLang();
  const activeThemeObj = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  const pendingCount = state.submissions.filter(s => s.status === 'pending').length + state.redemptions.filter(r => r.status === 'pending_approval' || r.status === 'pending_fulfill').length;
  const unclaimed = state.submissions.filter(s => s.status === 'approved_unclaimed');
  const isParent = state.mode === 'parent';

  // Sidebar & Mobile Header
  document.getElementById('sidebar-theme-icon').textContent = activeThemeObj.emoji;
  document.getElementById('sidebar-theme-name').textContent = activeThemeObj.name;
  document.getElementById('mobile-theme-icon').textContent = activeThemeObj.emoji;
  document.getElementById('mobile-theme-name').textContent = activeThemeObj.name;
  document.getElementById('sidebar-sound-text').textContent = AudioEngine.muted ? t.sfxOff : t.sfxOn;
  document.getElementById('sidebar-lang-text').textContent = lang === 'en' ? '切换中文' : 'English';
  document.getElementById('mobile-lang-btn').textContent = t.langToggle;

  document.getElementById('child-hud').classList.toggle('hidden', isParent);
  document.getElementById('mobile-mode-tag').textContent = isParent ? t.parentTag : t.kidTag;
  document.getElementById('mobile-mode-btn-text').textContent = isParent ? t.kidTag : t.parentTag;
  document.getElementById('sidebar-mode-btn-text').textContent = isParent ? t.backToKidBtn : t.openParentBtn;

  document.getElementById('sidebar-mode-badge').innerHTML = isParent
    ? `<span class="flex items-center gap-1.5"><i data-lucide="shield-check" class="w-4 h-4"></i> ${t.parentMode}</span>${pendingCount ? `<span class="px-2 py-0.5 rounded-full bg-[#FF4B4B] text-white text-[11px]">${pendingCount}</span>` : ''}`
    : `<span class="flex items-center gap-1.5"><i data-lucide="gamepad-2" class="w-4 h-4"></i> ${t.kidMode}</span>${pendingCount ? `<span class="px-2 py-0.5 rounded-full bg-[#FF4B4B] text-white text-[11px]">${pendingCount}</span>` : ''}`;

  document.getElementById('sidebar-econ-title').textContent = t.econTitle;
  document.getElementById('sync-status-pill').textContent = getCloudEndpoint() ? t.syncCloud : t.syncLocal;
  document.getElementById('sidebar-econ-body').innerHTML = `
    <div class="flex justify-between"><span>${t.stRate}</span><span>${t.stVal}</span></div>
    <div class="flex justify-between"><span>${t.pmRate}</span><span>${t.pmVal}</span></div>
    <div class="flex justify-between"><span>${t.themeRate}</span><span>${t.themeVal}</span></div>
    <div class="flex justify-between pt-1.5 border-t border-[var(--border)]" style="color:var(--accent-gold-dark)"><span>${t.upkeepRate}</span><span class="font-black">${t.upkeepVal}</span></div>
  `;

  const mobDot = document.getElementById('mobile-pending-dot');
  mobDot.classList.toggle('hidden', !(pendingCount > 0 && !isParent));
  mobDot.textContent = pendingCount;

  if (!isParent) {
    const lv = getLevelInfo(state.profile.totalXP);
    document.getElementById('hud-level').textContent = lv.level;
    const evoPill = document.getElementById('hud-evo-pill');
    if (evoPill) {
      const evo = getEvolutionInfo(lv.level);
      evoPill.textContent = evo.tier >= 3 ? '👑III' : `⚡${evo.roman}`;
    }
    document.getElementById('hud-title').textContent = lv.title;
    document.getElementById('hud-xp-pill').textContent = t.xpNeverDrops;
    document.getElementById('hud-level-prog-label').textContent = t.levelProgress;
    document.getElementById('hud-streak').textContent = state.profile.bedtimeStreak;
    document.getElementById('hud-xp-text').textContent = `${lv.currentInLevel} / ${lv.needed} XP`;
    document.getElementById('hud-xp-bar').style.width = `${lv.pct}%`;
    document.getElementById('hud-pts-unit').textContent = t.ptsUnit;

    const ptsEl = document.getElementById('hud-points');
    if (lastRenderedPoints !== state.profile.currentPoints) {
      Juice.animateNumber(ptsEl, lastRenderedPoints, state.profile.currentPoints);
      lastRenderedPoints = state.profile.currentPoints;
    } else ptsEl.textContent = state.profile.currentPoints.toLocaleString();

    const mins = Math.floor(state.profile.currentPoints / 10);
    const aud = (state.profile.currentPoints / 100).toFixed(0);
    document.getElementById('hud-equiv').textContent = lang === 'en' ? `= ${mins} min ST or $${aud} AUD` : `可换 ${mins} 分钟 ST 或 $${aud} AUD`;
    const hudSt = document.getElementById('hud-st-mins');
    const hudPm = document.getElementById('hud-pm-aud');
    if (hudSt) hudSt.textContent = `${state.profile.screenTimeMins || 0}m`;
    if (hudPm) hudPm.textContent = `$${state.profile.pocketMoneyAud || 0}`;

    document.getElementById('hud-themes-label').textContent = t.myThemes;
    document.getElementById('hud-theme-switcher').innerHTML = state.profile.unlockedThemes.map(tid => {
      const th = THEMES[tid]; if (!th) return '';
      const isActive = state.profile.activeTheme === tid;
      return `<button type="button" data-equip-theme="${tid}" class="btn-3d shrink-0 px-2.5 py-1 text-[11px] font-black flex items-center gap-1 ${isActive ? 'btn-gold' : 'btn-white'}"><span>${th.emoji}</span><span>${lang === 'en' ? th.shortEn : th.shortZh}</span></button>`;
    }).join('') + `<button type="button" data-goto-theme-shop="1" class="btn-3d btn-white shrink-0 px-2.5 py-1 text-[11px] font-black text-muted">${t.moreThemes}</button>`;

    /* kept inline */
    document.getElementById('weekly-countdown').textContent = `${lang === 'en' ? 'Sun 9 PM · ' : '周日 21:00 · '}${getCountdownText('weekly_sun')}`;
    document.getElementById('weekly-pts-label').textContent = `${state.profile.weeklyPoints.toLocaleString()} / 2,400`;
    document.getElementById('weekly-bar').style.width = `${Math.min(100, (state.profile.weeklyPoints / 2400) * 100)}%`;
    document.getElementById('silver-chest-label').textContent = '🥈 1,500';
    document.getElementById('gold-chest-label').textContent = '👑 2,400';

    const sBtn = document.getElementById('silver-chest-btn'), sStat = document.getElementById('silver-chest-status');
    if (state.profile.silverClaimed) { sBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-[11px] whitespace-nowrap font-black flex items-center justify-center gap-1.5 opacity-60'; sStat.textContent = t.claimed; sBtn.disabled = true; }
    else if (state.profile.weeklyPoints >= 1500) { sBtn.className = 'btn-3d btn-blue loot-pulse flex-1 min-w-0 py-1.5 px-2 text-[11px] whitespace-nowrap font-black flex items-center justify-center gap-1.5'; sStat.textContent = `${t.openChest} +100!`; sBtn.disabled = false; }
    else { sBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-[11px] whitespace-nowrap font-black flex items-center justify-center gap-1.5'; sStat.textContent = lang === 'en' ? `${1500 - state.profile.weeklyPoints} ${t.ptsLeft}` : `${t.ptsLeft} ${1500 - state.profile.weeklyPoints} 分`; sBtn.disabled = true; }

    const gBtn = document.getElementById('gold-chest-btn'), gStat = document.getElementById('gold-chest-status');
    if (state.profile.goldClaimed) { gBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-[11px] whitespace-nowrap font-black flex items-center justify-center gap-1.5 opacity-60'; gStat.textContent = t.claimed; gBtn.disabled = true; }
    else if (state.profile.weeklyPoints >= 2400) { gBtn.className = 'btn-3d btn-gold loot-pulse flex-1 min-w-0 py-1.5 px-2 text-[11px] whitespace-nowrap font-black flex items-center justify-center gap-1.5'; gStat.textContent = `${t.openChest} +200!`; gBtn.disabled = false; }
    else { gBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-[11px] whitespace-nowrap font-black flex items-center justify-center gap-1.5'; gStat.textContent = lang === 'en' ? `${2400 - state.profile.weeklyPoints} ${t.ptsLeft}` : `${t.ptsLeft} ${2400 - state.profile.weeklyPoints} 分`; gBtn.disabled = true; }

    const lootBanner = document.getElementById('loot-banner');
    lootBanner.classList.toggle('hidden', unclaimed.length === 0);
    document.getElementById('loot-banner-title').textContent = t.lootBannerTitle(unclaimed.length);
    document.getElementById('loot-banner-sub').textContent = t.lootBannerSub;
    document.getElementById('loot-banner-cta').textContent = t.lootBannerCta;
    const chestReady = unclaimed.length > 0 || (!state.profile.silverClaimed && state.profile.weeklyPoints >= 1500) || (!state.profile.goldClaimed && state.profile.weeklyPoints >= 2400);
    document.getElementById('stage-chest-dot').classList.toggle('hidden', !chestReady);
  } else {
    document.getElementById('loot-banner').classList.add('hidden');
  }

  const mobParentHeader = document.getElementById('mobile-parent-header');
  if (mobParentHeader) {
    mobParentHeader.classList.toggle('hidden', !isParent);
    mobParentHeader.classList.toggle('flex', isParent);
  }
  const childTabs = [
    { id: 'quests', label: lang === 'en' ? 'Home' : '大本营', emoji: '🏠', icon: 'home' },
    { id: 'themes', label: lang === 'en' ? 'Themes' : '换皮肤', emoji: '🎨', icon: 'palette' },
    { id: 'shop', label: lang === 'en' ? 'Shop' : '营地', emoji: '🛍️', icon: 'shopping-bag' },
    { id: 'history', label: lang === 'en' ? 'Log' : '战绩', emoji: '🏆', icon: 'trophy' }
  ];
  const parentTabs = [
    { id: 'approvals', label: t.tabsParent.approvals, icon: 'check-square', badge: state.submissions.filter(s => s.status === 'pending').length },
    { id: 'adhoc', label: t.tabsParent.adhoc, icon: 'zap' },
    { id: 'tasks', label: t.tabsParent.tasks, icon: 'sliders' },
    { id: 'redeem', label: t.tabsParent.redeem, icon: 'ticket', badge: state.redemptions.filter(r => r.status === 'pending_approval' || r.status === 'pending_fulfill').length },
    { id: 'settings', label: t.tabsParent.settings, icon: 'settings' }
  ];
  const activeTabs = isParent ? parentTabs : childTabs;
  const currentTab = isParent ? state.parentTab : state.childTab;

  document.getElementById('sidebar-nav').innerHTML = activeTabs.map(tab => `
    <button type="button" data-nav-tab="${tab.id}" class="btn-3d w-full px-3.5 py-2.5 font-extrabold text-sm flex items-center justify-between ${tab.id === currentTab ? (isParent ? 'btn-purple' : 'btn-blue') : 'btn-white'}">
      <span class="flex items-center gap-2.5"><i data-lucide="${tab.icon}" class="w-4 h-4"></i> ${tab.label}</span>
      ${tab.badge ? `<span class="px-2 py-0.5 rounded-full bg-[#FF4B4B] text-white text-[11px] font-black">${tab.badge}</span>` : ''}
    </button>
  `).join('');

  const mobNav = document.getElementById('mobile-nav-items');
  mobNav.className = `max-w-lg mx-auto grid gap-1 ${isParent ? 'grid-cols-5' : 'grid-cols-4'}`;
  mobNav.innerHTML = activeTabs.map(tab => {
    const active = tab.id === currentTab;
    return `
      <button type="button" data-nav-tab="${tab.id}" class="relative py-1.5 rounded-2xl flex flex-col items-center justify-center gap-0.5 font-black transition-transform active:scale-95 ${active ? '' : 'opacity-65'}" style="${active ? `color:${isParent ? 'var(--accent-purple)' : 'var(--accent-2)'}` : 'color:var(--ink-muted)'}">
        ${tab.emoji ? `<span class="text-xl leading-none ${active ? 'scale-110' : ''} transition-transform">${tab.emoji}</span>` : `<i data-lucide="${tab.icon}" class="w-5 h-5"></i>`}
        <span class="text-[10px] leading-tight truncate max-w-full">${tab.label}</span>
        ${active ? `<span class="w-4 h-1 rounded-full mt-0.5" style="background:${isParent ? 'var(--accent-purple)' : 'var(--accent-2)'};"></span>` : ''}
        ${tab.badge ? `<span class="absolute top-0.5 right-2 min-w-4 h-4 px-1 rounded-full bg-[#FF4B4B] text-white text-[10px] font-black flex items-center justify-center">${tab.badge}</span>` : ''}
      </button>
    `;
  }).join('');

  renderMainView();
  if (window.lucide) lucide.createIcons();
}

function renderMainView() {
  const container = document.getElementById('view-container');
  if (state.mode === 'child') {
    if (state.childTab === 'quests') renderChildQuests(container);
    else if (state.childTab === 'themes') { state.shopSubTab = 'themes'; renderChildShop(container); }
    else if (state.childTab === 'shop') { state.shopSubTab = 'st_pm'; renderChildShop(container); }
    else renderChildHistory(container);
  } else {
    if (state.parentTab === 'approvals') renderParentApprovals(container);
    else if (state.parentTab === 'adhoc') renderParentAdhocAndAward(container);
    else if (state.parentTab === 'tasks') renderParentTasks(container);
    else if (state.parentTab === 'redeem') renderParentRedemptions(container);
    else renderParentSettings(container);
  }
}

function taskMatchesZone(q, zFilter) {
  if (!zFilter || zFilter === 'all') return true;
  if (Array.isArray(q.zones) && q.zones.includes(zFilter)) return true;
  return (q.zone || 'kid_room') === zFilter;
}

function renderChildQuests(container) {
  const lang = activeLang();
  const starF = state.starFilter || 'all';
  const domF = state.domainFilter || 'all';
  const zoneF = state.zoneFilter || 'all';
  const openMenu = state.openFilterMenu || null;

  const enabledTasks = state.tasks.filter(x => x.enabled);
  const filtered = enabledTasks.filter(x => {
    if (starF !== 'all' && String(getTaskStars(x)) !== String(starF)) return false;
    if (domF !== 'all' && x.domain !== domF) return false;
    if (!taskMatchesZone(x, zoneF)) return false;
    return true;
  });

  const hasActiveFilter = (starF !== 'all' || domF !== 'all' || zoneF !== 'all');
  const starLabel = starF === 'all' ? (lang === 'en' ? '⭐ Stars' : '⭐ 星级') : `${'★'.repeat(Number(starF))} ${starF}${lang === 'en' ? '★' : '星'}`;
  const domObj = QUEST_DOMAINS.find(d => d.id === domF);
  const domLabel = domF === 'all' ? (lang === 'en' ? '🏷️ Type' : '🏷️ 类型') : (lang === 'en' ? `${domObj.icon} ${domObj.labelEn}` : `${domObj.icon} ${domObj.labelZh}`);
  const zoneObj = QUEST_ZONES.find(z => z.id === zoneF);
  const zoneLabel = zoneF === 'all' ? (lang === 'en' ? '📍 Zone' : '📍 区域') : (lang === 'en' ? `${zoneObj.icon} ${zoneObj.labelEn}` : `${zoneObj.icon} ${zoneObj.labelZh}`);

  // Compute live Excel-style dropdown counts for the currently open column
  let dropdownHtml = '';
  if (openMenu === 'stars') {
    const opts = [
      { val: 'all', text: lang === 'en' ? 'All Stars' : '全部星级', cnt: enabledTasks.filter(x => (domF === 'all' || x.domain === domF) && taskMatchesZone(x, zoneF)).length },
      ...[1, 2, 3, 4].map(n => ({
        val: String(n),
        text: `${'★'.repeat(n)} ${n}${lang === 'en' ? '-Star' : '星'}`,
        cnt: enabledTasks.filter(x => getTaskStars(x) === n && (domF === 'all' || x.domain === domF) && taskMatchesZone(x, zoneF)).length
      }))
    ];
    dropdownHtml = `
      <div class="pop-card p-2.5 mb-3 flex flex-wrap gap-1.5 items-center">
        ${opts.map(o => `<button type="button" data-star-filter="${o.val}" class="btn-3d px-2.5 py-1.5 text-xs font-black ${String(starF) === o.val ? 'btn-gold' : 'btn-white'}">${o.text} <span class="opacity-70">(${o.cnt})</span></button>`).join('')}
      </div>`;
  } else if (openMenu === 'domain') {
    const opts = [
      { val: 'all', text: lang === 'en' ? 'All Types' : '全部类型', cnt: enabledTasks.filter(x => (starF === 'all' || String(getTaskStars(x)) === String(starF)) && taskMatchesZone(x, zoneF)).length },
      ...QUEST_DOMAINS.map(d => ({
        val: d.id,
        text: lang === 'en' ? `${d.icon} ${d.labelEn}` : `${d.icon} ${d.labelZh}`,
        cnt: enabledTasks.filter(x => x.domain === d.id && (starF === 'all' || String(getTaskStars(x)) === String(starF)) && taskMatchesZone(x, zoneF)).length
      }))
    ];
    dropdownHtml = `
      <div class="pop-card p-2.5 mb-3 flex flex-wrap gap-1.5 items-center">
        ${opts.map(o => `<button type="button" data-domain-filter="${o.val}" class="btn-3d px-2.5 py-1.5 text-xs font-black ${domF === o.val ? 'btn-blue' : 'btn-white'}">${o.text} <span class="opacity-70">(${o.cnt})</span></button>`).join('')}
      </div>`;
  } else if (openMenu === 'zone') {
    const opts = [
      { val: 'all', text: lang === 'en' ? 'All Zones' : '全部区域', cnt: enabledTasks.filter(x => (starF === 'all' || String(getTaskStars(x)) === String(starF)) && (domF === 'all' || x.domain === domF)).length },
      ...QUEST_ZONES.map(z => ({
        val: z.id,
        text: lang === 'en' ? `${z.icon} ${z.labelEn}` : `${z.icon} ${z.labelZh}`,
        cnt: enabledTasks.filter(x => taskMatchesZone(x, z.id) && (starF === 'all' || String(getTaskStars(x)) === String(starF)) && (domF === 'all' || x.domain === domF)).length
      }))
    ];
    dropdownHtml = `
      <div class="pop-card p-2.5 mb-3 flex flex-wrap gap-1.5 items-center">
        ${opts.map(o => `<button type="button" data-zone-filter="${o.val}" class="btn-3d px-2.5 py-1.5 text-xs font-black ${zoneF === o.val ? 'btn-green' : 'btn-white'}">${o.text} <span class="opacity-70">(${o.cnt})</span></button>`).join('')}
      </div>`;
  }

  const pendingMap = {}; state.submissions.filter(s => s.status === 'pending').forEach(s => { pendingMap[s.taskId] = true; });

  container.innerHTML = `
    <!-- Excel-Style 3-Attribute Filter Header Bar (Stars × Type × Zone) -->
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" data-toggle-filter-menu="stars" class="btn-3d px-2.5 h-9 text-xs font-black flex items-center gap-1 whitespace-nowrap ${starF !== 'all' || openMenu === 'stars' ? 'btn-blue' : 'btn-white'}">${starLabel} <span class="text-[10px]">${openMenu === 'stars' ? '▴' : '▾'}</span></button>
        <button type="button" data-toggle-filter-menu="domain" class="btn-3d px-2.5 h-9 text-xs font-black flex items-center gap-1 whitespace-nowrap ${domF !== 'all' || openMenu === 'domain' ? 'btn-blue' : 'btn-white'}">${domLabel} <span class="text-[10px]">${openMenu === 'domain' ? '▴' : '▾'}</span></button>
        <button type="button" data-toggle-filter-menu="zone" class="btn-3d px-2.5 h-9 text-xs font-black flex items-center gap-1 whitespace-nowrap ${zoneF !== 'all' || openMenu === 'zone' ? 'btn-blue' : 'btn-white'}">${zoneLabel} <span class="text-[10px]">${openMenu === 'zone' ? '▴' : '▾'}</span></button>
        ${hasActiveFilter ? `<button type="button" data-reset-all-filters="1" class="btn-3d btn-white px-2.5 h-9 text-xs font-black text-[#FF4B4B]">✕ ${lang === 'en' ? 'Reset' : '重置'}</button>` : ''}
      </div>
      <button id="child-open-adhoc-btn" type="button" class="btn-3d btn-purple px-3 h-9 text-xs font-black flex items-center gap-1 whitespace-nowrap">⚡ ${lang === 'en' ? 'Extra' : '加餐'}</button>
    </div>
    ${dropdownHtml}

    <!-- Quest Cards with 3-Attribute Badges (Stars · Type · Zone) -->
    ${filtered.length === 0 ? `
      <div class="pop-card p-6 text-center">
        <div class="text-3xl mb-2">🔍</div>
        <p class="font-black text-sm mb-2">${lang === 'en' ? 'No quests match these filters' : '当前筛选条件下没有任务'}</p>
        <button type="button" data-reset-all-filters="1" class="btn-3d btn-blue px-4 py-2 text-xs font-black">${lang === 'en' ? 'Show All Quests' : '显示全部任务'}</button>
      </div>
    ` : `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        ${filtered.map(q => {
          const rMeta = getRarityMeta(q.rarity);
          const dMeta = getDomainMeta(q.domain);
          const zMeta = getZoneMeta(q.zone);
          const stars = getTaskStars(q);
          const isPending = !!pendingMap[q.id];
          const isLeg = stars >= 4;
          const isEpic = stars === 3;
          return `
            <div class="finch-row px-3.5 py-3 flex items-center justify-between gap-3 relative overflow-hidden">
              <span aria-hidden="true" class="absolute left-0 top-0 bottom-0 w-1" style="background:${dMeta.color};"></span>
              <div class="flex items-center gap-3 min-w-0 pl-1">
                <div class="w-11 h-11 rounded-xl surface-alt border flex items-center justify-center text-xl shrink-0">${q.icon || '⭐'}</div>
                <div class="min-w-0">
                  <h3 class="text-sm sm:text-base font-black leading-tight truncate">${taskTitle(q)}</h3>
                  <div class="flex flex-wrap items-center gap-1.5 mt-1 text-muted">
                    <span class="text-[11px] font-black tracking-tight" style="color:var(--ink);">${'★'.repeat(stars)}</span>
                    <span class="text-xs font-black tabular-nums inline-flex items-center gap-1" style="color:var(--ink);">+${getLiveTaskPoints(q)} ${cCoinImg('w-3.5 h-3.5')}</span>
                    <span class="text-[10px] font-bold px-1.5 py-0.5 rounded surface-alt border">${dMeta.label}</span>
                    <span class="text-[10px] font-bold px-1.5 py-0.5 rounded surface-alt border">${zMeta.label}</span>
                    ${q.deadlineType !== 'none' ? `<span class="text-[10px] font-bold">⏰ ${getCountdownText(q.deadlineType)}</span>` : ''}
                  </div>
                </div>
              </div>
              ${(state.profile.weeklyClaimedIds || []).includes(q.id)
                ? `<div class="px-2.5 py-1.5 rounded-xl surface-alt border text-[11px] font-black text-muted shrink-0">✓ ${lang === 'en' ? 'Done/Wk' : '本周通关'}</div>`
                : (isPending
                  ? `<div class="finch-check-btn surface-alt border shrink-0 text-muted" title="Pending">⏳</div>`
                  : `<button type="button" data-open-submit="${q.id}" aria-label="Complete" class="btn-3d finch-check-btn shrink-0 btn-green">✓</button>`)
              }
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

let campRafId = null;
function stopCampLoop() {
  if (campRafId) { cancelAnimationFrame(campRafId); campRafId = null; }
}

const MERCHANT_CATALOG = {
  ST: {
    emoji: '🧙‍♂️', portrait: ASSET_URI('npc_wizard'),
    nameEn: 'Time Wizard', nameZh: '时光魔法师',
    quoteEn: '"Walked all the way here! Pick your Screen Time!"',
    quoteZh: '「欢迎光临！想换多少屏幕时间呢？」',
    items: [
      { type: 'ST', badge: '15 min', cost: 150, reward: '15 min ST', emoji: '⏱️', bg: 'from-[#E0F7FF] to-[#BAE6FD]', border: '#38BDF8' },
      { type: 'ST', badge: '30 min', cost: 300, reward: '30 min ST', emoji: '🎮', bg: 'from-[#DBEAFE] to-[#93C5FD]', border: '#2563EB' },
      { type: 'ST', badge: '60 min', cost: 600, reward: '60 min ST', emoji: '🕹️', bg: 'from-[#E0E7FF] to-[#A5B4FC]', border: '#4F46E5' },
      { type: 'ST', badge: 'Whole Day!', cost: 1200, reward: 'Whole Day ST ($12)', emoji: '👑', bg: 'from-[#FEF9C3] to-[#FDE047]', border: '#EAB308' }
    ]
  },
  PM: {
    emoji: '🧔‍♂️', portrait: ASSET_URI('npc_gold'),
    nameEn: 'Gold Coin Merchant', nameZh: '金币大掌柜',
    quoteEn: '"Shiny Aussie dollars ready to trade!"',
    quoteZh: '「叮当当！真金白银澳元都在这儿！」',
    items: [
      { type: 'PM', badge: '$1 AUD', cost: 100, reward: '$1 AUD', emoji: '🪙', bg: 'from-[#DCFCE7] to-[#86EFAC]', border: '#22C55E' },
      { type: 'PM', badge: '$2 AUD', cost: 200, reward: '$2 AUD', emoji: '💵', bg: 'from-[#D1FAE5] to-[#6EE7B7]', border: '#10B981' },
      { type: 'PM', badge: '$5 AUD', cost: 500, reward: '$5 AUD', emoji: '💰', bg: 'from-[#FEF9C3] to-[#FDE047]', border: '#EAB308' },
      { type: 'PM', badge: '$10 AUD', cost: 1000, reward: '$10 AUD', emoji: '💎', bg: 'from-[#FFEDD5] to-[#FDBA74]', border: '#F97316' }
    ]
  }
};

// 3-Asset Wealth & Exchange Helpers (100 ★ = 10 min ST = $1 AUD)
const ASSET_RATES = { points: 100, st: 10, pm: 1 }; // per 1 base unit
function getAssetBalance(assetKey) {
  if (assetKey === 'points') return Number(state.profile.currentPoints) || 0;
  if (assetKey === 'st') return Number(state.profile.screenTimeMins) || 0;
  if (assetKey === 'pm') return Number(state.profile.pocketMoneyAud) || 0;
  return 0;
}
function getPendingReserved(type) {
  return (state.redemptions || [])
    .filter(r => r.status === 'pending_approval' && r.type === type)
    .reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
}
function getAvailableAsset(assetKey) {
  const raw = getAssetBalance(assetKey);
  if (assetKey === 'st') return Math.max(0, raw - getPendingReserved('ST'));
  if (assetKey === 'pm') return Math.max(0, raw - getPendingReserved('PM'));
  return raw;
}
function formatAssetVal(assetKey, val) {
  if (assetKey === 'points') return `${val} ★`;
  if (assetKey === 'st') return `${val} min`;
  return `$${val} AUD`;
}
function executeAssetSwap(fromKey, toKey, units) {
  const lang = activeLang();
  if (!fromKey || !toKey || fromKey === toKey) return false;
  const u = Math.max(1, Math.floor(Number(units) || 0));
  const cost = u * ASSET_RATES[fromKey];
  const gain = u * ASSET_RATES[toKey];
  const avail = getAvailableAsset(fromKey);
  if (avail < cost) {
    AudioEngine.error();
    showToast(lang === 'en' ? `Not enough available balance (need ${formatAssetVal(fromKey, cost)})` : `可用余额不足（需要 ${formatAssetVal(fromKey, cost)}）`, 'warn');
    return false;
  }
  if (fromKey === 'points') state.profile.currentPoints -= cost;
  else if (fromKey === 'st') state.profile.screenTimeMins -= cost;
  else if (fromKey === 'pm') state.profile.pocketMoneyAud -= cost;

  if (toKey === 'points') state.profile.currentPoints += gain;
  else if (toKey === 'st') state.profile.screenTimeMins += gain;
  else if (toKey === 'pm') state.profile.pocketMoneyAud += gain;

  const title = lang === 'en'
    ? `⇄ Swapped ${formatAssetVal(fromKey, cost)} → ${formatAssetVal(toKey, gain)}`
    : `⇄ 资产互换：${formatAssetVal(fromKey, cost)} → ${formatAssetVal(toKey, gain)}`;
  state.ledger.unshift({ id: 'L-SWP-' + Date.now(), type: 'swap', title, points: toKey === 'points' ? gain : (fromKey === 'points' ? -cost : 0), note: lang === 'en' ? 'Free 3-Asset Exchange' : '自由三资产互换', time: new Date().toISOString() });
  saveState();
  AudioEngine.coin();
  Juice.vibrate(20);
  Juice.floatingScore(`⇄ +${formatAssetVal(toKey, gain)}`);
  showToast(title, 'gold');
  renderShell();
  return true;
}

function openMerchantStall(merchantKey) {
  const m = MERCHANT_CATALOG[merchantKey];
  if (!m) return;
  const lang = activeLang(), pts = state.profile.currentPoints;
  const targetKey = merchantKey === 'ST' ? 'st' : 'pm';
  const availTarget = getAvailableAsset(targetKey);
  document.getElementById('merchant-avatar').innerHTML = `<img src="${m.portrait}" alt="Merchant" class="w-full h-full object-contain" style="filter:drop-shadow(0 4px 6px rgba(0,0,0,0.25));">`;
  document.getElementById('merchant-dialog-title').textContent = lang === 'en' ? m.nameEn : m.nameZh;
  document.getElementById('merchant-dialog-quote').textContent = lang === 'en'
    ? `Convert ★ into ${merchantKey === 'ST' ? 'Screen Time' : '$AUD'} or request to spend!`
    : `可把 ★ 自由换成${merchantKey === 'ST' ? '屏幕时间' : '零花钱'}，或向爸妈申请消费！`;
  document.getElementById('merchant-items-grid').innerHTML = m.items.map(item => {
    const canConvert = pts >= item.cost;
    const units = item.cost / 100;
    const gainText = merchantKey === 'ST' ? `${units * 10} min` : `$${units} AUD`;
    return `
      <div class="pop-card p-3 flex flex-col items-center text-center gap-2 ${canConvert ? 'quest-tile' : 'opacity-80'}">
        <div class="w-full h-16 rounded-2xl bg-gradient-to-b ${item.bg} border-2 flex items-center justify-center relative" style="border-color:${item.border};">
          <span class="text-3xl leading-none ${canConvert ? 'float-bob' : ''}">${item.emoji}</span>
        </div>
        <div class="text-sm font-black leading-none">+${gainText}</div>
        <button type="button" data-quick-swap-from="points" data-quick-swap-to="${targetKey}" data-quick-swap-units="${units}" ${canConvert ? '' : 'disabled'} class="btn-3d ${canConvert ? (item.type === 'ST' ? 'btn-blue' : 'btn-green') : 'btn-white'} w-full py-1.5 font-black text-xs flex items-center justify-center gap-1">
          <span class="inline-flex items-center gap-1">⇄ ${cCoinImg('w-3.5 h-3.5')} ${item.cost}</span>
        </button>
      </div>
    `;
  }).join('') + `
    <div class="col-span-2 pt-2 border-t border-[var(--border)] flex items-center justify-between gap-2">
      <span class="text-xs font-black text-muted">${lang === 'en' ? 'Your balance:' : '当前余额：'} ${formatAssetVal(targetKey, availTarget)}</span>
      <button type="button" data-open-spend="${merchantKey}" ${availTarget > 0 ? '' : 'disabled'} class="btn-3d btn-gold px-4 py-2 text-xs font-black">${merchantKey === 'ST' ? (lang === 'en' ? '🎮 Spend ST' : '🎮 申请用屏幕时间') : (lang === 'en' ? '💵 Spend $AUD' : '💵 申请花零花钱')}</button>
    </div>
  `;
  AudioEngine.coin();
  document.getElementById('merchant-dialog').showModal();
}

let walkToMerchantFn = null;

function initCampPlaza() {
  stopCampLoop();
  const canvas = document.getElementById('camp-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W = 720, H = 405;
  canvas.width = W; canvas.height = H;

  const activeTh = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  const imgBg = new Image(); imgBg.src = activeTh.campImg;
  const imgHero = new Image(); imgHero.src = getActiveHeroForm(activeTh.id).img;
  const imgWiz = new Image(); imgWiz.src = ASSET_URI('npc_wizard');
  const imgGold = new Image(); imgGold.src = ASSET_URI('npc_gold');

  const hero = { x: 360, y: 342, facing: 1, walkPhase: 0, targetX: null, targetY: null, targetMerchant: null };
  const stalls = [
    { key: 'ST', x: 185, y: 172, stopX: 215, stopY: 222, sprite: imgWiz, badge: '🎮 ST', color: '#1CB0F6' },
    { key: 'PM', x: 535, y: 172, stopX: 505, stopY: 222, sprite: imgGold, badge: '💵 $AUD', color: '#58CC02' }
  ];
  const dusts = [];
  const ripples = [];

  walkToMerchantFn = (key) => {
    const st = stalls.find(s => s.key === key);
    if (!st) return;
    hero.targetX = st.stopX; hero.targetY = st.stopY; hero.targetMerchant = st.key;
    ripples.push({ x: st.x, y: st.y + 12, r: 12, a: 0.9, color: st.color });
    AudioEngine.tap();
  };

  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const tx = ((e.clientX - rect.left) / rect.width) * W;
    const ty = ((e.clientY - rect.top) / rect.height) * H;
    for (const st of stalls) {
      if (Math.hypot(tx - st.x, ty - (st.y - 30)) < 115) {
        walkToMerchantFn(st.key);
        return;
      }
    }
    hero.targetX = Math.max(70, Math.min(W - 70, tx));
    hero.targetY = Math.max(195, Math.min(H - 28, ty));
    hero.targetMerchant = null;
    ripples.push({ x: hero.targetX, y: hero.targetY, r: 8, a: 0.85, color: '#FFC800' });
    AudioEngine.tap();
  });

  // Draw FULL-BODY TRANSPARENT PNG SPRITE standing directly on (x, footY) with ZERO circle!
  function drawStandingSprite(img, x, footY, targetH, facing = 1, tilt = 0, bobY = 0) {
    // Soft contact shadow directly under character's feet
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(x, footY + 2, targetH * 0.28, targetH * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();

    if (!img.complete || img.naturalWidth === 0) return;
    const ratio = img.naturalWidth / img.naturalHeight;
    const drawH = targetH;
    const drawW = drawH * ratio;

    ctx.save();
    ctx.translate(x, footY - bobY);
    ctx.rotate(tilt);
    ctx.scale(facing, 1);
    ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);
    ctx.restore();
  }

  let tick = 0;
  function frame() {
    if (!document.getElementById('camp-canvas')) { stopCampLoop(); return; }
    tick++;

    let moving = false;
    if (hero.targetX !== null) {
      const dx = hero.targetX - hero.x, dy = hero.targetY - hero.y;
      const d = Math.hypot(dx, dy);
      if (d > 8) {
        moving = true;
        const speed = 6.8;
        if (Math.abs(dx) > 1.5) hero.facing = dx > 0 ? 1 : -1;
        hero.x += (dx / d) * speed;
        hero.y += (dy / d) * speed;
        hero.walkPhase += 0.34;
        if (tick % 5 === 0) dusts.push({ x: hero.x, y: hero.y, r: 5, a: 0.72 });
      } else {
        hero.x = hero.targetX; hero.y = hero.targetY;
        const arrived = hero.targetMerchant;
        hero.targetX = null; hero.targetY = null; hero.targetMerchant = null;
        if (arrived) { Juice.vibrate(18); openMerchantStall(arrived); }
      }
    }

    // 1. High-Res 3D Camp World Backdrop
    if (imgBg.complete && imgBg.naturalWidth > 0) ctx.drawImage(imgBg, 0, 0, W, H);
    else { ctx.fillStyle = '#2B2D42'; ctx.fillRect(0, 0, W, H); }

    // 2. Tap Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i]; rp.r += 2.4; rp.a -= 0.05;
      if (rp.a <= 0) { ripples.splice(i, 1); continue; }
      ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r, rp.r * 0.42, 0, 0, Math.PI * 2);
      ctx.strokeStyle = rp.color; ctx.globalAlpha = rp.a; ctx.lineWidth = 3; ctx.stroke(); ctx.globalAlpha = 1;
    }

    // 3. Full-Body Transparent Merchants Standing Directly at Stalls!
    for (const st of stalls) {
      const isTarget = hero.targetMerchant === st.key;
      const ringR = isTarget ? 46 + Math.sin(tick * 0.2) * 5 : 36;
      ctx.beginPath(); ctx.ellipse(st.x, st.y + 4, ringR, ringR * 0.4, 0, 0, Math.PI * 2);
      ctx.fillStyle = isTarget ? 'rgba(255, 200, 0, 0.36)' : 'rgba(255, 255, 255, 0.14)'; ctx.fill();
      ctx.lineWidth = isTarget ? 3 : 1.8; ctx.strokeStyle = isTarget ? '#FFC800' : 'rgba(255,255,255,0.65)'; ctx.stroke();

      const bobM = Math.sin(tick * 0.07 + st.x) * 2.5;
      drawStandingSprite(st.sprite, st.x, st.y + 2, 102, st.key === 'ST' ? 1 : -1, 0, bobM);

      // Compact floating game sign above merchant
      ctx.fillStyle = st.color;
      const pillW = 82, pillH = 24, px = st.x - pillW / 2, py = st.y - 122 + bobM;
      ctx.beginPath(); ctx.roundRect(px, py, pillW, pillH, 12); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(st.badge, st.x, py + 12.5);
    }

    // 4. Footstep Dust
    for (let i = dusts.length - 1; i >= 0; i--) {
      const p = dusts[i]; p.r += 0.4; p.a -= 0.05;
      if (p.a <= 0) { dusts.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(255,248,225,${p.a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }

    // 5. Full-Body Transparent Hero Walking Directly on the Ground!
    const bob = moving ? Math.abs(Math.sin(hero.walkPhase)) * 12 : Math.sin(tick * 0.07) * 2;
    const tilt = moving ? Math.sin(hero.walkPhase) * 0.08 : 0;
    drawStandingSprite(imgHero, hero.x, hero.y, 114, hero.facing, tilt, bob);

    campRafId = requestAnimationFrame(frame);
  }
  campRafId = requestAnimationFrame(frame);
}

function renderChildShop(container) {
  stopCampLoop();
  const lang = activeLang(), pts = state.profile.currentPoints;
  const themeList = Object.values(THEMES);

  // ZERO duplicate top toggle tabs! Bottom Dock / Sidebar already separates Camp (Shop) and Themes cleanly!
  if (state.shopSubTab === 'themes') {
    container.innerHTML = `
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
        ${themeList.map(th => {
          const owned = state.profile.unlockedThemes.includes(th.id), equipped = state.profile.activeTheme === th.id, canBuy = pts >= th.cost;
          return `
            <div class="${equipped ? 'pop-card-gold' : 'pop-card'} p-2.5 flex flex-col items-center text-center gap-2">
              <div class="w-full h-32 rounded-2xl relative overflow-hidden border-2 flex items-end justify-center pb-1" style="background-image:url('${th.campImg}');background-size:cover;background-position:center;border-color:${th.swatches[1]};">
                <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"></div>
                <img src="${getActiveHeroForm(th.id).img}" alt="${th.name}" class="relative h-28 w-auto object-contain ${equipped ? 'float-bob' : ''}" style="filter:drop-shadow(0 6px 8px rgba(0,0,0,0.55));">
              </div>
              <h4 class="font-black text-xs sm:text-sm leading-tight truncate w-full">${th.name}</h4>
              ${owned
                ? `<button type="button" data-equip-theme="${th.id}" ${equipped ? 'disabled' : ''} class="btn-3d ${equipped ? 'btn-white' : 'btn-blue'} w-full py-2 font-black text-xs">${equipped ? '✓ ON' : (lang === 'en' ? '▶ USE' : '▶ 换上')}</button>`
                : `<button type="button" data-buy-theme="${th.id}" ${canBuy ? '' : 'disabled'} class="btn-3d ${canBuy ? 'btn-gold' : 'btn-white'} w-full py-2 font-black text-xs">🔒 ${cCoinImg('w-3.5 h-3.5')} ${th.cost}</button>`
              }
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else {
    const stMins = state.profile.screenTimeMins || 0;
    const pmAud = state.profile.pocketMoneyAud || 0;
    const pendST = getPendingReserved('ST');
    const pendPM = getPendingReserved('PM');
    const availST = Math.max(0, stMins - pendST);
    const availPM = Math.max(0, pmAud - pendPM);
    const sFrom = state.swapFrom || 'points';
    let sTo = state.swapTo || 'st';
    if (sTo === sFrom) sTo = (sFrom === 'points' ? 'st' : 'points');
    const sUnits = Math.max(1, Number(state.swapUnits) || 1);
    const swapCost = sUnits * ASSET_RATES[sFrom];
    const swapGain = sUnits * ASSET_RATES[sTo];
    const canSwap = getAvailableAsset(sFrom) >= swapCost;
    const assetOpts = [
      { k: 'points', labelEn: `${cCoinImg('w-3.5 h-3.5')} Points`, labelZh: `${cCoinImg('w-3.5 h-3.5')} 积分` },
      { k: 'st', labelEn: '🎮 Screen Time', labelZh: '🎮 屏幕时间' },
      { k: 'pm', labelEn: '💵 Pocket Money', labelZh: '💵 零花钱' }
    ];
    const pendingReqs = (state.redemptions || []).filter(r => r.status === 'pending_approval');

    container.innerHTML = `
      <div class="space-y-3.5">
        <!-- 1. Three-Asset Wealth Vault -->
        <div class="grid grid-cols-3 gap-2.5">
          <div class="pop-card-gold p-3 text-center flex flex-col justify-between gap-1">
            <div class="text-xs font-black text-muted">${cCoinImg('w-4 h-4')} ${lang === 'en' ? 'Points' : '积分'}</div>
            <div class="text-xl sm:text-2xl font-black tabular-nums" style="color:var(--accent-gold-dark);">${pts.toLocaleString()}</div>
            <div class="text-[10px] font-bold text-muted">${lang === 'en' ? '100★ = 10m = $1' : '100★ = 10分 = $1'}</div>
          </div>
          <div class="pop-card p-3 text-center flex flex-col justify-between gap-1.5">
            <div class="text-xs font-black text-muted">${lang === 'en' ? '🎮 Screen Time' : '🎮 屏幕时间'}</div>
            <div class="text-xl sm:text-2xl font-black tabular-nums" style="color:var(--accent-2);">${stMins}m</div>
            ${pendST > 0 ? `<div class="text-[10px] font-black text-[#FF4B4B]">⏳ ${pendST}m ${lang === 'en' ? 'pending' : '待审批'}</div>` : ''}
            <button type="button" data-open-spend="ST" ${availST > 0 ? '' : 'disabled'} class="btn-3d ${availST > 0 ? 'btn-blue' : 'btn-white'} w-full py-1.5 text-[11px] font-black">${lang === 'en' ? 'Use ST' : '申请使用'}</button>
          </div>
          <div class="pop-card p-3 text-center flex flex-col justify-between gap-1.5">
            <div class="text-xs font-black text-muted">${lang === 'en' ? '💵 Pocket Money' : '💵 零花钱'}</div>
            <div class="text-xl sm:text-2xl font-black tabular-nums" style="color:var(--accent-3);">$${pmAud}</div>
            ${pendPM > 0 ? `<div class="text-[10px] font-black text-[#FF4B4B]">⏳ $${pendPM} ${lang === 'en' ? 'pending' : '待审批'}</div>` : ''}
            <button type="button" data-open-spend="PM" ${availPM > 0 ? '' : 'disabled'} class="btn-3d ${availPM > 0 ? 'btn-green' : 'btn-white'} w-full py-1.5 text-[11px] font-black">${lang === 'en' ? 'Spend $' : '申请消费'}</button>
          </div>
        </div>

        <!-- 2. Free 3-Way Asset Exchange -->
        <div class="pop-card p-4">
          <div class="flex items-center justify-between gap-2 mb-2.5">
            <h3 class="text-sm sm:text-base font-black">⇄ ${lang === 'en' ? 'Free 3-Asset Exchange' : '三资产自由互换'}</h3>
            <span class="text-[11px] font-black px-2 py-0.5 rounded-full surface-alt border text-muted">100 ${cCoinImg('w-3.5 h-3.5')} ⇄ 10m ⇄ $1</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
            <div>
              <span class="block text-[11px] font-black text-muted mb-1">${lang === 'en' ? 'From' : '转出资产'}</span>
              <div class="grid grid-cols-3 gap-1">
                ${assetOpts.map(o => `<button type="button" data-swap-from="${o.k}" class="btn-3d py-1.5 px-1 text-[11px] font-black ${sFrom === o.k ? 'btn-gold' : 'btn-white'}">${lang === 'en' ? o.labelEn : o.labelZh}</button>`).join('')}
              </div>
            </div>
            <div>
              <span class="block text-[11px] font-black text-muted mb-1">${lang === 'en' ? 'To' : '换入资产'}</span>
              <div class="grid grid-cols-3 gap-1">
                ${assetOpts.map(o => `<button type="button" data-swap-to="${o.k}" ${o.k === sFrom ? 'disabled' : ''} class="btn-3d py-1.5 px-1 text-[11px] font-black ${sTo === o.k ? 'btn-blue' : 'btn-white'}">${lang === 'en' ? o.labelEn : o.labelZh}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl surface-alt border mb-3">
            <div class="flex items-center gap-1.5">
              ${[1, 2, 5, 10].map(u => `<button type="button" data-swap-units="${u}" class="btn-3d px-2.5 py-1 text-xs font-black ${sUnits === u ? 'btn-purple' : 'btn-white'}">×${u}</button>`).join('')}
            </div>
            <div class="text-xs sm:text-sm font-black tabular-nums">
              <span>${formatAssetVal(sFrom, swapCost)}</span>
              <span class="mx-1.5 opacity-60">➔</span>
              <span style="color:var(--accent-3);">+${formatAssetVal(sTo, swapGain)}</span>
            </div>
          </div>
          <button id="confirm-swap-btn" type="button" ${canSwap ? '' : 'disabled'} class="btn-3d ${canSwap ? 'btn-gold' : 'btn-white'} w-full py-2.5 font-black text-sm">
            ${canSwap
              ? (lang === 'en' ? `⇄ Swap ${formatAssetVal(sFrom, swapCost)} → ${formatAssetVal(sTo, swapGain)}` : `⇄ 立刻互换：${formatAssetVal(sFrom, swapCost)} → ${formatAssetVal(sTo, swapGain)}`)
              : (lang === 'en' ? `Need ${formatAssetVal(sFrom, swapCost)} available` : `可用余额不足（需 ${formatAssetVal(sFrom, swapCost)}）`)}
          </button>
        </div>

        <!-- 3. Pending Spend Requests Waiting for Parents -->
        ${pendingReqs.length ? `
          <div class="pop-card p-3.5">
            <h4 class="text-xs font-black text-muted mb-2">⏳ ${lang === 'en' ? 'Spend Requests Waiting for Mum & Dad' : '等待爸妈批准的消费申请'} (${pendingReqs.length})</h4>
            <div class="space-y-1.5">
              ${pendingReqs.map(r => `
                <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl surface-alt border text-xs font-bold">
                  <span>${r.type === 'ST' ? '🎮' : '💵'} <strong>${r.rewardAmount}</strong>${r.note ? ` · ${r.note}` : ''}</span>
                  <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FF4B4B]/15 text-[#FF4B4B]">${lang === 'en' ? 'Pending' : '待审批'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- 4. Interactive Camp Plaza -->
        <div class="pop-card p-2 overflow-hidden">
          <div class="relative rounded-2xl overflow-hidden bg-[#1A202C]">
            <canvas id="camp-canvas" class="w-full h-auto block cursor-pointer" style="touch-action:manipulation;"></canvas>
          </div>
        </div>
      </div>
    `;
    setTimeout(initCampPlaza, 16);
  }
}

function renderChildHistory(container) {
  const t = T();
  container.innerHTML = `
    <div class="space-y-4">
      <div class="pop-card p-4">
        <h3 class="text-base font-black mb-2.5">${t.badgesTitle} (${state.profile.unlockedThemes.length}/7)</h3>
        <div class="flex flex-wrap gap-2">${state.profile.badges.map(b => `<span class="px-3 py-1.5 rounded-full surface-alt border-2 text-xs font-black" style="border-color:var(--gold-border);">${b}</span>`).join('')}</div>
      </div>
      <div class="pop-card p-4">
        <h3 class="text-base font-black mb-3">${t.ledgerTitle}</h3>
        <div class="space-y-2.5">
          ${state.ledger.slice(0, 40).map(item => `
            <div class="flex items-start justify-between gap-3 p-3 rounded-2xl surface-alt border">
              <div>
                <p class="font-black text-sm">${item.title}</p>
                ${item.note ? `<p class="text-xs font-bold text-muted mt-0.5">${item.note}</p>` : ''}
                <p class="text-[11px] font-bold text-muted opacity-75 mt-1">${formatTime(item.time)}</p>
              </div>
              <span class="font-black text-base shrink-0" style="color:${item.points >= 0 ? 'var(--accent-3)' : 'var(--accent-1)'};">${item.points >= 0 ? '+' : ''}${item.points} ${t.ptsUnit}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// --- PARENT VIEWS ---
