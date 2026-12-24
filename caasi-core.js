'use strict';
const cCoinImg = (cls = 'w-4 h-4') => `<img src="./c-coin.svg" alt="C" class="inline-block align-[-3px] shrink-0 ${cls}">`;

const DEFAULT_THEME = 'chad'; // pixel Chad, free for everyone
function getDefaultState() {
  return {
    mode: 'child',
    lang: { child: 'en', parent: 'zh' }, // INDEPENDENT PER-ROLE LANGUAGE!
    childTab: 'quests',
    parentTab: 'approvals',
    domainFilter: 'all',
    starFilter: 'all',
    zoneFilter: 'all',
    openFilterMenu: null,
    updatedAt: 0,
    configUpdatedAt: 0, // version of the family config last pulled or saved; separate from kid activity
    profile: {
      currentPoints: 0,
      totalXP: 0, masteryXP: 0, baseLevel: 0, completedQuests: 0,
      weeklyPoints: 0,
      silverClaimed: false, goldClaimed: false, weeklyClaimedIds: [],
      activeTheme: DEFAULT_THEME, unlockedThemes: [DEFAULT_THEME], giftsClaimed: [],
      selectedFormTier: null,
      formTiers: {}, // picks for themes with their own level list; the others share selectedFormTier
      badges: []
    },
    notifications: { ntfyTopic: '', webhookUrl: '', browserEnabled: false },
    cloudSync: { dbUrl: 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app', familyCode: '' },
    kids: [{ id: 'kid_1', name: 'Caasi', avatar: '🦁' }],
    activeKidId: 'kid_1',
    deviceBindings: {},
    devices: {},
    kidData: {},
    zones: null,
    zoneTasksVersion: 0, // 1 once the family config has the daily per-zone tasks
    releasedThemes: [], // archived themes a parent put into the kid's shop
    deletedTaskIds: [], // built-in tasks a parent deleted; without this list they would be added again
    categoriesVersion: 0, // 1: v58 categories, 2: no weekly tidy tasks (v63)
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
    merged.lang = Object.assign(getDefaultState().lang, parsed.lang || {});
    merged.cloudSync = Object.assign(getDefaultState().cloudSync, parsed.cloudSync || {});
    if (!merged.cloudSync.dbUrl) merged.cloudSync.dbUrl = 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app';
    // Fill fields missing from older saves; values edited by parents always win.
    // Tasks that came from the family's cloud stay exactly as they are there.
    if (Array.isArray(merged.tasks) && !merged.configUpdatedAt) {
      const defMap = {};
      DEFAULT_TASKS.forEach(d => { defMap[d.id] = d; });
      merged.tasks = merged.tasks.map(t => defMap[t.id]
        ? Object.assign({}, defMap[t.id], t)
        : Object.assign({ stars: getTaskStars(t), zone: t.zone || 'kid_room' }, t));
      // Auto-add newly introduced preset tasks (e.g. Milk, WuKong HW, Garden) if not present
      const existingIds = new Set(merged.tasks.map(x => x.id));
      DEFAULT_TASKS.forEach(d => { if (!existingIds.has(d.id) && !(merged.deletedTaskIds || []).includes(d.id)) merged.tasks.push(JSON.parse(JSON.stringify(d))); });
    }
    return merged;
  } catch (e) { return getDefaultState(); }
}

function activeLang() {
  return state.mode === 'parent' ? (state.lang.parent || 'zh') : (state.lang.child || 'en');
}
function T() { return I18N[activeLang()] || I18N.en; }
function taskTitle(t) { return activeLang() === 'en' ? (t.titleEn || t.title) : (t.title || t.titleEn); }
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

// --- Family time: no two devices have the same clock, so nothing below may depend on a device clock being right ---
// 1. The database tells its own time; `clockOffset` is how far this device is off (seconds of network delay are ignored).
let clockOffset = Number(localStorage.getItem('caasi_clock_offset')) || 0;
const familyNow = () => Date.now() + clockOffset;
const familyDate = () => new Date(familyNow());
let clockAskedAt = null;
async function syncClock() {
  const parts = getCloudBaseParts(), sent = Date.now();
  if (!parts || (clockAskedAt !== null && Math.abs(sent - clockAskedAt) < 300000)) return;
  clockAskedAt = sent;
  try {
    const res = await fetch(`${parts.base}/starquest_families/${parts.code}_clock.json`, { method: 'PUT', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: '{".sv":"timestamp"}' });
    const server = res.ok ? Number(await res.json()) : 0, back = Date.now();
    if (!(server > 0) || back < sent || back - sent > 10000) return;
    const off = Math.round(server - (sent + back) / 2), next = Math.abs(off) < 2000 ? 0 : off;
    if (Math.abs(next - clockOffset) < 1000) return;
    clockOffset = next;
    localStorage.setItem('caasi_clock_offset', String(next));
  } catch (e) { clockAskedAt = null; }
}
// 2. A change is always newer than the version it was made on, whatever the clock says. The fraction belongs to
//    this device, so two devices saving in the same millisecond never produce the same version.
const nextTime = (prev = 0) => Math.max(Math.floor(familyNow()), Math.floor(Number(prev) || 0) + 1);
function nextVersion(...seen) {
  let h = 7;
  for (const c of getCaasiDeviceId()) h = (h * 31 + c.charCodeAt(0)) % 3989;
  return nextTime(Math.max(0, ...seen.map((v) => Number(v) || 0))) + (h + 1) / 4000;
}
// 3. A record made after a calibration or reset is never dated before it. (A mark more than an hour ahead is a wrong clock.)
function stamp(...after) {
  const now = familyNow(), p = state.profile || {};
  const marks = [p.calibratedAt, p.weekResetAt, ...after.map((x) => (typeof x === 'string' ? new Date(x).getTime() : x))];
  return new Date(Math.max(now, ...marks.map((x) => Math.floor(Number(x) || 0) + 1).filter((x) => x < now + 3600000))).toISOString();
}
// 4. Ids made in the same millisecond on two devices differ. What may happen only once gets a fixed id instead.
const uid = (prefix) => `${prefix}${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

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
  state.kidData[kidId] = {
    profile: state.profile,
    submissions: state.submissions,
    redemptions: state.redemptions,
    ledger: state.ledger,
    updatedAt: bumpTs ? nextVersion(prev.updatedAt) : (Number(prev.updatedAt) || Number(state.updatedAt) || 0),
    forceResetAt: forceReset ? nextTime(Math.max(Number(prev.forceResetAt) || 0, Number(prev.updatedAt) || 0)) : (Number(prev.forceResetAt) || 0),
    // Only on this device: the cloud version last seen, and whether something still has to be sent
    cloudAt: prev.cloudAt,
    dirty: bumpTs || Boolean(prev.dirty)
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

// --- Weekly progress is derived from history, so it rolls over without a reset job ---
function getWeekStart(d = familyDate()) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();
}
function syncDerivedProgress() {
  const p = state.profile;
  if (p.chadFormTier) p.formTiers = Object.assign({ chad: p.chadFormTier }, p.formTiers); // v57
  delete p.chadFormTier;
  Object.values(THEMES).forEach(th => {
    if (th.gift && p.activeTheme === th.id && !p.giftsClaimed.includes(th.id)) p.giftsClaimed.push(th.id);
  });
  // Free, claimed and bought themes are open, all others locked. Buying leaves a ledger entry and a badge.
  const opened = (th) => th.free || p.giftsClaimed.includes(th.id) || p.badges.includes(`${th.emoji} ${th.shortEn}`)
    || state.ledger.some(i => i && String(i.id).startsWith('L-THM-') && String(i.title).includes(th.name));
  const known = Object.values(THEMES);
  p.unlockedThemes = [...known.filter(opened).map(th => th.id), ...p.unlockedThemes.filter(id => !THEMES[id])];
  if (window.CAASI_APP_EDITION !== 'parent' && themeIsGone(p.activeTheme) || THEMES[p.activeTheme] && !p.unlockedThemes.includes(p.activeTheme)) p.activeTheme = DEFAULT_THEME;
  const since = Math.max(getWeekStart(), Number(p.weekResetAt) || 0);
  const inWeek = iso => new Date(iso || 0).getTime() >= since;
  const weekLedger = state.ledger.filter(i => i && i.type === 'earn' && inWeek(i.time));
  const hasPrefix = (i, list) => list.some(x => String(i.id || '').startsWith(x));
  p.weeklyPoints = weekLedger
    .filter(i => !hasPrefix(i, ['L-SC-', 'L-GC-', 'L-CXL-', 'L-REJ-', 'L-UFO-']))
    .reduce((sum, i) => sum + (Number(i.points) || 0), 0);
  p.silverClaimed = weekLedger.some(i => hasPrefix(i, ['L-SC-']));
  p.goldClaimed = weekLedger.some(i => hasPrefix(i, ['L-GC-']));
  p.weeklyClaimedIds = Array.from(new Set(state.submissions
    .filter(s => s && s.status === 'claimed' && (String(s.taskId).startsWith('UPK-') || s.taskId === 'DDL-HW') && inWeek(s.createdAt))
    .map(s => s.taskId)));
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
        lastSeen: familyNow()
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
  let l = localB || makeDefaultKidBucket();
  let r = remoteB || makeDefaultKidBucket();
  const lTs = Number(l.updatedAt) || 0;
  const rTs = Number(r.updatedAt) || 0;
  const rReset = Number(r.forceResetAt) || 0;
  const lReset = Number(l.forceResetAt) || 0;

  if (rReset !== lReset) {
    // One copy has not seen the last reset. Only what happened after it is added to the other copy.
    const at = Math.max(lReset, rReset), [top, old] = rReset > lReset ? [r, l] : [l, r];
    const late = (list) => (Array.isArray(list) ? list : []).filter((x) => x && [x.time, x.createdAt, x.approvedAt, x.claimedAt, x.editedAt, x.rejectedAt].some((t) => t && new Date(t).getTime() > at));
    l = { profile: top.profile, submissions: late(old.submissions), redemptions: late(old.redemptions), ledger: late(old.ledger), updatedAt: 0 };
    r = top;
  }

  const SUB_RANK = { pending: 1, approved_unclaimed: 2, rejected: 3, claimed: 4 };
  const subMap = new Map();
  [...(Array.isArray(r.submissions) ? r.submissions : []), ...(Array.isArray(l.submissions) ? l.submissions : [])].forEach(s => {
    if (!s || !s.id) return;
    const prev = subMap.get(s.id);
    if (!prev) { subMap.set(s.id, s); return; }
    const sRank = SUB_RANK[s.status] || 0;
    const pRank = SUB_RANK[prev.status] || 0;
    if (sRank > pRank || (sRank === pRank && (s.editedAt || s.approvedAt || s.createdAt || '') > (prev.editedAt || prev.approvedAt || prev.createdAt || ''))) {
      subMap.set(s.id, s);
    }
  });
  const mergedSubs = Array.from(subMap.values()).sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

  // Given back beats given: the coins were returned
  const RED_RANK = { pending_approval: 1, pending_fulfill: 2, fulfilled: 3, cancelled: 4, rejected: 5 };
  const redMap = new Map();
  [...(Array.isArray(r.redemptions) ? r.redemptions : []), ...(Array.isArray(l.redemptions) ? l.redemptions : [])].forEach(rd => {
    if (!rd || !rd.id) return;
    const prev = redMap.get(rd.id);
    if (!prev) { redMap.set(rd.id, rd); return; }
    const sRank = RED_RANK[rd.status] || 0;
    const pRank = RED_RANK[prev.status] || 0;
    if (sRank > pRank) redMap.set(rd.id, rd);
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
  // A device that has never read this kid from the cloud does not know the balance, however new its copy is
  const blind = Boolean(remoteB) && localB && localB.cloudAt === undefined;
  const baseIsRemote = (rCal !== lCal) ? (rCal > lCal) : (rReset !== lReset || blind || rTs > lTs);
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
    currentPoints: Math.max(0, (Number(baseP.currentPoints) || 0) + ptsDelta),
    totalXP: Math.max(0, (Number(baseP.totalXP) || 0) + earnXpDelta),
    masteryXP: Math.max(0, (Number(baseP.masteryXP) || 0) + extraMastery),
    baseLevel: Number(baseP.baseLevel) || 0,
    ufoSeen: Math.max(Number(lP.ufoSeen) || 0, Number(rP.ufoSeen) || 0),
    completedQuests: Math.max(0, (Number(baseP.completedQuests) || 0) + extraQuests),
    weeklyPoints: Math.max(0, (Number(baseP.weeklyPoints) || 0) + earnXpDelta),
    giftsClaimed: Array.from(new Set([...(lP.giftsClaimed || []), ...(rP.giftsClaimed || [])])),
    silverClaimed: Boolean(baseP.silverClaimed),
    goldClaimed: Boolean(baseP.goldClaimed),
    weeklyClaimedIds: Array.from(new Set([...(lP.weeklyClaimedIds || []), ...(rP.weeklyClaimedIds || [])])),
    unlockedThemes: Array.from(new Set([...(lP.unlockedThemes || []), ...(rP.unlockedThemes || [])])),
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

/** True when `merged` holds a record, or a newer state of one, that the cloud copy does not have. */
function cloudLacks(remote, merged) {
  const sign = (x) => `${x.status || ''}|${x.editedAt || x.approvedAt || ''}`;
  return ['submissions', 'redemptions', 'ledger'].some((k) => {
    const have = new Map((Array.isArray(remote[k]) ? remote[k] : []).filter(Boolean).map((x) => [_ledgerEntryKey(x), sign(x)]));
    return merged[k].some((x) => have.get(_ledgerEntryKey(x)) !== sign(x));
  });
}
/** Takes over a merged copy. The device-only fields survive the merge. */
function keepKidBucket(kidId, merged, more) {
  const prev = state.kidData[kidId] || {};
  state.kidData[kidId] = Object.assign(merged, { cloudAt: prev.cloudAt, dirty: Boolean(prev.dirty) }, more);
}

// Conditional writes: the database gives every copy a tag (ETag) and refuses a write (412) when the copy changed
// after it was read. Then it is read, merged and written again, so two devices can never write over each other.
// Should a browser or server not support this, the write goes out plainly and the next poll repairs a lost change.
const tags = { read: true, write: null }; // write: null = not tried yet
async function readTagged(url) {
  if (tags.read) {
    let res = null;
    try { res = await fetch(url, { cache: 'no-store', headers: { 'X-Firebase-ETag': 'true' } }); } catch (e) { /* no network, or the header is not allowed */ }
    if (res) {
      const etag = res.headers.get('ETag');
      if (res.ok && !etag) tags.read = false; // the browser may not see it
      return { res, etag };
    }
    res = await fetch(url, { cache: 'no-store' });
    tags.read = false; // it was the header
    return { res, etag: null };
  }
  return { res: await fetch(url, { cache: 'no-store' }), etag: null };
}
async function writeTagged(url, etag, body) {
  const put = (more) => fetch(url, { method: 'PUT', cache: 'no-store', headers: { 'Content-Type': 'application/json', ...more }, body: JSON.stringify(body) });
  if (!etag || tags.write === false) return put({});
  try {
    const res = await put({ 'if-match': etag });
    tags.write = true;
    return res;
  } catch (e) {
    if (tags.write) throw e; // it worked before, so this is the network
    const res = await put({});
    tags.write = false;
    return res;
  }
}
const WRITE_TRIES = 6;
const shortWait = (n) => new Promise((ok) => setTimeout(ok, 40 * n + Math.random() * 120 * n));

// One write per kid at a time: a slow older write must not finish after a newer one
const kidPushes = {};
function pushKidBucketToCloud(kidId, forceOverwrite = false) {
  const run = () => writeKidBucket(kidId, forceOverwrite);
  const job = (kidPushes[kidId] || Promise.resolve()).then(run, run);
  const tail = job.catch(() => {}).then(() => { if (kidPushes[kidId] === tail) delete kidPushes[kidId]; });
  kidPushes[kidId] = tail;
  return job;
}
async function writeKidBucket(kidId, forceOverwrite, tries = 1) {
  const parts = getCloudBaseParts();
  if (!parts || !kidId) return false;
  ensureMultiKidState();
  if (!state.kidData[kidId]) return false;
  const kidUrl = `${parts.base}/starquest_families/${parts.code}_kids/${kidId}.json`;
  let etag = null;
  if (!forceOverwrite) {
    const read = await readTagged(kidUrl);
    if (!read.res.ok) return false; // never overwrite a copy that could not be read; the next poll tries again
    etag = read.etag;
    const remoteKid = await read.res.json();
    if (remoteKid && typeof remoteKid === 'object') {
      const own = state.kidData[kidId]; // read now: it may have changed while waiting for the network
      keepKidBucket(kidId, mergeKidBuckets(own, remoteKid), { updatedAt: nextVersion(own.updatedAt, remoteKid.updatedAt) });
      if (kidId === getEffectiveKidId()) loadActiveKidIntoState();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }
  }
  const bucket = state.kidData[kidId], version = bucket.updatedAt || nextVersion();
  const res = await writeTagged(kidUrl, etag, {
    kidId,
    updatedAt: version,
    forceResetAt: bucket.forceResetAt || 0,
    profile: bucket.profile,
    submissions: bucket.submissions,
    redemptions: bucket.redemptions,
    ledger: bucket.ledger
  });
  if (res.status === 412 && tries < WRITE_TRIES) { await shortWait(tries); return writeKidBucket(kidId, false, tries + 1); }
  if (!res.ok) return false;
  const now = state.kidData[kidId];
  if (now) {
    now.cloudAt = version;
    if ((now.updatedAt || version) === version) now.dirty = false; // else something changed meanwhile and is sent next
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  return true;
}

// --- Safe writes: "only if nobody changed it since I read it" (optimistic concurrency, HTTP If-Match) ---
// The database compares and writes in one step. When somebody else was first it answers 412: read, merge and try again.
let etagWorks = true; // false once a browser or proxy turns out not to pass the header on
const sendJson = (url, method, body, headers = {}) => fetch(url, { method, cache: 'no-store', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
async function readForUpdate(url) {
  if (etagWorks) {
    try {
      const res = await fetch(url, { cache: 'no-store', headers: { 'X-Firebase-ETag': 'true' } }), tag = res.headers.get('ETag');
      if (res.ok && !tag) etagWorks = false;
      return { res, tag };
    } catch (e) { /* offline, or the header is refused: the plain request below tells */ }
  }
  const res = await fetch(url, { cache: 'no-store' });
  etagWorks = false;
  return { res, tag: null };
}
/** Reads `url`, lets `make(remote)` merge and return the new content, and writes it. `partial`: other fields in the cloud stay.
    A copy that cannot be read is never overwritten; the next poll tries again. */
async function cloudUpdate(url, make, partial = false) {
  for (let turn = 0; ; turn++) {
    const { res, tag } = await readForUpdate(url);
    if (!res.ok) return res;
    const remote = await res.json(), body = make(remote);
    if (!tag) return sendJson(url, partial ? 'PATCH' : 'PUT', body); // a lost write is noticed by the next pull and sent again
    const done = await sendJson(url, 'PUT', partial ? Object.assign({}, remote, body) : body, { 'if-match': tag });
    if (done.status !== 412 || turn >= 7) return done;
    await new Promise((ok) => setTimeout(ok, Math.random() * 80 * (turn + 1)));
  }
}

// --- Family config: parents can edit on two phones, so changes are merged field by field ---
const CATEGORIES_VERSION = 2; // one-time task upgrades, see upgradeCategories()
const CONFIG_LISTS = ['kids', 'tasks', 'zones', 'redeemAssets'];
function configNow() {
  return {
    kids: state.kids,
    deviceBindings: state.deviceBindings,
    tasks: state.tasks,
    zoneTasksVersion: state.zoneTasksVersion || 0,
    categoriesVersion: state.categoriesVersion || 0,
    deletedTaskIds: state.deletedTaskIds || [],
    releasedThemes: state.releasedThemes || [],
    keeper: state.keeper || null,
    zones: state.zones || (state.profile && state.profile.zones) || null,
    redeemAssets: state.redeemAssets || (state.profile && state.profile.redeemAssets) || null
  };
}
const configOf = (remote) => JSON.parse(JSON.stringify(Object.fromEntries(Object.keys(configNow()).map((k) => [k, remote[k] ?? (k.endsWith('Version') ? 0 : null)])))); // a missing version is 0, not a difference
/** Text that is the same for equal data. Firebase sorts the keys and drops empty values. */
function canon(x) {
  if (Array.isArray(x)) return x.length ? `[${x.map(canon).join()}]` : '';
  if (x && typeof x === 'object') { const l = Object.keys(x).sort().map((k) => [k, canon(x[k])]).filter(([, v]) => v !== ''); return l.length ? `{${l.map(([k, v]) => `${k}:${v}`).join()}}` : ''; }
  return x === null || x === undefined ? '' : JSON.stringify(x);
}
/** Three-way merge: what only one side changed since `base` is kept from that side. Both changed the same field: `mine`. */
function merge3(base, mine, theirs) {
  const b = canon(base), m = canon(mine), t = canon(theirs);
  if (m === b || m === t) return theirs;
  if (t === b) return mine;
  const list = [mine, theirs].every((x) => Array.isArray(x) || x === null || x === undefined) && (Array.isArray(mine) || Array.isArray(theirs));
  if (list) {
    const id = (x) => (x && typeof x === 'object' ? x.id : x), map = (l) => new Map((l || []).map((x) => [id(x), x]));
    const [B, M, T] = [map(base), map(mine), map(theirs)], keep = (k) => (B.has(k) ? M.has(k) && T.has(k) : true);
    const order = (l) => canon((l || []).map(id).filter((k) => B.has(k) && M.has(k) && T.has(k)));
    const [first, second] = order(mine) === order(base) ? [T, M] : [M, T];
    return [...[...second.keys()].filter((k) => !first.has(k)), ...first.keys()].filter(keep).map((k) => (M.has(k) && T.has(k) ? merge3(B.get(k), M.get(k), T.get(k)) : M.get(k) ?? T.get(k)));
  }
  if ([mine, theirs].every((x) => x && typeof x === 'object' && !Array.isArray(x))) {
    const res = {};
    new Set([...Object.keys(theirs), ...Object.keys(mine)]).forEach((k) => { const v = merge3(base?.[k], mine[k], theirs[k]); if (v !== undefined) res[k] = v; });
    return res;
  }
  return mine;
}
function applyConfig(c) {
  CONFIG_LISTS.forEach((k) => { if (Array.isArray(c[k]) && c[k].length) state[k] = c[k]; });
  if (c.deviceBindings && typeof c.deviceBindings === 'object') state.deviceBindings = c.deviceBindings;
  state.zoneTasksVersion = Number(c.zoneTasksVersion) || 0;
  state.categoriesVersion = Number(c.categoriesVersion) || 0;
  state.deletedTaskIds = Object.values(c.deletedTaskIds || []);
  const themes = Object.values(c.releasedThemes || []), before = canon(state.releasedThemes);
  state.releasedThemes = themes;
  if (canon(themes) !== before) refreshThemes();
  state.keeper = c.keeper || null;
}
const familyKey = () => { const p = getCloudBaseParts(); return p ? `${p.base}|${p.code}` : ''; };
/** Brings the cloud config into this device. Returns true when this device has changes the cloud lacks. */
function takeConfig(remote, isParent) {
  const theirs = configOf(remote), at = Number(remote.updatedAt) || 0;
  let merged = theirs;
  // What the cloud does not have at all (such as built-in zones) is not a change made here
  CONFIG_LISTS.forEach((k) => { if (theirs[k] === null && state.configBase && state.configBase[k] == null) state.configBase[k] = JSON.parse(JSON.stringify(configNow()[k])); });
  if (isParent) {
    // Just paired with this family: what was set up here before belongs to nobody
    if (state.configFamily !== familyKey()) { state.configBase = state.configPrev = null; state.configDirty = false; state.configFamily = familyKey(); }
    // `writers` holds the last version of every parent device. If ours is an older one, somebody wrote over our last change.
    // Then the join starts from the copy of ours that they did know. Only kept when the database has no tags.
    const sentLog = state.configPrev || [], known = remote.writers?.[getCaasiDeviceId()], last = sentLog[sentLog.length - 1];
    const twin = last && state.configBase && at !== state.configUpdatedAt && known !== last.wrote && (sentLog.find((x) => x.wrote === known) || sentLog[0]);
    // Then first join the two writes, and after that what was changed here since our write.
    const joined = twin ? merge3(twin.data, state.configBase, theirs) : theirs;
    if (state.configBase) merged = merge3(state.configBase, configNow(), joined);
    else if (state.configDirty) merged = Object.assign({}, theirs, configNow());
    state.configBase = theirs;
    state.configDirty = canon(merged) !== canon(theirs);
  }
  applyConfig(JSON.parse(JSON.stringify(merged)));
  // What the cloud does not have yet is filled with defaults here. Those are not changes made by a parent.
  if (isParent) { const own = configNow(); Object.keys(theirs).forEach((k) => { if (theirs[k] === null && merged[k] === null) theirs[k] = JSON.parse(JSON.stringify(own[k])); }); }
  state.configUpdatedAt = at;
  return Boolean(state.configDirty);
}
// Reading and writing the config never overlap: a copy read before our own write must not come in after it
let configQueue = Promise.resolve();
function inConfigQueue(fn) {
  const job = configQueue.then(fn, fn);
  configQueue = job.catch(() => {});
  return job;
}
const pushConfig = () => inConfigQueue(() => writeConfig());
async function writeConfig(tries = 1) {
  const parts = getCloudBaseParts();
  if (!parts) return { ok: false, status: 0 };
  const url = `${parts.base}/starquest_families/${parts.code}.json`;
  const { res: now, etag } = await readTagged(url);
  if (!now.ok) return now;
  const remote = await now.json();
  if (remote && remote.tasks && (state.configBase || state.configFamily !== familyKey()) && (Number(remote.updatedAt) || 0) !== state.configUpdatedAt) takeConfig(remote, true);
  const sent = JSON.parse(JSON.stringify(configNow())), version = nextVersion(Number(remote?.updatedAt) || 0, state.configUpdatedAt);
  const fields = Object.assign({ updatedAt: version, writers: { ...remote?.writers, [getCaasiDeviceId()]: version } }, sent);
  // The database accepts a tag only with PUT, which replaces everything: other fields go along unchanged
  const plain = () => fetch(url, { method: 'PATCH', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(fields) });
  let res;
  if (etag && tags.write !== false) {
    try {
      res = await fetch(url, { method: 'PUT', cache: 'no-store', headers: { 'Content-Type': 'application/json', 'if-match': etag }, body: JSON.stringify({ ...remote, ...fields }) });
      tags.write = true;
    } catch (e) {
      if (tags.write) throw e;
      res = await plain();
      tags.write = false;
    }
    if (res.status === 412 && tries < WRITE_TRIES) { await shortWait(tries); return writeConfig(tries + 1); }
  } else res = await plain();
  if (!res.ok) return res;
  const before = remote ? { wrote: Number(remote.writers?.[getCaasiDeviceId()]) || 0, data: configOf(remote) } : null;
  state.configPrev = tags.write || !before ? null : [...(state.configPrev || [before]), { wrote: version, data: sent }].slice(-5);
  state.configBase = sent;
  state.configFamily = familyKey();
  state.configUpdatedAt = version;
  state.configDirty = canon(configNow()) !== canon(sent); // changed again while sending
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  return res;
}

async function pushToCloud(silent = true, pushAllKids = false, scope = 'auto') {
  const parts = getCloudBaseParts();
  if (!parts) return false;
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
      const res = await pushConfig();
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
    if (e.target && e.target.closest && e.target.closest('[data-nav-tab]')) {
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

// The version numbers are read first, the data only when it changed: this runs every 5 seconds.
// True when `path` has to be downloaded. A copy without a version (null) always is.
async function cloudHasNews(path, isNews) {
  const res = await fetch(`${path}/updatedAt.json`, { cache: 'no-store' });
  const ts = res.ok ? await res.json() : null;
  return ts === null || isNews(Number(ts) || 0);
}

async function pullKidBucket(kidId, force) {
  const { base, code } = getCloudBaseParts();
  const path = `${base}/starquest_families/${code}_kids/${kidId}`;
  // Any version other than the one last seen is news. Comparing which is higher would trust the clocks.
  const isNews = (ts) => force || ts !== state.kidData?.[kidId]?.cloudAt;
  if (!force && !(await cloudHasNews(path, isNews))) return false;
  const res = await fetch(`${path}.json`, { cache: 'no-store' });
  const rk = res.ok ? await res.json() : null;
  const at = Number(rk?.updatedAt) || 0;
  if (!rk || !isNews(at)) return false;
  ensureMultiKidState();
  const lk = state.kidData[kidId];
  const merged = lk ? mergeKidBuckets(lk, rk) : {
    profile: Object.assign(getDefaultState().profile, rk.profile || {}),
    submissions: Array.isArray(rk.submissions) ? rk.submissions : [],
    redemptions: Array.isArray(rk.redemptions) ? rk.redemptions : [],
    ledger: Array.isArray(rk.ledger) ? rk.ledger : [],
    updatedAt: at,
    forceResetAt: Number(rk.forceResetAt) || 0
  };
  // Another device may have written over our last change: then it is sent again
  keepKidBucket(kidId, merged, { cloudAt: at, dirty: Boolean(lk && lk.dirty) || cloudLacks(rk, merged) });
  // At once: a tap while other downloads still run would otherwise save the old balance over the new one
  if (kidId === getEffectiveKidId()) loadActiveKidIntoState();
  return true;
}

async function pullDevices() {
  const { base, code } = getCloudBaseParts();
  const res = await fetch(`${base}/starquest_families/${code}_devices.json`, { cache: 'no-store' });
  const devs = res.ok ? await res.json() : null;
  if (!devs || typeof devs !== 'object') return false;
  const names = (all) => JSON.stringify(Object.keys(all || {}).sort().map((k) => [k, all[k]?.label || '']));
  const changed = names(devs) !== names(state.devices);
  state.devices = devs;
  return changed;
}

async function pullFromCloud(silent = true, force = false) {
  const parts = getCloudBaseParts();
  if (!parts) return false;
  const path = `${parts.base}/starquest_families/${parts.code}`;
  const isParent = (window.CAASI_APP_EDITION === 'parent') || state.mode === 'parent';
  // Kid devices never edit the config, so the cloud copy is authoritative for them
  const isNews = (ts) => { const own = Number(state.configUpdatedAt) || 0; return force || ts !== own || (isParent && !state.configBase); };
  if (!isParent) pingDeviceHeartbeat();
  syncClock();
  try {
    let changed = false;
    const upgraded = state.zoneTasksVersion && state.categoriesVersion >= CATEGORIES_VERSION;
    if (force || (isParent && !upgraded) || await cloudHasNews(path, isNews)) {
      const read = await inConfigQueue(async () => {
        const res = await fetch(`${path}.json`, { cache: 'no-store' });
        if (!res.ok) {
          if (!silent) showToast(activeLang() === 'en' ? `Cloud read failed (${res.status}) — check Firebase Rules` : `云端读取失败 (${res.status})，请检查 Firebase 规则`, 'warn');
          return false;
        }
        const remote = await res.json();
        if (!remote) {
          if (!silent) showToast(activeLang() === 'en' ? 'No cloud save found yet for this code' : '云端暂无此家庭代码的存档', 'info');
          return false;
        }
        const remoteTs = Number(remote.updatedAt) || 0;
        if (isNews(remoteTs)) {
          takeConfig(remote, isParent);
          if (!state.categoriesVersion) state.tasks.forEach(upgradeTaskDomain);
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
        if (isParent && window.addZoneTasks && remote.tasks && !(Number(remote.zoneTasksVersion) && Number(remote.categoriesVersion) >= CATEGORIES_VERSION)) {
          if (!Number(remote.zoneTasksVersion)) window.addZoneTasks();
          if (!(Number(remote.categoriesVersion) >= CATEGORIES_VERSION)) window.upgradeCategories();
          saveState(true, false, 'config');
          changed = true;
        }
        return true;
      });
      if (!read) return false;
    }

    const boundId = isParent ? null : getBoundKidIdForDevice();
    const ids = isParent ? [...new Set([...(state.kids || []).map((k) => k.id), ...Object.keys(state.kidData || {})])] : boundId ? [boundId] : [];
    const news = await Promise.all([...ids.map((id) => pullKidBucket(id, force)), isParent && pullDevices()].map((x) => Promise.resolve(x).catch(() => false)));
    changed = changed || news.some(Boolean);
    // Whatever could not be sent earlier (offline, or written over by another device) goes out now
    ids.filter((id) => state.kidData[id]?.dirty && !kidPushes[id]).forEach((id) => { pushKidBucketToCloud(id).catch(() => {}); });
    if (isParent && state.configDirty) pushConfig().catch(() => {});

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
      state.updatedAt = Date.now();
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
    state.configDirty = true;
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
let lastRenderedDay = familyDate().toDateString();
function startCloudPolling() {
  if (cloudPollTimer) clearInterval(cloudPollTimer);
  cloudPollTimer = setInterval(() => {
    if (document.hidden || isUserInteractingWithUI()) return;
    if (window.__caasiPendingRender || lastRenderedDay !== familyDate().toDateString()) {
      window.__caasiPendingRender = false;
      renderShell();
    }
    if (getCloudEndpoint()) pullFromCloud(true, false);
  }, 5000);
}
startCloudPolling();
window.addEventListener('online', () => { if (getCloudEndpoint() && !isUserInteractingWithUI()) pullFromCloud(true, false); });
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

async function sendPushNotification(title, body) {
  if (state.notifications.browserEnabled && 'Notification' in window && Notification.permission === 'granted') {
    try { new Notification(title, { body }); } catch (e) {}
  }
  const n = state.notifications; // dadTopic and mumTopic: set in old versions, still served
  for (const topic of new Set([n.ntfyTopic, n.dadTopic, n.mumTopic].map((v) => (v || '').trim()).filter(Boolean))) {
    try {
      // JSON body: HTTP headers cannot carry emoji or Chinese titles
      await fetch('https://ntfy.sh/', { method: 'POST', body: JSON.stringify({ topic, title, message: body }) });
    } catch (e) {}
  }
  const hook = (state.notifications.webhookUrl || '').trim();
  if (hook && hook.startsWith('https://')) { try { await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, body, targetRole: 'all', timestamp: new Date().toISOString() }) }); } catch (e) {} }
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
  const now = dayNo(familyNow());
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
  const d = familyDate().getDay();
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
  const form = th.forms && th.forms[tier - 1], hat = form && form.hats && window.caasiSky ? form.hats[window.caasiSky.hat()] : null;
  return hat ? Object.assign({}, form, { img: hat }) : form ? form : { tier: 1, img: th.heroImg, nameEn: th.shortEn, nameZh: th.shortZh, gearEn: '', gearZh: '' };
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
function getDeadlineWindow(dl, now = familyDate()) {
  const at = (days, h, m) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, h, m);
  const day = (now.getDay() + 6) % 7; // Monday = 0
  const week = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].indexOf(String(dl).replace('weekly_', ''));
  if (dl === 'daily_2130') return { end: at(0, day > 4 ? 22 : 21, 30), opens: at(1, 0, 0) };
  if (dl === 'weekdays_2130') return { end: at(Math.min(0, 4 - day), 21, 30), opens: at(day < 4 ? 1 : 7 - day, 0, 0) };
  if (week >= 0) return { end: at(week - day, 21, 0), opens: at(7 - day, 0, 0) };
  return null;
}
function isPastDeadline(q, now = familyDate()) {
  const w = q && getDeadlineWindow(q.deadlineType, now);
  return Boolean(w && now >= w.end);
}
function getCountdownText(dl) {
  const en = activeLang() === 'en', now = familyDate();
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
  const now = familyDate();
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
  const now = familyDate();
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
  lastRenderedDay = familyDate().toDateString();
  syncDerivedProgress();
  applyTheme(state.profile.activeTheme);
  const t = T();
  const lang = activeLang();
  const activeThemeObj = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  const pendingCount = state.submissions.filter(s => s.status === 'pending').length + state.redemptions.filter(r => r.status === 'pending_approval' || r.status === 'pending_fulfill').length;
  const unclaimed = state.submissions.filter(s => s.status === 'approved_unclaimed');
  const isParent = state.mode === 'parent';
  const curTabKey = `${state.mode}:${isParent ? `${state.parentTab}/${window.parentSub ? parentSub(state.parentTab) : ''}` : state.childTab}`;
  const sameView = (window.__lastRenderTabKey === curTabKey);
  window.__lastRenderTabKey = curTabKey;
  const prevScrollY = sameView ? (window.scrollY || document.documentElement.scrollTop || 0) : 0;

  // Sidebar Icon Rail & Mobile Header
  const sbIcon = document.getElementById('sidebar-theme-icon');
  if (sbIcon) {
    sbIcon.innerHTML = `<img src="./c-coin.svg" alt="Caasi" class="w-8 h-8">`;
    sbIcon.title = `Caasi · ${activeThemeObj.name}`;
  }
  document.getElementById('mobile-theme-icon').textContent = activeThemeObj.emoji;
  const sbSoundIcon = document.getElementById('sidebar-sound-icon');
  if (sbSoundIcon) sbSoundIcon.innerHTML = `<i data-lucide="${AudioEngine.muted ? 'volume-x' : 'volume-2'}" class="w-4 h-4"></i>`;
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

  if (!isParent) {
    const lv = getLevelInfo(state.profile.totalXP);
    document.getElementById('hud-level').textContent = lv.level;
    const evoPill = document.getElementById('hud-evo-pill');
    if (evoPill) {
      const evo = getEvolutionInfo(lv.level);
      evoPill.textContent = evo.roman;
    }
    document.getElementById('hud-xp-bar').style.width = `${lv.pct}%`;

    const ptsEl = document.getElementById('hud-points');
    if (lastRenderedPoints !== state.profile.currentPoints) {
      Juice.animateNumber(ptsEl, lastRenderedPoints, state.profile.currentPoints);
      lastRenderedPoints = state.profile.currentPoints;
    } else ptsEl.textContent = state.profile.currentPoints.toLocaleString();

    document.getElementById('weekly-panel').classList.toggle('hidden', state.childTab !== 'quests');
    document.getElementById('weekly-countdown').textContent = `⏳ ${((d) => (lang === 'en' ? `${d} day${d > 1 ? 's' : ''} left` : `还有 ${d} 天`))(7 - (familyDate().getDay() + 6) % 7)}`;
    document.getElementById('weekly-pts-label').textContent = `${state.profile.weeklyPoints.toLocaleString()} / 2,400`;
    document.getElementById('weekly-bar').style.width = `${Math.min(100, (state.profile.weeklyPoints / 2400) * 100)}%`;
    document.getElementById('silver-chest-label').textContent = '🥈 1,500';
    document.getElementById('gold-chest-label').textContent = '👑 2,400';

    for (const [tier, need, bonus, ready] of [['silver', 1500, 100, 'btn-blue loot-pulse'], ['gold', 2400, 200, 'btn-gold loot-pulse']]) {
      const claimed = state.profile[`${tier}Claimed`], open = !claimed && state.profile.weeklyPoints >= need;
      const btn = document.getElementById(`${tier}-chest-btn`);
      btn.className = `btn-3d ${open ? ready : 'btn-white'} flex-1 min-w-0 py-1.5 px-2 text-xs whitespace-nowrap font-bold flex items-center justify-center gap-1.5${claimed ? ' opacity-55' : ''}`;
      btn.disabled = !open;
      document.getElementById(`${tier}-chest-status`).textContent = claimed ? '✓' : open ? `+${bonus}!` : '🔒';
    }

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
    { id: 'review', label: lang === 'en' ? 'Today' : '今天', emoji: '🙋', icon: 'check-circle-2' },
    { id: 'themes', label: lang === 'en' ? 'Looks' : '换装', emoji: '🎨', icon: 'palette' },
    { id: 'shop', label: lang === 'en' ? 'Prizes' : '换奖', emoji: '🎁', icon: 'shopping-bag' },
    { id: 'history', label: lang === 'en' ? 'My wins' : '成就', emoji: '🏆', icon: 'trophy' }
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
  if (isParent && !sameView) {
    const view = document.getElementById('view-container');
    view.classList.remove('page-in', 'page-fade'); void view.offsetWidth; view.classList.add('page-fade');
  }
  drawIcons();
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

// Shows the kid which tasks pay more than usual (caasi-adaptive.js)
function boostPill(q) {
  const info = window.getAdaptiveTaskInfo ? getAdaptiveTaskInfo(q) : null;
  if (!info || !info.active || info.delta <= 0 || getRepeatInfo(q).mult < 1) return '';
  return `<span class="caasi-adaptive-boost-pill text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15" style="color:#059669;">🔥 +${info.delta}</span>`;
}

// Views by tab. Quests, check-in and wins come from caasi-kid.js, the shop from caasi-redeem.js and the parent views from caasi-parent-oura.js and caasi-redeem.js,
// so a view whose file is not loaded yet is skipped; that file renders again when it arrives.
const VIEWS = {
  child: { quests: 'renderChildQuests', review: 'renderChildTodayReview', themes: 'renderChildThemes', shop: 'renderChildShop', other: 'renderChildHistory' },
  parent: { approvals: 'renderParentApprovals', adhoc: 'renderParentAdhocAndAward', tasks: 'renderParentTasks', redeem: 'renderParentRedemptions', other: 'renderParentSettings' }
};
function renderMainView() {
  loadActiveKidIntoState();
  const child = state.mode === 'child', views = VIEWS[child ? 'child' : 'parent'];
  const view = window[views[child ? state.childTab : state.parentTab] || views.other];
  if (view) view(document.getElementById('view-container'));
}

function taskMatchesZone(q, zFilter) {
  if (!zFilter || zFilter === 'all') return true;
  if (q.zone === '') return false; // belongs to no zone
  if (Array.isArray(q.zones) && q.zones.includes(zFilter)) return true;
  return (q.zone || 'kid_room') === zFilter;
}

function renderChildThemes(container) {
  const lang = activeLang(), pts = Number(state.profile.currentPoints) || 0;
  const themeList = Object.values(THEMES);

  container.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
      ${themeList.map(th => {
        const owned = state.profile.unlockedThemes.includes(th.id), equipped = state.profile.activeTheme === th.id, canBuy = pts >= th.cost;
        return `
          <div class="${equipped ? 'pop-card-gold' : 'pop-card'} p-2.5 flex flex-col items-center text-center gap-2">
            <div class="w-full h-32 rounded-2xl relative overflow-hidden border-2 flex items-end justify-center pb-1" style="background-image:url('${th.campImg}');background-size:cover;background-position:center;border-color:${th.swatches[1]};">
              <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"></div>
              ${owned || th.gift ? '' : '<span class="theme-lock" aria-hidden="true">🔒</span>'}
              <img src="${getActiveHeroForm(th.id).img}" alt="${th.name}" class="relative h-28 w-auto object-contain ${equipped ? 'float-bob' : ''}" style="filter:${owned || th.gift ? '' : 'grayscale(1) brightness(0.55) '}drop-shadow(0 6px 8px rgba(0,0,0,0.55));">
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
}

// --- PARENT VIEWS ---
