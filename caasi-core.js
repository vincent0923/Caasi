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
    updatedAt: 0,
    configUpdatedAt: 0, // version of the family config last pulled or saved; separate from kid activity
    swapFrom: 'points',
    swapTo: 'st',
    swapUnits: 1,
    profile: {
      currentPoints: 0, screenTimeMins: 0, pocketMoneyAud: 0,
      totalXP: 0, masteryXP: 0, baseLevel: 0, completedQuests: 0,
      bedtimeStreak: 0, weeklyPoints: 0,
      silverClaimed: false, goldClaimed: false, weeklyClaimedIds: [],
      activeTheme: 'nintendo', unlockedThemes: ['nintendo'], giftsClaimed: [],
      selectedFormTier: null,
      formTiers: {}, // picks for themes with their own level list; the others share selectedFormTier
      badges: []
    },
    security: { pin: '202688', recoveryQuestion: '我们家的复原密语 / Family Secret Word?', recoveryAnswer: 'FAMILY', failedAttempts: 0, lockoutUntil: 0 },
    notifications: { ntfyTopic: '', dadTopic: '', mumTopic: '', webhookUrl: '', browserEnabled: false },
    cloudSync: { dbUrl: 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app', familyCode: '' },
    kids: [{ id: 'kid_1', name: 'Caasi', avatar: '🦁' }],
    activeKidId: 'kid_1',
    deviceBindings: {},
    devices: {},
    kidData: {},
    zones: null,
    zoneTasksVersion: 0, // 1 once the family config has the daily per-zone tasks
    categoriesVersion: 0, // 1 once the tasks use the v58 categories
    keeper: null, // which tasks are important: { cats, pace, fine, paused, since }, see caasi-keeper.js
    redeemAssets: null,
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
    // Fill fields missing from older saves; values edited by parents always win
    if (Array.isArray(merged.tasks)) {
      const defMap = {};
      DEFAULT_TASKS.forEach(d => { defMap[d.id] = d; });
      merged.tasks = merged.tasks.map(t => defMap[t.id]
        ? Object.assign({}, defMap[t.id], t)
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

function getCaasiDeviceId() {
  try {
    let id = localStorage.getItem('caasi_device_id_v1');
    if (!id) {
      id = 'DEV-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      localStorage.setItem('caasi_device_id_v1', id);
    }
    return id;
  } catch (e) {
    return 'DEV-LOCAL';
  }
}

function getCaasiDeviceLabel() {
  const ua = navigator.userAgent || '';
  let hw = 'Device';
  if (/iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) hw = 'iPad';
  else if (/iPhone/i.test(ua)) hw = 'iPhone';
  else if (/Android/i.test(ua)) hw = 'Android';
  else if (/Macintosh/i.test(ua)) hw = 'Mac';
  else if (/Windows/i.test(ua)) hw = 'PC';
  const id = getCaasiDeviceId();
  const shortId = id.replace(/^DEV-/, '#');
  return `${hw} ${shortId}`;
}

function makeDefaultKidBucket(baseProfile) {
  const defP = getDefaultState().profile;
  return {
    profile: Object.assign({}, defP, baseProfile || {}),
    submissions: [],
    redemptions: [],
    ledger: [],
    updatedAt: 0
  };
}

function ensureMultiKidState() {
  if (!Array.isArray(state.kids) || state.kids.length === 0) {
    state.kids = [{ id: 'kid_1', name: 'Caasi', avatar: '🦁' }];
  }
  if (!state.deviceBindings || typeof state.deviceBindings !== 'object') state.deviceBindings = {};
  if (!state.devices || typeof state.devices !== 'object') state.devices = {};
  if (!state.kidData || typeof state.kidData !== 'object') state.kidData = {};
  const firstId = state.kids[0].id;
  if (!state.kidData[firstId]) {
    state.kidData[firstId] = {
      profile: Object.assign(getDefaultState().profile, state.profile || {}),
      submissions: Array.isArray(state.submissions) ? state.submissions : [],
      redemptions: Array.isArray(state.redemptions) ? state.redemptions : [],
      ledger: Array.isArray(state.ledger) ? state.ledger : [],
      updatedAt: Number(state.updatedAt) || 0
    };
  }
  state.kids.forEach(k => {
    if (!state.kidData[k.id]) state.kidData[k.id] = makeDefaultKidBucket();
  });
  if (!state.activeKidId || !state.kids.some(k => k.id === state.activeKidId)) {
    state.activeKidId = firstId;
  }
}

function getBoundKidIdForDevice() {
  ensureMultiKidState();
  const devId = getCaasiDeviceId();
  const bound = state.deviceBindings[devId];
  if (bound && state.kids.some(k => k.id === bound)) return bound;
  if (state.kids.length === 1) return state.kids[0].id;
  return null;
}

function getEffectiveKidId() {
  ensureMultiKidState();
  const isParent = (window.CAASI_APP_EDITION === 'parent') || state.mode === 'parent';
  if (!isParent) {
    const b = getBoundKidIdForDevice();
    return b || state.kids[0].id;
  }
  return state.activeKidId || state.kids[0].id;
}

function commitActiveKidState(bumpTs = false, forceReset = false) {
  ensureMultiKidState();
  const kidId = getEffectiveKidId();
  const prev = state.kidData[kidId] || makeDefaultKidBucket();
  const now = Date.now();
  state.kidData[kidId] = {
    profile: state.profile,
    submissions: state.submissions,
    redemptions: state.redemptions,
    ledger: state.ledger,
    updatedAt: bumpTs ? now : (Number(prev.updatedAt) || Number(state.updatedAt) || 0),
    forceResetAt: forceReset ? now : (Number(prev.forceResetAt) || 0)
  };
}

function switchActiveKid(kidId) {
  ensureMultiKidState();
  if (!state.kids.some(k => k.id === kidId)) return;
  commitActiveKidState(false);
  state.activeKidId = kidId;
  const bucket = state.kidData[kidId] || makeDefaultKidBucket();
  state.profile = Object.assign(getDefaultState().profile, bucket.profile || {});
  state.submissions = Array.isArray(bucket.submissions) ? bucket.submissions : [];
  state.redemptions = Array.isArray(bucket.redemptions) ? bucket.redemptions : [];
  state.ledger = Array.isArray(bucket.ledger) ? bucket.ledger : [];
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function loadActiveKidIntoState() {
  ensureMultiKidState();
  const kidId = getEffectiveKidId();
  state.activeKidId = kidId;
  const bucket = state.kidData[kidId] || makeDefaultKidBucket();
  state.profile = Object.assign(getDefaultState().profile, bucket.profile || {});
  state.submissions = Array.isArray(bucket.submissions) ? bucket.submissions : [];
  state.redemptions = Array.isArray(bucket.redemptions) ? bucket.redemptions : [];
  state.ledger = Array.isArray(bucket.ledger) ? bucket.ledger : [];
  syncDerivedProgress();
}

// --- Weekly progress & bedtime streak are derived from history, so they roll over without a reset job ---
function getWeekStart(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();
}
// Bedtime check-ins before noon count for the previous night
function getNightIndex(value) {
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000) - (d.getHours() < 12 ? 1 : 0);
}
// Claimed nights in the unbroken run containing `night`. Nights awaiting approval or claim do not break it.
function getBedtimeRun(night) {
  const since = Number(state.profile.streakResetAt) || 0;
  const nights = new Map();
  state.submissions.forEach(s => {
    if (!s || s.taskId !== 'DDL-03' || !['pending', 'approved_unclaimed', 'claimed'].includes(s.status)) return;
    if (new Date(s.createdAt).getTime() <= since) return;
    const n = getNightIndex(s.createdAt);
    if (n !== null) nights.set(n, nights.get(n) || s.status === 'claimed');
  });
  if (!nights.has(night)) return 0;
  let first = night;
  while (nights.has(first - 1)) first--;
  let count = 0;
  for (let n = first; nights.has(n); n++) if (nights.get(n)) count++;
  return count;
}
function syncDerivedProgress() {
  const p = state.profile;
  if (p.chadFormTier) p.formTiers = Object.assign({ chad: p.chadFormTier }, p.formTiers); // v57
  delete p.chadFormTier;
  Object.values(THEMES).forEach(th => {
    if (th.gift && p.activeTheme === th.id && !p.giftsClaimed.includes(th.id)) p.giftsClaimed.push(th.id);
    if ((th.free || p.giftsClaimed.includes(th.id)) && !p.unlockedThemes.includes(th.id)) p.unlockedThemes.unshift(th.id);
  });
  const since = Math.max(getWeekStart(), Number(p.weekResetAt) || 0);
  const inWeek = iso => new Date(iso || 0).getTime() >= since;
  const weekLedger = state.ledger.filter(i => i && i.type === 'earn' && inWeek(i.time));
  const hasPrefix = (i, list) => list.some(x => String(i.id || '').startsWith(x));
  p.weeklyPoints = weekLedger
    .filter(i => !hasPrefix(i, ['L-SC-', 'L-GC-', 'L-CXL-', 'L-REJ-']))
    .reduce((sum, i) => sum + (Number(i.points) || 0), 0);
  p.silverClaimed = weekLedger.some(i => hasPrefix(i, ['L-SC-']));
  p.goldClaimed = weekLedger.some(i => hasPrefix(i, ['L-GC-']));
  p.weeklyClaimedIds = Array.from(new Set(state.submissions
    .filter(s => s && s.status === 'claimed' && (String(s.taskId).startsWith('UPK-') || s.taskId === 'DDL-HW') && inWeek(s.createdAt))
    .map(s => s.taskId)));
  const tonight = getNightIndex(Date.now());
  p.bedtimeStreak = getBedtimeRun(tonight) || getBedtimeRun(tonight - 1);
}

function getCloudBaseParts() {
  const base = (state.cloudSync.dbUrl || '').trim().replace(/\/+$/, '');
  const code = (state.cloudSync.familyCode || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
  if (!base || !base.startsWith('https://') || !code) return null;
  return { base, code };
}

function getCloudEndpoint() {
  const parts = getCloudBaseParts();
  if (!parts) return null;
  return `${parts.base}/starquest_families/${parts.code}.json`;
}

async function pingDeviceHeartbeat() {
  const parts = getCloudBaseParts();
  if (!parts) return;
  const isParent = (window.CAASI_APP_EDITION === 'parent') || state.mode === 'parent';
  if (isParent) return;
  const devId = getCaasiDeviceId();
  const url = `${parts.base}/starquest_families/${parts.code}_devices/${devId}.json`;
  try {
    await fetch(url, {
      method: 'PUT',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deviceId: devId,
        label: getCaasiDeviceLabel(),
        edition: 'kid',
        lastSeen: Date.now()
      })
    });
  } catch (e) {}
}

function _ledgerEntryKey(item) {
  if (!item) return '';
  if (item.id) return String(item.id);
  return `${item.time || ''}|${item.title || ''}|${item.points ?? item.delta ?? ''}`;
}

function mergeKidBuckets(localB, remoteB) {
  const l = localB || makeDefaultKidBucket();
  const r = remoteB || makeDefaultKidBucket();
  const lTs = Number(l.updatedAt) || 0;
  const rTs = Number(r.updatedAt) || 0;
  const rReset = Number(r.forceResetAt) || 0;
  const lReset = Number(l.forceResetAt) || 0;

  if (rReset > lTs && rReset >= lReset) {
    return {
      profile: Object.assign(getDefaultState().profile, r.profile || {}),
      submissions: Array.isArray(r.submissions) ? r.submissions : [],
      redemptions: Array.isArray(r.redemptions) ? r.redemptions : [],
      ledger: Array.isArray(r.ledger) ? r.ledger : [],
      updatedAt: rTs || rReset,
      forceResetAt: rReset
    };
  }
  if (lReset > rTs && lReset > rReset) {
    return {
      profile: Object.assign(getDefaultState().profile, l.profile || {}),
      submissions: Array.isArray(l.submissions) ? l.submissions : [],
      redemptions: Array.isArray(l.redemptions) ? l.redemptions : [],
      ledger: Array.isArray(l.ledger) ? l.ledger : [],
      updatedAt: lTs || lReset,
      forceResetAt: lReset
    };
  }

  const SUB_RANK = { pending: 1, approved_unclaimed: 2, rejected: 3, claimed: 4 };
  const subMap = new Map();
  [...(Array.isArray(r.submissions) ? r.submissions : []), ...(Array.isArray(l.submissions) ? l.submissions : [])].forEach(s => {
    if (!s || !s.id) return;
    const prev = subMap.get(s.id);
    if (!prev) { subMap.set(s.id, s); return; }
    const sRank = SUB_RANK[s.status] || 0;
    const pRank = SUB_RANK[prev.status] || 0;
    if (sRank > pRank || (sRank === pRank && (s.approvedAt || s.createdAt || '') > (prev.approvedAt || prev.createdAt || ''))) {
      subMap.set(s.id, s);
    }
  });
  const mergedSubs = Array.from(subMap.values()).sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

  const RED_RANK = { pending_approval: 1, pending_fulfill: 2, rejected: 3, cancelled: 3, fulfilled: 4 };
  const redMap = new Map();
  [...(Array.isArray(r.redemptions) ? r.redemptions : []), ...(Array.isArray(l.redemptions) ? l.redemptions : [])].forEach(rd => {
    if (!rd || !rd.id) return;
    const prev = redMap.get(rd.id);
    if (!prev) { redMap.set(rd.id, rd); return; }
    const sRank = RED_RANK[rd.status] || 0;
    const pRank = RED_RANK[prev.status] || 0;
    if (sRank >= pRank) redMap.set(rd.id, rd);
  });
  const mergedReds = Array.from(redMap.values()).sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

  const lLedger = Array.isArray(l.ledger) ? l.ledger : [];
  const rLedger = Array.isArray(r.ledger) ? r.ledger : [];
  const ledgerMap = new Map();
  [...rLedger, ...lLedger].forEach(item => {
    const k = _ledgerEntryKey(item);
    if (k && !ledgerMap.has(k)) ledgerMap.set(k, item);
  });
  const mergedLedger = Array.from(ledgerMap.values()).sort((a, b) => new Date(b.time || 0).getTime() - new Date(a.time || 0).getTime());

  const lP = Object.assign(getDefaultState().profile, l.profile || {});
  const rP = Object.assign(getDefaultState().profile, r.profile || {});
  const lCal = Number(lP.calibratedAt) || 0;
  const rCal = Number(rP.calibratedAt) || 0;
  const calTs = Math.max(lCal, rCal);
  const baseIsRemote = (rCal !== lCal) ? (rCal > lCal) : (rTs > lTs);
  const baseP = baseIsRemote ? rP : lP;
  const baseLedger = baseIsRemote ? rLedger : lLedger;
  const otherLedger = baseIsRemote ? lLedger : rLedger;
  const baseLedgerKeys = new Set(baseLedger.map(_ledgerEntryKey));

  const baseSubs = baseIsRemote ? (Array.isArray(r.submissions) ? r.submissions : []) : (Array.isArray(l.submissions) ? l.submissions : []);
  const otherSubs = baseIsRemote ? (Array.isArray(l.submissions) ? l.submissions : []) : (Array.isArray(r.submissions) ? r.submissions : []);
  const baseClaimedIds = new Set(baseSubs.filter(s => s && s.status === 'claimed').map(s => s.id));

  let ptsDelta = 0;
  let earnXpDelta = 0;
  otherLedger.forEach(item => {
    const k = _ledgerEntryKey(item);
    if (!k || baseLedgerKeys.has(k)) return;
    if (calTs > 0) {
      const itemTs = new Date(item.time || 0).getTime() || 0;
      if (itemTs <= calTs) return;
    }
    const pts = Number(item.points ?? item.delta ?? 0) || 0;
    ptsDelta += pts;
    const isRefund = String(item.id || '').startsWith('L-CXL-') || String(item.id || '').startsWith('L-REJ-');
    if (item.type === 'earn' && pts > 0 && !isRefund) {
      earnXpDelta += pts;
    }
  });

  let extraQuests = 0;
  let extraMastery = 0;
  otherSubs.forEach(s => {
    if (!s || s.status !== 'claimed' || baseClaimedIds.has(s.id)) return;
    if (calTs > 0) {
      const subTs = new Date(s.approvedAt || s.createdAt || 0).getTime() || 0;
      if (subTs <= calTs) return;
    }
    extraQuests += 1;
    extraMastery += (typeof getMasteryGainForTask === 'function' ? getMasteryGainForTask(s.taskId, s.rarity) : 25);
  });

  const mergedProfile = Object.assign({}, baseP, {
    calibratedAt: calTs,
    weekResetAt: Math.max(Number(lP.weekResetAt) || 0, Number(rP.weekResetAt) || 0),
    streakResetAt: Math.max(Number(lP.streakResetAt) || 0, Number(rP.streakResetAt) || 0),
    currentPoints: Math.max(0, (Number(baseP.currentPoints) || 0) + ptsDelta),
    totalXP: Math.max(0, (Number(baseP.totalXP) || 0) + earnXpDelta),
    masteryXP: Math.max(0, (Number(baseP.masteryXP) || 0) + extraMastery),
    baseLevel: Number(baseP.baseLevel) || 0,
    completedQuests: Math.max(0, (Number(baseP.completedQuests) || 0) + extraQuests),
    bedtimeStreak: Number(baseP.bedtimeStreak) || 0,
    weeklyPoints: Math.max(0, (Number(baseP.weeklyPoints) || 0) + earnXpDelta),
    giftsClaimed: Array.from(new Set([...(lP.giftsClaimed || []), ...(rP.giftsClaimed || [])])),
    silverClaimed: Boolean(baseP.silverClaimed),
    goldClaimed: Boolean(baseP.goldClaimed),
    weeklyClaimedIds: Array.from(new Set([...(lP.weeklyClaimedIds || []), ...(rP.weeklyClaimedIds || [])])),
    unlockedThemes: Array.from(new Set([...(lP.unlockedThemes || ['nintendo']), ...(rP.unlockedThemes || ['nintendo'])])),
    badges: Array.from(new Set([...(lP.badges || []), ...(rP.badges || [])]))
  });

  return {
    profile: mergedProfile,
    submissions: mergedSubs,
    redemptions: mergedReds,
    ledger: mergedLedger,
    updatedAt: Math.max(lTs, rTs) || Date.now(),
    forceResetAt: Math.max(lReset, rReset) || 0
  };
}

async function pushKidBucketToCloud(kidId, forceOverwrite = false) {
  const parts = getCloudBaseParts();
  if (!parts || !kidId) return false;
  ensureMultiKidState();
  let bucket = state.kidData[kidId];
  if (!bucket) return false;
  const kidUrl = `${parts.base}/starquest_families/${parts.code}_kids/${kidId}.json`;
  if (!forceOverwrite) {
    try {
      const rRes = await fetch(kidUrl, { cache: 'no-store' });
      if (rRes.ok) {
        const remoteKid = await rRes.json();
        if (remoteKid && typeof remoteKid === 'object') {
          bucket = mergeKidBuckets(bucket, remoteKid);
          // Always move past the remote version, or a device with a slow clock pushes changes nobody pulls
          bucket.updatedAt = Math.max(Number(bucket.updatedAt) || 0, (Number(remoteKid.updatedAt) || 0) + 1);
          state.kidData[kidId] = bucket;
          if (kidId === getEffectiveKidId()) loadActiveKidIntoState();
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
        }
      }
    } catch (e) {}
  }
  const res = await fetch(kidUrl, {
    method: 'PUT',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      kidId,
      updatedAt: bucket.updatedAt || Date.now(),
      forceResetAt: bucket.forceResetAt || 0,
      profile: bucket.profile,
      submissions: bucket.submissions,
      redemptions: bucket.redemptions,
      ledger: bucket.ledger
    })
  });
  return res.ok;
}

