'use strict';

window.__CAASI_ASSETS__ = window.__CAASI_ASSETS__ || {};
function ASSET_URI(k) { return (window.__CAASI_ASSETS__ && window.__CAASI_ASSETS__[k]) || ''; }
function hydrateStaticAssets() {
  const a = window.__CAASI_ASSETS__ || {};
  document.querySelectorAll('[data-asset]').forEach(el => {
    const k = el.getAttribute('data-asset');
    if (k && a[k]) el.src = a[k];
  });
  document.querySelectorAll('[data-bg-asset]').forEach(el => {
    const k = el.getAttribute('data-bg-asset');
    if (k && a[k]) el.style.backgroundImage = `url('${a[k]}')`;
  });
}
function refreshThemeAssetURIs() {
  if (typeof window.resolveThemeImages === 'function') window.resolveThemeImages();
  if (typeof MERCHANT_CATALOG !== 'undefined') {
    if (MERCHANT_CATALOG.ST) MERCHANT_CATALOG.ST.portrait = ASSET_URI('npc_wizard');
    if (MERCHANT_CATALOG.PM) MERCHANT_CATALOG.PM.portrait = ASSET_URI('npc_gold');
  }
}
window.__onCaasiAssetsReady = function () {
  refreshThemeAssetURIs();
  hydrateStaticAssets();
  if (typeof renderShell === 'function') {
    try { renderShell(); } catch (e) {}
  }
};
hydrateStaticAssets();

// ==========================================
// NATIVE APP / CAPACITOR GESTURE & ZOOM LOCK
// ==========================================
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gestureend', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchstart', (e) => {
  if (e.touches && e.touches.length > 1) e.preventDefault();
}, { passive: false });
document.addEventListener('touchmove', (e) => {
  if (e.touches && e.touches.length > 1) e.preventDefault();
}, { passive: false });
// Double-tap zoom is disabled cleanly via CSS touch-action: manipulation (never swallow fast taps!)
document.addEventListener('contextmenu', (e) => {
  const tag = e.target && e.target.tagName;
  if (tag !== 'INPUT' && tag !== 'TEXTAREA') e.preventDefault();
});


