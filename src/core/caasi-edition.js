/* Caasi v41: Dual-Edition Controller, iPad Portrait & iOS Safe-Area Fixes,
   App-Icon Version Refresh (PWA + Firebase), Bilingual Ledger Localization,
   Parent Task Claim Cap Manager (Daily / Every-N-Days / Weekly),
   Weekday 9:30 / Weekend 10:30 Bedtime, AM/PM Brush Teeth (50 pts),
   Full Firebase Task Sync, and Unified Parent Approval Queue */
(function () {
  if (window.__CAASI_EDITION_LOADED__) return;
  window.__CAASI_EDITION_LOADED__ = true;
  const APP_VER = 'v90';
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
      if (!taskId && zSel && window.listedZone) zSel.value = listedZone();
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

  // v58: four categories (study, chores, eating, sleep & sport) and the keeper.
  // v63: every tidy day is paid on its own, so the "all week" tasks for the same thing are switched off, once. Parents can switch them on again.
  window.upgradeCategories = function () {
    state.tasks.forEach(upgradeTaskDomain);
    if (!(state.categoriesVersion >= 2)) state.tasks.forEach((t) => { if (['UPK-01', 'UPK-02', 'UPK-03', 'UPK-04'].includes(t.id)) t.enabled = false; });
    // v74: tasks have no stars any more. The mood counts tasks instead, so it starts fresh: no old day may turn into a caught one.
    if (state.tasks.some((t) => 'stars' in t || 'rarity' in t)) {
      state.tasks.forEach((t) => { delete t.stars; delete t.rarity; });
      if (state.keeper) state.keeper.since = familyNow();
    }
    state.categoriesVersion = CATEGORIES_VERSION;
    if (!state.keeper) state.keeper = { cats: ['study', 'housekeeping'], pace: 'normal', fine: 100, paused: false, since: familyNow() };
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
    if (!(state.categoriesVersion >= CATEGORIES_VERSION)) {
      if (!getCloudEndpoint()) { window.upgradeCategories(); changed = true; }
      else state.tasks.forEach(upgradeTaskDomain); // for display until a parent device upgrades the family
    }

    if (state.configUpdatedAt && getCloudEndpoint()) { // these tasks come from the family's cloud: nothing is added on the quiet
      if (changed) localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return;
    }
    const bedtimeTitleZh = '准时上床睡觉（周一至五 9:30 · 周末 10:30）';
    const bedtimeTitleEn = 'Bedtime On Time (Mon–Fri 9:30 PM · Weekend 10:30 PM)';
    const own = !(getCloudEndpoint() && state.configUpdatedAt); // the task list of a cloud family changes only when a parent changes it
    const ddlTask = state.tasks.find(x => x.id === 'DDL-03');
    if (own && ddlTask && (ddlTask.title === '9:30 准时上床睡觉' || ddlTask.titleEn === 'In Bed by 9:30 PM')) {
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
      if (own && !state.tasks.some(x => x.id === pt.id) && !(state.deletedTaskIds || []).includes(pt.id)) {
        state.tasks.push(JSON.parse(JSON.stringify(pt)));
        changed = true;
      }
      if (Array.isArray(window.DEFAULT_TASKS) && !window.DEFAULT_TASKS.some(x => x.id === pt.id)) {
        window.DEFAULT_TASKS.push(JSON.parse(JSON.stringify(pt)));
      }
    });

    if (own) state.tasks.forEach(q => {
      if (!q.cap) {
        q.cap = getTaskCap(q);
        changed = true;
      }
    });

    if (changed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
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
    const now = familyDate();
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
        .caasi-parent-oura #view-container .grid.grid-cols-1 { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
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
    if (isAuto) { document.getElementById('boot-text').textContent = msg; document.documentElement.classList.add('booting'); } else if (typeof showToast === 'function') showToast(msg, 'info');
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
      if ('caches' in window && !isAuto) { // an update has already stored its files
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => !['caasi-assets-v1', 'caasi-themes-v1', 'caasi-fonts-v1'].includes(k)).map(k => caches.delete(k)) /* themes have their own versions */);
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
        [/^🛸 Easter egg: aliens sent home!$/, '🛸 彩蛋：赶走外星人！'],
        [/^A surprise for chasing the UFO away$/, '及时赶走飞碟的惊喜奖励'],
        [/^🛸 The UFO took something$/, '🛸 被 UFO 抓走了'],
        [/^🛸 The UFO gave it back$/, '🛸 UFO 还回来了'],
        [/^💎 Energy gem complete$/, '💎 能量宝石拼好了'],
        [/^A piece of an energy gem$/, '1/3 块能量宝石'],
        [/^🎁 Surprise opened$/, '🎁 打开了惊喜宝箱'],
        [/^🎁 A surprise from a parent$/, '🎁 家长放进宝箱的惊喜'],
        [/^🔒 Surprise taken back$/, '🔒 收回了一件惊喜'],
        [/^🐔 Jumping game$/, '🐔 玩 Chad 跳一跳'],
        [/^🐔 Jumping game: coins found$/, '🐔 Chad 跳一跳赚到的'],
        [/^🎁 Found in the jumping game$/, '🎁 Chad 跳一跳发现的惊喜'],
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

  /** Any other limit than the ones in the list of the task editor */
  window.openCustomCapModal = function (cap, done) {
    const L = (zh, en) => (activeLang() === 'en' ? en : zh);
    let dlg = document.getElementById('custom-cap-dialog');
    if (!dlg) { dlg = document.createElement('dialog'); dlg.id = 'custom-cap-dialog'; document.body.appendChild(dlg); }
    const num = (id, max, value) => `<input id="${id}" type="number" inputmode="numeric" min="1" max="${max}" value="${value}" class="theme-input w-20 px-3 py-3 text-base text-center">`;
    dlg.innerHTML = `
      <div class="pop-card p-5 space-y-4">
        <div class="flex items-center justify-between"><h3 class="text-base font-bold">${L('最多可以领几次', 'How often at most')}</h3><button type="button" data-cap-close aria-label="${L('关闭', 'Close')}" class="w-9 h-9 rounded-xl surface-alt font-bold">✕</button></div>
        <div class="flex items-center justify-center gap-2 text-sm">${L('每', 'Every')} ${num('custom-cap-days', 30, cap.period === 'week' ? 7 : cap.period === 'days' ? cap.intervalDays : 1)} ${L('天', 'days:')} ${num('custom-cap-max', 20, cap.max || 1)} ${L('次', 'times')}</div>
        <button id="save-custom-cap-btn" type="button" class="btn-3d btn-blue w-full py-3 text-sm">${L('好', 'OK')}</button>
      </div>`;
    const value = (id, max) => Math.max(1, Math.min(max, parseInt(dlg.querySelector(id).value, 10) || 1));
    dlg.querySelector('[data-cap-close]').onclick = () => dlg.close();
    dlg.querySelector('#save-custom-cap-btn').onclick = () => {
      const days = value('#custom-cap-days', 30), max = value('#custom-cap-max', 20);
      dlg.close();
      done(days === 1 ? { period: 'day', max } : { period: 'days', intervalDays: days, max });
    };
    dlg.showModal();
  };

  /** The pairing dialog is for parents, so a paired kid does not see a button for it */
  function longPressForPairing(btn) {
    let timer = 0, done = false;
    const stop = () => clearTimeout(timer);
    btn.addEventListener('pointerdown', () => { stop(); done = false; timer = setTimeout(() => { done = true; Juice.vibrate(30); openKidSyncModal(); }, 1500); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => btn.addEventListener(n, stop));
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('click', (e) => { if (done && btn.contains(e.target)) { done = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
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
              <input id="kid-cloud-db-url" type="password" autocomplete="new-password" class="w-full px-3 py-2.5 rounded-xl border-2 text-xs font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);" placeholder="https://...firebasedatabase.app">
            </div>
            <div>
              <label for="kid-cloud-family-code" class="block text-xs font-bold text-muted mb-1">Family Code / 家庭代码</label>
              <input id="kid-cloud-family-code" type="password" autocomplete="new-password" class="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);" placeholder="Enter Family Code">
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
          // An empty field keeps what is saved. The whole pairing link can be pasted too: a page on the home screen of an iPhone cannot open it.
          const typed = (id) => document.getElementById(id).value.trim(), link = typed('kid-cloud-family-code').match(/[#?&]pair=([\w-]+)/), pair = link && readPairToken(link[1]);
          if (link && !pair) { showToast(activeLang() === 'en' ? 'This link is not complete' : '链接不完整，请重新复制', 'warn'); return; }
          state.cloudSync.dbUrl = pair ? pair.d.trim() : typed('kid-cloud-db-url') || state.cloudSync.dbUrl || DEFAULT_FIREBASE_URL;
          state.cloudSync.familyCode = pair ? pair.c.trim() : typed('kid-cloud-family-code') || state.cloudSync.familyCode;
          if (pair && typeof pair.n === 'string' && pair.n.trim()) state.notifications.ntfyTopic = pair.n.trim();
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
    // What is saved never goes back into the page: stars only, nothing to read or to copy
    const url = document.getElementById('kid-cloud-db-url'), code = document.getElementById('kid-cloud-family-code');
    url.value = code.value = ''; url.placeholder = '********'; code.placeholder = state.cloudSync.familyCode ? '********' : lang === 'en' ? 'Family code or pairing link' : '家庭代码，或粘贴配对链接';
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
    const coinSrc = `./chad/icon-${IS_PARENT_APP ? 'parent-' : ''}192.png`;
    const refreshTip = activeLang() === 'en' ? `${APP_VER} · Tap to refresh PWA & Firebase` : `${APP_VER} · 点一下强制刷新 PWA 与云端数据`;

    const sbIcon = document.getElementById('sidebar-theme-icon');
    if (sbIcon) {
      if (IS_KID_APP && !sbIcon.classList.contains('caasi-icon-ver-wrap')) longPressForPairing(sbIcon);
      sbIcon.classList.add('caasi-icon-ver-wrap');
      sbIcon.setAttribute('data-caasi-refresh-trigger', '1');
      sbIcon.title = refreshTip;
      sbIcon.innerHTML = `<img src="${coinSrc}" alt="Caasi" class="w-8 h-8 rounded-lg"><span class="caasi-icon-ver-badge">${APP_VER}</span>`;
    }

    const kidBar = document.getElementById('kid-top-bar');
    if (kidBar) {
      let mobIconBtn = document.getElementById('mobile-app-icon-refresh-btn');
      if (!mobIconBtn) {
        mobIconBtn = document.createElement('button');
        mobIconBtn.id = 'mobile-app-icon-refresh-btn';
        mobIconBtn.type = 'button';
        mobIconBtn.setAttribute('data-caasi-refresh-trigger', '1');
        mobIconBtn.className = 'lg:hidden caasi-icon-ver-wrap stage-pill w-10 h-10 rounded-2xl active:scale-95 transition-transform';
        kidBar.prepend(mobIconBtn);
        if (IS_KID_APP) longPressForPairing(mobIconBtn);
      }
      // Only a device that is not paired yet shows this, above the farm; later a long press on the icon opens the same dialog
      let pairBtn = document.getElementById('kid-pair-btn');
      if (IS_KID_APP && !pairBtn) {
        pairBtn = document.createElement('button');
        pairBtn.id = 'kid-pair-btn';
        pairBtn.type = 'button';
        pairBtn.className = 'btn-3d btn-blue w-full py-3 mb-2.5 text-base font-bold';
        pairBtn.addEventListener('click', () => { AudioEngine.tap(); openKidSyncModal(); });
        kidBar.after(pairBtn);
      }
      if (pairBtn) {
        pairBtn.textContent = '🔗 Connect to family · 连接家庭';
        pairBtn.classList.toggle('hidden', Boolean(getCloudEndpoint()));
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
      if (!quickParentBtn && kidBar) {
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
        kidBar.insertBefore(quickParentBtn, document.getElementById('kid-lang-btn'));
      }
      if (quickParentBtn) quickParentBtn.classList.remove('hidden');
    } else if (quickParentBtn) {
      quickParentBtn.classList.add('hidden');
    }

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

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-caasi-refresh-trigger="1"]')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      forceRefreshPwaAndFirebase();
      return;
    }

    const openSubEl = e.target.closest('[data-open-submit]');
    if (openSubEl && state.mode === 'child') {
      const tid = openSubEl.getAttribute('data-open-submit');
      const usage = getTaskClaimUsage(tid);
      const lateTask = usage.reached ? null : state.tasks.find(x => x.id === tid);
      if (lateTask && isPastDeadline(lateTask)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        refuseLateClaim(lateTask);
        window.renderShell();
        return;
      }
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

    if (e.target.closest('#sync-status-pill') && IS_KID_APP) {
      e.preventDefault();
      e.stopImmediatePropagation();
      AudioEngine.tap();
      openKidSyncModal();
      return;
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
        // The new service worker first stores all files; its arrival (controllerchange) calls this again and then the page reloads
        const reg = navigator.serviceWorker && navigator.serviceWorker.controller ? await navigator.serviceWorker.getRegistration() : null;
        if (reg) { await reg.update().catch(() => {}); if (reg.installing || reg.waiting) return; }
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
