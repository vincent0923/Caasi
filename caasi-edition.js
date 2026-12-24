/* Caasi v41: Dual-Edition Controller, iPad Portrait & iOS Safe-Area Fixes,
   App-Icon Version Refresh (PWA + Firebase), Bilingual Ledger Localization,
   Parent Task Claim Cap Manager (Daily / Every-N-Days / Weekly),
   Weekday 9:30 / Weekend 10:30 Bedtime, AM/PM Brush Teeth (50 pts),
   Full Firebase Task Sync, and Unified Parent Approval Queue */
(function () {
  if (window.__CAASI_EDITION_LOADED__) return;
  window.__CAASI_EDITION_LOADED__ = true;
  const APP_VER = 'v61';
  const EDITION = window.CAASI_APP_EDITION || 'kid';
  const IS_PARENT_APP = EDITION === 'parent';
  const IS_KID_APP = EDITION === 'kid';
  const DEFAULT_FIREBASE_URL = 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app';

  const DEFAULT_ZONES_SNAPSHOT = (typeof QUEST_ZONES !== 'undefined' && Array.isArray(QUEST_ZONES))
    ? QUEST_ZONES.map(z => ({ id: z.id, icon: z.icon, labelZh: z.labelZh, labelEn: z.labelEn }))
    : [];

  window.getManagedZones = function () {
    const custom = [state.zones, state.profile && state.profile.zones].find(z => Array.isArray(z) && z.length > 0) || DEFAULT_ZONES_SNAPSHOT;
    return custom.map(z => ({
      id: String(z.id || 'zone_' + Date.now()),
      icon: z.icon || '📍',
      labelZh: z.labelZh || z.labelEn || z.id,
      labelEn: z.labelEn || z.labelZh || z.id
    }));
  };

  window.syncManagedZonesToGlobal = function () {
    if (typeof QUEST_ZONES === 'undefined' || !Array.isArray(QUEST_ZONES)) return;
    const zones = window.getManagedZones();
    QUEST_ZONES.splice(0, QUEST_ZONES.length, ...zones);
  };

  // zone '' = a task that belongs to no place (reading, piano ...)
  window.getZoneMeta = function (zId) {
    if (zId === '') return { id: '', icon: '', label: activeLang() === 'en' ? 'No zone' : '不限区域' };
    const zones = window.getManagedZones();
    const z = zones.find(x => x.id === zId) || zones[0] || { id: zId || 'kid_room', icon: '📍', labelZh: zId || '区域', labelEn: zId || 'Zone' };
    const lang = typeof activeLang === 'function' ? activeLang() : 'zh';
    return {
      id: z.id,
      icon: z.icon,
      label: lang === 'en' ? `${z.icon} ${z.labelEn}` : `${z.icon} ${z.labelZh}`
    };
  };

  if (typeof window.openTaskEditor === 'function' && !window.__CAASI_TASK_EDITOR_ZONES_WRAPPED__) {
    window.__CAASI_TASK_EDITOR_ZONES_WRAPPED__ = true;
    const prevOpenTaskEditor = window.openTaskEditor;
    window.openTaskEditor = function (taskId = null) {
      const zSel = document.getElementById('edit-task-zone');
      if (zSel) {
        const zones = window.getManagedZones();
        const en = activeLang() === 'en';
        zSel.innerHTML = `<option value="">${window.getZoneMeta('').label}</option>` + zones.map(z => `<option value="${z.id}">${z.icon} ${en ? z.labelEn : z.labelZh}</option>`).join('');
        [...document.getElementById('edit-task-domain').options].forEach((o) => { const d = QUEST_DOMAINS.find((x) => x.id === o.value); if (d) o.textContent = `${d.icon} ${en ? d.labelEn : d.labelZh}`; });
      }
      const res = prevOpenTaskEditor.call(this, taskId);
      if (!taskId && window.__CAASI_TASK_PREFILL__) {
        const pf = window.__CAASI_TASK_PREFILL__;
        window.__CAASI_TASK_PREFILL__ = null;
        if (pf.zone && document.getElementById('edit-task-zone')) document.getElementById('edit-task-zone').value = pf.zone;
        if (pf.rarity && document.getElementById('edit-task-rarity')) document.getElementById('edit-task-rarity').value = pf.rarity;
        if (pf.domain && document.getElementById('edit-task-domain')) document.getElementById('edit-task-domain').value = pf.domain;
        if (pf.basePoints && document.getElementById('edit-task-points')) document.getElementById('edit-task-points').value = pf.basePoints;
      }
      return res;
    };
  }


  const EXTRA_PRESET_TASKS = [
    {
      id: 'HLT-BRUSH-AM',
      icon: '🪥',
      title: '早上刷牙',
      titleEn: 'Morning Brush Teeth',
      domain: 'active',
      rarity: 'common',
      stars: 1,
      zone: 'kid_room',
      basePoints: 50,
      deadlineType: 'none',
      photoPolicy: 'none',
      enabled: true,
      cap: { period: 'day', max: 1 }
    },
    {
      id: 'HLT-BRUSH-PM',
      icon: '🪥',
      title: '晚上刷牙',
      titleEn: 'Night Brush Teeth',
      domain: 'active',
      rarity: 'common',
      stars: 1,
      zone: 'kid_room',
      basePoints: 50,
      deadlineType: 'none',
      photoPolicy: 'none',
      enabled: true,
      cap: { period: 'day', max: 1 }
    },
    {
      id: 'FIX-FLOOR-TIDY',
      icon: '🧦',
      title: '收拾地上物品（袜子、玩具等）',
      titleEn: 'Pick Up Floor Items (Socks, Toys, etc.)',
      domain: 'housekeeping',
      rarity: 'common',
      stars: 1,
      zone: 'kid_room',
      zones: ['kid_room', 'tv_room', 'hallway'],
      basePoints: 100,
      deadlineType: 'none',
      photoPolicy: 'optional',
      enabled: true,
      cap: { period: 'days', intervalDays: 3, max: 1 }
    }
  ];

  const DEFAULT_TASK_CAPS = {
    'HLT-MILK': { period: 'day', max: 1 },
    'HLT-BRUSH-AM': { period: 'day', max: 1 },
    'HLT-BRUSH-PM': { period: 'day', max: 1 },
    'DDL-03': { period: 'day', max: 1 },
    'RAR-02': { period: 'day', max: 1 },
    'FIX-FLOOR-TIDY': { period: 'days', intervalDays: 3, max: 1 },
    'DDL-HW': { period: 'week', max: 1 },
    'RAR-TENNIS': { period: 'week', max: 2 },
    'RAR-WUKONG': { period: 'week', max: 1 },
    'EXT-WUKONG-HW': { period: 'week', max: 1 },
    'UPK-01': { period: 'week', max: 1 },
    'UPK-02': { period: 'week', max: 1 },
    'UPK-03': { period: 'week', max: 1 },
    'UPK-04': { period: 'week', max: 1 },
    'UPK-05': { period: 'week', max: 1 }
  };

  function getTaskCap(q) {
    if (!q) return { period: 'none', max: 0 };
    if (q.cap && typeof q.cap === 'object' && ['day', 'days', 'week', 'none'].includes(q.cap.period)) {
      const res = { period: q.cap.period, max: Math.max(0, Number(q.cap.max) || 0) };
      if (res.period === 'days') res.intervalDays = Math.max(2, Number(q.cap.intervalDays) || 3);
      return res;
    }
    if (DEFAULT_TASK_CAPS[q.id]) return Object.assign({}, DEFAULT_TASK_CAPS[q.id]);
    const txt = `${q.title || ''} ${q.titleEn || ''}`.toLowerCase();
    if (/刷牙|brush.*teeth|teeth/.test(txt)) return { period: 'day', max: 1 };
    if (/meal|吃饭|喝奶|milk|bed|睡/.test(txt)) return { period: 'day', max: 1 };
    return { period: 'none', max: 0 };
  }

  window.getTaskCap = getTaskCap;
  window.getTaskClaimUsage = getTaskClaimUsage;
  window.formatCapLabel = formatCapLabel;

  // Replaces "Clear 1 Zone" with one measurable daily task per room. Safe to run twice: existing tasks are kept.
  const ZONE_TASK_IDS = ['car', 'tv_room', 'dining_kitchen', 'kid_room', 'dad_room', 'mum_room', 'hallway', 'office', 'garden'];
  window.addZoneTasks = function () {
    const zones = window.getManagedZones();
    const zoneIdFor = {};
    ZONE_TASK_IDS.forEach(id => {
      const def = DEFAULT_ZONES_SNAPSHOT.find(z => z.id === id);
      const sameName = z => z.labelZh.trim() === def.labelZh || z.labelEn.trim().toLowerCase() === def.labelEn.toLowerCase();
      let zone = zones.find(z => z.id === id) || zones.find(sameName);
      // Other rooms missing from a customised list were removed by a parent, so leave them out
      if (!zone && (id === 'dad_room' || id === 'mum_room')) {
        zone = Object.assign({}, def);
        const after = Math.max(zones.findIndex(z => z.id === 'kid_room'), zones.findIndex(z => z.id === 'dad_room'));
        zones.splice(after < 0 ? zones.length : after + 1, 0, zone);
      }
      if (zone) zoneIdFor[id] = zone;
    });
    state.zones = zones;
    state.profile.zones = zones;
    window.syncManagedZonesToGlobal();

    Object.entries(zoneIdFor).forEach(([id, zone]) => {
      if (state.tasks.some(t => t.id === 'ZONE-' + id)) return;
      const nameEn = /^(my|dad's|mum's|the) /i.test(zone.labelEn) ? zone.labelEn : `the ${zone.labelEn}`;
      state.tasks.push({
        id: 'ZONE-' + id,
        icon: zone.icon,
        title: `今天没有在「${zone.labelZh}」留下我的杂物`,
        titleEn: `I kept ${nameEn} free from my mess today`,
        desc: '没有留下我的脏衣服、玩具、书本、袜子或杂物。',
        descEn: 'None of my dirty clothes, toys, books, socks or other things are left there.',
        domain: 'housekeeping',
        rarity: 'common',
        stars: 1,
        zone: zone.id,
        basePoints: 100,
        deadlineType: 'none',
        photoPolicy: 'optional',
        enabled: true,
        cap: { period: 'day', max: 1 },
        addedAt: Date.now()
      });
    });
    const old = state.tasks.find(t => t.id === 'FIX-01');
    if (old) old.enabled = false;
    state.zoneTasksVersion = 1;
  };

  // v58: four categories (study, chores, eating, sleep & sport) and the keeper. Safe to run twice.
  window.upgradeCategories = function () {
    state.tasks.forEach(upgradeTaskDomain);
    state.categoriesVersion = 1;
    if (!state.keeper) state.keeper = { cats: ['study', 'housekeeping'], pace: 'normal', fine: 100, paused: false, since: Date.now() };
  };

  // Local only: pushing here could overwrite newer cloud settings before the first pull finishes
  function ensureDefaultTasksAndCaps() {
    if (!Array.isArray(state.tasks)) return;
    let changed = false;
    // With a cloud family the upgrade happens after a pull instead (see pullFromCloud)
    if (!state.zoneTasksVersion && !getCloudEndpoint()) {
      window.addZoneTasks();
      changed = true;
    }
    if (!state.categoriesVersion) {
      if (!getCloudEndpoint()) { window.upgradeCategories(); changed = true; }
      else state.tasks.forEach(upgradeTaskDomain); // for display until a parent device upgrades the family
    }

    const bedtimeTitleZh = '准时上床睡觉（周一至五 9:30 · 周末 10:30）';
    const bedtimeTitleEn = 'Bedtime On Time (Mon–Fri 9:30 PM · Weekend 10:30 PM)';
    const ddlTask = state.tasks.find(x => x.id === 'DDL-03');
    if (ddlTask && (ddlTask.title === '9:30 准时上床睡觉' || ddlTask.titleEn === 'In Bed by 9:30 PM')) {
      ddlTask.title = bedtimeTitleZh;
      ddlTask.titleEn = bedtimeTitleEn;
      changed = true;
    }
    if (Array.isArray(window.DEFAULT_TASKS)) {
      const defDdl = window.DEFAULT_TASKS.find(x => x.id === 'DDL-03');
      if (defDdl) {
        defDdl.title = bedtimeTitleZh;
        defDdl.titleEn = bedtimeTitleEn;
      }
    }

    EXTRA_PRESET_TASKS.forEach(pt => {
      if (!state.tasks.some(x => x.id === pt.id)) {
        state.tasks.push(JSON.parse(JSON.stringify(pt)));
        changed = true;
      }
      if (Array.isArray(window.DEFAULT_TASKS) && !window.DEFAULT_TASKS.some(x => x.id === pt.id)) {
        window.DEFAULT_TASKS.push(JSON.parse(JSON.stringify(pt)));
      }
    });

    state.tasks.forEach(q => {
      if (!q.cap) {
        q.cap = getTaskCap(q);
        changed = true;
      }
    });

    if (changed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }

  if (typeof window.getCountdownText === 'function') {
    const origGetCountdownText = window.getCountdownText;
    window.getCountdownText = function (dl) {
      if (dl === 'daily_2130') {
        const now = new Date();
        const isWeekend = (d) => d.getDay() === 0 || d.getDay() === 6;
        let target = new Date(now);
        target.setHours(isWeekend(target) ? 22 : 21, 30, 0, 0);
        if (target <= now) {
          target.setDate(target.getDate() + 1);
          target.setHours(isWeekend(target) ? 22 : 21, 30, 0, 0);
        }
        const diffMs = Math.max(0, target.getTime() - now.getTime());
        const hrs = Math.floor(diffMs / 3600000);
        const mins = Math.floor((diffMs % 3600000) / 60000);
        const lang = activeLang();
        const timeStr = isWeekend(target) ? '10:30 PM' : '9:30 PM';
        return lang === 'en' ? `${timeStr} · ${hrs}h ${mins}m left` : `${isWeekend(target) ? '周末 22:30' : '平日 21:30'} · 剩 ${hrs}小时${mins}分`;
      }
      return origGetCountdownText.apply(this, arguments);
    };
  }

  function getStartOfLocalDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0).getTime();
  }

  function getStartOfLocalWeek(d) {
    const day = d.getDay();
    const diffToMon = (day === 0 ? -6 : 1 - day);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate() + diffToMon, 0, 0, 0, 0).getTime();
  }

  function getTaskClaimUsage(taskId) {
    const q = (state.tasks || []).find(x => x.id === taskId);
    const cap = getTaskCap(q);
    if (!q || cap.period === 'none' || cap.max <= 0) {
      return { cap, used: 0, remaining: Infinity, reached: false, daysUntilReset: 0 };
    }
    const now = new Date();
    const todayStart = getStartOfLocalDay(now);
    let windowStart = todayStart;
    if (cap.period === 'week') {
      windowStart = getStartOfLocalWeek(now);
    } else if (cap.period === 'days') {
      const n = Math.max(2, Number(cap.intervalDays) || 3);
      windowStart = todayStart - (n - 1) * 86400000;
    }

    const matching = (state.submissions || []).filter(s => {
      if (s.taskId !== taskId) return false;
      if (s.status === 'rejected' || s.status === 'cancelled') return false;
      const ts = new Date(s.createdAt || s.submittedAt || s.time || 0).getTime();
      return ts >= windowStart;
    });
    const used = matching.length;
    let daysUntilReset = 0;
    if (used >= cap.max && cap.period === 'days' && matching.length > 0) {
      const n = Math.max(2, Number(cap.intervalDays) || 3);
      const oldestTs = Math.min(...matching.map(s => new Date(s.createdAt || s.submittedAt || s.time || 0).getTime()));
      const oldestDayStart = getStartOfLocalDay(new Date(oldestTs));
      const unlockDayStart = oldestDayStart + n * 86400000;
      daysUntilReset = Math.max(1, Math.ceil((unlockDayStart - todayStart) / 86400000));
    }
    return {
      cap,
      used,
      remaining: Math.max(0, cap.max - used),
      reached: used >= cap.max,
      daysUntilReset
    };
  }

  function formatCapLabel(cap, lang) {
    if (!cap || cap.period === 'none' || cap.max <= 0) {
      return lang === 'en' ? '∞ Unlimited' : '∞ 不限次数';
    }
    if (cap.period === 'day') {
      return lang === 'en' ? `${cap.max}x / day` : `每天 ${cap.max} 次`;
    }
    if (cap.period === 'days') {
      const n = Math.max(2, Number(cap.intervalDays) || 3);
      return lang === 'en' ? `${cap.max}x / ${n} days` : `每 ${n} 天 ${cap.max} 次`;
    }
    return lang === 'en' ? `${cap.max}x / week` : `每周 ${cap.max} 次`;
  }

  function injectLayoutStyles() {
    if (document.getElementById('caasi-v41-layout-fixes')) return;
    const style = document.createElement('style');
    style.id = 'caasi-v41-layout-fixes';
    style.textContent = `
      #pwa-version-refresh-btn { display: none !important; }
      body::before {
        content: "";
        position: fixed;
        top: 0; left: 0; right: 0;
        height: env(safe-area-inset-top, 0px);
        background: var(--bg-base, #111827);
        z-index: 60;
        pointer-events: none;
      }
      body { padding-top: calc(env(safe-area-inset-top, 0px) + 10px) !important; }
      @media (display-mode: standalone) {
        body { padding-top: max(30px, calc(env(safe-area-inset-top, 0px) + 10px)) !important; }
      }
      @media (min-width: 700px) and (max-width: 1023px) {
        main { max-width: 820px; margin-left: auto; margin-right: auto; padding-left: 20px !important; padding-right: 20px !important; }
        .finch-stage { min-height: 236px !important; }
        #view-container .grid.grid-cols-1 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
      }
      .caasi-icon-ver-wrap {
        position: relative; display: inline-flex; align-items: center; justify-content: center;
        cursor: pointer; user-select: none; -webkit-tap-highlight-color: transparent;
      }
      .caasi-icon-ver-badge {
        position: absolute; right: -5px; bottom: -4px; padding: 1px 4px; border-radius: 6px;
        background: #0F172A; color: #FFFFFF; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 9px; font-weight: 900; line-height: 1.15; letter-spacing: -0.02em;
        border: 1.5px solid #FFFFFF; box-shadow: 0 2px 4px rgba(0,0,0,0.35); pointer-events: none;
      }
      .caasi-cap-pill {
        display: inline-flex; align-items: center; gap: 3px; padding: 2px 7px; border-radius: 999px;
        font-size: 10px; font-weight: 900; border: 1.5px solid var(--border);
        background: var(--surface-alt, rgba(255,255,255,0.08));
        white-space: nowrap; flex-shrink: 0; line-height: 1.2;
      }
      .caasi-cap-pill.cap-done {
        background: rgba(100,116,139,0.22); color: #94A3B8; border-color: rgba(148,163,184,0.45);
      }
      .caasi-cap-btn {
        padding: 4px 8px; border-radius: 10px; font-size: 11px; font-weight: 900;
        border: 1.5px solid var(--border); background: var(--surface); color: var(--ink);
        transition: transform 0.1s ease; cursor: pointer;
      }
      .caasi-cap-btn:active { transform: scale(0.95); }
      .caasi-cap-btn.active {
        background: #2563EB; color: #FFFFFF; border-color: #1D4ED8;
      }
    `;
    document.head.appendChild(style);
  }
  injectLayoutStyles();

  async function forceRefreshPwaAndFirebase(customMsg, isAuto = false) {
    const lang = activeLang();
    const msg = customMsg || (lang === 'en' ? 'Syncing Firebase & refreshing PWA...' : '正在刷新 Firebase 数据与最新 PWA 版本…');
    if (isAuto) { document.documentElement.dataset.boot = msg; document.documentElement.classList.add('booting'); } else if (typeof showToast === 'function') showToast(msg, 'info');
    try {
      if (typeof getCloudEndpoint === 'function' && getCloudEndpoint() && typeof pullFromCloud === 'function') {
        await Promise.race([
          pullFromCloud(true, true),
          new Promise(r => setTimeout(r, 2500))
        ]);
      }
    } catch (e) {}
    if (!isAuto) { try { sessionStorage.removeItem('caasi_auto_reloaded_v'); } catch (e) {} }
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => !['caasi-assets-v1', 'caasi-themes-v1'].includes(k)).map(k => caches.delete(k)) /* themes have their own versions */);
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.update().catch(() => {})));
      }
    } catch (e) {}
    const u = new URL(window.location.href);
    u.searchParams.set('_r', String(Date.now()));
    window.location.replace(u.toString());
  }

  function translateMessageText(text, lang) {
    if (!text || typeof text !== 'string') return text;
    let out = text.trim();
    if (Array.isArray(window.DEFAULT_TASKS)) {
      for (const task of window.DEFAULT_TASKS) {
        if (lang === 'en' && task.title && task.titleEn && out === task.title) return task.titleEn;
        if (lang === 'zh' && task.title && task.titleEn && out === task.titleEn) return task.title;
      }
    }
    if (lang === 'en') {
      const enRules = [
        [/^↩\s*申请未通过退分[：:]\s*(.+)$/i, '↩ Refunded (Declined): $1'],
        [/^🎮\s*已批准消费[：:]\s*(.+)$/i, '🎮 Approved: $1'],
        [/^💵\s*已批准消费[：:]\s*(.+)$/i, '💵 Approved: $1'],
        [/^✅\s*已批准消费[：:]\s*(.+)$/i, '✅ Approved: $1'],
        [/^(⏳|🎮|💵)\s*申请兑换[：:]\s*(.+)$/i, '$1 Requested: $2'],
        [/^↩\s*已收回申请[：:]\s*(.+)$/i, '↩ Cancelled: $1'],
        [/^🎨\s*解锁主题[：:]\s*(.+)$/i, 'Unlocked Theme: $1'],
        [/^爸妈不同意，积分已退还$/, 'Not approved by parents — C Coins refunded'],
        [/^爸妈已同意扣除并线下兑现$/, 'Approved & fulfilled by parents'],
        [/^等待爸妈批准（可收回）$/, 'Waiting for parent approval'],
        [/^积分已全额退还$/, 'C Coins refunded'],
        [/^已通过$/, 'Approved'],
        [/^随时可切换$/, 'Switch anytime!']
      ];
      for (const [re, rep] of enRules) {
        if (re.test(out)) return out.replace(re, rep);
      }
    } else {
      const zhRules = [
        [/^↩\s*Refunded(?:\s*\(Declined\))?[：:]\s*(.+)$/i, '↩ 申请未通过退分：$1'],
        [/^(🎮|💵|✅)\s*Approved[：:]\s*(.+)$/i, '$1 已批准消费：$2'],
        [/^(⏳|🎮|💵)\s*Requested[：:]\s*(.+)$/i, '$1 申请兑换：$2'],
        [/^↩\s*Cancelled[：:]\s*(.+)$/i, '↩ 已收回申请：$1'],
        [/^🎨\s*Unlocked Theme[：:]\s*(.+)$/i, '解锁主题：$1'],
        [/^Chad was caught!$/, 'Chad 被抓住了！'],
        [/^Finish important quests to set him free$/, '完成重点任务就能救它出来'],
        [/^🔥\s*5-Night Bedtime Streak Bonus!$/i, '🔥 连续 5 晚按时睡觉奖励'],
        [/^🥈\s*Weekly Silver Chest!$/i, '🥈 每周银宝箱奖励'],
        [/^👑\s*Weekly Gold Chest!$/i, '👑 每周金宝箱奖励'],
        [/^Returned by parents$|^Not approved by parents — C Coins refunded$/i, '爸妈不同意，积分已退还'],
        [/^Approved & fulfilled by parents$/i, '爸妈已同意扣除并线下兑现'],
        [/^Waiting for parent approval$/i, '等待爸妈批准（可收回）'],
        [/^C Coins refunded$/i, '积分已全额退还'],
        [/^5 nights in a row on time$/i, '连续 5 晚按时上床睡觉'],
        [/^1,500 weekly points reached$/i, '本周积分达到 1,500'],
        [/^2,400 weekly points reached$/i, '本周积分达到 2,400'],
        [/^Switch anytime!$/i, '随时可切换'],
        [/^Approved$/i, '已通过']
      ];
      for (const [re, rep] of zhRules) {
        if (re.test(out)) return out.replace(re, rep);
      }
    }
    return text;
  }

  function localizeRenderedLedger() {
    const container = document.getElementById('view-container');
    if (!container) return;
    const lang = activeLang();
    container.querySelectorAll('p, div, span').forEach((el) => {
      if (el.children.length > 0) return;
      const raw = el.textContent;
      if (!raw || raw.length > 140) return;
      const translated = translateMessageText(raw, lang);
      if (translated !== raw) el.textContent = translated;
    });
  }

  function enhanceKidQuestsWithCaps() {
    if (state.mode !== 'child' || state.childTab !== 'quests') return;
    const container = document.getElementById('view-container');
    if (!container) return;
    const lang = activeLang();
    container.querySelectorAll('.finch-row[data-open-submit]').forEach((card) => {
      const taskId = card.getAttribute('data-open-submit');
      if (!taskId) return;
      const usage = getTaskClaimUsage(taskId);
      if (usage.cap.period === 'none' || usage.cap.max <= 0) return;

      let periodTxt = '';
      if (usage.cap.period === 'day') periodTxt = lang === 'en' ? 'today' : '今日';
      else if (usage.cap.period === 'days') periodTxt = lang === 'en' ? `${usage.cap.intervalDays}d` : `${usage.cap.intervalDays}天`;
      else periodTxt = lang === 'en' ? 'wk' : '本周';

      let badgeText = '';
      if (usage.reached) {
        if (usage.cap.period === 'days' && usage.daysUntilReset > 0) {
          badgeText = lang === 'en' ? `${usage.daysUntilReset}d left` : `${usage.daysUntilReset}天后可领`;
        } else {
          badgeText = lang === 'en' ? `${usage.used}/${usage.cap.max} ${periodTxt}` : `已满 ${usage.used}/${usage.cap.max}`;
        }
      } else {
        badgeText = `⏱️ ${usage.used}/${usage.cap.max} ${periodTxt}`;
      }

      if (!card.querySelector('.caasi-cap-pill')) {
        const metaRow = card.querySelector('.flex.items-center.gap-1\\.5, .flex.items-center.gap-2, .text-xs');
        if (metaRow) {
          const pill = document.createElement('span');
          pill.className = `caasi-cap-pill ${usage.reached ? 'cap-done' : ''}`;
          pill.textContent = badgeText;
          metaRow.appendChild(pill);
        }
      }

      if (usage.reached) {
        card.style.opacity = '0.58';
        card.setAttribute('data-cap-reached', '1');
        const checkBtn = card.querySelector('.finch-check-btn');
        if (checkBtn) {
          checkBtn.classList.remove('btn-green');
          checkBtn.classList.add('btn-white');
          checkBtn.textContent = '🔒';
        }
      }
    });
  }

  function enhanceParentTasksWithCapPanel() {
    if (state.mode !== 'parent' || state.parentTab !== 'tasks') return;
    const container = document.getElementById('view-container');
    if (!container) return;
    const lang = activeLang();

    const cardRoot = container.querySelector('.pop-card');
    if (cardRoot && !document.getElementById('parent-cap-panel-banner')) {
      const cappedDay = state.tasks.filter(q => getTaskCap(q).period === 'day').length;
      const cappedNDays = state.tasks.filter(q => getTaskCap(q).period === 'days').length;
      const cappedWeek = state.tasks.filter(q => getTaskCap(q).period === 'week').length;
      const unlimited = state.tasks.length - cappedDay - cappedNDays - cappedWeek;
      const banner = document.createElement('div');
      banner.id = 'parent-cap-panel-banner';
      banner.className = 'mb-4 p-3.5 rounded-2xl border-2 surface-alt space-y-2';
      banner.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="font-bold text-sm flex items-center gap-1.5">⏱️ ${lang === 'en' ? 'Task Claim Cap Manager' : '任务领取上限（Cap）与云端任务库'}</div>
          <button id="sync-tasks-firebase-btn" type="button" class="btn-3d btn-green px-3 py-1.5 text-xs font-bold">${lang === 'en' ? 'Save All Tasks to Firebase' : '把全部任务存到 Firebase'}</button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 text-xs font-bold">
          <span class="px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600">${lang === 'en' ? `Daily: ${cappedDay}` : `每日 ${cappedDay}`}</span>
          <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600">${lang === 'en' ? `N-Day: ${cappedNDays}` : `隔天 ${cappedNDays}`}</span>
          <span class="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-600">${lang === 'en' ? `Weekly: ${cappedWeek}` : `每周 ${cappedWeek}`}</span>
          <span class="px-2 py-0.5 rounded-full bg-slate-500/15 text-muted">${lang === 'en' ? `∞: ${unlimited}` : `不限 ${unlimited}`}</span>
          <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700">${lang === 'en' ? `Total: ${state.tasks.length}` : `共 ${state.tasks.length} 项任务`}</span>
        </div>
        <p class="text-xs font-bold text-muted">${lang === 'en' ? 'All tasks & caps are saved to Firebase automatically on change.' : '每次修改任务或上限都会自动存入 Firebase 并同步到小孩 iPad；也可点右上角绿色按钮一键推送全量任务。'}</p>
      `;
      const headerRow = cardRoot.firstElementChild;
      if (headerRow && headerRow.nextSibling) cardRoot.insertBefore(banner, headerRow.nextSibling);
      else cardRoot.appendChild(banner);
    }

    container.querySelectorAll('[data-edit-task]').forEach((editBtn) => {
      const taskId = editBtn.getAttribute('data-edit-task');
      const row = editBtn.closest('.p-3\\.5');
      if (!row || row.querySelector('.caasi-parent-cap-row')) return;
      const q = state.tasks.find(x => x.id === taskId);
      if (!q) return;
      const cap = getTaskCap(q);
      const usage = getTaskClaimUsage(taskId);
      const presets = [
        { key: 'none:0:0', label: lang === 'en' ? '∞ None' : '∞ 不限', p: 'none', m: 0, d: 0 },
        { key: 'day:1:0', label: lang === 'en' ? '1/day' : '1次/天', p: 'day', m: 1, d: 0 },
        { key: 'day:2:0', label: lang === 'en' ? '2/day' : '2次/天', p: 'day', m: 2, d: 0 },
        { key: 'days:1:3', label: lang === 'en' ? '1/3d' : '1次/3天', p: 'days', m: 1, d: 3 },
        { key: 'week:1:0', label: lang === 'en' ? '1/wk' : '1次/周', p: 'week', m: 1, d: 0 },
        { key: 'week:2:0', label: lang === 'en' ? '2/wk' : '2次/周', p: 'week', m: 2, d: 0 }
      ];
      const curKey = `${cap.period}:${cap.max}:${cap.period === 'days' ? (cap.intervalDays || 3) : 0}`;
      const isPreset = presets.some(pr => pr.key === curKey);

      const capRow = document.createElement('div');
      capRow.className = 'caasi-parent-cap-row w-full pt-2.5 mt-1 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2';
      capRow.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs font-bold text-muted mr-0.5">⏱️ ${lang === 'en' ? 'Cap:' : '上限:'}</span>
          ${presets.map(pr => `<button type="button" data-set-cap-task="${taskId}" data-cap-period="${pr.p}" data-cap-max="${pr.m}" data-cap-days="${pr.d}" class="caasi-cap-btn ${curKey === pr.key ? 'active' : ''}">${pr.label}</button>`).join('')}
          <button type="button" data-custom-cap-task="${taskId}" class="caasi-cap-btn ${!isPreset ? 'active' : ''}">${!isPreset ? formatCapLabel(cap, lang) : (lang === 'en' ? 'Custom' : '自定义')}</button>
        </div>
        <span class="text-xs font-bold text-muted">${cap.period === 'none' ? '' : (lang === 'en' ? `Used: ${usage.used}/${cap.max}` : `本期已领 ${usage.used}/${cap.max}`)}</span>
      `;
      row.appendChild(capRow);
    });
  }

  function openCustomCapModal(taskId) {
    const q = state.tasks.find(x => x.id === taskId);
    if (!q) return;
    const cap = getTaskCap(q);
    const lang = activeLang();
    let dlg = document.getElementById('custom-cap-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'custom-cap-dialog';
      dlg.innerHTML = `
        <div class="pop-card p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 id="custom-cap-title" class="text-base font-bold leading-tight">⏱️ 自定义领取上限</h3>
            <button type="button" data-close-dialog="custom-cap-dialog" class="w-9 h-9 rounded-xl surface-alt font-bold">✕</button>
          </div>
          <p id="custom-cap-task-name" class="text-xs font-bold text-muted"></p>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="custom-cap-period" class="block text-xs font-bold text-muted mb-1">周期 / Period</label>
              <select id="custom-cap-period" class="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);">
                <option value="day">每天 / Per Day</option>
                <option value="days">每 N 天 / Every N Days</option>
                <option value="week">每周 / Per Week</option>
                <option value="none">不限 / Unlimited</option>
              </select>
            </div>
            <div>
              <label for="custom-cap-max" class="block text-xs font-bold text-muted mb-1">最多次数 / Max</label>
              <input id="custom-cap-max" type="number" min="1" max="20" value="1" class="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);">
            </div>
          </div>
          <div id="custom-cap-days-wrap" class="hidden">
            <label for="custom-cap-days" class="block text-xs font-bold text-muted mb-1">间隔天数 (N) / Interval Days</label>
            <input id="custom-cap-days" type="number" min="2" max="30" value="3" class="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);">
          </div>
          <button id="save-custom-cap-btn" type="button" class="btn-3d btn-blue w-full py-3 font-bold text-sm">保存上限设置</button>
        </div>`;
      document.body.appendChild(dlg);
      dlg.querySelector('#custom-cap-period').addEventListener('change', (ev) => {
        dlg.querySelector('#custom-cap-days-wrap').classList.toggle('hidden', ev.target.value !== 'days');
      });
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-dialog="custom-cap-dialog"]') || e.target === dlg) { dlg.close(); return; }
        if (e.target.closest('#save-custom-cap-btn')) {
          const tid = dlg.getAttribute('data-task-id');
          const target = state.tasks.find(x => x.id === tid);
          if (target) {
            const p = document.getElementById('custom-cap-period').value;
            const m = p === 'none' ? 0 : Math.max(1, Math.min(20, parseInt(document.getElementById('custom-cap-max').value, 10) || 1));
            const newCap = { period: p, max: m };
            if (p === 'days') {
              newCap.intervalDays = Math.max(2, Math.min(30, parseInt(document.getElementById('custom-cap-days').value, 10) || 3));
            }
            target.cap = newCap;
            saveState(true, false, 'config');
            AudioEngine.submit();
            showToast(activeLang() === 'en' ? `Cap saved: ${formatCapLabel(target.cap, 'en')}` : `已保存上限：${formatCapLabel(target.cap, 'zh')}`, 'success');
            window.renderShell();
          }
          dlg.close();
        }
      });
    }
    dlg.setAttribute('data-task-id', taskId);
    document.getElementById('custom-cap-title').textContent = lang === 'en' ? '⏱️ Custom Claim Cap' : '⏱️ 自定义任务领取上限';
    document.getElementById('custom-cap-task-name').textContent = taskTitle(q);
    const pVal = cap.period === 'none' ? 'days' : cap.period;
    document.getElementById('custom-cap-period').value = pVal;
    document.getElementById('custom-cap-max').value = cap.max > 0 ? cap.max : 1;
    document.getElementById('custom-cap-days').value = cap.intervalDays || 3;
    document.getElementById('custom-cap-days-wrap').classList.toggle('hidden', pVal !== 'days');
    document.getElementById('save-custom-cap-btn').textContent = lang === 'en' ? 'Save Cap' : '保存上限设置';
    dlg.showModal();
  }

  function openKidSyncModal() {
    let dlg = document.getElementById('kid-sync-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'kid-sync-dialog';
      dlg.setAttribute('aria-labelledby', 'kid-sync-title');
      dlg.innerHTML = `
        <div class="pop-card p-5 space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-2xl">☁️</span>
              <h3 id="kid-sync-title" class="text-lg font-bold leading-none">Firebase Sync</h3>
            </div>
            <button type="button" data-close-dialog="kid-sync-dialog" class="w-9 h-9 rounded-xl surface-alt font-bold">✕</button>
          </div>
          <div id="kid-sync-status-badge" class="text-xs font-bold px-3 py-2 rounded-xl surface-alt border"></div>
          <div class="space-y-3">
            <div>
              <label for="kid-cloud-db-url" class="block text-xs font-bold text-muted mb-1">Firebase Database URL</label>
              <input id="kid-cloud-db-url" type="url" class="w-full px-3 py-2.5 rounded-xl border-2 text-xs font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);" placeholder="https://...firebasedatabase.app">
            </div>
            <div>
              <label for="kid-cloud-family-code" class="block text-xs font-bold text-muted mb-1">Family Code / 家庭代码</label>
              <input id="kid-cloud-family-code" type="text" autocomplete="off" class="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);" placeholder="Enter Family Code">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button id="kid-save-cloud-btn" type="button" class="btn-3d btn-green py-3 font-bold text-xs">Save &amp; Sync</button>
            <button id="kid-pull-cloud-btn" type="button" class="btn-3d btn-blue py-3 font-bold text-xs">Pull Now</button>
          </div>
        </div>`;
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-dialog="kid-sync-dialog"]') || e.target === dlg) { dlg.close(); return; }
        if (e.target.closest('#kid-save-cloud-btn')) {
          state.cloudSync.dbUrl = document.getElementById('kid-cloud-db-url').value.trim();
          state.cloudSync.familyCode = document.getElementById('kid-cloud-family-code').value.trim();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          AudioEngine.submit();
          connectAndSyncCloud();
          dlg.close();
          return;
        }
        if (e.target.closest('#kid-pull-cloud-btn')) {
          AudioEngine.tap();
          if (getCloudEndpoint()) pullFromCloud(false, true);
          else showToast(activeLang() === 'en' ? 'Enter Family Code first' : '请先填入家庭代码', 'warn');
        }
      });
    }
    const lang = activeLang();
    const connected = Boolean(getCloudEndpoint());
    document.getElementById('kid-sync-title').textContent = lang === 'en' ? 'Firebase Cloud Sync' : 'Firebase 云端同步';
    document.getElementById('kid-sync-status-badge').textContent = connected
      ? (lang === 'en' ? '🟢 Connected — syncing every 5s' : '🟢 已联机 — 每 5 秒自动同步')
      : (lang === 'en' ? '⚪ Not connected — enter Family Code to sync' : '⚪ 尚未联机 — 填入家庭代码即可同步');
    document.getElementById('kid-cloud-db-url').value = state.cloudSync.dbUrl || DEFAULT_FIREBASE_URL;
    document.getElementById('kid-cloud-family-code').value = state.cloudSync.familyCode || '';
    document.getElementById('kid-save-cloud-btn').textContent = lang === 'en' ? 'Save & Sync' : '保存并同步';
    document.getElementById('kid-pull-cloud-btn').textContent = lang === 'en' ? 'Pull Now' : '立即拉取';
    dlg.showModal();
  }

  function applyEditionUI() {
    syncManagedZonesToGlobal();
    ensureDefaultTasksAndCaps();
    if (IS_KID_APP && state.mode !== 'child') {
      state.mode = 'child';
      saveState(false);
    }
    const isParent = state.mode === 'parent';
    const coinSrc = IS_PARENT_APP ? './icon-c-coin-parent.svg' : './c-coin.svg';
    const refreshTip = activeLang() === 'en' ? `${APP_VER} · Tap to refresh PWA & Firebase` : `${APP_VER} · 点一下强制刷新 PWA 与云端数据`;

    const sbIcon = document.getElementById('sidebar-theme-icon');
    if (sbIcon) {
      sbIcon.classList.add('caasi-icon-ver-wrap');
      sbIcon.setAttribute('data-caasi-refresh-trigger', '1');
      sbIcon.title = refreshTip;
      sbIcon.innerHTML = `<img src="${coinSrc}" alt="Caasi" class="w-8 h-8 rounded-lg"><span class="caasi-icon-ver-badge">${APP_VER}</span>`;
    }

    const menuBtn = document.getElementById('open-menu-drawer-btn');
    if (menuBtn && menuBtn.parentElement) {
      let mobIconBtn = document.getElementById('mobile-app-icon-refresh-btn');
      if (!mobIconBtn) {
        mobIconBtn = document.createElement('button');
        mobIconBtn.id = 'mobile-app-icon-refresh-btn';
        mobIconBtn.type = 'button';
        mobIconBtn.setAttribute('data-caasi-refresh-trigger', '1');
        mobIconBtn.className = 'lg:hidden caasi-icon-ver-wrap stage-pill w-10 h-10 rounded-2xl active:scale-95 transition-transform';
        menuBtn.parentElement.insertBefore(mobIconBtn, menuBtn);
      }
      mobIconBtn.title = refreshTip;
      mobIconBtn.innerHTML = `<img src="${coinSrc}" alt="Caasi" class="w-7 h-7 rounded-lg"><span class="caasi-icon-ver-badge">${APP_VER}</span>`;
    }

    const mobParentIcon = document.getElementById('mobile-theme-icon');
    if (mobParentIcon && IS_PARENT_APP) {
      mobParentIcon.classList.add('caasi-icon-ver-wrap');
      mobParentIcon.setAttribute('data-caasi-refresh-trigger', '1');
      mobParentIcon.title = refreshTip;
      mobParentIcon.innerHTML = `<img src="${coinSrc}" alt="Caasi 家长版" class="w-7 h-7 rounded-lg"><span class="caasi-icon-ver-badge">${APP_VER}</span>`;
    }

    const sbModeBtn = document.getElementById('sidebar-mode-btn');
    const mobModeBtn = document.getElementById('mobile-mode-btn');
    if (IS_KID_APP) {
      if (sbModeBtn) sbModeBtn.className = 'hidden';
      if (mobModeBtn) mobModeBtn.classList.add('hidden');
    } else if (IS_PARENT_APP) {
      if (mobModeBtn) mobModeBtn.classList.remove('hidden');
    }

    let quickParentBtn = document.getElementById('parent-quick-return-btn');
    if (IS_PARENT_APP && !isParent) {
      if (!quickParentBtn && menuBtn && menuBtn.parentElement) {
        quickParentBtn = document.createElement('button');
        quickParentBtn.id = 'parent-quick-return-btn';
        quickParentBtn.type = 'button';
        quickParentBtn.className = 'lg:hidden stage-pill rounded-2xl px-2.5 h-10 flex items-center justify-center gap-1 font-bold text-xs active:scale-95 transition-transform cursor-pointer';
        quickParentBtn.style.color = 'var(--accent-purple)';
        quickParentBtn.innerHTML = '🛡️ 家长';
        quickParentBtn.addEventListener('click', () => {
          state.mode = 'parent';
          saveState(false);
          AudioEngine.tap();
          renderShell();
        });
        menuBtn.parentElement.insertBefore(quickParentBtn, menuBtn.nextSibling);
      }
      if (quickParentBtn) quickParentBtn.classList.remove('hidden');
    } else if (quickParentBtn) {
      quickParentBtn.classList.add('hidden');
    }

    const drawerBtn = document.getElementById('drawer-parent-btn');
    if (drawerBtn) {
      const lang = activeLang();
      if (IS_KID_APP) {
        const synced = Boolean(getCloudEndpoint());
        drawerBtn.className = `btn-3d ${synced ? 'btn-green' : 'btn-blue'} w-full py-3 font-bold text-sm flex items-center justify-center gap-2`;
        drawerBtn.textContent = synced
          ? (lang === 'en' ? 'Firebase Sync (Connected)' : 'Firebase 云端同步（已联机）')
          : (lang === 'en' ? 'Setup Firebase Sync' : '设置 Firebase 云端同步');
      } else if (IS_PARENT_APP) {
        drawerBtn.className = 'btn-3d btn-purple w-full py-3 font-bold text-sm flex items-center justify-center gap-2';
        drawerBtn.textContent = '🛡️ 切回家长端 / Parent Mode';
      }
    }

    enhanceKidQuestsWithCaps();
    enhanceParentTasksWithCapPanel();
    localizeRenderedLedger();
  }

  if (typeof window.renderShell === 'function') {
    const origRenderShell = window.renderShell;
    window.renderShell = function () {
      if (IS_KID_APP && state.mode !== 'child') state.mode = 'child';
      origRenderShell.apply(this, arguments);
      applyEditionUI();
    };
  }

  window.openPinGate = function () {
    if (IS_KID_APP) { openKidSyncModal(); return; }
    if (IS_PARENT_APP) {
      state.mode = (state.mode === 'parent') ? 'child' : 'parent';
      saveState(false);
      AudioEngine.tap();
      window.renderShell();
    }
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-caasi-refresh-trigger="1"]')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      forceRefreshPwaAndFirebase();
      return;
    }

    if (e.target.closest('#sync-tasks-firebase-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      AudioEngine.submit();
      ensureDefaultTasksAndCaps();
      if (typeof getCloudEndpoint === 'function' && getCloudEndpoint()) {
        saveState(true, false, 'config');
        showToast(activeLang() === 'en' ? `Synced all ${state.tasks.length} tasks to Firebase!` : `已将全部 ${state.tasks.length} 项任务存入 Firebase`, 'gold');
      } else {
        showToast(activeLang() === 'en' ? 'Connect Firebase in Settings first' : '请先在「设置」填入家庭代码联机 Firebase', 'warn');
      }
      return;
    }

    const capBtn = e.target.closest('[data-set-cap-task]');
    if (capBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const tid = capBtn.getAttribute('data-set-cap-task');
      const p = capBtn.getAttribute('data-cap-period');
      const m = Number(capBtn.getAttribute('data-cap-max')) || 0;
      const d = Number(capBtn.getAttribute('data-cap-days')) || 0;
      const q = state.tasks.find(x => x.id === tid);
      if (q) {
        q.cap = p === 'days' ? { period: 'days', intervalDays: d || 3, max: m || 1 } : { period: p, max: m };
        saveState(true, false, 'config');
        AudioEngine.tap();
        showToast(activeLang() === 'en' ? `Cap updated: ${formatCapLabel(q.cap, 'en')}` : `已更新上限：${formatCapLabel(q.cap, 'zh')}`, 'success');
        window.renderShell();
      }
      return;
    }

    const customCapBtn = e.target.closest('[data-custom-cap-task]');
    if (customCapBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      AudioEngine.tap();
      openCustomCapModal(customCapBtn.getAttribute('data-custom-cap-task'));
      return;
    }

    const openSubEl = e.target.closest('[data-open-submit]');
    if (openSubEl && state.mode === 'child') {
      const tid = openSubEl.getAttribute('data-open-submit');
      const usage = getTaskClaimUsage(tid);
      if (usage.reached) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (typeof AudioEngine !== 'undefined') AudioEngine.error();
        const q = state.tasks.find(x => x.id === tid);
        const lang = activeLang();
        const capStr = formatCapLabel(usage.cap, lang);
        const waitExtra = (usage.cap.period === 'days' && usage.daysUntilReset > 0)
          ? (lang === 'en' ? ` · unlocks in ${usage.daysUntilReset}d` : ` · ${usage.daysUntilReset} 天后可再领`)
          : '';
        showToast(
          lang === 'en'
            ? `Cap reached! "${taskTitle(q)}" is limited to ${capStr}${waitExtra}`
            : `已达领取上限「${taskTitle(q)}」限制为${capStr}${waitExtra}`,
          'warn'
        );
        return;
      }
    }

    if (e.target.closest('#sidebar-mode-btn') || e.target.closest('#mobile-mode-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (IS_PARENT_APP) {
        state.mode = (state.mode === 'parent') ? 'child' : 'parent';
        saveState(false);
        AudioEngine.tap();
        window.renderShell();
      }
      return;
    }

    if (e.target.closest('#drawer-parent-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const drawer = document.getElementById('menu-drawer-dialog');
      if (drawer && drawer.open) drawer.close();
      if (IS_KID_APP) openKidSyncModal();
      else if (IS_PARENT_APP) {
        state.mode = 'parent';
        saveState(false);
        AudioEngine.tap();
        window.renderShell();
      }
      return;
    }

    if (e.target.closest('#sync-status-pill') && IS_KID_APP) {
      e.preventDefault();
      e.stopImmediatePropagation();
      AudioEngine.tap();
      openKidSyncModal();
      return;
    }

    if (e.target.closest('#open-menu-drawer-btn')) {
      setTimeout(applyEditionUI, 0);
    }

    if (e.target.closest('#copy-pair-link-btn') && IS_PARENT_APP) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const dbInput = (document.getElementById('cloud-db-url')?.value || state.cloudSync.dbUrl || '').trim();
      const codeInput = (document.getElementById('cloud-family-code')?.value || state.cloudSync.familyCode || '').trim();
      if (!dbInput.startsWith('https://') || !codeInput) {
        AudioEngine.error();
        showToast(activeLang() === 'en' ? 'Enter Firebase URL and Family Code first' : '请先填好 Firebase 网址和家庭代码', 'warn');
        return;
      }
      state.cloudSync.dbUrl = dbInput;
      state.cloudSync.familyCode = codeInput;
      saveState(false);
      const payloadObj = { d: dbInput, c: codeInput };
      if (state.notifications?.ntfyTopic) payloadObj.n = state.notifications.ntfyTopic;
      const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(payloadObj)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const kidBasePath = window.location.pathname.replace(/parent\.html$/i, '');
      const pairUrl = `${window.location.origin}${kidBasePath}#pair=${b64}`;
      const previewEl = document.getElementById('pair-link-preview');
      if (previewEl) {
        previewEl.value = pairUrl;
        previewEl.classList.remove('hidden');
        previewEl.focus();
        previewEl.select();
      }
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(pairUrl).then(() => {
          AudioEngine.coin();
          showToast(activeLang() === 'en' ? 'Kid pairing link copied!' : '已复制小孩端配对链接在小孩 iPad 点开即可自动联机', 'gold');
        }).catch(() => {
          AudioEngine.submit();
          showToast(activeLang() === 'en' ? 'Pairing link generated — tap box to copy' : '配对链接已生成，长按下方输入框复制', 'info');
        });
      } else {
        AudioEngine.submit();
        showToast(activeLang() === 'en' ? 'Pairing link generated — tap box to copy' : '配对链接已生成，长按下方输入框复制', 'info');
      }
    }
  }, true);

  /* ===== v41: Unified Parent Queue (No Dad/Mum Role Split or Pass-the-Ball) ===== */
  function sanitizeParentSignerNote(note) {
    if (typeof note !== 'string') return note;
    const trimmed = note.trim();
    if (/^Approved by (?:👨\s*Dad|👩\s*Mum)$/i.test(trimmed)) return '';
    return trimmed.replace(/\s*\((?:👨\s*Dad|👩\s*Mum)\)\s*$/i, '').trim();
  }

  if (typeof window.saveState === 'function' && !window.__CAASI_SAVESTATE_V39_WRAPPED__) {
    window.__CAASI_SAVESTATE_V39_WRAPPED__ = true;
    const origSaveState = window.saveState;
    window.saveState = function (...args) {
      try {
        if (typeof state !== 'undefined' && Array.isArray(state.submissions)) {
          state.submissions.forEach(sub => {
            if (sub && typeof sub.parentNote === 'string') {
              const cleaned = sanitizeParentSignerNote(sub.parentNote);
              if (cleaned !== sub.parentNote) sub.parentNote = cleaned;
            }
          });
        }
      } catch (e) {}
      return origSaveState.apply(this, args);
    };
  }

  window.renderParentApprovals = function (container) {
    const t = T(), lang = activeLang();
    const pending = (state.submissions || []).filter(s => s.status === 'pending');

    container.innerHTML = `
      <div class="pop-card p-4 sm:p-5">
        <div class="flex items-center justify-between mb-4">
          <div>
            <h2 class="text-xl font-bold">${t.tabsParent.approvals}</h2>
            <p class="text-xs font-bold text-muted">${lang === 'en' ? 'All requests are visible to every parent — pick any one to review & score!' : '小朋友发的申请所有家长都能看到，直接选来打分即可'}</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-[#FF4B4B] text-white font-bold text-xs">${pending.length}</span>
        </div>
        ${pending.length === 0 ? `<div class="text-center py-10 surface-alt rounded-2xl border-2 border-dashed"><div class="text-4xl mb-2">✅</div><p class="font-bold text-base">${t.noPendingTitle}</p><p class="text-xs font-bold text-muted mt-1">${t.noPendingSub}</p></div>` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            ${pending.map(sub => {
              const meta = getRarityMeta(sub.rarity || 'rare');
              return `
                <div class="p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 surface-alt">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-1.5">
                      <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border" style="color:${meta.color};">${meta.label}</span>
                      <span class="text-xs font-bold text-muted">${formatTime(sub.createdAt)}</span>
                    </div>
                    <h3 class="font-bold text-base">${sub.taskTitle}</h3>
                    ${(sub.checkedSubItems && sub.checkedSubItems.length) ? `<div class="flex flex-wrap gap-1 mt-1.5">${sub.checkedSubItems.map(z => `<span class="px-2 py-0.5 rounded-full surface-alt border text-xs font-bold">${z}</span>`).join('')}</div>` : ''}
                    ${sub.childNote ? `<p class="text-xs font-bold text-muted mt-1">“${sub.childNote}”</p>` : ''}
                    ${(sub.beforePhoto || sub.afterPhoto) ? `<p class="text-xs font-bold mt-1" style="color:var(--accent-2);">📸 Photo attached</p>` : ''}
                  </div>
                  <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                    <span class="font-bold text-sm" style="color:var(--accent-gold-dark);">${sub.basePoints} ${t.ptsUnit}</span>
                    <div class="flex items-center gap-1.5">
                      <button type="button" data-open-approve="${sub.id}" class="btn-3d btn-purple px-3.5 py-2 font-bold text-xs">${t.reviewBtn}</button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;
  };

  function hideParentRoleSplitInputs() {
    const dadInp = document.getElementById('ntfy-dad-input');
    const mumInp = document.getElementById('ntfy-mum-input');
    if (dadInp && dadInp.parentElement && dadInp.parentElement.contains(mumInp)) {
      dadInp.parentElement.style.display = 'none';
    } else {
      if (dadInp) dadInp.style.display = 'none';
      if (mumInp) mumInp.style.display = 'none';
    }
    const topicInp = document.getElementById('ntfy-topic-input');
    if (topicInp) {
      topicInp.placeholder = activeLang() === 'en'
        ? 'Shared Family ntfy topic (all parents get alerts)'
        : '家庭共用 ntfy 主题（所有家长都会收到提醒）';
    }
  }

  if (typeof window.renderShell === 'function' && !window.__CAASI_SHELL_V39_WRAPPED__) {
    window.__CAASI_SHELL_V39_WRAPPED__ = true;
    const prevRenderShell = window.renderShell;
    window.renderShell = function (...args) {
      const res = prevRenderShell.apply(this, args);
      try { hideParentRoleSplitInputs(); } catch (e) {}
      return res;
    };
  }

  ensureDefaultTasksAndCaps();
  if (IS_PARENT_APP) {
    state.mode = 'parent';
    saveState(false);
    window.renderShell();
  } else if (IS_KID_APP) {
    state.mode = 'child';
    state.childTab = 'quests';
    saveState(false);
    window.renderShell();
    const pinDlg = document.getElementById('pin-dialog');
    if (pinDlg && pinDlg.open) pinDlg.close();
  }

  let lastVersionCheckAt = 0;
  async function autoCheckAppVersion(forceCheck) {
    if (!forceCheck && typeof isUserInteractingWithUI === 'function' && isUserInteractingWithUI()) return;
    const now = Date.now();
    if (!forceCheck && now - lastVersionCheckAt < 20000) return;
    lastVersionCheckAt = now;
    try {
      const res = await fetch(`./sw.js?vcheck=${now}`, { cache: 'no-store' });
      if (!res.ok) return;
      const swText = await res.text();
      const match = swText.match(/CACHE_NAME\s*=\s*['"]caasi-(v\d+)['"]/);
      if (!match) return;
      const remoteVer = match[1];
      if (remoteVer && remoteVer !== APP_VER) {
        try {
          if (sessionStorage.getItem('caasi_auto_reloaded_v') === remoteVer) return;
          sessionStorage.setItem('caasi_auto_reloaded_v', remoteVer);
        } catch (e) {}
        await forceRefreshPwaAndFirebase(activeLang() === 'en' ? `Updating to ${remoteVer}...` : `发现新版本 ${remoteVer}，正在自动刷新…`, true);
      }
    } catch (e) {}
  }

  if ('serviceWorker' in navigator && document.readyState === 'complete') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => reg.update().catch(() => {})).catch(() => {});
  }
  window.caasiCheckVersion = autoCheckAppVersion;
  autoCheckAppVersion(true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') autoCheckAppVersion(false);
  });
})();
