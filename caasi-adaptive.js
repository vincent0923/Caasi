'use strict';
/* =========================================================
   CAASI ADAPTIVE ENGINE
   - Toggleable ON/OFF per family, per-kid approved overrides
   - Prompts to analyze past 50 task requests (Yes/No) on enable
   - Visual-first Review Modal (flowchart, bars, icons, arrows)
   - Never mutates q.basePoints (turning OFF reverts 100% cleanly)
   ========================================================= */
(function initCaasiAdaptiveEngine() {
  if (window.__caasiAdaptiveLoaded) return;
  window.__caasiAdaptiveLoaded = true;

  const ADAPTIVE_STRENGTH_PRESETS = {
    gentle:   { minMult: 0.75, maxMult: 1.30, labelZh: '温和', labelEn: 'Gentle' },
    balanced: { minMult: 0.60, maxMult: 1.50, labelZh: '均衡', labelEn: 'Balanced' },
    strong:   { minMult: 0.45, maxMult: 1.75, labelZh: '强力', labelEn: 'Strong' }
  };
  window.ADAPTIVE_STRENGTH_PRESETS = ADAPTIVE_STRENGTH_PRESETS;

  function defaultAdaptiveConfig() {
    return {
      enabled: false,
      mode: 'retroactive',
      lookbackLimit: 50,
      startedAt: 0,
      strength: 'balanced',
      appliedByKid: {},
      updatedAt: 0
    };
  }

  function getAdaptiveEngineConfig() {
    if (typeof state === 'undefined' || !state) return defaultAdaptiveConfig();
    if (!state.adaptiveEngine || typeof state.adaptiveEngine !== 'object') {
      state.adaptiveEngine = defaultAdaptiveConfig();
    }
    const cfg = state.adaptiveEngine;
    if (!cfg.appliedByKid || typeof cfg.appliedByKid !== 'object') cfg.appliedByKid = {};
    if (!ADAPTIVE_STRENGTH_PRESETS[cfg.strength]) cfg.strength = 'balanced';
    if (!cfg.lookbackLimit || cfg.lookbackLimit < 5) cfg.lookbackLimit = 50;
    if (cfg.mode !== 'forward' && cfg.mode !== 'retroactive') cfg.mode = 'retroactive';
    return cfg;
  }

  function getAdaptiveKidId(kidId) {
    if (kidId) return kidId;
    if (typeof getEffectiveKidId === 'function') return getEffectiveKidId();
    return (typeof state !== 'undefined' && state && state.activeKidId) || 'kid_1';
  }

  function getAdaptiveSubmissionsForKid(kidId) {
    const activeId = getAdaptiveKidId();
    if (!kidId || kidId === activeId) return Array.isArray(state.submissions) ? state.submissions : [];
    const bucket = state.kidData && state.kidData[kidId];
    return (bucket && Array.isArray(bucket.submissions)) ? bucket.submissions : [];
  }

  function getAdaptiveTaskCadence(q) {
    const cap = (typeof getTaskCap === 'function') ? getTaskCap(q) : (q.cap || { period: 'none', max: 0, intervalDays: 1 });
    const max = Math.max(1, Number(cap.max) || 1);
    if (cap.period === 'day') return Math.min(3, max);
    if (cap.period === 'days') return Math.min(3, max / Math.max(1, Number(cap.intervalDays) || 1));
    if (cap.period === 'week') return Math.min(3, max / 7);
    return 0.5;
  }

  // New tasks keep their set price for a week; "never claimed" says nothing about them yet
  const NEW_TASK_MS = 7 * 86400000;
  function isNewTask(q) { return Date.now() - (Number(q.addedAt) || 0) < NEW_TASK_MS; }
  function isAdaptiveEligible(q) { return Boolean(q) && q.enabled !== false && !q.isHomeworkLadder && !isNewTask(q); }

  // Strictly newer than the last version, even if this device's clock is slow
  function touchAdaptiveConfig(cfg) { cfg.updatedAt = Math.max(Date.now(), (Number(cfg.updatedAt) || 0) + 1); }

  function getAdaptiveEligibleClaims(kidId, opts = {}) {
    const cfg = getAdaptiveEngineConfig();
    const mode = opts.mode || cfg.mode || 'retroactive';
    const lookbackLimit = Math.max(5, Number(opts.lookbackLimit || cfg.lookbackLimit) || 50);
    const startedAt = opts.startedAt !== undefined ? Number(opts.startedAt) || 0 : (Number(cfg.startedAt) || 0);
    const eligibleTaskIds = new Set((state.tasks || []).filter(isAdaptiveEligible).map(q => q.id));
    const rawSubs = getAdaptiveSubmissionsForKid(kidId);
    const filtered = [];
    for (const sub of rawSubs) {
      if (!sub || !sub.taskId || !eligibleTaskIds.has(sub.taskId)) continue;
      if (sub.status === 'rejected' || sub.status === 'cancelled') continue;
      if (sub.initiatedBy === 'parent') continue;
      const ts = new Date(sub.createdAt || sub.approvedAt || 0).getTime() || 0;
      if (mode === 'forward' && startedAt > 0 && ts < startedAt) continue;
      filtered.push({ taskId: sub.taskId, ts, id: sub.id || '' });
    }
    filtered.sort((a, b) => b.ts - a.ts);
    return { totalAvailable: filtered.length, claims: filtered.slice(0, lookbackLimit) };
  }

  function computeAdaptiveProposal(opts = {}) {
    const cfg = getAdaptiveEngineConfig();
    const kidId = getAdaptiveKidId(opts.kidId);
    const mode = opts.mode || cfg.mode || 'retroactive';
    const strength = ADAPTIVE_STRENGTH_PRESETS[opts.strength] ? opts.strength : cfg.strength;
    const lookbackLimit = Math.max(5, Number(opts.lookbackLimit || cfg.lookbackLimit) || 50);
    const preset = ADAPTIVE_STRENGTH_PRESETS[strength];
    const eligibleTasks = (state.tasks || []).filter(isAdaptiveEligible);
    const { totalAvailable, claims } = getAdaptiveEligibleClaims(kidId, { mode, lookbackLimit, startedAt: opts.startedAt });
    const analyzedCount = claims.length;
    const confidence = Math.min(1, analyzedCount / 6);

    const HALF_LIFE = 18;
    const weightedByTask = {};
    const rawByTask = {};
    let totalWeight = 0;
    claims.forEach((c, idx) => {
      const w = Math.pow(0.5, idx / HALF_LIFE);
      totalWeight += w;
      weightedByTask[c.taskId] = (weightedByTask[c.taskId] || 0) + w;
      rawByTask[c.taskId] = (rawByTask[c.taskId] || 0) + 1;
    });

    const cadences = eligibleTasks.map(q => getAdaptiveTaskCadence(q));
    const totalCadence = cadences.reduce((s, v) => s + v, 0) || 1;
    const maxRawClaims = Math.max(1, ...eligibleTasks.map(q => rawByTask[q.id] || 0));

    const ratios = eligibleTasks.map((q, idx) => {
      if (analyzedCount === 0 || totalWeight <= 0) return 1.0;
      const expectedShare = totalWeight * (cadences[idx] / totalCadence);
      const actualWeight = weightedByTask[q.id] || 0;
      return Math.min(2.5, actualWeight / Math.max(0.15, expectedShare));
    });

    const meanR = ratios.length ? (ratios.reduce((s, v) => s + v, 0) / ratios.length) : 1.0;
    const variance = ratios.length ? (ratios.reduce((s, v) => s + Math.pow(v - meanR, 2), 0) / ratios.length) : 0;
    const sigma = Math.max(0.25, Math.sqrt(variance));

    const rawMults = eligibleTasks.map((q, idx) => {
      if (confidence <= 0) return 1.0;
      const rawClaims = rawByTask[q.id] || 0;
      let z = Math.max(-1.5, Math.min(1.5, (meanR - ratios[idx]) / sigma));
      if (rawClaims === 0 && analyzedCount >= 3) {
        z = Math.min(1.5, Math.max(z, 0.55) + 0.25);
      }
      const targetMult = z >= 0
        ? 1 + (z / 1.5) * (preset.maxMult - 1)
        : 1 + (z / 1.5) * (1 - preset.minMult);
      return 1 + confidence * (targetMult - 1);
    });

    let basePool = 0;
    let proposedPool = 0;
    eligibleTasks.forEach((q, idx) => {
      const bp = Math.max(25, Number(q.basePoints) || 100);
      basePool += bp * cadences[idx];
      proposedPool += bp * rawMults[idx] * cadences[idx];
    });
    const balanceFactor = proposedPool > 0 ? Math.max(0.88, Math.min(1.12, basePool / proposedPool)) : 1.0;

    let finalPool = 0;
    const boosted = [];
    const cooled = [];
    const unchanged = [];
    const overrides = {};

    eligibleTasks.forEach((q, idx) => {
      const bp = Math.max(25, Number(q.basePoints) || 100);
      const rawClaims = rawByTask[q.id] || 0;
      const mult = confidence > 0
        ? Math.max(preset.minMult, Math.min(preset.maxMult, rawMults[idx] * balanceFactor))
        : 1.0;
      let nextPts = Math.max(25, Math.round((bp * mult) / 25) * 25);
      if (confidence >= 0.5 && nextPts === bp) {
        if (mult >= 1.12) nextPts = bp + 25;
        else if (mult <= 0.85 && bp > 25) nextPts = Math.max(25, bp - 25);
      }
      // Rounding to 25 must not break the limits of the chosen strength
      const highest = Math.max(bp, Math.floor((bp * preset.maxMult) / 25 + 1e-9) * 25);
      const lowest = Math.min(bp, Math.max(25, Math.ceil((bp * preset.minMult) / 25 - 1e-9) * 25));
      nextPts = Math.min(highest, Math.max(lowest, nextPts));
      const delta = nextPts - bp;
      finalPool += nextPts * cadences[idx];
      const item = {
        taskId: q.id,
        icon: q.icon || '⭐',
        title: q.title || q.titleEn || q.id,
        titleEn: q.titleEn || q.title || q.id,
        basePoints: bp,
        points: nextPts,
        delta,
        cadence: cadences[idx],
        mult: Number(mult.toFixed(2)),
        rawClaims,
        maxRawClaims,
        ratio: Number(ratios[idx].toFixed(2))
      };
      overrides[q.id] = { points: nextPts, basePoints: bp, delta, mult: item.mult, rawClaims };
      if (delta > 0) boosted.push(item);
      else if (delta < 0) cooled.push(item);
      else unchanged.push(item);
    });

    boosted.sort((a, b) => b.delta - a.delta || a.rawClaims - b.rawClaims);
    cooled.sort((a, b) => a.delta - b.delta || b.rawClaims - a.rawClaims);

    const poolDeltaPct = basePool > 0 ? Math.round(((finalPool - basePool) / basePool) * 100) : 0;
    const newestClaimTs = claims.length ? claims[0].ts : 0;

    return {
      kidId, mode, strength, lookbackLimit, analyzedCount, totalAvailable, newestClaimTs,
      confidence: Number(confidence.toFixed(2)),
      basePool: Math.round(basePool),
      proposedPool: Math.round(finalPool),
      poolDeltaPct, boosted, cooled, unchanged,
      changedCount: boosted.length + cooled.length,
      newCount: (state.tasks || []).filter(q => q && q.enabled !== false && isNewTask(q)).length,
      overrides
    };
  }

  function getAppliedAdaptiveRecord(kidId) {
    const cfg = getAdaptiveEngineConfig();
    if (!cfg.enabled) return null;
    const id = getAdaptiveKidId(kidId);
    return (cfg.appliedByKid && cfg.appliedByKid[id]) || null;
  }

  // The proposal against the prices in force now: what approving it would really change.
  // It is always worked out from the base price, so approving twice never adds up.
  function compareWithLive(proposal, applied) {
    const overrides = (applied && applied.overrides) || {};
    const items = [...proposal.boosted, ...proposal.cooled, ...proposal.unchanged].map((item) => {
      const cur = overrides[item.taskId];
      return { ...item, current: cur && Number(cur.basePoints) === item.basePoints ? Number(cur.points) || item.basePoints : item.basePoints };
    });
    const step = (x) => Math.abs(x.points - x.current);
    return {
      up: items.filter((x) => x.points > x.current).sort((a, b) => step(b) - step(a)),
      down: items.filter((x) => x.points < x.current).sort((a, b) => step(b) - step(a)),
      same: items.filter((x) => x.points === x.current)
    };
  }

  function hasPendingAdaptiveUpdates(kidId) {
    const cfg = getAdaptiveEngineConfig();
    if (!cfg.enabled) return false;
    const id = getAdaptiveKidId(kidId);
    const applied = getAppliedAdaptiveRecord(id);
    const proposal = computeAdaptiveProposal({ kidId: id });
    if (proposal.analyzedCount === 0) return false;
    if (!applied) return proposal.changedCount > 0;
    if (proposal.newestClaimTs <= (Number(applied.appliedAt) || 0)) return false;
    const skipped = applied.skipped || {};
    const { up, down } = compareWithLive(proposal, applied);
    return [...up, ...down].some((x) => skipped[x.taskId] !== x.points);
  }

  function getAdaptiveTaskInfo(q, kidId) {
    const bp = Number(q && q.basePoints) || 0;
    if (!q || q.isHomeworkLadder) {
      const pts = q && q.isHomeworkLadder && typeof getHomeworkTier === 'function'
        ? getHomeworkTier((() => { const d = new Date().getDay(); return d >= 1 && d <= 4 ? d : 4; })()).pts
        : bp;
      return { active: false, basePoints: bp, livePoints: pts, delta: 0, mult: 1, rawClaims: null };
    }
    const applied = getAppliedAdaptiveRecord(kidId);
    if (!applied || !applied.overrides || !applied.overrides[q.id]) {
      return { active: false, basePoints: bp, livePoints: bp, delta: 0, mult: 1, rawClaims: null };
    }
    const ov = applied.overrides[q.id];
    // A parent changed the base price after this adjustment was approved: the new price wins
    if (Number(ov.basePoints) !== Math.max(25, bp)) {
      return { active: false, basePoints: bp, livePoints: bp, delta: 0, mult: 1, rawClaims: null };
    }
    const live = Math.max(25, Number(ov.points) || bp);
    return {
      active: live !== bp,
      basePoints: bp,
      livePoints: live,
      delta: live - bp,
      mult: Number(ov.mult) || 1,
      rawClaims: ov.rawClaims !== undefined ? ov.rawClaims : null
    };
  }

  // Export core API globally
  window.getAdaptiveEngineConfig = getAdaptiveEngineConfig;
  window.getAdaptiveKidId = getAdaptiveKidId;
  window.getAdaptiveEligibleClaims = getAdaptiveEligibleClaims;
  window.computeAdaptiveProposal = computeAdaptiveProposal;
  window.getAppliedAdaptiveRecord = getAppliedAdaptiveRecord;
  window.hasPendingAdaptiveUpdates = hasPendingAdaptiveUpdates;
  window.getAdaptiveTaskInfo = getAdaptiveTaskInfo;

  // Hook getLiveTaskPoints cleanly
  const origGetLiveTaskPoints = window.getLiveTaskPoints;
  window.getLiveTaskPoints = function (q) {
    if (!q) return 0;
    if (q.isHomeworkLadder && typeof origGetLiveTaskPoints === 'function') {
      return origGetLiveTaskPoints(q);
    }
    return applyRepeat(q, getAdaptiveTaskInfo(q).livePoints);
  };

  // Hook Firebase pushToCloud / pullFromCloud + Realtime SSE so parent changes reflect on child immediately
  function isParentClient() {
    return (window.CAASI_APP_EDITION === 'parent') || (typeof state !== 'undefined' && state && state.mode === 'parent');
  }

  function normalizeRemoteAdaptive(remoteCfg) {
    const norm = Object.assign(defaultAdaptiveConfig(), (remoteCfg && typeof remoteCfg === 'object') ? remoteCfg : {});
    if (!norm.appliedByKid || typeof norm.appliedByKid !== 'object') norm.appliedByKid = {};
    return norm;
  }

  function applyRemoteAdaptiveConfig(remoteCfg, force = false) {
    if (!remoteCfg || typeof remoteCfg !== 'object') return false;
    const current = getAdaptiveEngineConfig();
    const norm = normalizeRemoteAdaptive(remoteCfg);
    const localTs = Number(current.updatedAt) || 0;
    const remoteTs = Number(norm.updatedAt) || 0;
    const changedContent = JSON.stringify(norm) !== JSON.stringify(current);
    // Child device never edits adaptiveEngine; treat cloud config as authoritative (immune to clock skew)
    const shouldApply = isParentClient()
      ? ((force && changedContent) || remoteTs > localTs)
      : changedContent;
    if (!shouldApply) return false;
    state.adaptiveEngine = norm;
    try {
      if (typeof STORAGE_KEY !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      else if (typeof saveState === 'function') saveState(false);
    } catch (e) {}
    if (typeof isUserInteractingWithUI === 'function' && isUserInteractingWithUI()) {
      window.__caasiPendingRender = true;
    } else if (typeof renderShell === 'function') {
      window.__caasiPendingRender = false;
      renderShell();
    }
    return true;
  }

  async function pullAdaptiveConfigFromCloud(force = false) {
    try {
      if (typeof getCloudBaseParts !== 'function') return false;
      const parts = getCloudBaseParts();
      if (!parts) return false;
      const r = await fetch(`${parts.base}/starquest_families/${parts.code}/adaptiveEngine.json`, { cache: 'no-store' });
      if (!r.ok) return false;
      const remoteCfg = await r.json();
      return applyRemoteAdaptiveConfig(remoteCfg, force);
    } catch (e) {
      return false;
    }
  }

  window.pullAdaptiveConfigFromCloud = pullAdaptiveConfigFromCloud;

  // Firebase RTDB REST SSE live stream for instant (<1s) adaptive sync to child devices
  let adaptiveSSE = null;
  let adaptiveSSEKey = '';
  function ensureAdaptiveRealtimeStream() {
    try {
      if (typeof EventSource === 'undefined' || typeof getCloudBaseParts !== 'function') return;
      const parts = getCloudBaseParts();
      if (!parts) {
        if (adaptiveSSE) { adaptiveSSE.close(); adaptiveSSE = null; adaptiveSSEKey = ''; }
        return;
      }
      const key = `${parts.base}|${parts.code}`;
      if (adaptiveSSE && adaptiveSSEKey === key && adaptiveSSE.readyState !== 2) return;
      if (adaptiveSSE) { try { adaptiveSSE.close(); } catch (e) {} adaptiveSSE = null; }
      adaptiveSSEKey = key;
      const url = `${parts.base}/starquest_families/${parts.code}/adaptiveEngine.json`;
      const es = new EventSource(url);
      adaptiveSSE = es;
      const handleStreamEvent = (ev) => {
        try {
          if (!ev || !ev.data) return;
          const payload = JSON.parse(ev.data);
          if (payload && payload.path === '/' && payload.data && typeof payload.data === 'object') {
            applyRemoteAdaptiveConfig(payload.data);
          } else {
            pullAdaptiveConfigFromCloud();
          }
        } catch (e) {}
      };
      es.addEventListener('put', handleStreamEvent);
      es.addEventListener('patch', handleStreamEvent);
      es.onerror = () => {
        // EventSource auto-reconnects; 5s pullFromCloud remains active as fallback
      };
    } catch (e) {}
  }

  if (typeof window.pushToCloud === 'function') {
    const origPushToCloud = window.pushToCloud;
    window.pushToCloud = async function (silent = true, forceOverwrite = false, scope = 'all') {
      const shouldPushAdaptive = (scope === 'config' || scope === 'all' || !scope) && isParentClient();
      const pushAdaptivePromise = (async () => {
        if (!shouldPushAdaptive || typeof getCloudBaseParts !== 'function') return;
        try {
          const parts = getCloudBaseParts();
          if (!parts) return;
          const url = `${parts.base}/starquest_families/${parts.code}/adaptiveEngine.json`;
          const local = getAdaptiveEngineConfig();
          if (!Number(local.updatedAt)) return;
          // Config saves that have nothing to do with this engine must not undo another parent's change
          const remoteRes = await fetch(url, { cache: 'no-store' });
          if (!remoteRes.ok) return;
          const remote = await remoteRes.json();
          if (remote && Number(remote.updatedAt) >= Number(local.updatedAt)) return;
          await fetch(url, {
            method: 'PUT',
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(getAdaptiveEngineConfig())
          });
        } catch (e) {}
      })();
      const [ok] = await Promise.all([
        origPushToCloud.apply(this, arguments),
        pushAdaptivePromise
      ]);
      return ok;
    };
  }

  if (typeof window.pullFromCloud === 'function') {
    const origPullFromCloud = window.pullFromCloud;
    window.pullFromCloud = async function (silent = true, force = false) {
      ensureAdaptiveRealtimeStream();
      const [res] = await Promise.all([
        origPullFromCloud.apply(this, arguments),
        pullAdaptiveConfigFromCloud(force)
      ]);
      return res;
    };
  }

  // Pull immediately on module boot & foreground return (caasi-ui.js initial pull ran before this script loaded)
  setTimeout(() => {
    pullAdaptiveConfigFromCloud();
    ensureAdaptiveRealtimeStream();
  }, 60);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      pullAdaptiveConfigFromCloud();
      ensureAdaptiveRealtimeStream();
    }
  });

  // Enhance Kid Quest list with boost badge when adaptive boosts a task
  if (typeof window.renderChildQuests === 'function') {
    const origRenderChildQuests = window.renderChildQuests;
    window.renderChildQuests = function (container) {
      const r = origRenderChildQuests.apply(this, arguments);
      try {
        if (!container || !getAdaptiveEngineConfig().enabled) return r;
        container.querySelectorAll('[data-open-submit]').forEach(el => {
          const tid = el.getAttribute('data-open-submit');
          if (!tid || el.tagName === 'BUTTON') return;
          const q = (state.tasks || []).find(x => x.id === tid);
          if (!q) return;
          const info = getAdaptiveTaskInfo(q);
          if (!info.active || info.delta <= 0 || getRepeatInfo(q).mult < 1) return;
          const ptsSpan = el.querySelector('.tabular-nums');
          if (ptsSpan && !el.querySelector('.caasi-adaptive-boost-pill')) {
            const pill = document.createElement('span');
            pill.className = 'caasi-adaptive-boost-pill text-[11px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
            pill.textContent = `🔥 +${info.delta}`;
            ptsSpan.insertAdjacentElement('afterend', pill);
          }
        });
      } catch (e) {}
      return r;
    };
  }

  // Patch Child Today Review (Check-in) displayed points, badges, footer total, and batch submit values
  if (typeof window.renderChildTodayReview === 'function') {
    const origRenderReview = window.renderChildTodayReview;
    window.renderChildTodayReview = function (container) {
      const r = origRenderReview.apply(this, arguments);
      try {
        if (!container || !getAdaptiveEngineConfig().enabled) return r;
        const lang = typeof activeLang === 'function' ? activeLang() : 'zh';
        const dailyTasks = (state.tasks || []).filter(q => {
          if (!q || !q.enabled) return false;
          const cap = typeof getTaskCap === 'function' ? getTaskCap(q) : { period: 'none', max: 0 };
          return cap.period === 'day' || cap.period === 'none';
        });
        const listWrap = container.querySelector('.space-y-2');
        const rowBtns = listWrap ? Array.from(listWrap.querySelectorAll('button')) : [];
        rowBtns.forEach((btn, idx) => {
          const tid = btn.getAttribute('data-review-toggle');
          const q = tid
            ? (state.tasks || []).find(x => x.id === tid)
            : dailyTasks[idx];
          if (!q) return;
          const info = getAdaptiveTaskInfo(q);
          if (!info.active || getRepeatInfo(q).mult < 1) return;
          const firstPts = btn.querySelector('.text-muted span');
          if (firstPts && typeof cCoinImg === 'function') {
            const badge = info.delta > 0
              ? ` <span class="caasi-adaptive-boost-pill text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">🔥 +${info.delta}</span>`
              : '';
            firstPts.innerHTML = `${info.livePoints} ${cCoinImg('w-3.5 h-3.5')}${badge}`;
          }
        });
        // Update bottom total points to sum live adaptive points
        const sel = window.__todayReviewSelected || new Set();
        const selectedTasks = dailyTasks.filter(q => sel.has(q.id));
        const liveTotal = selectedTasks.reduce((sum, q) => sum + (Number(window.getLiveTaskPoints(q)) || 0), 0);
        const submitBtn = container.querySelector('[data-submit-today-review]');
        const footerBar = submitBtn && submitBtn.parentElement;
        const summaryEl = footerBar && footerBar.querySelector('.text-muted');
        if (summaryEl && typeof cCoinImg === 'function') {
          summaryEl.innerHTML = `${lang === 'en' ? `${selectedTasks.length} selected · +${liveTotal}` : `已选 ${selectedTasks.length} 项 · +${liveTotal}`} ${cCoinImg('w-3.5 h-3.5')}`;
        }
      } catch (e) {}
      return r;
    };
  }

  /* ===== Parent UI: Control Card + 50-Request Prompt + Visual Review Modal ===== */
  function renderAdaptiveEngineCard(lang) {
    const cfg = getAdaptiveEngineConfig();
    const kidId = getAdaptiveKidId();
    const applied = getAppliedAdaptiveRecord(kidId);
    const hasPending = hasPendingAdaptiveUpdates(kidId);
    const preset = ADAPTIVE_STRENGTH_PRESETS[cfg.strength] || ADAPTIVE_STRENGTH_PRESETS.balanced;

    let upCnt = 0, downCnt = 0;
    if (applied && applied.overrides) {
      Object.values(applied.overrides).forEach(ov => {
        if (ov.delta > 0) upCnt++;
        else if (ov.delta < 0) downCnt++;
      });
    }
    const modeTag = cfg.mode === 'forward'
      ? (lang === 'en' ? 'Forward' : '从开启起')
      : (lang === 'en' ? 'Past 50' : '回溯50次');

    return `
      <div id="caasi-adaptive-card" class="pop-card p-3.5 sm:p-4 space-y-2.5" style="${cfg.enabled ? 'border-color:rgba(37,99,235,0.35);' : ''}">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0" style="${cfg.enabled ? 'background:rgba(37,99,235,0.12);' : 'background:var(--surface-alt);'}">⚡</div>
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-sm font-bold truncate">Adaptive Engine</span>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${cfg.enabled ? 'bg-blue-500/15 text-blue-600 dark:text-blue-300' : 'surface-alt text-muted'}">${cfg.enabled ? `ON · ${modeTag}` : (lang === 'en' ? 'OFF · Default' : 'OFF · 默认分值')}</span>
              </div>
              ${cfg.enabled ? `
                <div class="flex items-center gap-1.5 mt-1 flex-wrap text-xs tabular-nums">
                  ${applied ? `
                    <span class="px-1.5 py-0.5 rounded-md font-semibold" style="background:rgba(16,185,129,0.13);color:#059669;">🔥 ↑${upCnt}</span>
                    <span class="px-1.5 py-0.5 rounded-md font-semibold" style="background:rgba(245,158,11,0.14);color:#d97706;">❄️ ↓${downCnt}</span>
                    <span class="text-muted">· ${lang === 'en' ? preset.labelEn : preset.labelZh}</span>
                  ` : `
                    <span class="text-muted">⏳ ${lang === 'en' ? 'Waiting for new claims' : '等待新申请记录'}</span>
                  `}
                </div>
              ` : ''}
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            ${cfg.enabled ? `
              <button type="button" data-open-adaptive-review class="btn-3d ${hasPending ? 'btn-blue' : 'btn-white'} px-2.5 h-8 text-xs font-semibold relative flex items-center gap-1">
                ${hasPending ? '<span class="w-2 h-2 rounded-full bg-amber-300 inline-block"></span>' : ''}
                <span>📊 ${lang === 'en' ? 'Review' : '审核调分'}</span>
              </button>
            ` : ''}
            <button type="button" data-toggle-adaptive role="switch" aria-checked="${cfg.enabled ? 'true' : 'false'}" class="btn-3d ${cfg.enabled ? 'btn-green' : 'btn-white'} px-3 h-8 text-xs font-bold">
              ${cfg.enabled ? (lang === 'en' ? 'ON' : '已开') : (lang === 'en' ? 'OFF' : '开启')}
            </button>
          </div>
        </div>
        <p class="text-xs text-muted">${lang === 'en' ? '🔁 Always on for health tasks: 2nd time in a day pays half, 3rd and later a quarter. Each recent day it was done takes off 5% (up to 30%).' : '🔁 吃饭类任务一直自动递减：同一任务当天第 2 次半价，第 3 次起 1/4；最近 6 天每做过一天再少 5%（最多少 30%）。'}</p>
      </div>
    `;
  }

  function openAdaptiveEnablePrompt() {
    const lang = typeof activeLang === 'function' ? activeLang() : 'zh';
    const kidId = getAdaptiveKidId();
    const availCount = getAdaptiveEligibleClaims(kidId, { mode: 'retroactive', lookbackLimit: 50 }).claims.length;

    let dlg = document.getElementById('adaptive-enable-prompt-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'adaptive-enable-prompt-dialog';
      dlg.className = 'p-0 rounded-3xl shadow-2xl border max-w-md w-[92vw] backdrop:bg-black/55';
      dlg.style.setProperty('background', 'var(--surface)', 'important'); // the parent style sheet makes dialogs transparent
      dlg.style.color = 'var(--ink)';
      dlg.style.borderColor = 'var(--border)';
      document.body.appendChild(dlg);
    }

    dlg.innerHTML = `
      <div class="p-5 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-10 h-10 rounded-2xl flex items-center justify-center text-xl" style="background:rgba(37,99,235,0.12);">⚡</span>
            <div>
              <h3 class="text-base font-bold">${lang === 'en' ? 'Turn On Adaptive Engine' : '开启 Adaptive Engine'}</h3>
              <div class="text-xs text-muted tabular-nums">📊 ${lang === 'en' ? `${availCount} / 50 recent requests available` : `当前可回溯 ${availCount} / 50 次申请`}</div>
            </div>
          </div>
          <button type="button" id="adaptive-prompt-close" class="btn-3d btn-white w-8 h-8 text-xs">✕</button>
        </div>

        <div class="p-3.5 rounded-2xl surface-alt border text-center space-y-2">
          <div class="flex items-center justify-center gap-2 text-lg">
            <span>📋</span><span class="text-muted text-sm font-bold">×50</span><span class="text-muted">→</span><span>⚖️</span><span class="text-muted">→</span><span>👀</span>
          </div>
          <div class="text-sm font-bold">${lang === 'en' ? 'Analyze past 50 task requests?' : '是否回溯分析过去 50 次任务申请？'}</div>
        </div>

        <div class="grid grid-cols-1 gap-2.5">
          <button type="button" id="adaptive-choice-yes" class="btn-3d btn-blue p-3.5 rounded-2xl text-left flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="text-xl shrink-0">⏪</span>
              <div class="min-w-0">
                <div class="text-sm font-bold">${lang === 'en' ? 'Yes · Analyze Past 50' : '是 · 回溯过去 50 次'}</div>
                <div class="text-xs opacity-85">${lang === 'en' ? 'Preview visually before applying' : '先看可视化调分表，确认后再执行'}</div>
              </div>
            </div>
            <span class="text-base shrink-0">→</span>
          </button>

          <button type="button" id="adaptive-choice-no" class="btn-3d btn-white p-3.5 rounded-2xl text-left flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="text-xl shrink-0">🆕</span>
              <div class="min-w-0">
                <div class="text-sm font-bold">${lang === 'en' ? 'No · Start Fresh From Now' : '否 · 不回溯，从现在开始'}</div>
                <div class="text-xs text-muted">${lang === 'en' ? 'Track only new claims after turning on' : '仅根据开启后的新任务申请进行分析'}</div>
              </div>
            </div>
            <span class="text-base text-muted shrink-0">→</span>
          </button>
        </div>
      </div>
    `;

    dlg.querySelector('#adaptive-prompt-close').onclick = () => dlg.close();
    dlg.querySelector('#adaptive-choice-yes').onclick = () => {
      dlg.close();
      openAdaptiveReviewModal({ mode: 'retroactive', isInitialEnable: true });
    };
    dlg.querySelector('#adaptive-choice-no').onclick = () => {
      const cfg = getAdaptiveEngineConfig();
      cfg.enabled = true;
      cfg.mode = 'forward';
      cfg.startedAt = Date.now();
      touchAdaptiveConfig(cfg);
      if (cfg.appliedByKid && cfg.appliedByKid[kidId]) delete cfg.appliedByKid[kidId];
      if (typeof saveState === 'function') saveState(true, false, 'config');
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      dlg.close();
      if (typeof showToast === 'function') showToast(lang === 'en' ? 'Adaptive Engine ON (tracking from now)' : '智能调分已开启 · 将从现在的新申请开始分析', 'ok');
      if (typeof renderShell === 'function') renderShell();
    };

    dlg.showModal();
  }

  function openAdaptiveReviewModal(opts = {}) {
    const lang = typeof activeLang === 'function' ? activeLang() : 'zh';
    const cfg = getAdaptiveEngineConfig();
    const kidId = getAdaptiveKidId();
    const kid = (state.kids || []).find(k => k.id === kidId) || { name: 'Caasi', avatar: '🦁' };
    const mode = opts.mode || cfg.mode || 'retroactive';
    const isInitialEnable = !!opts.isInitialEnable;
    let activeStrength = opts.strength || cfg.strength || 'balanced';
    const applied = isInitialEnable ? null : getAppliedAdaptiveRecord(kidId);
    const picked = new Map(); // task id -> ticked by hand; otherwise ticked, unless this very price was turned down before
    const isPicked = (x) => picked.get(x.taskId) ?? !(applied && applied.skipped && applied.skipped[x.taskId] === x.points);

    let dlg = document.getElementById('adaptive-review-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'adaptive-review-dialog';
      dlg.className = 'p-0 rounded-3xl shadow-2xl border max-w-xl w-[95vw] max-h-[88vh] overflow-hidden backdrop:bg-black/60';
      dlg.style.setProperty('background', 'var(--surface)', 'important'); // the parent style sheet makes dialogs transparent
      dlg.style.color = 'var(--ink)';
      dlg.style.borderColor = 'var(--border)';
      document.body.appendChild(dlg);
    }

    function renderDotMeter(rawClaims, maxClaims, isBoost) {
      const totalDots = 5;
      const filled = rawClaims <= 0 ? 0 : Math.max(1, Math.min(totalDots, Math.round((rawClaims / Math.max(1, maxClaims)) * totalDots)));
      const fillCol = isBoost ? '#10b981' : '#f59e0b';
      let dots = '';
      for (let i = 0; i < totalDots; i++) {
        dots += `<span class="inline-block w-1.5 h-1.5 rounded-full" style="background:${i < filled ? fillCol : 'var(--border)'};"></span>`;
      }
      return `<div class="flex items-center gap-0.5">${dots}<span class="text-[11px] text-muted tabular-nums ml-1">${rawClaims}×</span></div>`;
    }

    function renderReviewBody() {
      const proposal = computeAdaptiveProposal({
        kidId, mode, strength: activeStrength, lookbackLimit: 50,
        startedAt: mode === 'forward' ? (cfg.startedAt || Date.now()) : 0
      });
      const { up, down, same } = compareWithLive(proposal, applied);
      const selectedBoosted = up.filter(isPicked);
      const selectedCooled = down.filter(isPicked);
      const selectedCount = selectedBoosted.length + selectedCooled.length;
      const nothingToDo = Boolean(applied) && proposal.analyzedCount > 0 && !up.length && !down.length;
      const pool = (price) => Math.round((100 * [...up, ...down, ...same].reduce((sum, x) => sum + price(x) * x.cadence, 0)) / (proposal.basePool || 1)) || 100;
      const nowPct = pool(x => x.current), nextPct = pool(x => (isPicked(x) ? x.points : x.current)), poolDelta = nextPct - nowPct;
      const poolBadgeCol = Math.abs(nextPct - 100) <= 6
        ? 'background:rgba(16,185,129,0.14);color:#059669;'
        : 'background:rgba(245,158,11,0.16);color:#d97706;';

      const renderRow = (item, isBoost) => {
        const checked = isPicked(item), change = item.points - item.current;
        const pillStyle = isBoost ? 'background:rgba(16,185,129,0.15);color:#059669;' : 'background:rgba(245,158,11,0.16);color:#d97706;';
        const arrowCol = isBoost ? '#059669' : '#d97706';
        return `
          <label class="flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl border cursor-pointer transition-opacity ${checked ? '' : 'opacity-45'}" style="background:var(--surface-alt);border-color:var(--border);">
            <div class="flex items-center gap-2.5 min-w-0 flex-1">
              <input type="checkbox" data-adaptive-pick="${item.taskId}" ${checked ? 'checked' : ''} class="w-4 h-4 rounded accent-blue-600 shrink-0">
              <div class="w-9 h-9 rounded-xl flex items-center justify-center text-xl shrink-0 border" style="background:var(--surface);border-color:var(--border);">${item.icon}</div>
              <div class="min-w-0 flex-1">
                <div class="text-xs sm:text-sm font-bold leading-snug">${lang === 'en' ? item.titleEn : item.title}</div>
                ${renderDotMeter(item.rawClaims, item.maxRawClaims, isBoost)}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0 tabular-nums">
              <span class="text-xs font-semibold text-muted line-through">${item.current}</span>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true"><path d="M1 6H14M14 6L9.5 1.5M14 6L9.5 10.5" stroke="${arrowCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="text-sm font-extrabold" style="color:var(--ink);">${item.points}</span>
              <span class="text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[42px] text-center" style="${pillStyle}">${isBoost ? '+' : ''}${change}</span>
            </div>
          </label>
        `;
      };

      const scrollTop = dlg.querySelector('.overflow-y-auto')?.scrollTop || 0;
      dlg.innerHTML = `
        <div class="flex flex-col max-h-[88vh]">
          <div class="px-4 py-3.5 border-b flex items-center justify-between gap-2 shrink-0" style="border-color:var(--border);">
            <div class="flex items-center gap-2 min-w-0">
              <span class="text-xl">${kid.avatar || '🦁'}</span>
              <div class="min-w-0">
                <div class="text-sm sm:text-base font-bold truncate">${lang === 'en' ? 'Economy Review' : '调分可视化审核'}</div>
                <div class="text-[11px] text-muted tabular-nums">${kid.name} · ${mode === 'retroactive' ? (lang === 'en' ? 'Past 50' : '回溯50次') : (lang === 'en' ? 'Forward' : '开启后记录')}</div>
              </div>
            </div>
            <div class="oura-seg shrink-0">
              ${['gentle', 'balanced', 'strong'].map(st => {
                const p = ADAPTIVE_STRENGTH_PRESETS[st];
                return `<button type="button" data-review-strength="${st}" class="oura-seg-btn ${activeStrength === st ? 'active' : ''}" style="padding:4px 8px;font-size:11px;">${lang === 'en' ? p.labelEn : p.labelZh}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="p-4 space-y-3.5 overflow-y-auto flex-1">
            <div class="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 p-3 rounded-2xl border text-center" style="background:var(--surface-alt);border-color:var(--border);">
              <div class="p-1.5 rounded-xl" style="background:var(--surface);">
                <div class="text-base">📊</div>
                <div class="text-sm font-extrabold tabular-nums">${proposal.analyzedCount}</div>
                <div class="text-[10px] text-muted">${lang === 'en' ? 'Claims' : '分析次数'}</div>
              </div>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6H14M14 6L10 2M14 6L10 10" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <div class="p-1.5 rounded-xl" style="background:var(--surface);">
                <div class="text-base">⚡</div>
                <div class="text-xs font-extrabold tabular-nums">
                  <span style="color:#059669;">↑${selectedBoosted.length}</span>
                  <span class="opacity-35 mx-0.5">/</span>
                  <span style="color:#d97706;">↓${selectedCooled.length}</span>
                </div>
                <div class="text-[10px] text-muted">${lang === 'en' ? 'Adjust' : '加分/降分'}</div>
              </div>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6H14M14 6L10 2M14 6L10 10" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <div class="p-1.5 rounded-xl" style="background:var(--surface);">
                <div class="text-base">⚖️</div>
                <div class="text-sm font-extrabold tabular-nums" style="${Math.abs(nextPct - 100) <= 6 ? 'color:#059669;' : 'color:#d97706;'}">${poolDelta > 0 ? '+' : ''}${poolDelta}%</div>
                <div class="text-[10px] text-muted">${lang === 'en' ? 'Pool' : '总盘波动'}</div>
              </div>
            </div>

            <div class="p-3 rounded-2xl border space-y-2" style="background:var(--surface-alt);border-color:var(--border);">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold">⚖️ ${lang === 'en' ? 'Coin Economy' : '总分池平衡'}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums" style="${poolBadgeCol}">${nowPct === nextPct ? '' : `${nowPct}% → `}${nextPct}%</span>
              </div>
              <div class="space-y-1">
                <div class="h-2 rounded-full overflow-hidden" style="background:var(--border);">
                  <div class="h-full rounded-full" style="width:${Math.min(100, (nowPct / 130) * 100)}%;background:rgba(148,163,184,0.75);"></div>
                </div>
                <div class="h-2 rounded-full overflow-hidden" style="background:var(--border);">
                  <div class="h-full rounded-full" style="width:${Math.min(100, (nextPct / 130) * 100)}%;background:#2563eb;"></div>
                </div>
              </div>
              ${proposal.newCount ? `<div class="text-xs text-muted">🆕 ${lang === 'en' ? `${proposal.newCount} new tasks keep their set price for the first 7 days` : `${proposal.newCount} 项新任务前 7 天保持原分值`}</div>` : ''}
            </div>

            ${proposal.analyzedCount === 0 ? `
              <div class="p-6 rounded-2xl border text-center space-y-1.5" style="background:var(--surface-alt);border-color:var(--border);">
                <div class="text-3xl">📭</div>
                <div class="text-sm font-bold">${lang === 'en' ? 'No task claims yet' : '暂无可分析的任务记录'}</div>
                <div class="text-xs text-muted">${lang === 'en' ? 'All tasks stay at default points.' : '所有任务保持默认分值不变。'}</div>
              </div>
            ` : `
              ${nothingToDo ? `
                <div id="adaptive-up-to-date" class="p-5 rounded-2xl border text-center space-y-1.5" style="background:var(--surface-alt);border-color:var(--border);">
                  <div class="text-3xl">✅</div>
                  <div class="text-sm font-bold">${lang === 'en' ? 'Prices are up to date' : '已经调好了，现在不用再调'}</div>
                  <div class="text-xs text-muted">${lang === 'en' ? 'Your last adjustment is in force. New suggestions come after more tasks are done, or if you choose another strength above.' : '上次的调整正在生效。等孩子做了更多任务，或在上面换一个力度，才会有新的建议。'}</div>
                </div>
              ` : ''}
              ${up.length ? `
                <div class="space-y-2">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-xs font-extrabold uppercase tracking-wide" style="color:#059669;">🔥 ${lang === 'en' ? (applied ? 'Goes up from now' : 'Boost · Reluctant Tasks') : (applied ? '比现在加分' : '加分激励 · 较少做')}</span>
                    <span class="text-xs font-bold tabular-nums text-muted">${selectedBoosted.length}/${up.length}</span>
                  </div>
                  <div class="space-y-1.5">${up.map(item => renderRow(item, true)).join('')}</div>
                </div>
              ` : ''}

              ${down.length ? `
                <div class="space-y-2">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-xs font-extrabold uppercase tracking-wide" style="color:#d97706;">❄️ ${lang === 'en' ? (applied ? 'Goes down from now' : 'Cool Down · Frequent Tasks') : (applied ? '比现在降分' : '常做降分 · 高频区')}</span>
                    <span class="text-xs font-bold tabular-nums text-muted">${selectedCooled.length}/${down.length}</span>
                  </div>
                  <div class="space-y-1.5">${down.map(item => renderRow(item, false)).join('')}</div>
                </div>
              ` : ''}

              ${same.length ? `
                <details ${nothingToDo ? 'open' : ''} class="rounded-2xl border px-3 py-2" style="background:var(--surface-alt);border-color:var(--border);">
                  <summary class="cursor-pointer list-none flex items-center justify-between text-xs font-semibold text-muted select-none">
                    <span>✓ ${lang === 'en' ? (applied ? `${same.length} tasks keep their current price` : `${same.length} tasks unchanged`) : (applied ? `${same.length} 项保持现在的分值` : `其余 ${same.length} 项保持原分值`)}</span>
                    <span>▾</span>
                  </summary>
                  <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t" style="border-color:var(--border);">
                    ${same.map(u => `<span class="text-[11px] px-2 py-0.5 rounded-lg border tabular-nums" style="background:var(--surface);border-color:var(--border);">${u.icon} ${lang === 'en' ? u.titleEn : u.title} · ${u.current === u.basePoints ? '' : `<s class="opacity-50">${u.basePoints}</s> `}${u.current}</span>`).join('')}
                  </div>
                </details>
              ` : ''}
            `}
          </div>

          <div class="px-4 py-3 border-t flex items-center justify-between gap-2.5 shrink-0" style="border-color:var(--border);background:var(--surface);">
            <button type="button" id="adaptive-review-reject" class="btn-3d btn-white flex-1 py-2.5 text-sm font-bold">${nothingToDo ? (lang === 'en' ? 'Close' : '关闭') : `✕ ${lang === 'en' ? 'Do Not Apply' : '不执行'}`}</button>
            <button type="button" id="adaptive-review-apply" class="btn-3d btn-green flex-1 py-2.5 text-sm font-bold ${nothingToDo ? 'hidden' : ''}" ${(applied ? selectedCount === 0 && up.length + down.length === 0 : proposal.analyzedCount === 0) && !isInitialEnable ? 'disabled' : ''}>✓ ${lang === 'en' ? `Apply (${selectedCount})` : `确定执行 (${selectedCount}项)`}</button>
          </div>
        </div>
      `;

      dlg.querySelector('.overflow-y-auto').scrollTop = scrollTop;

      dlg.querySelectorAll('[data-review-strength]').forEach(btn => {
        btn.onclick = () => {
          activeStrength = btn.getAttribute('data-review-strength');
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          renderReviewBody();
        };
      });
      dlg.querySelectorAll('[data-adaptive-pick]').forEach(cb => {
        cb.onchange = () => {
          const tid = cb.getAttribute('data-adaptive-pick');
          picked.set(tid, cb.checked);
          renderReviewBody();
        };
      });
      dlg.querySelector('#adaptive-review-reject').onclick = () => {
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        dlg.close();
        if (!nothingToDo && typeof showToast === 'function') showToast(lang === 'en' ? 'No changes applied' : '已取消，未执行任何调分', 'info');
        if (typeof renderShell === 'function') renderShell();
      };
      dlg.querySelector('#adaptive-review-apply').onclick = () => {
        const cfg = getAdaptiveEngineConfig(); // may have been replaced by a sync while the dialog was open
        // Whatever is not ticked keeps the price it has now
        const finalOverrides = Object.assign({}, applied && applied.overrides);
        const skipped = {};
        [...up, ...down].forEach(item => {
          if (isPicked(item)) {
            if (item.points === item.basePoints) delete finalOverrides[item.taskId];
            else finalOverrides[item.taskId] = {
              points: item.points, basePoints: item.basePoints,
              delta: item.delta, mult: item.mult, rawClaims: item.rawClaims
            };
          } else skipped[item.taskId] = item.points;
        });
        cfg.enabled = true;
        cfg.mode = mode;
        cfg.strength = activeStrength;
        if (!cfg.startedAt || isInitialEnable) cfg.startedAt = Date.now();
        touchAdaptiveConfig(cfg);
        if (!cfg.appliedByKid || typeof cfg.appliedByKid !== 'object') cfg.appliedByKid = {};
        cfg.appliedByKid[kidId] = {
          appliedAt: Date.now(), analyzedCount: proposal.analyzedCount,
          mode, strength: activeStrength, poolDeltaPct: nextPct - 100,
          overrides: finalOverrides, skipped
        };
        if (typeof saveState === 'function') saveState(true, false, 'config');
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        dlg.close();
        if (typeof showToast === 'function') showToast(lang === 'en' ? `Applied ${selectedCount} adaptive adjustments!` : `已执行 ${selectedCount} 项智能调分！`, 'ok');
        if (typeof renderShell === 'function') renderShell();
      };
    }

    renderReviewBody();
    dlg.showModal();
  }

  // Hook Parent Tasks view to inject Adaptive Card + annotate active adaptive rows
  if (typeof window.renderParentTasks === 'function') {
    const origRenderParentTasks = window.renderParentTasks;
    window.renderParentTasks = function (container) {
      const r = origRenderParentTasks.apply(this, arguments);
      try {
        if (!container) return r;
        const lang = typeof activeLang === 'function' ? activeLang() : 'zh';
        const wrapper = container.firstElementChild;
        if (wrapper && !document.getElementById('caasi-adaptive-card')) {
          const temp = document.createElement('div');
          temp.innerHTML = renderAdaptiveEngineCard(lang).trim();
          const cardEl = temp.firstElementChild;
          if (cardEl && wrapper.children.length >= 1) {
            wrapper.children[0].insertAdjacentElement('afterend', cardEl);
          }
        }
        if (getAdaptiveEngineConfig().enabled) {
          container.querySelectorAll('[data-edit-task]').forEach(editBtn => {
            const tid = editBtn.getAttribute('data-edit-task');
            const q = (state.tasks || []).find(x => x.id === tid);
            if (!q) return;
            const ad = getAdaptiveTaskInfo(q);
            if (!ad.active || ad.delta === 0) return;
            const row = editBtn.closest('.p-3, .rounded-2xl');
            const ptsEl = row && row.querySelector('.font-semibold.tabular-nums');
            if (ptsEl && !row.querySelector('.caasi-parent-ad-badge')) {
              const isUp = ad.delta > 0;
              const badgeStyle = isUp ? 'background:rgba(16,185,129,0.14);color:#059669;' : 'background:rgba(245,158,11,0.16);color:#d97706;';
              ptsEl.innerHTML = `<span class="line-through opacity-45 mr-1">${ad.basePoints}</span><span>${ad.livePoints}</span> <span class="caasi-parent-ad-badge text-[11px] font-bold px-1.5 py-0.2 rounded-full" style="${badgeStyle}">${isUp ? '↑+' : '↓'}${ad.delta}</span>`;
            }
          });
        }
      } catch (e) {}
      return r;
    };
  }

  // Delegated click listener for Adaptive Engine controls
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target && e.target.closest && e.target.closest('[data-toggle-adaptive]');
    if (toggleBtn) {
      const cfg = getAdaptiveEngineConfig();
      if (cfg.enabled) {
        cfg.enabled = false;
        touchAdaptiveConfig(cfg);
        if (typeof saveState === 'function') saveState(true, false, 'config');
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        if (typeof showToast === 'function') {
          showToast((typeof activeLang === 'function' && activeLang() === 'en') ? 'Adaptive Engine OFF · Reverted to default points' : '智能调分已关闭 · 已恢复默认分值', 'info');
        }
        if (typeof renderShell === 'function') renderShell();
      } else {
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        openAdaptiveEnablePrompt();
      }
      return;
    }

    const reviewBtn = e.target && e.target.closest && e.target.closest('[data-open-adaptive-review]');
    if (reviewBtn) {
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      openAdaptiveReviewModal({ isInitialEnable: false });
      return;
    }
  });
})();
