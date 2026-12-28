'use strict';

// ==========================================
// 6. MODALS & INTERACTIONS
// ==========================================
let activeSubmitTaskId = null, isAdhocSubmit = false, tempBeforePhoto = null, tempAfterPhoto = null, selectedHwDay = 4;

function refuseLateClaim(q) {
  AudioEngine.error();
  showToast(`⏰ ${taskTitle(q)}: ${getCountdownText(q.deadlineType)}`, 'warn');
}
let activeRescue = '';
function openSubmitModal(taskId, adhoc = false, rescue = '') {
  activeRescue = rescue; // the id of what the UFO took, if this task is done to free it
  document.getElementById('submit-rescue').innerHTML = rescue ? rescuePic(rescue) : '';
  const t = T(), lang = activeLang();
  isAdhocSubmit = adhoc; activeSubmitTaskId = taskId; tempBeforePhoto = null; tempAfterPhoto = null;

  document.getElementById('submit-adhoc-wrap').classList.toggle('hidden', !adhoc);
  document.getElementById('submit-adhoc-title').value = '';
  document.getElementById('submit-child-note').value = '';
  document.getElementById('submit-adhoc-label').textContent = '';
  document.getElementById('submit-adhoc-title').placeholder = lang === 'en' ? 'e.g. Swept the garden for Mum' : '例如：帮妈妈扫了花园...';
  document.getElementById('submit-subitems-label').textContent = '☑️';
  document.getElementById('submit-photos-label').textContent = '📷';
  document.getElementById('submit-note-label').textContent = '💬 👩‍🦰👨';
  document.getElementById('submit-child-note').placeholder = lang === 'en' ? 'e.g. Everything is super clean!' : '例如：全部扫得干干净净啦';
  document.getElementById('submit-base-label').textContent = '🎁';
  document.getElementById('submit-parent-hint').textContent = '';
  document.getElementById('confirm-submit-text').textContent = t.sendToParents;

  const chips = lang === 'en' ? ['Swept the garden for Mum', 'Brought in parcels', 'Set the dinner table'] : ['帮妈妈打扫花园', '帮忙拿快递', '帮忙摆碗筷'];
  document.getElementById('submit-adhoc-chips').innerHTML = chips.map(c => `<button type="button" data-adhoc-fill="${c}" class="text-xs font-bold px-2.5 py-1 rounded-full surface-alt border">${c}</button>`).join('');

  if (adhoc) {
    document.getElementById('submit-task-badge').textContent = '';
    document.getElementById('submit-dialog-title').textContent = lang === 'en' ? '✋ I helped too!' : '✋ 我还帮了忙';
    const descElA = document.getElementById('submit-task-desc');
    if (descElA) { descElA.classList.add('hidden'); descElA.textContent = ''; }
    document.getElementById('submit-base-pts').textContent = '👩‍🦰👨 ❓';
    document.getElementById('submit-anti-gaming-tip').classList.add('hidden');
    document.getElementById('submit-hw-wrap').classList.add('hidden');
    document.getElementById('submit-subitems-wrap').classList.add('hidden');
    document.getElementById('submit-photos-wrap').classList.remove('hidden');
    document.getElementById('submit-photo-policy-badge').textContent = t.photoOpt;
  } else {
    const q = state.tasks.find(x => x.id === taskId); if (!q) return;
    const zMeta = getZoneMeta(q.zone);
    const dlText = getDeadlineWindow(q.deadlineType) ? ` · ⏰ ${getCountdownText(q.deadlineType)}` : '';
    document.getElementById('submit-task-badge').textContent = `${q.zone === '' ? '' : zMeta.label}${dlText}`.replace(/^ · /, '');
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
      const today = familyDate().getDay();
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
      document.getElementById('submit-base-pts').innerHTML = `${getHomeworkTier(selectedHwDay).pts} ${cCoinImg('w-5 h-5')}`;
    } else {
      hwWrap.classList.add('hidden');
      document.getElementById('submit-base-pts').innerHTML = `${getLiveTaskPoints(q)} ${cCoinImg('w-5 h-5')}`;
    }
    const tipEl = document.getElementById('submit-anti-gaming-tip');
    const repeatNote = getRepeatNote(q);
    tipEl.textContent = `🔁 ${repeatNote}`;
    tipEl.classList.toggle('hidden', !repeatNote);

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
  drawIcons();
  // Photos and words are extra, unless this quest needs a photo
  const more = document.getElementById('submit-more');
  more.open = !adhoc && state.tasks.find((x) => x.id === taskId)?.photoPolicy === 'required';
  document.getElementById('submit-more-label').textContent = '📷 💬';
  document.getElementById('submit-dialog').showModal();
}