async function pushToCloud(silent = true, pushAllKids = false, scope = 'auto') {
  const parts = getCloudBaseParts();
  if (!parts) return false;
  const url = `${parts.base}/starquest_families/${parts.code}.json`;
  const isParent = (window.CAASI_APP_EDITION === 'parent') || state.mode === 'parent';
  const effectiveScope = scope === 'auto' ? (isParent ? 'kid' : 'kid') : scope;
  const forceOverwrite = (effectiveScope === 'kid_force');

  if (effectiveScope !== 'config') {
    commitActiveKidState(true, forceOverwrite);
  }

  try {
    if (!isParent) {
      pingDeviceHeartbeat();
      const boundId = getBoundKidIdForDevice();
      if (!boundId) return false; // Unbound device when multiple kids exist: do not overwrite!
      const ok = await pushKidBucketToCloud(boundId, forceOverwrite);
      if (!ok && !silent) showToast(activeLang() === 'en' ? 'Cloud write failed — check Firebase Rules' : '云端写入失败，请检查 Firebase 规则', 'warn');
      return ok;
    }

    if (effectiveScope === 'config' || effectiveScope === 'all') {
      const configPayload = {
        updatedAt: state.configUpdatedAt || Date.now(),
        kids: state.kids,
        deviceBindings: state.deviceBindings,
        tasks: state.tasks,
        zoneTasksVersion: state.zoneTasksVersion || 0,
        categoriesVersion: state.categoriesVersion || 0,
        keeper: state.keeper || null,
        security: state.security,
        zones: state.zones || (state.profile && state.profile.zones) || null,
        redeemAssets: state.redeemAssets || (state.profile && state.profile.redeemAssets) || null
      };
      const res = await fetch(url, { method: 'PATCH', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(configPayload) });
      if (!res.ok) {
        if (!silent) showToast(activeLang() === 'en' ? `Cloud write failed (${res.status}) — check Firebase Rules` : `云端写入失败 (${res.status})，请检查 Firebase 规则`, 'warn');
        return false;
      }
      if (effectiveScope === 'config' && !pushAllKids) return true;
    }

    if (pushAllKids) {
      await Promise.all(state.kids.map(k => pushKidBucketToCloud(k.id, forceOverwrite)));
    } else if (effectiveScope !== 'config') {
      await pushKidBucketToCloud(getEffectiveKidId(), forceOverwrite);
    }
    return true;
  } catch (e) {
    if (!silent) showToast(activeLang() === 'en' ? 'Cloud sync offline' : '云端连接失败，请检查网络', 'warn');
    return false;
  }
}

