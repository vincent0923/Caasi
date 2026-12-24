#!/usr/bin/env node
// Browser regression test: both editions against an in-memory Firebase mock.
// Needs Playwright (not a dependency of the app). All external hosts are blocked.
//   node tools/smoke.cjs
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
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
    await kid.evaluate(() => { openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click(); });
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
    const claim = () => kid.evaluate(() => { openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click(); return state.ledger.filter((i) => i.id.startsWith('L-STR5-')).length; });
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
    if (process.env.SHOT) {
      await kid.evaluate(() => { state.childTab = 'quests'; renderShell(); });
      await kid.waitForTimeout(1500);
      await kid.screenshot({ path: process.env.SHOT, fullPage: true });
    }
  }

  await Promise.all([syncTests(), weekTests(), zoneTests()]);
  await browser.close();
  server.close();
  console.log(failed ? `\n${failed} failed` : '\nAll passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
