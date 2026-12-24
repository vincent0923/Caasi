'use strict';

function renderParentApprovals(container) {
  const t = T(), lang = activeLang();
  const me = state.activeParent || 'dad';
  const other = me === 'dad' ? 'mum' : 'dad';
  const meLabel = me === 'dad' ? (lang === 'en' ? '👨 Dad' : '👨 爸爸') : (lang === 'en' ? '👩 Mum' : '👩 妈妈');
  const otherLabel = other === 'dad' ? (lang === 'en' ? '👨 Dad' : '👨 爸爸') : (lang === 'en' ? '👩 Mum' : '👩 妈妈');

  // Sort: items diverted specifically to ME float to the top!
  const pending = state.submissions
    .filter(s => s.status === 'pending')
    .sort((a, b) => ((b.assignedParent === me ? 1 : 0) - (a.assignedParent === me ? 1 : 0)));

  const myHighlightedCount = pending.filter(s => s.assignedParent === me).length;

  container.innerHTML = `
    <!-- Dad / Mum Identity Bar -->
    <div class="pop-card p-3.5 mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
      <div class="flex items-center gap-2">
        <span class="text-xs font-bold text-muted">${lang === 'en' ? 'Acting as:' : '谁在掌印：'}</span>
        <div class="flex gap-1.5">
          <button type="button" data-set-parent="dad" class="btn-3d px-3.5 py-1.5 text-xs font-bold ${me === 'dad' ? 'btn-blue' : 'btn-white'}">👨 ${lang === 'en' ? 'Dad' : '爸爸'}</button>
          <button type="button" data-set-parent="mum" class="btn-3d px-3.5 py-1.5 text-xs font-bold ${me === 'mum' ? 'btn-red' : 'btn-white'}">👩 ${lang === 'en' ? 'Mum' : '妈妈'}</button>
        </div>
      </div>
      ${myHighlightedCount > 0 ? `<span class="px-3 py-1 rounded-full bg-[#FF4B4B] text-white text-xs font-bold">${myHighlightedCount} ${lang === 'en' ? 'Ball Passed to You!' : '颗皮球踢给你啦'}</span>` : ''}
    </div>

    <div class="pop-card p-4 sm:p-5">
      <div class="flex items-center justify-between mb-4">
        <div><h2 class="text-xl font-bold">${t.tabsParent.approvals}</h2><p class="text-xs font-bold text-muted">${lang === 'en' ? 'Out of town or busy? Kick the ball to the other parent!' : '出差看不到证据？一键「踢皮球」给另一半接招'}</p></div>
        <span class="px-3 py-1 rounded-full bg-[#FF4B4B] text-white font-bold text-xs">${pending.length}</span>
      </div>
      ${pending.length === 0 ? `<div class="text-center py-10 surface-alt rounded-2xl border-2 border-dashed"><div class="text-4xl mb-2">✅</div><p class="font-bold text-base">${t.noPendingTitle}</p><p class="text-xs font-bold text-muted mt-1">${t.noPendingSub}</p></div>` : `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${pending.map(sub => {
            const meta = getRarityMeta(sub.rarity || 'rare');
            const isMine = sub.assignedParent === me;
            const isDivertedToOther = sub.assignedParent === other;
            return `
              <div class="p-4 rounded-2xl border-2 flex flex-col justify-between gap-3 ${isMine ? 'pop-card-gold ring-2 ring-[#FF4B4B]' : 'surface-alt'}">
                <div>
                  ${isMine ? `<div class="mb-2 px-2.5 py-1 rounded-xl bg-[#FF4B4B] text-white text-xs font-bold flex items-center gap-1.5">${lang === 'en' ? `${other === 'dad' ? 'Dad' : 'Mum'} kicked the ball to you — Your catch!` : `${other === 'dad' ? '爸爸' : '妈妈'}把皮球踢给你啦快接招审批`}</div>` : ''}
                  ${isDivertedToOther ? `<div class="mb-2 px-2.5 py-1 rounded-xl surface-alt border text-xs font-bold text-muted">⚽ ${lang === 'en' ? `Kicked to ${otherLabel}` : `已把皮球踢给 ${otherLabel}`}</div>` : ''}
                  <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border" style="color:${meta.color};">${meta.label}</span>
                    <span class="text-xs font-bold text-muted">${formatTime(sub.createdAt)}</span>
                  </div>
                  <h3 class="font-bold text-base">${sub.taskTitle}</h3>
                  ${(sub.checkedSubItems && sub.checkedSubItems.length) ? `<div class="flex flex-wrap gap-1 mt-1.5">${sub.checkedSubItems.map(z => `<span class="px-2 py-0.5 rounded-full surface-alt border text-xs font-bold">${z}</span>`).join('')}</div>` : ''}
                  ${sub.childNote ? `<p class="text-xs font-bold text-muted mt-1">“${sub.childNote}”</p>` : ''}
                  ${(sub.beforePhoto || sub.afterPhoto) ? `<p class="text-xs font-bold mt-1" style="color:var(--accent-2);">Photo attached</p>` : ''}
                </div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border)]">
                  <span class="font-bold text-sm" style="color:var(--accent-gold-dark);">${sub.basePoints} ${t.ptsUnit}</span>
                  <div class="flex items-center gap-1.5">
                    ${!isDivertedToOther ? `<button type="button" data-divert-sub="${sub.id}" data-divert-to="${other}" class="btn-3d btn-white px-2.5 py-2 font-bold text-xs">⚽ ${lang === 'en' ? `Pass to ${other === 'dad' ? 'Dad' : 'Mum'}!` : `踢皮球给${other === 'dad' ? '爸爸' : '妈妈'}`}</button>` : ''}
                    <button type="button" data-open-approve="${sub.id}" class="btn-3d ${isMine ? 'btn-red' : 'btn-purple'} px-3.5 py-2 font-bold text-xs">${t.reviewBtn}</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

function renderParentAdhocAndAward(container) {
  const t = T(), lang = activeLang();
  const upkeepTasks = state.tasks.filter(x => x.enabled && (x.rarity === 'legendary' || x.id.startsWith('UPK-')));
  const quickChips = lang === 'en'
    ? ['Swept the garden for Mum', 'Brought in parcels', 'Cleared & wiped dinner table', 'Helped organize garage']
    : ['帮妈妈打扫花园', '帮忙搬快递与收包裹', '帮忙洗碗与擦餐桌', '帮忙整理车库'];

  container.innerHTML = `
    <div class="space-y-4">
      <div class="pop-card-gold p-5">
        <h2 class="text-xl font-bold mb-1">${t.adhocCardTitle}</h2>
        <p class="text-xs font-bold text-muted mb-3">${t.adhocCardSub}</p>
        <form id="parent-adhoc-form" class="space-y-3">
          <div>
            <label for="adhoc-title-input" class="block text-xs font-bold text-muted mb-1">${t.adhocInputLabel}</label>
            <input id="adhoc-title-input" type="text" required placeholder="${t.adhocInputPh}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
            <div class="flex flex-wrap gap-1.5 mt-2">
              ${quickChips.map(c => `<button type="button" data-padhoc-fill="${c}" class="text-xs font-bold px-2.5 py-1 rounded-full surface-alt border">${c}</button>`).join('')}
            </div>
          </div>
          <div class="p-3.5 rounded-2xl surface-alt border flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="text-xs font-bold text-muted block">${lang === 'en' ? 'Reward Points (Step: 100)' : '奖励积分（100 分步长）'}</span>
              <span id="padhoc-equiv" class="text-xs font-semibold" style="color:var(--accent-3);">= $${parentAdhocPoints / 100} AUD</span>
            </div>
            <div class="flex items-center gap-2">
              <button id="padhoc-minus" type="button" class="btn-3d btn-red px-3 py-2 font-bold text-xs">-100</button>
              <span id="padhoc-pts-display" class="text-2xl font-bold min-w-[72px] text-center tabular-nums" style="color:var(--accent-gold-dark);">${parentAdhocPoints}</span>
              <button id="padhoc-plus" type="button" class="btn-3d btn-green px-3 py-2 font-bold text-xs">+100</button>
            </div>
          </div>
          <input id="adhoc-note-input" type="text" placeholder="${t.adhocNotePh}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <button type="submit" class="btn-3d btn-green w-full py-3 font-bold text-sm flex items-center justify-center gap-1.5"><i data-lucide="zap" class="w-4 h-4"></i> ${t.adhocSubmitBtn}</button>
        </form>
      </div>

      <div class="pop-card p-5">
        <h3 class="text-lg font-bold mb-1">${t.upkeepAwardTitle}</h3>
        <p class="text-xs font-bold text-muted mb-3">${t.upkeepAwardSub}</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${upkeepTasks.map(q => `
            <div class="p-3.5 rounded-2xl surface-alt border-2 flex items-center justify-between gap-3" style="border-color:var(--gold-border);">
              <div>
                <h4 class="font-bold text-sm">${taskTitle(q)}</h4>
                <p class="text-xs font-semibold" style="color:var(--accent-gold-dark);">+${q.basePoints} ${t.ptsUnit}</p>
              </div>
              <button type="button" data-quick-award="${q.id}" class="btn-3d btn-gold shrink-0 px-3.5 py-2 font-bold text-xs">${t.quickAwardBtn}</button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderParentTasks(container) {
  const t = T();
  container.innerHTML = `
    <div class="pop-card p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div><h2 class="text-xl font-bold">${t.taskMgrTitle}</h2><p class="text-xs font-bold text-muted">${t.taskMgrSub}</p></div>
        <button id="add-new-task-btn" type="button" class="btn-3d btn-blue px-4 py-2.5 font-bold text-xs flex items-center gap-1.5"><i data-lucide="plus" class="w-4 h-4"></i> ${t.addQuestBtn}</button>
      </div>
      <div class="space-y-2.5">
        ${state.tasks.map(q => {
          const rMeta = getRarityMeta(q.rarity), dMeta = getDomainMeta(q.domain);
          const photoText = q.photoPolicy === 'required' ? t.photoReq : (q.photoPolicy === 'optional' ? t.photoOpt : t.photoNone);
          return `
            <div class="p-3.5 rounded-2xl border-2 surface-alt ${q.enabled ? '' : 'opacity-55'} flex flex-wrap items-center justify-between gap-3">
              <div class="min-w-0 flex-1">
                <div class="flex flex-wrap items-center gap-1.5 mb-1">
                  <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border" style="color:${rMeta.color};">${rMeta.label}</span>
                  <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border" style="color:${dMeta.color};">${dMeta.label}</span>
                  <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border">${getZoneMeta(q.zone).label}</span>
                  <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border">${photoText}</span>
                  <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border">${q.basePoints} ${t.ptsUnit}</span>
                </div>
                <h4 class="font-bold text-sm">${taskTitle(q)}</h4>
              </div>
              <div class="flex items-center gap-2">
                <button type="button" data-edit-task="${q.id}" class="btn-3d btn-white px-3 py-1.5 text-xs font-bold">${t.editBtn}</button>
                <button type="button" data-toggle-task="${q.id}" class="btn-3d ${q.enabled ? 'btn-green' : 'btn-white'} px-3 py-1.5 text-xs font-bold">${q.enabled ? t.enabledBtn : t.disabledBtn}</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderParentRedemptions(container) {
  const t = T(), lang = activeLang();
  container.innerHTML = `
    <div class="pop-card p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h2 class="text-xl font-bold mb-1">${t.redeemMgrTitle}</h2>
          <p class="text-xs font-bold text-muted">${lang === 'en' ? 'C Coins are deducted on request. Approve to fulfill, or Reject to refund C Coins!' : '小孩申请时已预扣积分；点「同意」即核销兑现，点「不同意」自动全额退还积分'}</p>
        </div>
        <div class="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl surface-alt border">
          ${cCoinImg('w-4 h-4')} ${state.profile.currentPoints.toLocaleString()}
        </div>
      </div>
      ${state.redemptions.length === 0 ? `<div class="text-center py-10 surface-alt rounded-2xl border-2 border-dashed text-sm font-bold text-muted">${t.noRedeem}</div>` : `
        <div class="space-y-2.5">
          ${state.redemptions.map(r => `
            <div class="p-3.5 rounded-2xl surface-alt border-2 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span class="text-xs font-bold px-2 py-0.5 rounded-full surface-alt border">${r.type === 'ST' ? (lang === 'en' ? '🎮 Screen Time' : '🎮 屏幕时间') : (lang === 'en' ? '💵 Pocket Money' : '💵 零花钱')}</span>
                <h4 class="font-bold text-base mt-1">${r.rewardAmount} ${r.pointsSpent ? `<span class="text-xs font-bold ml-1 inline-flex items-center gap-0.5" style="color:var(--accent-gold-dark);">(-${cCoinImg('w-3.5 h-3.5')} ${r.pointsSpent.toLocaleString()})</span>` : ''}</h4>
                ${r.note ? `<p class="text-xs font-bold text-muted mt-0.5">“${r.note}”</p>` : ''}
                <p class="text-xs font-bold text-muted mt-0.5">${formatTime(r.createdAt)}</p>
              </div>
              ${r.status === 'fulfilled'
                ? `<span class="px-3 py-1.5 rounded-xl surface-alt border text-xs font-bold" style="color:var(--accent-3);">${t.fulfilledTag}</span>`
                : (r.status === 'rejected'
                  ? `<span class="px-3 py-1.5 rounded-xl surface-alt border text-xs font-bold text-muted">${lang === 'en' ? 'Rejected (Refunded)' : '不同意（已退分）'}</span>`
                  : (r.status === 'cancelled'
                    ? `<span class="px-3 py-1.5 rounded-xl surface-alt border text-xs font-bold text-muted">${lang === 'en' ? 'Cancelled by Kid' : '小孩已收回'}</span>`
                    : `<div class="flex items-center gap-1.5">
                        <button type="button" data-reject-spend="${r.id}" class="btn-3d btn-white px-3 py-2 text-xs font-bold text-[#FF4B4B]">${lang === 'en' ? '✕ Reject & Refund' : '✕ 不同意并退分'}</button>
                        <button type="button" data-approve-spend="${r.id}" class="btn-3d btn-green px-3.5 py-2 text-xs font-bold">${lang === 'en' ? 'Approve' : '同意兑现'}</button>
                      </div>`))
              }
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;
}

function renderParentSettings(container) {
  const isEn = activeLang() === 'en';
  const lv = getLevelInfo();
  container.innerHTML = `
    <div class="space-y-4">
      <!-- Parent Hero Calibration Panel (Level 0-99, Points Balance, Completed Quests) -->
      <div class="pop-card-gold p-5">
        <div class="flex items-center justify-between gap-2 mb-1">
          <h3 class="text-lg font-bold">🎮 ${isEn ? 'Hero Calibration (Starting Level, Points & Quests)' : '英雄档案校准（起始等级 / 积分 / 已完成任务）'}</h3>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FFC800] text-[#3B2000]">LV.${lv.level}</span>
        </div>
        <p class="text-xs font-bold text-muted mb-3">${isEn ? 'Level (0–99) is decoupled from Star Points — it grows only by completed quests & habit quality (Common +10, Rare +25, Epic +60, Legendary +100 XP; 100 XP/level). Evo II at LV.5, Evo III at LV.15.' : '等级（0–99级）与积分完全独立，仅随完成任务数量和品质提升（补救 +10 / 日常 +25 / 史诗 +60 / 传说 +100，满 100 升 1 级；5 级二阶进化，15 级终极形态）。'}</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
          <div class="surface-alt rounded-2xl p-3 border">
            <label class="block text-xs font-bold mb-1.5">${isEn ? 'Hero Level (0–99)' : '当前/起始等级 (0–99)'}</label>
            <input id="cal-level-input" type="number" min="0" max="99" value="${lv.level}" class="theme-input w-full px-3 py-2 text-base font-bold tabular-nums mb-2">
            <div class="grid grid-cols-4 gap-1">
              <button type="button" data-cal-step="level" data-delta="-5" class="btn-3d btn-white py-1 text-xs font-bold">-5</button>
              <button type="button" data-cal-step="level" data-delta="-1" class="btn-3d btn-white py-1 text-xs font-bold">-1</button>
              <button type="button" data-cal-step="level" data-delta="1" class="btn-3d btn-white py-1 text-xs font-bold">+1</button>
              <button type="button" data-cal-step="level" data-delta="5" class="btn-3d btn-white py-1 text-xs font-bold">+5</button>
            </div>
          </div>
          <div class="surface-alt rounded-2xl p-3 border">
            <label class="block text-xs font-bold mb-1.5">${isEn ? 'C Coin Points' : '当前积分余额'}</label>
            <input id="cal-points-input" type="number" min="0" step="100" value="${state.profile.currentPoints}" class="theme-input w-full px-3 py-2 text-base font-bold tabular-nums mb-2">
            <div class="grid grid-cols-4 gap-1">
              <button type="button" data-cal-step="points" data-delta="-100" class="btn-3d btn-white py-1 text-xs font-bold">-100</button>
              <button type="button" data-cal-step="points" data-delta="100" class="btn-3d btn-white py-1 text-xs font-bold">+100</button>
              <button type="button" data-cal-step="points" data-delta="500" class="btn-3d btn-white py-1 text-xs font-bold">+500</button>
              <button type="button" data-cal-set-zero="points" class="btn-3d btn-white py-1 text-xs font-bold">0</button>
            </div>
          </div>
          <div class="surface-alt rounded-2xl p-3 border">
            <label class="block text-xs font-bold mb-1.5">${isEn ? 'Completed Quests' : '已完成任务数量'}</label>
            <input id="cal-quests-input" type="number" min="0" value="${lv.completedQuests}" class="theme-input w-full px-3 py-2 text-base font-bold tabular-nums mb-2">
            <div class="grid grid-cols-4 gap-1">
              <button type="button" data-cal-step="quests" data-delta="-1" class="btn-3d btn-white py-1 text-xs font-bold">-1</button>
              <button type="button" data-cal-step="quests" data-delta="1" class="btn-3d btn-white py-1 text-xs font-bold">+1</button>
              <button type="button" data-cal-step="quests" data-delta="5" class="btn-3d btn-white py-1 text-xs font-bold">+5</button>
              <button type="button" data-cal-set-zero="quests" class="btn-3d btn-white py-1 text-xs font-bold">0</button>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 mb-3">
          <span class="text-xs font-bold text-muted">${isEn ? 'Quick Level:' : '快捷等级：'}</span>
          <button type="button" data-cal-preset-lv="0" class="btn-3d btn-white px-2.5 py-1 text-xs font-bold">LV.0 ${isEn ? 'Starter' : '新手村'}</button>
          <button type="button" data-cal-preset-lv="5" class="btn-3d btn-white px-2.5 py-1 text-xs font-bold">LV.5 ⚡II</button>
          <button type="button" data-cal-preset-lv="15" class="btn-3d btn-white px-2.5 py-1 text-xs font-bold">LV.15 👑III</button>
          <button type="button" data-cal-preset-lv="99" class="btn-3d btn-white px-2.5 py-1 text-xs font-bold">LV.99 MAX</button>
        </div>
        <div class="flex flex-wrap gap-2">
          <button id="save-calibration-btn" type="button" class="btn-3d btn-green px-5 py-2.5 font-bold text-xs">${isEn ? 'Save Calibration' : '保存英雄校准'}</button>
          <button id="reset-starter-village-btn" type="button" class="btn-3d btn-white px-4 py-2.5 font-bold text-xs text-[#FF4B4B]">🌱 ${isEn ? 'Reset to LV.0 Starter Village' : '一键归零回新手村 (LV.0)'}</button>
        </div>
      </div>

      <!-- Cloud Sync (Firebase Realtime Database) -->
      <div class="pop-card-gold p-5">
        <div class="flex items-center justify-between gap-2 mb-1">
          <h3 class="text-lg font-bold">${isEn ? 'Cross-Device Cloud Sync (Firebase)' : '联机存档（全家手机 & iPad 实时同步）'}</h3>
          <span class="text-xs font-bold px-2.5 py-0.5 rounded-full surface-alt border">${getCloudEndpoint() ? (isEn ? 'Connected' : '已连接云端') : (isEn ? 'Local Only' : '目前仅本机存储')}</span>
        </div>
        <p class="text-xs font-bold text-muted mb-3">${isEn ? 'Leave blank for single-device localStorage. Paste your free Firebase Realtime Database URL + a Family Code on both Parent & Kid devices to sync tasks, photos, and points live!' : '单台设备共用可留空（存于 localStorage）。若家长手机与小孩 iPad 分开用，两端填入同一个免费 Firebase Realtime Database 网址与家庭代码，即可每秒即时同步'}</p>
        <div class="space-y-2.5 max-w-lg">
          <input id="cloud-db-url" type="url" value="${state.cloudSync.dbUrl || 'https://caasi-7fca7-default-rtdb.asia-southeast1.firebasedatabase.app'}" placeholder="https://your-project-default-rtdb.firebaseio.com" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <input id="cloud-family-code" type="text" value="${state.cloudSync.familyCode}" placeholder="${isEn ? 'Family Sync Code (e.g. family-melbourne-88)' : '家庭专属代码（例如：family-melbourne-88）'}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <div class="flex flex-wrap gap-2">
            <button id="save-cloud-btn" type="button" class="btn-3d btn-blue px-4 py-2.5 font-bold text-xs">${isEn ? 'Save & Sync Now' : '保存并连接'}</button>
            <button id="pull-cloud-btn" type="button" class="btn-3d btn-white px-4 py-2.5 font-bold text-xs">${isEn ? 'Pull Latest' : '立刻同步存档'}</button>
          </div>
          <div class="pt-2 border-t border-[var(--border)] space-y-2">
            <p class="text-xs font-semibold text-muted">${isEn ? 'One-Tap Family Pairing Link (open on another phone or iPad to auto-sync):' : '一键家庭配对链接（发到另一台手机或 iPad，点开自动配好云端同步）：'}</p>
            <button id="copy-pair-link-btn" type="button" class="btn-3d btn-green px-4 py-2 font-bold text-xs">${isEn ? '🔗 Copy Family Pairing Link' : '🔗 复制家庭配对链接'}</button>
            <input id="pair-link-preview" type="text" readonly value="" placeholder="${isEn ? 'Tap above to generate & copy pairing link' : '点击上方按钮生成并复制配对链接'}" class="hidden theme-input w-full px-3 py-2 text-xs font-mono select-all">
          </div>
        </div>
      </div>

      <!-- 6-Digit PIN -->
      <div class="pop-card p-5">
        <h3 class="text-lg font-bold mb-3">${isEn ? 'Change 6-Digit Parent PIN' : '修改 6 位数家长密码'}</h3>
        <form id="change-pin-form" class="space-y-3 max-w-md">
          <input id="new-pin-input" type="password" inputmode="numeric" maxlength="6" pattern="\\d{6}" placeholder="${isEn ? 'New 6-digit PIN' : '输入新的 6 位数字密码'}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold tracking-widest">
          <input id="recovery-q-input" type="text" value="${state.security.recoveryQuestion}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <input id="recovery-a-input" type="text" value="${state.security.recoveryAnswer}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <button type="submit" class="btn-3d btn-purple px-5 py-2.5 font-bold text-sm">${isEn ? 'Update PIN & Recovery' : '保存新暗号'}</button>
        </form>
      </div>

      <!-- Instant Push Notification -->
      <div class="pop-card p-5">
        <h3 class="text-lg font-bold mb-1">${isEn ? 'Instant Push Notifications (ntfy.sh / Webhook)' : '营地飞鸽传书（秒收提醒）'}</h3>
        <p class="text-xs font-bold text-muted mb-3">${isEn ? 'Install free ntfy app on parent phone & subscribe to your private topic — receive push alerts within 1 second whenever kid submits a quest!' : '家长手机安装免费 ntfy App 订阅专属主题，小孩在任何设备一按提交，你 1 秒内收到锁屏推送'}</p>
        <div class="space-y-3 max-w-md">
          <div class="flex items-center justify-between p-3 rounded-xl surface-alt border">
            <span class="text-xs font-bold">${isEn ? 'Browser / PWA Notifications' : '本机浏览器 / PWA 系统通知'}</span>
            <button id="enable-browser-notif-btn" type="button" class="btn-3d ${state.notifications.browserEnabled ? 'btn-green' : 'btn-blue'} px-3.5 py-1.5 text-xs font-bold">${state.notifications.browserEnabled ? 'ON ✓' : 'Enable'}</button>
          </div>
          <input id="ntfy-topic-input" type="text" value="${state.notifications.ntfyTopic}" placeholder="${isEn ? 'Shared Family ntfy topic (both get alerts)' : '家庭共用 ntfy 主题（爸妈同时收到）'}" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <div class="grid grid-cols-2 gap-2">
            <input id="ntfy-dad-input" type="text" value="${state.notifications.dadTopic || ''}" placeholder="${isEn ? '👨 Dad private topic (optional)' : '👨 爸爸专属主题（转交高亮用）'}" class="theme-input w-full px-3 py-2 text-xs font-bold">
            <input id="ntfy-mum-input" type="text" value="${state.notifications.mumTopic || ''}" placeholder="${isEn ? '👩 Mum private topic (optional)' : '👩 妈妈专属主题（转交高亮用）'}" class="theme-input w-full px-3 py-2 text-xs font-bold">
          </div>
          <input id="webhook-url-input" type="url" value="${state.notifications.webhookUrl}" placeholder="Optional HTTPS Webhook URL" class="theme-input w-full px-3.5 py-2.5 text-sm font-bold">
          <div class="flex gap-2">
            <button id="save-notif-btn" type="button" class="btn-3d btn-blue px-4 py-2.5 font-bold text-xs">${isEn ? 'Save Push Config' : '保存飞鸽频道'}</button>
            <button id="test-notif-btn" type="button" class="btn-3d btn-white px-4 py-2.5 font-bold text-xs">${isEn ? 'Send Test Push' : '放一只测试信鸽'}</button>
          </div>
        </div>
      </div>

      <div class="pop-card p-5">
        <h3 class="text-base font-bold mb-2">${isEn ? 'Weekly Reset & Data' : '新赛季 & 存档管理'}</h3>
        <div class="flex flex-wrap gap-2">
          <button id="reset-week-btn" type="button" class="btn-3d btn-gold px-4 py-2.5 font-bold text-xs">${isEn ? 'Start New Week' : '开启新赛季（重置本周宝箱）'}</button>
          <button id="factory-reset-btn" type="button" class="btn-3d btn-white px-4 py-2.5 font-bold text-xs text-[#FF4B4B]">${isEn ? 'Reset Demo Data' : '删档重来'}</button>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// 6. MODALS & INTERACTIONS
// ==========================================
let activeSubmitTaskId = null, isAdhocSubmit = false, tempBeforePhoto = null, tempAfterPhoto = null, selectedHwDay = 4;

function refuseLateClaim(q) {
  AudioEngine.error();
  showToast(`⏰ ${taskTitle(q)}: ${getCountdownText(q.deadlineType)}`, 'warn');
}
function openSubmitModal(taskId, adhoc = false) {
  const t = T(), lang = activeLang();
  isAdhocSubmit = adhoc; activeSubmitTaskId = taskId; tempBeforePhoto = null; tempAfterPhoto = null;

  document.getElementById('submit-adhoc-wrap').classList.toggle('hidden', !adhoc);
  document.getElementById('submit-adhoc-title').value = '';
  document.getElementById('submit-child-note').value = '';
  document.getElementById('submit-adhoc-label').textContent = lang === 'en' ? 'What extra help did you do?' : '你帮忙做了什么临时任务？';
  document.getElementById('submit-adhoc-title').placeholder = lang === 'en' ? 'e.g. Swept the garden for Mum' : '例如：帮妈妈扫了花园...';
  document.getElementById('submit-subitems-label').textContent = lang === 'en' ? 'Check off what you completed:' : '请勾选已完成的项目：';
  document.getElementById('submit-photos-label').textContent = lang === 'en' ? 'Before / After Photos' : 'Before / After 照片证据';
  document.getElementById('submit-note-label').textContent = lang === 'en' ? 'Note for Mum & Dad (Optional)' : '想对爸爸妈妈说的话（可选）';
  document.getElementById('submit-child-note').placeholder = lang === 'en' ? 'e.g. Everything is super clean!' : '例如：全部扫得干干净净啦';
  document.getElementById('submit-base-label').textContent = lang === 'en' ? 'Reward:' : '预计奖励：';
  document.getElementById('submit-parent-hint').textContent = lang === 'en' ? 'Needs Mum or Dad\'s stamp' : '由爸爸妈妈审核后发奖';
  document.getElementById('confirm-submit-text').textContent = t.sendToParents;

  const chips = lang === 'en' ? ['Swept the garden for Mum', 'Brought in parcels', 'Set the dinner table'] : ['帮妈妈打扫花园', '帮忙拿快递', '帮忙摆碗筷'];
  document.getElementById('submit-adhoc-chips').innerHTML = chips.map(c => `<button type="button" data-adhoc-fill="${c}" class="text-xs font-bold px-2.5 py-1 rounded-full surface-alt border">${c}</button>`).join('');

  if (adhoc) {
    document.getElementById('submit-task-badge').textContent = t.domains.adhoc;
    document.getElementById('submit-dialog-title').textContent = lang === 'en' ? 'Submit Extra Quest' : '申报临时帮忙任务';
    const descElA = document.getElementById('submit-task-desc');
    if (descElA) { descElA.classList.add('hidden'); descElA.textContent = ''; }
    document.getElementById('submit-base-pts').textContent = lang === 'en' ? 'Parent decides (100+)' : '家长定价 (100分起)';
    document.getElementById('submit-anti-gaming-tip').classList.add('hidden');
    document.getElementById('submit-hw-wrap').classList.add('hidden');
    document.getElementById('submit-subitems-wrap').classList.add('hidden');
    document.getElementById('submit-photos-wrap').classList.remove('hidden');
    document.getElementById('submit-photo-policy-badge').textContent = t.photoOpt;
  } else {
    const q = state.tasks.find(x => x.id === taskId); if (!q) return;
    const zMeta = getZoneMeta(q.zone);
    const dlText = getDeadlineWindow(q.deadlineType) ? ` · ⏰ ${getCountdownText(q.deadlineType)}` : '';
    document.getElementById('submit-task-badge').textContent = `${getDomainMeta(q.domain).label}${q.zone === '' ? '' : ` · ${zMeta.label}`}${dlText}`;
    document.getElementById('submit-dialog-title').textContent = `${q.icon ? q.icon + ' ' : ''}${taskTitle(q)}`;
    const descEl = document.getElementById('submit-task-desc');
    const descText = (lang === 'en' ? (q.descEn || q.desc) : (q.desc || q.descEn)) || '';
    if (descEl) {
      if (descText) {
        descEl.textContent = descText;
        descEl.classList.remove('hidden');
      } else {
        descEl.classList.add('hidden');
        descEl.textContent = '';
      }
    }
    const hwWrap = document.getElementById('submit-hw-wrap');
    if (q.isHomeworkLadder) {
      const today = new Date().getDay();
      selectedHwDay = (today >= 1 && today <= 4) ? today : 4;
      hwWrap.classList.remove('hidden');
      document.getElementById('submit-hw-label').textContent = lang === 'en' ? 'Select finish evening (+300 each day early!):' : '选择完成晚上（每早 1 天多 +300 分）：';
      const tiers = [1, 2, 3, 4].map(getHomeworkTier);
      document.getElementById('submit-hw-options').innerHTML = tiers.map(tr => `
        <button type="button" data-hw-day="${tr.day}" class="btn-3d p-2.5 text-left text-xs font-bold ${selectedHwDay === tr.day ? 'btn-gold' : 'btn-white'}">
          <span class="block">${lang === 'en' ? tr.labelEn.split(' ')[0] + ' ' + tr.labelEn.split(' ')[1] : tr.labelZh.split('（')[0]}</span>
          <span class="text-sm font-bold">+${tr.pts} ★</span>
        </button>
      `).join('');
      document.getElementById('submit-base-pts').textContent = `${getHomeworkTier(selectedHwDay).pts} ${t.ptsUnit}`;
    } else {
      hwWrap.classList.add('hidden');
      document.getElementById('submit-base-pts').textContent = `${getLiveTaskPoints(q)} ${t.ptsUnit}`;
    }
    const tipEl = document.getElementById('submit-anti-gaming-tip');
    const repeatNote = getRepeatNote(q);
    tipEl.textContent = repeatNote ? `🔁 ${repeatNote}` : t.commonTip;
    tipEl.classList.toggle('hidden', !repeatNote && q.rarity !== 'common');

    const subs = taskSubs(q);
    const subWrap = document.getElementById('submit-subitems-wrap'), subList = document.getElementById('submit-subitems-list');
    if (subs.length) {
      subWrap.classList.remove('hidden');
      if (q.subSingleHint) {
        document.getElementById('submit-subitems-label').textContent = lang === 'en' ? 'Tap the zone you completely cleared (ALL socks & trash):' : '点选你已彻底清空（所有袜子与垃圾）的区域：';
      }
      subList.innerHTML = subs.map(item => `<label class="flex items-center gap-2 p-2.5 rounded-xl surface-alt border-2 cursor-pointer font-bold text-xs"><input type="checkbox" value="${item}" class="subitem-check w-4 h-4 accent-[#58CC02]" ${q.subSingleHint ? '' : 'checked'}><span>${item}</span></label>`).join('');
    } else { subWrap.classList.add('hidden'); subList.innerHTML = ''; }

    document.getElementById('submit-photos-wrap').classList.toggle('hidden', q.photoPolicy === 'none');
    document.getElementById('submit-photo-policy-badge').textContent = q.photoPolicy === 'required' ? t.photoReq : t.photoOpt;
  }

  document.getElementById('photo-before-preview').innerHTML = `<i data-lucide="camera" class="w-6 h-6" style="color:var(--accent-2)"></i><span>Before</span>`;
  document.getElementById('photo-after-preview').innerHTML = `<i data-lucide="sparkles" class="w-6 h-6" style="color:var(--accent-3)"></i><span>After</span>`;
  if (window.lucide) lucide.createIcons();
  document.getElementById('submit-dialog').showModal();
}

document.getElementById('photo-before-input').addEventListener('change', async (e) => { const f = e.target.files?.[0]; if (!f) return; tempBeforePhoto = await compressImageFile(f); document.getElementById('photo-before-preview').innerHTML = `<img src="${tempBeforePhoto}" alt="Before" class="w-full h-full object-cover">`; });
document.getElementById('photo-after-input').addEventListener('change', async (e) => { const f = e.target.files?.[0]; if (!f) return; tempAfterPhoto = await compressImageFile(f); document.getElementById('photo-after-preview').innerHTML = `<img src="${tempAfterPhoto}" alt="After" class="w-full h-full object-cover">`; });

document.getElementById('confirm-submit-btn').addEventListener('click', () => {
  const childNote = document.getElementById('submit-child-note').value.trim();
  if (isAdhocSubmit) {
    const customTitle = document.getElementById('submit-adhoc-title').value.trim();
    if (!customTitle) { AudioEngine.error(); showToast(activeLang() === 'en' ? 'Please describe what you did!' : '请填写你做了什么事哦', 'warn'); return; }
    state.submissions.unshift({ id: 'SUB-' + Date.now(), taskId: 'ADHOC', taskTitle: `${customTitle}`, domain: 'adhoc', rarity: 'rare', initiatedBy: 'child', status: 'pending', basePoints: 200, parentAdjustment: 0, finalPoints: 200, childNote, checkedSubItems: [], beforePhoto: tempBeforePhoto, afterPhoto: tempAfterPhoto, parentNote: '', createdAt: new Date().toISOString() });
    saveState(); document.getElementById('submit-dialog').close(); AudioEngine.submit(); Juice.vibrate([20, 30, 20]);
    showToast(activeLang() === 'en' ? `Sent "${customTitle}" to parents!` : `已提交「${customTitle}」给爸爸妈妈`, 'success');
    sendPushNotification('Caasi Ad-hoc Quest!', `Kid submitted: ${customTitle}`);
    renderShell(); return;
  }
  const q = state.tasks.find(x => x.id === activeSubmitTaskId); if (!q) return;
  if (isPastDeadline(q)) { document.getElementById('submit-dialog').close(); refuseLateClaim(q); renderShell(); return; }
  if (q.photoPolicy === 'required' && !tempBeforePhoto && !tempAfterPhoto) { AudioEngine.error(); showToast(activeLang() === 'en' ? 'Photo proof required!' : '此任务需要上传照片哦', 'warn'); return; }
  const checkedSubs = Array.from(document.querySelectorAll('.subitem-check:checked')).map(cb => cb.value);
  if (q.subSingleHint && checkedSubs.length === 0) {
    AudioEngine.error();
    showToast(activeLang() === 'en' ? 'Please select which room zone you cleared!' : '请勾选你清空了哪一个区域哦', 'warn');
    return;
  }
  const hwTier = q.isHomeworkLadder ? getHomeworkTier(selectedHwDay) : null;
  const subPts = hwTier ? hwTier.pts : getLiveTaskPoints(q);
  const subTitle = hwTier ? `${taskTitle(q)} · ${activeLang() === 'en' ? hwTier.labelEn : hwTier.labelZh}` : taskTitle(q);
  state.submissions.unshift({ id: 'SUB-' + Date.now(), taskId: q.id, taskTitle: subTitle, domain: q.domain, rarity: q.rarity, initiatedBy: 'child', status: 'pending', basePoints: subPts, parentAdjustment: 0, finalPoints: subPts, childNote, checkedSubItems: checkedSubs, beforePhoto: tempBeforePhoto, afterPhoto: tempAfterPhoto, parentNote: '', createdAt: new Date().toISOString() });
  saveState(); document.getElementById('submit-dialog').close(); AudioEngine.submit(); Juice.vibrate([20, 30, 20]);
  showToast(activeLang() === 'en' ? `Sent "${taskTitle(q)}" for approval!` : `已提交「${taskTitle(q)}」给爸爸妈妈审核`, 'success');
  sendPushNotification('Caasi Approval Needed!', `Kid finished "${q.titleEn || q.title}" (${subPts} pts)`);
  renderShell();
});

// Loot Claim
let activeLootId = null;
// The same dialog shows approved rewards and free gift themes
let activeGiftId = null;
function setLootDialogMode(giftId) {
  activeGiftId = giftId;
  document.getElementById('loot-pts-value').parentElement.parentElement.classList.toggle('hidden', Boolean(giftId));
  const img = document.querySelector('#loot-dialog img');
  if (giftId) img.removeAttribute('data-asset'); else img.setAttribute('data-asset', 'prop_chest');
  img.src = giftId ? getActiveHeroForm(giftId).img : ((THEMES[state.profile.activeTheme] || {}).chestImg || ASSET_URI('prop_chest'));
}
function openGift(th) {
  const en = activeLang() === 'en';
  setLootDialogMode(th.id);
  document.getElementById('loot-emoji').textContent = '🎁';
  document.getElementById('loot-source-tag').textContent = en ? 'FREE GIFT' : '免费礼物';
  document.getElementById('loot-dialog-title').textContent = th.name;
  document.getElementById('loot-parent-note').textContent = en ? th.gift.noteEn : th.gift.noteZh;
  document.getElementById('claim-loot-confirm-btn').textContent = en ? th.gift.claimEn : th.gift.claimZh;
  document.getElementById('loot-dialog').showModal();
}
function claimGift(th) {
  const p = state.profile;
  if (!p.giftsClaimed.includes(th.id)) p.giftsClaimed.push(th.id);
  if (!p.unlockedThemes.includes(th.id)) p.unlockedThemes.unshift(th.id);
  p.activeTheme = th.id;
  setChosenTier(null, th.id);
  saveState();
  document.getElementById('loot-dialog').close();
  renderShell();
  AudioEngine.coin(); setTimeout(() => AudioEngine.fanfare(), 600);
  Juice.vibrate([30, 40, 30, 40, 90]); Juice.confettiBurst(); Juice.floatingScore(th.gift.cheer || `${th.emoji} NEW!`);
}
// Praise names what was done, never what the child is ("you put everything back", not "good boy")
function whatWentWell(sub) {
  const en = activeLang() === 'en', q = state.tasks.find((x) => x.id === sub.taskId), title = q ? taskTitle(q) : sub.taskTitle;
  const why = {
    housekeeping: ['家里因为你动手，变整洁了。', 'Home is tidier because you did it.'], study: ['你坐下来，把它做完了。', 'You sat down and finished it.'],
    health: ['你好好照顾了自己的身体。', 'You looked after your body.'], active: ['你说到做到，按计划完成了。', 'You kept to the plan.']
  }[(q || sub).domain] || ['你动手帮了忙，我们看到了。', 'You helped out, and we noticed.'];
  return en ? `You did it: “${title}”. ${why[1]}` : `你做到了：「${title}」。${why[0]}`;
}
function openNextLootModal() {
  const gift = getPendingGift();
  if (gift) { openGift(gift); return; }
  const loot = state.submissions.find(s => s.status === 'approved_unclaimed'); if (!loot) return;
  const lang = activeLang(), th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  activeLootId = loot.id;
  setLootDialogMode(null);
  document.getElementById('loot-emoji').textContent = loot.initiatedBy === 'parent' ? th.emoji : '🏆';
  document.getElementById('loot-source-tag').textContent = loot.initiatedBy === 'parent' ? (lang === 'en' ? 'SURPRISE PARENT AWARD!' : '爸爸妈妈主动发奖') : (lang === 'en' ? 'PARENT APPROVED!' : '家长已批准通过');
  document.getElementById('loot-dialog-title').textContent = loot.taskTitle;
  document.getElementById('loot-parent-note').textContent = loot.parentNote ? `“${loot.parentNote}”` : whatWentWell(loot);
  document.getElementById('loot-pts-value').textContent = `+${loot.finalPoints}`;
  document.getElementById('claim-loot-confirm-btn').textContent = T().claimCoins;
  const adj = loot.parentAdjustment || 0;
  document.getElementById('loot-adj-text').textContent = adj > 0 ? (lang === 'en' ? `Includes +${adj} Parent Bonus!` : `含家长额外加分 +${adj} 分`) : (adj < 0 ? `Adjusted ${adj}` : '');
  document.getElementById('loot-dialog').showModal();
}
document.getElementById('open-loot-btn').addEventListener('click', () => { AudioEngine.tap(); openNextLootModal(); });
document.getElementById('claim-loot-confirm-btn').addEventListener('click', () => {
  if (activeGiftId) { claimGift(THEMES[activeGiftId]); return; }
  const loot = state.submissions.find(s => s.id === activeLootId); if (!loot) return;
  const night = loot.taskId === 'DDL-03' ? getNightIndex(loot.createdAt) : null;
  const runBefore = night === null ? 0 : getBedtimeRun(night);
  loot.status = 'claimed';
  loot.claimedAt = new Date().toISOString();
  const prevLevel = getLevelInfo().level;
  const masteryGain = getMasteryGainForTask(loot.taskId, loot.rarity);
  state.profile.currentPoints += loot.finalPoints;
  state.profile.totalXP = (state.profile.totalXP || 0) + loot.finalPoints;
  state.profile.completedQuests = (state.profile.completedQuests || 0) + 1;
  state.profile.masteryXP = (state.profile.masteryXP || 0) + masteryGain;
  if (night !== null) {
    if (runBefore < 5 && getBedtimeRun(night) >= 5) {
      state.profile.currentPoints += 100; state.profile.totalXP += 100;
      state.ledger.unshift({ id: 'L-STR5-' + Date.now(), type: 'earn', title: '5-Night Bedtime Streak Bonus!', points: 100, note: '5 nights in a row on time', time: new Date().toISOString() });
      if (!state.profile.badges.includes('5-Night Streak')) state.profile.badges.push('5-Night Streak');
    }
  }
  if ((loot.taskId.startsWith('UPK-') || loot.taskId.startsWith('LEG-')) && !state.profile.badges.includes('👑 Habit Legend')) state.profile.badges.push('👑 Habit Legend');
  state.ledger.unshift({ id: 'L-' + Date.now(), type: 'earn', title: loot.taskTitle, points: loot.finalPoints, note: loot.parentNote || 'Approved', time: new Date().toISOString() });
  saveState(); document.getElementById('loot-dialog').close();
  AudioEngine.coin(); setTimeout(() => AudioEngine.fanfare(), 210);
  Juice.vibrate([30, 40, 30, 40, 90]); Juice.shake(); Juice.confettiBurst(); Juice.coinFountain(16); Juice.floatingScore(`+${loot.finalPoints} PTS!`);
  renderShell();
  checkEvolutionUnlock(prevLevel);
});

function claimWeeklyChest(tier) {
  syncDerivedProgress();
  if (tier === 'silver' && !state.profile.silverClaimed && state.profile.weeklyPoints >= 1500) {
    const prevLevel = getLevelInfo().level; state.profile.silverClaimed = true; state.profile.currentPoints += 100; state.profile.totalXP += 100;
    if (!state.profile.badges.includes('🥈 Silver Chest')) state.profile.badges.push('🥈 Silver Chest');
    state.ledger.unshift({ id: 'L-SC-' + Date.now(), type: 'earn', title: '🥈 Weekly Silver Chest!', points: 100, note: '1,500 weekly points reached', time: new Date().toISOString() });
    saveState(); AudioEngine.fanfare(); Juice.vibrate([30, 40, 30, 40, 90]); Juice.shake(); Juice.confettiBurst(); Juice.coinFountain(14); Juice.floatingScore('+100 SILVER!'); renderShell(); checkEvolutionUnlock(prevLevel);
  } else if (tier === 'gold' && !state.profile.goldClaimed && state.profile.weeklyPoints >= 2400) {
    const prevLevel = getLevelInfo().level; state.profile.goldClaimed = true; state.profile.currentPoints += 200; state.profile.totalXP += 200;
    if (!state.profile.badges.includes('👑 Gold Chest')) state.profile.badges.push('👑 Gold Chest');
    state.ledger.unshift({ id: 'L-GC-' + Date.now(), type: 'earn', title: '👑 Weekly Gold Chest!', points: 200, note: '2,400 weekly points reached', time: new Date().toISOString() });
    saveState(); AudioEngine.fanfare(); Juice.vibrate([40, 40, 40, 40, 110]); Juice.shake(); Juice.confettiBurst(); Juice.coinFountain(20); Juice.floatingScore('+200 GOLD!'); renderShell(); checkEvolutionUnlock(prevLevel);
  }
}
document.getElementById('silver-chest-btn').addEventListener('click', () => claimWeeklyChest('silver'));
document.getElementById('gold-chest-btn').addEventListener('click', () => claimWeeklyChest('gold'));

// 6-Digit PIN Gate
let pinBuffer = '';
document.getElementById('pin-keypad').innerHTML = ['1','2','3','4','5','6','7','8','9','C','0','⌫'].map(k => `<button type="button" data-pin-key="${k}" class="btn-3d btn-white h-12 font-bold text-lg flex items-center justify-center">${k}</button>`).join('');
function updatePinDots() { document.querySelectorAll('#pin-dots > div').forEach((d, i) => { d.textContent = i < pinBuffer.length ? '●' : ''; d.style.borderColor = i < pinBuffer.length ? 'var(--accent-purple)' : 'var(--border)'; }); }
function openPinGate() {
  if (state.mode === 'parent') { state.mode = 'child'; saveState(false); AudioEngine.tap(); renderShell(); return; }
  pinBuffer = ''; updatePinDots();
  document.getElementById('pin-entry-view').classList.remove('hidden');
  document.getElementById('pin-reset-view').classList.add('hidden');
  document.getElementById('pin-error-msg').textContent = '';
  document.getElementById('pin-dialog').showModal();
}
document.getElementById('pin-keypad').addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const btn = e.target.closest('[data-pin-key]'); if (!btn) return;
  const now = Date.now();
  if (state.security.lockoutUntil > now) { document.getElementById('pin-error-msg').textContent = `Locked for ${Math.ceil((state.security.lockoutUntil - now) / 1000)}s`; AudioEngine.error(); return; }
  const k = btn.getAttribute('data-pin-key'); AudioEngine.tap();
  if (k === 'C') pinBuffer = ''; else if (k === '⌫') pinBuffer = pinBuffer.slice(0, -1); else if (pinBuffer.length < 6) pinBuffer += k;
  updatePinDots();
  if (pinBuffer.length === 6) {
    if (pinBuffer === state.security.pin) {
      state.security.failedAttempts = 0; state.mode = 'parent'; saveState(false);
      document.getElementById('pin-dialog').close(); AudioEngine.submit(); renderShell();
    } else {
      state.security.failedAttempts += 1; AudioEngine.error(); Juice.vibrate([40, 40, 40]);
      if (state.security.failedAttempts >= 5) { state.security.lockoutUntil = Date.now() + 30000; state.security.failedAttempts = 0; document.getElementById('pin-error-msg').textContent = '5 wrong attempts — Locked 30s!'; }
      else document.getElementById('pin-error-msg').textContent = `Wrong PIN (${5 - state.security.failedAttempts} tries left)`;
      saveState(false); pinBuffer = ''; setTimeout(updatePinDots, 180);
    }
  }
});
document.getElementById('show-pin-reset-btn').addEventListener('click', () => { document.getElementById('pin-entry-view').classList.add('hidden'); document.getElementById('pin-reset-view').classList.remove('hidden'); document.getElementById('reset-question-text').textContent = state.security.recoveryQuestion; document.getElementById('reset-error-msg').textContent = ''; });
document.getElementById('back-to-pin-btn').addEventListener('click', () => { document.getElementById('pin-reset-view').classList.add('hidden'); document.getElementById('pin-entry-view').classList.remove('hidden'); });
document.getElementById('confirm-reset-pin-btn').addEventListener('click', () => {
  const ans = document.getElementById('reset-answer-input').value.trim().toUpperCase(), newPin = document.getElementById('reset-new-pin-input').value.trim();
  if (ans !== state.security.recoveryAnswer.trim().toUpperCase()) { document.getElementById('reset-error-msg').textContent = 'Incorrect answer'; AudioEngine.error(); return; }
  if (!/^\d{6}$/.test(newPin)) { document.getElementById('reset-error-msg').textContent = 'PIN must be 6 digits'; AudioEngine.error(); return; }
  state.security.pin = newPin; state.security.failedAttempts = 0; state.security.lockoutUntil = 0; state.mode = 'parent';
  saveState(true, false, 'config'); document.getElementById('pin-dialog').close(); AudioEngine.submit(); showToast('PIN Reset Success!', 'success'); renderShell();
});

// Parent Approve / Surprise Award
let activeApproveContext = null;
function syncApprovePointsUI() {
  if (!activeApproveContext) return;
  const pts = activeApproveContext.currentPoints, delta = pts - activeApproveContext.basePoints;
  document.getElementById('approve-final-pts').textContent = pts;
  document.getElementById('approve-equiv-preview').textContent = `= $${pts / 100} AUD`;
  document.getElementById('approve-delta-label').textContent = delta === 0 ? 'Base' : (delta > 0 ? `+${delta} Bonus` : `${delta}`);
}
function populatePraiseChips() {
  const chips = activeLang() === 'en'
    ? ['You started without being asked', 'You put everything back in its place', 'You kept at it until it was done', 'You did it several days in a row']
    : ['没人提醒，你就自己开始了', '你把东西都放回了原位', '遇到难的地方，你坚持做完了', '你连着好几天都做到了'];
  document.getElementById('approve-praise-chips').innerHTML = chips.map(c => `<button type="button" data-praise="${c}" class="text-xs font-bold px-2.5 py-1 rounded-full surface-alt border">${c}</button>`).join('');
}
function openApproveModalForSubmission(subId) {
  const sub = state.submissions.find(s => s.id === subId); if (!sub) return;
  activeApproveContext = { mode: 'submission', submissionId: subId, basePoints: sub.basePoints, currentPoints: sub.basePoints };
  document.getElementById('approve-mode-badge').textContent = activeLang() === 'en' ? 'Stamp & Reward' : '家长审批任务';
  document.getElementById('approve-dialog-title').textContent = sub.taskTitle;
  document.getElementById('approve-parent-note').value = '';
  document.getElementById('confirm-approve-text').textContent = T().approveBtn;
  document.getElementById('reject-submission-btn').textContent = T().rejectBtn;
  document.getElementById('reject-submission-btn').classList.remove('hidden');
  populatePraiseChips();
  const evBox = document.getElementById('approve-evidence-box');
  const hasEv = sub.childNote || (sub.checkedSubItems && sub.checkedSubItems.length) || sub.beforePhoto || sub.afterPhoto;
  evBox.classList.toggle('hidden', !hasEv);
  document.getElementById('approve-child-note').textContent = sub.childNote ? `“${sub.childNote}”` : '';
  document.getElementById('approve-subitems').innerHTML = (sub.checkedSubItems || []).map(x => `<span class="px-2 py-0.5 rounded-full surface-alt border text-xs font-bold">${x}</span>`).join('');
  document.getElementById('approve-photos').innerHTML = [
    sub.beforePhoto ? `<div><span class="text-xs font-bold text-muted">Before</span><img src="${sub.beforePhoto}" alt="Before" class="w-full h-28 object-cover rounded-xl border"></div>` : '',
    sub.afterPhoto ? `<div><span class="text-xs font-bold" style="color:var(--accent-3);">After</span><img src="${sub.afterPhoto}" alt="After" class="w-full h-28 object-cover rounded-xl border"></div>` : ''
  ].join('');
  syncApprovePointsUI();
  document.getElementById('approve-dialog').showModal();
}
function openQuickAwardModal(taskId) {
  const q = state.tasks.find(x => x.id === taskId); if (!q) return;
  const pts = q.isHomeworkLadder ? q.basePoints : getLiveTaskPoints(q);
  activeApproveContext = { mode: 'award', taskId: q.id, taskTitle: `🎁 ${q.titleEn || q.title}`, basePoints: pts, currentPoints: pts };
  document.getElementById('approve-mode-badge').textContent = activeLang() === 'en' ? '🎁 Surprise Parent Award' : '🎁 家长主动惊喜发奖';
  document.getElementById('approve-dialog-title').textContent = taskTitle(q);
  document.getElementById('approve-parent-note').value = 'Mum & Dad noticed: you kept this up all week!';
  document.getElementById('confirm-approve-text').textContent = T().approveBtn;
  document.getElementById('approve-evidence-box').classList.add('hidden');
  document.getElementById('reject-submission-btn').classList.add('hidden');
  populatePraiseChips();
  syncApprovePointsUI();
  document.getElementById('approve-dialog').showModal();
}

document.getElementById('adj-minus-100').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!activeApproveContext) return; activeApproveContext.currentPoints = Math.max(25, activeApproveContext.currentPoints - 25); AudioEngine.tap(); syncApprovePointsUI(); });
document.getElementById('adj-plus-100').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!activeApproveContext) return; activeApproveContext.currentPoints += 100; AudioEngine.tap(); syncApprovePointsUI(); });
document.querySelectorAll('.quick-adj-btn').forEach(btn => btn.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!activeApproveContext) return; activeApproveContext.currentPoints = Math.max(25, activeApproveContext.basePoints + parseInt(btn.getAttribute('data-quick-adj'), 10)); AudioEngine.tap(); syncApprovePointsUI(); }));
document.getElementById('reject-submission-btn').addEventListener('click', () => {
  if (!activeApproveContext || activeApproveContext.mode !== 'submission') return;
  const sub = state.submissions.find(s => s.id === activeApproveContext.submissionId);
  if (sub) { sub.status = 'rejected'; sub.rejectedAt = new Date().toISOString(); sub.parentNote = document.getElementById('approve-parent-note').value.trim(); }
  saveState(); document.getElementById('approve-dialog').close(); renderShell();
});
document.getElementById('confirm-approve-btn').addEventListener('click', () => {
  if (!activeApproveContext) return;
  const note = document.getElementById('approve-parent-note').value.trim(), finalPts = activeApproveContext.currentPoints, adj = finalPts - activeApproveContext.basePoints;
  if (activeApproveContext.mode === 'submission') {
    const sub = state.submissions.find(s => s.id === activeApproveContext.submissionId);
    if (sub) { sub.status = 'approved_unclaimed'; sub.parentAdjustment = adj; sub.finalPoints = finalPts; const signer = (state.activeParent === 'mum' ? '👩 Mum' : '👨 Dad'); sub.parentNote = note ? `${note} (${signer})` : `Approved by ${signer}`; sub.approvedAt = new Date().toISOString(); }
  } else {
    state.submissions.unshift({ id: 'AWD-' + Date.now(), taskId: activeApproveContext.taskId, taskTitle: activeApproveContext.taskTitle, initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: activeApproveContext.basePoints, parentAdjustment: adj, finalPoints: finalPts, parentNote: note, createdAt: new Date().toISOString(), approvedAt: new Date().toISOString() });
  }
  saveState(); document.getElementById('approve-dialog').close(); AudioEngine.submit();
  showToast(`+${finalPts} PTS Loot Box sent!`, 'gold');
  sendPushNotification('🎁 Caasi Reward Ready', `You earned +${finalPts} PTS! Open Caasi to claim!`);
  renderShell();
});

// Task Editor
const TASK_ICONS = [
  ['study', '📚 📖 ✏️ 📝 🧮 🔤 🀄 🗣️ 🔬 🌍 🎨 🎹 🎻 🥁 🎵 ♟️ 🧩 💻 🚀 🐵 🎒 🏫'],
  ['housekeeping', '🧹 🧺 🧽 🧼 🗑️ ♻️ 🛏️ 🧸 👕 👔 🧦 👟 🪥 🚿 🍽️ 🛒 📦 🪴 🌿 🍂 🚗 🚪 🛋️ 🐶 🐱 🐠 🐔'],
  ['health', '🥛 💧 🍚 🍜 🥦 🥕 🍅 🍎 🍌 🍓 🥚 🐟 🍗 🥪 🥗 🍱 💊'],
  ['active', '🏃 🎾 ⚽ 🏀 🏊 🚲 🛹 🏸 🥋 🤸 🧘 🚶 🛝 😴 🌙 ⏰ 🌅 🦷'],
  ['', '⭐ ❤️ 🎁 🏆 🎯 🤝 💬 📞 💌 🙏 😊 👶 👵 🎂 ✈️ 📵 🎮 📺 🔑 🌈']
];
function showTaskIcon(icon) {
  document.getElementById('edit-task-icon').value = icon;
  document.getElementById('edit-task-icon-shown').textContent = icon || '⭐';
}
function toggleIconList(open) {
  document.getElementById('edit-task-icon-btn').setAttribute('aria-expanded', String(open));
  document.getElementById('edit-task-icon-list').classList.toggle('hidden', !open);
  if (!open) return;
  const domain = document.getElementById('edit-task-domain').value, now = document.getElementById('edit-task-icon').value, en = activeLang() === 'en';
  // The group of the chosen category comes first
  document.getElementById('edit-task-icon-groups').innerHTML = [...TASK_ICONS].sort((a, b) => (b[0] === domain) - (a[0] === domain)).map(([id, icons]) => {
    const d = QUEST_DOMAINS.find((x) => x.id === id);
    return `<div><div class="text-xs font-bold text-muted mb-1">${d ? (en ? d.labelEn : d.labelZh) : (en ? 'More' : '其他')}</div><div class="icon-grid">${icons.split(' ').map((i) => `<button type="button" data-pick-icon="${i}" aria-pressed="${i === now}">${i}</button>`).join('')}</div></div>`;
  }).join('');
  document.getElementById('edit-task-icon-list').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
document.getElementById('edit-task-icon-btn').addEventListener('click', () => { AudioEngine.tap(); toggleIconList(document.getElementById('edit-task-icon-list').classList.contains('hidden')); });
document.getElementById('edit-task-icon').addEventListener('input', (e) => { document.getElementById('edit-task-icon-shown').textContent = e.target.value.trim() || '⭐'; });
document.getElementById('edit-task-icon-groups').addEventListener('click', (e) => {
  const icon = e.target.closest('[data-pick-icon]')?.dataset.pickIcon;
  if (icon) { AudioEngine.tap(); showTaskIcon(icon); toggleIconList(false); }
});
function openTaskEditor(taskId = null) {
  const q = taskId ? state.tasks.find(x => x.id === taskId) : null;
  document.getElementById('edit-task-id').value = q ? q.id : '';
  document.getElementById('edit-task-title-en').value = q ? (q.titleEn || q.title) : '';
  document.getElementById('edit-task-title').value = q ? (q.title || '') : '';
  showTaskIcon((q && q.icon) || '⭐');
  toggleIconList(false);
  document.getElementById('edit-task-desc').value = q ? (q.desc || '') : '';
  document.getElementById('edit-task-desc-en').value = q ? (q.descEn || '') : '';
  document.getElementById('edit-task-domain').value = q ? (q.domain || 'housekeeping') : 'housekeeping';
  document.getElementById('edit-task-rarity').value = q ? (q.rarity || 'rare') : 'rare';
  const zEl = document.getElementById('edit-task-zone'); if (zEl) zEl.value = q ? (q.zone ?? 'kid_room') : '';
  document.getElementById('edit-task-points').value = q ? q.basePoints : 200;
  document.getElementById('edit-task-dl').innerHTML = DEADLINES.map(([id]) => `<option value="${id}">${deadlineLabel(id)}</option>`).join('');
  document.getElementById('edit-task-dl').value = q && getDeadlineWindow(q.deadlineType) ? q.deadlineType : 'none';
  document.getElementById('edit-task-photo').value = q ? q.photoPolicy : 'optional';
  document.getElementById('task-editor-dialog').showModal();
}
document.getElementById('task-editor-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('edit-task-id').value;
  const titleEn = document.getElementById('edit-task-title-en').value.trim();
  const title = document.getElementById('edit-task-title').value.trim() || titleEn;
  const icon = document.getElementById('edit-task-icon').value.trim() || '⭐';
  const desc = document.getElementById('edit-task-desc').value.trim();
  const descEn = document.getElementById('edit-task-desc-en').value.trim();
  const domain = document.getElementById('edit-task-domain').value;
  const rarity = document.getElementById('edit-task-rarity').value;
  const stars = RARITY_TO_STARS[rarity] || 2;
  const zone = document.getElementById('edit-task-zone')?.value ?? '';
  const basePoints = Math.max(25, Math.round((parseInt(document.getElementById('edit-task-points').value, 10) || 100) / 25) * 25);
  const deadlineType = document.getElementById('edit-task-dl').value;
  const photoPolicy = document.getElementById('edit-task-photo').value;
  if (id) { const ex = state.tasks.find(x => x.id === id); if (ex) Object.assign(ex, ex.zone !== zone ? { zones: [zone] } : {}, { titleEn, title, icon, desc, descEn, domain, rarity, stars, zone, basePoints, deadlineType, photoPolicy }); }
  else state.tasks.unshift({ id: 'CST-' + Date.now(), addedAt: Date.now(), titleEn, title, icon, desc, descEn, domain, rarity, stars, zone, basePoints, deadlineType, photoPolicy, enabled: true });
  saveState(true, false, 'config'); document.getElementById('task-editor-dialog').close(); AudioEngine.submit(); showToast('Quest Saved', 'success'); renderShell();
});

// Direct C-Coin Spend Request (Deducts immediately; Refundable on Kid Cancel or Parent Reject)
function createDirectSpendRequest(type, cost, rewardAmount, emoji) {
  const lang = activeLang();
  const pts = Number(state.profile.currentPoints) || 0;
  if (cost <= 0 || pts < cost) {
    AudioEngine.error();
    showToast(lang === 'en' ? `Need ${cost.toLocaleString()} C Coins!` : `积分不够哦（需要 ${cost.toLocaleString()} 分）`, 'warn');
    return;
  }
  state.profile.currentPoints = pts - cost;
  state.redemptions.unshift({
    id: 'RDM-' + Date.now(),
    type,
    pointsSpent: cost,
    rewardAmount,
    note: '',
    status: 'pending_approval',
    createdAt: new Date().toISOString()
  });
  state.ledger.unshift({
    id: 'L-RDM-' + Date.now(),
    type: 'spend',
    title: `${emoji} ${lang === 'en' ? 'Requested:' : '申请兑换：'} ${rewardAmount}`,
    points: -cost,
    note: lang === 'en' ? 'Waiting for parent approval' : '等待爸妈批准（可收回）',
    time: new Date().toISOString()
  });
  saveState(true);
  AudioEngine.redeem();
  Juice.vibrate([25, 35, 50]);
  Juice.confettiBurst();
  document.getElementById('shop-buy-emoji').textContent = emoji;
  document.getElementById('shop-buy-title').textContent = rewardAmount;
  document.getElementById('shop-buy-sub').textContent = lang === 'en'
    ? `-${cost.toLocaleString()} C Coins deducted! Waiting for Mum & Dad.`
    : `已扣除 ${cost.toLocaleString()} 积分，已发给爸妈审批（批准前可收回）`;
  document.getElementById('shop-buy-dialog')?.showModal();
  sendPushNotification('🎟️ Caasi 兑换申请', `小孩申请 ${rewardAmount}（已扣 ${cost} 分），请审批`);
  renderShell();
}

// ==========================================
// 7. GLOBAL DELEGATED EVENTS
// ==========================================

// Ultra-responsive pointerdown for rapid-tap stepper buttons (#padhoc-minus / #padhoc-plus)
document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#padhoc-minus')) {
    e.preventDefault();
    parentAdhocPoints = Math.max(100, parentAdhocPoints - 100);
    AudioEngine.tap();
    const d = document.getElementById('padhoc-pts-display');
    const eq = document.getElementById('padhoc-equiv');
    if (d) d.textContent = parentAdhocPoints;
    if (eq) eq.textContent = `= $${parentAdhocPoints / 100} AUD`;
    return;
  }
  if (e.target.closest('#padhoc-plus')) {
    e.preventDefault();
    parentAdhocPoints += 100;
    AudioEngine.tap();
    const d = document.getElementById('padhoc-pts-display');
    const eq = document.getElementById('padhoc-equiv');
    if (d) d.textContent = parentAdhocPoints;
    if (eq) eq.textContent = `= $${parentAdhocPoints / 100} AUD`;
    return;
  }
});

document.addEventListener('click', (e) => {
  const hwDayAttr = e.target.closest('[data-hw-day]')?.getAttribute('data-hw-day');
  if (hwDayAttr) {
    selectedHwDay = parseInt(hwDayAttr, 10);
    AudioEngine.tap();
    const tr = getHomeworkTier(selectedHwDay);
    document.getElementById('submit-base-pts').textContent = `${tr.pts} ${T().ptsUnit}`;
    document.querySelectorAll('[data-hw-day]').forEach(b => {
      const active = parseInt(b.getAttribute('data-hw-day'), 10) === selectedHwDay;
      b.className = `btn-3d p-2.5 text-left text-xs font-bold ${active ? 'btn-gold' : 'btn-white'}`;
    });
    return;
  }
  const closeId = e.target.closest('[data-close-dialog]')?.getAttribute('data-close-dialog');
  if (closeId) { document.getElementById(closeId)?.close(); AudioEngine.tap(); return; }

  const chTab = e.target.closest('[data-child-history-tab]')?.getAttribute('data-child-history-tab');
  if (chTab) { AudioEngine.tap(); window.__childHistoryTab = chTab; renderShell(); return; }
  const chFilter = e.target.closest('[data-child-history-filter]')?.getAttribute('data-child-history-filter');
  if (chFilter) { AudioEngine.tap(); window.__childHistoryFilter = chFilter; window.__childHistoryLimit = 30; renderShell(); return; }
  if (e.target.closest('[data-child-history-more]')) { AudioEngine.tap(); window.__childHistoryLimit = (window.__childHistoryLimit || 30) + 30; renderShell(); return; }
  if (e.target.closest('[data-child-open-unclaimed]')) { AudioEngine.tap(); openNextLootModal(); return; }

  const navTab = e.target.closest('[data-nav-tab]')?.getAttribute('data-nav-tab');
  if (navTab) { AudioEngine.tap(); if (state.mode === 'child') state.childTab = navTab; else state.parentTab = navTab; saveState(false); renderShell(); return; }

  const shopTab = e.target.closest('[data-shop-tab]')?.getAttribute('data-shop-tab');
  if (shopTab) { AudioEngine.tap(); state.shopSubTab = shopTab; state.childTab = (shopTab === 'themes' ? 'themes' : 'shop'); renderShell(); return; }
  if (e.target.closest('[data-goto-theme-shop]')) { AudioEngine.tap(); state.childTab = 'shop'; state.shopSubTab = 'themes'; renderShell(); return; }

  const toggleMenu = e.target.closest('[data-toggle-filter-menu]')?.getAttribute('data-toggle-filter-menu');
  if (toggleMenu) { AudioEngine.tap(); state.openFilterMenu = (state.openFilterMenu === toggleMenu ? null : toggleMenu); renderShell(); return; }
  const sFilter = e.target.closest('[data-star-filter]')?.getAttribute('data-star-filter');
  if (sFilter) { AudioEngine.tap(); state.starFilter = sFilter; state.openFilterMenu = null; renderShell(); return; }
  const dFilter = e.target.closest('[data-domain-filter]')?.getAttribute('data-domain-filter');
  if (dFilter) { AudioEngine.tap(); state.domainFilter = dFilter; state.openFilterMenu = null; renderShell(); return; }
  const zFilter = e.target.closest('[data-zone-filter]')?.getAttribute('data-zone-filter');
  if (zFilter) { AudioEngine.tap(); state.zoneFilter = zFilter; state.openFilterMenu = null; renderShell(); return; }
  if (e.target.closest('[data-reset-all-filters]')) { AudioEngine.tap(); state.starFilter = 'all'; state.domainFilter = 'all'; state.zoneFilter = 'all'; state.openFilterMenu = null; renderShell(); return; }
  const rFilter = e.target.closest('[data-rarity-filter]')?.getAttribute('data-rarity-filter');
  if (rFilter) { AudioEngine.tap(); state.rarityFilter = rFilter; renderShell(); return; }

  const praise = e.target.closest('[data-praise]')?.getAttribute('data-praise');
  if (praise) { document.getElementById('approve-parent-note').value = praise; AudioEngine.tap(); return; }

  const revToggle = e.target.closest('[data-review-toggle]')?.getAttribute('data-review-toggle');
  if (revToggle) {
    const sel = window.__todayReviewSelected || (window.__todayReviewSelected = new Set());
    if (sel.has(revToggle)) sel.delete(revToggle); else sel.add(revToggle);
    AudioEngine.tap();
    renderShell();
    return;
  }
  if (e.target.closest('[data-review-select-all]')) {
    const sel = window.__todayReviewSelected || (window.__todayReviewSelected = new Set());
    (state.tasks || []).forEach(q => {
      if (!q || !q.enabled) return;
      const cap = typeof getTaskCap === 'function' ? getTaskCap(q) : { period: 'none', max: 0 };
      if (cap.period !== 'day' && cap.period !== 'none') return;
      const usage = typeof getTaskClaimUsage === 'function' ? getTaskClaimUsage(q.id) : { reached: false };
      if (isPastDeadline(q) || (cap.period === 'day' && usage.reached)) return;
      sel.add(q.id);
    });
    AudioEngine.tap();
    renderShell();
    return;
  }
  if (e.target.closest('[data-review-clear]')) {
    window.__todayReviewSelected = new Set();
    AudioEngine.tap();
    renderShell();
    return;
  }
  if (e.target.closest('[data-submit-today-review]')) {
    const sel = window.__todayReviewSelected || new Set();
    if (sel.size === 0) return;
    const lang = activeLang();
    let count = 0;
    const nowIso = new Date().toISOString();
    Array.from(sel).forEach((tid, idx) => {
      const q = (state.tasks || []).find(x => x.id === tid && x.enabled);
      if (!q) return;
      const cap = typeof getTaskCap === 'function' ? getTaskCap(q) : { period: 'none', max: 0 };
      const usage = typeof getTaskClaimUsage === 'function' ? getTaskClaimUsage(q.id) : { reached: false };
      if (isPastDeadline(q)) { refuseLateClaim(q); return; }
      if (cap.period === 'day' && usage.reached) return;
      const pts = getLiveTaskPoints(q);
      state.submissions.unshift({
        id: 'SUB-' + Date.now() + '-' + idx + '-' + Math.random().toString(36).slice(2, 5),
        taskId: q.id,
        taskTitle: taskTitle(q),
        domain: q.domain,
        rarity: q.rarity,
        initiatedBy: 'child',
        status: 'pending',
        basePoints: pts,
        parentAdjustment: 0,
        finalPoints: pts,
        childNote: lang === 'en' ? "Today's Review" : '今日回顾',
        checkedSubItems: [],
        beforePhoto: null,
        afterPhoto: null,
        parentNote: '',
        createdAt: nowIso
      });
      count++;
    });
    window.__todayReviewSelected = new Set();
    if (count > 0) {
      saveState(true);
      AudioEngine.submit();
      Juice.vibrate(15);
      showToast(lang === 'en' ? `Sent ${count} quests to parent!` : `已发送 ${count} 项任务给家长审批`, 'success');
      sendPushNotification('Caasi Approval Needed!', `Kid sent ${count} quests from Today's Review`);
    }
    renderShell();
    return;
  }
  if (e.target.closest('#child-open-adhoc-btn')) { AudioEngine.tap(); Juice.vibrate(15); openSubmitModal(null, true); return; }
  const adhocFill = e.target.closest('[data-adhoc-fill]')?.getAttribute('data-adhoc-fill');
  if (adhocFill) { document.getElementById('submit-adhoc-title').value = adhocFill; AudioEngine.tap(); return; }
  const pAdhocFill = e.target.closest('[data-padhoc-fill]')?.getAttribute('data-padhoc-fill');
  if (pAdhocFill) { document.getElementById('adhoc-title-input').value = pAdhocFill; AudioEngine.tap(); return; }

  const giftId = e.target.closest('[data-open-gift]')?.getAttribute('data-open-gift');
  if (giftId && THEMES[giftId]) { AudioEngine.tap(); openGift(THEMES[giftId]); return; }
  const equipTheme = e.target.closest('[data-equip-theme]')?.getAttribute('data-equip-theme');
  if (equipTheme && state.profile.unlockedThemes.includes(equipTheme)) {
    state.profile.activeTheme = equipTheme; saveState(); applyTheme(equipTheme); AudioEngine.coin(); Juice.vibrate(20);
    showToast(`${THEMES[equipTheme].emoji} ${THEMES[equipTheme].name}!`, 'gold'); renderShell(); return;
  }
  const buyTheme = e.target.closest('[data-buy-theme]')?.getAttribute('data-buy-theme');
  if (buyTheme && THEMES[buyTheme]) {
    const th = THEMES[buyTheme];
    if (state.profile.unlockedThemes.includes(buyTheme) || state.profile.currentPoints < th.cost) return;
    state.profile.currentPoints -= th.cost; state.profile.unlockedThemes.push(buyTheme); state.profile.activeTheme = buyTheme;
    if (!state.profile.badges.includes(`${th.emoji} ${th.shortEn}`)) state.profile.badges.push(`${th.emoji} ${th.shortEn}`);
    state.ledger.unshift({ id: 'L-THM-' + Date.now(), type: 'spend', title: `Unlocked Theme: ${th.name}`, points: -th.cost, note: 'Switch anytime!', time: new Date().toISOString() });
    saveState(); applyTheme(buyTheme); AudioEngine.fanfare(); Juice.vibrate([30, 40, 30, 40, 90]); Juice.shake(); Juice.confettiBurst(); Juice.floatingScore(`${th.emoji} UNLOCKED!`);
    showToast(`Unlocked ${th.name}!`, 'gold'); renderShell(); return;
  }

  const submitTaskId = e.target.closest('[data-open-submit]')?.getAttribute('data-open-submit');
  if (submitTaskId) { AudioEngine.tap(); Juice.vibrate(15); openSubmitModal(submitTaskId, false); return; }

  const setParentRole = e.target.closest('[data-set-parent]')?.getAttribute('data-set-parent');
  if (setParentRole) {
    state.activeParent = setParentRole;
    saveState(false);
    AudioEngine.tap();
    showToast(setParentRole === 'dad' ? '👨 Switched to Dad / 已切换为爸爸' : '👩 Switched to Mum / 已切换为妈妈', 'info');
    renderShell();
    return;
  }
  const divertSubId = e.target.closest('[data-divert-sub]')?.getAttribute('data-divert-sub');
  if (divertSubId) {
    const targetP = e.target.closest('[data-divert-sub]').getAttribute('data-divert-to');
    const sub = state.submissions.find(s => s.id === divertSubId);
    if (sub) {
      sub.assignedParent = targetP;
      sub.divertedBy = state.activeParent || 'dad';
      saveState(true);
      AudioEngine.kick();
      Juice.vibrate([25, 35, 50]);
      const targetShort = targetP === 'mum' ? (activeLang() === 'en' ? 'Mum' : '妈妈') : (activeLang() === 'en' ? 'Dad' : '爸爸');
      Juice.kickBall(activeLang() === 'en' ? `⚽ Passed to ${targetShort}!` : `⚽ 踢给${targetShort}接招`);
      showToast(activeLang() === 'en' ? `⚽ Kicked to ${targetShort}! Highlighted alert sent.` : `⚽ 皮球已踢给${targetShort}已发送高亮提醒`, 'gold');
      sendPushNotification(`⚽ 踢皮球来了(${targetShort})`, `${sub.divertedBy === 'dad' ? '爸爸' : '妈妈'}把「${sub.taskTitle}」踢给你接招审批啦`, targetP);
      renderShell();
    }
    return;
  }
  const approveSubId = e.target.closest('[data-open-approve]')?.getAttribute('data-open-approve');
  if (approveSubId) { AudioEngine.tap(); openApproveModalForSubmission(approveSubId); return; }
  const awardTaskId = e.target.closest('[data-quick-award]')?.getAttribute('data-quick-award');
  if (awardTaskId) { AudioEngine.tap(); openQuickAwardModal(awardTaskId); return; }

  if (e.target.closest('#add-new-task-btn')) { AudioEngine.tap(); openTaskEditor(null); return; }
  const editTaskId = e.target.closest('[data-edit-task]')?.getAttribute('data-edit-task');
  if (editTaskId) { AudioEngine.tap(); openTaskEditor(editTaskId); return; }
  const toggleTaskId = e.target.closest('[data-toggle-task]')?.getAttribute('data-toggle-task');
  if (toggleTaskId) { const q = state.tasks.find(x => x.id === toggleTaskId); if (q) { q.enabled = !q.enabled; saveState(true, false, 'config'); AudioEngine.tap(); renderShell(); } return; }

  const directStId = e.target.closest('[data-direct-st]')?.getAttribute('data-direct-st');
  if (directStId) {
    const item = DIRECT_ST_CATALOG.find(x => x.id === directStId);
    if (item) createDirectSpendRequest('ST', item.cost, activeLang() === 'en' ? item.rewardEn : item.rewardZh, item.emoji);
    return;
  }
  const directPmAud = e.target.closest('[data-direct-pm]')?.getAttribute('data-direct-pm');
  if (directPmAud) {
    const aud = Math.floor(Number(directPmAud) || 0);
    if (aud > 0) createDirectSpendRequest('PM', aud * 100, `$${aud} AUD`, '💵');
    return;
  }
  if (e.target.closest('#custom-pm-submit-btn')) {
    const aud = Math.floor(Number(document.getElementById('custom-pm-aud-input')?.value) || 0);
    if (aud <= 0) {
      AudioEngine.error();
      showToast(activeLang() === 'en' ? 'Enter a $AUD amount (1+)' : '请输入大于 0 的澳元金额', 'warn');
      return;
    }
    createDirectSpendRequest('PM', aud * 100, `$${aud} AUD`, '💵');
    return;
  }
  const cancelReqId = e.target.closest('[data-cancel-request]')?.getAttribute('data-cancel-request');
  if (cancelReqId) {
    const r = state.redemptions.find(x => x.id === cancelReqId && (x.status === 'pending_approval' || x.status === 'pending_fulfill'));
    if (r) {
      const refund = Number(r.pointsSpent) || 0;
      r.status = 'cancelled';
      if (refund > 0) {
        state.profile.currentPoints = (Number(state.profile.currentPoints) || 0) + refund;
        state.ledger.unshift({
          id: 'L-CXL-' + Date.now(),
          type: 'earn',
          title: `↩ ${activeLang() === 'en' ? 'Cancelled:' : '已收回申请：'} ${r.rewardAmount}`,
          points: refund,
          note: activeLang() === 'en' ? 'C Coins refunded' : '积分已全额退还',
          time: new Date().toISOString()
        });
      }
      saveState(true);
      AudioEngine.coin();
      showToast(activeLang() === 'en' ? `Cancelled! +${refund.toLocaleString()} C Coins refunded` : `已收回申请，退还 ${refund.toLocaleString()} 积分`, 'gold');
      renderShell();
    }
    return;
  }

  const approveSpendId = e.target.closest('[data-approve-spend]')?.getAttribute('data-approve-spend');
  if (approveSpendId) {
    const r = state.redemptions.find(x => x.id === approveSpendId && (x.status === 'pending_approval' || x.status === 'pending_fulfill'));
    if (r) {
      r.status = 'fulfilled';
      r.approvedAt = new Date().toISOString();
      saveState(true); AudioEngine.redeem(); Juice.confettiBurst();
      showToast(activeLang() === 'en' ? `Approved ${r.rewardAmount}!` : `已同意兑现 ${r.rewardAmount}（积分已扣除）`, 'success');
      sendPushNotification('✅ Caasi 申请已同意', `爸妈已同意你的 ${r.rewardAmount}`);
      renderShell();
    }
    return;
  }
  const rejectSpendId = e.target.closest('[data-reject-spend]')?.getAttribute('data-reject-spend');
  if (rejectSpendId) {
    const r = state.redemptions.find(x => x.id === rejectSpendId && (x.status === 'pending_approval' || x.status === 'pending_fulfill'));
    if (r) {
      const refund = Number(r.pointsSpent) || 0;
      r.status = 'rejected';
      if (refund > 0) {
        state.profile.currentPoints = (Number(state.profile.currentPoints) || 0) + refund;
        state.ledger.unshift({
          id: 'L-REJ-' + Date.now(),
          type: 'earn',
          title: `↩ ${activeLang() === 'en' ? 'Refunded:' : '申请未通过退分：'} ${r.rewardAmount}`,
          points: refund,
          note: activeLang() === 'en' ? 'Returned by parents' : '爸妈不同意，积分已退还',
          time: new Date().toISOString()
        });
      }
      saveState(true); AudioEngine.tap();
      showToast(activeLang() === 'en' ? `Rejected & refunded +${refund.toLocaleString()} C Coins` : `已拒绝并退还 ${refund.toLocaleString()} 积分`, 'info');
      renderShell();
    }
    return;
  }

  if (e.target.closest('#save-cloud-btn')) {
    state.cloudSync.dbUrl = document.getElementById('cloud-db-url').value.trim();
    state.cloudSync.familyCode = document.getElementById('cloud-family-code').value.trim();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    AudioEngine.submit();
    connectAndSyncCloud();
    return;
  }
  if (e.target.closest('#pull-cloud-btn')) { AudioEngine.tap(); pullFromCloud(false, true); return; }
  if (e.target.closest('#sync-status-pill')) {
    AudioEngine.tap();
    if (getCloudEndpoint()) pullFromCloud(false, true);
    else showToast(activeLang() === 'en' ? 'Not paired yet — enter Family Code in Parent Settings' : '本设备尚未联机，请在家长设置填入家庭代码', 'warn');
    return;
  }
  if (e.target.closest('#copy-pair-link-btn')) {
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
    const pairUrl = `${window.location.origin}${window.location.pathname}#pair=${b64}`;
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
        showToast(activeLang() === 'en' ? 'Family pairing link copied!' : '已复制家庭配对链接发到另一台设备点开即可联机', 'gold');
      }).catch(() => {
        AudioEngine.submit();
        showToast(activeLang() === 'en' ? 'Pairing link generated — tap box to copy' : '配对链接已生成，长按下方输入框复制', 'info');
      });
    } else {
      AudioEngine.submit();
      showToast(activeLang() === 'en' ? 'Pairing link generated — tap box to copy' : '配对链接已生成，长按下方输入框复制', 'info');
    }
    return;
  }
  if (e.target.closest('#enable-browser-notif-btn')) {
    if (!('Notification' in window)) { showToast('Install to Home Screen to enable push', 'warn'); return; }
    Notification.requestPermission().then(perm => { state.notifications.browserEnabled = (perm === 'granted'); saveState(false); renderShell(); });
    return;
  }
  if (e.target.closest('#save-notif-btn')) { state.notifications.ntfyTopic = document.getElementById('ntfy-topic-input').value.trim(); state.notifications.dadTopic = (document.getElementById('ntfy-dad-input')?.value || '').trim(); state.notifications.mumTopic = (document.getElementById('ntfy-mum-input')?.value || '').trim(); state.notifications.webhookUrl = document.getElementById('webhook-url-input').value.trim(); saveState(false); AudioEngine.submit(); showToast('Push settings saved!', 'success'); return; }
  if (e.target.closest('#test-notif-btn')) { state.notifications.ntfyTopic = document.getElementById('ntfy-topic-input').value.trim(); state.notifications.dadTopic = (document.getElementById('ntfy-dad-input')?.value || '').trim(); state.notifications.mumTopic = (document.getElementById('ntfy-mum-input')?.value || '').trim(); state.notifications.webhookUrl = document.getElementById('webhook-url-input').value.trim(); saveState(false); sendPushNotification('Caasi Test Push', 'Push notifications are working!'); AudioEngine.coin(); showToast('Test Push Sent!', 'gold'); return; }
  const calStep = e.target.closest('[data-cal-step]');
  if (calStep) {
    const kind = calStep.getAttribute('data-cal-step'), delta = Number(calStep.getAttribute('data-delta')) || 0;
    const map = { level: ['cal-level-input', 0, 99], points: ['cal-points-input', 0, 999999], quests: ['cal-quests-input', 0, 99999] };
    const [id, mn, mx] = map[kind] || [];
    const inp = id && document.getElementById(id);
    if (inp) { inp.value = Math.max(mn, Math.min(mx, (Number(inp.value) || 0) + delta)); AudioEngine.tap(); }
    return;
  }
  const calZero = e.target.closest('[data-cal-set-zero]');
  if (calZero) {
    const kind = calZero.getAttribute('data-cal-set-zero');
    const inp = document.getElementById(kind === 'points' ? 'cal-points-input' : 'cal-quests-input');
    if (inp) { inp.value = 0; AudioEngine.tap(); }
    return;
  }
  const calPreset = e.target.closest('[data-cal-preset-lv]');
  if (calPreset) {
    const inp = document.getElementById('cal-level-input');
    if (inp) { inp.value = Number(calPreset.getAttribute('data-cal-preset-lv')) || 0; AudioEngine.tap(); }
    return;
  }
  if (e.target.closest('#save-calibration-btn')) {
    const newLv = Math.max(0, Math.min(99, Math.round(Number(document.getElementById('cal-level-input')?.value) || 0)));
    const newPts = Math.max(0, Math.round(Number(document.getElementById('cal-points-input')?.value) || 0));
    const newQuests = Math.max(0, Math.round(Number(document.getElementById('cal-quests-input')?.value) || 0));
    const remXP = (state.profile.masteryXP || 0) % 100;
    state.profile.baseLevel = newLv;
    state.profile.masteryXP = remXP;
    state.profile.currentPoints = newPts;
    state.profile.completedQuests = newQuests;
    state.profile.selectedFormTier = null; state.profile.formTiers = {}; // follow the new level
    state.profile.calibratedAt = Date.now();
    lastRenderedPoints = newPts;
    saveState();
    AudioEngine.coin();
    showToast(activeLang() === 'en' ? `Calibrated: LV.${newLv} · ${newPts} C Coins · ${newQuests} Quests` : `已校准：LV.${newLv} · ${newPts} 积分 · ${newQuests} 个任务`, 'success');
    renderShell();
    return;
  }
  if (e.target.closest('#reset-starter-village-btn')) {
    state.profile.baseLevel = 0;
    state.profile.masteryXP = 0;
    state.profile.currentPoints = 0;
    state.profile.completedQuests = 0;
    state.profile.selectedFormTier = null; state.profile.formTiers = {};
    state.profile.calibratedAt = state.profile.weekResetAt = state.profile.streakResetAt = Date.now();
    lastRenderedPoints = 0;
    saveState(true, false, 'kid_force');
    AudioEngine.submit();
    showToast(activeLang() === 'en' ? 'Reset to LV.0 Starter Village!' : '已归零回到 LV.0 新手村', 'gold');
    renderShell();
    return;
  }
  if (e.target.closest('#reset-week-btn')) { state.profile.weekResetAt = Date.now(); saveState(true, false, 'kid_force'); AudioEngine.submit(); renderShell(); return; }
  if (e.target.closest('#factory-reset-btn')) { state = getDefaultState(); state.mode = 'parent'; saveState(true, true, 'kid_force'); lastRenderedPoints = state.profile.currentPoints; renderShell(); return; }
});

document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'parent-adhoc-form') {
    e.preventDefault();
    const title = document.getElementById('adhoc-title-input').value.trim(), note = document.getElementById('adhoc-note-input').value.trim();
    if (!title) return;
    state.submissions.unshift({ id: 'ADHOC-' + Date.now(), taskId: 'ADHOC', taskTitle: `${title}`, domain: 'adhoc', rarity: 'rare', initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: parentAdhocPoints, parentAdjustment: 0, finalPoints: parentAdhocPoints, parentNote: note || `You helped with: ${title}`, createdAt: new Date().toISOString(), approvedAt: new Date().toISOString() });
    saveState(); AudioEngine.submit(); showToast(`Sent +${parentAdhocPoints} PTS for "${title}"!`, 'gold');
    sendPushNotification('Surprise Ad-hoc Reward!', `You earned +${parentAdhocPoints} PTS for "${title}"!`);
    document.getElementById('adhoc-title-input').value = ''; document.getElementById('adhoc-note-input').value = '';
    renderShell(); return;
  }
  if (e.target && e.target.id === 'change-pin-form') {
    e.preventDefault();
    const newPin = document.getElementById('new-pin-input').value.trim(), q = document.getElementById('recovery-q-input').value.trim(), a = document.getElementById('recovery-a-input').value.trim();
    if (newPin && !/^\d{6}$/.test(newPin)) { AudioEngine.error(); showToast('PIN must be 6 digits', 'warn'); return; }
    if (newPin) state.security.pin = newPin; if (q) state.security.recoveryQuestion = q; if (a) state.security.recoveryAnswer = a;
    saveState(true, false, 'config'); AudioEngine.submit(); document.getElementById('new-pin-input').value = ''; showToast('PIN updated!', 'success');
  }
});