window.__caasiLastInputAt = window.__caasiLastInputAt || 0;
if (!window.__caasiInputTrackerBound) {
  window.__caasiInputTrackerBound = true;
  document.addEventListener('input', () => { window.__caasiLastInputAt = Date.now(); }, true);
  document.addEventListener('submit', () => { window.__caasiLastInputAt = 0; }, true);
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('[data-nav-tab], [data-shop-tab]')) {
      window.__caasiLastInputAt = 0;
    }
  }, true);
}

function isUserInteractingWithUI() {
  try {
    if (document.querySelector('dialog[open]')) return true;
    const el = document.activeElement;
    if (el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable)) return true;
    if (window.__caasiLastInputAt && (Date.now() - window.__caasiLastInputAt) < 30000) return true;
    if (document.querySelector('#view-container details[open]')) return true;
  } catch (e) {}
  return false;
}

async function pullFromCloud(silent = true, force = false) {
  const parts = getCloudBaseParts();
  if (!parts) return false;
  const url = `${parts.base}/starquest_families/${parts.code}.json`;
  const isParent = (window.CAASI_APP_EDITION === 'parent') || state.mode === 'parent';
  if (!isParent) pingDeviceHeartbeat();
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      if (!silent) showToast(activeLang() === 'en' ? `Cloud read failed (${res.status}) — check Firebase Rules` : `云端读取失败 (${res.status})，请检查 Firebase 规则`, 'warn');
      return false;
    }
    const remote = await res.json();
    if (!remote) {
      if (!silent) showToast(activeLang() === 'en' ? 'No cloud save found yet for this code' : '云端暂无此家庭代码的存档', 'info');
      return false;
    }
    let changed = false;
    const remoteTs = Number(remote.updatedAt) || 0;
    const localTs = Number(state.configUpdatedAt) || 0;
    // Kid devices never edit the config, so the cloud copy is authoritative for them
    if (force || (isParent ? remoteTs > localTs : remoteTs !== localTs)) {
      state.configUpdatedAt = remoteTs;
      if (Array.isArray(remote.kids) && remote.kids.length) state.kids = remote.kids;
      if (remote.deviceBindings && typeof remote.deviceBindings === 'object') state.deviceBindings = remote.deviceBindings;
      if (remote.tasks) state.tasks = remote.tasks;
      state.zoneTasksVersion = Number(remote.zoneTasksVersion) || 0;
      state.categoriesVersion = Number(remote.categoriesVersion) || 0;
      if (!state.categoriesVersion) state.tasks.forEach(upgradeTaskDomain);
      state.keeper = remote.keeper || null;
      if (remote.security) state.security = remote.security;
      if (Array.isArray(remote.zones) && remote.zones.length) state.zones = remote.zones;
      if (Array.isArray(remote.redeemAssets) && remote.redeemAssets.length) state.redeemAssets = remote.redeemAssets;
      const firstId = (state.kids && state.kids[0]?.id) || 'kid_1';
      ensureMultiKidState();
      if (remote.profile && (!state.kidData[firstId] || !state.kidData[firstId].updatedAt)) {
        state.kidData[firstId].profile = Object.assign(getDefaultState().profile, remote.profile);
        if (remote.submissions) state.kidData[firstId].submissions = remote.submissions;
        if (remote.redemptions) state.kidData[firstId].redemptions = remote.redemptions;
        if (remote.ledger) state.kidData[firstId].ledger = remote.ledger;
      }
      changed = true;
    }

    // One-time upgrade, only from a parent device and only on top of the config just pulled.
    // The boot pull can finish before caasi-edition.js has loaded; the next poll then does it.
    if (isParent && window.addZoneTasks && remote.tasks && !(Number(remote.zoneTasksVersion) && Number(remote.categoriesVersion))) {
      if (!Number(remote.zoneTasksVersion)) window.addZoneTasks();
      if (!Number(remote.categoriesVersion)) window.upgradeCategories();
      saveState(true, false, 'config');
      changed = true;
    }

    if (isParent) {
      try {
        const [devRes, kidsRes] = await Promise.all([
          fetch(`${parts.base}/starquest_families/${parts.code}_devices.json`, { cache: 'no-store' }),
          fetch(`${parts.base}/starquest_families/${parts.code}_kids.json`, { cache: 'no-store' })
        ]);
        if (devRes.ok) {
          const devs = await devRes.json();
          if (devs && typeof devs === 'object') {
            const prevKeys = Object.keys(state.devices || {}).sort().join(',');
            const nextKeys = Object.keys(devs).sort().join(',');
            const prevLabels = Object.keys(state.devices || {}).sort().map(k => state.devices[k]?.label || '').join('|');
            const nextLabels = Object.keys(devs).sort().map(k => devs[k]?.label || '').join('|');
            state.devices = devs;
            if (prevKeys !== nextKeys || prevLabels !== nextLabels) {
              changed = true;
            }
          }
        }
        if (kidsRes.ok) {
          const kidsMap = await kidsRes.json();
          if (kidsMap && typeof kidsMap === 'object') {
            ensureMultiKidState();
            Object.keys(kidsMap).forEach(kidId => {
              const rk = kidsMap[kidId];
              if (!rk) return;
              const lk = state.kidData[kidId];
              const rTs = Number(rk.updatedAt) || 0;
              const lTs = lk ? (Number(lk.updatedAt) || 0) : 0;
              if (force || rTs > lTs) {
                state.kidData[kidId] = lk ? mergeKidBuckets(lk, rk) : {
                  profile: Object.assign(getDefaultState().profile, rk.profile || {}),
                  submissions: Array.isArray(rk.submissions) ? rk.submissions : [],
                  redemptions: Array.isArray(rk.redemptions) ? rk.redemptions : [],
                  ledger: Array.isArray(rk.ledger) ? rk.ledger : [],
                  updatedAt: rTs || Date.now(),
                  forceResetAt: Number(rk.forceResetAt) || 0
                };
                changed = true;
              }
            });
          }
        }
      } catch (e) {}
    } else {
      const boundId = getBoundKidIdForDevice();
      if (boundId) {
        try {
          const kRes = await fetch(`${parts.base}/starquest_families/${parts.code}_kids/${boundId}.json`, { cache: 'no-store' });
          if (kRes.ok) {
            const rk = await kRes.json();
            if (rk) {
              ensureMultiKidState();
              const lk = state.kidData[boundId];
              const rTs = Number(rk.updatedAt) || 0;
              const lTs = lk ? (Number(lk.updatedAt) || 0) : 0;
              if (force || rTs > lTs) {
                state.kidData[boundId] = lk ? mergeKidBuckets(lk, rk) : {
                  profile: Object.assign(getDefaultState().profile, rk.profile || {}),
                  submissions: Array.isArray(rk.submissions) ? rk.submissions : [],
                  redemptions: Array.isArray(rk.redemptions) ? rk.redemptions : [],
                  ledger: Array.isArray(rk.ledger) ? rk.ledger : [],
                  updatedAt: rTs || Date.now(),
                  forceResetAt: Number(rk.forceResetAt) || 0
                };
                changed = true;
              }
            }
          }
        } catch (e) {}
      }
    }

    if (changed) {
      loadActiveKidIntoState();
      if (Array.isArray(state.zones) && state.zones.length) {
        state.profile.zones = state.zones;
        if (typeof window.syncManagedZonesToGlobal === 'function') window.syncManagedZonesToGlobal();
      }
      if (Array.isArray(state.redeemAssets) && state.redeemAssets.length) {
        state.profile.redeemAssets = state.redeemAssets;
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (silent && !force && isUserInteractingWithUI()) {
        window.__caasiPendingRender = true;
      } else {
        window.__caasiPendingRender = false;
        renderShell();
      }
      if (!silent) showToast(activeLang() === 'en' ? 'Synced latest family data from cloud!' : '已从云端同步最新家庭数据', 'success');
      return true;
    }
    if (!silent) showToast(activeLang() === 'en' ? 'Already up to date with cloud!' : '已是云端最新存档', 'success');
    return true;
  } catch (e) {
    if (!silent) showToast(activeLang() === 'en' ? 'Cloud sync failed — check network' : '同步失败，请检查网络', 'warn');
    return false;
  }
}

// focusout no longer force-rerenders forms

async function connectAndSyncCloud() {
  const url = getCloudEndpoint();
  if (!url) {
    saveState(false);
    showToast(activeLang() === 'en' ? 'Switched to Local Storage' : '已切换为仅本机存储', 'info');
    renderShell();
    return;
  }
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) {
      showToast(activeLang() === 'en' ? `Firebase error (${res.status}) — check Rules` : `Firebase 连接失败 (${res.status})，请检查数据库规则`, 'warn');
      return;
    }
    const remote = await res.json();
    if (remote && (remote.tasks || remote.kids || remote.profile)) {
      await pullFromCloud(false, true);
    } else {
      window.addZoneTasks();
      state.updatedAt = state.configUpdatedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const ok = await pushToCloud(false, true, 'all');
      renderShell();
      if (ok) showToast(activeLang() === 'en' ? 'Cloud Sync Connected & Initialized!' : '云端存档已创建并连接成功', 'success');
    }
  } catch (e) {
    showToast(activeLang() === 'en' ? 'Cannot reach Firebase — check URL/network' : '无法连接 Firebase，请检查网址或网络', 'warn');
  }
}

function saveState(syncCloud = true, pushAllKids = false, scope = 'auto') {
  if (syncCloud) state.updatedAt = Date.now();
  if (syncCloud && (scope === 'config' || scope === 'all')) {
    state.configUpdatedAt = Math.max(Date.now(), (Number(state.configUpdatedAt) || 0) + 1);
  }
  if (scope !== 'config') {
    commitActiveKidState(syncCloud, scope === 'kid_force');
  }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { showToast('Storage nearly full', 'warn'); }
  // Resolves to true once the cloud write succeeded
  return syncCloud ? pushToCloud(true, pushAllKids, scope) : Promise.resolve(false);
}

// Auto-poll cloud every 5s + pull immediately on startup and when returning to foreground
let cloudPollTimer = null;
let lastRenderedDay = new Date().toDateString();
function startCloudPolling() {
  if (cloudPollTimer) clearInterval(cloudPollTimer);
  cloudPollTimer = setInterval(() => {
    if (isUserInteractingWithUI()) return;
    if (window.__caasiPendingRender || lastRenderedDay !== new Date().toDateString()) {
      window.__caasiPendingRender = false;
      renderShell();
    }
    if (getCloudEndpoint()) pullFromCloud(true, false);
  }, 5000);
}
startCloudPolling();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && getCloudEndpoint() && !isUserInteractingWithUI()) pullFromCloud(true, false);
});