document.getElementById('photo-before-input').addEventListener('change', async (e) => { const f = e.target.files?.[0]; if (!f) return; tempBeforePhoto = await compressImageFile(f); document.getElementById('photo-before-preview').innerHTML = `<img src="${tempBeforePhoto}" alt="Before" class="w-full h-full object-cover">`; });
document.getElementById('photo-after-input').addEventListener('change', async (e) => { const f = e.target.files?.[0]; if (!f) return; tempAfterPhoto = await compressImageFile(f); document.getElementById('photo-after-preview').innerHTML = `<img src="${tempAfterPhoto}" alt="After" class="w-full h-full object-cover">`; });

document.getElementById('confirm-submit-btn').addEventListener('click', () => {
  const childNote = document.getElementById('submit-child-note').value.trim();
  if (isAdhocSubmit) {
    const customTitle = document.getElementById('submit-adhoc-title').value.trim();
    if (!customTitle) { AudioEngine.error(); showToast(activeLang() === 'en' ? 'Please describe what you did!' : '请填写你做了什么事哦', 'warn'); return; }
    state.submissions.unshift({ id: uid('SUB-'), taskId: 'ADHOC', taskTitle: `${customTitle}`, domain: 'adhoc', initiatedBy: 'child', status: 'pending', basePoints: 200, parentAdjustment: 0, finalPoints: 200, childNote, checkedSubItems: [], beforePhoto: tempBeforePhoto, afterPhoto: tempAfterPhoto, parentNote: '', createdAt: stamp() });
    saveState(); document.getElementById('submit-dialog').close(); Juice.sendOff(['✋']);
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
  state.submissions.unshift({ id: uid('SUB-'), ...(activeRescue ? { rescue: activeRescue } : {}), taskId: q.id, taskTitle: subTitle, domain: q.domain, initiatedBy: 'child', status: 'pending', basePoints: subPts, parentAdjustment: 0, finalPoints: subPts, childNote, checkedSubItems: checkedSubs, beforePhoto: tempBeforePhoto, afterPhoto: tempAfterPhoto, parentNote: '', createdAt: stamp() });
  saveState(); document.getElementById('submit-dialog').close(); Juice.sendOff([q.icon || '⭐']);
  sendPushNotification('Caasi Approval Needed!', `Kid finished "${q.titleEn || q.title}" (${subPts} pts)`);
  renderShell();
});

// Loot Claim
let activeLootId = null;
// The same dialog shows approved rewards and free gift themes
let activeGiftId = null, activePrizeId = null;
function setLootDialogMode(giftId, prizeId = null) {
  activeGiftId = giftId; activePrizeId = prizeId;
  document.getElementById('loot-pts-value').parentElement.parentElement.classList.toggle('hidden', Boolean(giftId || prizeId));
  const img = document.querySelector('#loot-dialog img');
  if (giftId) img.removeAttribute('data-asset'); else img.setAttribute('data-asset', 'prop_chest');
  img.src = giftId ? getActiveHeroForm(giftId).img : ((THEMES[state.profile.activeTheme] || {}).chestImg || ASSET_URI('prop_chest'));
}
function openGift(th) {
  const en = activeLang() === 'en';
  setLootDialogMode(th.id);
  document.getElementById('loot-emoji').textContent = '🎁';
  document.getElementById('loot-source-tag').textContent = '';
  document.getElementById('loot-dialog-title').textContent = '';
  document.getElementById('loot-parent-note').classList.add('hidden');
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
/** From the UFO: the chest does not tell what is inside */
function openPrize(box) {
  setLootDialogMode(null, box.id);
  document.getElementById('loot-emoji').textContent = '❓';
  document.getElementById('loot-source-tag').textContent = '🛸';
  document.getElementById('loot-dialog-title').textContent = '';
  document.getElementById('loot-parent-note').classList.add('hidden');
  document.getElementById('claim-loot-confirm-btn').textContent = activeLang() === 'en' ? '🎁 OPEN!' : '🎁 打开！';
  document.getElementById('loot-dialog').showModal();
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
  const box = pendingPrizes()[0];
  if (box) { openPrize(box); return; }
  const loot = state.submissions.find(s => s.status === 'approved_unclaimed'); if (!loot) return;
  const lang = activeLang(), th = THEMES[state.profile.activeTheme] || THEMES.nintendo;
  activeLootId = loot.id;
  setLootDialogMode(null);
  document.getElementById('loot-emoji').textContent = (state.tasks.find((q) => q.id === loot.taskId) || {}).icon || '🎁';
  document.getElementById('loot-source-tag').textContent = loot.initiatedBy === 'parent' ? '👩‍🦰👨 🎁' : '👩‍🦰👨 ✅';
  document.getElementById('loot-dialog-title').textContent = loot.parentNote ? loot.taskTitle : ''; // our own praise names the task already
  document.getElementById('loot-parent-note').classList.remove('hidden');
  document.getElementById('loot-parent-note').textContent = loot.parentNote ? `“${loot.parentNote}”` : whatWentWell(loot);
  const shown = document.getElementById('loot-pts-value');
  shown.textContent = `+${loot.finalPoints}`;
  document.getElementById('claim-loot-confirm-btn').textContent = T().claimCoins;
  const adj = loot.parentAdjustment || 0;
  document.getElementById('loot-adj-text').textContent = adj > 0 ? `👩‍🦰👨 +${adj}` : (adj < 0 ? `👩‍🦰👨 ${adj}` : '');
  document.getElementById('loot-dialog').showModal();
}
document.getElementById('claim-loot-confirm-btn').addEventListener('click', () => {
  if (activeGiftId) { claimGift(THEMES[activeGiftId]); return; }
  if (activePrizeId) { claimPrize(activePrizeId); return; }
  const loot = state.submissions.find(s => s.id === activeLootId); if (!loot) return;
  loot.status = 'claimed';
  loot.claimedAt = stamp();
  const prevLevel = getLevelInfo().level;
  const masteryGain = getMasteryGain(loot);
  state.profile.currentPoints += loot.finalPoints;
  state.profile.totalXP = (state.profile.totalXP || 0) + loot.finalPoints;
  state.profile.completedQuests = (state.profile.completedQuests || 0) + 1;
  state.profile.masteryXP = (state.profile.masteryXP || 0) + masteryGain;
  if ((loot.taskId.startsWith('UPK-') || loot.taskId.startsWith('LEG-')) && !state.profile.badges.includes('👑 Habit Legend')) state.profile.badges.push('👑 Habit Legend');
  state.ledger.unshift({ id: `L-${loot.id}`, type: 'earn', title: loot.taskTitle, points: loot.finalPoints, note: loot.parentNote || 'Approved', time: stamp() });
  saveState(); document.getElementById('loot-dialog').close();
  AudioEngine.coin(); setTimeout(() => AudioEngine.fanfare(), 210);
  Juice.vibrate([30, 40, 30, 40, 90]); Juice.celebrate((state.tasks.find((q) => q.id === loot.taskId) || {}).icon || '🎁', `${loot.taskTitle} · +${loot.finalPoints}`); Juice.coinFountain(16);
  renderShell();
  checkEvolutionUnlock(prevLevel);
  openNextSoon();
});
/** The next chest opens by itself */
function openNextSoon(wait = 2300) {
  if (pendingPrizes().length || state.submissions.some((s) => s.status === 'approved_unclaimed')) setTimeout(() => { if (state.mode === 'child' && !document.querySelector('dialog[open]')) openNextLootModal(); }, wait);
}

/** Buys a theme. Reached only through the question in askBuyTheme() (caasi-kid.js). */
function buyThemeNow(buyTheme) {
  const th = THEMES[buyTheme];
  if (state.profile.unlockedThemes.includes(buyTheme) || state.profile.currentPoints < th.cost) return;
  state.profile.currentPoints -= th.cost; state.profile.unlockedThemes.push(buyTheme); state.profile.activeTheme = buyTheme;
  if (!state.profile.badges.includes(`${th.emoji} ${th.shortEn}`)) state.profile.badges.push(`${th.emoji} ${th.shortEn}`);
  state.ledger.unshift({ id: `L-THM-${th.id}`, type: 'spend', title: `Unlocked Theme: ${th.name}`, points: -th.cost, note: 'Switch anytime!', time: stamp() });
  saveState(); applyTheme(buyTheme); AudioEngine.fanfare(); Juice.vibrate([30, 40, 30, 40, 90]); Juice.shake(); Juice.confettiBurst(); Juice.floatingScore(`${th.emoji} UNLOCKED!`);
  showToast(`Unlocked ${th.name}!`, 'gold'); renderShell();
}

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
  if (sub) { sub.status = 'rejected'; sub.rejectedAt = stamp(); sub.parentNote = document.getElementById('approve-parent-note').value.trim(); }
  saveState(); document.getElementById('approve-dialog').close(); renderShell();
});
document.getElementById('confirm-approve-btn').addEventListener('click', () => {
  if (!activeApproveContext) return;
  const note = document.getElementById('approve-parent-note').value.trim(), finalPts = activeApproveContext.currentPoints, adj = finalPts - activeApproveContext.basePoints;
  if (activeApproveContext.mode === 'submission') {
    const sub = state.submissions.find(s => s.id === activeApproveContext.submissionId);
    if (sub) { sub.status = 'approved_unclaimed'; sub.parentAdjustment = adj; sub.finalPoints = finalPts; sub.parentNote = note; sub.approvedAt = stamp(); }
  } else {
    state.submissions.unshift({ id: uid('AWD-'), taskId: activeApproveContext.taskId, taskTitle: activeApproveContext.taskTitle, initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: activeApproveContext.basePoints, parentAdjustment: adj, finalPoints: finalPts, parentNote: note, createdAt: stamp(), approvedAt: stamp() });
  }
  saveState(); document.getElementById('approve-dialog').close(); AudioEngine.submit();
  showToast(`+${finalPts} PTS Loot Box sent!`, 'gold');
  sendPushNotification('🎁 Caasi Reward Ready', `You earned +${finalPts} PTS! Open Caasi to claim!`);
  renderShell();
});

