/* Caasi v41: Oura-inspired Flat Minimalist Parent UI
   - Flat, calm dark palette & hairline borders (Parent Mode only; Kid Edition untouched)
   - Plain, normal adult wording (zero internet slang / RPG jargon)
   - Icon-first, minimal copy, collapsible Settings sections */
(function () {
  if (window.__CAASI_PARENT_OURA_V41_LOADED__) return;
  window.__CAASI_PARENT_OURA_V41_LOADED__ = true;

  const IS_PARENT_APP = (window.CAASI_APP_EDITION === 'parent');

  function injectOuraFlatStyles() {
    if (document.getElementById('caasi-parent-oura-v41-css')) return;
    const style = document.createElement('style');
    style.id = 'caasi-parent-oura-v41-css';
    style.textContent = `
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
        --font-main: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "PingFang SC", "Noto Sans SC", system-ui, sans-serif;
        background-color: #0B0E14 !important;
        background-image: none !important;
        color: #F3F5F8 !important;
        font-family: var(--font-main) !important;
        -webkit-font-smoothing: antialiased;
      }

      body.caasi-parent-oura::before {
        background: #0B0E14 !important;
      }

      body.caasi-parent-oura .pop-card,
      body.caasi-parent-oura .pop-card-gold,
      body.caasi-parent-oura .finch-row {
        background: #141923 !important;
        border: 1px solid rgba(255, 255, 255, 0.08) !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
        box-shadow: none !important;
        border-radius: 16px !important;
        transform: none !important;
      }

      body.caasi-parent-oura .pop-card-gold {
        background: linear-gradient(180deg, #19202E 0%, #141923 100%) !important;
        border-color: rgba(212, 175, 110, 0.26) !important;
      }

      body.caasi-parent-oura .surface-alt {
        background: #1B2230 !important;
        border-color: rgba(255, 255, 255, 0.07) !important;
      }

      body.caasi-parent-oura .btn-3d {
        border: 1px solid rgba(255, 255, 255, 0.10) !important;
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
        background: #1E2534 !important;
        color: #E2E8F0 !important;
        border-color: rgba(255, 255, 255, 0.10) !important;
      }
      body.caasi-parent-oura .btn-blue,
      body.caasi-parent-oura .btn-purple {
        background: #2563EB !important;
        color: #FFFFFF !important;
        border-color: rgba(96, 165, 250, 0.35) !important;
      }
      body.caasi-parent-oura .btn-green {
        background: #15803D !important;
        background-image: none !important;
        color: #FFFFFF !important;
        border-color: rgba(74, 222, 128, 0.30) !important;
      }
      body.caasi-parent-oura .btn-gold {
        background: #252018 !important;
        background-image: none !important;
        color: #E5C07B !important;
        border-color: rgba(212, 175, 110, 0.38) !important;
      }
      body.caasi-parent-oura .btn-red {
        background: rgba(239, 68, 68, 0.14) !important;
        background-image: none !important;
        color: #FCA5A5 !important;
        border-color: rgba(248, 113, 113, 0.32) !important;
      }

      body.caasi-parent-oura .stage-pill {
        background: #141923 !important;
        color: #F3F5F8 !important;
        border: 1px solid rgba(255, 255, 255, 0.10) !important;
        border-radius: 12px !important;
        transform: none !important;
        box-shadow: none !important;
      }

      body.caasi-parent-oura nav[aria-label],
      body.caasi-parent-oura .mobile-dock,
      body.caasi-parent-oura aside {
        background: rgba(11, 14, 20, 0.94) !important;
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border-color: rgba(255, 255, 255, 0.08) !important;
        border-top-width: 1px !important;
      }

      body.caasi-parent-oura .theme-input,
      body.caasi-parent-oura input,
      body.caasi-parent-oura select,
      body.caasi-parent-oura textarea {
        background: #0F131B !important;
        color: #F3F5F8 !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
        border-radius: 10px !important;
        box-shadow: none !important;
        font-weight: 500 !important;
      }
      body.caasi-parent-oura input:focus,
      body.caasi-parent-oura select:focus,
      body.caasi-parent-oura textarea:focus {
        outline: none !important;
        border-color: #60A5FA !important;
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
        color: #8E99AD !important;
      }

      body.caasi-parent-oura .caasi-cap-btn {
        background: #141923 !important;
        border: 1px solid rgba(255, 255, 255, 0.10) !important;
        border-radius: 8px !important;
        font-weight: 500 !important;
        color: #CBD5E1 !important;
      }
      body.caasi-parent-oura .caasi-cap-btn.active {
        background: #2563EB !important;
        border-color: #3B82F6 !important;
        color: #FFFFFF !important;
      }

      body.caasi-parent-oura dialog {
        background: transparent !important;
      }
      body.caasi-parent-oura dialog .pop-card {
        background: #141923 !important;
        border: 1px solid rgba(255, 255, 255, 0.12) !important;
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

  function syncBodyOuraClass() {
    const active = IS_PARENT_APP && typeof state !== 'undefined' && state.mode === 'parent';
    document.body.classList.toggle('caasi-parent-oura', active);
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
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums" style="background:${pending.length ? 'rgba(248,113,113,0.18)' : 'rgba(255,255,255,0.06)'};color:${pending.length ? '#FCA5A5' : '#8E99AD'};">${pending.length}</span>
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

    /* ===== 3. Minimalist Settings (Flat Collapsible Accordion, Plain Language) ===== */
    window.renderParentSettings = function (container) {
      const isEn = activeLang() === 'en';
      const lv = getLevelInfo();
      const connected = Boolean(getCloudEndpoint());

      container.innerHTML = `
        <div class="space-y-3">
          <!-- Cloud Sync -->
          <div class="pop-card p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-base font-semibold">☁️ ${isEn ? 'Cloud Sync' : '云端同步'}</h3>
              <span class="text-xs px-2.5 py-0.5 rounded-full surface-alt border" style="color:${connected ? '#4FD1C5' : '#8E99AD'};">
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
  }

  /* ===== Strip verbose preachy subtitles on Parent Views (Redeem / Tasks / Advanced Settings) ===== */
  function trimParentVerboseCopy() {
    if (!IS_PARENT_APP || state.mode !== 'parent') return;
    const container = document.getElementById('view-container');
    if (!container) return;

    const capBanner = document.getElementById('parent-cap-panel-banner');
    if (capBanner) {
      const p = capBanner.querySelector('p');
      if (p) p.style.display = 'none';
      const syncBtn = capBanner.querySelector('#sync-tasks-firebase-btn');
      if (syncBtn) syncBtn.textContent = '☁️';
      const titleDiv = capBanner.querySelector('.font-black.text-sm, .text-sm');
      if (titleDiv && /Cap|上限/.test(titleDiv.textContent)) {
        titleDiv.textContent = activeLang() === 'en' ? '⏱️ Caps' : '⏱️ 上限';
      }
    }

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

  if (typeof window.renderShell === 'function' && !window.__CAASI_SHELL_OURA_V41_WRAPPED__) {
    window.__CAASI_SHELL_OURA_V41_WRAPPED__ = true;
    const prevRenderShell = window.renderShell;
    window.renderShell = function (...args) {
      cleanParentTabLabels();
      syncBodyOuraClass();
      const res = prevRenderShell.apply(this, args);
      try {
        syncBodyOuraClass();
        trimParentVerboseCopy();
      } catch (e) {}
      return res;
    };
  }

  syncBodyOuraClass();
  if (IS_PARENT_APP && typeof window.renderShell === 'function') {
    window.renderShell();
  }
})();