function applyTheme(themeId) {
  // The parent screens have their own design. A theme that has not been downloaded yet shows the base one.
  const t = THEMES[themeId] && state.mode !== 'parent' ? themeId : 'nintendo';
  const th = THEMES[t];
  useThemeStyles(t);
  document.documentElement.setAttribute('data-theme', t);
  document.documentElement.lang = activeLang() === 'en' ? 'en' : 'zh-Hans';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', th.swatches[0]);
  // Swap Home Stage backdrop & Home Hero character to match the active theme's full art style!
  const stageBgEl = document.querySelector('.finch-stage-bg');
  if (stageBgEl && th.stageImg) stageBgEl.style.backgroundImage = `url('${th.stageImg}')`;
  const heroImgEl = document.querySelector('#stage-hero-avatar img');
  document.querySelectorAll('[data-asset="prop_chest"]').forEach(el => {
    const src = th.chestImg || ASSET_URI('prop_chest');
    if (src && el.getAttribute('src') !== src) el.src = src;
  });
  const activeForm = getActiveHeroForm(t);
  if (heroImgEl && activeForm && activeForm.img) {
    if (heroImgEl.getAttribute('src') !== activeForm.img) heroImgEl.src = activeForm.img; // keep the idle animation running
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
  el.className = `pointer-events-auto px-4 py-3 rounded-2xl border-b-4 shadow-lg font-semibold text-sm flex items-center gap-2 transition-all ${colors[type] || colors.info}`;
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
      // JSON body: HTTP headers cannot carry emoji or Chinese titles
      const msg = { topic: tp, title, message: body };
      if (targetRole === 'dad' || targetRole === 'mum') msg.priority = 4;
      await fetch('https://ntfy.sh/', { method: 'POST', body: JSON.stringify(msg) });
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
// Health quests pay less when repeated, so eating cannot be farmed for points.
// Same day: 2nd time half, 3rd and later a quarter. Each of the last 6 days it was done takes off another 5%.
function getRepeatInfo(q) {
  if (!q || q.domain !== 'health' || state.mode === 'parent') return { mult: 1, today: 0, days: 0 };
  const dayNo = v => { const d = new Date(v); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); };
  const now = dayNo(Date.now());
  const earlier = new Set();
  let today = 0;
  state.submissions.forEach(s => {
    if (!s || s.taskId !== q.id || s.initiatedBy === 'parent' || !['pending', 'approved_unclaimed', 'claimed'].includes(s.status)) return;
    const ago = now - dayNo(s.createdAt);
    if (ago === 0) today++;
    else if (ago > 0 && ago <= 6) earlier.add(ago);
  });
  return { mult: [1, 0.5, 0.25][Math.min(2, today)] * (1 - earlier.size * 0.05), today, days: earlier.size };
}
function applyRepeat(q, points) {
  const { mult } = getRepeatInfo(q);
  return mult === 1 ? points : Math.min(points, Math.max(5, Math.round((points * mult) / 5) * 5));
}
// Badges are stored by name; this is only how the old label reads now
const badgeText = (b) => (b === '👑 Habit Legend' ? (activeLang() === 'en' ? '👑 Helped the family' : '👑 帮家里做了事') : b);
function getRepeatNote(q) {
  const { mult, today, days } = getRepeatInfo(q);
  if (mult === 1) return '';
  const en = activeLang() === 'en', pct = Math.round(mult * 100);
  const why = [];
  if (today) why.push(en ? `already done ${today}× today` : `今天已做 ${today} 次`);
  if (days) why.push(en ? `done on ${days} of the last 6 days` : `过去 6 天做过 ${days} 天`);
  return en ? `Repeat price ${pct}%: ${why.join(', ')}. Try another quest for full points!` : `重复做，现在是 ${pct}% 分值：${why.join('，')}。换个任务拿满分吧！`;
}
function getLiveTaskPoints(q) {
  if (!q.isHomeworkLadder) return applyRepeat(q, q.basePoints);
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

const FORM_ROMANS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
function getFormLevels(themeId = state.profile.activeTheme) {
  return (THEMES[themeId] || THEMES.nintendo).forms.map(f => f.level);
}
// Themes with the standard levels share one pick; the others remember their own. null follows the level.
function getChosenTier(themeId = state.profile.activeTheme) {
  return THEMES[themeId]?.ownLevels ? state.profile.formTiers[themeId] : state.profile.selectedFormTier;
}
function setChosenTier(tier, themeId = state.profile.activeTheme) {
  if (THEMES[themeId]?.ownLevels) state.profile.formTiers[themeId] = tier;
  else state.profile.selectedFormTier = tier;
}
function getPendingGift() { return Object.values(THEMES).find(th => th.gift && !state.profile.giftsClaimed.includes(th.id)) || null; }

function getEvolutionInfo(levelOverride, themeId) {
  const lv = (typeof levelOverride === 'number') ? levelOverride : getLevelInfo().level;
  const levels = getFormLevels(themeId);
  const tier = levels.filter(x => lv >= x).length;
  const maxTier = levels.length;
  const prevLv = levels[tier - 1];
  const nextLv = tier < maxTier ? levels[tier] : prevLv;
  const pct = tier < maxTier ? Math.min(100, Math.round(((lv - prevLv) / (nextLv - prevLv)) * 100)) : 100;
  return { tier, maxTier, nextLv, prevLv, pct, roman: FORM_ROMANS[tier - 1] };
}

function getDisplayTier(themeId) {
  const maxUnlocked = getEvolutionInfo(undefined, themeId).tier;
  const chosen = getChosenTier(themeId);
  if (chosen && chosen >= 1 && chosen <= maxUnlocked) return chosen;
  return maxUnlocked;
}

function getActiveHeroForm(themeId) {
  const th = THEMES[themeId] || THEMES.nintendo;
  const tier = getDisplayTier(th.id);
  return (th.forms && th.forms[tier - 1]) ? th.forms[tier - 1] : { tier: 1, img: th.heroImg, nameEn: th.shortEn, nameZh: th.shortZh, gearEn: '', gearZh: '' };
}

function getHeroAuraFilter(tier, th) {
  if (th.aura === false) return 'none';
  if (tier >= 3) return `drop-shadow(0 0 18px ${th.swatches[1]}) drop-shadow(0 0 8px ${th.swatches[2] || '#FFC800'}) drop-shadow(0 10px 12px rgba(0,0,0,0.55))`;
  if (tier === 2) return `drop-shadow(0 0 12px ${th.swatches[1]}) drop-shadow(0 8px 10px rgba(0,0,0,0.5))`;
  return 'drop-shadow(0 8px 10px rgba(0,0,0,0.45))';
}

function checkEvolutionUnlock(prevLevel) {
  const oldTier = getEvolutionInfo(prevLevel).tier;
  const newTier = getEvolutionInfo().tier;
  // Every theme moves on to its newest form, whichever one is being worn
  let grew = false;
  Object.keys(THEMES).forEach(id => {
    if (getEvolutionInfo(undefined, id).tier > getEvolutionInfo(prevLevel, id).tier) { setChosenTier(null, id); grew = true; }
  });
  if (grew) saveState();
  if (newTier > oldTier) {
    const th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
    const oldForm = th.forms[oldTier - 1] || th.forms[0];
    const newForm = th.forms[newTier - 1] || th.forms[0];
    const lang = activeLang();
    document.getElementById('evo-reveal-kicker').textContent = lang === 'en' ? (th.growEn || `STAGE ${FORM_ROMANS[newTier - 1]}${newTier === th.forms.length ? ' MAX' : ''} EVOLUTION!`) : (th.growZh || `第 ${newTier} 阶段形态进化觉醒`);
    document.getElementById('evo-reveal-name').textContent = lang === 'en' ? newForm.nameEn : newForm.nameZh;
    document.getElementById('evo-reveal-gear').textContent = lang === 'en' ? newForm.gearEn : newForm.gearZh;
    document.getElementById('evo-reveal-old-img').src = oldForm.img;
    document.getElementById('evo-reveal-new-img').src = newForm.img;
    document.getElementById('close-evo-reveal-btn').textContent = lang === 'en' ? 'Continue' : '继续';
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
    : `已完成 ${lv.completedQuests} 个任务 · 等级由任务数量与品质决定`;
  const nextRoman = FORM_ROMANS[evo.tier];
  document.getElementById('evo-prog-label').textContent = evo.tier >= evo.maxTier
    ? (lang === 'en' ? 'Max Evolution Unlocked' : '已解锁终极形态')
    : (lang === 'en' ? `Stage ${evo.roman} ➔ ${nextRoman} (LV.${evo.nextLv})` : `形态 ${evo.roman} ➔ ${nextRoman} (LV.${evo.nextLv})`);
  document.getElementById('evo-prog-xp').textContent = evo.tier >= evo.maxTier ? `LV.${lv.level} (${lv.currentInLevel}/100 XP)` : `LV.${lv.level} / LV.${evo.nextLv}`;
  document.getElementById('evo-prog-bar').style.width = `${evo.pct}%`;

  const levels = getFormLevels();
  document.getElementById('evo-forms-grid').innerHTML = (th.forms || []).map((f, idx) => {
    const unlocked = evo.tier >= f.tier;
    const isEquipped = activeTier === f.tier;
    const roman = FORM_ROMANS[idx];
    return `
      <div class="rounded-2xl p-2 border-2 flex flex-col items-center text-center gap-1.5 ${isEquipped ? 'pop-card-gold' : 'surface-alt'}" style="border-color:${isEquipped ? 'var(--accent-gold)' : 'var(--border)'};">
        <span class="text-xs font-bold px-2 py-0.5 rounded-full ${unlocked ? 'bg-[#FFC800] text-[#3B2000]' : 'bg-black/20 text-muted'}">${f.tier === evo.maxTier ? '👑' : '⚡'} ${roman}</span>
        <div class="h-24 w-full flex items-end justify-center relative">
          <img src="${f.img}" alt="${unlocked ? f.nameEn : 'Locked'}" class="h-24 w-auto object-contain ${isEquipped ? 'float-bob' : ''}" style="${unlocked ? 'filter:drop-shadow(0 6px 8px rgba(0,0,0,0.4));' : 'filter:brightness(0) opacity(0.55) drop-shadow(0 0 8px rgba(255,200,0,0.45));'}">
        </div>
        <div class="text-xs font-bold leading-tight min-h-[28px] flex items-center">${unlocked ? (lang === 'en' ? f.nameEn : f.nameZh) : '???'}</div>
        <div class="text-xs font-bold text-muted leading-tight min-h-[22px]">${unlocked ? (lang === 'en' ? f.gearEn : f.gearZh) : `LV.${levels[idx]}`}</div>
        ${unlocked
          ? `<button type="button" data-select-evo="${f.tier}" ${isEquipped ? 'disabled' : ''} class="btn-3d ${isEquipped ? 'btn-white' : 'btn-blue'} w-full py-1 text-xs font-bold">${isEquipped ? 'ON' : (lang === 'en' ? 'USE' : '换上')}</button>`
          : `<div class="w-full py-1 text-xs font-bold text-muted opacity-70">🔒</div>`
        }
      </div>
    `;
  }).join('');

  const badges = state.profile.badges || [];
  document.getElementById('evo-badges-row').innerHTML = badges.length
    ? badges.map(b => `<span class="px-2 py-1 rounded-full text-xs font-bold surface-alt border">${badgeText(b)}</span>`).join('')
    : `<span class="text-xs font-bold text-muted">${lang === 'en' ? '🏆 Common +10 · Rare +25 · Epic +60 · Legendary +100 Mastery XP' : '🏆 补救 +10 · 日常 +25 · 史诗 +60 · 传说 +100 升级经验（100升1级）'}</span>`;

  const dlg = document.getElementById('evo-armory-dialog');
  if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
}

// Deadlines a parent can pick. Weekly ones close at 21:00 on their day; a new week starts on Monday 00:00, like the caps.
const DEADLINES = [
  ['none', '无截止', 'No deadline'], ['daily_2130', '每天 21:30（周末 22:30）', 'Daily 21:30 (Sat, Sun 22:30)'], ['weekdays_2130', '周一到周五 21:30', 'Mon–Fri 21:30'],
  ['weekly_mon', '周一 21:00', 'Mon 21:00'], ['weekly_tue', '周二 21:00', 'Tue 21:00'], ['weekly_wed', '周三 21:00', 'Wed 21:00'], ['weekly_thu', '周四 21:00', 'Thu 21:00'],
  ['weekly_fri', '周五 21:00', 'Fri 21:00'], ['weekly_sat', '周六 21:00', 'Sat 21:00'], ['weekly_sun', '周日 21:00', 'Sun 21:00']
];
const deadlineLabel = (dl) => (DEADLINES.find((d) => d[0] === dl) || DEADLINES[0])[activeLang() === 'en' ? 2 : 1];
// { end, opens }: after `end` the task cannot be claimed until `opens`. Claims sent before `end` stay valid however late a parent approves them.
function getDeadlineWindow(dl, now = new Date()) {
  const at = (days, h, m) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, h, m);
  const day = (now.getDay() + 6) % 7; // Monday = 0
  const week = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].indexOf(String(dl).replace('weekly_', ''));
  if (dl === 'daily_2130') return { end: at(0, day > 4 ? 22 : 21, 30), opens: at(1, 0, 0) };
  if (dl === 'weekdays_2130') return { end: at(Math.min(0, 4 - day), 21, 30), opens: at(day < 4 ? 1 : 7 - day, 0, 0) };
  if (week >= 0) return { end: at(week - day, 21, 0), opens: at(7 - day, 0, 0) };
  return null;
}
function isPastDeadline(q, now = new Date()) {
  const w = q && getDeadlineWindow(q.deadlineType, now);
  return Boolean(w && now >= w.end);
}
function getCountdownText(dl) {
  const en = activeLang() === 'en', now = new Date();
  const w = dl === 'weekly_reset' ? { end: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7 - ((now.getDay() + 6) % 7)) } : getDeadlineWindow(dl, now);
  if (!w) return T().noDl;
  if (now >= w.end) {
    const tomorrow = w.opens - now <= 86400000;
    return en ? `Closed · opens again ${tomorrow ? 'tomorrow' : 'on Monday'}` : `已截止 · ${tomorrow ? '明天' : '下周一'}再开放`;
  }
  const mins = Math.floor((w.end - now) / 60000), hrs = Math.floor(mins / 60), days = Math.floor(hrs / 24);
  if (en) return days > 0 ? `${days}d ${hrs % 24}h left` : `${hrs}h ${mins % 60}m left`;
  return days > 0 ? `剩 ${days} 天 ${hrs % 24} 小时` : `剩 ${hrs} 小时 ${mins % 60} 分`;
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
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleString(activeLang() === 'en' ? 'en-AU' : 'zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function formatTimeShort(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleTimeString(activeLang() === 'en' ? 'en-AU' : 'zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false });
}
function getSubHistoryTs(sub) {
  return (sub && (sub.approvedAt || sub.rejectedAt || sub.createdAt)) || '';
}
function getLocalDateKey(iso) {
  if (!iso) return 'unknown';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return 'unknown';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function formatDateGroupLabel(dateKey, lang) {
  if (!dateKey || dateKey === 'unknown') return lang === 'en' ? 'Earlier' : '更早';
  const now = new Date();
  const todayKey = getLocalDateKey(now.toISOString());
  const yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  const yestKey = getLocalDateKey(yest.toISOString());
  if (dateKey === todayKey) return lang === 'en' ? 'Today' : '今天';
  if (dateKey === yestKey) return lang === 'en' ? 'Yesterday' : '昨天';
  const parts = dateKey.split('-').map(Number);
  const d = new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  return d.toLocaleDateString(lang === 'en' ? 'en-AU' : 'zh-CN', { month: 'short', day: 'numeric', weekday: 'short' });
}
function computeApprovedHistorySummary(subs) {
  const now = new Date();
  const todayKey = getLocalDateKey(now.toISOString());
  const sevenDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6).getTime();
  let todayPts = 0, todayCount = 0, weekPts = 0, weekCount = 0, unclaimedCount = 0, totalCount = 0;
  (subs || []).forEach(s => {
    if (!s || (s.status !== 'claimed' && s.status !== 'approved_unclaimed')) return;
    const pts = Number(s.finalPoints ?? s.basePoints) || 0;
    const iso = getSubHistoryTs(s);
    const dk = getLocalDateKey(iso);
    const ts = new Date(iso || 0).getTime() || 0;
    totalCount++;
    if (s.status === 'approved_unclaimed') unclaimedCount++;
    if (dk === todayKey) { todayPts += pts; todayCount++; }
    if (ts >= sevenDaysAgo) { weekPts += pts; weekCount++; }
  });
  return { todayPts, todayCount, weekPts, weekCount, unclaimedCount, totalCount };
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
  lastRenderedDay = new Date().toDateString();
  syncDerivedProgress();
  applyTheme(state.profile.activeTheme);
  const t = T();
  const lang = activeLang();
  const activeThemeObj = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  const pendingCount = state.submissions.filter(s => s.status === 'pending').length + state.redemptions.filter(r => r.status === 'pending_approval' || r.status === 'pending_fulfill').length;
  const unclaimed = state.submissions.filter(s => s.status === 'approved_unclaimed');
  const isParent = state.mode === 'parent';
  const curTabKey = `${state.mode}:${isParent ? state.parentTab : state.childTab}:${state.shopSubTab || ''}`;
  const sameView = (window.__lastRenderTabKey === curTabKey);
  window.__lastRenderTabKey = curTabKey;
  const prevScrollY = sameView ? (window.scrollY || document.documentElement.scrollTop || 0) : 0;

  // Sidebar Icon Rail & Mobile Header
  const sbIcon = document.getElementById('sidebar-theme-icon');
  if (sbIcon) {
    sbIcon.innerHTML = `<img src="./c-coin.svg" alt="Caasi" class="w-8 h-8">`;
    sbIcon.title = `Caasi · ${activeThemeObj.name}`;
  }
  const sbName = document.getElementById('sidebar-theme-name');
  if (sbName) sbName.textContent = activeThemeObj.name;
  document.getElementById('mobile-theme-icon').textContent = activeThemeObj.emoji;
  document.getElementById('mobile-theme-name').textContent = activeThemeObj.name;
  const sbSoundIcon = document.getElementById('sidebar-sound-icon');
  if (sbSoundIcon) sbSoundIcon.innerHTML = `<i data-lucide="${AudioEngine.muted ? 'volume-x' : 'volume-2'}" class="w-4 h-4"></i>`;
  const sbSoundText = document.getElementById('sidebar-sound-text');
  if (sbSoundText) sbSoundText.textContent = AudioEngine.muted ? t.sfxOff : t.sfxOn;
  const sbLangText = document.getElementById('sidebar-lang-text');
  if (sbLangText) sbLangText.textContent = lang === 'en' ? '中' : 'EN';
  document.getElementById('mobile-lang-btn').textContent = t.langToggle;

  document.getElementById('child-hud').classList.toggle('hidden', isParent);
  document.getElementById('mobile-mode-tag').textContent = isParent ? t.parentTag : t.kidTag;
  document.getElementById('mobile-mode-btn-text').textContent = isParent ? t.kidTag : t.parentTag;
  const sbModeBtn = document.getElementById('sidebar-mode-btn');
  if (sbModeBtn) {
    sbModeBtn.title = isParent ? t.backToKidBtn : t.openParentBtn;
    sbModeBtn.setAttribute('aria-label', sbModeBtn.title);
    sbModeBtn.className = `btn-3d ${isParent ? 'btn-blue' : 'btn-purple'} w-12 h-12 flex items-center justify-center relative`;
    sbModeBtn.innerHTML = `<i data-lucide="${isParent ? 'gamepad-2' : 'shield-check'}" class="w-5 h-5"></i><span id="sidebar-pending-dot" class="${pendingCount > 0 && !isParent ? '' : 'hidden '}absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#FF4B4B] text-white text-xs font-bold flex items-center justify-center border-2 border-white">${pendingCount}</span>`;
  }
  const syncPill = document.getElementById('sync-status-pill');
  if (syncPill) {
    syncPill.innerHTML = `<i data-lucide="${getCloudEndpoint() ? 'cloud' : 'hard-drive'}" class="w-4 h-4"></i>`;
    syncPill.title = getCloudEndpoint() ? t.syncCloud : t.syncLocal;
  }

  const mobDot = document.getElementById('mobile-pending-dot');
  mobDot.classList.toggle('hidden', !(pendingCount > 0 && !isParent));
  mobDot.textContent = pendingCount;

  if (!isParent) {
    const lv = getLevelInfo(state.profile.totalXP);
    document.getElementById('hud-level').textContent = lv.level;
    const evoPill = document.getElementById('hud-evo-pill');
    if (evoPill) {
      const evo = getEvolutionInfo(lv.level);
      evoPill.textContent = evo.roman;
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
      return `<button type="button" data-equip-theme="${tid}" class="btn-3d shrink-0 px-2.5 py-1 text-xs font-bold flex items-center gap-1 ${isActive ? 'btn-gold' : 'btn-white'}"><span>${th.emoji}</span><span>${lang === 'en' ? th.shortEn : th.shortZh}</span></button>`;
    }).join('') + `<button type="button" data-goto-theme-shop="1" class="btn-3d btn-white shrink-0 px-2.5 py-1 text-xs font-bold text-muted">${t.moreThemes}</button>`;

    /* kept inline */
    document.getElementById('weekly-countdown').textContent = `${lang === 'en' ? 'Resets Mon · ' : '周一 0 点重置 · '}${getCountdownText('weekly_reset')}`;
    document.getElementById('weekly-pts-label').textContent = `${state.profile.weeklyPoints.toLocaleString()} / 2,400`;
    document.getElementById('weekly-bar').style.width = `${Math.min(100, (state.profile.weeklyPoints / 2400) * 100)}%`;
    document.getElementById('silver-chest-label').textContent = '🥈 1,500';
    document.getElementById('gold-chest-label').textContent = '👑 2,400';

    const sBtn = document.getElementById('silver-chest-btn'), sStat = document.getElementById('silver-chest-status');
    if (state.profile.silverClaimed) { sBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5 opacity-55'; sStat.textContent = '✓'; sBtn.disabled = true; }
    else if (state.profile.weeklyPoints >= 1500) { sBtn.className = 'btn-3d btn-blue loot-pulse flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5'; sStat.textContent = '+100!'; sBtn.disabled = false; }
    else { sBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5'; sStat.textContent = '🔒'; sBtn.disabled = true; }

    const gBtn = document.getElementById('gold-chest-btn'), gStat = document.getElementById('gold-chest-status');
    if (state.profile.goldClaimed) { gBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5 opacity-55'; gStat.textContent = '✓'; gBtn.disabled = true; }
    else if (state.profile.weeklyPoints >= 2400) { gBtn.className = 'btn-3d btn-gold loot-pulse flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5'; gStat.textContent = '+200!'; gBtn.disabled = false; }
    else { gBtn.className = 'btn-3d btn-white flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5'; gStat.textContent = '🔒'; gBtn.disabled = true; }

    const lootBanner = document.getElementById('loot-banner');
    const gift = getPendingGift()?.gift;
    const hasGift = Boolean(gift);
    lootBanner.classList.toggle('hidden', unclaimed.length === 0 && !hasGift);
    document.getElementById('loot-banner-title').textContent = hasGift ? (lang === 'en' ? gift.bannerEn : gift.bannerZh) : t.lootBannerTitle(unclaimed.length);
    document.getElementById('loot-banner-sub').textContent = hasGift ? (lang === 'en' ? gift.teaserEn : gift.teaserZh) : t.lootBannerSub;
    document.getElementById('loot-banner-cta').textContent = t.lootBannerCta;
    const chestReady = hasGift || unclaimed.length > 0 || (!state.profile.silverClaimed && state.profile.weeklyPoints >= 1500) || (!state.profile.goldClaimed && state.profile.weeklyPoints >= 2400);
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
    { id: 'quests', label: lang === 'en' ? 'Quests' : '任务', emoji: '📋', icon: 'clipboard-list' },
    { id: 'review', label: lang === 'en' ? 'Check-in' : '打卡', emoji: '✅', icon: 'check-circle-2' },
    { id: 'themes', label: lang === 'en' ? 'Themes' : '皮肤', emoji: '🎨', icon: 'palette' },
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
    <button type="button" data-nav-tab="${tab.id}" title="${tab.label}" aria-label="${tab.label}" class="btn-3d w-12 h-12 flex items-center justify-center relative ${tab.id === currentTab ? (isParent ? 'btn-purple' : 'btn-blue') : 'btn-white'}">
      ${tab.emoji ? `<span class="text-xl leading-none">${tab.emoji}</span>` : `<i data-lucide="${tab.icon}" class="w-5 h-5"></i>`}
      ${tab.badge ? `<span class="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-[#FF4B4B] text-white text-xs font-bold flex items-center justify-center border-2 border-white">${tab.badge}</span>` : ''}
    </button>
  `).join('');

  const mobNav = document.getElementById('mobile-nav-items');
  mobNav.className = 'max-w-lg mx-auto grid gap-1 grid-cols-5';
  mobNav.innerHTML = activeTabs.map(tab => {
    const active = tab.id === currentTab;
    return `
      <button type="button" data-nav-tab="${tab.id}" title="${tab.label}" aria-label="${tab.label}" class="relative py-2 rounded-2xl flex flex-col items-center justify-center gap-1 font-bold transition-transform active:scale-95 ${active ? '' : 'opacity-60'}" style="${active ? `color:${isParent ? 'var(--accent-purple)' : 'var(--accent-2)'}` : 'color:var(--ink-muted)'}">
        ${tab.emoji ? `<span class="text-2xl leading-none ${active ? 'scale-110' : ''} transition-transform">${tab.emoji}</span>` : `<i data-lucide="${tab.icon}" class="w-5 h-5"></i>`}
        <span class="text-xs leading-tight truncate max-w-full">${tab.label}</span>
        ${active ? `<span class="w-5 h-1 rounded-full" style="background:${isParent ? 'var(--accent-purple)' : 'var(--accent-2)'};"></span>` : ''}
        ${tab.badge ? `<span class="absolute top-0.5 right-2 min-w-4 h-4 px-1 rounded-full bg-[#FF4B4B] text-white text-xs font-bold flex items-center justify-center">${tab.badge}</span>` : ''}
      </button>
    `;
  }).join('');

  renderMainView();
  if (window.lucide) lucide.createIcons();
  if (sameView && prevScrollY > 0) {
    window.scrollTo(0, prevScrollY);
    requestAnimationFrame(() => window.scrollTo(0, prevScrollY));
  }
}

function renderChildUnboundNotice() {
  ensureMultiKidState();
  if (state.kids.length <= 1 || getBoundKidIdForDevice()) return '';
  const lang = activeLang();
  const devId = getCaasiDeviceId();
  return `
    <div class="pop-card p-4 mb-4 border-2 border-[#FF9600]/40 bg-[#FF9600]/10 text-center space-y-1.5">
      <div class="text-sm font-bold">📱 ${lang === 'en' ? 'Device not assigned yet' : '这台设备还未绑定到具体孩子'}</div>
      <div class="text-xs text-muted font-bold">${lang === 'en' ? 'Ask your parent to assign' : '请家长在「家长端 → 设置」中将'} <span class="px-2 py-0.5 rounded-lg bg-[var(--surface)] border font-bold">${getCaasiDeviceLabel()} (${devId})</span> ${lang === 'en' ? 'to your profile.' : '绑定到对应孩子。'}</div>
    </div>
  `;
}

function renderChildTodayReview(container) {
  const lang = activeLang();
  const sel = window.__todayReviewSelected || (window.__todayReviewSelected = new Set());
  const todayStr = new Date().toDateString();
  const dailyTasks = (state.tasks || []).filter(q => {
    if (!q || !q.enabled) return false;
    const cap = typeof getTaskCap === 'function' ? getTaskCap(q) : { period: 'none', max: 0 };
    return cap.period === 'day' || cap.period === 'none';
  });

  const rowsHtml = dailyTasks.map(q => {
    const cap = typeof getTaskCap === 'function' ? getTaskCap(q) : { period: 'none', max: 0 };
    const usage = typeof getTaskClaimUsage === 'function' ? getTaskClaimUsage(q.id) : { used: 0, reached: false };
    const pendingToday = (state.submissions || []).filter(s => s.taskId === q.id && s.status === 'pending' && new Date(s.createdAt).toDateString() === todayStr).length;
    const isLate = isPastDeadline(q);
    const locked = isLate || (cap.period === 'day' && usage.reached);
    if (locked && sel.has(q.id)) sel.delete(q.id);
    const checked = !locked && sel.has(q.id);
    return `
      <button type="button" ${locked ? 'disabled' : `data-review-toggle="${q.id}"`} class="w-full text-left p-3 rounded-2xl border-2 flex items-center justify-between gap-3 transition-all ${locked ? 'opacity-55 cursor-not-allowed surface-alt' : (checked ? 'border-[#1CB0F6] bg-[#1CB0F6]/10' : 'surface-alt border-[var(--border)]')}">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <span class="w-6 h-6 rounded-lg border-2 flex items-center justify-center text-xs font-bold shrink-0 ${locked ? 'border-[var(--border)] text-muted' : (checked ? 'bg-[#1CB0F6] border-[#1CB0F6] text-white' : 'border-[var(--border)] bg-[var(--surface)]')}">${locked ? (isLate && !usage.reached ? '' : '✓') : (checked ? '✓' : '')}</span>
          <span class="text-xl shrink-0">${q.icon || '⭐'}</span>
          <div class="min-w-0 flex-1">
            <div class="text-sm font-bold truncate">${taskTitle(q)}</div>
            <div class="text-xs font-bold text-muted flex items-center gap-2">
              <span>${getLiveTaskPoints(q)} ${cCoinImg('w-3.5 h-3.5')}${getRepeatInfo(q).mult < 1 ? ` 🔁 ${Math.round(getRepeatInfo(q).mult * 100)}%` : ''}</span>
              ${pendingToday > 0 ? `<span class="text-[#FF9600]">⏳ ${lang === 'en' ? `${pendingToday} pending` : `待审批 ×${pendingToday}`}</span>` : ''}
            </div>
          </div>
        </div>
        ${locked ? `<span class="px-2 py-0.5 rounded-lg text-xs font-bold bg-[var(--surface)] border text-muted shrink-0">${pendingToday > 0 ? (lang === 'en' ? 'Pending' : '待审批') : isLate && !usage.reached ? (lang === 'en' ? 'Closed' : '已截止') : (lang === 'en' ? 'Done' : '今日已达上限')}</span>` : ''}
      </button>
    `;
  }).join('');

  const selectedTasks = dailyTasks.filter(q => sel.has(q.id));
  const totalPts = selectedTasks.reduce((sum, q) => sum + (Number(getLiveTaskPoints(q)) || 0), 0);

  container.innerHTML = `
    ${renderChildUnboundNotice()}
    <div class="pop-card p-4 sm:p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-lg font-bold flex items-center gap-2">📝 ${lang === 'en' ? "Today's Review" : '今日回顾'}</h2>
          <p class="text-xs font-bold text-muted mt-0.5">${lang === 'en' ? 'Pick all daily quests you finished today and send together.' : '勾选今天完成的日常任务，一起发给家长审批'}</p>
        </div>
        <div class="flex items-center gap-1.5">
          <button type="button" data-review-select-all class="btn-3d btn-white px-2.5 py-1.5 text-xs font-bold">${lang === 'en' ? 'All' : '全选'}</button>
          <button type="button" data-review-clear class="btn-3d btn-white px-2.5 py-1.5 text-xs font-bold">${lang === 'en' ? 'Clear' : '清空'}</button>
        </div>
      </div>
      <div class="space-y-2">
        ${dailyTasks.length ? rowsHtml : `<div class="text-center py-8 text-xs font-bold text-muted">${lang === 'en' ? 'No daily quests yet' : '暂无日常任务'}</div>`}
      </div>
      <div class="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-3">
        <div class="text-xs font-bold text-muted">
          ${lang === 'en' ? `${selectedTasks.length} selected · +${totalPts}` : `已选 ${selectedTasks.length} 项 · +${totalPts}`} ${cCoinImg('w-3.5 h-3.5')}
        </div>
        <button type="button" data-submit-today-review ${selectedTasks.length === 0 ? 'disabled' : ''} class="btn-3d btn-blue px-4 py-2.5 text-xs font-bold ${selectedTasks.length === 0 ? 'opacity-45 cursor-not-allowed' : ''}">
          ${lang === 'en' ? `Send to Parent (${selectedTasks.length})` : `发送给家长 (${selectedTasks.length})`}
        </button>
      </div>
    </div>
  `;
}

function renderMainView() {
  loadActiveKidIntoState();
  const container = document.getElementById('view-container');
  if (state.mode === 'child') {
    if (state.childTab === 'quests') renderChildQuests(container);
    else if (state.childTab === 'review') renderChildTodayReview(container);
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
  if (q.zone === '') return false; // belongs to no zone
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
  const starLabel = starF === 'all' ? '⭐' : '★'.repeat(Number(starF));
  const domObj = QUEST_DOMAINS.find(d => d.id === domF);
  const domLabel = domF === 'all' ? '🏷️' : domObj.icon;
  const zoneObj = QUEST_ZONES.find(z => z.id === zoneF);
  const zoneLabel = zoneF === 'all' ? '📍' : zoneObj.icon;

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
        ${opts.map(o => `<button type="button" data-star-filter="${o.val}" class="btn-3d px-2.5 py-1.5 text-xs font-bold ${String(starF) === o.val ? 'btn-gold' : 'btn-white'}">${o.text} <span class="opacity-70">(${o.cnt})</span></button>`).join('')}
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
        ${opts.map(o => `<button type="button" data-domain-filter="${o.val}" class="btn-3d px-2.5 py-1.5 text-xs font-bold ${domF === o.val ? 'btn-blue' : 'btn-white'}">${o.text} <span class="opacity-70">(${o.cnt})</span></button>`).join('')}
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
        ${opts.map(o => `<button type="button" data-zone-filter="${o.val}" class="btn-3d px-2.5 py-1.5 text-xs font-bold ${zoneF === o.val ? 'btn-green' : 'btn-white'}">${o.text} <span class="opacity-70">(${o.cnt})</span></button>`).join('')}
      </div>`;
  }

  const pendingMap = {}; state.submissions.filter(s => s.status === 'pending').forEach(s => { pendingMap[s.taskId] = true; });

  container.innerHTML = `
    <!-- Excel-Style 3-Attribute Filter Header Bar (Stars × Type × Zone) -->
    <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
      <div class="flex flex-wrap items-center gap-1.5">
        <button type="button" data-toggle-filter-menu="stars" class="btn-3d px-2.5 h-9 text-xs font-bold flex items-center gap-1 whitespace-nowrap ${starF !== 'all' || openMenu === 'stars' ? 'btn-blue' : 'btn-white'}">${starLabel} <span class="text-xs">${openMenu === 'stars' ? '▴' : '▾'}</span></button>
        <button type="button" data-toggle-filter-menu="domain" class="btn-3d px-2.5 h-9 text-xs font-bold flex items-center gap-1 whitespace-nowrap ${domF !== 'all' || openMenu === 'domain' ? 'btn-blue' : 'btn-white'}">${domLabel} <span class="text-xs">${openMenu === 'domain' ? '▴' : '▾'}</span></button>
        <button type="button" data-toggle-filter-menu="zone" class="btn-3d px-2.5 h-9 text-xs font-bold flex items-center gap-1 whitespace-nowrap ${zoneF !== 'all' || openMenu === 'zone' ? 'btn-blue' : 'btn-white'}">${zoneLabel} <span class="text-xs">${openMenu === 'zone' ? '▴' : '▾'}</span></button>
        ${hasActiveFilter ? `<button type="button" data-reset-all-filters="1" class="btn-3d btn-white px-2.5 h-9 text-xs font-bold text-[#FF4B4B]">✕ ${lang === 'en' ? 'Reset' : '重置'}</button>` : ''}
      </div>
      <button id="child-open-adhoc-btn" type="button" title="${lang === 'en' ? 'Extra Quest' : '临时加餐'}" aria-label="Extra Quest" class="btn-3d btn-purple px-3.5 h-9 text-sm font-bold flex items-center gap-1 whitespace-nowrap">⚡+</button>
    </div>
    ${dropdownHtml}

    <!-- Quest Cards with 3-Attribute Badges (Stars · Type · Zone) -->
    ${filtered.length === 0 ? `
      <div class="pop-card p-6 text-center">
        <div class="text-3xl mb-2">🔍</div>
        <p class="font-bold text-sm mb-2">${lang === 'en' ? 'No quests match these filters' : '当前筛选条件下没有任务'}</p>
        <button type="button" data-reset-all-filters="1" class="btn-3d btn-blue px-4 py-2 text-xs font-bold">${lang === 'en' ? 'Show All Quests' : '显示全部任务'}</button>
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
          const isDoneWk = (state.profile.weeklyClaimedIds || []).includes(q.id);
          const canTap = !isDoneWk && !isPending;
          const isLate = canTap && isPastDeadline(q); // a tap says when it opens again
          return `
            <div ${canTap ? `data-open-submit="${q.id}" role="button" tabindex="0"` : ''} class="finch-row px-3.5 py-3 flex items-center justify-between gap-3 relative overflow-hidden ${canTap ? 'cursor-pointer active:scale-[0.99] transition-transform' : 'opacity-75'}${isLate ? ' opacity-60' : ''}">
              <span aria-hidden="true" class="absolute left-0 top-0 bottom-0 w-1.5" style="background:${dMeta.color};"></span>
              <div class="flex items-center gap-3 min-w-0 pl-1">
                <div class="w-12 h-12 rounded-2xl surface-alt border flex items-center justify-center text-2xl shrink-0">${q.icon || '⭐'}</div>
                <div class="min-w-0">
                  <h3 class="text-sm sm:text-base font-bold leading-snug truncate">${taskTitle(q)}</h3>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="text-xs font-bold tabular-nums inline-flex items-center gap-1" style="color:var(--accent-gold-dark);">${cCoinImg('w-4 h-4')} +${getLiveTaskPoints(q)}</span>
                    ${getRepeatInfo(q).mult < 1 ? `<span class="caasi-repeat-pill whitespace-nowrap text-xs font-bold text-muted" title="${getRepeatNote(q)}">🔁 ${Math.round(getRepeatInfo(q).mult * 100)}%</span>` : ''}
                    <span class="text-xs font-bold tracking-tight opacity-80">${'★'.repeat(stars)}</span>
                    ${q.photoPolicy === 'required' ? `<span class="text-xs" title="Photo required">📸</span>` : ''}
                    ${isLate ? `<span class="text-xs font-bold text-muted whitespace-nowrap">⏰ ${lang === 'en' ? 'Closed' : '已截止'}</span>` : getDeadlineWindow(q.deadlineType) ? `<span class="text-xs opacity-75" title="${getCountdownText(q.deadlineType)}">⏰</span>` : ''}
                  </div>
                </div>
              </div>
              ${isDoneWk
                ? `<div class="finch-check-btn surface-alt border shrink-0 text-muted" title="Done">✓</div>`
                : (isPending
                  ? `<div class="finch-check-btn surface-alt border shrink-0 text-muted" title="Pending">⏳</div>`
                  : `<button type="button" data-open-submit="${q.id}" aria-label="Open Quest" class="btn-3d finch-check-btn shrink-0 ${isLate ? 'btn-white' : 'btn-green'}">${isLate ? '🔒' : '✓'}</button>`)
              }
            </div>
          `;
        }).join('')}
      </div>
    `}
  `;
}