// Task Editor
// The parent picks a standard emoji of the phone; the icon font of each theme draws the same one in its own style.
// After adding one here run tools/theme-art/icons/icons.py. [category it belongs to, sign, Chinese, English, icons]
const TASK_ICONS = [
  ['active', '🏃', '运动', 'Sport', '⚽ 🏀 🏐 🏓 🏸 🎾 🏈 🏉 ⚾ 🥎 🏏 🏑 🏒 🥍 ⛳ 🎳 🥏 🏹 🏊 🤽 🤿 🥽 🏄 🚣 🛶 ⛵ 🚲 🚴 🛴 🛹 🛼 ⛸️ ⛷️ 🏂 🛷 🥋 🥊 🤺 🤼 🤸 🧘 💪 🏋️ 🧗 🏇 🤾 🏃 🚶 🥾 💃 🕺 🩰 🤹 🛝 🪁 🪀 🎣 🏕️ 🥅 🥇 🏅 🏟️ 🎽'],
  ['study', '📚', '学习', 'Learning', '📚 📖 📕 📓 📒 ✏️ 🖊️ 🖍️ 📝 ✍️ 📐 📏 ✂️ 🧮 🔢 ➕ 🔤 🀄 🗣️ 👂 🔬 🧪 🔭 🧲 🧬 🌍 🗺️ 🧭 🏛️ 🦖 🪐 🚀 💡 🧠 🧩 ♟️ 🎲 💻 ⌨️ 🖥️ 🤖 📱 📅 📰 🎓 🎒 🏫 🚌 🐵'],
  ['study', '🎨', '音乐和手工', 'Music & craft', '🎹 🎻 🎸 🥁 🎺 🎷 🪕 🪗 🎤 🎧 🎵 🎼 🔔 🎨 🖌️ 🖼️ 🎭 🎬 📷 🧶 🧵 🪡 🪢 🏺 🧱 🪄 🎪 📽️'],
  ['housekeeping', '🧹', '家务', 'Chores', '🧹 🧺 🧽 🧼 🧴 🧻 🪣 🗑️ ♻️ 🛏️ 🧸 👕 👔 👖 👗 🧦 👟 🧥 🍽️ 🥣 🥄 🍴 🥢 🍳 ☕ 🧊 🛒 🛍️ 📦 📬 🧳 🚪 🪟 🪑 🛋️ 🚽 🛁 🔌 🔋 🔧 🔨 🪛 🧰 🪜 🔑 🚗 🚙 🧯'],
  ['housekeeping', '🪴', '花园和宠物', 'Garden & pets', '🪴 🌱 🌿 🍂 🍃 🌳 🌲 🌵 🌷 🌻 🌹 🌾 🍄 💦 🐶 🐱 🐰 🐹 🐠 🐟 🐢 🦎 🐦 🦜 🐔 🐣 🐴 🐮 🐷 🐑 🐝 🦋 🐞 🐌 🦴 🐾'],
  ['health', '🍎', '吃饭', 'Eating', '🥛 💧 🥤 🧃 🍵 🍚 🍙 🍜 🍝 🥟 🍞 🥐 🥖 🥪 🌮 🍕 🍔 🥗 🍱 🍲 🥚 🍗 🥩 🍤 🧀 🥦 🥕 🌽 🍅 🥒 🥬 🥔 🍆 🫑 🧅 🫘 🍎 🍏 🍐 🍊 🍋 🍌 🍉 🍇 🍓 🫐 🍒 🍑 🥭 🍍 🥝 🥑 🥜 🍯 🍦 🍪 🍰 🍫'],
  ['active', '🌙', '作息和卫生', 'Sleep & care', '😴 🛌 🌙 ⭐ ⏰ 🌅 ☀️ 🪥 🦷 🚿 🛀 🙌 👐 🤧 😷 💊 🩹 🌡️ 🩺 👓 🧢 🧣 🧤 ☂️ 👙 💇 💅 ⏱️ ⌛ 📵 🙅'],
  ['', '❤️', '其他', 'More', '🌟 ❤️ 🎁 🏆 🎯 🤝 🤗 🫶 👍 👏 🙏 😊 😄 😎 🤫 💬 📞 💌 👶 👧 👦 👵 👴 👩 👨 🎂 🎈 🎉 🎄 🎃 🧧 🏮 ✈️ 🚆 ⛺ 🏖️ 🎮 🕹️ 📺 💰 🗝️ 🌈 ⛄ 🔥 ⚡ ✅ 🚦 🛟']
];
function showTaskIcon(icon) {
  document.getElementById('edit-task-icon').value = icon;
  document.getElementById('edit-task-icon-shown').textContent = icon || '⭐';
}
/** Opens the list on the group that fits the category of the task, or on the one of the icon it has */
function openIconList() {
  const domain = document.getElementById('edit-task-domain').value, now = document.getElementById('edit-task-icon').value, en = activeLang() === 'en', box = document.getElementById('edit-task-icon-groups');
  const start = Math.max(0, TASK_ICONS.findIndex((g) => (now && now !== '⭐' ? g[4].split(' ').includes(now) : g[0] === domain)));
  document.getElementById('icon-tabs').innerHTML = TASK_ICONS.map(([, sign, zh, eng], i) => `<button type="button" data-icon-group="${i}" aria-pressed="${i === start}"><b>${sign}</b>${en ? eng : zh}</button>`).join('');
  box.innerHTML = TASK_ICONS.map(([, , zh, eng, icons], i) => `<section id="icon-group-${i}"><h4 class="text-xs font-bold text-muted mb-1">${en ? eng : zh}</h4><div class="icon-grid">${icons.split(' ').map((x) => `<button type="button" data-pick-icon="${x}" aria-pressed="${x === now}">${x}</button>`).join('')}</div></section>`).join('');
  document.getElementById('icon-dialog').showModal();
  showIconGroup(start);
}
function showIconGroup(i) {
  const box = document.getElementById('edit-task-icon-groups');
  box.scrollTop = document.getElementById(`icon-group-${i}`).offsetTop - box.offsetTop;
  markIconGroup(i);
}
function markIconGroup(i) {
  document.querySelectorAll('[data-icon-group]').forEach((b) => {
    const on = Number(b.dataset.iconGroup) === i; if ((b.getAttribute('aria-pressed') === 'true') === on && !on) return;
    b.setAttribute('aria-pressed', String(on));
    if (on) { const row = b.parentElement; row.scrollLeft = b.offsetLeft - row.offsetLeft - (row.clientWidth - b.offsetWidth) / 2; }
  });
}
document.getElementById('edit-task-icon-btn').addEventListener('click', () => { AudioEngine.tap(); openIconList(); });
document.getElementById('icon-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-icon-group]'); if (b) { AudioEngine.tap(); showIconGroup(Number(b.dataset.iconGroup)); } });
document.getElementById('edit-task-icon-groups').addEventListener('scroll', (e) => {
  const box = e.currentTarget, parts = [...box.children], end = box.scrollTop + box.clientHeight >= box.scrollHeight - 2;
  const on = Number(document.querySelector('[data-icon-group][aria-pressed="true"]')?.dataset.iconGroup), shown = parts.filter((p) => p.offsetTop - box.offsetTop <= box.scrollTop + 8).length - 1;
  if (shown !== on && !(end && on > shown)) markIconGroup(Math.max(0, shown)); // the last groups may be too short to reach the top
});
document.getElementById('edit-task-icon').addEventListener('input', (e) => { document.getElementById('edit-task-icon-shown').textContent = e.target.value.trim() || '⭐'; });
document.getElementById('edit-task-icon-groups').addEventListener('click', (e) => {
  const icon = e.target.closest('[data-pick-icon]')?.dataset.pickIcon;
  if (icon) { AudioEngine.tap(); showTaskIcon(icon); document.getElementById('icon-dialog').close(); }
});
const capToKey = (c) => (c.period === 'none' || !(c.max > 0) ? 'none' : [c.period, c.max, ...(c.period === 'days' ? [c.intervalDays || 3] : [])].join(':'));
const keyToCap = (k) => { const [period, max, days] = k.split(':'); return period === 'days' ? { period, intervalDays: Number(days), max: Number(max) } : { period, max: Number(max) || 0 }; };
/** The usual limits, the one the task has, and "other" */
function setCapChoice(cap) {
  const el = document.getElementById('edit-task-cap'), now = capToKey(cap), en = activeLang() === 'en';
  el.innerHTML = [...new Set(['none', 'day:1', 'day:2', 'days:1:3', 'week:1', 'week:2', now])].map((k) => `<option value="${k}">${formatCapLabel(keyToCap(k), activeLang())}</option>`).join('') + `<option value="other">${en ? 'Other…' : '其他…'}</option>`;
  el.value = el.dataset.now = now;
}
document.getElementById('edit-task-cap').addEventListener('change', (e) => {
  const el = e.currentTarget;
  if (el.value !== 'other') { el.dataset.now = el.value; return; }
  el.value = el.dataset.now; // stays if the small window is closed
  openCustomCapModal(keyToCap(el.dataset.now), setCapChoice);
});
function openTaskEditor(taskId = null) {
  const q = taskId ? state.tasks.find(x => x.id === taskId) : null;
  document.getElementById('edit-task-id').value = q ? q.id : '';
  document.getElementById('edit-task-delete').classList.toggle('hidden', !q);
  document.getElementById('edit-task-title-en').value = q ? (q.titleEn || q.title) : '';
  document.getElementById('edit-task-title').value = q ? (q.title || '') : '';
  showTaskIcon((q && q.icon) || '⭐');
  document.getElementById('edit-task-desc').value = q ? (q.desc || '') : '';
  document.getElementById('edit-task-desc-en').value = q ? (q.descEn || '') : '';
  document.getElementById('edit-task-domain').value = q ? (q.domain || 'housekeeping') : 'housekeeping';
  const zEl = document.getElementById('edit-task-zone'); if (zEl) zEl.value = q ? (q.zone ?? 'kid_room') : '';
  document.getElementById('edit-task-points').value = q ? q.basePoints : 200;
  document.getElementById('edit-task-dl').innerHTML = DEADLINES.map(([id]) => `<option value="${id}">${deadlineLabel(id)}</option>`).join('');
  document.getElementById('edit-task-dl').value = q && getDeadlineWindow(q.deadlineType) ? q.deadlineType : 'none';
  document.getElementById('edit-task-photo').value = q ? q.photoPolicy : 'optional';
  setCapChoice(q ? getTaskCap(q) : { period: 'day', max: 1 });
  document.getElementById('edit-task-critical').checked = Boolean(q && q.critical);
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
  const zone = document.getElementById('edit-task-zone')?.value ?? '';
  const basePoints = Math.max(25, Math.round((parseInt(document.getElementById('edit-task-points').value, 10) || 100) / 25) * 25);
  const deadlineType = document.getElementById('edit-task-dl').value;
  const photoPolicy = document.getElementById('edit-task-photo').value;
  const cap = keyToCap(document.getElementById('edit-task-cap').value), critical = document.getElementById('edit-task-critical').checked;
  if (id) { const ex = state.tasks.find(x => x.id === id); if (ex) Object.assign(ex, ex.zone !== zone ? { zones: [zone] } : {}, { titleEn, title, icon, desc, descEn, domain, zone, basePoints, deadlineType, photoPolicy, cap, critical }); }
  else state.tasks.unshift({ id: uid('CST-'), addedAt: familyNow(), titleEn, title, icon, desc, descEn, domain, zone, basePoints, deadlineType, photoPolicy, cap, critical, enabled: true });
  saveState(true, false, 'config'); document.getElementById('task-editor-dialog').close(); AudioEngine.submit(); showToast('Quest Saved', 'success'); renderShell();
});