// Independent Per-Role Language Switcher!
function toggleRoleLanguage() {
  if (state.mode === 'parent') state.lang.parent = state.lang.parent === 'en' ? 'zh' : 'en';
  else state.lang.child = state.lang.child === 'en' ? 'zh' : 'en';
  saveState(false);
  AudioEngine.tap();
  renderShell();
}
document.getElementById('sidebar-lang-btn').addEventListener('click', toggleRoleLanguage);
document.getElementById('mobile-lang-btn').addEventListener('click', toggleRoleLanguage);
document.getElementById('sidebar-mode-btn').addEventListener('click', openPinGate);
document.getElementById('mobile-mode-btn').addEventListener('click', openPinGate);
function toggleSound() { AudioEngine.muted = !AudioEngine.muted; if (!AudioEngine.muted) AudioEngine.tap(); renderShell(); }
document.getElementById('sidebar-sound-btn').addEventListener('click', toggleSound);
document.getElementById('mobile-sound-btn').addEventListener('click', toggleSound);

// Interactive Finch Stage: Tap Hero to Jump & Chime, Tap Chest to Claim!
const heroPhrasesEn = ['Let\'s go!', '🚀 Here we go!', '⭐ Ready', 'One more quest!'];
const heroPhrasesZh = ['出发冒险', '🚀 冲呀', '⭐ 准备好了', '再做一个任务'];
document.getElementById('stage-hero-btn').addEventListener('click', () => {
  const av = document.getElementById('stage-hero-avatar');
  const bubble = document.getElementById('hero-speech-bubble');
  av.classList.remove('hero-jump');
  void av.offsetWidth;
  av.classList.add('hero-jump');
  const th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  AudioEngine.play(th.scene ? 'cluck' : 'coin');
  Juice.vibrate(15);
  const list = activeLang() === 'en' ? (th.phrasesEn || heroPhrasesEn) : (th.phrasesZh || heroPhrasesZh);
  bubble.textContent = list[Math.floor(Math.random() * list.length)];
  bubble.classList.remove('hidden');
  setTimeout(() => { av.classList.remove('hero-jump'); }, 500);
  setTimeout(() => { bubble.classList.add('hidden'); }, 1500);
});