const DIRECT_ST_CATALOG = [
  { id: 'ST_15M', mins: 15, cost: 150, emoji: '⏱️', labelEn: '15 min', labelZh: '15 分钟', rewardEn: '15 min ST', rewardZh: '15 分钟屏幕时间', bg: 'from-[#E0F7FF] to-[#BAE6FD]', border: '#38BDF8' },
  { id: 'ST_1H', mins: 60, cost: 400, emoji: '🎮', labelEn: '1 Hour', labelZh: '1 小时', rewardEn: '1 Hour ST', rewardZh: '1 小时屏幕时间', bg: 'from-[#DBEAFE] to-[#93C5FD]', border: '#2563EB' },
  { id: 'ST_DAY', mins: 1440, cost: 2500, emoji: '👑', labelEn: 'All Day', labelZh: '整日', rewardEn: 'All Day ST', rewardZh: '整日屏幕时间', bg: 'from-[#FEF9C3] to-[#FDE047]', border: '#EAB308' }
];
const DIRECT_PM_PRESETS = [1, 2, 5, 10]; // 100 C Coins = $1 AUD (strict fixed tiers only)

function renderChildShop(container) {
  const lang = activeLang(), pts = Number(state.profile.currentPoints) || 0;
  const themeList = Object.values(THEMES);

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
              <h4 class="font-bold text-xs sm:text-sm leading-tight truncate w-full">${th.name}</h4>
              ${th.gift && !owned
                ? `<button type="button" data-open-gift="${th.id}" class="btn-3d btn-gold w-full py-2 font-bold text-xs">🎁 ${lang === 'en' ? 'OPEN GIFT' : '打开礼物'}</button>`
                : owned
                ? `<button type="button" data-equip-theme="${th.id}" ${equipped ? 'disabled' : ''} class="btn-3d ${equipped ? 'btn-white' : 'btn-blue'} w-full py-2 font-bold text-xs">${equipped ? 'ON' : (lang === 'en' ? '▶ USE' : '▶ 换上')}</button>`
                : `<button type="button" data-buy-theme="${th.id}" ${canBuy ? '' : 'disabled'} class="btn-3d ${canBuy ? 'btn-gold' : 'btn-white'} w-full py-2 font-bold text-xs">${cCoinImg('w-3.5 h-3.5')} ${th.cost}</button>`
              }
            </div>
          `;
        }).join('')}
      </div>
    `;
    return;
  }

  const pendingReqs = (state.redemptions || []).filter(r => r.status === 'pending_approval' || r.status === 'pending_fulfill');

  container.innerHTML = `
    <div class="space-y-3.5">
      <!-- 1. Screen Time (Strict iPad 3 Options: 15m=150, 1h=400, All Day=2500) -->
      <div class="pop-card p-4">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-base font-bold">🎮 ${lang === 'en' ? 'Screen Time' : '屏幕时间'}</h3>
          <span class="text-xs font-bold inline-flex items-center gap-1" style="color:var(--accent-gold-dark);">${cCoinImg('w-4 h-4')} ${pts.toLocaleString()}</span>
        </div>
        <div class="grid grid-cols-3 gap-2.5">
          ${DIRECT_ST_CATALOG.map(item => {
            const canBuy = pts >= item.cost;
            return `
              <button type="button" data-direct-st="${item.id}" ${canBuy ? '' : 'disabled'} class="btn-3d ${canBuy ? 'btn-white' : 'btn-white opacity-45'} p-3 flex flex-col items-center justify-between gap-2 text-center">
                <div class="w-12 h-12 rounded-2xl bg-gradient-to-b ${item.bg} border-2 flex items-center justify-center text-2xl" style="border-color:${item.border};">${item.emoji}</div>
                <span class="text-sm font-bold leading-tight">${lang === 'en' ? item.labelEn : item.labelZh}</span>
                <span class="px-2.5 py-1 rounded-full text-xs font-bold tabular-nums inline-flex items-center gap-1 ${canBuy ? 'bg-[#FFC800] text-[#3B2000]' : 'surface-alt text-muted'}">${cCoinImg('w-3.5 h-3.5')} ${item.cost.toLocaleString()}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 2. Pocket Money (Strict $1 / $2 / $5 / $10 only, 100 C Coins = $1 AUD) -->
      <div class="pop-card p-4">
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-base font-bold">💵 ${lang === 'en' ? 'Pocket Money' : '零花钱'}</h3>
          <span class="text-xs font-bold text-muted inline-flex items-center gap-1">100 ${cCoinImg('w-3.5 h-3.5')} = $1</span>
        </div>
        <div class="grid grid-cols-4 gap-2">
          ${DIRECT_PM_PRESETS.map(aud => {
            const cost = aud * 100;
            const canBuy = pts >= cost;
            return `
              <button type="button" data-direct-pm="${aud}" ${canBuy ? '' : 'disabled'} class="btn-3d ${canBuy ? 'btn-green' : 'btn-white opacity-45'} py-3 px-1 flex flex-col items-center gap-1 font-bold">
                <span class="text-lg leading-none">$${aud}</span>
                <span class="text-xs opacity-90 inline-flex items-center gap-0.5">${cCoinImg('w-3 h-3')} ${cost}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 3. Pending Requests (Can be Cancelled / 收回 for instant refund before parent approves!) -->
      ${pendingReqs.length ? `
        <div class="pop-card-gold p-4">
          <h4 class="text-sm font-bold mb-2.5">⏳ ${lang === 'en' ? 'Waiting for Mum & Dad' : '等待爸妈批准'} (${pendingReqs.length})</h4>
          <div class="space-y-2">
            ${pendingReqs.map(r => `
              <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl surface-alt border">
                <div class="min-w-0">
                  <div class="font-bold text-sm truncate">${r.type === 'ST' ? '🎮' : '💵'} ${r.rewardAmount}</div>
                  <div class="text-xs font-bold text-muted inline-flex items-center gap-1">-${cCoinImg('w-3 h-3')} ${(r.pointsSpent || 0).toLocaleString()} · ${formatTime(r.createdAt)}</div>
                </div>
                <button type="button" data-cancel-request="${r.id}" class="btn-3d btn-white px-3 py-1.5 text-xs font-bold text-[#FF4B4B] shrink-0">${lang === 'en' ? '↩ Cancel' : '↩ 收回'}</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderChildHistory(container) {
  const t = T(), lang = activeLang();
  const subTab = window.__childHistoryTab || 'tasks';
  const filterMode = window.__childHistoryFilter || 'approved';
  const limit = window.__childHistoryLimit || 30;

  const allSubs = Array.isArray(state.submissions) ? state.submissions : [];
  const summary = computeApprovedHistorySummary(allSubs);
  const filteredSubs = allSubs
    .filter(s => {
      if (!s) return false;
      if (filterMode === 'approved') return s.status === 'claimed' || s.status === 'approved_unclaimed';
      return true;
    })
    .slice()
    .sort((a, b) => new Date(getSubHistoryTs(b) || 0).getTime() - new Date(getSubHistoryTs(a) || 0).getTime());

  const visibleSubs = filteredSubs.slice(0, limit);
  const grouped = [];
  const groupMap = new Map();
  visibleSubs.forEach(s => {
    const dk = getLocalDateKey(getSubHistoryTs(s));
    let g = groupMap.get(dk);
    if (!g) { g = { dateKey: dk, items: [], approvedPts: 0 }; groupMap.set(dk, g); grouped.push(g); }
    g.items.push(s);
    if (s.status === 'claimed' || s.status === 'approved_unclaimed') {
      g.approvedPts += (Number(s.finalPoints ?? s.basePoints) || 0);
    }
  });

  function renderSubStatusPill(s) {
    if (s.status === 'claimed') {
      return `<span class="px-2 py-0.5 rounded-full text-xs font-bold surface-alt border" style="color:var(--accent-3);">${lang === 'en' ? 'Claimed' : '已入账'}</span>`;
    }
    if (s.status === 'approved_unclaimed') {
      return `<span class="px-2 py-0.5 rounded-full text-xs font-bold bg-[#FFC800] text-[#3B2000]">🎁 ${lang === 'en' ? 'Unclaimed' : '待领宝箱'}</span>`;
    }
    if (s.status === 'pending') {
      return `<span class="px-2 py-0.5 rounded-full text-xs font-bold surface-alt border text-muted">⏳ ${lang === 'en' ? 'Pending' : '待审批'}</span>`;
    }
    return `<span class="px-2 py-0.5 rounded-full text-xs font-bold surface-alt border" style="color:var(--accent-1);">✕ ${lang === 'en' ? 'Returned' : '已退回'}</span>`;
  }

  container.innerHTML = `
    <div class="space-y-4">
      <div class="pop-card p-3 flex items-center justify-between gap-2">
        <div class="grid grid-cols-2 gap-1.5 flex-1">
          <button type="button" data-child-history-tab="tasks" class="btn-3d py-2 text-xs font-bold ${subTab === 'tasks' ? 'btn-blue' : 'btn-white'}">✅ ${lang === 'en' ? 'Approved Tasks' : '审批记录'} (${summary.totalCount})</button>
          <button type="button" data-child-history-tab="ledger" class="btn-3d py-2 text-xs font-bold ${subTab === 'ledger' ? 'btn-blue' : 'btn-white'}">🪙 ${lang === 'en' ? 'Coin Ledger' : '积分账本'}</button>
        </div>
      </div>

      ${subTab === 'tasks' ? `
        <div class="pop-card p-4 space-y-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-bold">${lang === 'en' ? 'Approved Task Log' : '已通过任务记录'}</h3>
              <p class="text-xs font-bold text-muted">${lang === 'en' ? 'Matches Mum & Dad\'s Approval History for easy checking' : '与爸妈端审批记录同步，方便随时核对'}</p>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-child-history-filter="approved" class="btn-3d px-2.5 py-1 text-xs font-bold ${filterMode === 'approved' ? 'btn-green' : 'btn-white'}">${lang === 'en' ? 'Approved' : '已通过'}</button>
              <button type="button" data-child-history-filter="all" class="btn-3d px-2.5 py-1 text-xs font-bold ${filterMode === 'all' ? 'btn-blue' : 'btn-white'}">${lang === 'en' ? 'All' : '全部'}</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <div class="p-2.5 rounded-2xl surface-alt border">
              <div class="text-xs font-bold text-muted">${lang === 'en' ? 'Today Approved' : '今日通过'}</div>
              <div class="text-base font-bold tabular-nums mt-0.5" style="color:var(--accent-3);">+${summary.todayPts.toLocaleString()} <span class="text-xs text-muted font-bold">(${summary.todayCount})</span></div>
            </div>
            <div class="p-2.5 rounded-2xl surface-alt border">
              <div class="text-xs font-bold text-muted">${lang === 'en' ? 'Last 7 Days' : '近 7 天通过'}</div>
              <div class="text-base font-bold tabular-nums mt-0.5" style="color:var(--accent-gold-dark);">+${summary.weekPts.toLocaleString()} <span class="text-xs text-muted font-bold">(${summary.weekCount})</span></div>
            </div>
            ${summary.unclaimedCount > 0 ? `
              <button type="button" data-child-open-unclaimed class="col-span-2 sm:col-span-1 p-2.5 rounded-2xl pop-card-gold border text-left">
                <div class="text-xs font-bold" style="color:var(--accent-gold-dark);">🎁 ${lang === 'en' ? 'Ready to Claim' : '有待领宝箱'}</div>
                <div class="text-sm font-bold mt-0.5">${summary.unclaimedCount} ${lang === 'en' ? 'Tap to open →' : '项 · 点此领取 →'}</div>
              </button>
            ` : `
              <div class="col-span-2 sm:col-span-1 p-2.5 rounded-2xl surface-alt border">
                <div class="text-xs font-bold text-muted">${lang === 'en' ? 'Total Approved' : '累计通过'}</div>
                <div class="text-base font-bold tabular-nums mt-0.5">${summary.totalCount} ${lang === 'en' ? 'tasks' : '项'}</div>
              </div>
            `}
          </div>

          ${grouped.length === 0 ? `
            <div class="text-center py-8 surface-alt rounded-2xl border-2 border-dashed">
              <div class="text-2xl mb-1">📋</div>
              <p class="text-xs font-bold text-muted">${lang === 'en' ? 'No approved tasks yet' : '暂无已通过的任务记录'}</p>
            </div>
          ` : `
            <div class="space-y-3.5">
              ${grouped.map(g => `
                <div class="space-y-2">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-xs font-bold text-muted">${formatDateGroupLabel(g.dateKey, lang)}</span>
                    ${g.approvedPts > 0 ? `<span class="text-xs font-bold tabular-nums" style="color:var(--accent-gold-dark);">+${g.approvedPts.toLocaleString()} ${t.ptsUnit}</span>` : ''}
                  </div>
                  <div class="space-y-2">
                    ${g.items.map(s => {
                      const pts = Number(s.finalPoints ?? s.basePoints) || 0;
                      const adj = Number(s.parentAdjustment) || 0;
                      const isRejected = s.status === 'rejected';
                      const isPending = s.status === 'pending';
                      return `
                        <div class="p-3 rounded-2xl surface-alt border flex items-start justify-between gap-3 ${isRejected ? 'opacity-65' : ''}">
                          <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-1.5">
                              <p class="font-bold text-sm leading-snug">${s.taskTitle}</p>
                              ${renderSubStatusPill(s)}
                            </div>
                            ${(s.checkedSubItems && s.checkedSubItems.length) ? `<div class="flex flex-wrap gap-1 mt-1">${s.checkedSubItems.map(z => `<span class="px-1.5 py-0.5 rounded-md surface-alt border text-xs font-bold text-muted">${z}</span>`).join('')}</div>` : ''}
                            ${s.parentNote ? `<p class="text-xs font-bold text-muted mt-1">💬 ${s.parentNote}</p>` : ''}
                            <p class="text-xs font-bold text-muted opacity-75 mt-1 tabular-nums">${formatTimeShort(getSubHistoryTs(s))}${adj !== 0 ? ` · ${adj > 0 ? '+' : ''}${adj} ${lang === 'en' ? 'bonus' : '调分'}` : ''}</p>
                          </div>
                          <span class="font-bold text-base shrink-0 tabular-nums" style="color:${isRejected ? 'var(--accent-1)' : (isPending ? 'var(--ink-muted)' : 'var(--accent-3)')};">${isRejected ? '0' : `+${pts}`}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
            ${filteredSubs.length > limit ? `
              <button type="button" data-child-history-more class="btn-3d btn-white w-full py-2 text-xs font-bold">${lang === 'en' ? `Show more (${filteredSubs.length - limit} left)` : `显示更多（还有 ${filteredSubs.length - limit} 条）`}</button>
            ` : ''}
          `}
        </div>
      ` : `
        <div class="pop-card p-4">
          <h3 class="text-base font-bold mb-3">${t.ledgerTitle}</h3>
          <div class="space-y-2.5">
            ${state.ledger.length === 0 ? `<div class="text-center py-8 surface-alt rounded-2xl border-2 border-dashed text-xs font-bold text-muted">${lang === 'en' ? 'No coin records yet' : '暂无积分记录'}</div>` : state.ledger.slice(0, 60).map(raw => {
              // Redemptions saved before v55 used delta/subtitle
              const item = { time: raw.time, points: Number(raw.points ?? raw.delta) || 0, note: raw.note || raw.subtitle, title: (lang === 'en' ? raw.titleEn : raw.titleZh) || raw.title };
              return `
              <div class="flex items-start justify-between gap-3 p-3 rounded-2xl surface-alt border">
                <div>
                  <p class="font-bold text-sm">${item.title}</p>
                  ${item.note ? `<p class="text-xs font-bold text-muted mt-0.5">${item.note}</p>` : ''}
                  <p class="text-xs font-bold text-muted opacity-75 mt-1">${formatTime(item.time)}</p>
                </div>
                <span class="font-bold text-base shrink-0 tabular-nums" style="color:${item.points >= 0 ? 'var(--accent-3)' : 'var(--accent-1)'};">${item.points >= 0 ? '+' : ''}${item.points} ${t.ptsUnit}</span>
              </div>
            `; }).join('')}
          </div>
        </div>
      `}

      <div class="pop-card p-4">
        <h3 class="text-base font-bold mb-2.5">${t.badgesTitle} (${state.profile.unlockedThemes.filter(id => THEMES[id]).length}/${Object.keys(THEMES).length})</h3>
        <div class="flex flex-wrap gap-2">${state.profile.badges.map(b => `<span class="px-3 py-1.5 rounded-full surface-alt border-2 text-xs font-bold" style="border-color:var(--gold-border);">${badgeText(b)}</span>`).join('')}</div>
      </div>
    </div>
  `;
}

// --- PARENT VIEWS ---
