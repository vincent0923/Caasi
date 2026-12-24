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
      body.caasi-parent-oura [data-edit-award], body.caasi-parent-oura [data-task-row] { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; transition: transform 0.5s ease; }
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
      body.caasi-parent-oura .zm-row-wrap {
        animation: ouraRowIn 0.22s cubic-bezier(0.22, 1, 0.36, 1);
        transition: opacity 0.18s ease, transform 0.18s ease;
      }
      body.caasi-parent-oura .zm-row-removing {
        opacity: 0;
        transform: scale(0.96);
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
        body.caasi-parent-oura dialog[open],
        body.caasi-parent-oura .zm-row-wrap {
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
    tasks: [['list', '📋', '任务', 'Tasks'], ['prices', '⚖️', '调分', 'Prices'], ['farm', '🐔', '农场', 'Farm'], ['tools', '🛠️', '工具', 'Tools']],
    redeem: [['now', '🎁', '兑换', 'Redeem'], ['log', '🕘', '记录', 'History'], ['rates', '💱', '汇率', 'Rates']]
  };
  const openSubs = {}; // tab -> page; a fresh start always shows the first page
  window.parentSub = (tab) => openSubs[tab] || (SUBS[tab] ? SUBS[tab][0][0] : '');
  window.openParentSub = (tab, page) => { state.parentTab = tab; openSubs[tab] = page; renderShell(); window.scrollTo(0, 0); };
  window.parentSubBar = (tab) => `<div class="oura-seg oura-seg-wide" role="tablist">${SUBS[tab].map(([id, icon, zh, en]) => `<button type="button" role="tab" data-parent-sub="${tab}:${id}" aria-selected="${parentSub(tab) === id}" class="oura-seg-btn ${parentSub(tab) === id ? 'active' : ''}">${icon} ${activeLang() === 'en' ? en : zh}</button>`).join('')}</div>`;

  /* ===== One task on the simple list: tap to edit, switch on or off ===== */
  function renderSimpleTaskRow(q, lang) {
    const cap = getTaskCap(q);
    return `
      <div data-task-row="${q.id}" class="p-3 rounded-xl border surface-alt flex items-center gap-2.5 ${q.enabled ? '' : 'opacity-50'}">
        <button type="button" data-edit-task="${q.id}" class="flex items-center gap-3 min-w-0 flex-1 text-left">
          <span class="w-11 h-11 rounded-xl border flex items-center justify-center text-2xl shrink-0" style="background:var(--surface);border-color:var(--border);">${q.icon || '⭐'}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-semibold truncate">${(window.__caasiImportedIds || []).includes(q.id) ? '🆕 ' : ''}${q.critical ? '⚠️ ' : ''}${taskTitle(q)}</span>
            <span class="block text-xs text-muted mt-0.5"><span class="font-semibold tabular-nums" style="color:var(--accent-gold);">${q.basePoints}</span>${cap.period === 'none' ? '' : ` · ${formatCapLabel(cap, lang)}`}</span>
          </span>
        </button>
        <button type="button" data-toggle-task="${q.id}" role="switch" aria-checked="${q.enabled}" aria-label="${lang === 'en' ? 'On or off' : '开关'}" class="oura-switch ${q.enabled ? 'on' : ''}"><span></span></button>
      </div>`;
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
      <div data-task-row="${q.id}" class="p-3 rounded-xl border surface-alt ${q.enabled ? '' : 'opacity-50'} space-y-2.5">
        <div class="flex items-center justify-between gap-2.5">
          <div class="flex items-center gap-2.5 min-w-0 flex-1">
            <span class="w-9 h-9 rounded-xl border flex items-center justify-center text-lg shrink-0" style="background:var(--surface);border-color:var(--border);">${q.icon || '⭐'}</span>
            <div class="min-w-0 flex-1">
              <div class="text-sm font-semibold truncate">${taskTitle(q)}</div>
              <div class="flex flex-wrap items-center gap-1.5 mt-0.5 text-xs text-muted">
                <span style="color:${rMeta.color};">${'★'.repeat(stars)}</span>
                <span>·</span>
                <span>${dMeta.label}</span>
                ${viewMode !== 'zone' && q.zone !== '' ? `<span>·</span><span>${zMeta.label}</span>` : ''}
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
              <button type="button" data-quick-pts="${q.id}" data-pts-delta="-25" class="caasi-cap-btn">-25</button>
              <span class="text-xs font-semibold tabular-nums px-1.5" style="color:var(--accent-gold);">${q.basePoints}</span>
              <button type="button" data-quick-pts="${q.id}" data-pts-delta="25" class="caasi-cap-btn">+25</button>
            </div>
          </div>
        ` : ''}

        <div class="caasi-parent-cap-row flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-[var(--border)]">
          <div class="flex flex-wrap items-center gap-1">
            <span class="text-xs text-muted mr-0.5">⏱️</span>
            ${presets.map(pr => `<button type="button" data-set-cap-task="${q.id}" data-cap-period="${pr.p}" data-cap-max="${pr.m}" data-cap-days="${pr.d}" class="caasi-cap-btn ${curKey === pr.key ? 'active' : ''}">${pr.label}</button>`).join('')}
            <button type="button" data-custom-cap-task="${q.id}" class="caasi-cap-btn ${!isPreset ? 'active' : ''}">⚙️${!isPreset && typeof formatCapLabel === 'function' ? ' ' + formatCapLabel(cap, lang) : ''}</button>
          </div>
          ${cap.period !== 'none' ? `<span class="text-xs text-muted tabular-nums">${usage.used}/${cap.max}</span>` : ''}
        </div>
      </div>
    `;
  }

  /* ===== Zone Manager Modal ===== */
  const ZONE_EMOJI_OPTIONS = [
    '🛏️','🛋️','🍽️','🍳','🛁','🚽','🚿','🧺',
    '🧸','📚','💻','✏️','🎹','🎨','🚗','🚲',
    '🚪','🪜','🌿','🌳','🪴','🐶','🐱','🧹',
    '🗑️','👕','👟','🎒','🏫','⚽','🏊','🛒',
    '✨','⭐','📍','🏠','🏡','☀️','🌙','❤️'
  ];

  const COMMON_ZONE_SUGGESTIONS = [
    { icon: '🛏️', zh: '自己房间', en: 'My Room', kw: 'bedroom 卧室 房间' },
    { icon: '🛁', zh: '浴室', en: 'Bathroom', kw: 'bath 卫生间 洗澡 冲凉' },
    { icon: '🚽', zh: '洗手间', en: 'Toilet', kw: 'restroom wc 厕所 卫生间' },
    { icon: '🛋️', zh: '客厅', en: 'Living Room', kw: 'lounge 起居室' },
    { icon: '📺', zh: '电视厅', en: 'TV Room', kw: 'tv family room' },
    { icon: '🍽️', zh: '餐厅厨房', en: 'Dining & Kitchen', kw: 'kitchen dining 饭厅 厨房' },
    { icon: '🧸', zh: '玩具区', en: 'Playroom', kw: 'toys 游戏区 玩乐区' },
    { icon: '📚', zh: '书房', en: 'Study', kw: 'office desk 写字台 书桌' },
    { icon: '🧺', zh: '洗衣房', en: 'Laundry', kw: 'washing clothes 洗衣服' },
    { icon: '🚪', zh: '玄关门口', en: 'Entryway', kw: 'foyer door shoes 鞋柜' },
    { icon: '🪜', zh: '楼上走廊', en: 'Hallway', kw: 'stairs 楼梯 走廊' },
    { icon: '🚗', zh: '车库车道', en: 'Garage', kw: 'car 车里 车子' },
    { icon: '🌿', zh: '花园院子', en: 'Garden', kw: 'yard backyard 草坪 后院' },
    { icon: '☀️', zh: '阳台', en: 'Balcony', kw: 'patio deck 露台' },
    { icon: '🏫', zh: '学校', en: 'School', kw: 'class homework 上学' },
    { icon: '🎹', zh: '练琴区', en: 'Music Corner', kw: 'piano 钢琴 乐器' },
    { icon: '🐶', zh: '宠物角', en: 'Pet Corner', kw: 'dog cat 狗 猫' },
    { icon: '🗑️', zh: '垃圾区', en: 'Bin Area', kw: 'trash recycling 倒垃圾' },
    { icon: '🏊', zh: '游泳馆', en: 'Pool', kw: 'swim 泳池' },
    { icon: '⚽', zh: '运动场', en: 'Sports', kw: 'park field 球场 公园' },
    { icon: '🛒', zh: '超市外出', en: 'Outings', kw: 'shopping errans 逛街 买菜' },
    { icon: '🌙', zh: '睡前区', en: 'Bedtime', kw: 'sleep 睡觉 晚上' }
  ];

  function closeDialogSmooth(dlg) {
    if (!dlg || !dlg.open) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof dlg.animate !== 'function') { dlg.close(); return; }
    const anim = dlg.animate(
      [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.97)' }],
      { duration: 150, easing: 'ease-out' }
    );
    anim.onfinish = () => { if (dlg.open) dlg.close(); };
  }

  function initSmoothDetailsAccordion() {
    if (window.__CAASI_SMOOTH_DETAILS__) return;
    window.__CAASI_SMOOTH_DETAILS__ = true;
  }

  function openZoneManagerModal() {
    const lang = activeLang();
    let dlg = document.getElementById('parent-zone-manager-dialog');

    function buildRowHtml(id, icon, zh, en) {
      return `
        <div class="zm-row-wrap space-y-1.5" data-zone-wrap="${id}">
          <div class="zm-row flex items-center gap-1.5" data-zone-id="${id}">
            <input type="hidden" class="zm-icon" value="${icon}">
            <button type="button" data-zm-emoji-toggle="${id}" class="zm-icon-btn theme-input w-11 h-9 px-1.5 text-center text-base flex items-center justify-center shrink-0">${icon}</button>
            <input type="text" class="zm-zh theme-input flex-1 min-w-0 px-2.5 py-2 text-xs" value="${zh}" placeholder="中文名称">
            <input type="text" class="zm-en theme-input flex-1 min-w-0 px-2.5 py-2 text-xs" value="${en}" placeholder="English">
            <button type="button" data-zm-del="${id}" class="btn-3d btn-red w-8 h-8 text-xs shrink-0 flex items-center justify-center">${ouraIcon('x', 'w-3.5 h-3.5')}</button>
          </div>
          <div class="zm-emoji-drawer oura-collapse" data-zm-emoji-drawer="${id}">
            <div class="oura-collapse-inner">
              <div class="grid grid-cols-8 gap-1 p-2 rounded-xl surface-alt border border-[var(--border)]">
                ${ZONE_EMOJI_OPTIONS.map(em => `<button type="button" data-zm-pick-emoji="${id}" data-emoji="${em}" class="h-8 rounded-lg hover:bg-[var(--surface)] text-base flex items-center justify-center transition-transform active:scale-90">${em}</button>`).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderZoneSuggestions(query = '') {
      const box = document.getElementById('zm-suggest-chips');
      if (!box) return;
      const q = query.trim().toLowerCase();
      const existingZh = new Set(Array.from(dlg.querySelectorAll('.zm-zh')).map(i => i.value.trim()).filter(Boolean));
      const existingEn = new Set(Array.from(dlg.querySelectorAll('.zm-en')).map(i => i.value.trim().toLowerCase()).filter(Boolean));
      const candidates = COMMON_ZONE_SUGGESTIONS.filter(s => {
        if (existingZh.has(s.zh) && existingEn.has(s.en.toLowerCase())) return false;
        if (!q) return true;
        return s.zh.toLowerCase().includes(q) || s.en.toLowerCase().includes(q) || s.kw.toLowerCase().includes(q);
      }).slice(0, 8);
      if (!candidates.length) {
        box.innerHTML = `<span class="text-xs text-muted">${lang === 'en' ? 'No matching presets' : '无匹配推荐'}</span>`;
        return;
      }
      box.innerHTML = candidates.map((s) => `
        <button type="button" data-zm-suggest-idx="${COMMON_ZONE_SUGGESTIONS.indexOf(s)}" class="px-2.5 py-1 rounded-full border text-xs surface-alt hover:border-[#2563EB] flex items-center gap-1 transition-colors">
          <span>${s.icon}</span><span>${s.zh} · ${s.en}</span>
        </button>
      `).join('');
    }

    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'parent-zone-manager-dialog';
      let activeRowId = null;

      dlg.addEventListener('focusin', (e) => {
        const row = e.target.closest('.zm-row');
        if (row) {
          activeRowId = row.getAttribute('data-zone-id');
          renderZoneSuggestions(e.target.value || '');
        }
      });

      dlg.addEventListener('input', (e) => {
        if (e.target.classList.contains('zm-zh') || e.target.classList.contains('zm-en')) {
          const row = e.target.closest('.zm-row');
          if (row) activeRowId = row.getAttribute('data-zone-id');
          renderZoneSuggestions(e.target.value || '');
        }
      });

      dlg.addEventListener('click', (e) => {
        if (e.target === dlg || e.target.closest('[data-close-dialog="parent-zone-manager-dialog"]')) {
          closeDialogSmooth(dlg);
          return;
        }
        const emojiTog = e.target.closest('[data-zm-emoji-toggle]')?.getAttribute('data-zm-emoji-toggle');
        if (emojiTog) {
          dlg.querySelectorAll('.zm-emoji-drawer').forEach(dr => {
            if (dr.getAttribute('data-zm-emoji-drawer') === emojiTog) dr.classList.toggle('is-open');
            else dr.classList.remove('is-open');
          });
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          return;
        }
        const pickBtn = e.target.closest('[data-zm-pick-emoji]');
        if (pickBtn) {
          const id = pickBtn.getAttribute('data-zm-pick-emoji');
          const em = pickBtn.getAttribute('data-emoji') || '📍';
          const row = dlg.querySelector(`.zm-row[data-zone-id="${id}"]`);
          if (row) {
            const inp = row.querySelector('.zm-icon');
            const btn = row.querySelector('.zm-icon-btn');
            if (inp) inp.value = em;
            if (btn) btn.textContent = em;
          }
          dlg.querySelector(`[data-zm-emoji-drawer="${id}"]`)?.classList.remove('is-open');
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          return;
        }
        const sugBtn = e.target.closest('[data-zm-suggest-idx]');
        if (sugBtn) {
          const s = COMMON_ZONE_SUGGESTIONS[Number(sugBtn.getAttribute('data-zm-suggest-idx'))];
          if (!s) return;
          let targetRow = activeRowId ? dlg.querySelector(`.zm-row[data-zone-id="${activeRowId}"]`) : null;
          if (!targetRow || (targetRow.querySelector('.zm-zh')?.value.trim() && targetRow.querySelector('.zm-en')?.value.trim())) {
            targetRow = Array.from(dlg.querySelectorAll('.zm-row')).find(r => !r.querySelector('.zm-zh')?.value.trim() || !r.querySelector('.zm-en')?.value.trim()) || null;
          }
          if (targetRow) {
            targetRow.querySelector('.zm-icon').value = s.icon;
            targetRow.querySelector('.zm-icon-btn').textContent = s.icon;
            targetRow.querySelector('.zm-zh').value = s.zh;
            targetRow.querySelector('.zm-en').value = s.en;
          } else {
            const list = document.getElementById('zm-rows-list');
            const newId = 'zone_' + Date.now();
            const tmp = document.createElement('div');
            tmp.innerHTML = buildRowHtml(newId, s.icon, s.zh, s.en).trim();
            list?.appendChild(tmp.firstElementChild);
            activeRowId = newId;
          }
          renderZoneSuggestions('');
          if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
          return;
        }
        const delId = e.target.closest('[data-zm-del]')?.getAttribute('data-zm-del');
        if (delId) {
          const wraps = dlg.querySelectorAll('.zm-row-wrap');
          if (wraps.length <= 1) {
            showToast(activeLang() === 'en' ? 'Keep at least 1 zone' : '至少保留 1 个分区', 'warn');
            return;
          }
          const wrap = e.target.closest('.zm-row-wrap');
          if (wrap) {
            wrap.classList.add('zm-row-removing');
            setTimeout(() => { wrap.remove(); renderZoneSuggestions(''); }, 170);
          }
          return;
        }
        if (e.target.closest('#zm-add-row-btn')) {
          const list = document.getElementById('zm-rows-list');
          if (!list) return;
          const newId = 'zone_' + Date.now();
          const tmp = document.createElement('div');
          tmp.innerHTML = buildRowHtml(newId, '📍', '', '').trim();
          const el = tmp.firstElementChild;
          list.appendChild(el);
          activeRowId = newId;
          renderZoneSuggestions('');
          el.querySelector('.zm-zh')?.focus();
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
            nextZones.push({ id, icon, labelZh: labelZh || labelEn, labelEn: labelEn || labelZh });
          });
          if (nextZones.length === 0) {
            showToast(activeLang() === 'en' ? 'Add at least 1 zone' : '请至少保留 1 个分区', 'warn');
            return;
          }
          const validIds = new Set(nextZones.map(z => z.id));
          const fallbackId = nextZones[0].id;
          (state.tasks || []).forEach(q => {
            if (q.zone === '' || validIds.has(q.zone)) return;
            if (String(q.id).startsWith('ZONE-')) q.enabled = false; // its room is gone
            q.zone = fallbackId;
          });
          state.zones = nextZones;
          state.profile.zones = nextZones;
          if (typeof window.syncManagedZonesToGlobal === 'function') window.syncManagedZonesToGlobal();
          saveState(true, false, 'config');
          closeDialogSmooth(dlg);
          if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
          showToast(activeLang() === 'en' ? 'Zones saved' : '分区已保存并同步', 'success');
          renderShell();
        }
      });
      document.body.appendChild(dlg);
    }

    const zones = typeof window.getManagedZones === 'function' ? window.getManagedZones() : [];
    dlg.innerHTML = `
      <div class="pop-card p-5 space-y-3.5 w-[92vw] max-w-md">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-semibold">📍 ${lang === 'en' ? 'Manage Zones' : '管理分区'}</h3>
          <button type="button" data-close-dialog="parent-zone-manager-dialog" class="w-8 h-8 rounded-xl surface-alt text-xs">✕</button>
        </div>
        <div class="space-y-1.5">
          <div class="text-xs text-muted">${lang === 'en' ? 'Quick suggestions (tap to add/fill):' : '常用分区推荐（点击快速填入）：'}</div>
          <div id="zm-suggest-chips" class="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto"></div>
        </div>
        <div id="zm-rows-list" class="space-y-2 max-h-[45vh] overflow-y-auto pr-0.5">
          ${zones.map(z => buildRowHtml(z.id, z.icon, z.labelZh, z.labelEn)).join('')}
        </div>
        <div class="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
          <button id="zm-add-row-btn" type="button" class="btn-3d btn-white px-3.5 py-2 text-xs">＋ ${lang === 'en' ? 'Zone' : '新增分区'}</button>
          <button id="zm-save-btn" type="button" class="btn-3d btn-blue px-5 py-2 text-xs">${lang === 'en' ? 'Save' : '保存'}</button>
        </div>
      </div>
    `;
    renderZoneSuggestions('');
    dlg.showModal();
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
      const upkeepTasks = (state.tasks || []).filter(x => x.enabled && (x.rarity === 'legendary' || x.id.startsWith('UPK-')));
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
              <div class="text-center"><div id="padhoc-pts-display" class="text-3xl font-semibold tabular-nums" style="color:var(--accent-gold);">${parentAdhocPoints}</div><div id="padhoc-equiv" class="text-xs text-muted tabular-nums">≈ $${(parentAdhocPoints / 100).toFixed(0)}</div></div>
              <button id="padhoc-plus" type="button" class="btn-3d btn-white w-14 h-12 text-xl" aria-label="+100">+</button>
            </div>
            <input id="adhoc-note-input" type="text" placeholder="${lang === 'en' ? 'A few words for them (optional)' : '想对孩子说的话（可不填）'}" class="theme-input w-full px-3.5 py-2.5 text-sm">
            <button type="submit" class="btn-3d btn-blue w-full py-3.5 text-base">${lang === 'en' ? 'Give coins' : '送出'}</button>
          </form>`}
        </div>
      `;
    };

    /* ===== 3. Tasks Tab: View & Configure by Zone / Difficulty / Category ===== */
    let listZone = 'all';
    window.renderParentTasks = function (container) {
      const lang = activeLang();
      const viewMode = getTaskViewMode();
      const tasks = state.tasks || [];
      const zones = typeof window.getManagedZones === 'function' ? window.getManagedZones() : [];
      const page = parentSub('tasks'), added = window.__caasiImportedIds || [];
      if (page === 'prices' || page === 'farm') { container.innerHTML = `<div class="space-y-3">${parentSubBar('tasks')}</div>`; return; } // filled by caasi-adaptive.js, caasi-keeper.js and caasi-weather.js
      if (page === 'list') {
        if (listZone !== 'all' && !zones.some((z) => z.id === listZone)) listZone = 'all';
        const shown = tasks.filter((q) => listZone === 'all' || q.zone === listZone).sort((a, b) => added.includes(b.id) - added.includes(a.id) || Number(b.enabled) - Number(a.enabled));
        const chip = (id, label) => `<button type="button" data-task-zone="${id}" aria-pressed="${listZone === id}" class="caasi-cap-btn shrink-0 ${listZone === id ? 'active' : ''}" style="padding:8px 12px;font-size:13px;">${label}</button>`;
        container.innerHTML = `
          <div class="space-y-3">
            ${parentSubBar('tasks')}
            <button id="add-new-task-btn" type="button" class="btn-3d btn-blue w-full py-3 text-sm">＋ ${lang === 'en' ? 'New task' : '新任务'}</button>
            <div class="flex gap-1.5 overflow-x-auto pb-1 -mx-3.5 px-3.5" id="task-zone-chips">${chip('all', lang === 'en' ? 'All' : '全部')}${zones.map((z) => chip(z.id, `${z.icon} ${lang === 'en' ? z.labelEn : z.labelZh}`)).join('')}</div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2">${shown.map((q) => renderSimpleTaskRow(q, lang)).join('') || `<div class="pop-card text-center py-10 text-sm text-muted">${lang === 'en' ? 'No tasks here' : '这里还没有任务'}</div>`}</div>
            <p class="text-center text-xs text-muted">${lang === 'en' ? 'Tap to edit, hold to delete' : '点一下修改，长按删除'}</p>
          </div>`;
        return;
      }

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
            icon: ouraIcon('mapPin', 'w-4 h-4 text-muted'),
            title: getZoneMeta('').label,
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

      const imported = tasks.filter(q => (window.__caasiImportedIds || []).includes(q.id));
      if (imported.length) groups.unshift({ key: '_imported', icon: '🆕', title: lang === 'en' ? 'Just imported' : '刚导入', addAttr: '', items: imported });

      container.innerHTML = `
        <div class="space-y-3">
          ${parentSubBar('tasks')}
          <div class="pop-card p-4 space-y-3" id="task-tools">
            <div class="grid grid-cols-2 gap-2">
              <button id="open-zone-manager-btn" type="button" class="btn-3d btn-white py-3 text-sm">📍 ${lang === 'en' ? 'Zones' : '管理分区'}</button>
              <button id="sync-tasks-firebase-btn" type="button" class="btn-3d btn-white py-3 text-sm">☁️ ${lang === 'en' ? 'Send to cloud' : '存到云端'}</button>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs text-muted">${lang === 'en' ? 'Group by' : '分组'}</span>
              <div class="oura-seg" role="tablist" aria-label="Task grouping">
                <button type="button" data-task-view="zone" class="oura-seg-btn ${viewMode === 'zone' ? 'active' : ''}">📍 ${lang === 'en' ? 'Zone' : '分区'}</button>
                <button type="button" data-task-view="difficulty" class="oura-seg-btn ${viewMode === 'difficulty' ? 'active' : ''}">⭐ ${lang === 'en' ? 'Level' : '难度'}</button>
                <button type="button" data-task-view="category" class="oura-seg-btn ${viewMode === 'category' ? 'active' : ''}">🏷️ ${lang === 'en' ? 'Type' : '类别'}</button>
              </div>
            </div>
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
    // The list of pages; caasi-parent-tools.js fills the backup page
    const SETTINGS = [
      ['kids', '🧒', '孩子和设备', 'Kids & devices'], ['cloud', '☁️', '连接孩子的 iPad', "Connect the kid's iPad"], ['look', '🌗', '外观和语言', 'Look & language'],
      ['themes', '🎨', '主题', 'Themes'], ['notif', '🔔', '提醒', 'Notifications'], ['backup', '💾', '备份', 'Backup'], ['fix', '🔧', '修正和重置', 'Corrections & reset']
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

    /* ===== Delegated Clicks for Tasks Grouping, Quick Star/Pts, Zone Manager & Appearance ===== */
    document.addEventListener('click', (e) => {
      if (state.mode !== 'parent') return;
      const sub = e.target.closest('[data-parent-sub]');
      if (sub) { const [tab, page] = sub.dataset.parentSub.split(':'); AudioEngine.tap(); openParentSub(tab, page); return; }
      const zoneChip = e.target.closest('[data-task-zone]');
      if (zoneChip) {
        listZone = zoneChip.dataset.taskZone;
        const left = document.getElementById('task-zone-chips').scrollLeft;
        AudioEngine.tap(); renderShell();
        document.getElementById('task-zone-chips').scrollLeft = left;
        return;
      }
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

      const starBtn = e.target.closest('[data-quick-star]');
      if (starBtn) {
        const tid = starBtn.getAttribute('data-quick-star');
        const stars = parseInt(starBtn.getAttribute('data-star-val'), 10);
        const rarityMap = { 1: 'common', 2: 'rare', 3: 'epic', 4: 'legendary' };
        const q = (state.tasks || []).find(x => x.id === tid);
        if (q && rarityMap[stars]) {
          q.stars = stars;
          q.rarity = rarityMap[stars];
          saveState(true, false, 'config');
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
          q.basePoints = Math.max(25, (Number(q.basePoints) || 100) + delta);
          saveState(true, false, 'config');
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
    initSmoothDetailsAccordion();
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