document.getElementById('stage-chest-btn').addEventListener('click', () => {
  AudioEngine.tap();
  const hasLoot = Boolean(getPendingGift()) || state.submissions.some(s => s.status === 'approved_unclaimed');
  if (hasLoot) { openNextLootModal(); return; }
  if (!state.profile.silverClaimed && state.profile.weeklyPoints >= 1500) { claimWeeklyChest('silver'); return; }
  if (!state.profile.goldClaimed && state.profile.weeklyPoints >= 2400) { claimWeeklyChest('gold'); return; }
  showToast(activeLang() === 'en' ? 'Earn 1,500 weekly pts to open Silver Chest!' : '本周满 1,500 分就能开启银宝箱哦', 'gold');
});


// Finch ☰ Menu Drawer
function openMenuDrawer() {
  const th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  const lang = activeLang();
  document.getElementById('drawer-theme-icon').textContent = th.emoji;
  document.getElementById('drawer-theme-name').textContent = th.name;
  document.getElementById('drawer-lang-text').textContent = lang === 'en' ? '切换中文' : 'English';
  document.getElementById('drawer-sound-text').textContent = AudioEngine.muted ? T().sfxOff : T().sfxOn;
  document.getElementById('drawer-themes-list').innerHTML = state.profile.unlockedThemes.map(tid => {
    const item = THEMES[tid]; if (!item) return '';
    const act = state.profile.activeTheme === tid;
    return `<button type="button" data-equip-theme="${tid}" class="btn-3d px-3 py-1.5 text-xs font-bold flex items-center gap-1 ${act ? 'btn-gold' : 'btn-white'}"><span>${item.emoji}</span><span>${lang === 'en' ? item.shortEn : item.shortZh}</span></button>`;
  }).join('');
  document.getElementById('menu-drawer-dialog').showModal();
}
document.getElementById('open-menu-drawer-btn').addEventListener('click', () => { AudioEngine.tap(); openMenuDrawer(); });
document.getElementById('drawer-lang-btn').addEventListener('click', () => { toggleRoleLanguage(); openMenuDrawer(); });
document.getElementById('drawer-sound-btn').addEventListener('click', () => { toggleSound(); openMenuDrawer(); });
document.getElementById('drawer-parent-btn').addEventListener('click', () => { document.getElementById('menu-drawer-dialog').close(); openPinGate(); });
document.getElementById('coin-target-anchor').addEventListener('click', () => { AudioEngine.tap(); state.childTab = 'shop'; renderShell(); });