// ==========================================
// 1. BILINGUAL I18N DICTIONARY (INDEPENDENT PER ROLE!)
// ==========================================
const I18N = {
  en: {
    kidMode: 'Kid Adventure', parentMode: "Parents' HQ", kidTag: 'Kid', parentTag: 'Parent',
    openParentBtn: "Parents' Secret Door", backToKidBtn: 'Back to Kid Mode',
    sfxOn: 'SFX ON', sfxOff: 'Muted', langToggle: '中文',
    econTitle: 'Exchange Rates', stRate: '🎮 Screen Time (ST)', stVal: '15m / 30m / 60m / Day',
    pmRate: '💵 Pocket Money (PM)', pmVal: '200 pts = $2 AUD',
    themeRate: '🎨 Unlock Themes', themeVal: '500 pts each',
    upkeepRate: '🏆 Upkeep / Prosocial', upkeepVal: '2x–2.5x Bonus!',
    xpNeverDrops: 'XP Never Drops', levelProgress: 'Level Progress', ptsUnit: 'PTS',
    myThemes: '🎨 My Themes:', moreThemes: '+ More',
    weeklyChests: '🎁 Weekly Chests', silverChest: '🥈 Silver (1,500)', goldChest: '👑 Gold (2,400)',
    claimed: 'Claimed ✓', openChest: 'OPEN', ptsLeft: 'left',
    lootBannerTitle: (n) => `You have ${n} Loot Box${n > 1 ? 'es' : ''} waiting!`,
    lootBannerSub: 'Mum & Dad approved your reward — tap to burst coins!',
    lootBannerCta: 'CLAIM!',
    tabsChild: { quests: 'Quests', shop: 'Shop & Themes', history: 'Log & Badges' },
    tabsParent: { approvals: 'Stamp Desk', adhoc: 'Surprise Drop', tasks: 'Quest Board', redeem: 'Loot Claims', settings: 'Gear Room' },
    adhocBannerTitle: 'Helped Mum or Dad with something extra? (e.g. Sweeping garden)',
    adhocBannerSub: 'Send an Ad-hoc Quest request so parents can log & award points!',
    adhocBannerBtn: '⚡ Request Extra Quest',
    domains: { all: 'All Domains', housekeeping: '🏠 Housekeeping', study: '📚 Study', health: '💤 Health', adhoc: '⚡ Ad-hoc' },
    rarities: { all: 'All Rarities', legendary: '👑 Legendary · Prosocial', epic: '🟪 Epic · Upkeep/Helper', rare: '🟦 Rare · Self-Care', common: '⬜ Common · Fix-it' },
    btnDone: "I Did It!", btnWaiting: 'Waiting for Stamp...',
    commonTip: '💡 Pro Tip: Keeping tidy all week (Epic 400 pts) or helping parents (Legendary 500 pts) pays 2x+!',
    shopThemesTab: '🎨 Theme Shop (500 pts)', shopStPmTab: '🎮 Screen Time & 💵 Cash',
    shopThemesNote: '✨ Every theme includes custom colors, UI style, particles & matching Web Audio sound effects! Unlock once, switch anytime.',
    equipped: 'Active', owned: 'Owned', useTheme: 'Switch Theme!', activeThemeBtn: 'Currently Active ✓',
    unlockTheme: (c) => `🔓 Unlock for ${c} PTS!`, needMore: (n) => `Need ${n} more PTS`,
    redeemNow: (c) => `Redeem (${c} PTS)`, keepEarning: 'Keep Earning',
    badgesTitle: '🏅 Unlocked Badges & Themes', ledgerTitle: '📒 Quest & Reward Ledger',
    noPendingTitle: 'All caught up! No pending requests.',
    noPendingSub: 'Use "Ad-hoc & Award" to instantly reward offline chores like sweeping the garden.',
    reviewBtn: 'Grade & Stamp',
    adhocCardTitle: '⚡ Quick Ad-hoc Reward & Log (Life Notebook)',
    adhocCardSub: 'Did they help offline (e.g. sweep the garden)? Type what happened, pick points (step 100), and award instantly!',
    adhocInputLabel: 'What did they help with? (Saved to ledger)',
    adhocInputPh: 'e.g. Swept the backyard garden for Mum',
    adhocNotePh: 'Optional praise (e.g. Garden looks spotless!)',
    adhocSubmitBtn: 'Send Instant Loot Box & Log!',
    upkeepAwardTitle: '🏆 Parent Surprise Award (Upkeep & Legendary)',
    upkeepAwardSub: 'Noticed zero snack wrappers or socks on the floor all week? Tap to send a surprise chest!',
    quickAwardBtn: '🎁 Surprise Award',
    taskMgrTitle: 'Quest Board', taskMgrSub: 'Customize domain, habit rarity, photo proof, deadline & points (×25)',
    addQuestBtn: 'Add Quest', editBtn: 'Edit', enabledBtn: 'Active', disabledBtn: 'Paused',
    redeemMgrTitle: 'Camp Loot Claims', redeemMgrSub: 'Confirm after granting Screen Time or Pocket Money',
    fulfillBtn: 'Handed Over ✓', fulfilledTag: 'Given ✓',
    noRedeem: 'No ST / PM redemptions yet.',
    titles: ['Rookie Hero', 'Tidy Star', 'Chore Master', 'Gold Knight', 'Super Captain', 'Legendary Champion'],
    noDl: 'Anytime · No DL',
    photoNone: 'No Photo', photoOpt: 'Optional Photo', photoReq: 'Photo Required',
    sendToParents: 'Send to Parents', claimCoins: '✨ CLAIM COINS!',
    approveBtn: 'Stamp & Drop Loot!', rejectBtn: 'Try Again',
    syncLocal: '💾 Local Storage', syncCloud: '☁️ Cloud Sync ON'
  },
  zh: {
    kidMode: '小勇者大冒险', parentMode: '爸妈大本营', kidTag: '小勇者', parentTag: '爸妈端',
    openParentBtn: '爸妈暗门 (6位密码)', backToKidBtn: '回到冒险世界',
    sfxOn: '音效开', sfxOff: '已静音', langToggle: 'EN',
    econTitle: '营地兑换价', stRate: '🎮 游戏时间 ST', stVal: '15/30/60分 & 全天',
    pmRate: '💵 零花钱 PM', pmVal: '200★ = $2 澳元',
    themeRate: '🎨 解锁新皮肤', themeVal: '500★ / 套',
    upkeepRate: '🏆 好习惯 / 帮家人', upkeepVal: '2倍～2.5倍暴击!',
    xpNeverDrops: '经验永不掉级', levelProgress: '升级条', ptsUnit: '★',
    myThemes: '🎨 我的皮肤：', moreThemes: '+ 更多皮肤',
    weeklyChests: '🎁 本周宝箱', silverChest: '🥈 白银宝箱', goldChest: '👑 黄金宝箱',
    claimed: '已开箱 ✓', openChest: '砸开！', ptsLeft: '还差',
    lootBannerTitle: (n) => `有 ${n} 个闪光宝箱等你砸开！`,
    lootBannerSub: '爸妈刚盖章发赏，快点开爆金币！',
    lootBannerCta: '开箱！',
    tabsChild: { quests: '大本营', shop: '商人营地', history: '战绩榜' },
    tabsParent: { approvals: '批奏折', adhoc: '随手发奖', tasks: '悬赏池', redeem: '发福利', settings: '机关房' },
    adhocBannerTitle: '帮爸妈干了清单外的活？（比如扫花园）',
    adhocBannerSub: '直接报备，让爸妈给你空投金币！',
    adhocBannerBtn: '⚡ 报备加餐',
    domains: { all: '全部', housekeeping: '🏠 整理家务', study: '📚 学习修炼', health: '💤 健康活力', adhoc: '⚡ 奇遇加餐' },
    rarities: { all: '全部稀有度', legendary: '👑 传说 · 暖心帮手', epic: '🟪 史诗 · 黄金坚持', rare: '🟦 稀有 · 自主达人', common: '⬜ 普通 · 亡羊补牢' },
    btnDone: '搞定！交差！', btnWaiting: '等爸妈盖章中…',
    commonTip: '💡 攻略秘籍：整周守住不乱丢 (史诗 400★) 或主动帮爸妈 (传说 500★) 收益翻倍！',
    shopThemesTab: '🎨 皮肤商店 (500★)', shopStPmTab: '🏕️ 商人营地',
    shopThemesNote: '✨ 每套皮肤自带专属画风、特效和游戏音效！解锁一次永久随便换。',
    equipped: '穿戴中', owned: '已收入囊中', useTheme: '换上这套！', activeThemeBtn: '正在使用 ✓',
    unlockTheme: (c) => `🔓 ${c}★ 拿下皮肤！`, needMore: (n) => `再攒 ${n}★ 解锁`,
    redeemNow: (c) => `★ ${c} 拿下`, keepEarning: '金币还差点',
    badgesTitle: '🏅 荣耀勋章 & 皮肤收藏', ledgerTitle: '📒 冒险流水账本',
    noPendingTitle: '空空如也，小勇者还没交差！',
    noPendingSub: '线下让娃帮了忙（比如扫花园）？去「随手发奖」直接空投宝箱！',
    reviewBtn: '翻牌打分',
    adhocCardTitle: '⚡ 随手发大赏（生活记账本）',
    adhocCardSub: '线下临时帮了忙（比如帮妈妈扫花园）？不用建模板，写一句话、选个分数直接空投宝箱！',
    adhocInputLabel: '小勇者干了啥好事？（自动记账）',
    adhocInputPh: '比如：帮妈妈把花园扫得干干净净',
    adhocNotePh: '夸娃一句话（可选，比如：今天超给力！）',
    adhocSubmitBtn: '🎁 咻！直接空投宝箱并记账！',
    upkeepAwardTitle: '🏆 抓到好习惯！空投惊喜宝箱',
    upkeepAwardSub: '发现整周都没乱丢零食袋或袜子？直接点一下给娃空投大惊喜！',
    quickAwardBtn: '🎁 空投发奖',
    taskMgrTitle: '悬赏任务池', taskMgrSub: '自由加减任务、调拍照要求、截止时间和 100★ 倍数悬赏',
    addQuestBtn: '加新悬赏', editBtn: '改一下', enabledBtn: '营业中', disabledBtn: '休息中',
    redeemMgrTitle: '小勇者兑换单', redeemMgrSub: '给了游戏时间或零花钱后，点一下盖章消单',
    fulfillBtn: '已发福利 ✓', fulfilledTag: '已兑现 ✓',
    noRedeem: '小勇者还没去商人那儿花钱呢',
    titles: ['见习小勇者', '整理小旋风', '家务小能手', '黄金大骑士', '星际队长', '传说大英雄'],
    noDl: '随时开刷',
    photoNone: '免拍照', photoOpt: '可晒图', photoReq: '必晒图',
    sendToParents: '交差领赏！', claimCoins: '✨ 爆金币收下！',
    approveBtn: '盖章！发大赏！', rejectBtn: '打回重练',
    syncLocal: '💾 本机存档', syncCloud: '☁️ 云端联机中'
  }
};

