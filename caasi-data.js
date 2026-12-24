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
    kidTag: 'Kid',
    parentTag: 'Parent',
    openParentBtn: 'Parents\' Secret Door',
    backToKidBtn: 'Back to Kid Mode',
    sfxOn: 'SFX ON',
    sfxOff: 'Muted',
    langToggle: '中文',
    ptsUnit: 'PTS',
    lootBannerTitle: (n) => `You have ${n} Loot Box${n > 1 ? 'es' : ''} waiting!`,
    lootBannerSub: 'Mum & Dad approved your reward — tap to burst coins!',
    lootBannerCta: 'CLAIM!',
    tabsParent: { approvals: 'Stamp Desk', adhoc: 'Surprise Drop', tasks: 'Quest Board', redeem: 'Loot Claims', settings: 'Gear Room' },
    domains: { all: 'All Domains', housekeeping: '🏠 Housekeeping', study: '📚 Study', health: '💤 Health', adhoc: '⚡ Ad-hoc' },
    rarities: { all: 'All Rarities', legendary: '👑 Legendary · Prosocial', epic: '🟪 Epic · Upkeep/Helper', rare: '🟦 Rare · Self-Care', common: '⬜ Common · Fix-it' },
    commonTip: '💡 Pro Tip: Keeping tidy all week (Epic 400 pts) or helping parents (Legendary 500 pts) pays 2x+!',
    badgesTitle: '🏅 Unlocked Badges & Themes',
    ledgerTitle: '📒 Quest & Reward Ledger',
    titles: ['First Steps', 'Keeping Tidy', 'Helping at Home', 'Steady Every Week', 'Starting Unasked', 'In It for the Long Run'],
    noDl: 'Anytime · No DL',
    photoOpt: 'Optional Photo',
    photoReq: 'Photo Required',
    sendToParents: 'Send to Parents',
    claimCoins: '✨ CLAIM COINS!',
    approveBtn: 'Stamp & Drop Loot!',
    rejectBtn: 'Try Again',
    syncLocal: '💾 Local Storage',
    syncCloud: '☁️ Cloud Sync ON'
  },
  zh: {
    kidTag: '小勇者',
    parentTag: '爸妈端',
    openParentBtn: '爸妈暗门 (6位密码)',
    backToKidBtn: '回到冒险世界',
    sfxOn: '音效开',
    sfxOff: '已静音',
    langToggle: 'EN',
    ptsUnit: '★',
    lootBannerTitle: (n) => `有 ${n} 个闪光宝箱等你砸开！`,
    lootBannerSub: '爸妈刚盖章发赏，快点开爆金币！',
    lootBannerCta: '开箱！',
    tabsParent: { approvals: '批奏折', adhoc: '随手发奖', tasks: '悬赏池', redeem: '发福利', settings: '机关房' },
    domains: { all: '全部', housekeeping: '🏠 整理家务', study: '📚 学习修炼', health: '💤 健康活力', adhoc: '⚡ 奇遇加餐' },
    rarities: { all: '全部稀有度', legendary: '👑 传说 · 帮家人做事', epic: '🟪 史诗 · 黄金坚持', rare: '🟦 稀有 · 自己的事自己做', common: '⬜ 普通 · 亡羊补牢' },
    commonTip: '💡 攻略秘籍：整周守住不乱丢 (史诗 400★) 或主动帮爸妈 (传说 500★) 收益翻倍！',
    badgesTitle: '🏅 荣耀勋章 & 皮肤收藏',
    ledgerTitle: '📒 冒险流水账本',
    titles: ['刚刚起步', '天天收一点', '动手帮家里', '每周都坚持', '不用催就做', '长期坚持'],
    noDl: '随时开刷',
    photoOpt: '可晒图',
    photoReq: '必晒图',
    sendToParents: '交差领赏！',
    claimCoins: '✨ 爆金币收下！',
    approveBtn: '盖章！发大赏！',
    rejectBtn: '打回重练',
    syncLocal: '💾 本机存档',
    syncCloud: '☁️ 云端联机中'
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
  buffers: new Map(),
  /** The samples come from caasi-sound.js. Short sounds have a few versions, so they never repeat exactly. */
  buffer(name, notes) {
    const versions = notes || ['fanfare', 'evolve'].includes(name) ? 1 : 3, n = 1 + Math.floor(Math.random() * versions);
    const key = notes ? JSON.stringify(notes) : `${name}/${n}`;
    if (!this.buffers.has(key)) {
      const data = notes ? caasiSound.notes(notes) : caasiSound.make(name, n);
      const buf = this.ctx.createBuffer(1, data.length, caasiSound.rate);
      buf.getChannelData(0).set(data);
      this.buffers.set(key, buf);
    }
    return this.buffers.get(key);
  },
  start(name, notes, volume = 1) {
    try {
      const src = this.ctx.createBufferSource(), gain = this.ctx.createGain();
      src.buffer = this.buffer(name, notes); gain.gain.value = volume;
      src.connect(gain); gain.connect(this.ctx.destination); src.start();
    } catch (e) { console.warn('sound', e); }
  },
  play(name) {
    if (!window.caasiSound || !this.ensure()) return;
    const th = THEMES[state?.profile?.activeTheme];
    this.start(name, th && th.sounds && th.sounds[name]); // a theme can bring its own notes in theme.json
    if (!this.warm) { this.warm = true; ['coin', 'submit', 'cluck', 'error', 'fanfare'].forEach((n, i) => setTimeout(() => this.buffer(n, THEMES[state?.profile?.activeTheme]?.sounds?.[n]), 400 + i * 150)); }
  },
  /** Sounds the farm makes by itself: only once the user has touched the app, and never when muted. */
  ambient(name, volume = 1) {
    if (!this.muted && window.caasiSound && this.ctx && this.ctx.state === 'running' && !document.hidden) this.start(name, null, volume);
  },
  tap() { this.play('tap'); },
  submit() { this.play('submit'); },
  coin() { this.play('coin'); },
  fanfare() { this.play('fanfare'); },
  redeem() { this.play('redeem'); },
  error() { this.play('error'); },
  evolve() { this.play('evolve'); }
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
