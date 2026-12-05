/* Caasi Dual-Edition Controller (Parent Full Edition vs Kid Managed Edition),
   iPad Portrait & iOS Safe-Area Fixes, App-Icon Version Refresh (PWA + Firebase),
   Bilingual Ledger Localization & Auto Version Refresh */
(function () {
  if (window.__CAASI_EDITION_LOADED__) return;
  window.__CAASI_EDITION_LOADED__ = true;
  const APP_VER = 'v34';
  const EDITION = window.CAASI_APP_EDITION || 'kid';
  const IS_PARENT_APP = EDITION === 'parent';
  const IS_KID_APP = EDITION === 'kid';
  const DEFAULT_FIREBASE_URL = 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app';

  // Inject iOS/iPadOS translucent status bar fix, iPad portrait layout adaptation, and App Icon version badge styles
  function injectLayoutStyles() {
    if (document.getElementById('caasi-v34-layout-fixes')) return;
    const style = document.createElement('style');
    style.id = 'caasi-v34-layout-fixes';
    style.textContent = `
      /* Hide old top-right floating badge that collided with iOS status bar battery/Wi-Fi */
      #pwa-version-refresh-btn { display: none !important; }

      /* Opaque status-bar shield so translucent iOS/iPadOS status bar never overlaps scrolling content */
      body::before {
        content: "";
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: env(safe-area-inset-top, 0px);
        background: var(--bg-base, #111827);
        z-index: 60;
        pointer-events: none;
      }

      /* Safe top breathing room on iPhone & iPad (especially standalone PWA with black-translucent bar) */
      body {
        padding-top: calc(env(safe-area-inset-top, 0px) + 10px) !important;
      }
      @media (display-mode: standalone) {
        body {
          padding-top: max(30px, calc(env(safe-area-inset-top, 0px) + 10px)) !important;
        }
      }

      /* iPad Portrait (700px - 1023px) clean responsive adaptation */
      @media (min-width: 700px) and (max-width: 1023px) {
        main {
          max-width: 820px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 20px !important;
          padding-right: 20px !important;
        }
        .finch-stage {
          min-height: 236px !important;
        }
        #view-container .grid.grid-cols-1 {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
      }

      /* App Icon Version Badge (bottom-right corner of C Coin icon) */
      .caasi-icon-ver-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }
      .caasi-icon-ver-badge {
        position: absolute;
        right: -5px;
        bottom: -4px;
        padding: 1px 4px;
        border-radius: 6px;
        background: #0F172A;
        color: #FFFFFF;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 9px;
        font-weight: 900;
        line-height: 1.15;
        letter-spacing: -0.02em;
        border: 1.5px solid #FFFFFF;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }
  injectLayoutStyles();

  // Force refresh BOTH Firebase DB and PWA Cache/SW
  async function forceRefreshPwaAndFirebase(customMsg) {
    const lang = activeLang();
    const msg = customMsg || (lang === 'en' ? 'Syncing Firebase & refreshing PWA...' : '正在刷新 Firebase 数据与最新 PWA 版本…');
    if (typeof showToast === 'function') showToast(msg, 'info');
    try {
      if (typeof getCloudEndpoint === 'function' && getCloudEndpoint() && typeof pullFromCloud === 'function') {
        await Promise.race([
          pullFromCloud(true, true),
          new Promise(r => setTimeout(r, 2500))
        ]);
      }
    } catch (e) {}
    try {
      sessionStorage.removeItem('caasi_auto_reloaded_v');
    } catch (e) {}
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter(k => k !== 'caasi-assets-v1').map(k => caches.delete(k)));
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

  // Bilingual translator for ledger & system messages so Kid/Parent always see messages in their own app language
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
        [/^🎨\s*解锁主题[：:]\s*(.+)$/i, '🎨 Unlocked Theme: $1'],
        [/^爸妈不同意，积分已退还$/, 'Not approved by parents — C Coins refunded'],
        [/^爸妈已同意扣除并线下兑现$/, 'Approved & fulfilled by parents'],
        [/^等待爸妈批准（可收回）$/, 'Waiting for parent approval'],
        [/^积分已全额退还$/, 'C Coins refunded'],
        [/^已通过$/, 'Approved'],
        [/^随时可切换！$/, 'Switch anytime!']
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
        [/^🎨\s*Unlocked Theme[：:]\s*(.+)$/i, '🎨 解锁主题：$1'],
        [/^🔥\s*5-Night Bedtime Streak Bonus!$/i, '🔥 连续 5 晚按时睡觉奖励！'],
        [/^🥈\s*Weekly Silver Chest!$/i, '🥈 每周银宝箱奖励！'],
        [/^👑\s*Weekly Gold Chest!$/i, '👑 每周金宝箱奖励！'],
        [/^Returned by parents$|^Not approved by parents — C Coins refunded$/i, '爸妈不同意，积分已退还'],
        [/^Approved & fulfilled by parents$/i, '爸妈已同意扣除并线下兑现'],
        [/^Waiting for parent approval$/i, '等待爸妈批准（可收回）'],
        [/^C Coins refunded$/i, '积分已全额退还'],
        [/^5 nights in a row on time$/i, '连续 5 晚按时上床睡觉'],
        [/^1,500 weekly points reached$/i, '本周积分达到 1,500'],
        [/^2,400 weekly points reached$/i, '本周积分达到 2,400'],
        [/^Switch anytime!$/i, '随时可切换！'],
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
              <h3 id="kid-sync-title" class="text-lg font-black leading-none">Firebase Sync</h3>
            </div>
            <button type="button" data-close-dialog="kid-sync-dialog" class="w-9 h-9 rounded-xl surface-alt font-black">✕</button>
          </div>
          <div id="kid-sync-status-badge" class="text-xs font-black px-3 py-2 rounded-xl surface-alt border"></div>
          <div class="space-y-3">
            <div>
              <label for="kid-cloud-db-url" class="block text-xs font-black text-muted mb-1">Firebase Database URL</label>
              <input id="kid-cloud-db-url" type="url" class="w-full px-3 py-2.5 rounded-xl border-2 text-xs font-bold" style="border-color:var(--border);background:var(--surface);color:var(--ink);" placeholder="https://...firebasedatabase.app">
            </div>
            <div>
              <label for="kid-cloud-family-code" class="block text-xs font-black text-muted mb-1">Family Code / 家庭代码</label>
              <input id="kid-cloud-family-code" type="text" autocomplete="off" class="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-black" style="border-color:var(--border);background:var(--surface);color:var(--ink);" placeholder="Enter Family Code">
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button id="kid-save-cloud-btn" type="button" class="btn-3d btn-green py-3 font-black text-xs">☁️ Save &amp; Sync</button>
            <button id="kid-pull-cloud-btn" type="button" class="btn-3d btn-blue py-3 font-black text-xs">🔄 Pull Now</button>
          </div>
        </div>`;
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-dialog="kid-sync-dialog"]') || e.target === dlg) {
          dlg.close();
          return;
        }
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
    document.getElementById('kid-save-cloud-btn').textContent = lang === 'en' ? '☁️ Save & Sync' : '☁️ 保存并同步';
    document.getElementById('kid-pull-cloud-btn').textContent = lang === 'en' ? '🔄 Pull Now' : '🔄 立即拉取';
    dlg.showModal();
  }

  function applyEditionUI() {
    if (IS_KID_APP && state.mode !== 'child') {
      state.mode = 'child';
      saveState(false);
    }
    const isParent = state.mode === 'parent';
    const coinSrc = IS_PARENT_APP ? './icon-c-coin-parent.svg' : './c-coin.svg';
    const refreshTip = activeLang() === 'en' ? `${APP_VER} · Tap to refresh PWA & Firebase` : `${APP_VER} · 点一下强制刷新 PWA 与云端数据`;

    // 1. Sidebar App Icon (iPad Landscape / Desktop) with Version Badge on bottom-right corner
    const sbIcon = document.getElementById('sidebar-theme-icon');
    if (sbIcon) {
      sbIcon.classList.add('caasi-icon-ver-wrap');
      sbIcon.setAttribute('data-caasi-refresh-trigger', '1');
      sbIcon.title = refreshTip;
      sbIcon.innerHTML = `<img src="${coinSrc}" alt="Caasi" class="w-8 h-8 rounded-lg"><span class="caasi-icon-ver-badge">${APP_VER}</span>`;
    }

    // 2. Mobile / iPad Portrait App Icon with Version Badge on bottom-right corner (Kid Stage + Parent Header)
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

    // 3. Mode Switch Buttons
    const sbModeBtn = document.getElementById('sidebar-mode-btn');
    const mobModeBtn = document.getElementById('mobile-mode-btn');
    if (IS_KID_APP) {
      if (sbModeBtn) sbModeBtn.className = 'hidden';
      if (mobModeBtn) mobModeBtn.classList.add('hidden');
    } else if (IS_PARENT_APP) {
      if (mobModeBtn) mobModeBtn.classList.remove('hidden');
    }

    // 4. Parent Edition quick 1-tap return pill when previewing Kid Mode on phone/iPad portrait
    let quickParentBtn = document.getElementById('parent-quick-return-btn');
    if (IS_PARENT_APP && !isParent) {
      if (!quickParentBtn && menuBtn && menuBtn.parentElement) {
        quickParentBtn = document.createElement('button');
        quickParentBtn.id = 'parent-quick-return-btn';
        quickParentBtn.type = 'button';
        quickParentBtn.className = 'lg:hidden stage-pill rounded-2xl px-2.5 h-10 flex items-center justify-center gap-1 font-black text-xs active:scale-95 transition-transform cursor-pointer';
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

    // 5. Update Menu Drawer button (Kid = Firebase Sync only; Parent = Instant Return to Parent)
    const drawerBtn = document.getElementById('drawer-parent-btn');
    if (drawerBtn) {
      const lang = activeLang();
      if (IS_KID_APP) {
        const synced = Boolean(getCloudEndpoint());
        drawerBtn.className = `btn-3d ${synced ? 'btn-green' : 'btn-blue'} w-full py-3 font-black text-sm flex items-center justify-center gap-2`;
        drawerBtn.textContent = synced
          ? (lang === 'en' ? '☁️ Firebase Sync (Connected)' : '☁️ Firebase 云端同步（已联机）')
          : (lang === 'en' ? '☁️ Setup Firebase Sync' : '☁️ 设置 Firebase 云端同步');
      } else if (IS_PARENT_APP) {
        drawerBtn.className = 'btn-3d btn-purple w-full py-3 font-black text-sm flex items-center justify-center gap-2';
        drawerBtn.textContent = '🛡️ 切回家长端 / Parent Mode';
      }
    }

    // 6. Localize rendered ledger & messages to match active app language
    localizeRenderedLedger();
  }

  // Wrap renderShell so edition constraints & bilingual localization always apply
  if (typeof window.renderShell === 'function') {
    const origRenderShell = window.renderShell;
    window.renderShell = function () {
      if (IS_KID_APP && state.mode !== 'child') state.mode = 'child';
      origRenderShell.apply(this, arguments);
      applyEditionUI();
    };
  }

  // Override openPinGate globally
  window.openPinGate = function () {
    if (IS_KID_APP) {
      openKidSyncModal();
      return;
    }
    if (IS_PARENT_APP) {
      state.mode = (state.mode === 'parent') ? 'child' : 'parent';
      saveState(false);
      AudioEngine.tap();
      window.renderShell();
      return;
    }
  };

  // Capture-phase click interception
  document.addEventListener('click', (e) => {
    // 0. Tap App Icon / Version Badge -> Force refresh BOTH Firebase DB & PWA
    if (e.target.closest('[data-caasi-refresh-trigger="1"]')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      forceRefreshPwaAndFirebase();
      return;
    }

    // 1. Mode switch buttons (Parent = instant toggle no PIN; Kid = blocked)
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

    // 2. Menu drawer bottom button
    if (e.target.closest('#drawer-parent-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const drawer = document.getElementById('menu-drawer-dialog');
      if (drawer && drawer.open) drawer.close();
      if (IS_KID_APP) {
        openKidSyncModal();
      } else if (IS_PARENT_APP) {
        state.mode = 'parent';
        saveState(false);
        AudioEngine.tap();
        window.renderShell();
      }
      return;
    }

    // 3. Sync status pill in sidebar
    if (e.target.closest('#sync-status-pill') && IS_KID_APP) {
      e.preventDefault();
      e.stopImmediatePropagation();
      AudioEngine.tap();
      openKidSyncModal();
      return;
    }

    // 4. Refresh menu drawer button label when opening menu drawer
    if (e.target.closest('#open-menu-drawer-btn')) {
      setTimeout(applyEditionUI, 0);
    }

    // 5. Copy Pairing Link in Parent Edition -> always target Kid Edition root URL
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
      saveState(true);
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
          showToast(activeLang() === 'en' ? 'Kid pairing link copied!' : '已复制小孩端配对链接！在小孩 iPad 点开即可自动联机', 'gold');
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

  // Enforce initial boot mode & default landing tab:
  // - Parent Edition: always boots to Parent Mode (Full Version)
  // - Kid Edition: always boots to Kid Mode AND lands directly on Quests tab ('quests')!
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

  // Auto Version Refresh on EVERY App Open & Foreground Resume
  let lastVersionCheckAt = 0;
  async function autoCheckAppVersion(forceCheck) {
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
        await forceRefreshPwaAndFirebase(activeLang() === 'en' ? `Updating to ${remoteVer}...` : `发现新版本 ${remoteVer}，正在自动刷新…`);
      }
    } catch (e) {}
  }

  if ('serviceWorker' in navigator && document.readyState === 'complete') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => reg.update().catch(() => {})).catch(() => {});
  }
  autoCheckAppVersion(true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') autoCheckAppVersion(false);
  });
})();
