/* Caasi Dual-Edition Controller (Parent Full Edition vs Kid Managed Edition) & Auto Version Refresh */
(function () {
  if (window.__CAASI_EDITION_LOADED__) return;
  window.__CAASI_EDITION_LOADED__ = true;
  const APP_VER = 'v33';
  const EDITION = window.CAASI_APP_EDITION || 'kid';
  const IS_PARENT_APP = EDITION === 'parent';
  const IS_KID_APP = EDITION === 'kid';
  const DEFAULT_FIREBASE_URL = 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app';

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
      ? (lang === 'en' ? '🟢 Connected — syncing automatically' : '🟢 已联机 — 自动实时同步中')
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

    // 1. Sidebar App Icon: Blue C Coin for Parent Edition, Red C Coin for Kid Edition
    const sbIcon = document.getElementById('sidebar-theme-icon');
    if (sbIcon && IS_PARENT_APP) {
      sbIcon.innerHTML = '<img src="./icon-c-coin-parent.svg" alt="Caasi 家长版" class="w-8 h-8 rounded-lg">';
      sbIcon.title = 'Caasi 家长版';
    }

    // 2. Mode Switch Buttons
    const sbModeBtn = document.getElementById('sidebar-mode-btn');
    const mobModeBtn = document.getElementById('mobile-mode-btn');
    if (IS_KID_APP) {
      if (sbModeBtn) sbModeBtn.className = 'hidden';
      if (mobModeBtn) mobModeBtn.classList.add('hidden');
    } else if (IS_PARENT_APP) {
      if (mobModeBtn) mobModeBtn.classList.remove('hidden');
    }

    // 3. Parent Edition quick 1-tap return pill when previewing Kid Mode on phone
    let quickParentBtn = document.getElementById('parent-quick-return-btn');
    if (IS_PARENT_APP && !isParent) {
      if (!quickParentBtn) {
        const menuBtn = document.getElementById('open-menu-drawer-btn');
        if (menuBtn && menuBtn.parentElement) {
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
      }
      if (quickParentBtn) quickParentBtn.classList.remove('hidden');
    } else if (quickParentBtn) {
      quickParentBtn.classList.add('hidden');
    }

    // 4. Update Menu Drawer button (Kid = Firebase Sync only; Parent = Instant Return to Parent)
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
  }

  // Wrap renderShell so edition constraints always apply after every re-render
  if (typeof window.renderShell === 'function') {
    const origRenderShell = window.renderShell;
    window.renderShell = function () {
      if (IS_KID_APP && state.mode !== 'child') state.mode = 'child';
      origRenderShell.apply(this, arguments);
      applyEditionUI();
    };
  }

  // Override openPinGate globally:
  // - Kid Edition: never enters Parent Mode, opens Firebase Sync modal instead
  // - Parent Edition: 1-tap instant toggle between Parent & Kid Mode, ZERO PIN!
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

  // Capture-phase click interception (runs BEFORE caasi-ui.js bubble listeners)
  document.addEventListener('click', (e) => {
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
    if (e.target.closest('#sync-status-pill')) {
      if (IS_KID_APP) {
        e.preventDefault();
        e.stopImmediatePropagation();
        AudioEngine.tap();
        openKidSyncModal();
        return;
      }
    }

    // 4. Refresh menu drawer button label when opening menu drawer
    if (e.target.closest('#open-menu-drawer-btn')) {
      setTimeout(applyEditionUI, 0);
    }

    // 5. Copy Pairing Link in Parent Edition -> always target Kid Edition root URL!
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

  // Enforce initial boot mode cleanly:
  // - Parent Edition: always boots to Parent Mode (Full Version)
  // - Kid Edition: always boots to Kid Mode (Managed Version)
  if (IS_PARENT_APP) {
    state.mode = 'parent';
    saveState(false);
    window.renderShell();
  } else if (IS_KID_APP) {
    state.mode = 'child';
    saveState(false);
    window.renderShell();
    const pinDlg = document.getElementById('pin-dialog');
    if (pinDlg && pinDlg.open) pinDlg.close();
  }

  // Auto Version Refresh on EVERY App Open & Foreground Resume
  async function forceRefreshAppVersion(msg) {
    if (msg) showToast(msg, 'info');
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

  let lastVersionCheckAt = 0;
  async function autoCheckAppVersion(forceCheck) {
    const now = Date.now();
    if (!forceCheck && now - lastVersionCheckAt < 20000) return;
    lastVersionCheckAt = now;
    try {
      const badgeEl = document.getElementById('pwa-version-refresh-btn');
      if (badgeEl) badgeEl.textContent = APP_VER;
      const localVer = APP_VER;
      if (!localVer) return;
      const res = await fetch(`./sw.js?vcheck=${now}`, { cache: 'no-store' });
      if (!res.ok) return;
      const swText = await res.text();
      const match = swText.match(/CACHE_NAME\s*=\s*['"]caasi-(v\d+)['"]/);
      if (!match) return;
      const remoteVer = match[1];
      if (remoteVer && remoteVer !== localVer) {
        try {
          if (sessionStorage.getItem('caasi_auto_reloaded_v') === remoteVer) return;
          sessionStorage.setItem('caasi_auto_reloaded_v', remoteVer);
        } catch (e) {}
        await forceRefreshAppVersion(activeLang() === 'en' ? `Updating to ${remoteVer}...` : `发现新版本 ${remoteVer}，正在自动刷新…`);
      }
    } catch (e) {}
  }

  const initBadge = document.getElementById('pwa-version-refresh-btn');
  if (initBadge) initBadge.textContent = APP_VER;
  if ('serviceWorker' in navigator && document.readyState === 'complete') {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => reg.update().catch(() => {})).catch(() => {});
  }
  autoCheckAppVersion(true);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') autoCheckAppVersion(false);
  });
})();
