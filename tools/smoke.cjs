#!/usr/bin/env node
// Browser regression test: both editions against an in-memory Firebase mock.
// Needs Playwright (not a dependency of the app). All external hosts are blocked.
//   node tools/smoke.cjs
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
const DAY = 86400000;
let failed = 0;
function eq(name, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${name}${ok ? '' : `\n    got  ${JSON.stringify(got)}\n    want ${JSON.stringify(want)}`}`);
}

const db = {};
const dbGet = (p) => p.reduce((o, k) => (o == null ? null : o[k]), db) ?? null;
function dbSet(p, v) {
  let o = db;
  for (const k of p.slice(0, -1)) o = o[k] ??= {};
  o[p.at(-1)] = v;
}
const pushes = [];

(async () => {
  const server = http.createServer((req, res) => {
    const name = new URL(req.url, 'http://x').pathname;
    const file = path.join(root, name === '/' ? 'index.html' : name);
    if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'text/plain' });
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch();

  async function open(page, url) {
    await page.goto('about:blank');
    await page.goto(base + url);
    await page.waitForFunction(() => window.__caasiAdaptiveLoaded);
    await page.waitForTimeout(500);
  }
  async function device(name, url, family, clockAt) {
    const ctx = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1100, height: 900 }, timezoneId: 'Australia/Sydney' });
    await ctx.route((u) => u.hostname !== 'localhost', async (route) => {
      const req = route.request();
      const u = new URL(req.url());
      const reply = (body) => route.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
      if (u.hostname === 'ntfy.sh') { pushes.push(JSON.parse(req.postData())); return reply({}); }
      if (u.hostname !== 'mock.test' || (req.headers().accept || '').includes('event-stream')) return route.abort();
      const p = u.pathname.slice(1).replace(/\.json$/, '').split('/');
      if (req.method() === 'PUT') dbSet(p, JSON.parse(req.postData()));
      if (req.method() === 'PATCH') dbSet(p, { ...dbGet(p), ...JSON.parse(req.postData()) });
      return reply(dbGet(p));
    });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => eq(`${name}: no page error`, e.message, null));
    if (clockAt) await page.clock.setFixedTime(clockAt);
    const token = Buffer.from(JSON.stringify({ d: 'https://mock.test', c: family, n: 'topic' })).toString('base64url');
    await open(page, `${url}#pair=${token}`);
    return page;
  }
  const task = (page, id) => page.evaluate((i) => { const t = state.tasks.find((x) => x.id === i); return t && t.basePoints; }, id);
  const settle = (page) => page.waitForTimeout(350);

  async function syncTests() {
    const dad = await device('dad', 'parent.html', 'SYNC');
    await dad.evaluate(() => connectAndSyncCloud());
    await settle(dad);
    const cloud = () => dbGet(['starquest_families', 'SYNC']);
    const mum = await device('mum', 'parent.html', 'SYNC');
    const kid = await device('kid', '', 'SYNC');

    await mum.goto('about:blank');
    await kid.goto('about:blank');
    await dad.evaluate(() => {
      const milk = state.tasks.find((t) => t.id === 'HLT-MILK');
      milk.basePoints = 175;
      const bed = state.tasks.find((t) => t.id === 'DDL-03');
      Object.assign(bed, { title: '改名', titleEn: 'Renamed', stars: 4 });
      state.redeemAssets = ensureRates();
      function ensureRates() { return state.profile.redeemAssets.map((a, i) => ({ ...a, coinsPerUnit: i === 0 ? 7 : a.coinsPerUnit })); }
      saveState(true, false, 'config');
    });
    await settle(dad);
    await open(kid, '');
    eq('kid gets a price changed while the app was closed', await task(kid, 'HLT-MILK'), 175);
    eq('kid uses the exchange rate from Firebase', await kid.evaluate(() => { state.childTab = 'shop'; renderShell(); return document.getElementById('view-container').innerText.includes('7 C Coins = 1 min'); }), true);

    const before = cloud().updatedAt;
    await open(mum, 'parent.html');
    eq('opening a second parent app does not rewrite the config', cloud().updatedAt, before);
    eq('second parent gets the exchange rate', await mum.evaluate(() => state.redeemAssets[0].coinsPerUnit), 7);

    await dad.evaluate(() => { state.tasks.find((t) => t.id === 'HLT-MILK').basePoints = 200; saveState(true, false, 'config'); });
    await kid.evaluate(() => saveState(true));
    await mum.evaluate(() => saveState(true));
    await settle(kid);
    await Promise.all([kid, mum].map((p) => p.evaluate(() => pullFromCloud(true, false))));
    eq('kid activity does not block a newer price', await task(kid, 'HLT-MILK'), 200);
    eq('parent activity does not block a newer price', await task(mum, 'HLT-MILK'), 200);

    await open(dad, 'parent.html');
    eq('renamed preset survives a restart', await dad.evaluate(() => { const t = state.tasks.find((x) => x.id === 'DDL-03'); return [t.title, t.stars]; }), ['改名', 4]);
    eq('renamed preset stays in the cloud', cloud().tasks.find((t) => t.id === 'DDL-03').title, '改名');

    // Adaptive prices
    await dad.evaluate(() => {
      Object.assign(getAdaptiveEngineConfig(), { enabled: true, updatedAt: Date.now(), appliedByKid: { kid_1: { appliedAt: Date.now(), overrides: { 'HLT-MILK': { points: 275, basePoints: 200, delta: 75, mult: 1.4 }, 'HLT-BRUSH-AM': { points: 75, basePoints: 50, delta: 25, mult: 1.5 } } } } });
      saveState(true, false, 'config');
    });
    await settle(dad);
    await kid.evaluate(() => pullFromCloud(true, false));
    await settle(kid);
    eq('single submit records the adaptive price', await kid.evaluate(() => {
      openSubmitModal('HLT-MILK');
      const shown = document.getElementById('submit-base-pts').textContent;
      document.getElementById('confirm-submit-btn').click();
      return [shown, state.submissions[0].basePoints];
    }), ['275 PTS', 275]);
    eq('check-in records the adaptive price', await kid.evaluate(() => {
      state.childTab = 'review'; renderShell();
      document.querySelector('[data-review-toggle="HLT-BRUSH-AM"]').click();
      document.querySelector('[data-submit-today-review]').click();
      return state.submissions[0].basePoints;
    }), 75);
    eq('surprise award uses the adaptive price', await dad.evaluate(() => {
      openQuickAwardModal('HLT-MILK');
      const v = document.getElementById('approve-final-pts').textContent;
      document.getElementById('approve-dialog').close();
      return v;
    }), '275');
    eq('changing the base price drops the old adjustment', await dad.evaluate(() => { const q = state.tasks.find((t) => t.id === 'HLT-MILK'); return getLiveTaskPoints({ ...q, basePoints: 225 }); }), 225);

    // Approval from a phone whose clock is an hour slow
    await settle(kid);
    const slow = await device('slow parent', 'parent.html', 'SYNC', new Date(Date.now() - 3600000));
    await slow.evaluate(async () => {
      await pullFromCloud(true, true);
      const s = state.submissions.find((x) => x.taskId === 'HLT-MILK');
      openApproveModalForSubmission(s.id);
      document.getElementById('confirm-approve-btn').click();
    });
    await settle(slow);
    await kid.evaluate(() => pullFromCloud(true, false));
    eq('approval from a slow clock reaches the kid', await kid.evaluate(() => state.submissions.find((x) => x.taskId === 'HLT-MILK').status), 'approved_unclaimed');
    eq('emoji notification is sent', pushes.some((p) => p.title === '🎁 Caasi Reward Ready' && p.topic === 'topic'), true);
    eq('check-in sends a notification', pushes.some((p) => /Today's Review/.test(p.message)), true);

    // Redeem and ledger
    await kid.evaluate(() => { state.profile.chadGiftClaimed = true; openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click(); });
    await settle(kid);
    await dad.evaluate(() => pullFromCloud(true, true));
    await dad.evaluate(() => { state.parentTab = 'redeem'; renderShell(); document.querySelector('[data-custom-redeem-input="asset_2"]').value = 1; });
    await dad.locator('[data-parent-custom-redeem="asset_2"]').hover();
    await dad.mouse.down();
    await dad.waitForTimeout(1150);
    await dad.mouse.up();
    await settle(dad);
    await kid.evaluate(() => pullFromCloud(true, false));
    const text = await kid.evaluate(() => {
      state.ledger.push({ id: 'LDG-old', title: 'Old redeem', delta: -50, subtitle: 'legacy', time: new Date().toISOString() });
      state.childTab = 'history'; window.__childHistoryTab = 'ledger'; renderShell();
      return document.getElementById('view-container').innerText;
    });
    eq('kid balance after redeem', await kid.evaluate(() => state.profile.currentPoints), 175);
    eq('ledger shows redeem amounts, old and new', [text.includes('-100 '), text.includes('-50 '), /undefined|NaN/.test(text)], [true, true, false]);
  }

  async function weekTests() {
    // Wednesday 16 Dec 2026, 20:00 Sydney
    const wed = Date.parse('2026-12-16T09:00:00Z');
    const kid = await device('week kid', '', 'WEEK', new Date(wed));
    const claimAt = (at, count) => kid.evaluate(([iso, n]) => {
      for (let i = 0; i < n; i++) state.ledger.unshift({ id: `L-${iso}-${i}`, type: 'earn', title: 'x', points: 800, time: iso });
      saveState(false); renderShell();
    }, [new Date(at).toISOString(), count]);
    const week = () => kid.evaluate(() => { renderShell(); const p = state.profile; return [p.weeklyPoints, p.silverClaimed, p.goldClaimed]; });
    await claimAt(wed - 7 * DAY, 3);
    eq("last week's points do not count", await week(), [0, false, false]);
    await claimAt(wed, 2);
    await kid.evaluate(() => claimWeeklyChest('silver'));
    eq('silver chest claimed this week', await week(), [1600, true, false]);
    await kid.evaluate(() => claimWeeklyChest('silver'));
    eq('silver chest pays once', await kid.evaluate(() => state.ledger.filter((i) => i.id.startsWith('L-SC-')).length), 1);
    await kid.clock.setFixedTime(new Date('2026-12-20T12:59:00Z')); // Sun 23:59
    eq('still counted on Sunday night', await week(), [1600, true, false]);
    await kid.clock.setFixedTime(new Date('2026-12-20T13:00:00Z')); // Mon 00:00
    eq('week resets on Monday 00:00', await week(), [0, false, false]);

    // Bedtime streak: check-ins at 21:00, one of them at 07:00 the next morning
    const nine = Date.parse('2027-01-04T10:00:00Z');
    const bed = (at, status) => kid.evaluate(([iso, st]) => state.submissions.unshift({ id: 'B' + iso, taskId: 'DDL-03', taskTitle: 'Bed', status: st, rarity: 'rare', finalPoints: 100, createdAt: iso }), [new Date(at).toISOString(), status]);
    const streak = () => kid.evaluate(() => { renderShell(); return state.profile.bedtimeStreak; });
    const claim = () => kid.evaluate(() => { state.profile.chadGiftClaimed = true; openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click(); return state.ledger.filter((i) => i.id.startsWith('L-STR5-')).length; });
    const bonuses = [];
    for (let n = 0; n < 5; n++) {
      const at = nine + n * DAY + (n === 2 ? DAY / 24 * 10 : 0);
      await kid.clock.setFixedTime(new Date(at));
      await bed(at, 'approved_unclaimed');
      bonuses.push(await claim());
    }
    eq('five nights pay one bonus', [await streak(), bonuses], [5, [0, 0, 0, 0, 1]]);
    await kid.clock.setFixedTime(new Date(nine + 5 * DAY));
    eq('streak holds until tonight is over', await streak(), 5);
    await bed(nine + 5 * DAY, 'pending');
    await kid.clock.setFixedTime(new Date(nine + 6 * DAY));
    eq('a night awaiting approval does not break it', await streak(), 5);
    await kid.clock.setFixedTime(new Date(nine + 7 * DAY + DAY / 6 * 4));
    eq('a missed night breaks it', await streak(), 0);
  }

  // A v55 family with its own prices, zones and tasks gets the zone tasks once
  async function zoneTests() {
    const seed = await device('seed', 'parent.html', 'SEED');
    const old = await seed.evaluate(() => ({ kids: state.kids, security: state.security, tasks: state.tasks.filter((t) => !t.id.startsWith('ZONE-')) }));
    old.tasks.find((t) => t.id === 'FIX-01').enabled = true;
    old.tasks.find((t) => t.id === 'HLT-MILK').basePoints = 325;
    old.tasks.push({ id: 'CST-1', title: '自定义', titleEn: 'Custom', domain: 'extra', rarity: 'rare', stars: 2, zone: 'pool', basePoints: 125, enabled: true });
    old.zones = [['car', 'Car'], ['kid_room', 'My Room'], ['zone_9', "Mum's Room"], ['pool', 'Pool'], ['school', 'School']].map(([id, labelEn]) => ({ id, icon: '📍', labelZh: labelEn, labelEn }));
    old.updatedAt = 1000;
    dbSet(['starquest_families', 'ZONE'], old);
    const cloud = () => dbGet(['starquest_families', 'ZONE']);
    const zoneTasks = (list) => list.filter((t) => t.id.startsWith('ZONE-')).map((t) => `${t.id}@${t.zone}`);

    const kid = await device('zone kid', '', 'ZONE');
    eq('kid device does not upgrade the config', [cloud().updatedAt, zoneTasks(cloud().tasks), await kid.evaluate(() => state.tasks.filter((t) => t.id.startsWith('ZONE-')).length)], [1000, [], 0]);
    const [dad, mum] = await Promise.all([device('zone dad', 'parent.html', 'ZONE'), device('zone mum', 'parent.html', 'ZONE')]);
    await settle(dad);
    // Wait for the 5 s poll: the boot pull may run before the upgrade code has loaded
    for (let i = 0; i < 30 && !cloud().zoneTasksVersion; i++) await dad.waitForTimeout(250);
    await settle(dad);
    const want = ['ZONE-car@car', 'ZONE-kid_room@kid_room', 'ZONE-dad_room@dad_room', 'ZONE-mum_room@zone_9'];
    eq('zone tasks reach Firebase once, only for existing rooms', zoneTasks(cloud().tasks), want);
    eq("Dad's Room is added and the custom zones are kept", cloud().zones.map((z) => z.id), ['car', 'kid_room', 'dad_room', 'zone_9', 'pool', 'school']);
    const byId = (id) => cloud().tasks.find((t) => t.id === id);
    eq('upgrade keeps custom prices and tasks, retires Clear 1 Zone', [byId('HLT-MILK').basePoints, byId('CST-1').basePoints, byId('CST-1').zone, byId('FIX-01').enabled], [325, 125, 'pool', false]);
    eq('zone task wording', [byId('ZONE-car').titleEn, byId('ZONE-dad_room').titleEn, byId('ZONE-dad_room').title], ['I kept the Car free from my mess today', "I kept Dad's Room free from my mess today", '今天没有在「爸爸的房间」留下我的杂物']);

    await kid.evaluate(() => pullFromCloud(true, false));
    eq('kid submits a zone task once a day', await kid.evaluate(() => {
      state.childTab = 'quests'; renderShell();
      const send = () => { document.querySelector('[data-open-submit="ZONE-car"]')?.click(); const b = document.getElementById('confirm-submit-btn'); if (document.getElementById('submit-dialog').open) b.click(); };
      send(); send();
      return [state.submissions.filter((s) => s.taskId === 'ZONE-car').length, state.submissions[0].basePoints];
    }), [1, 100]);

    await mum.goto('about:blank');
    await dad.evaluate(() => pullFromCloud(true, false));
    await dad.evaluate(() => { state.tasks.find((t) => t.id === 'ZONE-car').basePoints = 25; state.tasks.find((t) => t.id === 'FIX-01').enabled = true; saveState(true, false, 'config'); });
    await settle(dad);
    await open(mum, 'parent.html');
    await open(dad, 'parent.html');
    eq('later parent edits are not overwritten', [byId('ZONE-car').basePoints, byId('FIX-01').enabled, zoneTasks(cloud().tasks).length], [25, true, 4]);
    eq('new family gets nine zone tasks', await seed.evaluate(async () => { await connectAndSyncCloud(); return state.tasks.filter((t) => t.id.startsWith('ZONE-') && t.enabled).length; }), 9);
  }

  async function toolTests() {
    const dad = await device('tools dad', 'parent.html', 'TOOL');
    await dad.evaluate(() => connectAndSyncCloud());
    await settle(dad);
    const kid = await device('tools kid', '', 'TOOL');
    const cloud = () => dbGet(['starquest_families', 'TOOL']);
    const byId = (id) => cloud().tasks.find((t) => t.id === id);
    const show = (tab) => dad.evaluate((t) => { state.parentTab = t; renderShell(); }, tab);
    const preview = async (text) => {
      if (!await dad.evaluate(() => document.getElementById('ai-task-dialog')?.open)) { await show('tasks'); await dad.locator('[data-tool-ai]').click(); }
      await dad.fill('#ai-import-text', text);
      await dad.locator('#ai-preview-btn').click();
      return dad.evaluate(() => [document.querySelectorAll('#ai-import-errors li').length, document.querySelectorAll('[data-plan-item]').length, !document.getElementById('ai-apply-btn').classList.contains('hidden')]);
    };
    const json = (...tasks) => JSON.stringify({ tasks });
    const dog = { title: '喂狗', titleEn: 'Feed the dog', desc: '早上 <8 点', points: 50, category: 'housekeeping', zone: '花园', limit: '1/day' };

    // What the AI receives
    await dad.evaluate(() => { state.security.pin = '918273'; navigator.clipboard.writeText = async (t) => { window.copied = t; }; });
    await show('tasks');
    await dad.locator('[data-tool-ai]').click();
    await dad.locator('#ai-copy-btn').click();
    const prompt = await dad.evaluate(() => window.copied);
    eq('AI text has tasks and no secrets', [prompt.includes('"id":"HLT-MILK"'), prompt.includes('TOOL'), prompt.includes('918273'), prompt.includes('mock.test')], [true, false, false, false]);
    eq('exported tasks import back without changes', await preview(prompt.slice(prompt.indexOf('{"tasks":[\n'))), [0, 0, false]);

    const before = JSON.stringify(cloud().tasks);
    const bad = [
      ['not JSON', 'Sure! I changed it.'],
      ['unknown id', json({ id: 'NOPE', points: 50 })],
      ['odd points', json({ id: 'HLT-MILK', points: 60 })],
      ['points as text', json({ id: 'HLT-MILK', points: '50' })],
      ['unknown zone', json({ id: 'HLT-MILK', zone: 'moon' })],
      ['unknown field', json({ id: 'HLT-MILK', delete: true })],
      ['homework points', json({ id: 'DDL-HW', points: 50 })],
      ['incomplete new task', json({ title: '新', titleEn: 'New' })],
      ['same task twice', json({ id: 'HLT-MILK', points: 50 }, { id: 'HLT-MILK', points: 75 })],
      ['one bad item blocks all', json(dog, { id: 'HLT-MILK', points: 1 })]
    ];
    const results = [];
    for (const [name, text] of bad) { const [errors, , canApply] = await preview(text); if (!errors || canApply) results.push(name); }
    eq('bad AI output is refused', [results, JSON.stringify(cloud().tasks) === before], [[], true]);

    // Another parent changes a price after this device last synced
    cloud().tasks.find((t) => t.id === 'RAR-02').basePoints = 275;
    cloud().updatedAt += 1;
    const reply = 'Here you go:\n```json\n{“tasks”:[' + [dog, { id: 'HLT-BRUSH-AM', points: 75, limit: '2/day' }, { id: 'RAR-TENNIS', enabled: false }, { id: 'DDL-HW', points: 'auto', stars: 3 }].map((t) => JSON.stringify(t)).join(',') + ',]}\n```\nDone';
    eq('AI reply with prose, curly quotes and a trailing comma', await preview(reply), [0, 4, true]);
    if (process.env.SHOT_DIR) { await shot(dad, 'import'); }
    await dad.locator('#ai-apply-btn').click();
    await dad.waitForFunction(() => !document.getElementById('ai-task-dialog').open);
    await settle(dad);
    const fed = cloud().tasks.find((t) => t.titleEn === 'Feed the dog');
    eq('import adds, edits and turns off tasks in Firebase', [fed.basePoints, fed.zone, fed.cap, fed.desc, byId('HLT-BRUSH-AM').basePoints, byId('HLT-BRUSH-AM').cap.max, byId('RAR-TENNIS').enabled, byId('DDL-HW').rarity], [50, 'garden', { period: 'day', max: 1 }, '早上 ＜8 点', 75, 2, false, 'epic']);
    eq("import keeps the other parent's newer price", byId('RAR-02').basePoints, 275);
    eq('imported tasks are shown on top and can be edited', await dad.evaluate((id) => {
      const first = document.querySelector('#view-container details');
      first.querySelector(`[data-edit-task="${id}"]`).click();
      const got = [first.querySelectorAll('[data-edit-task]').length, document.getElementById('edit-task-title').value, document.getElementById('edit-task-zone').value];
      document.getElementById('edit-task-icon').value = '🐕';
      document.getElementById('edit-task-desc').value = '加水';
      document.getElementById('edit-task-points').value = 100;
      document.querySelector('#task-editor-form [type=submit]').click();
      return got;
    }, fed.id), [4, '喂狗', 'garden']);
    await settle(dad);
    eq('task editor saves icon, notes and points', [byId(fed.id).icon, byId(fed.id).desc, byId(fed.id).basePoints], ['🐕', '加水', 100]);
    await kid.evaluate(() => pullFromCloud(true, false));
    eq('kid sees the imported task', await kid.evaluate(() => { state.childTab = 'quests'; renderShell(); return document.getElementById('view-container').innerText.includes('Feed the dog'); }), true);
    eq('importing the same reply again changes only what differs', await preview(json(dog)), [0, 1, true]);
    await dad.evaluate(() => document.getElementById('ai-task-dialog').close());
    await show('tasks');
    if (process.env.SHOT_DIR) { await shot(dad, 'tasks'); }
    await dad.locator('[data-tool-undo]').click();
    await dad.waitForFunction(() => !document.querySelector('[data-tool-undo]'));
    await settle(dad);
    eq('undo removes new tasks and restores old values', [byId(fed.id) === undefined, byId('HLT-BRUSH-AM').basePoints, byId('HLT-BRUSH-AM').cap.max, byId('RAR-TENNIS').enabled, byId('RAR-02').basePoints], [true, 50, 1, true, 275]);

    // Rates from the Tasks tab
    await dad.locator('[data-tool-rates]').click();
    await dad.fill('[data-slot-rate="1"]', '80');
    await dad.locator('#save-advanced-assets-btn').click();
    await settle(dad);
    eq('exchange rate can be edited from the Tasks tab', cloud().redeemAssets[1].coinsPerUnit, 80);

    // Backup and restore
    const earn = (id, points) => kid.evaluate(async ([i, p]) => { state.profile.currentPoints += p; state.ledger.unshift({ id: i, type: 'earn', title: 'x', points: p, time: new Date().toISOString() }); saveState(true); }, [id, points]);
    await earn('L-before', 400);
    await settle(kid);
    await show('settings');
    const [download] = await Promise.all([dad.waitForEvent('download'), dad.locator('[data-tool-backup]').click()]);
    const text = fs.readFileSync(await download.path(), 'utf8');
    const saved = JSON.parse(text);
    eq('backup has the latest points and no family code', [saved.data.kidData.kid_1.profile.currentPoints, saved.data.redeemAssets[1].coinsPerUnit, text.includes('TOOL'), text.includes('mock.test')], [400, 80, false, false]);
    if (process.env.SHOT_DIR) { await shot(dad, 'settings'); }
    await earn('L-after', 1000);
    await dad.evaluate(() => { state.tasks.find((t) => t.id === 'HLT-MILK').basePoints = 999; saveState(true, false, 'config'); });
    await settle(dad);
    const restore = async (buffer) => {
      const [chooser] = await Promise.all([dad.waitForEvent('filechooser'), dad.locator('[data-tool-restore]').click()]);
      await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(buffer) });
      await settle(dad);
    };
    await restore('{"caasiBackup":1,"data":{}}');
    eq('damaged backup is refused', await dad.evaluate(() => Boolean(document.getElementById('restore-dialog')?.open)), false);
    await restore(text);
    if (process.env.SHOT_DIR) { await shot(dad, 'restore'); }
    await dad.locator('#restore-confirm').click();
    await dad.waitForFunction(() => !document.getElementById('restore-dialog').open);
    await kid.evaluate(() => pullFromCloud(true, false));
    await kid.evaluate(() => saveState(true));
    await settle(kid);
    await dad.evaluate(() => pullFromCloud(true, false));
    const kidCloud = dbGet(['starquest_families', 'TOOL_kids', 'kid_1']);
    eq('restore wins on every device', [byId('HLT-MILK').basePoints, kidCloud.profile.currentPoints, await kid.evaluate(() => state.profile.currentPoints), await dad.evaluate(() => state.profile.currentPoints), kidCloud.ledger.some((l) => l.id === 'L-after')], [100, 400, 400, 400, false]);
    const empty = await device('new firebase', 'parent.html', 'TOOL2');
    await empty.evaluate(() => { state.parentTab = 'settings'; renderShell(); });
    const [chooser] = await Promise.all([empty.waitForEvent('filechooser'), empty.locator('[data-tool-restore]').click()]);
    await chooser.setFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(text) });
    await empty.locator('#restore-confirm').click();
    await empty.waitForFunction(() => !document.getElementById('restore-dialog').open);
    eq('backup restores into an empty Firebase', [dbGet(['starquest_families', 'TOOL2']).redeemAssets[1].coinsPerUnit, dbGet(['starquest_families', 'TOOL2_kids', 'kid_1']).profile.currentPoints], [80, 400]);
  }

  async function adaptiveTests() {
    const dad = await device('adaptive dad', 'parent.html', 'ADAPT');
    await dad.evaluate(async () => {
      state.tasks.forEach((t) => { if (t.id !== 'ZONE-car') t.addedAt = 0; });
      for (let d = 1; d < 9; d++) for (const id of ['HLT-MILK', 'HLT-BRUSH-AM', 'RAR-02']) state.submissions.push({ id: `S-${id}-${d}`, taskId: id, status: 'claimed', initiatedBy: 'child', createdAt: new Date(Date.now() - d * 86400000).toISOString() });
      saveState(false);
      await connectAndSyncCloud();
    });
    await settle(dad);
    const engine = () => dbGet(['starquest_families', 'ADAPT', 'adaptiveEngine']);
    const res = await dad.evaluate(() => ['gentle', 'balanced', 'strong'].map((strength) => {
      const p = computeAdaptiveProposal({ mode: 'retroactive', strength });
      const lim = ADAPTIVE_STRENGTH_PRESETS[strength];
      const moved = [...p.boosted, ...p.cooled];
      return [p.boosted.length > 0, p.cooled.some((x) => x.taskId === 'RAR-02') && p.cooled.some((x) => x.taskId === 'HLT-MILK'), moved.filter((x) => x.points > x.basePoints * lim.maxMult + 0.01 || x.points < x.basePoints * lim.minMult - 0.01).length, moved.some((x) => x.taskId === 'ZONE-car')];
    }));
    eq('adjustments go the right way, stay in limits and skip new tasks', res, Array(3).fill([true, true, 0, false]));

    await dad.evaluate(() => { state.parentTab = 'tasks'; renderShell(); });
    await dad.locator('[data-toggle-adaptive]').click();
    await dad.locator('#adaptive-choice-yes').click();
    const picks = dad.locator('[data-adaptive-pick]');
    const skippedId = await picks.first().getAttribute('data-adaptive-pick');
    await picks.first().click();
    eq('a suggestion can be unticked', [await picks.first().isChecked(), await dad.evaluate(() => (window.__todayReviewSelected || new Set()).size)], [false, 0]);
    if (process.env.SHOT_DIR) { await shot(dad, 'adaptive'); }
    await dad.locator('#adaptive-review-apply').evaluate((b) => b.click()); // off-screen without the CDN styles
    await settle(dad);
    const ov = engine().appliedByKid.kid_1.overrides;
    eq('approved adjustments reach Firebase without the unticked one', [engine().enabled, 'RAR-02' in ov, skippedId in ov], [true, true, false]);
    const kid = await device('adaptive kid', '', 'ADAPT');
    await kid.waitForTimeout(300);
    eq('kid gets the adjusted price', await kid.evaluate(() => getLiveTaskPoints(state.tasks.find((t) => t.id === 'RAR-02'))), ov['RAR-02'].points);
    eq('no new suggestion right after approval', await dad.evaluate(() => hasPendingAdaptiveUpdates()), false);
    // One more claim that does not change any price
    eq('reminder only shows when a price would change', await dad.evaluate(() => {
      const rec = getAppliedAdaptiveRecord();
      state.submissions.unshift({ id: 'S-new', taskId: 'RAR-02', status: 'pending', initiatedBy: 'child', createdAt: new Date(Date.now() + 1000).toISOString() });
      const p = computeAdaptiveProposal();
      const differs = Object.entries(p.overrides).some(([id, o]) => (rec.overrides[id]?.points ?? o.basePoints) !== o.points && rec.skipped[id] !== o.points);
      return hasPendingAdaptiveUpdates() === differs;
    }), true);

    // A parent device that has not loaded the engine settings yet saves something else
    const mum = await device('adaptive mum', 'parent.html', 'ADAPT');
    await mum.evaluate(() => { state.adaptiveEngine = null; saveState(true, false, 'config'); });
    await settle(mum);
    eq('an unrelated save does not switch the engine off', engine().enabled, true);
    await dad.locator('[data-toggle-adaptive]').click();
    await settle(dad);
    await kid.evaluate(() => pullFromCloud(true, false));
    eq('turning it off restores the normal price', [engine().enabled, await kid.evaluate(() => { const t = state.tasks.find((x) => x.id === 'RAR-02'); return getLiveTaskPoints(t) === t.basePoints; })], [false, true]);
  }

  async function chadTests() {
    // A kid who already plays with another theme
    dbSet(['starquest_families', 'CHAD'], { updatedAt: 1, zoneTasksVersion: 1, kids: [{ id: 'kid_1', name: 'Kid' }] });
    dbSet(['starquest_families', 'CHAD_kids', 'kid_1'], { updatedAt: Date.now() - 3600000, profile: { activeTheme: 'minecraft', unlockedThemes: ['nintendo', 'minecraft'], selectedFormTier: 1, baseLevel: 22, masteryXP: 40, currentPoints: 900 }, ledger: [], submissions: [], redemptions: [] });
    const kid = await device('chad kid', '', 'CHAD');
    await kid.evaluate(() => pullFromCloud(true, false));
    await kid.evaluate(() => { state.childTab = 'themes'; state.shopSubTab = 'themes'; renderShell(); });
    const look = () => kid.evaluate(() => [document.documentElement.dataset.theme, document.querySelector('#stage-hero-avatar img').getAttribute('src'), state.profile.currentPoints]);
    eq('Chad waits in the chest, nothing else changes', [(await look())[0], await kid.evaluate(() => [getDisplayTier(), ...state.profile.unlockedThemes].join()), await kid.locator('#loot-banner').evaluate((b) => !b.classList.contains('hidden')), await kid.locator('#view-container [data-open-gift]').count()], ['minecraft', '1,nintendo,minecraft', true, 1]);
    await kid.locator('#stage-chest-btn').evaluate((b) => b.click());
    if (process.env.SHOT_DIR) { await shot(kid, 'gift'); }
    await kid.locator('#claim-loot-confirm-btn').evaluate((b) => b.click());
    await settle(kid);
    const saved = dbGet(['starquest_families', 'CHAD_kids', 'kid_1']).profile;
    eq('claiming is free, applies at once and is saved', [saved.activeTheme, saved.chadGiftClaimed, saved.currentPoints, await kid.locator('#loot-dialog').evaluate((d) => d.open), await kid.locator('#loot-banner').evaluate((b) => !b.classList.contains('hidden'))], ['chad', true, 900, false, false]);
    await kid.evaluate(() => pullFromCloud(true, true));
    eq('the gift comes only once, even in another theme', await kid.evaluate(() => { state.profile.activeTheme = 'minecraft'; renderShell(); const r = [state.profile.chadGiftClaimed, state.profile.unlockedThemes.includes('chad')]; state.profile.activeTheme = 'chad'; renderShell(); return r; }), [true, true]);
    eq('Chad starts at the form for the level', await look(), ['chad', './chad/chad-6.png', 900]);
    const levels = [0, 2, 3, 6, 10, 15, 20, 30, 40, 50, 99];
    eq('Chad grows with the level', await kid.evaluate((ls) => ls.map((l) => getEvolutionInfo(l, 'chad').tier), levels), [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 9]);
    eq('other themes keep their three forms', await kid.evaluate((ls) => ls.map((l) => getEvolutionInfo(l, 'minecraft').tier), levels), [1, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3]);
    await kid.evaluate(() => openEvoArmoryModal());
    eq('album shows nine forms, six unlocked', [await kid.locator('#evo-forms-grid > div').count(), await kid.locator('[data-select-evo]').count()], [9, 6]);
    await kid.locator('[data-select-evo="2"]').evaluate((b) => b.click());
    eq('an earlier Chad can be worn', (await look())[1], './chad/chad-2.png');
    await kid.evaluate(() => { document.getElementById('evo-armory-dialog').close(); state.profile.baseLevel = 30; checkEvolutionUnlock(22); renderShell(); });
    await kid.waitForFunction(() => document.getElementById('evo-reveal-dialog').open);
    eq('levelling up shows the new Chad', [(await look())[1], await kid.locator('#evo-reveal-new-img').getAttribute('src'), await kid.evaluate(() => state.profile.selectedFormTier)], ['./chad/chad-7.png', './chad/chad-7.png', 1]);
    eq('all Chad images load', await kid.evaluate(async () => {
      const urls = [...THEMES.chad.forms.map((f) => f.img), THEMES.chad.stageImg, THEMES.chad.chestImg];
      const ok = await Promise.all(urls.map((src) => new Promise((r) => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; })));
      return ok.filter(Boolean).length;
    }), 11);
    for (const f of ['manifest.webmanifest', 'manifest-parent.webmanifest']) {
      const sizes = await kid.evaluate(async (m) => {
        const { icons } = await (await fetch(m)).json();
        return Promise.all(icons.map(async (i) => { const img = new Image(); img.src = i.src; await img.decode(); return `${img.width}x${img.height}` === i.sizes; }));
      }, f);
      eq(`${f}: icons load at their stated size`, sizes, [true, true]);
    }
    await settle(kid);
    const dad = await device('chad dad', 'parent.html', 'CHAD');
    await dad.evaluate(() => pullFromCloud(true, false));
    eq('parent screens keep their own look', await dad.evaluate(() => { renderShell(); return [state.profile.activeTheme, document.documentElement.dataset.theme]; }), ['chad', 'nintendo']);
  }

  async function repeatTests() {
    dbSet(['starquest_families', 'EAT'], { updatedAt: 1, zoneTasksVersion: 1, kids: [{ id: 'kid_1', name: 'Kid' }] });
    const kid = await device('eat kid', '', 'EAT');
    const res = await kid.evaluate(() => {
      state.mode = 'child';
      const meal = { id: 'MEAL', icon: '🍚', title: '吃完饭', titleEn: 'Finish meal', domain: 'health', rarity: 'common', stars: 1, zone: 'dining_kitchen', basePoints: 100, deadlineType: 'none', photoPolicy: 'none', enabled: true, cap: { period: 'none', max: 0 }, addedAt: 0 };
      const chore = { ...meal, id: 'CHORE', domain: 'housekeeping' };
      state.tasks.unshift(meal, chore);
      const add = (taskId, daysAgo, more = {}) => state.submissions.push({ id: `${taskId}-${daysAgo}-${Math.random()}`, taskId, status: 'claimed', initiatedBy: 'child', createdAt: new Date(new Date().setDate(new Date().getDate() - daysAgo)).toISOString(), ...more });
      const out = { first: getLiveTaskPoints(meal) };
      add('MEAL', 0, { status: 'rejected' }); add('MEAL', 0, { initiatedBy: 'parent' }); add('MEAL', 7);
      out.ignored = getLiveTaskPoints(meal);
      const series = [];
      for (let n = 0; n < 3; n++) { add('MEAL', 0); add('CHORE', 0); series.push(getLiveTaskPoints(meal)); }
      out.sameDay = series;
      out.chore = getLiveTaskPoints(chore);
      state.submissions.length = 0;
      for (let d = 1; d <= 6; d++) { add('MEAL', d); add('MEAL', d); }
      out.daily = getLiveTaskPoints(meal);
      state.mode = 'parent'; out.parent = getLiveTaskPoints(meal); state.mode = 'child';
      state.childTab = 'quests'; renderShell();
      return out;
    });
    eq('repeated health tasks pay less, chores and parent prices do not change', res, { first: 100, ignored: 100, sameDay: [50, 25, 25], chore: 100, daily: 70, parent: 100 });
    await kid.locator('.finch-row[data-open-submit="MEAL"]').evaluate((b) => b.click());
    eq('kid sees why', [await kid.locator('#submit-base-pts').textContent().then((x) => parseInt(x, 10)), /70%.*6 of the last 6/.test(await kid.locator('#submit-anti-gaming-tip').textContent())], [70, true]);
    await kid.locator('#confirm-submit-btn').evaluate((b) => b.click());
    eq('the lower price is what parents approve', await kid.evaluate(() => state.submissions[0].finalPoints), 70);
  }

  // SHOT_DIR=<dir> saves screenshots; TAILWIND=<css file> replaces the blocked CDN styles
  async function shot(page, name) {
    if (process.env.TAILWIND) await page.addStyleTag({ path: process.env.TAILWIND });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(process.env.SHOT_DIR, `${name}.png`) });
    await page.setViewportSize({ width: 1100, height: 900 });
  }

  await Promise.all([syncTests(), weekTests(), zoneTests(), toolTests(), adaptiveTests(), chadTests(), repeatTests()]);
  await browser.close();
  server.close();
  console.log(failed ? `\n${failed} failed` : '\nAll passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
