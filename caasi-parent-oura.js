/* Caasi v42: Oura-inspired Flat Minimalist Parent UI (Dark & Light Modes)
   - Toggleable Dark / Light / Auto appearance for eye comfort (Parent Mode only; Kid Edition untouched)
   - Tasks Tab: one list with zones, sorting and filters; economy and farm pages next to it
   - Plain, normal adult wording & icon-first minimal copy */
(function () {
  if (window.__CAASI_PARENT_OURA_V42_LOADED__) return;
  window.__CAASI_PARENT_OURA_V42_LOADED__ = true;

  const IS_PARENT_APP = (window.CAASI_APP_EDITION === 'parent');
  const APPEARANCE_KEY = 'caasi_parent_appearance';
  const TASK_SORT_KEY = 'caasi_parent_task_sort';
  const OURA_ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    tag: '<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
    sort: '<path d="M3 6h18M6.5 12h11M10 18h4"/>',
    message: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'
  };
  function ouraIcon(name, cls = 'w-4 h-4') {
    const p = OURA_ICONS[name] || OURA_ICONS.check;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="${cls} inline-block shrink-0" aria-hidden="true">${p}</svg>`;
  }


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
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#F6F5F2' : '#111214');
    updateThemeToggleButtons(resolved);
  }

  function updateThemeToggleButtons(resolved) {
    const isLight = resolved === 'light';
    const icon = isLight ? ouraIcon('moon', 'w-4 h-4') : ouraIcon('sun', 'w-4 h-4');
    const label = isLight
      ? (typeof activeLang === 'function' && activeLang() === 'en' ? 'Dark mode' : '深色')
      : (typeof activeLang === 'function' && activeLang() === 'en' ? 'Light mode' : '浅色');
    const mobBtn = document.getElementById('parent-theme-toggle-btn');
    if (mobBtn) {
      mobBtn.innerHTML = icon;
      mobBtn.title = label;
      mobBtn.setAttribute('aria-label', label);
      mobBtn.setAttribute('aria-pressed', String(isLight));
    }
    const sbBtn = document.getElementById('sidebar-theme-toggle-btn');
    if (sbBtn) {
      sbBtn.innerHTML = icon;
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
        --bg-page: #111214;
        --bg-base: #111214;
        --bg-pattern: none;
        --bg-size: auto;
        --surface: #191B1F;
        --surface-alt: #22252B;
        --surface-gold: #1D1B17;
        --border: rgba(239, 238, 234, 0.08);
        --border-bottom: rgba(239, 238, 234, 0.08);
        --gold-border: rgba(212, 175, 110, 0.26);
        --gold-bottom: rgba(212, 175, 110, 0.26);
        --ink: #EFEEEA;
        --ink-muted: #8E9096;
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
        --oura-nav-bg: rgba(17, 18, 20, 0.94);
        --oura-input-bg: #141518;
        --oura-input-border: rgba(239, 238, 234, 0.12);
        --oura-btn-white-bg: #22252B;
        --oura-btn-white-ink: #EFEEEA;
        --oura-btn-red-bg: rgba(239, 68, 68, 0.14);
        --oura-btn-red-ink: #FCA5A5;
        --oura-btn-gold-bg: #252018;
        --oura-badge-bg: rgba(255, 255, 255, 0.06);
        --font-main: "Inter", "Noto Sans SC", "PingFang SC", -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
        background-color: var(--bg-page) !important;
        background-image: none !important;
        color: var(--ink) !important;
        font-family: var(--font-main) !important;
        -webkit-font-smoothing: antialiased;
      }

      /* ===== Oura Light (Eye-Friendly Warm/Cool Paper) ===== */
      body.caasi-parent-oura.caasi-parent-light {
        --bg-page: #F6F5F2;
        --bg-base: #F6F5F2;
        --surface: #FFFFFF;
        --surface-alt: #ECEAE4;
        --surface-gold: #FAF7F0;
        --border: rgba(26, 26, 24, 0.09);
        --border-bottom: rgba(26, 26, 24, 0.09);
        --gold-border: rgba(180, 130, 40, 0.26);
        --gold-bottom: rgba(180, 130, 40, 0.26);
        --ink: #1A1A18;
        --ink-muted: #6E6D68;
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
        --oura-nav-bg: rgba(246, 245, 242, 0.92);
        --oura-input-bg: #FFFFFF;
        --oura-input-border: rgba(26, 26, 24, 0.14);
        --oura-btn-white-bg: #FFFFFF;
        --oura-btn-white-ink: #1A1A18;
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
      body.caasi-parent-oura .oura-seg-wide { display: flex; }
      body.caasi-parent-oura .oura-seg-wide .oura-seg-btn { flex: 1; padding: 10px 4px; font-size: 13px; white-space: nowrap; border: 1px solid transparent; }
      body.caasi-parent-oura .oura-seg-wide .oura-seg-btn.active { background: #2563EB; color: #fff; }
      body.caasi-parent-oura [data-edit-award], body.caasi-parent-oura [data-task-row], body.caasi-parent-oura [data-hold-zone] { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; transition: transform 0.5s ease; }
      body.caasi-parent-oura .is-held { transform: scale(0.95); }
      body.caasi-parent-oura .oura-switch { width: 46px; height: 28px; border-radius: 99px; background: var(--border); padding: 3px; flex-shrink: 0; transition: background-color 0.2s; }
      body.caasi-parent-oura .oura-switch.on { background: #15803D; }
      body.caasi-parent-oura .oura-switch span { display: block; width: 22px; height: 22px; border-radius: 99px; background: #fff; transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1); }
      body.caasi-parent-oura .oura-switch.on span { transform: translateX(18px); }
      body.caasi-parent-oura #parent-theme-toggle-btn, body.caasi-parent-oura #mobile-lang-btn { display: none; }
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

      /* Smooth transitions & zero-jump accordions */
      body.caasi-parent-oura .oura-collapse {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        transition: grid-template-rows 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
      }
      body.caasi-parent-oura .oura-collapse.is-open {
        grid-template-rows: 1fr;
        opacity: 1;
      }
      body.caasi-parent-oura .oura-collapse > .oura-collapse-inner {
        overflow: hidden;
        min-height: 0;
      }
      @keyframes ouraFadeIn {
        from { opacity: 0; transform: translateY(4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes ouraRowIn {
        from { opacity: 0; transform: translateY(-6px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      body.caasi-parent-oura #view-container > * {
        animation: ouraFadeIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      body.caasi-parent-oura details.oura-closing > summary .oura-chev {
        transform: rotate(0deg) !important;
      }
      body.caasi-parent-oura dialog {
        background: transparent !important;
      }
      body.caasi-parent-oura dialog[open] {
        animation: ouraFadeIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      }
      @media (prefers-reduced-motion: reduce) {
        body.caasi-parent-oura .oura-collapse,
        body.caasi-parent-oura #view-container > *,
        body.caasi-parent-oura dialog[open] {
          animation: none !important;
          transition: none !important;
        }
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
      
      body.caasi-parent-oura {
        line-height: 1.6;
        line-break: strict;
      }
      body.caasi-parent-oura h1,
      body.caasi-parent-oura h2,
      body.caasi-parent-oura h3,
      body.caasi-parent-oura h4 {
        text-wrap: balance;
      }
      body.caasi-parent-oura #mobile-mode-btn {
        background: var(--oura-btn-white-bg) !important;
        color: var(--ink) !important;
        border: 1px solid var(--border) !important;
      }
      body.caasi-parent-oura details[open] > *:not(summary) {
        animation: ouraFadeIn 0.2s cubic-bezier(0.22, 1, 0.36, 1);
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
      I18N.zh.editBtn = ouraIcon('pencil', 'w-3.5 h-3.5');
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
      I18N.en.editBtn = ouraIcon('pencil', 'w-3.5 h-3.5');
      I18N.en.enabledBtn = 'ON';
      I18N.en.disabledBtn = 'OFF';
    }
  }

  /* ===== Pages inside a tab: what is used daily comes first, the rest is one tap away ===== */
  const SUBS = {
    approvals: [['todo', '✅', '待批准', 'To do'], ['log', '🕘', '记录', 'History']],
    adhoc: [['quick', '⚡', '加分', 'Award'], ['weekly', '🗓️', '每周奖励', 'Weekly']],
    tasks: [['list', '📋', '任务', 'Tasks'], ['economy', '💰', '经济', 'Economy'], ['farm', '🐔', '农场', 'Farm']],
    redeem: [['now', '🎁', '兑换', 'Redeem'], ['log', '🕘', '记录', 'History']]
  };
  const openSubs = {}; // tab -> page; a fresh start always shows the first page
  window.parentSub = (tab) => openSubs[tab] || (SUBS[tab] ? SUBS[tab][0][0] : '');
  window.openParentSub = (tab, page) => { state.parentTab = tab; openSubs[tab] = page; renderShell(); window.scrollTo(0, 0); };
  window.parentSubBar = (tab) => `<div class="oura-seg oura-seg-wide" role="tablist">${SUBS[tab].map(([id, icon, zh, en]) => `<button type="button" role="tab" data-parent-sub="${tab}:${id}" aria-selected="${parentSub(tab) === id}" class="oura-seg-btn ${parentSub(tab) === id ? 'active' : ''}">${icon} ${activeLang() === 'en' ? en : zh}</button>`).join('')}</div>`;

  /* ===== One task on the simple list: tap to edit, switch on or off ===== */
  function renderSimpleTaskRow(q, lang, extra = '') {
    const cap = getTaskCap(q);
    return `
      <div data-task-row="${q.id}" class="p-3 rounded-xl border surface-alt flex items-center gap-2.5 ${q.enabled ? '' : 'opacity-50'}">
        <button type="button" data-edit-task="${q.id}" class="flex items-center gap-3 min-w-0 flex-1 text-left">
          <span class="w-11 h-11 rounded-xl border flex items-center justify-center text-2xl shrink-0" style="background:var(--surface);border-color:var(--border);">${q.icon || '⭐'}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold truncate">${(window.__caasiImportedIds || []).includes(q.id) ? '🆕 ' : ''}${q.critical ? '⚠️ ' : ''}${taskTitle(q)}</span>
            <span class="block text-xs text-muted mt-0.5"><span class="font-semibold tabular-nums" style="color:var(--accent-gold);">${q.basePoints}</span>${cap.period === 'none' ? '' : ` · ${formatCapLabel(cap, lang)}`}${extra}</span>
          </span>
        </button>
        <button type="button" data-toggle-task="${q.id}" role="switch" aria-checked="${q.enabled}" aria-label="${lang === 'en' ? 'On or off' : '开关'}" class="oura-switch ${q.enabled ? 'on' : ''}"><span></span></button>
      </div>`;
  }

  /* ===== Order and filters of the task list. The order is kept on this device, filters end with the app ===== */
  const TASK_SORTS = [
    ['new', '🆕', '最新', 'Newest'], ['high', '💰', '分数高的', 'Most coins'], ['low', '🪙', '分数低的', 'Fewest coins'], ['zone', '📍', '按区域', 'By zone'],
    ['domain', '🏷️', '按类型', 'By type'], ['often', '🔥', '做得最多', 'Done most'], ['idle', '💤', '最久没做', 'Not done lately'], ['name', '🔤', '按名称', 'By name']
  ];
  const deviceSort = () => { try { return localStorage.getItem(TASK_SORT_KEY); } catch (e) { return ''; } };
  const list = { zone: 'all', sort: (TASK_SORTS.find(([id]) => id === deviceSort()) || TASK_SORTS[0])[0], filters: new Set() };
  /** The zone the list shows; a new task starts there */
  window.listedZone = () => (state.parentTab === 'tasks' && !['all', 'none'].includes(list.zone) ? list.zone : '');
  window.showListedZone = (id) => { list.zone = id; };
  const FILTERS = () => [
    ['状态', 'Status', [['on', '✅ 开着', '✅ On', (q) => q.enabled], ['off', '💤 关着', '💤 Off', (q) => !q.enabled]]],
    ['类型', 'Type', QUEST_DOMAINS.map((d) => [d.id, `${d.icon} ${d.labelZh}`, `${d.icon} ${d.labelEn}`, (q) => q.domain === d.id])],
    ['次数', 'How often', [['day', '每天', 'Daily', (q) => ['day', 'days'].includes(getTaskCap(q).period)], ['week', '每周', 'Weekly', (q) => getTaskCap(q).period === 'week'], ['any', '不限', 'No limit', (q) => getTaskCap(q).period === 'none']]],
    ['特别', 'Special', [['critical', '⚠️ 重点', '⚠️ Important', (q) => q.critical], ['deadline', '⏰ 有截止', '⏰ Deadline', (q) => q.deadlineType && q.deadlineType !== 'none'], ['photo', '📷 要拍照', '📷 Photo', (q) => q.photoPolicy === 'required'], ['adjusted', '⚖️ 调过分', '⚖️ Price adjusted', (q) => getAdaptiveTaskInfo(q).delta]]]
  ];
  /** How often each task was done and when last, all kids together */
  function doneStats() {
    const stats = {};
    Object.values(state.kidData || {}).forEach((b) => (b.submissions || []).forEach((s) => {
      if (!s || !['approved_unclaimed', 'claimed'].includes(s.status)) return;
      const x = stats[s.taskId] = stats[s.taskId] || { n: 0, last: 0 };
      x.n += 1; x.last = Math.max(x.last, new Date(s.createdAt).getTime() || 0);
    }));
    return stats;
  }
  function listedTasks() {
    const zones = getManagedZones(), added = window.__caasiImportedIds || [], known = new Set(zones.map((z) => z.id));
    if (!['all', 'none'].includes(list.zone) && !known.has(list.zone)) list.zone = 'all';
    // Within a group one match is enough, every group has to match
    const groups = FILTERS().map(([, , options]) => options.filter(([id]) => list.filters.has(id))).filter((g) => g.length);
    const stats = doneStats(), price = (q) => getAdaptiveTaskInfo(q).livePoints, place = (l, id) => { const i = l.findIndex((x) => x.id === id); return i < 0 ? 99 : i; };
    const by = {
      new: () => 0, high: (a, b) => price(b) - price(a), low: (a, b) => price(a) - price(b),
      zone: (a, b) => place(zones, a.zone) - place(zones, b.zone), domain: (a, b) => place(QUEST_DOMAINS, a.domain) - place(QUEST_DOMAINS, b.domain),
      often: (a, b) => (stats[b.id]?.n || 0) - (stats[a.id]?.n || 0), idle: (a, b) => (stats[a.id]?.last || 0) - (stats[b.id]?.last || 0),
      name: (a, b) => taskTitle(a).localeCompare(taskTitle(b), activeLang() === 'en' ? 'en' : 'zh')
    }[list.sort];
    const tasks = (state.tasks || []).filter((q) => (list.zone === 'all' || (list.zone === 'none' ? !known.has(q.zone) : q.zone === list.zone)) && groups.every((g) => g.some(([, , , test]) => test(q))))
      .sort((a, b) => added.includes(b.id) - added.includes(a.id) || (['zone', 'domain'].includes(list.sort) ? by(a, b) : 0) || Number(b.enabled) - Number(a.enabled) || by(a, b));
    return { tasks, stats, zones, loose: (state.tasks || []).some((q) => !known.has(q.zone)) };
  }
  function listNote(q, stats, lang) {
    const x = stats[q.id], days = x ? Math.max(0, Math.floor((familyNow() - x.last) / 86400000)) : 0;
    if (list.sort === 'often') return ` · ${lang === 'en' ? `done ${x ? x.n : 0}×` : `做过 ${x ? x.n : 0} 次`}`;
    if (list.sort === 'idle') return ` · ${!x ? (lang === 'en' ? 'never done' : '没做过') : days < 1 ? (lang === 'en' ? 'today' : '今天') : lang === 'en' ? `${days} days ago` : `${days} 天前`}`;
    return '';
  }
  function openSortDialog() {
    const en = activeLang() === 'en';
    const pick = (attr, id, on, label) => `<button type="button" ${attr}="${id}" aria-pressed="${on}" class="caasi-cap-btn ${on ? 'active' : ''}" style="padding:9px 12px;font-size:13px;">${label}</button>`;
    const part = (title, html) => `<div class="space-y-1.5"><h4 class="text-xs text-muted">${title}</h4><div class="flex flex-wrap gap-1.5">${html}</div></div>`;
    const dlg = openParentDialog('task-sort-dialog', en ? 'Sort and filter' : '排序和筛选', `
      ${part(en ? 'Sort' : '排序', TASK_SORTS.map(([id, icon, zh, eng]) => pick('data-list-sort', id, list.sort === id, `${icon} ${en ? eng : zh}`)).join(''))}
      ${FILTERS().map(([zh, eng, options]) => part(en ? eng : zh, options.map(([id, z, e]) => pick('data-list-filter', id, list.filters.has(id), en ? e : z)).join(''))).join('')}
      <div class="flex gap-2 pt-1">
        <button type="button" id="list-clear" class="btn-3d btn-white flex-1 py-3 text-sm">${en ? 'Clear' : '清除'}</button>
        <button type="button" id="list-show" class="btn-3d btn-blue flex-1 py-3 text-sm">${en ? `Show ${listedTasks().tasks.length}` : `看这 ${listedTasks().tasks.length} 个`}</button>
      </div>`);
    dlg.querySelector('#list-show').onclick = () => dlg.close();
    const change = (fn) => { fn(); AudioEngine.tap(); try { localStorage.setItem(TASK_SORT_KEY, list.sort); } catch (e) {} renderShell(); openSortDialog(); };
    dlg.querySelector('#list-clear').onclick = () => change(() => { list.sort = 'new'; list.filters.clear(); });
    dlg.querySelectorAll('[data-list-sort]').forEach((b) => { b.onclick = () => change(() => { list.sort = b.dataset.listSort; }); });
    dlg.querySelectorAll('[data-list-filter]').forEach((b) => { b.onclick = () => change(() => { const id = b.dataset.listFilter; if (!list.filters.delete(id)) list.filters.add(id); }); });
  }

  if (IS_PARENT_APP) {
    injectOuraFlatStyles();
    cleanParentTabLabels();

    /* ===== 1. Minimalist Approvals ===== */
    function getAllPendingAcrossKids() {
      if (typeof ensureMultiKidState === 'function') ensureMultiKidState();
      const kids = Array.isArray(state.kids) && state.kids.length ? state.kids : [{ id: 'kid_1', name: 'Caasi', avatar: '🦁' }];
      const items = [];
      kids.forEach(k => {
        const subs = (state.kidData && state.kidData[k.id] && Array.isArray(state.kidData[k.id].submissions))
          ? state.kidData[k.id].submissions
          : (k.id === state.activeKidId ? (state.submissions || []) : []);
        subs.forEach(s => {
          if (s.status === 'pending') items.push({ sub: s, kid: k });
        });
      });
      items.sort((a, b) => new Date(b.sub.createdAt).getTime() - new Date(a.sub.createdAt).getTime());
      return items;
    }

    function getAllHistoryAcrossKids() {
      if (typeof ensureMultiKidState === 'function') ensureMultiKidState();
      const kids = Array.isArray(state.kids) && state.kids.length ? state.kids : [{ id: 'kid_1', name: 'Caasi', avatar: '🦁' }];
      const items = [];
      kids.forEach(k => {
        const subs = (state.kidData && state.kidData[k.id] && Array.isArray(state.kidData[k.id].submissions))
          ? state.kidData[k.id].submissions
          : (k.id === state.activeKidId ? (state.submissions || []) : []);
        subs.forEach(s => {
          if (s && s.status !== 'pending') items.push({ sub: s, kid: k });
        });
      });
      items.sort((a, b) => {
        const ta = new Date(typeof getSubHistoryTs === 'function' ? getSubHistoryTs(a.sub) : (a.sub.approvedAt || a.sub.createdAt || 0)).getTime() || 0;
        const tb = new Date(typeof getSubHistoryTs === 'function' ? getSubHistoryTs(b.sub) : (b.sub.approvedAt || b.sub.createdAt || 0)).getTime() || 0;
        return tb - ta;
      });
      return items;
    }

    window.renderParentApprovals = function (container) {
      const lang = activeLang();
      const pendingItems = getAllPendingAcrossKids();
      const multiKid = Array.isArray(state.kids) && state.kids.length > 1;
      const histFilter = window.__parentHistoryFilter || 'approved';
      const histKid = window.__parentHistoryKid || 'all';
      const histLimit = window.__parentHistoryLimit || 30;

      const allHist = getAllHistoryAcrossKids();
      const kidScopedHist = (multiKid && histKid !== 'all') ? allHist.filter(x => x.kid.id === histKid) : allHist;
      const summary = typeof computeApprovedHistorySummary === 'function'
        ? computeApprovedHistorySummary(kidScopedHist.map(x => x.sub))
        : { todayPts: 0, todayCount: 0, weekPts: 0, weekCount: 0, unclaimedCount: 0, totalCount: 0 };

      const filteredHist = kidScopedHist.filter(({ sub }) => {
        if (histFilter === 'approved') return sub.status === 'claimed' || sub.status === 'approved_unclaimed';
        return true;
      });
      const visibleHist = filteredHist.slice(0, histLimit);
      const groupedHist = [];
      const gMap = new Map();
      visibleHist.forEach(entry => {
        const iso = typeof getSubHistoryTs === 'function' ? getSubHistoryTs(entry.sub) : (entry.sub.approvedAt || entry.sub.createdAt);
        const dk = typeof getLocalDateKey === 'function' ? getLocalDateKey(iso) : 'unknown';
        let g = gMap.get(dk);
        if (!g) { g = { dateKey: dk, items: [], approvedPts: 0 }; gMap.set(dk, g); groupedHist.push(g); }
        g.items.push(entry);
        if (entry.sub.status === 'claimed' || entry.sub.status === 'approved_unclaimed') {
          g.approvedPts += (Number(entry.sub.finalPoints ?? entry.sub.basePoints) || 0);
        }
      });

      const todo = `
        ${pendingItems.length > 1 ? `<button type="button" data-approve-all-subs class="btn-3d btn-green w-full py-3.5 text-base">✓ ${lang === 'en' ? `Approve all ${pendingItems.length}` : `全部通过（${pendingItems.length}）`}</button>` : ''}
        ${pendingItems.length === 0 ? `
          <div class="pop-card text-center py-12">
            <div class="text-5xl mb-3">🌿</div>
            <p class="text-base font-semibold">${lang === 'en' ? 'All done' : '都处理好了'}</p>
            ${summary.todayCount ? `<p class="text-sm text-muted mt-1 tabular-nums">${lang === 'en' ? `${summary.todayCount} approved today` : `今天通过了 ${summary.todayCount} 个`}</p>` : ''}
          </div>` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${pendingItems.map(({ sub, kid }) => {
              const icon = (state.tasks.find((q) => q.id === sub.taskId) || {}).icon || '⚡';
              const photos = [sub.beforePhoto, sub.afterPhoto].filter(Boolean);
              return `
              <div class="pop-card p-3.5 space-y-3">
                <button type="button" data-open-approve="${sub.id}" data-sub-kid="${kid.id}" class="w-full text-left flex items-center gap-3">
                  <span class="w-12 h-12 rounded-xl surface-alt border flex items-center justify-center text-2xl shrink-0">${icon}</span>
                  <span class="min-w-0 flex-1">
                    <span class="block text-sm font-semibold leading-snug">${multiKid ? `${kid.avatar || '🦁'} ` : ''}${sub.taskTitle}</span>
                    <span class="block text-xs text-muted tabular-nums mt-0.5"><span class="font-semibold" style="color:var(--accent-gold);">+${sub.basePoints}</span> · ${formatTime(sub.createdAt)}</span>
                  </span>
                  <span class="text-muted text-lg shrink-0" aria-hidden="true">›</span>
                </button>
                ${(sub.checkedSubItems && sub.checkedSubItems.length) ? `<div class="flex flex-wrap gap-1">${sub.checkedSubItems.map(z => `<span class="px-2 py-0.5 rounded-md border text-xs text-muted">✓ ${z}</span>`).join('')}</div>` : ''}
                ${sub.childNote && !/^(Today's Review|今日回顾)$/.test(sub.childNote) ? `<p class="text-sm">“${sub.childNote}”</p>` : ''}
                ${photos.length ? `<div class="grid grid-cols-2 gap-2">${photos.map((p) => `<img src="${p}" alt="" class="w-full h-28 object-cover rounded-xl border">`).join('')}</div>` : ''}
                <div class="flex gap-2">
                  <button type="button" data-quick-reject-sub="${sub.id}" data-sub-kid="${kid.id}" class="btn-3d btn-white px-4 py-2.5 text-sm" aria-label="${lang === 'en' ? 'Send back' : '退回'}">↩</button>
                  <button type="button" data-quick-approve-sub="${sub.id}" data-sub-kid="${kid.id}" class="btn-3d btn-green flex-1 py-2.5 text-sm">✓ ${lang === 'en' ? 'Approve' : '通过'}</button>
                </div>
              </div>`;
            }).join('')}
          </div>`}`;
      if (parentSub('approvals') === 'todo') { container.innerHTML = `<div class="space-y-3">${parentSubBar('approvals')}${todo}</div>`; return; }

      container.innerHTML = `
        <div class="space-y-3">
          ${parentSubBar('approvals')}
          <!-- Approval History Card -->
          <div class="pop-card p-4 sm:p-5 space-y-3.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <h2 class="text-base font-semibold">${lang === 'en' ? 'Approved' : '已通过'}</h2>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums" style="background:var(--oura-badge-bg);color:var(--ink-muted);">${summary.totalCount}</span>
              </div>
              <div class="oura-seg" role="tablist" aria-label="Approval history filter">
                <button type="button" data-parent-history-filter="approved" class="oura-seg-btn ${histFilter === 'approved' ? 'active' : ''}">${lang === 'en' ? 'Approved' : '已通过'}</button>
                <button type="button" data-parent-history-filter="all" class="oura-seg-btn ${histFilter === 'all' ? 'active' : ''}">${lang === 'en' ? 'All' : '全部'}</button>
              </div>
            </div>

            ${multiKid ? `
              <div class="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                <button type="button" data-parent-history-kid="all" class="caasi-cap-btn px-2.5 py-1 text-xs shrink-0 ${histKid === 'all' ? 'active' : ''}">${lang === 'en' ? 'All Kids' : '全部孩子'}</button>
                ${(state.kids || []).map(k => `<button type="button" data-parent-history-kid="${k.id}" class="caasi-cap-btn px-2.5 py-1 text-xs shrink-0 ${histKid === k.id ? 'active' : ''}">${k.avatar || '🦁'} ${k.name}</button>`).join('')}
              </div>
            ` : ''}

            <div class="grid grid-cols-3 gap-2">
              <div class="p-2.5 rounded-xl surface-alt border">
                <div class="text-xs text-muted">${lang === 'en' ? 'Today' : '今日通过'}</div>
                <div class="text-sm font-semibold tabular-nums mt-0.5" style="color:var(--accent-3);">+${summary.todayPts.toLocaleString()} <span class="text-xs text-muted">(${summary.todayCount})</span></div>
              </div>
              <div class="p-2.5 rounded-xl surface-alt border">
                <div class="text-xs text-muted">${lang === 'en' ? '7 Days' : '近 7 天'}</div>
                <div class="text-sm font-semibold tabular-nums mt-0.5" style="color:var(--accent-gold);">+${summary.weekPts.toLocaleString()} <span class="text-xs text-muted">(${summary.weekCount})</span></div>
              </div>
              <div class="p-2.5 rounded-xl surface-alt border">
                <div class="text-xs text-muted">${lang === 'en' ? 'Unclaimed' : '待领宝箱'}</div>
                <div class="text-sm font-semibold tabular-nums mt-0.5" style="color:${summary.unclaimedCount > 0 ? 'var(--accent-gold)' : 'var(--ink-muted)'};">${summary.unclaimedCount} ${lang === 'en' ? 'items' : '项'}</div>
              </div>
            </div>

            ${summary.unclaimedCount ? `<p class="text-xs text-muted">${lang === 'en' ? 'Hold a 🎁 item to change it' : '长按 🎁 的那一条可以修改'}</p>` : ''}
            ${groupedHist.length === 0 ? `
              <div class="text-center py-8 surface-alt rounded-2xl border">
                <p class="text-xs text-muted">${lang === 'en' ? 'No approval records yet' : '暂无审批记录'}</p>
              </div>
            ` : `
              <div class="space-y-3.5">
                ${groupedHist.map(g => `
                  <div class="space-y-2">
                    <div class="flex items-center justify-between px-1">
                      <span class="text-xs font-semibold text-muted">${typeof formatDateGroupLabel === 'function' ? formatDateGroupLabel(g.dateKey, lang) : g.dateKey}</span>
                      ${g.approvedPts > 0 ? `<span class="text-xs font-semibold tabular-nums" style="color:var(--accent-gold);">+${g.approvedPts.toLocaleString()}</span>` : ''}
                    </div>
                    <div class="space-y-2">
                      ${g.items.map(({ sub, kid }) => {
                        const pts = Number(sub.finalPoints ?? sub.basePoints) || 0;
                        const adj = Number(sub.parentAdjustment) || 0;
                        const isRejected = sub.status === 'rejected';
                        const isClaimed = sub.status === 'claimed';
                        const iso = typeof getSubHistoryTs === 'function' ? getSubHistoryTs(sub) : (sub.approvedAt || sub.createdAt);
                        const timeStr = typeof formatTimeShort === 'function' ? formatTimeShort(iso) : formatTime(iso);
                        return `
                          <div ${sub.status === 'approved_unclaimed' ? `data-edit-award="${sub.id}" data-sub-kid="${kid.id}"` : ''} class="p-3 rounded-xl border surface-alt flex items-start justify-between gap-3 ${isRejected ? 'opacity-60' : ''}">
                            <div class="min-w-0 flex-1">
                              <div class="flex flex-wrap items-center gap-1.5">
                                ${multiKid && histKid === 'all' ? `<span class="px-1.5 py-0.5 rounded-md border text-xs shrink-0">${kid.avatar || '🦁'} ${kid.name}</span>` : ''}
                                <span class="text-sm font-semibold">${sub.taskTitle}</span>
                                <span class="px-1.5 py-0.5 rounded-md text-xs border" style="color:${isRejected ? 'var(--oura-btn-red-ink)' : (isClaimed ? 'var(--accent-3)' : 'var(--accent-gold)')};background:${isRejected ? 'var(--oura-btn-red-bg)' : 'var(--surface)'};">
                                  ${isRejected ? (lang === 'en' ? 'Returned' : '已退回') : (isClaimed ? (lang === 'en' ? 'Claimed' : '已入账') : (lang === 'en' ? '🎁 Unclaimed' : '🎁 待领宝箱'))}
                                </span>
                              </div>
                              ${(sub.checkedSubItems && sub.checkedSubItems.length) ? `<div class="flex flex-wrap gap-1 mt-1">${sub.checkedSubItems.map(z => `<span class="px-1.5 py-0.5 rounded-md border text-xs text-muted">✓ ${z}</span>`).join('')}</div>` : ''}
                              ${sub.parentNote ? `<p class="text-xs text-muted mt-1">${ouraIcon('message', 'w-3.5 h-3.5 mr-1')} ${sub.parentNote}</p>` : ''}
                              <div class="text-xs text-muted mt-1 tabular-nums">${timeStr}${adj !== 0 ? ` · ${adj > 0 ? '+' : ''}${adj}` : ''}</div>
                            </div>
                            <span class="text-sm font-semibold shrink-0 tabular-nums" style="color:${isRejected ? 'var(--oura-btn-red-ink)' : 'var(--accent-gold)'};">${isRejected ? '0' : `+${pts}`}</span>
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
              ${filteredHist.length > histLimit ? `
                <button type="button" data-parent-history-more class="btn-3d btn-white w-full py-2 text-xs">${lang === 'en' ? `Show more (${filteredHist.length - histLimit} left)` : `显示更多（还有 ${filteredHist.length - histLimit} 条）`}</button>
              ` : ''}
            `}
          </div>
        </div>
      `;
    };

    /* ===== 2. Minimalist Award ===== */
    window.renderParentAdhocAndAward = function (container) {
      const lang = activeLang();
      const upkeepTasks = (state.tasks || []).filter(x => x.enabled && (getTaskCap(x).period === 'week' || /^weekly/.test(x.deadlineType) || x.id.startsWith('UPK-')));
      const quickChips = lang === 'en'
        ? [['🌿', 'Garden'], ['📦', 'Parcels'], ['🍽️', 'Dinner table'], ['🚗', 'Garage']]
        : [['🌿', '打扫花园'], ['📦', '收包裹'], ['🍽️', '擦餐桌'], ['🚗', '整理车库']];

      const weekly = upkeepTasks.map(q => `
        <button type="button" data-quick-award="${q.id}" class="pop-card p-3 text-left flex items-center gap-3">
          <span class="text-2xl shrink-0">${q.icon || '⭐'}</span>
          <span class="min-w-0 flex-1 text-sm font-medium leading-snug">${taskTitle(q)}</span>
          <span class="text-sm font-semibold tabular-nums shrink-0" style="color:var(--accent-gold);">+${q.isHomeworkLadder ? q.basePoints : getLiveTaskPoints(q)}</span>
        </button>`).join('');
      container.innerHTML = `
        <div class="space-y-3">
          ${parentSubBar('adhoc')}
          ${parentSub('adhoc') === 'weekly' ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">${weekly || `<div class="pop-card text-center py-10 text-sm text-muted">${lang === 'en' ? 'No weekly tasks' : '没有每周任务'}</div>`}</div>` : `
          <form id="parent-adhoc-form" class="pop-card p-4 sm:p-5 space-y-4">
            <div class="grid grid-cols-4 gap-2">
              ${quickChips.map(([icon, c]) => `<button type="button" data-padhoc-fill="${c}" class="py-3 px-1 rounded-xl surface-alt border flex flex-col items-center gap-1"><span class="text-2xl leading-none">${icon}</span><span class="text-xs">${c}</span></button>`).join('')}
            </div>
            <input id="adhoc-title-input" type="text" required placeholder="${lang === 'en' ? 'What did they do?' : '做了什么？'}" class="theme-input w-full px-3.5 py-3 text-base">
            <div class="flex items-center justify-between gap-3">
              <button id="padhoc-minus" type="button" class="btn-3d btn-white w-14 h-12 text-xl" aria-label="-100">−</button>
              <div class="text-center"><div id="padhoc-pts-display" class="text-3xl font-semibold tabular-nums" style="color:var(--accent-gold);">${parentAdhocPoints}</div><div id="padhoc-equiv" class="text-xs text-muted tabular-nums">${coinsBuy(parentAdhocPoints)}</div></div>
              <button id="padhoc-plus" type="button" class="btn-3d btn-white w-14 h-12 text-xl" aria-label="+100">+</button>
            </div>
            <input id="adhoc-note-input" type="text" placeholder="${lang === 'en' ? 'A few words for them (optional)' : '想对孩子说的话（可不填）'}" class="theme-input w-full px-3.5 py-2.5 text-sm">
            <button type="submit" class="btn-3d btn-blue w-full py-3.5 text-base">${lang === 'en' ? 'Give coins' : '送出'}</button>
          </form>`}
        </div>
      `;
    };

    /* ===== 3. Tasks Tab: the list; economy and farm are filled by the modules they belong to ===== */
    window.renderParentTasks = function (container) {
      const lang = activeLang(), L = (zh, en) => (lang === 'en' ? en : zh), page = parentSub('tasks');
      if (page === 'economy') {
        const part = (id, title, html = '') => `<section id="${id}" class="space-y-2.5"><h3 class="text-base font-semibold pt-1">${title}</h3>${html}</section>`;
        container.innerHTML = `<div class="space-y-3">${parentSubBar('tasks')}${part('economy-earn', L('💪 做任务赚多少', '💪 What tasks pay'))}${part('economy-spend', L('🎁 金币能换什么', '🎁 What coins buy'), ratesPanel())}</div>`; // prices come from caasi-adaptive.js
        return;
      }
      if (page !== 'list') { container.innerHTML = `<div class="space-y-3">${parentSubBar('tasks')}</div>`; return; } // caasi-keeper.js and caasi-weather.js
      const { tasks, stats, zones, loose } = listedTasks(), set = list.filters.size + (list.sort === 'new' ? 0 : 1);
      const chip = (id, label, hold) => `<button type="button" data-task-zone="${id}" ${hold ? `data-hold-zone="${id}"` : ''} aria-pressed="${list.zone === id}" class="caasi-cap-btn shrink-0 ${list.zone === id ? 'active' : ''}" style="padding:8px 12px;font-size:13px;">${label}</button>`;
      let last;
      const heading = (q) => {
        const key = list.sort === 'zone' ? q.zone : list.sort === 'domain' ? q.domain : undefined;
        if (key === undefined || key === last) return '';
        last = key;
        const d = QUEST_DOMAINS.find((x) => x.id === key);
        return `<h4 class="text-sm font-semibold pt-2" style="grid-column:1/-1;">${list.sort === 'domain' ? (d ? `${d.icon} ${L(d.labelZh, d.labelEn)}` : '') : getZoneMeta(zones.some((z) => z.id === key) ? key : '').label}</h4>`;
      };
      container.innerHTML = `
        <div class="space-y-3">
          ${parentSubBar('tasks')}
          <div class="flex gap-2">
            <button type="button" data-tool-ai class="btn-3d btn-white px-3.5 py-3 text-sm shrink-0" aria-label="${L('用 AI 改任务', 'Change tasks with AI')}">✨ AI</button>
            <button id="add-new-task-btn" type="button" class="btn-3d btn-blue flex-1 py-3 text-sm">＋ ${L('新任务', 'New task')}</button>
            <button id="sort-tasks-btn" type="button" class="btn-3d ${set ? 'btn-blue' : 'btn-white'} px-3.5 py-3 text-sm shrink-0 flex items-center gap-1" aria-label="${L('排序和筛选', 'Sort and filter')}">${ouraIcon('sort', 'w-5 h-5')}${set ? `<b class="tabular-nums">${set}</b>` : ''}</button>
          </div>
          <div class="flex gap-1.5 overflow-x-auto pb-1 -mx-3.5 px-3.5" id="task-zone-chips">${chip('all', L('全部', 'All'))}${zones.map((z) => chip(z.id, `${z.icon} ${L(z.labelZh, z.labelEn)}`, true)).join('')}${loose ? chip('none', getZoneMeta('').label) : ''}<button type="button" data-add-zone class="caasi-cap-btn shrink-0" style="padding:8px 14px;font-size:15px;" aria-label="${L('加区域', 'Add a zone')}">＋</button></div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">${tasks.map((q) => heading(q) + renderSimpleTaskRow(q, lang, listNote(q, stats, lang))).join('') || `<div class="pop-card text-center py-10 text-sm text-muted">${L('这里没有任务', 'No tasks here')}</div>`}</div>
          <p class="text-center text-xs text-muted">${L('任务：点一下修改，长按删除。区域：长按修改或删除。', 'Tasks: tap to edit, hold to delete. Zones: hold to edit or delete.')}</p>
        </div>`;
    };

    /* ===== 4. Minimalist Settings (Appearance + Flat Collapsible Accordion) ===== */
    // The list of pages; caasi-parent-tools.js fills the backup page
    const SETTINGS = [
      ['kids', '🧒', '孩子和设备', 'Kids & devices'], ['cloud', '☁️', '连接孩子的 iPad', "Connect the kid's iPad"], ['look', '🌗', '外观和语言', 'Look & language'],
      ['themes', '🎁', '主题和道具', 'Themes and prizes'], ['notif', '🔔', '提醒', 'Notifications'], ['backup', '💾', '备份', 'Backup'], ['fix', '🔧', '修正和重置', 'Corrections & reset']
    ];
    window.renderParentSettings = function (container) {
      const isEn = activeLang() === 'en';
      const lv = getLevelInfo();
      const connected = Boolean(getCloudEndpoint());
      const appMode = getParentAppearance();
      const page = SETTINGS.find(([id]) => id === parentSub('settings'));
      if (!page) {
        const hint = { cloud: connected ? '🟢' : '⚪', kids: (state.kids || []).map((k) => k.avatar || '🦁').join('') };
        container.innerHTML = `
          <div class="pop-card overflow-hidden">
            ${SETTINGS.map(([id, icon, zh, en], i) => `
              <button type="button" data-parent-sub="settings:${id}" class="w-full flex items-center gap-3 px-4 py-4 text-left ${i ? 'border-t border-[var(--border)]' : ''}">
                <span class="text-2xl w-8 text-center">${icon}</span><span class="flex-1 text-base font-medium">${isEn ? en : zh}</span><span class="text-sm text-muted">${hint[id] || ''}</span><span class="text-muted text-lg" aria-hidden="true">›</span>
              </button>`).join('')}
          </div>`;
        return;
      }
      const views = {
        themes: () => '', // filled by caasi-parent-tools.js
        look: () => `
          <div class="pop-card p-4 sm:p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="text-base font-semibold">${isEn ? 'Appearance' : '界面显示'}</h3>
            <div class="oura-seg">
              <button type="button" data-set-appearance="dark" class="oura-seg-btn ${appMode === 'dark' ? 'active' : ''}">${ouraIcon('moon', 'w-3.5 h-3.5 mr-1')} ${isEn ? 'Dark' : '深色'}</button>
              <button type="button" data-set-appearance="light" class="oura-seg-btn ${appMode === 'light' ? 'active' : ''}">${ouraIcon('sun', 'w-3.5 h-3.5 mr-1')} ${isEn ? 'Light' : '浅色'}</button>
              <button type="button" data-set-appearance="auto" class="oura-seg-btn ${appMode === 'auto' ? 'active' : ''}">${ouraIcon('contrast', 'w-3.5 h-3.5 mr-1')} ${isEn ? 'Auto' : '自动'}</button>
            </div>
          </div>
            <div class="flex flex-wrap items-center justify-between gap-3">
              <h3 class="text-base font-semibold">${isEn ? 'Language' : '语言'}</h3>
              <div class="oura-seg">
                <button type="button" ${isEn ? 'data-switch-lang' : ''} class="oura-seg-btn ${isEn ? '' : 'active'}">中文</button>
                <button type="button" ${isEn ? '' : 'data-switch-lang'} class="oura-seg-btn ${isEn ? 'active' : ''}">English</button>
              </div>
            </div>
          </div>`,
        cloud: () => `
          <div class="pop-card p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base font-semibold">${isEn ? 'Cloud Sync' : '云端同步'}</h3>
              <span class="text-xs px-2.5 py-0.5 rounded-full surface-alt border" style="color:${connected ? 'var(--accent-3)' : 'var(--ink-muted)'};">
                ${connected ? (isEn ? '● Connected' : '● 已连接') : (isEn ? '○ Local' : '○ 本机')}
              </span>
            </div>
            <div class="space-y-2.5 max-w-lg">
              <details class="text-xs text-muted" ${state.cloudSync.dbUrl ? '' : 'open'}><summary class="cursor-pointer py-1">${isEn ? 'Database address' : '数据库地址'}</summary>
              <input id="cloud-db-url" type="url" value="${state.cloudSync.dbUrl || 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app'}" placeholder="Firebase URL" class="theme-input w-full px-3 py-2 text-xs mt-1"></details>
              <input id="cloud-family-code" type="text" value="${state.cloudSync.familyCode}" placeholder="${isEn ? 'Family Code' : '家庭代码'}" class="theme-input w-full px-3 py-2 text-sm">
              <div class="flex flex-wrap gap-2">
                <button id="save-cloud-btn" type="button" class="btn-3d btn-blue px-3.5 py-2 text-xs">${isEn ? 'Save' : '保存'}</button>
                <button id="pull-cloud-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">${ouraIcon('refresh', 'w-3.5 h-3.5 mr-1')} ${isEn ? 'Sync' : '同步'}</button>
                <button id="copy-pair-link-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">${ouraIcon('link', 'w-3.5 h-3.5 mr-1')} ${isEn ? 'Pair Link' : '配对链接'}</button>
              </div>
              <input id="pair-link-preview" type="text" readonly value="" class="hidden theme-input w-full px-3 py-1.5 text-xs font-mono select-all">
            </div>
          </div>`,
        kids: () => `
          <div class="pop-card p-4 sm:p-5">
            <div class="space-y-4">
              <div class="space-y-2">
                <div class="text-xs text-muted">${isEn ? 'Children Profiles' : '孩子名单'}</div>
                <div id="kids-rows-list" class="space-y-2">
                  ${(state.kids || []).map(k => `
                    <div class="space-y-1.5" data-kid-wrap="${k.id}">
                      <div class="flex items-center gap-1.5" data-kid-row="${k.id}">
                        <input type="hidden" class="kid-avatar-inp" value="${k.avatar || '🦁'}">
                        <button type="button" data-kid-avatar-btn="${k.id}" class="theme-input w-10 h-9 text-base flex items-center justify-center shrink-0">${k.avatar || '🦁'}</button>
                        <input type="text" class="kid-name-inp theme-input flex-1 min-w-0 px-2.5 py-1.5 text-xs" value="${k.name || ''}" placeholder="${isEn ? 'Child name' : '孩子名字'}">
                        <button type="button" data-del-kid="${k.id}" class="btn-3d btn-red w-8 h-8 text-xs shrink-0 flex items-center justify-center">${ouraIcon('x', 'w-3.5 h-3.5')}</button>
                      </div>
                      <div class="oura-collapse" data-kid-avatar-drawer="${k.id}">
                        <div class="oura-collapse-inner">
                          <div class="grid grid-cols-8 gap-1 p-2 rounded-xl surface-alt border border-[var(--border)]">
                            ${['🦁','🐼','🐰','🐯','🦊','🐻','🐸','🐶','🐱','🦄','🦖','🚀','⭐','🌈','⚽','🎨'].map(em => `<button type="button" data-pick-kid-avatar="${k.id}" data-emoji="${em}" class="h-8 rounded-lg hover:bg-[var(--surface)] text-base flex items-center justify-center">${em}</button>`).join('')}
                          </div>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
                <div class="flex items-center gap-2 pt-1">
                  <button type="button" id="add-kid-row-btn" class="btn-3d btn-white px-3 py-1.5 text-xs">＋ ${isEn ? 'Add Kid' : '添加孩子'}</button>
                  <button type="button" id="save-kids-list-btn" class="btn-3d btn-blue px-3.5 py-1.5 text-xs">${isEn ? 'Save Kids' : '保存孩子'}</button>
                </div>
              </div>

              <div class="pt-3 border-t border-[var(--border)] space-y-2">
                <div class="flex items-center justify-between">
                  <span class="text-xs text-muted">${isEn ? 'Connected Kid Devices (iPad / Phone)' : '已连接的小孩端硬件（iPad / 手机）'}</span>
                </div>
                ${(() => {
                  const devs = Object.values(state.devices || {}).sort((a, b) => (Number(b.lastSeen) || 0) - (Number(a.lastSeen) || 0));
                  if (!devs.length) return `<div class="text-xs text-muted surface-alt p-3 rounded-xl border">${isEn ? 'Open Kid Edition with the same Family Code on each iPad to appear here.' : '在每台小孩 iPad 上填入同一家庭代码打开小孩版后，设备会自动出现在这里。'}</div>`;
                  return devs.map(d => {
                    const boundId = (state.deviceBindings && state.deviceBindings[d.deviceId]) || '';
                    return `
                      <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl surface-alt border">
                        <div class="min-w-0">
                          <div class="text-xs font-semibold truncate flex items-center gap-1.5">${ouraIcon('smartphone', 'w-3.5 h-3.5 text-muted')} ${d.label || d.deviceId}</div>
                          <div class="text-xs text-muted tabular-nums">${d.lastSeen ? formatTime(new Date(d.lastSeen).toISOString()) : ''}</div>
                        </div>
                        <select data-bind-device="${d.deviceId}" class="theme-input px-2.5 py-1.5 text-xs">
                          <option value="">${isEn ? 'Unassigned' : '未绑定'}</option>
                          ${(state.kids || []).map(k => `<option value="${k.id}" ${boundId === k.id ? 'selected' : ''}>${k.avatar || '🦁'} ${k.name}</option>`).join('')}
                        </select>
                      </div>
                    `;
                  }).join('');
                })()}
              </div>
            </div>
          </div>`,
        fix: () => `
          <div class="pop-card p-4 sm:p-5">
            <div class="space-y-3">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div class="surface-alt rounded-xl p-3 border">
                  <label class="block text-xs text-muted mb-1.5">${isEn ? 'Level' : '等级'}</label>
                  <input id="cal-level-input" type="number" min="0" max="99" value="${lv.level}" class="theme-input w-full px-3 py-1.5 text-sm tabular-nums mb-2">
                  <div class="grid grid-cols-4 gap-1">
                    <button type="button" data-cal-step="level" data-delta="-5" class="btn-3d btn-white py-1 text-xs">-5</button>
                    <button type="button" data-cal-step="level" data-delta="-1" class="btn-3d btn-white py-1 text-xs">-1</button>
                    <button type="button" data-cal-step="level" data-delta="1" class="btn-3d btn-white py-1 text-xs">+1</button>
                    <button type="button" data-cal-step="level" data-delta="5" class="btn-3d btn-white py-1 text-xs">+5</button>
                  </div>
                </div>
                <div class="surface-alt rounded-xl p-3 border">
                  <label class="block text-xs text-muted mb-1.5">${isEn ? 'C Coins' : '积分'}</label>
                  <input id="cal-points-input" type="number" min="0" step="100" value="${state.profile.currentPoints}" class="theme-input w-full px-3 py-1.5 text-sm tabular-nums mb-2">
                  <div class="grid grid-cols-4 gap-1">
                    <button type="button" data-cal-step="points" data-delta="-100" class="btn-3d btn-white py-1 text-xs">-100</button>
                    <button type="button" data-cal-step="points" data-delta="100" class="btn-3d btn-white py-1 text-xs">+100</button>
                    <button type="button" data-cal-step="points" data-delta="500" class="btn-3d btn-white py-1 text-xs">+500</button>
                    <button type="button" data-cal-set-zero="points" class="btn-3d btn-white py-1 text-xs">0</button>
                  </div>
                </div>
                <div class="surface-alt rounded-xl p-3 border">
                  <label class="block text-xs text-muted mb-1.5">${isEn ? 'Completed' : '已完成'}</label>
                  <input id="cal-quests-input" type="number" min="0" value="${lv.completedQuests}" class="theme-input w-full px-3 py-1.5 text-sm tabular-nums mb-2">
                  <div class="grid grid-cols-4 gap-1">
                    <button type="button" data-cal-step="quests" data-delta="-1" class="btn-3d btn-white py-1 text-xs">-1</button>
                    <button type="button" data-cal-step="quests" data-delta="1" class="btn-3d btn-white py-1 text-xs">+1</button>
                    <button type="button" data-cal-step="quests" data-delta="5" class="btn-3d btn-white py-1 text-xs">+5</button>
                    <button type="button" data-cal-set-zero="quests" class="btn-3d btn-white py-1 text-xs">0</button>
                  </div>
                </div>
              </div>
              <div class="flex flex-wrap gap-2">
                <button id="save-calibration-btn" type="button" class="btn-3d btn-blue px-4 py-2 text-xs">${isEn ? 'Save' : '保存'}</button>
                <button id="reset-starter-village-btn" type="button" class="btn-3d btn-red px-3.5 py-2 text-xs">${isEn ? 'Reset LV.0' : '归零 (LV.0)'}</button>
              </div>
            </div>
          </div>
          <div class="pop-card p-4 sm:p-5">
            <div class="flex flex-wrap gap-2">
              <button id="reset-week-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">${ouraIcon('refresh', 'w-3.5 h-3.5 mr-1')} ${isEn ? 'Reset Week' : '重置本周'}</button>
              <button id="factory-reset-btn" type="button" class="btn-3d btn-red px-3.5 py-2 text-xs">${isEn ? 'Reset All' : '恢复默认'}</button>
            </div>
          </div>`,
        notif: () => `
          <div class="pop-card p-4 sm:p-5">
            <div class="space-y-2.5 max-w-md">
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
          </div>`,
        backup: () => ''
      };
      container.innerHTML = `
        <div class="space-y-3">
          <button type="button" data-parent-sub="settings:" class="flex items-center gap-2 py-1 text-base font-semibold"><span class="text-xl" aria-hidden="true">‹</span>${page[1]} ${isEn ? page[3] : page[2]}</button>
          ${views[page[0]]()}
        </div>
      `;
    };

    /* ===== Delegated clicks of the parent pages ===== */
    document.addEventListener('click', (e) => {
      if (state.mode !== 'parent') return;
      const sub = e.target.closest('[data-parent-sub]');
      if (sub) { const [tab, page] = sub.dataset.parentSub.split(':'); AudioEngine.tap(); openParentSub(tab, page); return; }
      const zoneChip = e.target.closest('[data-task-zone]');
      if (zoneChip) { list.zone = zoneChip.dataset.taskZone; AudioEngine.tap(); renderShell(); return; }
      if (e.target.closest('#sort-tasks-btn')) { AudioEngine.tap(); openSortDialog(); return; }
      if (e.target.closest('[data-switch-lang]')) { document.getElementById('mobile-lang-btn').click(); return; }
      if (e.target.closest('[data-nav-tab]')) Object.keys(openSubs).forEach((k) => delete openSubs[k]); // a tab opens on its first page

      const pHistFilter = e.target.closest('[data-parent-history-filter]')?.getAttribute('data-parent-history-filter');
      if (pHistFilter) {
        window.__parentHistoryFilter = pHistFilter;
        window.__parentHistoryLimit = 30;
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        renderShell();
        return;
      }
      const pHistKid = e.target.closest('[data-parent-history-kid]')?.getAttribute('data-parent-history-kid');
      if (pHistKid) {
        window.__parentHistoryKid = pHistKid;
        window.__parentHistoryLimit = 30;
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        renderShell();
        return;
      }
      if (e.target.closest('[data-parent-history-more]')) {
        window.__parentHistoryLimit = (window.__parentHistoryLimit || 30) + 30;
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        renderShell();
        return;
      }

      const qApproveId = e.target.closest('[data-quick-approve-sub]')?.getAttribute('data-quick-approve-sub');
      if (qApproveId) {
        const kidId = e.target.closest('[data-quick-approve-sub]')?.getAttribute('data-sub-kid');
        if (kidId && typeof switchActiveKid === 'function') switchActiveKid(kidId);
        const sub = (state.submissions || []).find(s => s.id === qApproveId && s.status === 'pending');
        if (sub) {
          sub.status = 'approved_unclaimed';
          sub.finalPoints = sub.basePoints;
          sub.parentAdjustment = 0;
          sub.approvedAt = stamp();
          saveState(true);
          if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
          showToast(activeLang() === 'en' ? `Approved +${sub.finalPoints}` : `已通过 +${sub.finalPoints}`, 'success');
          renderShell();
        }
        return;
      }

      const qRejectId = e.target.closest('[data-quick-reject-sub]')?.getAttribute('data-quick-reject-sub');
      if (qRejectId) {
        const kidId = e.target.closest('[data-quick-reject-sub]')?.getAttribute('data-sub-kid');
        if (kidId && typeof switchActiveKid === 'function') switchActiveKid(kidId);
        const sub = (state.submissions || []).find(s => s.id === qRejectId && s.status === 'pending');
        if (sub) {
          sub.status = 'rejected';
          sub.rejectedAt = stamp();
          saveState(true);
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          showToast(activeLang() === 'en' ? 'Knocked back' : '已退回', 'info');
          renderShell();
        }
        return;
      }

      if (e.target.closest('[data-approve-all-subs]')) {
        const items = getAllPendingAcrossKids();
        const nowIso = stamp();
        const touchedKids = new Set();
        items.forEach(({ sub, kid }) => {
          sub.status = 'approved_unclaimed';
          sub.finalPoints = sub.basePoints;
          sub.parentAdjustment = 0;
          sub.approvedAt = nowIso;
          const own = state.kidData && state.kidData[kid.id];
          if (own) { own.updatedAt = nextVersion(own.updatedAt); own.dirty = true; }
          touchedKids.add(kid.id);
        });
        if (touchedKids.size) {
          saveState(true, true, 'kid');
          if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
          showToast(activeLang() === 'en' ? `Approved ${items.length} requests` : `已全部通过 ${items.length} 项`, 'success');
          renderShell();
        }
        return;
      }

      const openAppBtn = e.target.closest('[data-open-approve]');
      if (openAppBtn) {
        const kidId = openAppBtn.getAttribute('data-sub-kid');
        if (kidId && typeof switchActiveKid === 'function') switchActiveKid(kidId);
      }

      const switchKidId = e.target.closest('[data-switch-parent-kid]')?.getAttribute('data-switch-parent-kid');
      if (switchKidId) {
        if (typeof switchActiveKid === 'function') switchActiveKid(switchKidId);
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        renderShell();
        return;
      }

      const kidAvBtn = e.target.closest('[data-kid-avatar-btn]')?.getAttribute('data-kid-avatar-btn');
      if (kidAvBtn) {
        document.querySelector(`[data-kid-avatar-drawer="${kidAvBtn}"]`)?.classList.toggle('is-open');
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        return;
      }

      const pickKidAv = e.target.closest('[data-pick-kid-avatar]');
      if (pickKidAv) {
        const kidId = pickKidAv.getAttribute('data-pick-kid-avatar');
        const em = pickKidAv.getAttribute('data-emoji') || '🦁';
        const row = document.querySelector(`[data-kid-row="${kidId}"]`);
        if (row) {
          row.querySelector('.kid-avatar-inp').value = em;
          row.querySelector(`[data-kid-avatar-btn="${kidId}"]`).textContent = em;
        }
        document.querySelector(`[data-kid-avatar-drawer="${kidId}"]`)?.classList.remove('is-open');
        if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
        return;
      }

      if (e.target.closest('#add-kid-row-btn')) {
        const list = document.getElementById('kids-rows-list');
        if (!list) return;
        const newId = 'kid_' + Date.now();
        const tmp = document.createElement('div');
        tmp.innerHTML = `
          <div class="space-y-1.5" data-kid-wrap="${newId}">
            <div class="flex items-center gap-1.5" data-kid-row="${newId}">
              <input type="hidden" class="kid-avatar-inp" value="🐼">
              <button type="button" data-kid-avatar-btn="${newId}" class="theme-input w-10 h-9 text-base flex items-center justify-center shrink-0">🐼</button>
              <input type="text" class="kid-name-inp theme-input flex-1 min-w-0 px-2.5 py-1.5 text-xs" value="" placeholder="${activeLang() === 'en' ? 'Child name' : '孩子名字'}">
              <button type="button" data-del-kid="${newId}" class="btn-3d btn-red w-8 h-8 text-xs shrink-0 flex items-center justify-center">${ouraIcon('x', 'w-3.5 h-3.5')}</button>
            </div>
            <div class="oura-collapse" data-kid-avatar-drawer="${newId}">
              <div class="oura-collapse-inner">
                <div class="grid grid-cols-8 gap-1 p-2 rounded-xl surface-alt border border-[var(--border)]">
                  ${['🦁','🐼','🐰','🐯','🦊','🐻','🐸','🐶','🐱','🦄','🦖','🚀','⭐','🌈','⚽','🎨'].map(em => `<button type="button" data-pick-kid-avatar="${newId}" data-emoji="${em}" class="h-8 rounded-lg hover:bg-[var(--surface)] text-base flex items-center justify-center">${em}</button>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `.trim();
        list.appendChild(tmp.firstElementChild);
        return;
      }

      const delKidId = e.target.closest('[data-del-kid]')?.getAttribute('data-del-kid');
      if (delKidId) {
        const wraps = document.querySelectorAll('[data-kid-wrap]');
        if (wraps.length <= 1) {
          showToast(activeLang() === 'en' ? 'Keep at least 1 child' : '至少保留 1 个孩子', 'warn');
          return;
        }
        document.querySelector(`[data-kid-wrap="${delKidId}"]`)?.remove();
        return;
      }

      if (e.target.closest('#save-kids-list-btn')) {
        const rows = Array.from(document.querySelectorAll('[data-kid-row]'));
        const nextKids = [];
        rows.forEach((r, idx) => {
          const id = r.getAttribute('data-kid-row') || ('kid_' + Date.now() + '_' + idx);
          const avatar = (r.querySelector('.kid-avatar-inp')?.value || '🦁').trim();
          const name = (r.querySelector('.kid-name-inp')?.value || '').trim();
          if (name) nextKids.push({ id, name, avatar });
        });
        if (!nextKids.length) {
          showToast(activeLang() === 'en' ? 'Enter at least 1 child name' : '请至少填写 1 个孩子名字', 'warn');
          return;
        }
        state.kids = nextKids;
        if (typeof ensureMultiKidState === 'function') ensureMultiKidState();
        saveState(true, false, 'config');
        if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
        showToast(activeLang() === 'en' ? 'Kids saved & synced' : '孩子名单已保存并同步', 'success');
        renderShell();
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
      } catch (e) {}
      return res;
    };
  }

  if (IS_PARENT_APP) {
    document.addEventListener('change', (e) => {
      const devSel = e.target.closest('[data-bind-device]');
      if (devSel) {
        const devId = devSel.getAttribute('data-bind-device');
        const kidId = devSel.value;
        if (!state.deviceBindings || typeof state.deviceBindings !== 'object') state.deviceBindings = {};
        if (kidId) state.deviceBindings[devId] = kidId;
        else delete state.deviceBindings[devId];
        saveState(true, false, 'config');
        if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
        showToast(activeLang() === 'en' ? 'Device bound & synced' : '设备已绑定并同步', 'success');
      }
    });
  }

  function renderParentKidSwitcher() {
    const vc = document.getElementById('view-container');
    if (!vc || !Array.isArray(state.kids) || state.kids.length <= 1) return;
    if (state.parentTab === 'approvals') return;
    const bar = document.createElement('div');
    bar.className = 'flex items-center gap-1.5 overflow-x-auto pb-1 mb-3';
    bar.innerHTML = state.kids.map(k => {
      const active = k.id === state.activeKidId;
      return `<button type="button" data-switch-parent-kid="${k.id}" class="caasi-cap-btn px-3 py-1.5 text-xs shrink-0 flex items-center gap-1.5 ${active ? 'active' : ''}"><span>${k.avatar || '🦁'}</span><span>${k.name}</span></button>`;
    }).join('');
    vc.insertBefore(bar, vc.firstChild);
  }

  const prevRenderAfterOura = window.renderShell;
  if (IS_PARENT_APP && typeof prevRenderAfterOura === 'function') {
    window.renderShell = function (...args) {
      const res = prevRenderAfterOura.apply(this, args);
      try { renderParentKidSwitcher(); } catch (e) {}
      return res;
    };
  }

  applyParentAppearance();
  if (IS_PARENT_APP && typeof window.renderShell === 'function') {
    window.renderShell();
  }
})();