// Themes live in themes/ and are loaded by caasi-themes.js without an app update.
// This copy of the base theme is only for a first start without a network.
const THEMES = {};
const BASE_THEME = {
  "id": "nintendo",
  "name": "Super Nintendo Bros.",
  "shortEn": "Nintendo",
  "shortZh": "任天堂兄弟",
  "emoji": "🍄",
  "cost": 0,
  "stageImg": "asset:watermarked_img_11975706977692050119",
  "campImg": "asset:watermarked_img_13632528048477812072",
  "taglineEn": "Super Smash Bros. Ultimate angular arcade HUD + 8-bit coin SFX",
  "taglineZh": "大乱斗斜切街机高对比 UI + 经典 8-bit 金币音效",
  "swatches": [
    "#FF4B4B",
    "#FFC800",
    "#58CC02",
    "#1CB0F6"
  ],
  "confetti": [
    "#FF4B4B",
    "#FFC800",
    "#1CB0F6",
    "#58CC02",
    "#CE82FF"
  ],
  "coinChar": "★",
  "forms": [
    {
      "img": "asset:hero_nintendo",
      "nameEn": "Red-Cap Rookie",
      "nameZh": "红帽新手",
      "gearEn": "Classic Star Cap",
      "gearZh": "经典星帽"
    },
    {
      "img": "asset:hero_nintendo_t2",
      "nameEn": "Fire-Cape Hero",
      "nameZh": "烈焰披风勇者",
      "gearEn": "Fireball + Star Cape",
      "gearZh": "烈焰火球 + 星辰披风"
    },
    {
      "img": "asset:hero_nintendo_t3",
      "nameEn": "Galaxy Star Sovereign",
      "nameZh": "银河星神",
      "gearEn": "Star Crown + Cosmic Armor",
      "gearZh": "星辰王冠 + 银河圣甲"
    }
  ]
};

