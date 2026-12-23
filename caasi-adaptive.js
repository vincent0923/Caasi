'use strict';
/* =========================================================
   CAASI ADAPTIVE ENGINE (v54)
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

  function getAdaptiveEligibleClaims(kidId, opts = {}) {
    const cfg = getAdaptiveEngineConfig();
    const mode = opts.mode || cfg.mode || 'retroactive';
    const lookbackLimit = Math.max(5, Number(opts.lookbackLimit || cfg.lookbackLimit) || 50);
    const startedAt = opts.startedAt !== undefined ? Number(opts.startedAt) || 0 : (Number(cfg.startedAt) || 0);
    const eligibleTaskIds = new Set((state.tasks || []).filter(q => q && q.enabled !== false && !q.isHomeworkLadder).map(q => q.id));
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
    const eligibleTasks = (state.tasks || []).filter(q => q && q.enabled !== false && !q.isHomeworkLadder);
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
      overrides
    };
  }

  function getAppliedAdaptiveRecord(kidId) {
    const cfg = getAdaptiveEngineConfig();
    if (!cfg.enabled) return null;
    const id = getAdaptiveKidId(kidId);
    return (cfg.appliedByKid && cfg.appliedByKid[id]) || null;
  }

  function hasPendingAdaptiveUpdates(kidId) {
    const cfg = getAdaptiveEngineConfig();
    if (!cfg.enabled) return false;
    const id = getAdaptiveKidId(kidId);
    const applied = getAppliedAdaptiveRecord(id);
    const proposal = computeAdaptiveProposal({ kidId: id });
    if (proposal.analyzedCount === 0 || proposal.changedCount === 0) return false;
    if (!applied || !applied.overrides) return true;
    if (proposal.newestClaimTs > (Number(applied.appliedAt) || 0)) {
      for (const [tid, ov] of Object.entries(proposal.overrides)) {
        const cur = applied.overrides[tid];
        if (!cur || cur.points !== ov.points) return true;
      }
    }
    return false;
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

  function clearAdaptiveOverrideForTask(taskId) {
    const cfg = getAdaptiveEngineConfig();
    if (!cfg.appliedByKid) return;
    Object.values(cfg.appliedByKid).forEach(rec => {
      if (rec && rec.overrides && rec.overrides[taskId]) delete rec.overrides[taskId];
    });
  }

  // Export core API globally
  window.getAdaptiveEngineConfig = getAdaptiveEngineConfig;
  window.getAdaptiveKidId = getAdaptiveKidId;
  window.getAdaptiveEligibleClaims = getAdaptiveEligibleClaims;
  window.computeAdaptiveProposal = computeAdaptiveProposal;
  window.getAppliedAdaptiveRecord = getAppliedAdaptiveRecord;
  window.hasPendingAdaptiveUpdates = hasPendingAdaptiveUpdates;
  window.getAdaptiveTaskInfo = getAdaptiveTaskInfo;
  window.clearAdaptiveOverrideForTask = clearAdaptiveOverrideForTask;

  // Hook getLiveTaskPoints cleanly
  const origGetLiveTaskPoints = window.getLiveTaskPoints;
  window.getLiveTaskPoints = function (q) {
    if (!q) return 0;
    if (q.isHomeworkLadder && typeof origGetLiveTaskPoints === 'function') {
      return origGetLiveTaskPoints(q);
    }
    return getAdaptiveTaskInfo(q).livePoints;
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
            applyRemoteAdaptiveConfig(payload.data, true);
          } else {
            pullAdaptiveConfigFromCloud(true);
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
    pullAdaptiveConfigFromCloud(true);
    ensureAdaptiveRealtimeStream();
  }, 60);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      pullAdaptiveConfigFromCloud(true);
      ensureAdaptiveRealtimeStream();
    }
  });

  // Hook Kid submission & review flows so live adaptive points apply everywhere
  if (typeof window.openSubmitModal === 'function') {
    const origOpenSubmit = window.openSubmitModal;
    window.openSubmitModal = function (taskId) {
      const r = origOpenSubmit.apply(this, arguments);
      const q = (state.tasks || []).find(x => x.id === taskId);
      const el = document.getElementById('submit-base-pts');
      if (q && el && typeof T === 'function') {
        el.textContent = `${window.getLiveTaskPoints(q)} ${T().ptsUnit}`;
      }
      return r;
    };
  }

  if (typeof window.confirmSubmit === 'function') {
    const origConfirmSubmit = window.confirmSubmit;
    window.confirmSubmit = function () {
      const prevFirstId = state.submissions && state.submissions[0] ? state.submissions[0].id : null;
      const r = origConfirmSubmit.apply(this, arguments);
      const sub = state.submissions && state.submissions[0];
      if (sub && sub.id !== prevFirstId && sub.taskId && sub.taskId !== 'ADHOC') {
        const q = (state.tasks || []).find(x => x.id === sub.taskId);
        if (q && !q.isHomeworkLadder) {
          const live = window.getLiveTaskPoints(q);
          if (sub.basePoints !== live) {
            sub.basePoints = live;
            sub.finalPoints = live;
            if (typeof saveState === 'function') saveState(true, false, 'kid');
          }
        }
      }
      return r;
    };
  }

  if (typeof window.openQuickAwardDialog === 'function') {
    const origQuickAward = window.openQuickAwardDialog;
    window.openQuickAwardDialog = function (taskId) {
      const r = origQuickAward.apply(this, arguments);
      const q = (state.tasks || []).find(x => x.id === taskId);
      if (q && typeof activeApproveContext !== 'undefined' && activeApproveContext && activeApproveContext.mode === 'award') {
        const live = window.getLiveTaskPoints(q);
        activeApproveContext.basePoints = live;
        activeApproveContext.currentPoints = live;
        if (typeof syncApprovePointsUI === 'function') syncApprovePointsUI();
      }
      return r;
    };
  }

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
          if (!info.active || info.delta <= 0) return;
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
          if (!info.active) return;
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

  // Ensure Check-in batch submit records live adaptive points even if live caasi-ui.js used q.basePoints
  let __preReviewSubmitIds = null;
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('[data-submit-today-review]')) {
      __preReviewSubmitIds = new Set((state.submissions || []).map(s => s.id));
    }
  }, true);
  document.addEventListener('click', (e) => {
    if (!__preReviewSubmitIds) return;
    if (!(e.target && e.target.closest && e.target.closest('[data-submit-today-review]'))) return;
    const prevIds = __preReviewSubmitIds;
    __preReviewSubmitIds = null;
    if (!getAdaptiveEngineConfig().enabled) return;
    let patched = false;
    (state.submissions || []).forEach(sub => {
      if (prevIds.has(sub.id)) return;
      const q = (state.tasks || []).find(x => x.id === sub.taskId);
      if (!q || q.isHomeworkLadder) return;
      const live = window.getLiveTaskPoints(q);
      if (sub.basePoints !== live || sub.finalPoints !== live) {
        sub.basePoints = live;
        sub.finalPoints = live;
        patched = true;
      }
    });
    if (patched && typeof saveState === 'function') {
      saveState(true, false, 'kid');
    }
  }, false);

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
      dlg.style.background = 'var(--surface)';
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
      cfg.updatedAt = Date.now();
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
    const excludedIds = new Set();

    let dlg = document.getElementById('adaptive-review-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'adaptive-review-dialog';
      dlg.className = 'p-0 rounded-3xl shadow-2xl border max-w-xl w-[95vw] max-h-[88vh] overflow-hidden backdrop:bg-black/60';
      dlg.style.background = 'var(--surface)';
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
      const assets = typeof window.getManagedRedeemAssets === 'function' ? window.getManagedRedeemAssets() : [];
      const selectedBoosted = proposal.boosted.filter(x => !excludedIds.has(x.taskId));
      const selectedCooled = proposal.cooled.filter(x => !excludedIds.has(x.taskId));
      const selectedCount = selectedBoosted.length + selectedCooled.length;
      const newBarPct = Math.max(70, Math.min(130, 100 + proposal.poolDeltaPct));
      const poolBadgeCol = Math.abs(proposal.poolDeltaPct) <= 6
        ? 'background:rgba(16,185,129,0.14);color:#059669;'
        : 'background:rgba(245,158,11,0.16);color:#d97706;';

      const renderRow = (item, isBoost) => {
        const checked = !excludedIds.has(item.taskId);
        const pillStyle = isBoost ? 'background:rgba(16,185,129,0.15);color:#059669;' : 'background:rgba(245,158,11,0.16);color:#d97706;';
        const arrowCol = isBoost ? '#059669' : '#d97706';
        return `
          <label class="flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl border cursor-pointer transition-opacity ${checked ? '' : 'opacity-45'}" style="background:var(--surface-alt);border-color:var(--border);">
            <div class="flex items-center gap-2.5 min-w-0 flex-1">
              <input type="checkbox" data-review-toggle="${item.taskId}" ${checked ? 'checked' : ''} class="w-4 h-4 rounded accent-blue-600 shrink-0">
              <div class="w-9 h-9 rounded-xl flex items-center justify-center text-xl shrink-0 border" style="background:var(--surface);border-color:var(--border);">${item.icon}</div>
              <div class="min-w-0 flex-1">
                <div class="text-xs sm:text-sm font-bold truncate">${lang === 'en' ? item.titleEn : item.title}</div>
                ${renderDotMeter(item.rawClaims, item.maxRawClaims, isBoost)}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0 tabular-nums">
              <span class="text-xs font-semibold text-muted line-through">${item.basePoints}</span>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true"><path d="M1 6H14M14 6L9.5 1.5M14 6L9.5 10.5" stroke="${arrowCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="text-sm font-extrabold" style="color:var(--ink);">${item.points}</span>
              <span class="text-[11px] font-bold px-1.5 py-0.5 rounded-full min-w-[42px] text-center" style="${pillStyle}">${isBoost ? '+' : ''}${item.delta}</span>
            </div>
          </label>
        `;
      };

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
                <div class="text-sm font-extrabold tabular-nums" style="${Math.abs(proposal.poolDeltaPct) <= 6 ? 'color:#059669;' : 'color:#d97706;'}">${proposal.poolDeltaPct > 0 ? '+' : ''}${proposal.poolDeltaPct}%</div>
                <div class="text-[10px] text-muted">${lang === 'en' ? 'Pool' : '总盘波动'}</div>
              </div>
            </div>

            <div class="p-3 rounded-2xl border space-y-2" style="background:var(--surface-alt);border-color:var(--border);">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold">⚖️ ${lang === 'en' ? 'Coin Economy' : '总分池平衡'}</span>
                <span class="text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums" style="${poolBadgeCol}">100% → ${newBarPct}%</span>
              </div>
              <div class="space-y-1">
                <div class="h-2 rounded-full overflow-hidden" style="background:var(--border);">
                  <div class="h-full rounded-full" style="width:${Math.min(100, (100 / 130) * 100)}%;background:rgba(148,163,184,0.75);"></div>
                </div>
                <div class="h-2 rounded-full overflow-hidden" style="background:var(--border);">
                  <div class="h-full rounded-full" style="width:${Math.min(100, (newBarPct / 130) * 100)}%;background:#2563eb;"></div>
                </div>
              </div>
              ${assets.length ? `
                <div class="flex flex-wrap items-center gap-1.5 pt-1.5 border-t" style="border-color:var(--border);">
                  <span class="text-[11px] font-bold text-muted">💱 ${lang === 'en' ? 'Rates:' : '汇率:'}</span>
                  ${assets.map(a => `
                    <span class="text-[11px] font-semibold px-2 py-0.5 rounded-lg border tabular-nums" style="background:var(--surface);border-color:var(--border);">
                      ${a.icon || '🎁'} ${a.rate}C = 1${lang === 'en' ? (a.unitEn || a.unit || '') : (a.unitZh || a.unit || '')} <span style="color:#059669;">✓</span>
                    </span>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            ${proposal.analyzedCount === 0 ? `
              <div class="p-6 rounded-2xl border text-center space-y-1.5" style="background:var(--surface-alt);border-color:var(--border);">
                <div class="text-3xl">📭</div>
                <div class="text-sm font-bold">${lang === 'en' ? 'No task claims yet' : '暂无可分析的任务记录'}</div>
                <div class="text-xs text-muted">${lang === 'en' ? 'All tasks stay at default points.' : '所有任务保持默认分值不变。'}</div>
              </div>
            ` : `
              ${proposal.boosted.length ? `
                <div class="space-y-2">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-xs font-extrabold uppercase tracking-wide" style="color:#059669;">🔥 ${lang === 'en' ? 'Boost · Reluctant Tasks' : '加分激励 · 较少做'}</span>
                    <span class="text-xs font-bold tabular-nums text-muted">${selectedBoosted.length}/${proposal.boosted.length}</span>
                  </div>
                  <div class="space-y-1.5">${proposal.boosted.map(item => renderRow(item, true)).join('')}</div>
                </div>
              ` : ''}

              ${proposal.cooled.length ? `
                <div class="space-y-2">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-xs font-extrabold uppercase tracking-wide" style="color:#d97706;">❄️ ${lang === 'en' ? 'Cool Down · Frequent Tasks' : '常做降分 · 高频区'}</span>
                    <span class="text-xs font-bold tabular-nums text-muted">${selectedCooled.length}/${proposal.cooled.length}</span>
                  </div>
                  <div class="space-y-1.5">${proposal.cooled.map(item => renderRow(item, false)).join('')}</div>
                </div>
              ` : ''}

              ${proposal.unchanged.length ? `
                <details class="rounded-2xl border px-3 py-2" style="background:var(--surface-alt);border-color:var(--border);">
                  <summary class="cursor-pointer list-none flex items-center justify-between text-xs font-semibold text-muted select-none">
                    <span>✓ ${lang === 'en' ? `${proposal.unchanged.length} tasks unchanged` : `其余 ${proposal.unchanged.length} 项保持原分值`}</span>
                    <span>▾</span>
                  </summary>
                  <div class="flex flex-wrap gap-1.5 mt-2 pt-2 border-t" style="border-color:var(--border);">
                    ${proposal.unchanged.map(u => `<span class="text-[11px] px-2 py-0.5 rounded-lg border tabular-nums" style="background:var(--surface);border-color:var(--border);">${u.icon} ${lang === 'en' ? u.titleEn : u.title} · ${u.basePoints}</span>`).join('')}
                  </div>
                </details>
              ` : ''}
            `}
          </div>

          <div class="px-4 py-3 border-t flex items-center justify-between gap-2.5 shrink-0" style="border-color:var(--border);background:var(--surface);">
            <button type="button" id="adaptive-review-reject" class="btn-3d btn-white flex-1 py-2.5 text-sm font-bold">✕ ${lang === 'en' ? 'Do Not Apply' : '不执行'}</button>
            <button type="button" id="adaptive-review-apply" class="btn-3d btn-green flex-1 py-2.5 text-sm font-bold" ${proposal.analyzedCount === 0 && !isInitialEnable ? 'disabled' : ''}>✓ ${lang === 'en' ? `Apply (${selectedCount})` : `确定执行 (${selectedCount}项)`}</button>
          </div>
        </div>
      `;

      dlg.querySelectorAll('[data-review-strength]').forEach(btn => {
        btn.onclick = () => {
          activeStrength = btn.getAttribute('data-review-strength');
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          renderReviewBody();
        };
      });
      dlg.querySelectorAll('[data-review-toggle]').forEach(cb => {
        cb.onchange = () => {
          const tid = cb.getAttribute('data-review-toggle');
          if (cb.checked) excludedIds.delete(tid);
          else excludedIds.add(tid);
          renderReviewBody();
        };
      });
      dlg.querySelector('#adaptive-review-reject').onclick = () => {
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        dlg.close();
        if (typeof showToast === 'function') showToast(lang === 'en' ? 'No changes applied' : '已取消，未执行任何调分', 'info');
        if (typeof renderShell === 'function') renderShell();
      };
      dlg.querySelector('#adaptive-review-apply').onclick = () => {
        const finalOverrides = {};
        [...proposal.boosted, ...proposal.cooled].forEach(item => {
          if (!excludedIds.has(item.taskId)) {
            finalOverrides[item.taskId] = {
              points: item.points, basePoints: item.basePoints,
              delta: item.delta, mult: item.mult, rawClaims: item.rawClaims
            };
          }
        });
        cfg.enabled = true;
        cfg.mode = mode;
        cfg.strength = activeStrength;
        if (!cfg.startedAt || isInitialEnable) cfg.startedAt = Date.now();
        cfg.updatedAt = Date.now();
        if (!cfg.appliedByKid || typeof cfg.appliedByKid !== 'object') cfg.appliedByKid = {};
        cfg.appliedByKid[kidId] = {
          appliedAt: Date.now(), analyzedCount: proposal.analyzedCount,
          mode, strength: activeStrength, poolDeltaPct: proposal.poolDeltaPct,
          overrides: finalOverrides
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

  // Hook Parent Quick Award to display live points
  if (typeof window.renderParentQuickAward === 'function') {
    const origRenderQA = window.renderParentQuickAward;
    window.renderParentQuickAward = function (container) {
      const r = origRenderQA.apply(this, arguments);
      try {
        if (!container || !getAdaptiveEngineConfig().enabled) return r;
        container.querySelectorAll('[data-quick-award]').forEach(btn => {
          const tid = btn.getAttribute('data-quick-award');
          const q = (state.tasks || []).find(x => x.id === tid);
          if (!q) return;
          const card = btn.closest('.rounded-xl');
          const ptsEl = card && card.querySelector('.tabular-nums');
          if (ptsEl) ptsEl.textContent = `+${window.getLiveTaskPoints(q)}`;
        });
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
        cfg.updatedAt = Date.now();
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

    const quickPtsBtn = e.target && e.target.closest && e.target.closest('[data-quick-pts]');
    if (quickPtsBtn) {
      const tid = quickPtsBtn.getAttribute('data-quick-pts');
      if (tid) clearAdaptiveOverrideForTask(tid);
    }
  });
})();
