/* Caasi v40: Simplified Direct Parent Redemption, Kid Equivalent-Value Showcase,
   and Parent Advanced Settings (Exchange Rates & 3 Configurable Bilingual/Custom Assets) */
(function () {
  if (window.__CAASI_REDEEM_V40_LOADED__) return;
  window.__CAASI_REDEEM_V40_LOADED__ = true;

  const ASSET_PRESETS = {
    screen_time: {
      preset: 'screen_time',
      icon: '🎮',
      nameZh: '屏幕时间',
      nameEn: 'Screen Time',
      unitZh: '分钟',
      unitEn: 'min',
      unitPrefix: false,
      defaultRate: 10,
      quickUnits: [15, 30, 60]
    },
    pocket_money: {
      preset: 'pocket_money',
      icon: '💵',
      nameZh: '零花钱',
      nameEn: 'Pocket Money',
      unitZh: '$',
      unitEn: '$',
      unitPrefix: true,
      defaultRate: 100,
      quickUnits: [1, 2, 5, 10]
    },
    toy_fund: {
      preset: 'toy_fund',
      icon: '🎁',
      nameZh: '玩具基金',
      nameEn: 'Toy Fund',
      unitZh: '$',
      unitEn: '$',
      unitPrefix: true,
      defaultRate: 100,
      quickUnits: [1, 5, 10, 20]
    },
    treats: {
      preset: 'treats',
      icon: '🍦',
      nameZh: '零食甜点',
      nameEn: 'Treats & Snacks',
      unitZh: '份',
      unitEn: 'treat',
      unitPrefix: false,
      defaultRate: 100,
      quickUnits: [1, 2, 3]
    },
    book_fund: {
      preset: 'book_fund',
      icon: '📚',
      nameZh: '买书基金',
      nameEn: 'Book Fund',
      unitZh: '$',
      unitEn: '$',
      unitPrefix: true,
      defaultRate: 100,
      quickUnits: [2, 5, 10]
    },
    movie_night: {
      preset: 'movie_night',
      icon: '🎬',
      nameZh: '电影之夜',
      nameEn: 'Movie Night',
      unitZh: '次',
      unitEn: 'movie',
      unitPrefix: false,
      defaultRate: 300,
      quickUnits: [1, 2]
    },
    lego_fund: {
      preset: 'lego_fund',
      icon: '🧱',
      nameZh: '乐高基金',
      nameEn: 'LEGO Fund',
      unitZh: '$',
      unitEn: '$',
      unitPrefix: true,
      defaultRate: 100,
      quickUnits: [5, 10, 20]
    },
    privilege: {
      preset: 'privilege',
      icon: '🎟️',
      nameZh: '特别特权',
      nameEn: 'Special Pass',
      unitZh: '张',
      unitEn: 'pass',
      unitPrefix: false,
      defaultRate: 200,
      quickUnits: [1, 2]
    }
  };

  function getDefaultAssets() {
    return [
      { id: 'asset_1', enabled: true, preset: 'screen_time', coinsPerUnit: 10, customIcon: '⭐', customNameZh: '', customNameEn: '', customUnit: '', customPrefix: false },
      { id: 'asset_2', enabled: true, preset: 'pocket_money', coinsPerUnit: 100, customIcon: '⭐', customNameZh: '', customNameEn: '', customUnit: '$', customPrefix: true },
      { id: 'asset_3', enabled: false, preset: 'toy_fund', coinsPerUnit: 100, customIcon: '🎁', customNameZh: '', customNameEn: '', customUnit: '$', customPrefix: true }
    ];
  }

  function ensureRedeemAssets() {
    if (!state || !state.profile) return getDefaultAssets();
    // The family config is the source of truth; the copy in the kid profile is a pre-v45 fallback
    const saved = [state.redeemAssets, state.profile.redeemAssets].find(a => Array.isArray(a) && a.length === 3);
    if (!saved) {
      state.profile.redeemAssets = getDefaultAssets();
    } else {
      const defs = getDefaultAssets();
      state.profile.redeemAssets = saved.map((a, idx) => Object.assign({}, defs[idx], a || {}));
    }
    return state.profile.redeemAssets;
  }

  function resolveAsset(slot) {
    const isCustom = slot.preset === 'custom' || !ASSET_PRESETS[slot.preset];
    const p = ASSET_PRESETS[slot.preset] || ASSET_PRESETS.toy_fund;
    const rate = Math.max(1, Number(slot.coinsPerUnit) || p.defaultRate || 100);
    if (isCustom) {
      const unit = (slot.customUnit || '').trim() || '×';
      const prefix = Boolean(slot.customPrefix);
      return {
        id: slot.id,
        enabled: Boolean(slot.enabled),
        preset: 'custom',
        icon: (slot.customIcon || '⭐').trim() || '⭐',
        nameZh: (slot.customNameZh || slot.customNameEn || '自定义奖励').trim(),
        nameEn: (slot.customNameEn || slot.customNameZh || 'Custom Reward').trim(),
        unitZh: unit,
        unitEn: unit,
        unitPrefix: prefix,
        coinsPerUnit: rate,
        quickUnits: prefix ? [1, 2, 5, 10] : [1, 2, 5]
      };
    }
    return {
      id: slot.id,
      enabled: Boolean(slot.enabled),
      preset: p.preset,
      icon: p.icon,
      nameZh: p.nameZh,
      nameEn: p.nameEn,
      unitZh: p.unitZh,
      unitEn: p.unitEn,
      unitPrefix: p.unitPrefix,
      coinsPerUnit: rate,
      quickUnits: p.quickUnits
    };
  }

  function getResolvedAssets() {
    return ensureRedeemAssets().map(resolveAsset);
  }

  function getEnabledAssets() {
    const list = getResolvedAssets().filter(a => a.enabled);
    return list.length ? list : [resolveAsset(getDefaultAssets()[0]), resolveAsset(getDefaultAssets()[1])];
  }

  function assetName(asset, lang) {
    return lang === 'en' ? asset.nameEn : asset.nameZh;
  }

  function formatAssetValue(asset, rawUnits, lang) {
    const unit = lang === 'en' ? asset.unitEn : asset.unitZh;
    const isMoney = asset.unitPrefix && unit === '$';
    let numStr;
    if (isMoney) {
      const rounded = Math.floor(rawUnits * 100) / 100;
      numStr = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
    } else {
      const rounded = Math.floor(rawUnits * 10) / 10;
      numStr = Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
    }
    return asset.unitPrefix ? `${unit}${numStr}` : `${numStr} ${unit}`;
  }

  function formatRateBadge(asset, lang) {
    const oneUnit = asset.unitPrefix ? `${lang === 'en' ? asset.unitEn : asset.unitZh}1` : `1 ${lang === 'en' ? asset.unitEn : asset.unitZh}`;
    return `${asset.coinsPerUnit} C Coins = ${oneUnit}`;
  }

  function performParentDirectRedeem(assetId, amount) {
    const asset = getResolvedAssets().find(a => a.id === assetId);
    if (!asset) return;
    const qty = Number(amount);
    const lang = activeLang();
    if (!Number.isFinite(qty) || qty <= 0) {
      if (typeof AudioEngine !== 'undefined') AudioEngine.error();
      showToast(lang === 'en' ? 'Enter a valid amount' : '请输入有效的兑换数量', 'warn');
      return;
    }
    const cost = Math.round(qty * asset.coinsPerUnit);
    const pts = Number(state.profile.currentPoints) || 0;
    if (cost <= 0 || pts < cost) {
      if (typeof AudioEngine !== 'undefined') AudioEngine.error();
      showToast(
        lang === 'en'
          ? `Not enough C Coins (need ${cost.toLocaleString()}, have ${pts.toLocaleString()})`
          : `C Coin 不足（需要 ${cost.toLocaleString()}，当前仅有 ${pts.toLocaleString()}）`,
        'warn'
      );
      return;
    }

    state.profile.currentPoints = Math.max(0, pts - cost);
    const amountLabelEn = `${formatAssetValue(asset, qty, 'en')} ${asset.nameEn}`;
    const amountLabelZh = `${formatAssetValue(asset, qty, 'zh')} ${asset.nameZh}`;
    const displayLabel = lang === 'en' ? amountLabelEn : amountLabelZh;

    state.redemptions = state.redemptions || [];
    state.redemptions.unshift({
      id: 'RDM-' + Date.now(),
      type: asset.preset === 'screen_time' ? 'ST' : (asset.preset === 'pocket_money' ? 'PM' : 'CUSTOM'),
      assetId: asset.id,
      assetPreset: asset.preset,
      assetIcon: asset.icon,
      rewardAmount: displayLabel,
      rewardAmountEn: amountLabelEn,
      rewardAmountZh: amountLabelZh,
      pointsSpent: cost,
      status: 'fulfilled',
      initiatedBy: 'parent',
      note: lang === 'en' ? 'Redeemed directly by parent' : '家长端直接兑换',
      createdAt: new Date().toISOString(),
      fulfilledAt: new Date().toISOString()
    });

    state.ledger = state.ledger || [];
    state.ledger.unshift({
      id: 'LDG-' + Date.now(),
      type: 'spend',
      title: `${asset.icon} ${lang === 'en' ? 'Redeemed' : '已兑换'}：${displayLabel}`,
      titleEn: `${asset.icon} Redeemed: ${amountLabelEn}`,
      titleZh: `${asset.icon} 已兑换：${amountLabelZh}`,
      note: lang === 'en' ? 'Redeemed directly by parent' : '家长端直接兑换',
      points: -cost,
      time: new Date().toISOString()
    });

    saveState(true);
    if (typeof AudioEngine !== 'undefined') AudioEngine.redeem();
    if (typeof Juice !== 'undefined' && typeof Juice.confettiBurst === 'function') Juice.confettiBurst();
    showToast(
      lang === 'en'
        ? `Redeemed ${asset.icon} ${amountLabelEn} (-${cost.toLocaleString()} C Coins)`
        : `已帮小孩兑换 ${asset.icon} ${amountLabelZh}（-${cost.toLocaleString()} C Coins）`,
      'gold'
    );
    window.renderShell();
  }

  /* ===== 1. Kid Edition: Equivalent Value Showcase (NO Conversion UI) ===== */
  if (typeof window.renderChildShop === 'function' && !window.__CAASI_CHILD_SHOP_V40_WRAPPED__) {
    window.__CAASI_CHILD_SHOP_V40_WRAPPED__ = true;
    const origRenderChildShop = window.renderChildShop;
    window.renderChildShop = function (container) {
      if (state.shopSubTab === 'themes') {
        return origRenderChildShop.apply(this, arguments);
      }
      const lang = activeLang();
      const pts = Number(state.profile.currentPoints) || 0;
      const assets = getEnabledAssets();

      container.innerHTML = `
        <div class="space-y-3.5">
          <div class="pop-card-gold p-4 sm:p-5 text-center">
            <div class="text-xs font-bold uppercase tracking-wider opacity-80">${lang === 'en' ? 'My C Coin Balance' : '我的 C Coin 余额'}</div>
            <div class="mt-1.5 text-3xl sm:text-4xl font-bold tabular-nums inline-flex items-center justify-center gap-2">
              ${cCoinImg('w-8 h-8')} <span>${pts.toLocaleString()}</span>
            </div>
            <p class="text-xs font-bold text-muted mt-1.5">${lang === 'en' ? 'Here is what your C Coins are worth right now!' : '看看你现在的 C Coin 可以换多少奖励吧'}</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-${Math.min(3, assets.length)} gap-3">
            ${assets.map(a => {
              const equivUnits = pts / a.coinsPerUnit;
              const equivText = formatAssetValue(a, equivUnits, lang);
              return `
                <div class="pop-card p-4 flex flex-col items-center text-center gap-2">
                  <div class="w-14 h-14 rounded-2xl surface-alt border-2 flex items-center justify-center text-3xl">${a.icon}</div>
                  <div class="text-sm font-bold">${assetName(a, lang)}</div>
                  <div class="text-2xl font-bold tabular-nums" style="color:var(--accent-gold-dark);">${equivText}</div>
                  <span class="px-2.5 py-1 rounded-full surface-alt border text-xs font-bold text-muted">${formatRateBadge(a, lang)}</span>
                </div>
              `;
            }).join('')}
          </div>

          <div class="pop-card p-3.5 flex items-center gap-3 surface-alt">
            <span class="text-2xl shrink-0">💡</span>
            <p class="text-xs font-bold text-muted leading-relaxed">
              ${lang === 'en'
                ? 'Want to redeem your C Coins? Just tell Mum or Dad — they can redeem it directly for you on the Parent app!'
                : '想兑换奖励吗？告诉爸爸妈妈，他们直接在家长端帮你兑换就好啦，不用自己操作'}
            </p>
          </div>
        </div>
      `;
    };
  }

  /* ===== 2. Parent Edition: Simplified Direct Redeem Panel ===== */
  window.renderParentRedemptions = function (container) {
    const lang = activeLang();
    const pts = Number(state.profile.currentPoints) || 0;
    const assets = getEnabledAssets();
    const legacyPending = (state.redemptions || []).filter(r => r.status === 'pending_approval' || r.status === 'pending_fulfill');
    const recentHistory = (state.redemptions || []).filter(r => r.status === 'fulfilled').slice(0, 10);

    container.innerHTML = `
      <div class="space-y-4">
        <div class="pop-card-gold p-4 sm:p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-xl font-bold">🎁 ${lang === 'en' ? 'Direct Redeem for Kid' : '直接帮小孩兑换'}</h2>
              <p class="text-xs font-bold text-muted mt-0.5">${lang === 'en' ? 'Pick an asset below to redeem C Coins immediately — no child conversion needed.' : '家长直接选择下面任意奖励一键核销扣分，小孩无需自己折腾换算。'}</p>
            </div>
            <div class="flex items-center gap-2">
              <div class="px-3.5 py-2 rounded-2xl surface-alt border-2 font-bold text-base tabular-nums inline-flex items-center gap-1.5">
                ${cCoinImg('w-5 h-5')} <span>${pts.toLocaleString()}</span>
              </div>
              <button type="button" id="goto-advanced-rates-btn" class="btn-3d btn-white px-3 py-2 text-xs font-bold">${lang === 'en' ? 'Rates' : '汇率'}</button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${assets.map(a => {
            const maxUnits = pts / a.coinsPerUnit;
            const maxText = formatAssetValue(a, maxUnits, lang);
            const unitLabel = lang === 'en' ? a.unitEn : a.unitZh;
            return `
              <div class="pop-card p-4 flex flex-col justify-between gap-3.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2.5">
                    <div class="w-11 h-11 rounded-2xl surface-alt border-2 flex items-center justify-center text-2xl shrink-0">${a.icon}</div>
                    <div>
                      <h3 class="font-bold text-base leading-tight">${assetName(a, lang)}</h3>
                      <div class="text-xs font-bold text-muted mt-0.5">${formatRateBadge(a, lang)}</div>
                    </div>
                  </div>
                  <span class="px-2.5 py-1 rounded-full surface-alt border text-xs font-bold tabular-nums" style="color:var(--accent-gold-dark);">
                    ${lang === 'en' ? 'Max' : '最多'} ${maxText}
                  </span>
                </div>

                <div class="grid grid-cols-${Math.min(4, a.quickUnits.length)} gap-2">
                  ${a.quickUnits.map(u => {
                    const cost = Math.round(u * a.coinsPerUnit);
                    const canAfford = pts >= cost;
                    return `
                      <button type="button" data-parent-quick-redeem="${a.id}" data-redeem-qty="${u}" ${canAfford ? '' : 'disabled'}
                        class="btn-3d ${canAfford ? 'btn-green' : 'btn-white opacity-45'} py-2.5 px-1.5 flex flex-col items-center gap-0.5 font-bold">
                        <span class="text-sm leading-tight">${formatAssetValue(a, u, lang)}</span>
                        <span class="text-xs opacity-90 tabular-nums">-${cost.toLocaleString()}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="flex items-center gap-2 pt-2 border-t border-[var(--border)]">
                  <input type="number" step="any" min="0.5" placeholder="${lang === 'en' ? `Custom (${unitLabel})` : `自定义 (${unitLabel})`}"
                    data-custom-redeem-input="${a.id}"
                    class="theme-input flex-1 min-w-0 px-3 py-2 text-xs font-bold">
                  <button type="button" data-parent-custom-redeem="${a.id}" class="btn-3d btn-blue caasi-hold-btn px-3.5 py-2 text-xs font-bold shrink-0" aria-label="${lang === 'en' ? 'Hold 1 second to confirm redeem' : '长按1秒确定兑换'}">
                    <span class="hold-fill" aria-hidden="true"></span>
                    <span class="hold-label">${lang === 'en' ? 'Confirm Redeem' : '确定兑换'}</span>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${legacyPending.length ? `
          <div class="pop-card p-4">
            <h3 class="text-sm font-bold mb-2.5">⏳ ${lang === 'en' ? 'Legacy Pending Requests' : '历史待处理申请'} (${legacyPending.length})</h3>
            <div class="space-y-2">
              ${legacyPending.map(r => `
                <div class="p-3 rounded-xl surface-alt border flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div class="font-bold text-sm">${r.rewardAmount} (-${(r.pointsSpent || 0).toLocaleString()} C Coins)</div>
                    <div class="text-xs font-bold text-muted">${formatTime(r.createdAt)}</div>
                  </div>
                  <div class="flex items-center gap-1.5">
                    <button type="button" data-reject-spend="${r.id}" class="btn-3d btn-white px-2.5 py-1.5 text-xs font-bold text-[#FF4B4B]">${lang === 'en' ? '✕ Refund' : '✕ 退分'}</button>
                    <button type="button" data-approve-spend="${r.id}" class="btn-3d btn-green px-3 py-1.5 text-xs font-bold">${lang === 'en' ? 'Approve' : '通过'}</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="pop-card p-4">
          <h3 class="text-sm font-bold mb-2.5">${lang === 'en' ? 'Recent Redemptions' : '最近兑换记录'}</h3>
          ${recentHistory.length === 0
            ? `<p class="text-xs font-bold text-muted py-4 text-center">${lang === 'en' ? 'No redemptions yet.' : '还没有兑换记录。'}</p>`
            : `<div class="space-y-2">
                ${recentHistory.map(r => {
                  const lbl = lang === 'en' ? (r.rewardAmountEn || r.rewardAmount) : (r.rewardAmountZh || r.rewardAmount);
                  return `
                    <div class="p-2.5 rounded-xl surface-alt border flex items-center justify-between gap-2">
                      <div class="min-w-0">
                        <div class="font-bold text-xs sm:text-sm truncate">${r.assetIcon || (r.type === 'ST' ? '🎮' : '💵')} ${lbl}</div>
                        <div class="text-xs font-bold text-muted">${formatTime(r.fulfilledAt || r.createdAt)}</div>
                      </div>
                      <span class="text-xs font-bold tabular-nums shrink-0" style="color:#EF4444;">-${(r.pointsSpent || 0).toLocaleString()}</span>
                    </div>
                  `;
                }).join('')}
              </div>`}
        </div>
      </div>
    `;
  };

  /* ===== 3. Parent Settings: Collapsible Advanced Settings (Exchange Rates & 3 Assets) ===== */
  function injectAdvancedSettingsPanel() {
    if (state.mode !== 'parent' || state.parentTab !== 'settings') return;
    const container = document.getElementById('view-container');
    if (!container || document.getElementById('caasi-advanced-settings-panel')) return;
    const rootList = container.querySelector('.space-y-4');
    if (!rootList) return;

    const lang = activeLang();
    const isEn = lang === 'en';
    const slots = ensureRedeemAssets();
    const presetOptions = Object.values(ASSET_PRESETS);

    const details = document.createElement('details');
    details.id = 'caasi-advanced-settings-panel';
    details.className = 'pop-card p-5';
    if (window.__CAASI_OPEN_ADVANCED_ONCE__) {
      details.open = true;
      window.__CAASI_OPEN_ADVANCED_ONCE__ = false;
    }

    details.innerHTML = `
      <summary class="cursor-pointer list-none flex items-center justify-between gap-2 select-none">
        <div>
          <h3 class="text-lg font-bold">${isEn ? 'Advanced Settings · Exchange Rates & Assets' : '高级进阶设置 · 汇率与可兑换资产'}</h3>
          <p class="text-xs font-bold text-muted mt-0.5">${isEn ? 'Configure exchange rates and up to 3 redeemable assets (bilingual presets or custom).' : '设置 C Coin 汇率，以及最多 3 种可兑换资产（内置中英双语选项与图标，也支持自定义）。'}</p>
        </div>
        <span class="px-2.5 py-1 rounded-xl surface-alt border text-xs font-bold shrink-0">${isEn ? 'Expand ▾' : '展开 ▾'}</span>
      </summary>

      <div class="mt-4 pt-4 border-t border-[var(--border)] space-y-3.5">
        ${slots.map((slot, idx) => {
          const isCustom = slot.preset === 'custom';
          const resolved = resolveAsset(slot);
          const unitHint = isEn ? resolved.unitEn : resolved.unitZh;
          return `
            <div class="p-3.5 rounded-2xl surface-alt border-2 space-y-2.5" data-asset-slot="${idx}">
              <div class="flex items-center justify-between gap-2">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" data-slot-enabled="${idx}" ${slot.enabled ? 'checked' : ''} class="w-4 h-4 accent-blue-600">
                  <span class="font-bold text-sm">${isEn ? `Asset ${idx + 1}` : `资产 ${idx + 1}`} ${resolved.icon}</span>
                </label>
                <span class="text-xs font-bold text-muted">${slot.enabled ? (isEn ? 'Enabled' : '已启用') : (isEn ? 'Hidden' : '未启用')}</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label class="block text-xs font-bold text-muted mb-1">${isEn ? 'Asset Type (Bilingual Preset)' : '资产类型（下拉选项 · 自动中英翻译）'}</label>
                  <select data-slot-preset="${idx}" class="theme-input w-full px-3 py-2 text-xs font-bold">
                    ${presetOptions.map(po => `<option value="${po.preset}" ${slot.preset === po.preset ? 'selected' : ''}>${po.icon} ${po.nameZh} / ${po.nameEn}</option>`).join('')}
                    <option value="custom" ${isCustom ? 'selected' : ''}>${isEn ? 'Custom Asset...' : '自定义资产…'}</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-muted mb-1">${isEn ? `Exchange Rate (C Coins per 1 ${unitHint})` : `汇率（多少 C Coins = 1 ${unitHint}）`}</label>
                  <input type="number" min="1" max="100000" data-slot-rate="${idx}" value="${slot.coinsPerUnit}" class="theme-input w-full px-3 py-2 text-xs font-bold">
                </div>
              </div>

              <div data-slot-custom-box="${idx}" class="oura-collapse ${isCustom ? 'is-open' : ''}">
                <div class="oura-collapse-inner space-y-2 pt-2 border-t border-[var(--border)]">
                  <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <div>
                      <label class="block text-xs font-bold text-muted mb-1">${isEn ? 'Icon' : '图标'}</label>
                      <input type="hidden" data-slot-cicon="${idx}" value="${slot.customIcon || '⭐'}">
                      <button type="button" data-slot-cicon-btn="${idx}" class="theme-input w-full px-2.5 py-1.5 text-base font-bold flex items-center justify-center">${slot.customIcon || '⭐'}</button>
                    </div>
                    <div>
                      <label class="block text-xs font-bold text-muted mb-1">中文名称</label>
                      <input type="text" data-slot-czh="${idx}" value="${slot.customNameZh || ''}" placeholder="如：乐高基金" class="theme-input w-full px-2.5 py-1.5 text-xs font-bold">
                    </div>
                    <div>
                      <label class="block text-xs font-bold text-muted mb-1">English Name</label>
                      <input type="text" data-slot-cen="${idx}" value="${slot.customNameEn || ''}" placeholder="e.g. LEGO Fund" class="theme-input w-full px-2.5 py-1.5 text-xs font-bold">
                    </div>
                    <div>
                      <label class="block text-xs font-bold text-muted mb-1">${isEn ? 'Unit (e.g. $, min)' : '单位（如 $、分钟）'}</label>
                      <input type="text" maxlength="8" data-slot-cunit="${idx}" value="${slot.customUnit || ''}" placeholder="$ / min / 次" class="theme-input w-full px-2.5 py-1.5 text-xs font-bold">
                    </div>
                  </div>
                  <div data-slot-cicon-drawer="${idx}" class="oura-collapse">
                    <div class="oura-collapse-inner">
                      <div class="grid grid-cols-8 gap-1.5 p-2 rounded-xl surface-alt border border-[var(--border)]">
                        ${['⭐','🎁','🎮','🧱','🚲','🎨','📚','🍦','🍕','🎬','🎟️','🏆','💎','💵','⏰','🏖️'].map(em => `<button type="button" data-pick-cicon="${idx}" data-emoji="${em}" class="h-8 rounded-lg hover:bg-[var(--surface)] text-base flex items-center justify-center transition-transform active:scale-90">${em}</button>`).join('')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}

        <div class="flex flex-wrap items-center gap-2 pt-1">
          <button type="button" id="save-advanced-assets-btn" class="btn-3d btn-blue px-4 py-2.5 text-xs font-bold">💾 ${isEn ? 'Save & Sync to Firebase' : '保存进阶设置并同步到 Firebase'}</button>
          <button type="button" id="reset-advanced-assets-btn" class="btn-3d btn-white px-3.5 py-2.5 text-xs font-bold">${isEn ? '↺ Reset Defaults' : '↺ 恢复默认'}</button>
        </div>
      </div>
    `;

    rootList.insertBefore(details, rootList.firstChild);
  }

  /* ===== 4. Dynamic Kid HUD Equivalent Value + Bilingual Ledger Polish ===== */
  function syncHudEquivalentValue() {
    const equivEl = document.getElementById('hud-equiv');
    if (!equivEl) return;
    const lang = activeLang();
    const pts = Number(state.profile.currentPoints) || 0;
    const assets = getEnabledAssets();
    const parts = assets.map(a => `${a.icon} ${formatAssetValue(a, pts / a.coinsPerUnit, lang)} ${assetName(a, lang)}`);
    equivEl.textContent = lang === 'en' ? `≈ ${parts.join('  or  ')}` : `约值 ${parts.join(' 或 ')}`;
  }

  function localizeV40Ledger() {
    const container = document.getElementById('view-container');
    if (!container) return;
    const lang = activeLang();
    container.querySelectorAll('p, div, span').forEach(el => {
      if (el.children.length > 0) return;
      const txt = el.textContent;
      if (!txt || txt.length > 140) return;
      if (lang === 'en') {
        if (txt === '家长端直接兑换') el.textContent = 'Redeemed directly by parent';
        else if (/^(.+?)\s*已兑换[：:]\s*(.+)$/.test(txt)) {
          el.textContent = txt.replace(/^(.+?)\s*已兑换[：:]\s*(.+)$/, '$1 Redeemed: $2');
        }
      } else {
        if (txt === 'Redeemed directly by parent') el.textContent = '家长端直接兑换';
        else if (/^(.+?)\s*Redeemed[：:]\s*(.+)$/i.test(txt)) {
          el.textContent = txt.replace(/^(.+?)\s*Redeemed[：:]\s*(.+)$/i, '$1 已兑换：$2');
        }
      }
    });
  }

  if (typeof window.renderShell === 'function' && !window.__CAASI_SHELL_V40_WRAPPED__) {
    window.__CAASI_SHELL_V40_WRAPPED__ = true;
    const prevRenderShell = window.renderShell;
    window.renderShell = function (...args) {
      ensureRedeemAssets();
      const res = prevRenderShell.apply(this, args);
      try {
        syncHudEquivalentValue();
        injectAdvancedSettingsPanel();
        localizeV40Ledger();
      } catch (e) {}
      return res;
    };
  }

  /* ===== 5. Delegated Event Listeners ===== */
  const QUICK_TAP_COOLDOWN_MS = 300;
  const lastQuickTapByAsset = Object.create(null);
  document.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-slot-preset]');
    if (sel) {
      const idx = sel.getAttribute('data-slot-preset');
      const val = sel.value;
      const box = document.querySelector(`[data-slot-custom-box="${idx}"]`);
      if (box) box.classList.toggle('is-open', val === 'custom');
      const rateInp = document.querySelector(`[data-slot-rate="${idx}"]`);
      if (rateInp && ASSET_PRESETS[val]) {
        rateInp.value = ASSET_PRESETS[val].defaultRate;
      }
    }
  });

  document.addEventListener('click', (e) => {
    const ciconBtn = e.target.closest('[data-slot-cicon-btn]');
    if (ciconBtn) {
      const idx = ciconBtn.getAttribute('data-slot-cicon-btn');
      const drw = document.querySelector(`[data-slot-cicon-drawer="${idx}"]`);
      if (drw) drw.classList.toggle('is-open');
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      return;
    }
    const pickCicon = e.target.closest('[data-pick-cicon]');
    if (pickCicon) {
      const idx = pickCicon.getAttribute('data-pick-cicon');
      const em = pickCicon.getAttribute('data-emoji') || '⭐';
      const inp = document.querySelector(`[data-slot-cicon="${idx}"]`);
      const btn = document.querySelector(`[data-slot-cicon-btn="${idx}"]`);
      const drw = document.querySelector(`[data-slot-cicon-drawer="${idx}"]`);
      if (inp) inp.value = em;
      if (btn) btn.textContent = em;
      if (drw) drw.classList.remove('is-open');
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      return;
    }
    const qBtn = e.target.closest('[data-parent-quick-redeem]');
    if (qBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (qBtn.disabled) return;
      const aid = qBtn.getAttribute('data-parent-quick-redeem');
      const now = Date.now();
      const lastAt = lastQuickTapByAsset[aid] || 0;
      if (now - lastAt < QUICK_TAP_COOLDOWN_MS) return;
      const addQty = Number(qBtn.getAttribute('data-redeem-qty'));
      if (!Number.isFinite(addQty) || addQty <= 0) return;
      lastQuickTapByAsset[aid] = now;
      const inp = document.querySelector(`[data-custom-redeem-input="${aid}"]`);
      if (inp) {
        const cur = Number(inp.value);
        const base = Number.isFinite(cur) && cur > 0 ? cur : 0;
        const next = Math.round((base + addQty) * 1000) / 1000;
        inp.value = String(next);
      }
      document.querySelectorAll(`[data-parent-quick-redeem="${aid}"]`).forEach(b => b.classList.remove('is-selected'));
      qBtn.classList.add('is-selected');
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      return;
    }

    const cBtn = e.target.closest('[data-parent-custom-redeem]');
    if (cBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    if (e.target.closest('#goto-advanced-rates-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.__CAASI_OPEN_ADVANCED_ONCE__ = true;
      state.parentTab = 'settings';
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      window.renderShell();
      return;
    }

    if (e.target.closest('#save-advanced-assets-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const slots = ensureRedeemAssets();
      const updated = slots.map((slot, idx) => {
        const enabled = Boolean(document.querySelector(`[data-slot-enabled="${idx}"]`)?.checked);
        const preset = document.querySelector(`[data-slot-preset="${idx}"]`)?.value || slot.preset;
        const rate = Math.max(1, Number(document.querySelector(`[data-slot-rate="${idx}"]`)?.value) || slot.coinsPerUnit || 100);
        const customIcon = (document.querySelector(`[data-slot-cicon="${idx}"]`)?.value || '⭐').trim();
        const customNameZh = (document.querySelector(`[data-slot-czh="${idx}"]`)?.value || '').trim();
        const customNameEn = (document.querySelector(`[data-slot-cen="${idx}"]`)?.value || '').trim();
        const customUnit = (document.querySelector(`[data-slot-cunit="${idx}"]`)?.value || '').trim();
        const customPrefix = customUnit === '$' || customUnit === '¥' || customUnit === '€';
        return { id: slot.id, enabled, preset, coinsPerUnit: rate, customIcon, customNameZh, customNameEn, customUnit, customPrefix };
      });
      if (!updated.some(x => x.enabled)) updated[0].enabled = true;
      state.redeemAssets = updated;
      state.profile.redeemAssets = updated;
      saveState(true, false, 'config');
      if (typeof AudioEngine !== 'undefined') AudioEngine.submit();
      showToast(activeLang() === 'en' ? 'Exchange rates & assets saved to Firebase!' : '汇率与资产配置已保存并同步到 Firebase', 'gold');
      window.__CAASI_OPEN_ADVANCED_ONCE__ = true;
      window.renderShell();
      return;
    }

    if (e.target.closest('#reset-advanced-assets-btn')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      state.redeemAssets = getDefaultAssets();
      state.profile.redeemAssets = state.redeemAssets;
      saveState(true, false, 'config');
      if (typeof AudioEngine !== 'undefined') AudioEngine.tap();
      showToast(activeLang() === 'en' ? 'Reset to default assets & rates' : '已恢复默认汇率与资产设置', 'info');
      window.__CAASI_OPEN_ADVANCED_ONCE__ = true;
      window.renderShell();
      return;
    }
  }, true);


  /* ===== 6. Long-Press (1s) Confirmation for Parent Direct Redeem ===== */
  const HOLD_DURATION_MS = 1000;
  let activeHold = null;

  function cancelActiveHold(showHint = false) {
    if (!activeHold) return;
    const { btn, fill, timer, startAt } = activeHold;
    clearTimeout(timer);
    const elapsed = Date.now() - startAt;
    activeHold = null;
    if (btn) btn.classList.remove('is-holding');
    if (fill) {
      fill.style.transition = 'transform 180ms ease-out';
      fill.style.transform = 'scaleX(0)';
    }
    if (showHint && elapsed >= 40 && elapsed < HOLD_DURATION_MS - 30) {
      const lang = activeLang();
      showToast(lang === 'en' ? 'Hold for 1 second to confirm' : '请长按 1 秒描满后兑换', 'info');
    }
  }

  document.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-custom-redeem-input]');
    if (!inp) return;
    const aid = inp.getAttribute('data-custom-redeem-input');
    const val = String(inp.value || '').trim();
    document.querySelectorAll(`[data-parent-quick-redeem="${aid}"]`).forEach(b => {
      b.classList.toggle('is-selected', val !== '' && Number(b.getAttribute('data-redeem-qty')) === Number(val));
    });
  }, true);

  document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('[data-parent-custom-redeem]')) {
      e.preventDefault();
    }
  }, true);

  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('[data-parent-custom-redeem]');
    if (!btn || btn.disabled) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const aid = btn.getAttribute('data-parent-custom-redeem');
    const inp = document.querySelector(`[data-custom-redeem-input="${aid}"]`);
    const qty = Number(inp ? inp.value : 0);
    const asset = getResolvedAssets().find(a => a.id === aid);
    const lang = activeLang();

    if (!asset || !Number.isFinite(qty) || qty <= 0) {
      e.preventDefault();
      if (typeof AudioEngine !== 'undefined') AudioEngine.error();
      showToast(lang === 'en' ? 'Select a preset or enter a valid amount' : '请先选择预设或输入有效的兑换数量', 'warn');
      return;
    }
    const cost = Math.round(qty * asset.coinsPerUnit);
    const pts = Number(state.profile.currentPoints) || 0;
    if (cost <= 0 || pts < cost) {
      e.preventDefault();
      if (typeof AudioEngine !== 'undefined') AudioEngine.error();
      showToast(
        lang === 'en'
          ? `Not enough C Coins (need ${cost.toLocaleString()}, have ${pts.toLocaleString()})`
          : `C Coin 不足（需要 ${cost.toLocaleString()}，当前仅有 ${pts.toLocaleString()}）`,
        'warn'
      );
      return;
    }

    cancelActiveHold(false);
    const fill = btn.querySelector('.hold-fill');
    btn.classList.add('is-holding');
    if (fill) {
      fill.style.transition = 'none';
      fill.style.transform = 'scaleX(0)';
      void fill.offsetWidth;
      fill.style.transition = `transform ${HOLD_DURATION_MS}ms linear`;
      fill.style.transform = 'scaleX(1)';
    }
    if (navigator.vibrate) {
      try { navigator.vibrate(12); } catch (err) {}
    }

    const startAt = Date.now();
    const timer = setTimeout(() => {
      activeHold = null;
      btn.classList.remove('is-holding');
      if (navigator.vibrate) {
        try { navigator.vibrate([25, 35, 25]); } catch (err) {}
      }
      performParentDirectRedeem(aid, qty);
    }, HOLD_DURATION_MS);

    activeHold = { btn, fill, timer, startAt, pointerId: e.pointerId };
  }, true);

  ['pointerup', 'pointercancel', 'pointerleave'].forEach(evtName => {
    document.addEventListener(evtName, (e) => {
      if (!activeHold) return;
      if (evtName === 'pointerleave' && e.target !== activeHold.btn) return;
      cancelActiveHold(evtName === 'pointerup');
    }, true);
  });

  // Initial sync on boot
  ensureRedeemAssets();
  if (typeof window.renderShell === 'function') {
    window.renderShell();
  }
})();
