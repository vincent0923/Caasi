'use strict';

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

const WEEKLY_CHESTS = {
  silver: { need: 1500, bonus: 100, icon: '🥈', name: 'Silver', id: 'L-SC-', coins: 14, buzz: [30, 40, 30, 40, 90] },
  gold: { need: 2400, bonus: 200, icon: '👑', name: 'Gold', id: 'L-GC-', coins: 20, buzz: [40, 40, 40, 40, 110] }
};
function claimWeeklyChest(tier) {
  syncDerivedProgress();
  const c = WEEKLY_CHESTS[tier], p = state.profile, badge = `${c.icon} ${c.name} Chest`;
  if (p[`${tier}Claimed`] || p.weeklyPoints < c.need) return;
  const prevLevel = getLevelInfo().level;
  p[`${tier}Claimed`] = true; p.currentPoints += c.bonus; p.totalXP += c.bonus;
  if (!p.badges.includes(badge)) p.badges.push(badge);
  state.ledger.unshift({ id: c.id + Date.now(), type: 'earn', title: `${c.icon} Weekly ${c.name} Chest!`, points: c.bonus, note: `${c.need.toLocaleString('en')} weekly points reached`, time: new Date().toISOString() });
  saveState(); AudioEngine.fanfare(); Juice.vibrate(c.buzz); Juice.shake(); Juice.confettiBurst(); Juice.coinFountain(c.coins); Juice.floatingScore(`+${c.bonus} ${c.name.toUpperCase()}!`);
  renderShell(); checkEvolutionUnlock(prevLevel);
}
document.getElementById('silver-chest-btn').addEventListener('click', () => claimWeeklyChest('silver'));
document.getElementById('gold-chest-btn').addEventListener('click', () => claimWeeklyChest('gold'));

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
    if (sub) { sub.status = 'approved_unclaimed'; sub.parentAdjustment = adj; sub.finalPoints = finalPts; sub.parentNote = note; sub.approvedAt = new Date().toISOString(); }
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
  document.getElementById('padhoc-equiv').textContent = `≈ $${(parentAdhocPoints / 100).toFixed(0)}`;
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


  const toggleMenu = e.target.closest('[data-toggle-filter-menu]')?.getAttribute('data-toggle-filter-menu');
  if (toggleMenu) { AudioEngine.tap(); state.openFilterMenu = (state.openFilterMenu === toggleMenu ? null : toggleMenu); renderShell(); return; }
  const sFilter = e.target.closest('[data-star-filter]')?.getAttribute('data-star-filter');
  if (sFilter) { AudioEngine.tap(); state.starFilter = sFilter; state.openFilterMenu = null; renderShell(); return; }
  const dFilter = e.target.closest('[data-domain-filter]')?.getAttribute('data-domain-filter');
  if (dFilter) { AudioEngine.tap(); state.domainFilter = dFilter; state.openFilterMenu = null; renderShell(); return; }
  const zFilter = e.target.closest('[data-zone-filter]')?.getAttribute('data-zone-filter');
  if (zFilter) { AudioEngine.tap(); state.zoneFilter = zFilter; state.openFilterMenu = null; renderShell(); return; }
  if (e.target.closest('[data-reset-all-filters]')) { AudioEngine.tap(); state.starFilter = 'all'; state.domainFilter = 'all'; state.zoneFilter = 'all'; state.openFilterMenu = null; renderShell(); return; }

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
function toggleSound() { AudioEngine.muted = !AudioEngine.muted; if (!AudioEngine.muted) AudioEngine.tap(); renderShell(); }
document.getElementById('sidebar-sound-btn').addEventListener('click', toggleSound);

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
  window.renderDrawerRates();
  document.getElementById('menu-drawer-dialog').showModal();
}
document.getElementById('open-menu-drawer-btn').addEventListener('click', () => { AudioEngine.tap(); openMenuDrawer(); });
document.getElementById('drawer-lang-btn').addEventListener('click', () => { toggleRoleLanguage(); openMenuDrawer(); });
document.getElementById('drawer-sound-btn').addEventListener('click', () => { toggleSound(); openMenuDrawer(); });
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
    await until(() => getComputedStyle(document.getElementById('submit-adhoc-wrap')).display === 'none', 2000);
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