// Static manifest.webmanifest linked in <head>

// ==========================================
// 2. AUDIO & JUICE ENGINE
// ==========================================
const AudioEngine = {
  ctx: null, muted: false,
  ensure() {
    if (this.muted) return null;
    if (!this.ctx) { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) this.ctx = new Ctx(); }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  },
  tone(freq, startOffset, duration, type = 'triangle', gainVal = 0.15, slideTo = null) {
    const ctx = this.ensure(); if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(now); osc.stop(now + duration + 0.03);
  },
  // Notes are [frequency, start, duration, wave, volume, slideTo]. A theme can replace any sound in its theme.json.
  base: {
    "tap": [
      [620, 0, 0.07, "sine", 0.12]
    ],
    "submit": [
      [523.25, 0, 0.1, "triangle", 0.15],
      [783.99, 0.09, 0.16, "triangle", 0.16]
    ],
    "coin": [
      [987.77, 0, 0.16, "square", 0.09],
      [1318.51, 0.065, 0.16, "square", 0.09],
      [1567.98, 0.13, 0.16, "square", 0.09]
    ],
    "fanfare": [
      [523, 0, 0.15, "triangle", 0.14],
      [659, 0.075, 0.15, "triangle", 0.14],
      [784, 0.15, 0.15, "triangle", 0.14],
      [1046, 0.225, 0.15, "triangle", 0.14],
      [1318, 0.3, 0.15, "triangle", 0.14],
      [1568, 0.375, 0.45, "triangle", 0.14]
    ],
    "redeem": [
      [587.33, 0, 0.22, "sine", 0.15],
      [739.99, 0.08, 0.22, "sine", 0.15],
      [880, 0.16, 0.22, "sine", 0.15],
      [1174.66, 0.24, 0.22, "sine", 0.15]
    ],
    "error": [
      [210, 0, 0.12, "sawtooth", 0.1],
      [170, 0.12, 0.18, "sawtooth", 0.1]
    ],
    "evolve": [
      [392, 0, 0.28, "square", 0.12],
      [494, 0.085, 0.28, "square", 0.12],
      [587, 0.17, 0.28, "square", 0.12],
      [784, 0.255, 0.28, "square", 0.12],
      [988, 0.34, 0.28, "triangle", 0.12],
      [1175, 0.425, 0.28, "triangle", 0.12]
    ]
  },
  play(name) {
    const th = THEMES[state?.profile?.activeTheme];
    ((th && th.sounds && th.sounds[name]) || this.base[name]).forEach(n => this.tone(...n));
  },
  tap() { this.play('tap'); },
  submit() { this.play('submit'); },
  coin() { this.play('coin'); },
  fanfare() { this.play('fanfare'); },
  redeem() { this.play('redeem'); },
  error() { this.play('error'); },
  evolve() { this.play('evolve'); },
  kick() {
    this.tone(160, 0, 0.08, 'triangle', 0.2, 420);
    this.tone(440, 0.07, 0.14, 'sine', 0.15, 760);
    this.tone(520, 0.22, 0.09, 'triangle', 0.12, 260);
  }
};