document.getElementById('open-evo-armory-btn')?.addEventListener('click', () => { AudioEngine.tap(); openEvoArmoryModal(); });
document.getElementById('close-evo-armory-btn')?.addEventListener('click', () => { AudioEngine.tap(); document.getElementById('evo-armory-dialog').close(); });
document.getElementById('close-evo-reveal-btn')?.addEventListener('click', () => { AudioEngine.coin(); document.getElementById('evo-reveal-dialog').close(); });
document.getElementById('evo-forms-grid')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-select-evo]'); if (!btn) return;
  const tier = Number(btn.getAttribute('data-select-evo'));
  if (tier >= 1 && tier <= getEvolutionInfo().tier) {
    setChosenTier(tier);
    saveState();
    AudioEngine.coin();
    Juice.vibrate(20);
    renderShell();
    openEvoArmoryModal();
  }
});


if ('serviceWorker' in navigator) {
  // A new service worker alone is no reason to reload: only an older page does (one reload per update, no flicker)
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (typeof isUserInteractingWithUI === 'function' && isUserInteractingWithUI()) return;
    if (window.caasiCheckVersion) window.caasiCheckVersion(true);
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
      reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    }).catch(() => {});
  });
}
// The cover (class "booting", styled in the page head) hides the half-built page. It goes when the current theme,
// its styles, pictures and the live scene are ready, or after a few seconds whatever happens.
window.caasiBooted = async function () {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (ready, ms) => { for (let left = ms; left > 0 && !ready(); left -= 50) await wait(50); };
  const stage = document.querySelector('.finch-stage-bg'), hero = document.querySelector('#stage-hero-avatar img'), th = () => THEMES[document.documentElement.dataset.theme];
  try {
    await Promise.race([window.checkThemes(), wait(2500)]);
    await until(() => getComputedStyle(document.getElementById('hud-title')).display === 'none', 2000);
    if (state.mode === 'child') {
      await until(() => !(th() && th().scene) || stage.matches('.is-live, .is-flat'), 3500);
      await until(() => hero.complete, 800);
    }
  } catch (e) { console.warn('boot', e); }
  await new Promise((r) => { requestAnimationFrame(() => requestAnimationFrame(r)); setTimeout(r, 300); });
  document.documentElement.classList.remove('booting');
};
try {
  renderShell();
  if (getCloudEndpoint()) pullFromCloud(true, false);
} catch (err) {
  console.error('Auto-recovering state:', err);
  state = getDefaultState();
  saveState(false);
  renderShell();
}

