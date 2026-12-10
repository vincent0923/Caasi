/* Caasi v42: Oura-inspired Flat Minimalist Parent UI (Dark & Light Modes)
   - Toggleable Dark / Light / Auto appearance for eye comfort (Parent Mode only; Kid Edition untouched)
   - Tasks Tab: View & configure tasks by Zone (with Zone Manager), Difficulty, or Category
   - Plain, normal adult wording & icon-first minimal copy */
(function () {
  if (window.__CAASI_PARENT_OURA_V42_LOADED__) return;
  window.__CAASI_PARENT_OURA_V42_LOADED__ = true;

  const IS_PARENT_APP = (window.CAASI_APP_EDITION === 'parent');
  const APPEARANCE_KEY = 'caasi_parent_appearance';
  const TASK_VIEW_KEY = 'caasi_parent_task_view';

  function getParentAppearance() {
    try {
      const v = localStorage.getItem(APPEARANCE_KEY);
      if (v === 'light' || v === 'dark' || v === 'auto') return v;
    } catch (e) {}
    return 'dark';
  }

  function setParentAppearance(mode) {
    try { localStorage.setItem(APPEARANCE_KEY, mode); } catch (e) {}
    applyParentAppearance();
  }

  function resolveParentScheme() {
    const mode = getParentAppearance();
    if (mode === 'light' || mode === 'dark') return mode;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  }

  function getTaskViewMode() {
    try {
      const v = localStorage.getItem(TASK_VIEW_KEY);
      if (v === 'zone' || v === 'difficulty' || v === 'category') return v;
    } catch (e) {}
    return 'zone';
  }

  function setTaskViewMode(v) {
    try { localStorage.setItem(TASK_VIEW_KEY, v); } catch (e) {}
  }

  function ensureColorSchemeMeta(schemeContent) {
    let meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'color-scheme';
      document.head.appendChild(meta);
    }
    meta.content = schemeContent;
  }

  function applyParentAppearance() {
    const active = IS_PARENT_APP && typeof state !== 'undefined' && state.mode === 'parent';
    document.body.classList.toggle('caasi-parent-oura', active);
    if (!active) {
      document.body.classList.remove('caasi-parent-light');
      return;
    }
    const mode = getParentAppearance();
    const resolved = resolveParentScheme();
    const isLight = resolved === 'light';
    document.body.classList.toggle('caasi-parent-light', isLight);
    document.documentElement.style.colorScheme = resolved;
    ensureColorSchemeMeta(mode === 'auto' ? 'light dark' : resolved);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#F3F5F8' : '#0B0E14');
    updateThemeToggleButtons(resolved);
  }

  function updateThemeToggleButtons(resolved) {
    const isLight = resolved === 'light';
    const icon = isLight ? '🌙' : '☀️';
    const label = isLight
      ? (typeof activeLang === 'function' && activeLang() === 'en' ? 'Dark mode' : '深色')
      : (typeof activeLang === 'function' && activeLang() === 'en' ? 'Light mode' : '浅色');
    const mobBtn = document.getElementById('parent-theme-toggle-btn');
    if (mobBtn) {
      mobBtn.textContent = icon;
      mobBtn.title = label;
      mobBtn.setAttribute('aria-label', label);
      mobBtn.setAttribute('aria-pressed', String(isLight));
    }
    const sbBtn = document.getElementById('sidebar-theme-toggle-btn');
    if (sbBtn) {
      sbBtn.textContent = icon;
      sbBtn.title = label;
      sbBtn.setAttribute('aria-label', label);
      sbBtn.setAttribute('aria-pressed', String(isLight));
    }
  }

  function ensureThemeToggleButtons() {
    if (!IS_PARENT_APP) return;
    const mobLang = document.getElementById('mobile-lang-btn');
    if (mobLang && mobLang.parentElement && !document.getElementById('parent-theme-toggle-btn')) {
      const btn = document.createElement('button');
      btn.id = 'parent-theme-toggle-btn';
      btn.type = 'button';
      btn.className = 'btn-3d btn-white px-2.5 h-9 text-sm flex items-center justify-center';
      btn.addEventListener('click', () => {
        const next = resolveParentScheme() === 'light' ? 'dark' : 'light';
        setParentAppearance(next);
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        if (typeof state !== 'undefined' && state.parentTab === 'settings' && typeof window.renderShell === 'function') {
          window.renderShell();
        }
      });
      mobLang.parentElement.insertBefore(btn, mobLang);
    }

    const sbLang = document.getElementById('sidebar-lang-btn');
    if (sbLang && sbLang.parentElement && !document.getElementById('sidebar-theme-toggle-btn')) {
      const btn = document.createElement('button');
      btn.id = 'sidebar-theme-toggle-btn';
      btn.type = 'button';
      btn.className = 'btn-3d btn-white w-12 h-10 text-base flex items-center justify-center';
      btn.addEventListener('click', () => {
        const next = resolveParentScheme() === 'light' ? 'dark' : 'light';
        setParentAppearance(next);
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        if (typeof state !== 'undefined' && state.parentTab === 'settings' && typeof window.renderShell === 'function') {
          window.renderShell();
        }
      });
      sbLang.parentElement.insertBefore(btn, sbLang);
    }
    updateThemeToggleButtons(resolveParentScheme());
  }

  function injectOuraFlatStyles() {
    if (document.getElementById('caasi-parent-oura-v42-css')) return;
    const style = document.createElement('style');
    style.id = 'caasi-parent-oura-v42-css';
    style.textContent = `
      /* ===== Oura Dark (Default) ===== */
      body.caasi-parent-oura {
        --bg-page: #0B0E14;
        --bg-base: #0B0E14;
        --bg-pattern: none;
        --bg-size: auto;
        --surface: #141923;
        --surface-alt: #1B2230;
        --surface-gold: #171D29;
        --border: rgba(255, 255, 255, 0.08);
        --border-bottom: rgba(255, 255, 255, 0.08);
        --gold-border: rgba(212, 175, 110, 0.28);
        --gold-bottom: rgba(212, 175, 110, 0.28);
        --ink: #F3F5F8;
        --ink-muted: #8E99AD;
        --accent-1: #F87171;
        --accent-1-dark: #EF4444;
        --accent-2: #60A5FA;
        --accent-2-dark: #2563EB;
        --accent-3: #4FD1C5;
        --accent-3-dark: #14B8A6;
        --accent-gold: #E5C07B;
        --accent-gold-dark: #D4AF6E;
        --accent-gold-ink: #0B0E14;
        --accent-purple: #60A5FA;
        --accent-purple-dark: #2563EB;
        --radius-card: 16px;
        --radius-btn: 10px;
        --card-shadow: none;
        --oura-nav-bg: rgba(11, 14, 20, 0.94);
        --oura-input-bg: #0F131B;
        --oura-input-border: rgba(255, 255, 255, 0.12);
        --oura-btn-white-bg: #1E2534;
        --oura-btn-white-ink: #E2E8F0;
        --oura-btn-red-bg: rgba(239, 68, 68, 0.14);
        --oura-btn-red-ink: #FCA5A5;
        --oura-btn-gold-bg: #252018;
        --oura-badge-bg: rgba(255, 255, 255, 0.06);
        --font-main: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "PingFang SC", "Noto Sans SC", system-ui, sans-serif;
        background-color: var(--bg-page) !important;
        background-image: none !important;
        color: var(--ink) !important;
        font-family: var(--font-main) !important;
        -webkit-font-smoothing: antialiased;
      }

      /* ===== Oura Light (Eye-Friendly Warm/Cool Paper) ===== */
      body.caasi-parent-oura.caasi-parent-light {
        --bg-page: #F3F5F8;
        --bg-base: #F3F5F8;
        --surface: #FFFFFF;
        --surface-alt: #EDF1F6;
        --surface-gold: #FCF9F2;
        --border: rgba(15, 23, 42, 0.09);
        --border-bottom: rgba(15, 23, 42, 0.09);
        --gold-border: rgba(180, 130, 40, 0.28);
        --gold-bottom: rgba(180, 130, 40, 0.28);
        --ink: #0F172A;
        --ink-muted: #64748B;
        --accent-1: #DC2626;
        --accent-1-dark: #B91C1C;
        --accent-2: #2563EB;
        --accent-2-dark: #1D4ED8;
        --accent-3: #0D9488;
        --accent-3-dark: #0F766E;
        --accent-gold: #B45309;
        --accent-gold-dark: #92400E;
        --accent-gold-ink: #FFFFFF;
        --accent-purple: #2563EB;
        --accent-purple-dark: #1D4ED8;
        --oura-nav-bg: rgba(243, 245, 248, 0.92);
        --oura-input-bg: #FFFFFF;
        --oura-input-border: rgba(15, 23, 42, 0.14);
        --oura-btn-white-bg: #FFFFFF;
        --oura-btn-white-ink: #1E293B;
        --oura-btn-red-bg: rgba(220, 38, 38, 0.09);
        --oura-btn-red-ink: #B91C1C;
        --oura-btn-gold-bg: #FEF3C7;
        --oura-badge-bg: rgba(15, 23, 42, 0.06);
      }

      body.caasi-parent-oura::before {
        background: var(--bg-page) !important;
      }

      body.caasi-parent-oura .pop-card,
      body.caasi-parent-oura .pop-card-gold,
      body.caasi-parent-oura .finch-row {
        background: var(--surface) !important;
        border: 1px solid var(--border) !important;
        border-bottom: 1px solid var(--border) !important;
        box-shadow: none !important;
        border-radius: 16px !important;
        transform: none !important;
      }

      body.caasi-parent-oura .pop-card-gold {
        background: var(--surface-gold) !important;
        border-color: var(--gold-border) !important;
      }

      body.caasi-parent-oura .surface-alt {
        background: var(--surface-alt) !important;
        border-color: var(--border) !important;
      }

      body.caasi-parent-oura .btn-3d {
        border: 1px solid var(--border) !important;
        border-bottom-width: 1px !important;
        border-radius: 10px !important;
        transform: none !important;
        box-shadow: none !important;
        letter-spacing: 0 !important;
        text-transform: none !important;
        font-weight: 600 !important;
        transition: background-color 0.15s ease, opacity 0.15s ease, transform 0.1s ease;
      }
      body.caasi-parent-oura .btn-3d:active:not(:disabled) {
        transform: scale(0.98) !important;
        box-shadow: none !important;
      }

      body.caasi-parent-oura .btn-white {
        background: var(--oura-btn-white-bg) !important;
        color: var(--oura-btn-white-ink) !important;
        border-color: var(--border) !important;
      }
      body.caasi-parent-oura .btn-blue,
      body.caasi-parent-oura .btn-purple {
        background: #2563EB !important;
        color: #FFFFFF !important;
        border-color: rgba(37, 99, 235, 0.45) !important;
      }
      body.caasi-parent-oura .btn-green {
        background: #15803D !important;
        background-image: none !important;
        color: #FFFFFF !important;
        border-color: rgba(21, 128, 61, 0.40) !important;
      }
      body.caasi-parent-oura .btn-gold {
        background: var(--oura-btn-gold-bg) !important;
        background-image: none !important;
        color: var(--accent-gold) !important;
        border-color: var(--gold-border) !important;
      }
      body.caasi-parent-oura .btn-red {
        background: var(--oura-btn-red-bg) !important;
        background-image: none !important;
        color: var(--oura-btn-red-ink) !important;
        border-color: rgba(239, 68, 68, 0.30) !important;
      }

      body.caasi-parent-oura .stage-pill {
        background: var(--surface) !important;
        color: var(--ink) !important;
        border: 1px solid var(--border) !important;
        border-radius: 12px !important;
        transform: none !important;
        box-shadow: none !important;
      }

      body.caasi-parent-oura nav[aria-label],
      body.caasi-parent-oura .mobile-dock,
      body.caasi-parent-oura aside {
        background: var(--oura-nav-bg) !important;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border-color: var(--border) !important;
        border-top-width: 1px !important;
      }

      body.caasi-parent-oura .theme-input,
      body.caasi-parent-oura input,
      body.caasi-parent-oura select,
      body.caasi-parent-oura textarea {
        background: var(--oura-input-bg) !important;
        color: var(--ink) !important;
        border: 1px solid var(--oura-input-border) !important;
        border-radius: 10px !important;
        box-shadow: none !important;
        font-weight: 500 !important;
      }
      body.caasi-parent-oura input:focus,
      body.caasi-parent-oura select:focus,
      body.caasi-parent-oura textarea:focus {
        outline: none !important;
        border-color: #2563EB !important;
      }

      body.caasi-parent-oura h1,
      body.caasi-parent-oura h2,
      body.caasi-parent-oura h3,
      body.caasi-parent-oura h4 {
        font-weight: 600 !important;
        letter-spacing: -0.01em;
      }
      body.caasi-parent-oura .font-black {
        font-weight: 600 !important;
      }
      body.caasi-parent-oura .text-muted {
        color: var(--ink-muted) !important;
      }

      body.caasi-parent-oura .caasi-cap-btn {
        background: var(--surface) !important;
        border: 1px solid var(--border) !important;
        border-radius: 8px !important;
        font-weight: 500 !important;
        color: var(--ink-muted) !important;
      }
      body.caasi-parent-oura .caasi-cap-btn.active {
        background: #2563EB !important;
        border-color: #2563EB !important;
        color: #FFFFFF !important;
      }

      body.caasi-parent-oura .oura-seg {
        background: var(--surface-alt);
        border: 1px solid var(--border);
        border-radius: 12px;
        padding: 3px;
        display: inline-flex;
        gap: 3px;
      }
      body.caasi-parent-oura .oura-seg-btn {
        border-radius: 9px;
        padding: 6px 12px;
        font-size: 12px;
        font-weight: 600;
        color: var(--ink-muted);
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      body.caasi-parent-oura .oura-seg-btn.active {
        background: var(--surface);
        color: var(--ink);
        border: 1px solid var(--border);
      }

      body.caasi-parent-oura dialog {
        background: transparent !important;
      }
      body.caasi-parent-oura dialog .pop-card {
        background: var(--surface) !important;
        border: 1px solid var(--border) !important;
      }

      body.caasi-parent-oura details > summary::-webkit-details-marker {
        display: none;
      }
      body.caasi-parent-oura .oura-chev {
        transition: transform 0.18s ease;
      }
      body.caasi-parent-oura details[open] .oura-chev {
        transform: rotate(180deg);
      }
    `;
    document.head.appendChild(style);
  }

  function cleanParentTabLabels() {
    if (!IS_PARENT_APP || typeof I18N === 'undefined') return;
    if (I18N.zh && I18N.zh.tabsParent) {
      I18N.zh.tabsParent.approvals = '审批';
      I18N.zh.tabsParent.adhoc = '加分';
      I18N.zh.tabsParent.tasks = '任务';
      I18N.zh.tabsParent.redeem = '兑换';
      I18N.zh.tabsParent.settings = '设置';
      I18N.zh.reviewBtn = '评分';
      I18N.zh.noPendingTitle = '暂无待审批';
      I18N.zh.noPendingSub = '';
      I18N.zh.taskMgrTitle = '任务';
      I18N.zh.taskMgrSub = '';
      I18N.zh.addQuestBtn = '新增';
      I18N.zh.editBtn = '✏️';
      I18N.zh.enabledBtn = '开';
      I18N.zh.disabledBtn = '关';
    }
    if (I18N.en && I18N.en.tabsParent) {
      I18N.en.tabsParent.approvals = 'Review';
      I18N.en.tabsParent.adhoc = 'Award';
      I18N.en.tabsParent.tasks = 'Tasks';
      I18N.en.tabsParent.redeem = 'Redeem';
      I18N.en.tabsParent.settings = 'Settings';
      I18N.en.reviewBtn = 'Review';
      I18N.en.noPendingTitle = 'All clear';
      I18N.en.noPendingSub = '';
      I18N.en.taskMgrTitle = 'Tasks';
      I18N.en.taskMgrSub = '';
      I18N.en.addQuestBtn = 'Add';
      I18N.en.editBtn = '✏️';
      I18N.en.enabledBtn = 'ON';
      I18N.en.disabledBtn = 'OFF';
    }
  }

  /* ===== Helper: Render One Flat Task Row ===== */
  function renderFlatTaskRow(q, viewMode, lang) {
    const rMeta = getRarityMeta(q.rarity);
    const dMeta = getDomainMeta(q.domain);
    const zMeta = getZoneMeta(q.zone);
    const stars = typeof getTaskStars === 'function' ? getTaskStars(q) : 2;
    const cap = typeof getTaskCap === 'function' ? getTaskCap(q) : { period: 'none', max: 0 };
    const usage = typeof getTaskClaimUsage === 'function' ? getTaskClaimUsage(q.id) : { used: 0 };

    const presets = [
      { key: 'none:0:0', label: '∞', p: 'none', m: 0, d: 0 },
      { key: 'day:1:0', label: lang === 'en' ? '1/d' : '1/天', p: 'day', m: 1, d: 0 },
      { key: 'day:2:0', label: lang === 'en' ? '2/d' : '2/天', p: 'day', m: 2, d: 0 },
      { key: 'days:1:3', label: lang === 'en' ? '1/3d' : '1/3天', p: 'days', m: 1, d: 3 },
      { key: 'week:1:0', label: lang === 'en' ? '1/w' : '1/周', p: 'week', m: 1, d: 0 },
      { key: 'week:2:0', label: lang === 'en' ? '2/w' : '2/周', p: 'week', m: 2, d: 0 }
    ];
    const curKey = `${cap.period}:${cap.max}:${cap.period === 'days' ? (cap.intervalDays || 3) : 0}`;
    const isPreset = presets.some(pr => pr.key === curKey);

    return `
      <div class="p-3 rounded-xl border surface-alt ${q.enabled ? '' : 'opacity-50'} space-y-2.5">
        <div class="flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 min-w-0 flex-1">
            <span class="w-9 h-9 rounded-xl border flex items-center justify-center text-lg shrink-0" style="background:var(--surface);border-color:var(--border);">${q.icon || '⭐'}</span>
            <div class="min-w-0 flex-1">
              <div class="text-sm font-semibold truncate">${taskTitle(q)}</div>
              <div class="flex flex-wrap items-center gap-1.5 mt-0.5 text-[11px] text-muted">
                <span style="color:${rMeta.color};">${'★'.repeat(stars)}</span>
                <span>·</span>
                <span>${dMeta.label}</span>
                ${viewMode !== 'zone' ? `<span>·</span><span>${zMeta.label}</span>` : ''}
                <span>·</span>
                <span class="font-semibold tabular-nums" style="color:var(--accent-gold);">${q.basePoints}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-edit-task="${q.id}" title="${lang === 'en' ? 'Edit' : '编辑'}" class="btn-3d btn-white w-8 h-8 text-xs flex items-center justify-center">✏️</button>
            <button type="button" data-toggle-task="${q.id}" class="btn-3d ${q.enabled ? 'btn-green' : 'btn-white'} px-2.5 h-8 text-xs">${q.enabled ? (lang === 'en' ? 'ON' : '开') : (lang === 'en' ? 'OFF' : '关')}</button>
          </div>
        </div>

        ${viewMode === 'difficulty' ? `
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
            <div class="flex items-center gap-1">
              ${[1, 2, 3, 4].map(st => `
                <button type="button" data-quick-star="${q.id}" data-star-val="${st}" class="caasi-cap-btn ${stars === st ? 'active' : ''}">${'★'.repeat(st)}</button>
              `).join('')}
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-quick-pts="${q.id}" data-pts-delta="-50" class="caasi-cap-btn">-50</button>
              <span class="text-xs font-semibold tabular-nums px-1.5" style="color:var(--accent-gold);">${q.basePoints}</span>
              <button type="button" data-quick-pts="${q.id}" data-pts-delta="50" class="caasi-cap-btn">+50</button>
            </div>
          </div>
        ` : ''}

        <div class="caasi-parent-cap-row flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-[var(--border)]">
          <div class="flex flex-wrap items-center gap-1">
            <span class="text-[11px] text-muted mr-0.5">⏱️</span>
            ${presets.map(pr => `<button type="button" data-set-cap-task="${q.id}" data-cap-period="${pr.p}" data-cap-max="${pr.m}" data-cap-days="${pr.d}" class="caasi-cap-btn ${curKey === pr.key ? 'active' : ''}">${pr.label}</button>`).join('')}
            <button type="button" data-custom-cap-task="${q.id}" class="caasi-cap-btn ${!isPreset ? 'active' : ''}">⚙️${!isPreset && typeof formatCapLabel === 'function' ? ' ' + formatCapLabel(cap, lang) : ''}</button>
          </div>
          ${cap.period !== 'none' ? `<span class="text-[11px] text-muted tabular-nums">${usage.used}/${cap.max}</span>` : ''}
        </div>
      </div>
    `;
  }

  /* ===== Zone Manager Modal ===== */
  function openZoneManagerModal() {
    const lang = activeLang();
    let dlg = document.getElementById('parent-zone-manager-dialog');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'parent-zone-manager-dialog';
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg || e.target.closest('[data-close-dialog="parent-zone-manager-dialog"]')) {
          dlg.close();
          return;
        }
        const delId = e.target.closest('[data-zm-del]')?.getAttribute('data-zm-del');
        if (delId) {
          const rows = dlg.querySelectorAll('.zm-row');
          if (rows.length <= 1) {
            showToast(activeLang() === 'en' ? 'Keep at least 1 zone' : '至少保留 1 个分区', 'warn');
            return;
          }
          e.target.closest('.zm-row')?.remove();
          return;
        }
        if (e.target.closest('#zm-add-row-btn')) {
          const list = document.getElementById('zm-rows-list');
          if (!list) return;
          const row = document.createElement('div');
          row.className = 'zm-row flex items-center gap-1.5';
          const newId = 'zone_' + Date.now();
          row.setAttribute('data-zone-id', newId);
          row.innerHTML = `
            <input type="text" class="zm-icon theme-input w-11 px-1.5 py-2 text-center text-base" value="📍" maxlength="4">
            <input type="text" class="zm-zh theme-input flex-1 min-w-0 px-2.5 py-2 text-xs" placeholder="${activeLang() === 'en' ? 'Chinese name' : '中文名称'}">
            <input type="text" class="zm-en theme-input flex-1 min-w-0 px-2.5 py-2 text-xs" placeholder="${activeLang() === 'en' ? 'English name' : '英文名称'}">
            <button type="button" data-zm-del="${newId}" class="btn-3d btn-red w-8 h-8 text-xs shrink-0">✕</button>
          `;
          list.appendChild(row);
          row.querySelector('.zm-zh')?.focus();
          return;
        }
        if (e.target.closest('#zm-save-btn')) {
          const rows = Array.from(dlg.querySelectorAll('.zm-row'));
          const nextZones = [];
          rows.forEach((r, idx) => {
            const id = r.getAttribute('data-zone-id') || ('zone_' + Date.now() + '_' + idx);
            const icon = (r.querySelector('.zm-icon')?.value || '📍').trim() || '📍';
            const labelZh = (r.querySelector('.zm-zh')?.value || '').trim();
            const labelEn = (r.querySelector('.zm-en')?.value || '').trim();
            if (!labelZh && !labelEn) return;
            nextZones.push({
              id,
              icon,
              labelZh: labelZh || labelEn,
              labelEn: labelEn || labelZh
            });
          });
          if (nextZones.length === 0) {
            showToast(activeLang() === 'en' ? 'Add at least 1 zone' : '请至少保留 1 个分区', 'warn');
            return;
          }
          const validIds = new Set(nextZones.map(z => z.id));
          const fallbackId = nextZones[0].id;
          (state.tasks || []).forEach(q => {
            if (!validIds.has(q.zone)) q.zone = fallbackId;
          });
          state.profile.zones = nextZones;
          if (typeof window.syncManagedZonesToGlobal === 'function') window.syncManagedZonesToGlobal();
          saveState(true);
          dlg.close();
          if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
          showToast(activeLang() === 'en' ? 'Zones saved' : '分区已保存并同步', 'success');
          renderShell();
        }
      });
      document.body.appendChild(dlg);
    }

    const zones = typeof window.getManagedZones === 'function' ? window.getManagedZones() : [];
    dlg.innerHTML = `
      <div class="pop-card p-5 space-y-4 w-[92vw] max-w-md">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold">📍 ${lang === 'en' ? 'Manage Zones' : '管理分区'}</h3>
          <button type="button" data-close-dialog="parent-zone-manager-dialog" class="w-8 h-8 rounded-xl surface-alt text-xs">✕</button>
        </div>
        <div id="zm-rows-list" class="space-y-2 max-h-[55vh] overflow-y-auto pr-0.5">
          ${zones.map(z => `
            <div class="zm-row flex items-center gap-1.5" data-zone-id="${z.id}">
              <input type="text" class="zm-icon theme-input w-11 px-1.5 py-2 text-center text-base" value="${z.icon}" maxlength="4">
              <input type="text" class="zm-zh theme-input flex-1 min-w-0 px-2.5 py-2 text-xs" value="${z.labelZh}" placeholder="中文">
              <input type="text" class="zm-en theme-input flex-1 min-w-0 px-2.5 py-2 text-xs" value="${z.labelEn}" placeholder="English">
              <button type="button" data-zm-del="${z.id}" class="btn-3d btn-red w-8 h-8 text-xs shrink-0">✕</button>
            </div>
          `).join('')}
        </div>
        <div class="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
          <button id="zm-add-row-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">＋ ${lang === 'en' ? 'Zone' : '新增分区'}</button>
          <button id="zm-save-btn" type="button" class="btn-3d btn-blue px-5 py-2 text-xs">${lang === 'en' ? 'Save' : '保存'}</button>
        </div>
      </div>
    `;
    dlg.showModal();
  }

  if (IS_PARENT_APP) {
    injectOuraFlatStyles();
    cleanParentTabLabels();

    /* ===== 1. Minimalist Approvals ===== */
    window.renderParentApprovals = function (container) {
      const lang = activeLang();
      const pending = (state.submissions || []).filter(s => s.status === 'pending');

      container.innerHTML = `
        <div class="pop-card p-4 sm:p-5">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-lg font-semibold">${lang === 'en' ? 'Review' : '待审批'}</h2>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums" style="background:${pending.length ? 'var(--oura-btn-red-bg)' : 'var(--oura-badge-bg)'};color:${pending.length ? 'var(--oura-btn-red-ink)' : 'var(--ink-muted)'};">${pending.length}</span>
          </div>
          ${pending.length === 0 ? `
            <div class="text-center py-10 surface-alt rounded-2xl border">
              <div class="text-2xl mb-1.5 opacity-80">✓</div>
              <p class="text-sm text-muted">${lang === 'en' ? 'No pending requests' : '暂无待审批'}</p>
            </div>
          ` : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${pending.map(sub => `
                <div class="p-4 rounded-2xl border surface-alt flex flex-col justify-between gap-3">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-sm font-semibold truncate">${sub.taskTitle}</span>
                      <span class="text-[11px] text-muted shrink-0 tabular-nums">${formatTime(sub.createdAt)}</span>
                    </div>
                    ${(sub.checkedSubItems && sub.checkedSubItems.length) ? `<div class="flex flex-wrap gap-1 mt-1.5">${sub.checkedSubItems.map(z => `<span class="px-2 py-0.5 rounded-md border text-[10px] text-muted">✓ ${z}</span>`).join('')}</div>` : ''}
                    ${sub.childNote ? `<p class="text-xs text-muted mt-1.5">“${sub.childNote}”</p>` : ''}
                  </div>
                  <div class="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--border)]">
                    <div class="flex items-center gap-2">
                      <span class="text-sm font-semibold tabular-nums" style="color:var(--accent-gold);">${sub.basePoints}</span>
                      ${(sub.beforePhoto || sub.afterPhoto) ? `<span class="text-xs" title="Photo">📸</span>` : ''}
                    </div>
                    <button type="button" data-open-approve="${sub.id}" class="btn-3d btn-blue px-3.5 py-1.5 text-xs">${lang === 'en' ? 'Review' : '评分'}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      `;
    };

    /* ===== 2. Minimalist Award ===== */
    window.renderParentAdhocAndAward = function (container) {
      const lang = activeLang();
      const upkeepTasks = (state.tasks || []).filter(x => x.enabled && (x.rarity === 'legendary' || x.id.startsWith('UPK-')));
      const quickChips = lang === 'en'
        ? ['Garden', 'Parcels', 'Dinner table', 'Garage']
        : ['打扫花园', '收包裹', '擦餐桌', '整理车库'];

      container.innerHTML = `
        <div class="space-y-4">
          <div class="pop-card p-4 sm:p-5">
            <h2 class="text-lg font-semibold mb-3">${lang === 'en' ? 'Award Points' : '临时加分'}</h2>
            <form id="parent-adhoc-form" class="space-y-3">
              <div>
                <input id="adhoc-title-input" type="text" required placeholder="${lang === 'en' ? 'Reason' : '事由'}" class="theme-input w-full px-3.5 py-2.5 text-sm">
                <div class="flex flex-wrap gap-1.5 mt-2">
                  ${quickChips.map(c => `<button type="button" data-padhoc-fill="${c}" class="text-xs px-2.5 py-1 rounded-lg surface-alt border text-muted">${c}</button>`).join('')}
                </div>
              </div>
              <div class="p-3 rounded-xl surface-alt border flex items-center justify-between gap-3">
                <span id="padhoc-equiv" class="text-xs text-muted tabular-nums">≈ $${(parentAdhocPoints / 100).toFixed(0)}</span>
                <div class="flex items-center gap-2">
                  <button id="padhoc-minus" type="button" class="btn-3d btn-white px-3 py-1.5 text-xs">-100</button>
                  <span id="padhoc-pts-display" class="text-xl font-semibold min-w-[64px] text-center tabular-nums" style="color:var(--accent-gold);">${parentAdhocPoints}</span>
                  <button id="padhoc-plus" type="button" class="btn-3d btn-white px-3 py-1.5 text-xs">+100</button>
                </div>
              </div>
              <input id="adhoc-note-input" type="text" placeholder="${lang === 'en' ? 'Note (optional)' : '备注（选填）'}" class="theme-input w-full px-3.5 py-2 text-sm">
              <button type="submit" class="btn-3d btn-blue w-full py-2.5 text-sm">${lang === 'en' ? 'Award' : '确认加分'}</button>
            </form>
          </div>

          ${upkeepTasks.length ? `
            <div class="pop-card p-4 sm:p-5">
              <h3 class="text-base font-semibold mb-3">${lang === 'en' ? 'Weekly Bonus' : '周期奖励'}</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                ${upkeepTasks.map(q => `
                  <div class="p-3 rounded-xl surface-alt border flex items-center justify-between gap-3">
                    <div class="min-w-0">
                      <div class="text-sm font-medium truncate">${taskTitle(q)}</div>
                      <div class="text-xs tabular-nums" style="color:var(--accent-gold);">+${q.basePoints}</div>
                    </div>
                    <button type="button" data-quick-award="${q.id}" class="btn-3d btn-gold shrink-0 px-3 py-1.5 text-xs">+</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    };

    /* ===== 3. Tasks Tab: View & Configure by Zone / Difficulty / Category ===== */
    window.renderParentTasks = function (container) {
      const lang = activeLang();
      const viewMode = getTaskViewMode();
      const tasks = state.tasks || [];
      const zones = typeof window.getManagedZones === 'function' ? window.getManagedZones() : [];

      let groups = [];
      if (viewMode === 'zone') {
        groups = zones.map(z => ({
          key: z.id,
          icon: z.icon,
          title: lang === 'en' ? z.labelEn : z.labelZh,
          addAttr: `data-add-task-zone="${z.id}"`,
          items: tasks.filter(q => q.zone === z.id)
        }));
        const knownIds = new Set(zones.map(z => z.id));
        const unmapped = tasks.filter(q => !knownIds.has(q.zone));
        if (unmapped.length) {
          groups.push({
            key: '_other',
            icon: '📍',
            title: lang === 'en' ? 'Other' : '其他',
            addAttr: '',
            items: unmapped
          });
        }
      } else if (viewMode === 'difficulty') {
        const tiers = [
          { rarity: 'legendary', stars: 4, icon: '★★★★', title: lang === 'en' ? '4-Star' : '4星' },
          { rarity: 'epic', stars: 3, icon: '★★★', title: lang === 'en' ? '3-Star' : '3星' },
          { rarity: 'rare', stars: 2, icon: '★★', title: lang === 'en' ? '2-Star' : '2星' },
          { rarity: 'common', stars: 1, icon: '★', title: lang === 'en' ? '1-Star' : '1星' }
        ];
        groups = tiers.map(tr => ({
          key: tr.rarity,
          icon: tr.icon,
          title: tr.title,
          addAttr: `data-add-task-rarity="${tr.rarity}"`,
          items: tasks.filter(q => (typeof getTaskStars === 'function' ? getTaskStars(q) : 2) === tr.stars)
        }));
      } else {
        const domains = typeof QUEST_DOMAINS !== 'undefined' ? QUEST_DOMAINS : [];
        groups = domains.map(d => ({
          key: d.id,
          icon: d.icon,
          title: lang === 'en' ? d.labelEn : d.labelZh,
          addAttr: `data-add-task-domain="${d.id}"`,
          items: tasks.filter(q => q.domain === d.id)
        }));
      }

      container.innerHTML = `
        <div class="space-y-3">
          <!-- Top Header + Mode Switcher -->
          <div class="pop-card p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="oura-seg" role="tablist" aria-label="Task grouping">
                <button type="button" data-task-view="zone" class="oura-seg-btn ${viewMode === 'zone' ? 'active' : ''}">📍 ${lang === 'en' ? 'Zone' : '分区'}</button>
                <button type="button" data-task-view="difficulty" class="oura-seg-btn ${viewMode === 'difficulty' ? 'active' : ''}">⭐ ${lang === 'en' ? 'Level' : '难度'}</button>
                <button type="button" data-task-view="category" class="oura-seg-btn ${viewMode === 'category' ? 'active' : ''}">🏷️ ${lang === 'en' ? 'Type' : '类别'}</button>
              </div>
              <div class="flex items-center gap-1.5">
                <button id="sync-tasks-firebase-btn" type="button" title="${lang === 'en' ? 'Sync to Firebase' : '同步到云端'}" class="btn-3d btn-white w-9 h-9 text-sm flex items-center justify-center">☁️</button>
                <button id="add-new-task-btn" type="button" title="${lang === 'en' ? 'Add Task' : '新增任务'}" class="btn-3d btn-blue px-3 h-9 text-xs flex items-center gap-1">＋</button>
              </div>
            </div>

            ${viewMode === 'zone' ? `
              <div class="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-[var(--border)]">
                ${zones.map(z => {
                  const cnt = tasks.filter(q => q.zone === z.id).length;
                  return `<span class="text-xs px-2.5 py-1 rounded-lg surface-alt border flex items-center gap-1">${z.icon} ${lang === 'en' ? z.labelEn : z.labelZh} <span class="text-[10px] text-muted tabular-nums">${cnt}</span></span>`;
                }).join('')}
                <button id="open-zone-manager-btn" type="button" class="btn-3d btn-white px-2.5 py-1 text-xs">⚙️ ${lang === 'en' ? 'Zones' : '管理分区'}</button>
              </div>
            ` : ''}
          </div>

          <!-- Grouped Task Cards -->
          ${groups.map((g, idx) => `
            <details class="pop-card p-3.5 sm:p-4" ${idx < 2 || g.items.length > 0 ? 'open' : ''}>
              <summary class="cursor-pointer list-none flex items-center justify-between gap-2 select-none">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-base">${g.icon}</span>
                  <h3 class="text-sm sm:text-base font-semibold truncate">${g.title}</h3>
                  <span class="text-xs px-2 py-0.5 rounded-full surface-alt border text-muted tabular-nums">${g.items.length}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  ${g.addAttr ? `<button type="button" ${g.addAttr} title="${lang === 'en' ? 'Add here' : '在此新增'}" class="btn-3d btn-white w-7 h-7 text-xs flex items-center justify-center">＋</button>` : ''}
                  <span class="oura-chev text-xs text-muted">▾</span>
                </div>
              </summary>
              <div class="mt-3 pt-3 border-t border-[var(--border)] space-y-2">
                ${g.items.length === 0
                  ? `<div class="text-center py-4 text-xs text-muted">${lang === 'en' ? 'No tasks' : '暂无任务'}</div>`
                  : g.items.map(q => renderFlatTaskRow(q, viewMode, lang)).join('')}
              </div>
            </details>
          `).join('')}
        </div>
      `;
    };

    /* ===== 4. Minimalist Settings (Appearance + Flat Collapsible Accordion) ===== */
    window.renderParentSettings = function (container) {
      const isEn = activeLang() === 'en';
      const lv = getLevelInfo();
      const connected = Boolean(getCloudEndpoint());
      const appMode = getParentAppearance();

      container.innerHTML = `
        <div class="space-y-3">
          <!-- Appearance (Dark / Light / Auto) -->
          <div class="pop-card p-4 sm:p-5 flex items-center justify-between gap-3">
            <h3 class="text-base font-semibold">👁️ ${isEn ? 'Appearance' : '界面显示'}</h3>
            <div class="oura-seg">
              <button type="button" data-set-appearance="dark" class="oura-seg-btn ${appMode === 'dark' ? 'active' : ''}">🌙 ${isEn ? 'Dark' : '深色'}</button>
              <button type="button" data-set-appearance="light" class="oura-seg-btn ${appMode === 'light' ? 'active' : ''}">☀️ ${isEn ? 'Light' : '浅色'}</button>
              <button type="button" data-set-appearance="auto" class="oura-seg-btn ${appMode === 'auto' ? 'active' : ''}">🌗 ${isEn ? 'Auto' : '自动'}</button>
            </div>
          </div>

          <!-- Cloud Sync -->
          <div class="pop-card p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base font-semibold">☁️ ${isEn ? 'Cloud Sync' : '云端同步'}</h3>
              <span class="text-xs px-2.5 py-0.5 rounded-full surface-alt border" style="color:${connected ? 'var(--accent-3)' : 'var(--ink-muted)'};">
                ${connected ? (isEn ? '● Connected' : '● 已连接') : (isEn ? '○ Local' : '○ 本机')}
              </span>
            </div>
            <div class="space-y-2.5 max-w-lg">
              <input id="cloud-db-url" type="url" value="${state.cloudSync.dbUrl || 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app'}" placeholder="Firebase URL" class="theme-input w-full px-3 py-2 text-xs">
              <input id="cloud-family-code" type="text" value="${state.cloudSync.familyCode}" placeholder="${isEn ? 'Family Code' : '家庭代码'}" class="theme-input w-full px-3 py-2 text-sm">
              <div class="flex flex-wrap gap-2">
                <button id="save-cloud-btn" type="button" class="btn-3d btn-blue px-3.5 py-2 text-xs">${isEn ? 'Save' : '保存'}</button>
                <button id="pull-cloud-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">🔄 ${isEn ? 'Sync' : '同步'}</button>
                <button id="copy-pair-link-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">🔗 ${isEn ? 'Pair Link' : '配对链接'}</button>
              </div>
              <input id="pair-link-preview" type="text" readonly value="" class="hidden theme-input w-full px-3 py-1.5 text-[11px] font-mono select-all">
            </div>
          </div>

          <!-- Calibration (Collapsible) -->
          <details class="pop-card p-4 sm:p-5">
            <summary class="cursor-pointer list-none flex items-center justify-between gap-2 select-none">
              <div class="flex items-center gap-2">
                <h3 class="text-base font-semibold">🎚️ ${isEn ? 'Profile Calibration' : '数据校准'}</h3>
                <span class="text-xs px-2 py-0.5 rounded-full surface-alt border tabular-nums" style="color:var(--accent-gold);">LV.${lv.level}</span>
              </div>
              <span class="oura-chev text-xs text-muted">▾</span>
            </summary>
            <div class="mt-4 pt-3.5 border-t border-[var(--border)] space-y-3">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div class="surface-alt rounded-xl p-3 border">
                  <label class="block text-xs text-muted mb-1.5">${isEn ? 'Level' : '等级'}</label>
                  <input id="cal-level-input" type="number" min="0" max="99" value="${lv.level}" class="theme-input w-full px-3 py-1.5 text-sm tabular-nums mb-2">
                  <div class="grid grid-cols-4 gap-1">
                    <button type="button" data-cal-step="level" data-delta="-5" class="btn-3d btn-white py-1 text-[11px]">-5</button>
                    <button type="button" data-cal-step="level" data-delta="-1" class="btn-3d btn-white py-1 text-[11px]">-1</button>
                    <button type="button" data-cal-step="level" data-delta="1" class="btn-3d btn-white py-1 text-[11px]">+1</button>
                    <button type="button" data-cal-step="level" data-delta="5" class="btn-3d btn-white py-1 text-[11px]">+5</button>
                  </div>
                </div>
                <div class="surface-alt rounded-xl p-3 border">
                  <label class="block text-xs text-muted mb-1.5">${isEn ? 'C Coins' : '积分'}</label>
                  <input id="cal-points-input" type="number" min="0" step="100" value="${state.profile.currentPoints}" class="theme-input w-full px-3 py-1.5 text-sm tabular-nums mb-2">
                  <div class="grid grid-cols-4 gap-1">
                    <button type="button" data-cal-step="points" data-delta="-100" class="btn-3d btn-white py-1 text-[11px]">-100</button>
                    <button type="button" data-cal-step="points" data-delta="100" class="btn-3d btn-white py-1 text-[11px]">+100</button>
                    <button type="button" data-cal-step="points" data-delta="500" class="btn-3d btn-white py-1 text-[11px]">+500</button>
                    <button type="button" data-cal-set-zero="points" class="btn-3d btn-white py-1 text-[11px]">0</button>
                  </div>
                </div>
                <div class="surface-alt rounded-xl p-3 border">
                  <label class="block text-xs text-muted mb-1.5">${isEn ? 'Completed' : '已完成'}</label>
                  <input id="cal-quests-input" type="number" min="0" value="${lv.completedQuests}" class="theme-input w-full px-3 py-1.5 text-sm tabular-nums mb-2">
                  <div class="grid grid-cols-4 gap-1">
                    <button type="button" data-cal-step="quests" data-delta="-1" class="btn-3d btn-white py-1 text-[11px]">-1</button>
                    <button type="button" data-cal-step="quests" data-delta="1" class="btn-3d btn-white py-1 text-[11px]">+1</button>
                    <button type="button" data-cal-step="quests" data-delta="5" class="btn-3d btn-white py-1 text-[11px]">+5</button>
                    <button type="button" data-cal-set-zero="quests" class="btn-3d btn-white py-1 text-[11px]">0</button>
                  </div>
                </div>
              </div>
              <div class="flex flex-wrap gap-2">
                <button id="save-calibration-btn" type="button" class="btn-3d btn-blue px-4 py-2 text-xs">${isEn ? 'Save' : '保存'}</button>
                <button id="reset-starter-village-btn" type="button" class="btn-3d btn-red px-3.5 py-2 text-xs">${isEn ? 'Reset LV.0' : '归零 (LV.0)'}</button>
              </div>
            </div>
          </details>

          <!-- Push Notifications (Collapsible) -->
          <details class="pop-card p-4 sm:p-5">
            <summary class="cursor-pointer list-none flex items-center justify-between gap-2 select-none">
              <h3 class="text-base font-semibold">🔔 ${isEn ? 'Notifications' : '消息推送'}</h3>
              <span class="oura-chev text-xs text-muted">▾</span>
            </summary>
            <div class="mt-4 pt-3.5 border-t border-[var(--border)] space-y-2.5 max-w-md">
              <div class="flex items-center justify-between p-2.5 rounded-xl surface-alt border">
                <span class="text-xs">${isEn ? 'Browser / PWA' : '系统通知'}</span>
                <button id="enable-browser-notif-btn" type="button" class="btn-3d ${state.notifications.browserEnabled ? 'btn-green' : 'btn-white'} px-3 py-1 text-xs">${state.notifications.browserEnabled ? 'ON' : 'OFF'}</button>
              </div>
              <input id="ntfy-topic-input" type="text" value="${state.notifications.ntfyTopic}" placeholder="${isEn ? 'ntfy topic' : 'ntfy 主题'}" class="theme-input w-full px-3 py-2 text-sm">
              <input id="webhook-url-input" type="url" value="${state.notifications.webhookUrl}" placeholder="Webhook URL" class="theme-input w-full px-3 py-2 text-sm">
              <div class="flex gap-2">
                <button id="save-notif-btn" type="button" class="btn-3d btn-blue px-3.5 py-2 text-xs">${isEn ? 'Save' : '保存'}</button>
                <button id="test-notif-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">${isEn ? 'Test' : '测试'}</button>
              </div>
            </div>
          </details>

          <!-- Security & Data (Collapsible) -->
          <details class="pop-card p-4 sm:p-5">
            <summary class="cursor-pointer list-none flex items-center justify-between gap-2 select-none">
              <h3 class="text-base font-semibold">🔐 ${isEn ? 'Security & Data' : '密码与数据'}</h3>
              <span class="oura-chev text-xs text-muted">▾</span>
            </summary>
            <div class="mt-4 pt-3.5 border-t border-[var(--border)] space-y-4 max-w-md">
              <form id="change-pin-form" class="space-y-2.5">
                <input id="new-pin-input" type="password" inputmode="numeric" maxlength="6" pattern="\\d{6}" placeholder="${isEn ? '6-digit PIN' : '6 位数字密码'}" class="theme-input w-full px-3 py-2 text-sm tracking-widest">
                <input id="recovery-q-input" type="text" value="${state.security.recoveryQuestion}" class="theme-input w-full px-3 py-2 text-xs">
                <input id="recovery-a-input" type="text" value="${state.security.recoveryAnswer}" class="theme-input w-full px-3 py-2 text-xs">
                <button type="submit" class="btn-3d btn-blue px-4 py-2 text-xs">${isEn ? 'Update PIN' : '保存密码'}</button>
              </form>
              <div class="flex flex-wrap gap-2 pt-3 border-t border-[var(--border)]">
                <button id="reset-week-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">🔄 ${isEn ? 'Reset Week' : '重置本周'}</button>
                <button id="factory-reset-btn" type="button" class="btn-3d btn-red px-3.5 py-2 text-xs">${isEn ? 'Reset All' : '恢复默认'}</button>
              </div>
            </div>
          </details>
        </div>
      `;
    };

    /* ===== Delegated Clicks for Tasks Grouping, Quick Star/Pts, Zone Manager & Appearance ===== */
    document.addEventListener('click', (e) => {
      if (state.mode !== 'parent') return;

      const viewBtn = e.target.closest('[data-task-view]');
      if (viewBtn) {
        setTaskViewMode(viewBtn.getAttribute('data-task-view'));
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        renderShell();
        return;
      }

      if (e.target.closest('#open-zone-manager-btn')) {
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        openZoneManagerModal();
        return;
      }

      const addZ = e.target.closest('[data-add-task-zone]')?.getAttribute('data-add-task-zone');
      if (addZ) {
        e.preventDefault();
        window.__CAASI_TASK_PREFILL__ = { zone: addZ };
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        openTaskEditor(null);
        return;
      }
      const addR = e.target.closest('[data-add-task-rarity]')?.getAttribute('data-add-task-rarity');
      if (addR) {
        e.preventDefault();
        const ptsMap = { common: 100, rare: 200, epic: 300, legendary: 500 };
        window.__CAASI_TASK_PREFILL__ = { rarity: addR, basePoints: ptsMap[addR] || 200 };
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        openTaskEditor(null);
        return;
      }
      const addD = e.target.closest('[data-add-task-domain]')?.getAttribute('data-add-task-domain');
      if (addD) {
        e.preventDefault();
        window.__CAASI_TASK_PREFILL__ = { domain: addD };
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        openTaskEditor(null);
        return;
      }

      const starBtn = e.target.closest('[data-quick-star]');
      if (starBtn) {
        const tid = starBtn.getAttribute('data-quick-star');
        const stars = parseInt(starBtn.getAttribute('data-star-val'), 10);
        const rarityMap = { 1: 'common', 2: 'rare', 3: 'epic', 4: 'legendary' };
        const q = (state.tasks || []).find(x => x.id === tid);
        if (q && rarityMap[stars]) {
          q.stars = stars;
          q.rarity = rarityMap[stars];
          saveState(true);
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          renderShell();
        }
        return;
      }

      const ptsBtn = e.target.closest('[data-quick-pts]');
      if (ptsBtn) {
        const tid = ptsBtn.getAttribute('data-quick-pts');
        const delta = parseInt(ptsBtn.getAttribute('data-pts-delta'), 10) || 0;
        const q = (state.tasks || []).find(x => x.id === tid);
        if (q) {
          q.basePoints = Math.max(50, (Number(q.basePoints) || 100) + delta);
          saveState(true);
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          renderShell();
        }
        return;
      }

      const appBtn = e.target.closest('[data-set-appearance]');
      if (appBtn) {
        setParentAppearance(appBtn.getAttribute('data-set-appearance'));
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        renderShell();
        return;
      }
    });
  }

  /* ===== Strip verbose preachy subtitles on Parent Views (Redeem / Advanced Settings) ===== */
  function trimParentVerboseCopy() {
    if (!IS_PARENT_APP || state.mode !== 'parent') return;
    const ratesBtn = document.getElementById('goto-advanced-rates-btn');
    if (ratesBtn) {
      ratesBtn.textContent = '⚙️';
      const card = ratesBtn.closest('.pop-card-gold');
      if (card) {
        const sub = card.querySelector('p');
        if (sub) sub.style.display = 'none';
        const h2 = card.querySelector('h2');
        if (h2) h2.textContent = activeLang() === 'en' ? 'Redeem' : '兑换';
      }
    }

    const advPanel = document.getElementById('caasi-advanced-settings-panel');
    if (advPanel) {
      const sumP = advPanel.querySelector('summary p');
      if (sumP) sumP.style.display = 'none';
      const sumH3 = advPanel.querySelector('summary h3');
      if (sumH3) sumH3.textContent = activeLang() === 'en' ? '⚙️ Rates & Assets' : '⚙️ 汇率与资产';
      const sumBadge = advPanel.querySelector('summary span');
      if (sumBadge) {
        sumBadge.className = 'oura-chev text-xs text-muted';
        sumBadge.textContent = '▾';
      }
    }
  }

  if (window.matchMedia) {
    try {
      window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
        if (getParentAppearance() === 'auto') applyParentAppearance();
      });
    } catch (e) {}
  }

  if (typeof window.renderShell === 'function' && !window.__CAASI_SHELL_OURA_V42_WRAPPED__) {
    window.__CAASI_SHELL_OURA_V42_WRAPPED__ = true;
    const prevRenderShell = window.renderShell;
    window.renderShell = function (...args) {
      cleanParentTabLabels();
      applyParentAppearance();
      const res = prevRenderShell.apply(this, args);
      try {
        applyParentAppearance();
        ensureThemeToggleButtons();
        trimParentVerboseCopy();
      } catch (e) {}
      return res;
    };
  }

  applyParentAppearance();
  if (IS_PARENT_APP && typeof window.renderShell === 'function') {
    window.renderShell();
  }
})();