// ==========================================
// 7. GLOBAL DELEGATED EVENTS
// ==========================================

// The extra award steps react on touch, not on release, for quick taps
document.addEventListener('pointerdown', (e) => {
  const step = e.target.closest('#padhoc-minus') ? -100 : e.target.closest('#padhoc-plus') ? 100 : 0;
  if (!step) return;
  e.preventDefault();
  parentAdhocPoints = Math.max(100, parentAdhocPoints + step);
  AudioEngine.tap();
  document.getElementById('padhoc-pts-display').textContent = parentAdhocPoints;
  document.getElementById('padhoc-equiv').textContent = coinsBuy(parentAdhocPoints);
});

document.addEventListener('click', (e) => {
  const hwDayAttr = e.target.closest('[data-hw-day]')?.getAttribute('data-hw-day');
  if (hwDayAttr) {
    selectedHwDay = parseInt(hwDayAttr, 10);
    AudioEngine.tap();
    const tr = getHomeworkTier(selectedHwDay);
    document.getElementById('submit-base-pts').innerHTML = `${tr.pts} ${cCoinImg('w-5 h-5')}`;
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
  if (e.target.closest('[data-child-history-more]')) { AudioEngine.tap(); window.__childHistoryLimit = (window.__childHistoryLimit || 30) + 30; renderShell(); return; }

  const navTab = e.target.closest('[data-nav-tab]')?.getAttribute('data-nav-tab');
  if (navTab) { AudioEngine.tap(); if (state.mode === 'child') state.childTab = navTab; else state.parentTab = navTab; saveState(false); renderShell(); return; }


  const toggleMenu = e.target.closest('[data-toggle-filter-menu]')?.getAttribute('data-toggle-filter-menu');
  if (toggleMenu) { AudioEngine.tap(); state.openFilterMenu = (state.openFilterMenu === toggleMenu ? null : toggleMenu); renderShell(); return; }
  const dFilter = e.target.closest('[data-domain-filter]')?.getAttribute('data-domain-filter');
  if (dFilter) { AudioEngine.tap(); state.domainFilter = dFilter; state.openFilterMenu = null; renderShell(); return; }
  const zFilter = e.target.closest('[data-zone-filter]')?.getAttribute('data-zone-filter');
  if (zFilter) { AudioEngine.tap(); state.zoneFilter = zFilter; state.openFilterMenu = null; renderShell(); return; }
  if (e.target.closest('[data-reset-all-filters]')) { AudioEngine.tap(); state.domainFilter = 'all'; state.zoneFilter = 'all'; state.openFilterMenu = null; renderShell(); return; }

  const praise = e.target.closest('[data-praise]')?.getAttribute('data-praise');
  if (praise) { document.getElementById('approve-parent-note').value = praise; AudioEngine.tap(); return; }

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
    renderShell(); return;
  }
  const buyTheme = e.target.closest('[data-buy-theme]')?.getAttribute('data-buy-theme');
  if (buyTheme && THEMES[buyTheme]) { askBuyTheme(buyTheme); return; }

  const submitTaskId = e.target.closest('[data-open-submit]')?.getAttribute('data-open-submit');
  if (submitTaskId) { AudioEngine.tap(); Juice.vibrate(15); openSubmitModal(submitTaskId, false); return; }

  const approveSubId = e.target.closest('[data-open-approve]')?.getAttribute('data-open-approve');
  if (approveSubId) { AudioEngine.tap(); openApproveModalForSubmission(approveSubId); return; }
  const awardTaskId = e.target.closest('[data-quick-award]')?.getAttribute('data-quick-award');
  if (awardTaskId) { AudioEngine.tap(); openQuickAwardModal(awardTaskId); return; }

  if (e.target.closest('#add-new-task-btn')) { AudioEngine.tap(); openTaskEditor(null); return; }
  const editTaskId = e.target.closest('[data-edit-task]')?.getAttribute('data-edit-task');
  if (editTaskId) { AudioEngine.tap(); openTaskEditor(editTaskId); return; }
  const toggleTaskId = e.target.closest('[data-toggle-task]')?.getAttribute('data-toggle-task');
  if (toggleTaskId) { const q = state.tasks.find(x => x.id === toggleTaskId); if (q) { q.enabled = !q.enabled; saveState(true, false, 'config'); AudioEngine.tap(); renderShell(); } return; }

  const approveSpendId = e.target.closest('[data-approve-spend]')?.getAttribute('data-approve-spend');
  if (approveSpendId) {
    const r = state.redemptions.find(x => x.id === approveSpendId && (x.status === 'pending_approval' || x.status === 'pending_fulfill'));
    if (r) {
      r.status = 'fulfilled';
      r.approvedAt = stamp();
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
          id: `L-REJ-${r.id}`,
          type: 'earn',
          title: `↩ ${activeLang() === 'en' ? 'Refunded:' : '申请未通过退分：'} ${r.rewardAmount}`,
          points: refund,
          note: activeLang() === 'en' ? 'Returned by parents' : '爸妈不同意，积分已退还',
          time: stamp()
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
  if (e.target.closest('#enable-browser-notif-btn')) {
    if (!('Notification' in window)) { showToast('Install to Home Screen to enable push', 'warn'); return; }
    Notification.requestPermission().then(perm => { state.notifications.browserEnabled = (perm === 'granted'); saveState(false); renderShell(); });
    return;
  }
  if (e.target.closest('#save-notif-btn')) { state.notifications.ntfyTopic = document.getElementById('ntfy-topic-input').value.trim(); state.notifications.webhookUrl = document.getElementById('webhook-url-input').value.trim(); saveState(false); AudioEngine.submit(); showToast('Push settings saved!', 'success'); return; }
  if (e.target.closest('#test-notif-btn')) { state.notifications.ntfyTopic = document.getElementById('ntfy-topic-input').value.trim(); state.notifications.webhookUrl = document.getElementById('webhook-url-input').value.trim(); saveState(false); sendPushNotification('Caasi Test Push', 'Push notifications are working!'); AudioEngine.coin(); showToast('Test Push Sent!', 'gold'); return; }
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
    state.profile.calibratedAt = nextTime(state.profile.calibratedAt);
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
    state.profile.calibratedAt = state.profile.weekResetAt = nextTime(state.profile.calibratedAt);
    lastRenderedPoints = 0;
    saveState(true);
    AudioEngine.submit();
    showToast(activeLang() === 'en' ? 'Reset to LV.0 Starter Village!' : '已归零回到 LV.0 新手村', 'gold');
    renderShell();
    return;
  }
  if (e.target.closest('#reset-week-btn')) { state.profile.weekResetAt = nextTime(state.profile.weekResetAt); saveState(true); AudioEngine.submit(); renderShell(); return; }
  if (e.target.closest('#factory-reset-btn')) { state = getDefaultState(); state.mode = 'parent'; saveState(true, true, 'kid_force'); lastRenderedPoints = state.profile.currentPoints; renderShell(); return; }
});

document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'parent-adhoc-form') {
    e.preventDefault();
    const title = document.getElementById('adhoc-title-input').value.trim(), note = document.getElementById('adhoc-note-input').value.trim();
    if (!title) return;
    state.submissions.unshift({ id: uid('ADHOC-'), taskId: 'ADHOC', taskTitle: `${title}`, domain: 'adhoc', initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: parentAdhocPoints, parentAdjustment: 0, finalPoints: parentAdhocPoints, parentNote: note || `You helped with: ${title}`, createdAt: stamp(), approvedAt: stamp() });
    saveState(); AudioEngine.submit(); showToast(`Sent +${parentAdhocPoints} PTS for "${title}"!`, 'gold');
    sendPushNotification('Surprise Ad-hoc Reward!', `You earned +${parentAdhocPoints} PTS for "${title}"!`);
    document.getElementById('adhoc-title-input').value = ''; document.getElementById('adhoc-note-input').value = '';
    renderShell(); return;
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
document.getElementById('kid-lang-btn').addEventListener('click', toggleRoleLanguage);

// Interactive Finch Stage: Tap Hero to Jump & Chime, Tap Chest to Claim!
// Kids tap like a machine gun: every tap rings softly, but a new move starts only when the last one is over
const stageBusy = {};
function stageOnce(what, ms) { const now = performance.now(); if (now < (stageBusy[what] || 0)) return false; stageBusy[what] = now + ms; return true; }
document.querySelector('.finch-stage-bg').addEventListener('click', (e) => { if (!e.target.closest('.ufo-actor')) AudioEngine.tick(); }, true);
document.getElementById('stage-hero-btn').addEventListener('click', (e) => {
  if (!stageOnce('hero', 1500)) { e.stopImmediatePropagation(); return; } // also keeps the live scene quiet (caasi-keeper.js)
  const av = document.getElementById('stage-hero-avatar');
  av.classList.remove('hero-jump');
  void av.offsetWidth;
  av.classList.add('hero-jump');
  Juice.vibrate(15);
  setTimeout(() => { av.classList.remove('hero-jump'); }, 500);
});

document.getElementById('stage-chest-btn').addEventListener('click', (e) => {
  const hasLoot = Boolean(getPendingGift()) || pendingPrizes().length > 0 || state.submissions.some(s => s.status === 'approved_unclaimed');
  if (hasLoot) { openChestSlowly(e.currentTarget); return; }
  if (stageOnce('chest', 700)) AudioEngine.tap(); // nothing inside
});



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
// The cover (caasi-boot.js) hides the half-built page. It goes as soon as the page is drawn. Themes and the family's data
// are looked up behind it, and the farm shows its own egg until it is ready. Only the very first start has to wait for a theme.
window.caasiBooted = async function () {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  try { if (Object.keys(THEMES).length < 2) await Promise.race([window.checkThemes(), wait(4000)]); } catch (e) { console.warn('boot', e); }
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
/** { d: database, c: family code, n: ntfy topic } from the token of a pairing link, or null */
function readPairToken(token) {
  try {
    const padded = token.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((token.length + 3) % 4), x = JSON.parse(decodeURIComponent(escape(atob(padded))));
    return x && typeof x.d === 'string' && x.d.startsWith('https://') && typeof x.c === 'string' && x.c.trim() ? x : null;
  } catch (e) { return null; }
}
try {
  const hashStr = (window.location.hash || '').replace(/^#/, '');
  const hashParams = new URLSearchParams(hashStr);
  const queryParams = new URLSearchParams(window.location.search);
  const pairToken = hashParams.get('pair') || queryParams.get('pair');
  if (pairToken) {
    const decoded = readPairToken(pairToken);
    if (decoded) {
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