// One-Tap Family Pairing Link (?role=kid|parent#pair=<base64url>)
try {
  const hashStr = (window.location.hash || '').replace(/^#/, '');
  const hashParams = new URLSearchParams(hashStr);
  const queryParams = new URLSearchParams(window.location.search);
  const pairToken = hashParams.get('pair') || queryParams.get('pair');
  if (pairToken) {
    const padded = pairToken.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((pairToken.length + 3) % 4);
    const decoded = JSON.parse(decodeURIComponent(escape(atob(padded))));
    if (decoded && typeof decoded.d === 'string' && decoded.d.startsWith('https://') && typeof decoded.c === 'string' && decoded.c.trim()) {
      state.cloudSync.dbUrl = decoded.d.trim();
      state.cloudSync.familyCode = decoded.c.trim();
      if (typeof decoded.n === 'string' && decoded.n.trim()) state.notifications.ntfyTopic = decoded.n.trim();
      saveState(false);
      // Clean sensitive pairing token from address bar while keeping ?role=
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('pair');
      cleanUrl.hash = '';
      if (window.history?.replaceState) window.history.replaceState(null, '', cleanUrl.toString());
      renderShell();
      pullFromCloud(false, true);
      showToast(activeLang() === 'en' ? 'Family Cloud Sync paired!' : '已自动配对家庭云端同步', 'gold');
    }
  }
} catch (e) {}

// URL role shortcut (?role=parent for Parent phone bookmark, ?role=kid for Kid iPad)
try {
  const params = new URLSearchParams(window.location.search);
  const roleParam = params.get('role');
  if (roleParam === 'kid' && state.mode !== 'child') {
    state.mode = 'child';
    saveState(false);
    renderShell();
  } else if (roleParam === 'parent' && state.mode !== 'parent') {
    setTimeout(() => openPinGate(), 260);
  }
} catch (e) {}

// Subtle Top-Right Version Badge: Force PWA Cache Refresh (preserves caasi-assets-v1 images)
document.getElementById('pwa-version-refresh-btn')?.addEventListener('click', async () => {
  AudioEngine.tap();
  showToast(activeLang() === 'en' ? 'Refreshing to latest version...' : '正在强制刷新到最新版本…', 'info');
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => !['caasi-assets-v1', 'caasi-themes-v1'].includes(k)).map(k => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.update().catch(() => {})));
    }
  } catch (e) {}
  const u = new URL(window.location.href);
  u.searchParams.set('_r', String(Date.now()));
  window.location.replace(u.toString());
});