const Juice = {
  vibrate(p) { if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') try { navigator.vibrate(p); } catch (e) {} },
  shake() { document.body.classList.remove('arcade-shake'); void document.body.offsetWidth; document.body.classList.add('arcade-shake'); setTimeout(() => document.body.classList.remove('arcade-shake'), 400); },
  confettiBurst() {
    if (typeof confetti !== 'function') return;
    const t = THEMES[state.profile.activeTheme] || THEMES.nintendo;
    confetti({ particleCount: 75, spread: 80, origin: { y: 0.62 }, colors: t.confetti });
    setTimeout(() => { confetti({ particleCount: 45, angle: 60, spread: 55, origin: { x: 0.1, y: 0.65 }, colors: t.confetti }); confetti({ particleCount: 45, angle: 120, spread: 55, origin: { x: 0.9, y: 0.65 }, colors: t.confetti }); }, 160);
  },
  kickBall(labelText) {
    const ball = document.createElement('div');
    ball.textContent = '⚽';
    ball.style.cssText = 'position:fixed;left:18%;top:72%;font-size:3.2rem;z-index:9999;pointer-events:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,0.28));';
    document.body.appendChild(ball);
    ball.animate([
      { transform: 'translate(0, 0) rotate(0deg) scale(0.8)', opacity: 1 },
      { transform: 'translate(34vw, -44vh) rotate(320deg) scale(1.35)', opacity: 1, offset: 0.48 },
      { transform: 'translate(70vw, -8vh) rotate(720deg) scale(0.95)', opacity: 0.15 }
    ], { duration: 760, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
    setTimeout(() => ball.remove(), 800);
    this.floatingScore(labelText);
  },
  floatingScore(text) {
    const el = document.createElement('div'); el.className = 'float-score'; el.textContent = text;
    el.style.left = '50%'; el.style.top = '45%'; document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  },
  coinFountain(count = 14) {
    const t = THEMES[state.profile.activeTheme] || THEMES.nintendo;
    const anchor = document.getElementById('coin-target-anchor');
    const r = anchor ? anchor.getBoundingClientRect() : { left: window.innerWidth * 0.75, top: 40, width: 60, height: 40 };
    const endX = r.left + r.width / 2, endY = r.top + r.height / 2, startX = window.innerWidth / 2, startY = window.innerHeight * 0.52;
    for (let i = 0; i < count; i++) {
      const coin = document.createElement('div'); coin.className = 'flying-coin'; coin.innerHTML = '<img src="./c-coin.svg" alt="C" style="width:28px;height:28px;display:block;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.35));">';
      coin.style.left = startX + 'px'; coin.style.top = startY + 'px'; document.body.appendChild(coin);
      const sx = (Math.random() - 0.5) * 180, sy = (Math.random() - 0.5) * 120, delay = i * 36;
      coin.animate([{ transform: 'translate(-50%,-50%) scale(0.5)', opacity: 1 }, { transform: `translate(calc(-50% + ${sx}px),calc(-50% + ${sy}px)) scale(1.18)`, opacity: 1, offset: 0.35 }, { transform: `translate(calc(${endX - startX}px - 50%),calc(${endY - startY}px - 50%)) scale(0.6)`, opacity: 0.15 }], { duration: 720, delay, easing: 'cubic-bezier(0.22,1,0.36,1)', fill: 'forwards' });
      setTimeout(() => coin.remove(), delay + 760);
    }
  },
  animateNumber(el, from, to, dur = 620) {
    if (!el) return;
    const start = performance.now();
    const step = (now) => { const p = Math.min(1, (now - start) / dur); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))).toLocaleString(); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
};

// ==========================================
// 3. STATE, BILINGUAL TASKS & CLOUD SYNC ADAPTER
// ==========================================
const STORAGE_KEY = 'starquest_pwa_state_v11';

const QUEST_ZONES = [
  { id: 'car', icon: '🚗', labelZh: '车子里', labelEn: 'Car' },
  { id: 'tv_room', icon: '🛋️', labelZh: '电视厅', labelEn: 'TV Room' },
  { id: 'dining_kitchen', icon: '🍽️', labelZh: '餐厅厨房', labelEn: 'Dining & Kitchen' },
  { id: 'kid_room', icon: '🛏️', labelZh: '自己房间', labelEn: 'My Room' },
  { id: 'dad_room', icon: '👨', labelZh: '爸爸的房间', labelEn: "Dad's Room" },
  { id: 'mum_room', icon: '👩', labelZh: '妈妈的房间', labelEn: "Mum's Room" },
  { id: 'hallway', icon: '🚪', labelZh: '楼上走廊', labelEn: 'Hallway' },
  { id: 'office', icon: '💻', labelZh: '书房', labelEn: 'Office' },
  { id: 'garden', icon: '🌿', labelZh: '花园', labelEn: 'Garden' },
  { id: 'school', icon: '🏫', labelZh: '学校', labelEn: 'School' }
];
const QUEST_DOMAINS = [
  { id: 'study', icon: '📚', labelZh: '学习', labelEn: 'Study', color: '#7C3AED' },
  { id: 'housekeeping', icon: '🏠', labelZh: '家务', labelEn: 'Chores', color: '#0284C7' },
  { id: 'health', icon: '🍽️', labelZh: '吃饭', labelEn: 'Eating', color: '#059669' },
  { id: 'active', icon: '🏃', labelZh: '作息运动', labelEn: 'Sleep & Sport', color: '#EA580C' }
];
const RARITY_TO_STARS = { common: 1, rare: 2, epic: 3, legendary: 4 };
// Until v57 there was 'extra' (activities), and 'health' also held sleep and tooth brushing
const ACTIVE_WORDS = /睡|刷牙|牙|洗澡|运动|网球|跑步|游泳|球|锻炼|散步|骑车|sleep|\bbed|teeth|brush|shower|sport|tennis|\brun|swim|\bball|exercise|walk|bike/i;
function upgradeTaskDomain(q) {
  if (q.domain !== 'extra' && q.domain !== 'health') return;
  const active = ACTIVE_WORDS.test(`${q.title || ''} ${q.titleEn || ''}`);
  if (active) q.domain = 'active';
  else if (q.domain === 'extra') q.domain = 'study';
}
function getTaskStars(q) { return Number(q.stars) || RARITY_TO_STARS[q.rarity] || 2; }
function getZoneMeta(zId) {
  const z = QUEST_ZONES.find(x => x.id === zId) || QUEST_ZONES[3];
  return { id: z.id, icon: z.icon, label: activeLang() === 'en' ? `${z.icon} ${z.labelEn}` : `${z.icon} ${z.labelZh}` };
}

const DEFAULT_TASKS = [
  { id: 'LEG-01', icon: '👔', titleEn: "Hang Dad/Mum's Clothes", title: '帮爸妈收衣挂进衣橱', domain: 'housekeeping', rarity: 'legendary', stars: 4, zone: 'hallway', basePoints: 500, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'DDL-HW', icon: '🚀', titleEn: 'Weekly Homework (Early +300/day)', title: '每周作业（每早1天 +300分）', domain: 'study', rarity: 'legendary', stars: 4, zone: 'office', basePoints: 200, deadlineType: 'weekly_thu', photoPolicy: 'optional', enabled: true, isHomeworkLadder: true },
  { id: 'UPK-01', icon: '🍿', titleEn: 'No Floor Snacks (Week)', title: '一周不乱丢零食包装', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'tv_room', zones: ['tv_room', 'dining_kitchen', 'kid_room'], basePoints: 400, deadlineType: 'weekly_sun', photoPolicy: 'none', enabled: true },
  { id: 'UPK-02', icon: '🧦', titleEn: 'No Floor Socks (Week)', title: '一周不乱丢袜子衣服', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'hallway', zones: ['hallway', 'kid_room', 'tv_room'], basePoints: 400, deadlineType: 'weekly_sun', photoPolicy: 'none', enabled: true },
  { id: 'UPK-03', icon: '🧸', titleEn: 'Tidy Room All Week', title: '一周保持房间整洁', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'kid_room', basePoints: 400, deadlineType: 'weekly_sun', photoPolicy: 'optional', enabled: true },
  { id: 'UPK-04', icon: '🚗', titleEn: 'Clean Cars All Week (Mini & Toyota)', title: '一周两台车不遗留衣服/玩具/餐盒袋', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'car', basePoints: 400, deadlineType: 'weekly_sun', photoPolicy: 'none', enabled: true },
  { id: 'UPK-05', icon: '🎒', titleEn: 'Zero Lost School Gear (Week)', title: '一周学校不弄丢餐盒/水壶/衣物/帽子', domain: 'study', rarity: 'epic', stars: 3, zone: 'school', basePoints: 400, deadlineType: 'weekly_sun', photoPolicy: 'none', enabled: true, subItemsEn: ['🍱 Lunch Containers', '🎒 Lunch Box', '💧 Water Bottle', '🧥 School Clothes', '🧢 Hat'], subItems: ['🍱 餐盒容器', '🎒 午餐袋 Lunch Box', '💧 水壶 Water Bottle', '🧥 学校衣服外套', '🧢 学校帽子'] },
  { id: 'HLP-01', icon: '🧺', titleEn: 'Hang Family Laundry', title: '帮忙晾全家衣服', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'garden', basePoints: 300, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'HLP-GARDEN', icon: '🌿', titleEn: 'Help Sweep the Garden', title: '帮忙打扫花园落叶', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'garden', basePoints: 300, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'HLP-03', icon: '♻️', titleEn: 'Take Out Recycling', title: '丢回收垃圾', domain: 'housekeeping', rarity: 'epic', stars: 3, zone: 'garden', zones: ['garden', 'dining_kitchen'], basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'RAR-01', icon: '👕', titleEn: 'Hang My Own Clothes', title: '自己收衣服挂衣橱', domain: 'housekeeping', rarity: 'rare', stars: 2, zone: 'kid_room', basePoints: 300, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'RAR-02', icon: '🍽️', titleEn: 'After-Meal Cleanup', title: '饭后收碗擦桌捡碎渣', domain: 'housekeeping', rarity: 'rare', stars: 2, zone: 'dining_kitchen', basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true, subItemsEn: ['Bowl to sink', 'Wipe table', 'Pick up crumbs'], subItems: ['脏碗放水槽', '擦干净桌面', '捡地上碎渣'] },
  { id: 'HLT-MILK', icon: '🥛', titleEn: 'Finish Daily Bottle of Milk', title: '每天喝完一瓶奶', domain: 'health', rarity: 'rare', stars: 2, zone: 'dining_kitchen', basePoints: 100, deadlineType: 'none', photoPolicy: 'none', enabled: true },
  { id: 'DDL-03', icon: '🌙', titleEn: 'In Bed by 9:30 PM', title: '9:30 准时上床睡觉', domain: 'active', rarity: 'rare', stars: 2, zone: 'kid_room', basePoints: 100, deadlineType: 'daily_2130', photoPolicy: 'none', enabled: true },
  { id: 'RAR-WUKONG', icon: '🐵', titleEn: 'WuKong Online Class', title: '悟空课', domain: 'study', rarity: 'rare', stars: 2, zone: 'office', basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'EXT-WUKONG-HW', icon: '📝', titleEn: 'WuKong After-Class Homework', title: '悟空课后作业', domain: 'study', rarity: 'rare', stars: 2, zone: 'office', basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'RAR-PIANO', icon: '🎹', titleEn: 'Piano Lesson & Practice', title: '钢琴课 & 课后练习', domain: 'study', rarity: 'rare', stars: 2, zone: 'tv_room', basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'RAR-TENNIS', icon: '🎾', titleEn: 'Focused Tennis Practice', title: '认真打网球', domain: 'active', rarity: 'rare', stars: 2, zone: 'school', zones: ['school', 'garden'], basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true },
  { id: 'FIX-01', icon: '🧹', titleEn: 'Clear 1 Zone (Rooms & Cars)', title: '清空 1 个区域（含车内与房间）', domain: 'housekeeping', rarity: 'common', stars: 1, zone: 'tv_room', zones: ['tv_room', 'office', 'kid_room', 'hallway', 'dining_kitchen', 'car'], basePoints: 100, deadlineType: 'none', photoPolicy: 'optional', enabled: false, subItemsEn: ['📺 TV Room', '💻 Office', "🛏️ Kid's Room", '🚪 Upstairs Hallway', '🍽️ Dining Room', "🛁 Mum's Bathroom", "🚿 Dad's Bathroom", '🚗 Mini Car (Clothes/Toys/Lunch Bag)', '🚙 Toyota Car (Clothes/Toys/Lunch Bag)'], subItems: ['📺 TV Room 电视房', '💻 Office 书房', "🛏️ Kid's Room 小孩房", '🚪 Upstairs Hallway 走廊', '🍽️ Dining Room 饭厅', "🛁 Mum's Bathroom 妈妈浴室", "🚿 Dad's Bathroom 爸爸浴室", '🚗 Mini 车（衣服/玩具/餐盒袋）', '🚙 Toyota 车（衣服/玩具/餐盒袋）'], subSingleHint: true },
  { id: 'FIX-02', icon: '🏠', titleEn: 'All 9 Zones Sweep (House + Cars)', title: '全家 9 区域总清空（7 房间 + 2 车）', domain: 'housekeeping', rarity: 'common', stars: 1, zone: 'tv_room', zones: ['tv_room', 'office', 'kid_room', 'hallway', 'dining_kitchen', 'car'], basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true, subItemsEn: ['📺 TV Room', '💻 Office', "🛏️ Kid's Room", '🚪 Upstairs Hallway', '🍽️ Dining Room', "🛁 Mum's Bathroom", "🚿 Dad's Bathroom", '🚗 Mini Car', '🚙 Toyota Car'], subItems: ['📺 TV Room 电视房', '💻 Office 书房', "🛏️ Kid's Room 小孩房", '🚪 Upstairs Hallway 走廊', '🍽️ Dining Room 饭厅', "🛁 Mum's Bathroom 妈妈浴室", "🚿 Dad's Bathroom 爸爸浴室", '🚗 Mini 车', '🚙 Toyota 车'] },
  { id: 'FIX-03', icon: '🛏️', titleEn: "Full Tidy Kid's Room", title: '彻底整理小孩房', domain: 'housekeeping', rarity: 'common', stars: 1, zone: 'kid_room', basePoints: 200, deadlineType: 'none', photoPolicy: 'optional', enabled: true }
];
