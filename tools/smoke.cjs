#!/usr/bin/env node
// Browser regression test: both editions against an in-memory Firebase mock.
// Needs Playwright (not a dependency of the app). All external hosts are blocked.
//   node tools/smoke.cjs
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.json': 'application/json', '.woff2': 'font/woff2' };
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
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

  async function open(page, url) {
    await page.goto('about:blank');
    await page.goto(base + url);
    await page.waitForFunction(() => window.__caasiKeeperLoaded && window.caasiEvening && THEMES.chad_poly);
    await page.evaluate(() => { caasiEvening.paused = true; }); // the evening suite asks by hand
    await page.waitForTimeout(500);
  }
  const offline = new Set();
  const sky = { now: null, asked: [] }; // answer of the mock weather service
  const cloudCtl = { clock: false, hold: null, late: null, refused: {} }; // late: delays the answer, not the request. // clock: the database tells the time; hold(name, method, path): lets a test delay a request
  async function device(name, url, family, clockAt, place, skew) {
    const ctx = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1100, height: 900 }, timezoneId: 'Australia/Sydney', ...(place ? { geolocation: place, permissions: ['geolocation'] } : {}) });
    await ctx.route((u) => u.hostname !== 'localhost', async (route) => {
      const req = route.request();
      const u = new URL(req.url());
      const reply = (body, more = {}, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'ETag', ...more }, body: JSON.stringify(body) });
      if (u.hostname === 'ntfy.sh') { pushes.push(JSON.parse(req.postData())); return reply({}); }
      if (u.hostname === 'api.open-meteo.com' && sky.now) { sky.asked.push([name, u.searchParams.get('latitude'), u.searchParams.get('longitude')]); return reply({ current: sky.now }); }
      if (u.hostname !== 'mock.test' || (req.headers().accept || '').includes('event-stream')) return route.abort();
      const p = u.pathname.slice(1).replace(/\.json$/, '').split('/');
      if (offline.has(name) || (cloudCtl.blip && cloudCtl.blip(name, req))) return route.abort();
      lastCall = Date.now();
      if (cloudCtl.hold) await cloudCtl.hold(name, req.method(), p.join('/'));
      if (cloudCtl.clock && p[1].endsWith('_clock')) return reply(Date.now());
      // Like Firebase: a tag for every copy, and 412 when a write names an old one. Families with "PLAIN" have no tags.
      const plain = p[1].includes('PLAIN'), tag = () => require('crypto').createHash('md5').update(JSON.stringify(dbGet(p) ?? null)).digest('hex'), match = req.headers()['if-match'];
      if (plain && (match || req.headers()['x-firebase-etag'])) return route.abort();
      if (match && req.method() === 'PATCH') return reply({ error: 'not supported' }, {}, 400);
      if (match && match !== tag()) { cloudCtl.refused[p[1]?.replace(/_.*/, '')] = 1; return reply(dbGet(p), { ETag: tag() }, 412); }
      if (req.method() === 'PUT') dbSet(p, JSON.parse(req.postData()));
      if (req.method() === 'PATCH') dbSet(p, { ...dbGet(p), ...JSON.parse(req.postData()) });
      const answer = JSON.stringify(dbGet(p) ?? null), more = req.headers()['x-firebase-etag'] ? { ETag: tag() } : {};
      if (cloudCtl.late) await cloudCtl.late(name, req.method(), p.join('/'));
      return reply(JSON.parse(answer), more);
    });
    // The farm is slow without a graphics card: only the suites about it load it, the others see the still pictures
    if (['EGG', 'TAKEN'].includes(family)) await ctx.route('**/scene3d.js*', (r) => r.fulfill({ contentType: 'text/javascript', body: 'export async function mount(host, api) { window.testScene = { api, mood: null }; return { lost: new Promise(() => {}), set(m) { window.testScene.mood = m; }, start() {}, destroy() {}, heroTap() {}, ufoTap() {} }; }' }));
    else if (!/^(CHAD|V57|THEME|KEEP|CATCH|MOVE|VISIT|SKY)/.test(family)) await ctx.route('**/scene3d.js*', (r) => r.abort());
    const page = await ctx.newPage();
    page.on('pageerror', (e) => eq(`${name}: no page error`, e.message, null));
    if (clockAt) await page.clock.setFixedTime(clockAt);
    if (skew) await page.addInitScript((ms) => { const D = Date; window.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + ms); } static now() { return D.now() + ms; } }; }, skew);
    const token = Buffer.from(JSON.stringify({ d: 'https://mock.test', c: family, n: 'topic' })).toString('base64url');
    await open(page, `${url}#pair=${token}`);
    return page;
  }
  const task = (page, id) => page.evaluate((i) => { const t = state.tasks.find((x) => x.id === i); return t && t.basePoints; }, id);
  let lastCall = 0; // time of the last request to the database
  const settle = async (page) => { await page.waitForTimeout(350); for (let i = 0; i < 30 && Date.now() - lastCall < 120; i++) await page.waitForTimeout(60); };
  // Puts a theme "Space" on the server of one device: it costs 500 C and has no live scene
  async function sellSpace(page, more = {}) {
    const read = (f) => JSON.parse(fs.readFileSync(path.join(root, 'themes', f), 'utf8')), index = read('index.json');
    index.themes.push({ id: 'space', rev: 'aaa1' });
    const files = { 'index.json': JSON.stringify(index), 'space/theme.css': '', 'space/theme.json': JSON.stringify({ ...read('chad_poly/theme.json'), id: 'space', name: 'Space', shortEn: 'Space', shortZh: '太空', emoji: '🚀', cost: 500, gift: undefined, scene: undefined, ...more }) };
    const serve = (r) => { const f = new URL(r.request().url()).pathname.replace(/^.*\/themes\//, ''); return files[f] === undefined ? r.fallback() : r.fulfill({ body: files[f] }); };
    await page.context().route('**/themes/**', serve);
    await page.evaluate(() => checkThemes());
    return async () => { await page.context().unroute('**/themes/**', serve); await page.evaluate(() => checkThemes()); };
  }

  async function syncTests() {
    const dad = await device('dad', 'parent.html', 'SYNC');
    await dad.evaluate(() => connectAndSyncCloud());
    await settle(dad);
    const cloud = () => dbGet(['starquest_families', 'SYNC']);
    const mum = await device('mum', 'parent.html', 'SYNC');
    const kid = await device('kid', '', 'SYNC');

    // The one-time upgrade of a new family happens on the next poll and is a write of its own
    for (let i = 0; i < 40 && !(await dad.evaluate(() => state.zoneTasksVersion && state.categoriesVersion)); i++) await settle(dad);
    await settle(dad);
    await mum.goto('about:blank');
    await kid.goto('about:blank');
    await dad.evaluate(() => {
      const milk = state.tasks.find((t) => t.id === 'HLT-MILK');
      milk.basePoints = 175;
      const bed = state.tasks.find((t) => t.id === 'DDL-03');
      Object.assign(bed, { title: '改名', titleEn: 'Renamed', basePoints: 125 });
      state.redeemAssets = ensureRates();
      function ensureRates() { return state.profile.redeemAssets.map((a, i) => ({ ...a, coinsPerUnit: i === 0 ? 7 : a.coinsPerUnit })); }
      saveState(true, false, 'config');
    });
    await settle(dad);
    await open(kid, '');
    eq('kid gets a price changed while the app was closed', await task(kid, 'HLT-MILK'), 175);
    eq('kid uses the exchange rate from Firebase', await kid.evaluate(() => { state.profile.currentPoints = 75; renderShell(); return document.getElementById('hud-worth').innerText.replace(/\s+/g, ' ').includes('10 min'); }), true);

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
    eq('renamed preset survives a restart', await dad.evaluate(() => { const t = state.tasks.find((x) => x.id === 'DDL-03'); return [t.title, t.basePoints]; }), ['改名', 125]);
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
    }), ['275 ', 275]);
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
    eq('check-in sends a notification', pushes.some((p) => /Check-in: 1 quest to look at/.test(p.message)), true);

    // Redeem and ledger
    await kid.evaluate(() => { state.profile.giftsClaimed = ['chad_poly']; openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click(); });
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
    eq('ledger shows redeem amounts, old and new', [/-100\b/.test(text), /-50\b/.test(text), /undefined|NaN/.test(text)], [true, true, false]);

    // Polling: only version numbers travel while nothing changes, and a change is still picked up
    const asked = {};
    for (const [n, p] of [['dad', dad], ['kid', kid]]) p.on('request', (r) => { const u = new URL(r.url()); if (u.hostname === 'mock.test' && r.method() === 'GET' && r.resourceType() !== 'eventsource') (asked[n] ||= new Set()).add(u.pathname.replace(/^.starquest_families.|\.json$/g, '')); });
    await Promise.all([dad, kid].map((p) => p.evaluate(async () => { await pullFromCloud(true, false); })));
    const big = ['SYNC', 'SYNC_kids', 'SYNC_kids/kid_1'];
    eq('an idle poll downloads no config and no history', [big.filter((x) => asked.dad.has(x) || asked.kid.has(x)), asked.dad.has('SYNC/updatedAt'), asked.kid.has('SYNC_kids/kid_1/updatedAt')], [[], true, true]);
    await kid.evaluate(() => { state.submissions.unshift({ id: 'S-POLL', taskId: 'HLT-MILK', taskTitle: 'x', domain: 'health', rarity: 'common', status: 'pending', basePoints: 25, finalPoints: 25, createdAt: new Date().toISOString() }); return saveState(true); });
    await dad.evaluate(() => pullFromCloud(true, false));
    eq('the next poll brings a new claim to the parent', await dad.evaluate(() => state.kidData.kid_1.submissions.some((x) => x.id === 'S-POLL')), true);
  }

  // After a deadline nothing new can be claimed, but claims sent in time can still be approved
  async function deadlineTests() {
    const syd = (d) => new Date(`2026-12-${d}+11:00`); // Fri 18, Sat 19, Sun 20, Mon 21
    const kid = await device('deadline kid', '', 'LATE', syd('18T21:29:00'));
    eq('when each deadline closes and opens again', await kid.evaluate(() => {
      const at = (dl, t) => { const w = getDeadlineWindow(dl, new Date(t)), f = (d) => `${d.getDate()} ${d.getHours()}:${d.getMinutes()}`; return [f(w.end), f(w.opens)].join(); };
      return [at('daily_2130', '2026-12-18T12:00'), at('daily_2130', '2026-12-19T12:00'), at('weekdays_2130', '2026-12-17T12:00'), at('weekdays_2130', '2026-12-18T12:00'), at('weekdays_2130', '2026-12-20T12:00'), at('weekly_mon', '2026-12-20T12:00'), at('weekly_sun', '2026-12-14T12:00')];
    }), ['18 21:30,19 0:0', '19 22:30,20 0:0', '17 21:30,18 0:0', '18 21:30,21 0:0', '18 21:30,21 0:0', '14 21:0,21 0:0', '20 21:0,21 0:0']);
    eq('every deadline in the list has a rule', await kid.evaluate(() => DEADLINES.filter((d) => !getDeadlineWindow(d[0])).map((d) => d[0])), ['none']);
    const dad = await device('late dad', 'parent.html', 'LATE', syd('18T21:28:00'));
    await dad.evaluate(async () => {
      await connectAndSyncCloud();
      const one = (id, deadlineType, period) => ({ id, icon: '📝', title: id, titleEn: id, domain: 'study', zone: '', basePoints: 100, deadlineType, photoPolicy: 'none', enabled: true, cap: { period, max: period === 'none' ? 0 : 2 } });
      state.tasks = [one('WD', 'weekdays_2130', 'none'), one('WD2', 'weekdays_2130', 'day'), one('OPEN', 'none', 'none')];
      await saveState(true, false, 'config');
    });
    await kid.evaluate(async () => {
      await pullFromCloud(true, true);
      Object.assign(state, { childTab: 'quests', domainFilter: 'all', zoneFilter: 'all' });
      renderShell();
      openSubmitModal('WD'); document.getElementById('confirm-submit-btn').click();
      openSubmitModal('WD2'); // still filling it in when the time runs out
    });
    await settle(kid);
    await kid.clock.setFixedTime(syd('18T21:31:00'));
    const sent = () => kid.evaluate(() => state.submissions.map((s) => s.taskId).join());
    await kid.evaluate(() => document.getElementById('confirm-submit-btn').click());
    eq('a form sent after the deadline is refused', [await sent(), await kid.evaluate(() => document.getElementById('submit-dialog').open)], ['WD', false]);
    eq('the list shows it closed, a claim sent in time stays', await kid.evaluate(() => { const row = (id) => [...document.querySelectorAll('#view-container .finch-row')].find((r) => r.querySelector('h3').textContent === id).textContent; document.querySelector('#view-container [data-open-submit="WD2"]').click(); return [/Closed/.test(row('WD2')), /⏳/.test(row('WD')), document.getElementById('submit-dialog').open, /Closed · opens again on Monday/.test(document.getElementById('toast-container').textContent)]; }), [true, true, false, true]);
    if (process.env.SHOT_DIR) await shot(kid, 'deadline');
    await kid.evaluate(() => { state.childTab = 'review'; window.__todayReviewSelected = new Set(['WD2']); renderShell(); document.querySelector('[data-review-select-all]').click(); document.querySelector('[data-submit-today-review]').click(); });
    eq("today's review leaves closed tasks out", (await sent()).split(',').filter((id) => /^(WD|OPEN)/.test(id)).sort(), ['OPEN', 'WD']);
    await settle(kid);
    // Two days later the parent finds the claim and approves it
    await dad.clock.setFixedTime(syd('20T12:00:00'));
    await dad.evaluate(async () => {
      await pullFromCloud(true, true);
      openApproveModalForSubmission(state.submissions.find((s) => s.taskId === 'WD').id);
      document.getElementById('confirm-approve-btn').click();
    });
    await settle(dad);
    await kid.clock.setFixedTime(syd('20T12:01:00'));
    await kid.evaluate(() => pullFromCloud(true, true));
    eq('it can be approved after the deadline', await kid.evaluate(() => { const s = state.submissions.find((x) => x.taskId === 'WD'); return [s.status, s.finalPoints]; }), ['approved_unclaimed', 100]);
    await kid.clock.setFixedTime(syd('21T07:00:00'));
    eq('it opens again on Monday', await kid.evaluate(() => { state.childTab = 'quests'; renderShell(); document.querySelector('#view-container [data-open-submit="WD2"]').click(); return document.getElementById('submit-dialog').open; }), true);
    eq('parents can pick weekdays', await dad.evaluate(() => { openTaskEditor('WD2'); const s = document.getElementById('edit-task-dl'); return [s.value, s.options.length]; }), ['weekdays_2130', 10]);
    if (process.env.SHOT_DIR) await shot(dad, 'deadline-editor');
  }

  // Every device has its own idea of the time. The kid's is 7 minutes slow, Dad's 5 fast, Mum's exact.
  async function clockTests(code = 'CLOCK') {
    const bucket = () => dbGet(['starquest_families', `${code}_kids`, 'kid_1']), conf = () => dbGet(['starquest_families', code]);
    const task = (id) => ({ id, title: id, titleEn: id, icon: '⭐', domain: 'extra', basePoints: 100, enabled: true });
    const sub = (id, pts = 100) => ({ id, taskId: 'A', taskTitle: id, status: 'approved_unclaimed', basePoints: pts, finalPoints: pts, createdAt: new Date(Date.now() - 6e5).toISOString(), approvedAt: new Date(Date.now() - 6e5).toISOString() });
    dbSet(['starquest_families', code], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: ['A', 'B', 'C'].map(task) });
    dbSet(['starquest_families', `${code}_kids`, 'kid_1'], { updatedAt: Date.now() - 6e5, profile: { currentPoints: 500, giftsClaimed: ['chad_poly'], activeTheme: 'chad' }, ledger: [], redemptions: [], submissions: ['S1', 'S2', 'S3', 'S4', 'S5'].map((x) => sub(x)) });
    const [kid, tablet, dad, mum] = await Promise.all([device('slow kid', '', code, null, null, -420000), device('kid tablet', '', code, null, null, 1000), device('fast dad', 'parent.html', code, null, null, 300000), device('exact mum', 'parent.html', code)]);
    const all = [kid, tablet, dad, mum];
    const stop = () => Promise.all(all.map((p) => p.evaluate(() => { clearInterval(cloudPollTimer); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); })));
    await stop();
    const pull = async (...l) => { for (const p of l) { await p.evaluate(() => pullFromCloud(true)); await settle(p); } };
    const claim = (p, id) => p.evaluate((i) => { setLootDialogMode(null); activeLootId = i; document.getElementById('claim-loot-confirm-btn').click(); }, id);
    const points = async () => [bucket().profile.currentPoints, ...await Promise.all(all.map((p) => p.evaluate(() => state.profile.currentPoints)))];

    await dad.evaluate(() => saveState(true)); await pull(kid, tablet);
    await kid.evaluate(() => { state.profile.activeTheme = 'chad_poly'; return saveState(true); }); await pull(tablet, dad);
    eq('a change on a slow device is not undone by an older one', [bucket().profile.activeTheme, await tablet.evaluate(() => state.profile.activeTheme)], ['chad_poly', 'chad_poly']);

    await dad.evaluate(() => { state.profile.currentPoints = 1000; state.profile.calibratedAt = nextTime(state.profile.calibratedAt); return saveState(true); }); await pull(kid, tablet, mum);
    await claim(kid, 'S1'); await settle(kid); await pull(...all);
    eq('coins earned after a calibration count, also on a slow device', await points(), [1100, 1100, 1100, 1100, 1100]);

    await dad.evaluate(() => { state.profile.weekResetAt = nextTime(state.profile.weekResetAt); return saveState(true, false, 'kid_force'); }); await pull(kid, mum);
    await claim(kid, 'S2'); await settle(kid); await pull(...all);
    eq('a reset does not swallow what the slow device does next', [await points(), await kid.evaluate(() => state.profile.weeklyPoints)], [[1200, 1200, 1200, 1200, 1200], 100]);

    await Promise.all([claim(kid, 'S3'), claim(tablet, 'S3')]); await settle(kid); await pull(...all, ...all);
    eq('one chest opened on two devices pays once', [await points(), bucket().ledger.filter((l) => l.id === 'L-S3').length], [[1300, 1300, 1300, 1300, 1300], 1]);

    // Both read the same version, then both write: the first write is lost in the cloud and has to come back
    const gate = (match) => { let open; const wait = new Promise((r) => { open = r; }); let n = 0; cloudCtl.hold = async (name, method, path) => { if (method !== match.method || path !== match.path) return; if (++n >= 2) open(); await Promise.race([wait, new Promise((r) => setTimeout(r, 1500))]); }; };
    gate({ method: 'GET', path: `starquest_families/${code}_kids/kid_1` });
    await Promise.all([claim(kid, 'S4'), mum.evaluate(() => { state.submissions.unshift({ id: 'M1', taskId: 'ADHOC', taskTitle: 'From Mum', initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: 50, finalPoints: 50, createdAt: stamp(), approvedAt: stamp() }); return saveState(true); })]);
    cloudCtl.hold = null; await settle(kid); await pull(...all, ...all);
    eq('two devices saving in the same moment both keep their change', [await points(), bucket().submissions.filter((s) => ['S4', 'M1'].includes(s.id)).map((s) => s.status).sort()], [[1400, 1400, 1400, 1400, 1400], ['approved_unclaimed', 'claimed']]);

    offline.add('slow kid'); await claim(kid, 'S5'); await settle(kid);
    const before = bucket().profile.currentPoints; offline.delete('slow kid');
    await pull(kid); await pull(dad);
    eq('what was done offline is sent as soon as there is a network', [before, bucket().profile.currentPoints, await dad.evaluate(() => state.profile.currentPoints)], [1400, 1500, 1500]);

    const price = (p, id, n) => p.evaluate(([i, v]) => { state.tasks.find((t) => t.id === i).basePoints = v; return saveState(true, false, 'config'); }, [id, n]);
    const prices = () => Object.fromEntries(conf().tasks.filter((t) => 'ABCD'.includes(t.id)).map((t) => [t.id, t.basePoints]));
    await price(dad, 'A', 111); await price(mum, 'B', 222);
    eq('a parent who has not seen the other change yet does not undo it', prices(), { A: 111, B: 222, C: 100 });
    gate({ method: 'GET', path: `starquest_families/${code}` });
    await Promise.all([price(dad, 'A', 125), price(mum, 'C', 333)]); cloudCtl.hold = null;
    await pull(dad, mum, dad, mum);
    eq('two parents saving in the same moment both keep their change', [prices(), ...await Promise.all([dad, mum].map((p) => p.evaluate(() => state.tasks.filter((t) => 'ABCD'.includes(t.id)).map((t) => t.basePoints).sort())))], [{ A: 125, B: 222, C: 333 }, [125, 222, 333], [125, 222, 333]]);
    await mum.evaluate(() => { state.tasks = state.tasks.filter((t) => t.id !== 'C'); state.deletedTaskIds.push('C'); state.tasks.unshift({ id: 'D', title: 'D', domain: 'extra', basePoints: 1, enabled: true }); return saveState(true, false, 'config'); });
    await price(dad, 'B', 250); await pull(mum);
    eq('new and deleted tasks survive an edit on the other phone', [prices(), await mum.evaluate(() => state.tasks.map((t) => t.id).filter((i) => 'ABCD'.includes(i)).sort())], [{ D: 1, A: 125, B: 250 }, ['A', 'B', 'D']]);
    // A read that started before our own save must not bring the old copy back: the answer is slow, the save quick
    cloudCtl.slow = false;
    cloudCtl.late = async (name, method, path) => { if (name === 'fast dad' && method === 'GET' && path === `starquest_families/${code}` && !cloudCtl.slow) { cloudCtl.slow = true; await new Promise((ok) => setTimeout(ok, 500)); } };
    await dad.evaluate(async () => { const pull = pullFromCloud(true, true); await new Promise((ok) => setTimeout(ok, 100)); state.tasks.find((t) => t.id === 'A').basePoints = 150; await Promise.all([saveState(true, false, 'config'), pull]); });
    cloudCtl.late = null; await pull(dad, mum);
    eq('a slow read does not undo a save made meanwhile', [prices().A, await dad.evaluate(() => state.tasks.find((t) => t.id === 'A').basePoints)], [150, 150]);
    const calls = []; cloudCtl.hold = async (name, method, path) => { if (method !== 'GET' && !path.endsWith('_clock') && !path.includes('_devices') && path.includes(`/${code}`)) calls.push(`${name} ${method} ${path}`); };
    await pull(...all, ...all); cloudCtl.hold = null;
    eq('then everybody agrees and nobody writes any more', calls, []);

    if (code === 'CLOCK') eq('a reset does not switch protected saving off', await dad.evaluate(() => [tags.read, tags.write]), [true, true]);
    eq('parents can see how saving works', await dad.evaluate(() => { openParentSub('settings', 'cloud'); return document.getElementById('sync-mode').textContent.slice(0, 2); }), code === 'CLOCK' ? '🛡️'.slice(0, 2) : '⚠️');
    eq('the database refuses to write over a change it has not shown', Boolean(cloudCtl.refused[code]), code === 'CLOCK');

    cloudCtl.clock = true;
    const wrong = await device('yesterday kid', '', code, null, null, -86400000);
    await wrong.waitForFunction(() => clockOffset !== 0);
    eq('a device set to yesterday follows the time of the database', await wrong.evaluate(() => [Math.abs(clockOffset - 86400000) < 3000, familyDate().getDate() !== new Date().getDate()]), [true, true]);
    cloudCtl.clock = false;
  }

  // Four devices with wrong clocks do random things on a slow network that drops out. In the end nothing may be lost or paid twice.
  // A failure prints its seed: CHAOS=<seed> SUITES=chaos node tools/smoke.cjs repeats the same choices.
  // One failed request must not make a phone give up the protected saves and write over the other parent
  async function blipTests() {
    for (const [what, hit] of [['read', (r) => r.headers()['x-firebase-etag']], ['save', (r) => r.headers()['if-match']]]) {
      const code = `BLIP${what}`, task = (id) => ({ id, title: id, titleEn: id, icon: '⭐', domain: 'extra', basePoints: 100, enabled: true });
      dbSet(['starquest_families', code], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: ['A', 'B'].map(task) });
      const [dad, mum] = await Promise.all([device(`${what} dad`, 'parent.html', code), device(`${what} mum`, 'parent.html', code)]);
      await Promise.all([dad, mum].map((p) => p.evaluate(() => { clearInterval(cloudPollTimer); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); })));
      const price = (p, id, v) => p.evaluate(([t, n]) => { state.tasks.find((q) => q.id === t).basePoints = n; return saveState(true, false, 'config'); }, [id, v]);
      await mum.evaluate(() => Object.assign(tags, { read: true, write: null, seen: false })); // like a phone that was just opened
      let left = 1; cloudCtl.blip = (n, r) => n === `${what} mum` && hit(r) && left-- > 0;
      await price(mum, 'A', 150); cloudCtl.blip = null;
      let first = true; cloudCtl.hold = async (n, m) => { if (n === `${what} mum` && m !== 'GET' && first) { first = false; await price(dad, 'B', 250); } }; // dad saves between her read and her write
      await price(mum, 'A', 160); cloudCtl.hold = null;
      eq(`one failed ${what} on a bad network: saves stay protected and both parents keep their change`, [await mum.evaluate(() => [tags.read, tags.write]), dbGet(['starquest_families', code]).tasks.map((t) => t.basePoints)], [[true, true], [160, 250]]);
      await Promise.all([dad, mum].map((p) => p.context().close()));
    }
  }

  async function chaosTests(code = 'CHAOS') {
    const seed = Number(process.env.CHAOS) || Date.now() % 1e6;
    let x = seed; const rnd = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }, int = (n) => Math.floor(rnd() * n);
    const at = new Date(Date.now() - 6e5).toISOString(), LOOT = 12;
    const names = [`${code} kid`, `${code} tablet`, `${code} dad`, `${code} mum`];
    dbSet(['starquest_families', code], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: [...'ABCDEF'].map((id) => ({ id, title: id, titleEn: id, icon: '⭐', domain: 'extra', basePoints: 100, enabled: true })) });
    dbSet(['starquest_families', `${code}_kids`, 'kid_1'], { updatedAt: 5, profile: { currentPoints: 1000, giftsClaimed: ['chad_poly'], activeTheme: 'chad' }, ledger: [], redemptions: [], submissions: Array.from({ length: LOOT }, (_, i) => ({ id: `S${i}`, taskId: 'A', taskTitle: 'A', status: 'approved_unclaimed', basePoints: 10, finalPoints: 10, createdAt: at, approvedAt: at })) });
    const all = await Promise.all(names.map((n, i) => device(n, i > 1 ? 'parent.html' : '', code, null, null, [-420000, 3000, 300000, 0][i])));
    const stop = () => Promise.all(all.map((p) => p.evaluate(() => { clearInterval(cloudPollTimer); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); })));
    await stop();
    cloudCtl.hold = cloudCtl.late = async (name) => { if (names.includes(name)) await new Promise((r) => setTimeout(r, rnd() * 160)); };
    const prices = { A: 100, B: 100, C: 100, D: 100, E: 100, F: 100 }, gifts = []; let loot = 0;
    let games = 0, booked = 0; // the jumping game: 10 coins paid, 15 won
    const act = [
      (p, i) => i < 2 && (loot < LOOT) && p.evaluate((ids) => ids.forEach((id) => { const s = state.submissions.find((q) => q.id === id); if (s && s.status === 'approved_unclaimed') { setLootDialogMode(null); activeLootId = id; document.getElementById('claim-loot-confirm-btn').click(); } }), [`S${loot++}`, `S${int(loot)}`]),
      (p, i) => { if (i < 2) return null; const id = `G${gifts.length}`; gifts.push(id); return p.evaluate((g) => { state.submissions.unshift({ id: g, taskId: 'ADHOC', taskTitle: g, initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: 5, finalPoints: 5, createdAt: stamp(), approvedAt: stamp() }); saveState(true); }, id); },
      (p, i) => { if (i < 2) return null; const id = (i === 2 ? 'ABC' : 'DEF')[int(3)]; prices[id] = 101 + int(300); return p.evaluate(([t, v]) => { state.tasks.find((q) => q.id === t).basePoints = v; saveState(true, false, 'config'); }, [id, prices[id]]); },
      (p) => p.evaluate(() => { pullFromCloud(true); }),
      (p, i) => { if (offline.has(names[i])) offline.delete(names[i]); else if (rnd() < 0.5) offline.add(names[i]); return null; },
      async (p, i) => { if (i > 1) return; const [net, lines] = await p.evaluate(() => { const g = caasiJump.pay(); if (!g) return [0, 0]; g.coins = 15; caasiJump.settle(g); return [5, 2]; }); games += net; booked += lines; }
    ];
    for (let n = 0; n < 70; n++) { const i = int(4); await act[int(6)](all[i], i); if (rnd() < 0.4) await all[0].waitForTimeout(int(120)); }
    names.forEach((n) => offline.delete(n));
    cloudCtl.hold = cloudCtl.late = null;
    for (let k = 0; k < 4; k++) for (const p of all) { await p.evaluate(() => pullFromCloud(true)); await settle(p); }
    // Open whatever is left
    await all[0].evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); state.submissions.filter((s) => s.status === 'approved_unclaimed').map((s) => s.id).forEach((id) => { setLootDialogMode(null); activeLootId = id; document.getElementById('claim-loot-confirm-btn').click(); }); });
    for (let k = 0; k < 2; k++) for (const p of all) { await settle(p); await p.evaluate(() => pullFromCloud(true)); await settle(p); }
    const want = 1000 + LOOT * 10 + gifts.length * 5 + games, cloud = dbGet(['starquest_families', `${code}_kids`, 'kid_1']);
    const seen = await Promise.all(all.map((p) => p.evaluate(() => [state.profile.currentPoints, new Set(state.ledger.map((l) => l.id)).size, state.ledger.length, state.tasks.map((t) => `${t.id}${t.basePoints}`).sort().join()])));
    // Without tags a price can rarely fall back when both parents save again and again on a bad network (docs/known-issues.md)
    if (code !== 'CHAOS') { eq(`chaos ${seed}: without tags the coins are right and all devices agree`, [cloud.profile.currentPoints, ...seen.map((l) => l[0]), new Set(seen.map(String)).size], [want, want, want, want, want, 1]); return; }
    const one = [want, LOOT + gifts.length + booked, LOOT + gifts.length + booked, Object.entries(prices).map(([k, v]) => k + v).sort().join()];
    eq(`chaos ${seed}: every device ends with the same coins and prices`, [cloud.profile.currentPoints, ...seen], [want, one, one, one, one]);
  }

  async function weekTests() {
    // Wednesday 16 Dec 2026, 20:00 Sydney
    const wed = Date.parse('2026-12-16T09:00:00Z');
    const kid = await device('week kid', '', 'WEEK', new Date(wed));
    const claimAt = (at, count) => kid.evaluate(([iso, n]) => {
      for (let i = 0; i < n; i++) state.ledger.unshift({ id: `L-${iso}-${i}`, type: 'earn', title: 'x', points: 800, time: iso });
      saveState(false); renderShell();
    }, [new Date(at).toISOString(), count]);
    const week = () => kid.evaluate(() => { renderShell(); const p = state.profile; return p.weeklyPoints; });
    await claimAt(wed - 7 * DAY, 3);
    eq("last week's points do not count", await week(), 0);
    await claimAt(wed, 2);
    eq('a full week brings no chest and no extra coins', [await week(), await kid.evaluate(() => { const before = state.profile.currentPoints; document.getElementById('stage-chest-btn').click(); return [state.profile.currentPoints - before, document.querySelectorAll('[id*="weekly"], [id^="silver-"], [id^="gold-"]').length, document.getElementById('stage-chest-dot').classList.contains('hidden') || Boolean(getPendingGift())]; })], [1600, [0, 0, true]]);
    await kid.clock.setFixedTime(new Date('2026-12-20T12:59:00Z')); // Sun 23:59
    eq('still counted on Sunday night', await week(), 1600);
    await kid.clock.setFixedTime(new Date('2026-12-20T13:00:00Z')); // Mon 00:00
    eq('week resets on Monday 00:00', await week(), 0);

    // Every night is paid on its own, there is no bonus for a row of nights
    const nights = await kid.evaluate(() => {
      state.profile.giftsClaimed = ['chad_poly']; const before = state.ledger.length;
      for (let n = 0; n < 6; n++) {
        state.submissions.unshift({ id: `B${n}`, taskId: 'DDL-03', taskTitle: 'Bed', status: 'approved_unclaimed', rarity: 'rare', finalPoints: 100, createdAt: new Date(Date.now() - n * 864e5).toISOString() });
        openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click();
      }
      return state.ledger.slice(0, state.ledger.length - before).map((l) => l.points);
    });
    eq('six nights pay six times, nothing on top', nights, [100, 100, 100, 100, 100, 100]);
  }
  async function zoneTests() {
    const seed = await device('seed', 'parent.html', 'SEED');
    const old = await seed.evaluate(() => ({ kids: state.kids, tasks: state.tasks.filter((t) => !t.id.startsWith('ZONE-')) }));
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

  // v74: zones by long press, one list with sorting and filters, stars are gone
  async function listTests() {
    const DAY = 86400000, since = Date.now() - 22 * DAY;
    const t = (id, zone, basePoints, more = {}) => ({ id, icon: '🧹', title: id, titleEn: id, domain: 'housekeeping', rarity: 'epic', stars: 3, zone, zones: [zone], basePoints, deadlineType: 'none', photoPolicy: 'none', enabled: true, cap: { period: 'day', max: 1 }, addedAt: 0, ...more });
    dbSet(['starquest_families', 'LIST'], { updatedAt: 5, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], zones: ['a', 'b', 'c'].map((id) => ({ id, icon: '📍', labelZh: `区${id}`, labelEn: `Zone ${id}` })),
      tasks: [t('T1', 'a', 100), t('T2', 'b', 300, { domain: 'study', critical: true }), t('T3', 'a', 200, { enabled: false }), t('ZONE-a', 'a', 50), t('T4', '', 400, { cap: { period: 'week', max: 1 } })], keeper: { cats: ['housekeeping'], pace: 'normal', fine: 100, paused: false, since } });
    const old = (id, rarity) => ({ id, taskId: 'T1', taskTitle: 'T1', domain: 'housekeeping', status: 'approved_unclaimed', basePoints: 100, finalPoints: 100, createdAt: new Date().toISOString(), ...(rarity ? { rarity } : {}) });
    dbSet(['starquest_families', 'LIST_kids', 'kid_1'], { updatedAt: 5, profile: { currentPoints: 300, baseLevel: 1, masteryXP: 40 }, ledger: [], redemptions: [], submissions: [old('S1', 'epic'), old('S2')] });
    const cloud = () => dbGet(['starquest_families', 'LIST']), byId = (id) => cloud().tasks.find((q) => q.id === id);
    const [dad, kid] = [await device('list dad', 'parent.html', 'LIST'), await device('list kid', '', 'LIST')];
    for (let i = 0; i < 40 && cloud().categoriesVersion < 3; i++) await settle(dad);
    eq('the upgrade takes the stars away and starts the mood fresh', [cloud().categoriesVersion, cloud().tasks.filter((q) => 'stars' in q || 'rarity' in q).length, byId('T2').basePoints, Date.now() - cloud().keeper.since < 120000], [3, 0, 300, true]);
    await kid.evaluate(() => pullFromCloud(true, true));
    eq('nothing is charged for it and level progress of old work stays', await kid.evaluate(() => {
      const gain = ['S1', 'S2'].map((id) => getMasteryGain(state.submissions.find((s) => s.id === id)));
      return [getKeeperState().caught, state.profile.currentPoints, state.profile.masteryXP, gain];
    }), [false, 300, 40, [60, 13]]);

    const rows = () => dad.evaluate(() => [...document.querySelectorAll('[data-task-row]')].map((r) => r.dataset.taskRow).join());
    const tap = (sel) => dad.evaluate((x) => document.querySelector(x).click(), sel);
    await dad.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); openParentSub('tasks', 'list'); });
    const seen = [await rows()];
    await tap('#sort-tasks-btn');
    for (const sel of ['[data-list-sort="high"]', '[data-list-filter="on"]', '[data-list-filter="critical"]', '#list-clear', '[data-list-sort="zone"]', '[data-list-filter="week"]', '#list-clear']) { await tap(sel); seen.push(await rows()); }
    await tap('#list-show');
    eq('tasks can be sorted and filtered', seen, ['T1,T2,ZONE-a,T4,T3', 'T4,T2,T1,ZONE-a,T3', 'T4,T2,T1,ZONE-a', 'T2', 'T1,T2,ZONE-a,T4,T3', 'T1,ZONE-a,T3,T2,T4', 'T4', 'T1,T2,ZONE-a,T4,T3']);
    await tap('[data-task-zone="b"]');
    eq('a zone shows its tasks, a new task starts there', [await rows(), await dad.evaluate(() => { openTaskEditor(null); const z = document.getElementById('edit-task-zone').value; document.getElementById('task-editor-dialog').close(); return z; })], ['T2', 'b']);

    const hold = async (id) => {
      const at = await dad.evaluate((x) => { const b = document.querySelector(`[data-hold-zone="${x}"]`); b.scrollIntoView({ inline: 'center' }); const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, id);
      await dad.mouse.move(...at); await dad.mouse.down(); await dad.waitForTimeout(800); await dad.mouse.up();
    };
    await hold('b');
    await dad.fill('#zone-zh', '浴室<b>');
    await tap('#zone-save');
    await dad.waitForFunction(() => !document.getElementById('zone-dialog').open);
    eq('a zone is renamed by holding it', [cloud().zones.map((z) => `${z.id}:${z.labelZh}/${z.labelEn}`).join(), byId('T2').zone], ['a:区a/Zone a,b:浴室＜b＞/Zone b,c:区c/Zone c', 'b']);
    await tap('[data-add-zone]');
    await tap('[data-zone-idea="0"]');
    await tap('#zone-save');
    await dad.waitForFunction(() => !document.getElementById('zone-dialog').open);
    eq('a zone can be added and is shown', [cloud().zones.length, cloud().zones[3].labelEn, await dad.evaluate(() => listedZone()) === cloud().zones[3].id], [4, 'My Room', true]);
    // The other parent changes a price at the same time
    dbSet(['starquest_families', 'LIST'], { ...cloud(), updatedAt: Date.now() + 5, tasks: cloud().tasks.map((q) => (q.id === 'T1' ? { ...q, basePoints: 125 } : q)) });
    await hold('a');
    await tap('#zone-delete');
    await tap('#zone-delete-confirm');
    await dad.waitForFunction(() => !document.getElementById('zone-dialog').open);
    eq('deleting a zone keeps its tasks, only its daily tidy task goes off', [cloud().zones.map((z) => z.id).slice(0, 2), ['T1', 'T3', 'ZONE-a'].map((id) => byId(id)).map((q) => [q.zone, q.enabled, (q.zones || []).length]), byId('T1').basePoints], [['b', 'c'], [['', true, 0], ['', false, 0], ['', false, 0]], 125]);
    await tap('[data-task-zone="none"]');
    eq('tasks without a zone have their own button', await rows(), 'T1,T4,T3,ZONE-a');
    eq('any other limit can be set in the editor', await dad.evaluate(() => {
      openTaskEditor('T1');
      const c = document.getElementById('edit-task-cap'); c.value = 'other'; c.dispatchEvent(new Event('change'));
      document.getElementById('custom-cap-days').value = 5; document.getElementById('custom-cap-max').value = 2; document.getElementById('save-custom-cap-btn').click();
      document.getElementById('task-editor-form').requestSubmit();
      return state.tasks.find((q) => q.id === 'T1').cap;
    }), { period: 'days', intervalDays: 5, max: 2 });
  }

  async function toolTests() {
    const dad = await device('tools dad', 'parent.html', 'TOOL');
    await dad.evaluate(() => connectAndSyncCloud());
    await settle(dad);
    const kid = await device('tools kid', '', 'TOOL');
    const cloud = () => dbGet(['starquest_families', 'TOOL']);
    const byId = (id) => cloud().tasks.find((t) => t.id === id);
    const show = (tab, page) => dad.evaluate(([t, p]) => openParentSub(t, p), [tab, page]);
    const preview = async (text) => {
      if (!await dad.evaluate(() => document.getElementById('ai-task-dialog')?.open)) { await show('tasks', 'list'); await dad.locator('[data-tool-ai]').click(); }
      await dad.fill('#ai-import-text', text);
      await dad.locator('#ai-preview-btn').click();
      return dad.evaluate(() => [document.querySelectorAll('#ai-import-errors li').length, document.querySelectorAll('[data-plan-item]').length, !document.getElementById('ai-apply-btn').classList.contains('hidden')]);
    };
    const json = (...tasks) => JSON.stringify({ tasks });
    const dog = { title: '喂狗', titleEn: 'Feed the dog', desc: '早上 <8 点', points: 50, category: 'housekeeping', zone: '花园', limit: '1/day' };

    // What the AI receives
    await dad.evaluate(() => { state.notifications.ntfyTopic = '918273'; navigator.clipboard.writeText = async (t) => { window.copied = t; }; });
    await show('tasks', 'list');
    await dad.locator('[data-tool-ai]').click();
    await dad.locator('#ai-copy-btn').click();
    const prompt = await dad.evaluate(() => window.copied);
    eq('AI text has tasks and no secrets', [prompt.includes('"id":"HLT-MILK"'), prompt.includes('TOOL'), prompt.includes('918273'), prompt.includes('mock.test')], [true, false, false, false]);
    eq('exported tasks import back without changes', await preview(prompt.slice(prompt.indexOf('{"tasks":[\n'))), [0, 0, false]);

    // A task without a zone: through the editor, over the cloud, on the kid's device and back through the AI text
    await dad.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); openTaskEditor(); });
    if (process.env.SHOT_DIR) { await dad.evaluate(() => { document.getElementById('edit-task-domain').value = 'study'; }); await shot(dad, 'editor'); }
    eq('a new task starts without a zone', await dad.inputValue('#edit-task-zone'), '');
    await dad.fill('#edit-task-title-en', 'Read a book');
    await dad.evaluate(() => { document.getElementById('edit-task-domain').value = 'study'; });
    await dad.locator('#edit-task-icon-btn').click();
    if (process.env.SHOT_DIR) await shot(dad, 'icons');
    eq('the icon list opens on the group of the category, none twice, the usual sports are there', await dad.evaluate(() => { const l = [...document.querySelectorAll('[data-pick-icon]')].map((b) => b.dataset.pickIcon); return [document.querySelector('[data-icon-group][aria-pressed="true"]').textContent, l.length - new Set(l).size, l.length > 300, [...'🏓🏀⚽🏸🎾🏊🚲'].every((x) => l.includes(x))]; }), ['📚学习', 0, true, true]);
    await dad.locator('[data-icon-group="0"]').click();
    eq('a tab jumps to its group', await dad.evaluate(() => { const box = document.getElementById('edit-task-icon-groups'), b = document.querySelector('[data-pick-icon="🏓"]').getBoundingClientRect(), r = box.getBoundingClientRect(); return b.top >= r.top && b.bottom <= r.bottom; }), true);
    await dad.locator('[data-pick-icon="📖"]').click();
    eq('a tap picks it and goes back to the task', await dad.evaluate(() => [document.getElementById('icon-dialog').open, document.getElementById('task-editor-dialog').open, document.getElementById('edit-task-icon-shown').textContent]), [false, true, '📖']);
    await dad.locator('#task-editor-form').evaluate((f) => f.requestSubmit());
    await dad.evaluate(() => openTaskEditor('UPK-01'));
    await dad.selectOption('#edit-task-zone', '');
    await dad.locator('#task-editor-form').evaluate((f) => f.requestSubmit());
    await settle(dad);
    for (let i = 0; i < 20 && !(await kid.evaluate(async () => { await pullFromCloud(true, false); return loadState().tasks.find((t) => t.id === 'UPK-01').zone === ''; })); i++) await settle(dad); // a busy computer sends later
    eq('"no zone" reaches the kid and matches no zone filter', await kid.evaluate(() => { const s = loadState(); return ['Read a book', 'No Floor Snacks (Week)'].map((n) => { const t = s.tasks.find((x) => x.titleEn === n); return [t.icon, t.zone, taskMatchesZone(t, 'all'), QUEST_ZONES.some((z) => taskMatchesZone(t, z.id))]; }); }), [['📖', '', true, false], ['🍿', '', true, false]]);
    await dad.evaluate(() => openTaskEditor(state.tasks.find((t) => t.titleEn === 'Read a book').id));
    eq('the editor keeps "no zone"', await dad.inputValue('#edit-task-zone'), '');
    await dad.evaluate(() => document.getElementById('task-editor-dialog').close());
    await show('tasks', 'list');
    await dad.locator('[data-tool-ai]').click();
    await dad.locator('#ai-copy-btn').click();
    const again = await dad.evaluate(() => window.copied);
    eq('AI text keeps "no zone"', await preview(again.slice(again.indexOf('{"tasks":[\n'))), [0, 0, false]);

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
    const reply = 'Here you go:\n```json\n{“tasks”:[' + [dog, { id: 'HLT-BRUSH-AM', points: 75, limit: '2/day' }, { id: 'RAR-TENNIS', enabled: false }, { id: 'DDL-HW', points: 'auto', stars: 3, photo: 'required' }].map((t) => JSON.stringify(t)).join(',') + ',]}\n```\nDone';
    eq('AI reply with prose, curly quotes and a trailing comma', await preview(reply), [0, 4, true]);
    if (process.env.SHOT_DIR) { await shot(dad, 'import'); }
    await dad.locator('#ai-apply-btn').click();
    await dad.waitForFunction(() => !document.getElementById('ai-task-dialog').open);
    await settle(dad);
    const fed = cloud().tasks.find((t) => t.titleEn === 'Feed the dog');
    eq('import adds, edits and turns off tasks in Firebase', [fed.basePoints, fed.zone, fed.cap, fed.desc, byId('HLT-BRUSH-AM').basePoints, byId('HLT-BRUSH-AM').cap.max, byId('RAR-TENNIS').enabled, byId('DDL-HW').photoPolicy], [50, 'garden', { period: 'day', max: 1 }, '早上 ＜8 点', 75, 2, false, 'required']);
    eq("import keeps the other parent's newer price", byId('RAR-02').basePoints, 275);
    eq('imported tasks are shown on top and can be edited', await dad.evaluate((id) => {
      const rows = [...document.querySelectorAll('#view-container [data-edit-task]')];
      rows.find((r) => r.dataset.editTask === id).click();
      const got = [rows.slice(0, 5).filter((r) => r.textContent.includes('🆕')).length,  document.getElementById('edit-task-title').value, document.getElementById('edit-task-zone').value];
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
    await show('tasks', 'list');
    if (process.env.SHOT_DIR) { await shot(dad, 'tasks'); }
    await dad.locator('[data-tool-ai]').click();
    await dad.locator('[data-tool-undo]').click();
    await dad.waitForFunction(() => !document.getElementById('ai-task-dialog').open);
    await settle(dad);
    eq('undo removes new tasks and restores old values', [byId(fed.id) === undefined, byId('HLT-BRUSH-AM').basePoints, byId('HLT-BRUSH-AM').cap.max, byId('RAR-TENNIS').enabled, byId('RAR-02').basePoints], [true, 50, 1, true, 275]);

    await show('tasks', 'economy');
    await dad.fill('[data-slot-rate="1"]', '80');
    await dad.locator('#save-advanced-assets-btn').click();
    await settle(dad);
    eq('exchange rate can be edited', cloud().redeemAssets[1].coinsPerUnit, 80);

    // Backup and restore
    const earn = (id, points) => kid.evaluate(async ([i, p]) => { state.profile.currentPoints += p; state.ledger.unshift({ id: i, type: 'earn', title: 'x', points: p, time: new Date().toISOString() }); saveState(true); }, [id, points]);
    await earn('L-before', 400);
    await settle(kid);
    await show('settings', 'backup');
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
    await empty.evaluate(() => openParentSub('settings', 'backup'));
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
      const p = computeAdaptiveProposal({ strength });
      const lim = ADAPTIVE_STRENGTH_PRESETS[strength];
      const moved = [...p.boosted, ...p.cooled];
      return [p.boosted.length > 0, p.cooled.some((x) => x.taskId === 'RAR-02') && p.cooled.some((x) => x.taskId === 'HLT-MILK'), moved.filter((x) => x.points > x.basePoints * lim.maxMult + 0.01 || x.points < x.basePoints * lim.minMult - 0.01).length, moved.some((x) => x.taskId === 'ZONE-car')];
    }));
    eq('adjustments go the right way, stay in limits and skip new tasks', res, Array(3).fill([true, true, 0, false]));

    await dad.evaluate(() => { openParentSub('tasks', 'economy'); });
    const card = () => dad.evaluate(() => { openParentSub('tasks', 'economy'); return document.getElementById('adaptive-status').innerText; });
    if (process.env.SHOT_DIR) { await dad.evaluate(() => { openParentSub('tasks', 'economy'); document.getElementById('caasi-adaptive-card').scrollIntoView({ block: 'center' }); }); await shot(dad, 'adaptive-manual'); }
    eq('Manual is the default: suggestions are counted, nothing changes', [await dad.evaluate(() => [getAdaptiveEngineConfig().auto, adaptiveAutoReview(), getAppliedAdaptiveRecord()]), /[1-9]\d* (条建议|suggestions)/.test(await card())], [[false, false, null], true]);
    await dad.locator('[data-open-adaptive-review]').click();
    const picks = dad.locator('[data-adaptive-pick]');
    const skippedId = await picks.first().getAttribute('data-adaptive-pick');
    await picks.first().click();
    eq('a suggestion can be unticked', [await picks.first().isChecked(), await dad.evaluate(() => (window.__todayReviewSelected || new Set()).size)], [false, 0]);
    if (process.env.SHOT_DIR) { await shot(dad, 'adaptive'); }
    await dad.locator('#adaptive-review-apply').evaluate((b) => b.click()); // off-screen without the CDN styles
    await settle(dad);
    const ov = engine().appliedByKid.kid_1.overrides;
    eq('approved adjustments reach Firebase without the unticked one', [engine().auto, 'RAR-02' in ov, skippedId in ov], [false, true, false]);
    const kid = await device('adaptive kid', '', 'ADAPT');
    await kid.waitForTimeout(300);
    eq('kid gets the adjusted price', await kid.evaluate(() => getLiveTaskPoints(state.tasks.find((t) => t.id === 'RAR-02'))), ov['RAR-02'].points);
    eq('no automatic change on the day of an approval', await dad.evaluate(() => adaptiveAutoReview()), false);
    // Reviewing again compares with the prices in force, not with the base prices
    const review = async (strength) => {
      await dad.evaluate(() => { openParentSub('tasks', 'economy'); });
      await dad.locator('[data-open-adaptive-review]').click();
      if (strength) await dad.locator(`[data-review-strength="${strength}"]`).evaluate((b) => b.click());
      return dad.evaluate(() => [...document.querySelectorAll('[data-adaptive-pick]')].map((c) => [c.dataset.adaptivePick, c.checked]));
    };
    const close = () => dad.locator('#adaptive-review-reject').evaluate((b) => b.click());
    eq('a second review lists only the price turned down before, unticked', await review(), [[skippedId, false]]);
    await dad.locator(`[data-adaptive-pick="${skippedId}"]`).evaluate((b) => b.click());
    await dad.locator('#adaptive-review-apply').evaluate((b) => b.click());
    await settle(dad);
    eq('approving the rest keeps the earlier adjustments', [engine().appliedByKid.kid_1.overrides['RAR-02'].points, skippedId in engine().appliedByKid.kid_1.overrides], [ov['RAR-02'].points, true]);
    eq('nothing left to adjust: the dialog says so and offers no apply button', [await review(), await dad.evaluate(() => [Boolean(document.getElementById('adaptive-up-to-date')), document.getElementById('adaptive-review-apply').classList.contains('hidden')])], [[], [true, true]]);
    if (process.env.SHOT_DIR) { await shot(dad, 'adaptive-done'); }
    await close();
    eq('another strength shows changes from the current price', (await review('strong')).length > 0, true);
    if (process.env.SHOT_DIR) { await shot(dad, 'adaptive-strong'); }
    await close();
    // Auto: once a day one small step towards the proposal, without anybody approving
    const live = (p, id) => p.evaluate((x) => getLiveTaskPoints(state.tasks.find((t) => t.id === x)), id);
    const before = await dad.evaluate(() => {
      const rec = getAppliedAdaptiveRecord();
      rec.overrides = {}; rec.skipped = { 'HLT-MILK': computeAdaptiveProposal().overrides['HLT-MILK'].points };
      rec.autoAt = Date.now() - 86400000;
      const p = computeAdaptiveProposal();
      return Object.fromEntries([...p.boosted, ...p.cooled].map((x) => [x.taskId, [x.basePoints, x.points]]));
    });
    await card();
    await dad.locator('[data-adaptive-auto="true"]').evaluate((b) => b.click());
    await settle(dad);
    const day1 = engine().appliedByKid.kid_1;
    const stepOk = Object.entries(before).filter(([id]) => id !== 'HLT-MILK').every(([id, [from, to]]) => { const now = day1.overrides[id]?.points ?? from; return Math.sign(now - from) === Math.sign(to - from) && Math.abs(now - from) <= Math.max(25, Math.round(from / 250) * 25); });
    eq('the daily check moves every price one step by itself', [Object.keys(before).length > 3, stepOk], [true, true]);
    eq('it leaves a price the parent turned down', 'HLT-MILK' in day1.overrides, false);
    await dad.evaluate(() => pullFromCloud(true, false)); await settle(dad);
    eq('only once a day', engine().updatedAt, engine().appliedByKid.kid_1 && await dad.evaluate(() => { adaptiveAutoReview(); return getAdaptiveEngineConfig().updatedAt; }));
    await dad.evaluate(() => { for (let d = 0; d < 12; d++) { getAppliedAdaptiveRecord().autoAt = Date.now() - 86400000; adaptiveAutoReview(); } });
    await settle(dad);
    eq('after some days it reaches the proposal and stays there', Object.entries(before).filter(([id, [, to]]) => id !== 'HLT-MILK' && engine().appliedByKid.kid_1.overrides[id]?.points !== to).map(([id]) => id), []);
    await kid.evaluate(() => pullFromCloud(true, false));
    eq('the kid sees the new price and never changes it', [await live(kid, 'RAR-02'), await kid.evaluate(() => { getAppliedAdaptiveRecord().autoAt = 0; return adaptiveAutoReview(); })], [before['RAR-02'][1], false]);

    // A parent device that has not loaded the engine settings yet saves something else
    const mum = await device('adaptive mum', 'parent.html', 'ADAPT');
    await mum.evaluate(() => { state.adaptiveEngine = null; saveState(true, false, 'config'); });
    await settle(mum);
    eq('an unrelated save does not switch Auto off', engine().auto, true);
    // Manual: prices stay, nothing moves by itself, a review by hand still works
    if (process.env.SHOT_DIR) { await dad.evaluate(() => { openParentSub('tasks', 'economy'); document.getElementById('caasi-adaptive-card').scrollIntoView({ block: 'center' }); }); await shot(dad, 'adaptive-auto'); }
    await card();
    await dad.locator('[data-adaptive-auto="false"]').evaluate((b) => b.click());
    await settle(dad);
    eq('Manual keeps the prices and stops the daily check', [engine().auto, await live(dad, 'RAR-02'), await dad.evaluate(() => { getAppliedAdaptiveRecord().autoAt = 0; return adaptiveAutoReview(); })], [false, before['RAR-02'][1], false]);
    await review('strong');
    await dad.locator('#adaptive-review-apply').evaluate((b) => b.click());
    await settle(dad); await kid.evaluate(() => pullFromCloud(true, false));
    eq('a review by hand works in Manual', [engine().auto, engine().strength, await live(kid, 'RAR-02') < before['RAR-02'][1]], [false, 'strong', true]);
    await dad.evaluate(() => document.querySelector('[data-adaptive-restore]').click());
    await settle(dad); await kid.evaluate(() => pullFromCloud(true, false));
    eq('restore brings back the set price', await live(kid, 'RAR-02'), before['RAR-02'][0]);
    eq('v60 settings: off had no prices in force, on keeps them, both start in Manual', await kid.evaluate(() => [false, true].map((enabled) => { state.adaptiveEngine = { enabled, mode: 'forward', appliedByKid: { kid_1: { overrides: { 'RAR-02': { points: 25, basePoints: 200 } } } } }; return [Boolean(getAppliedAdaptiveRecord('kid_1')), getAdaptiveEngineConfig().auto]; })), [[false, false], [true, false]]);
  }

  async function chadTests() {
    // A kid who already plays with another theme
    const kidData = (profile) => ({ updatedAt: Date.now() - 3600000, profile, ledger: [], submissions: [], redemptions: [] });
    const family = { updatedAt: 1, zoneTasksVersion: 1, kids: [{ id: 'kid_1', name: 'Kid' }] };
    dbSet(['starquest_families', 'CHAD'], family);
    dbSet(['starquest_families', 'CHAD_kids', 'kid_1'], kidData({ activeTheme: 'minecraft', unlockedThemes: ['nintendo', 'minecraft'], selectedFormTier: 1, baseLevel: 22, masteryXP: 40, currentPoints: 900 }));
    dbGet(['starquest_families', 'CHAD_kids', 'kid_1']).ledger.push({ id: 'L-THM-1', type: 'spend', title: 'Unlocked Theme: Minecraft', points: -500, time: new Date(Date.now() - 9e8).toISOString() });
    const kid = await device('chad kid', '', 'CHAD');
    await kid.evaluate(() => { caasiSky.hat = () => ''; }); // whatever the day
    await kid.evaluate(() => pullFromCloud(true, false));
    await kid.evaluate(() => { state.childTab = 'themes'; state.shopSubTab = 'themes'; renderShell(); });
    const look = () => kid.evaluate(() => [document.documentElement.dataset.theme, document.querySelector('#stage-hero-avatar img').getAttribute('src').split('?')[0], state.profile.currentPoints]);
    const banner = () => kid.locator('#stage-chest-dot').evaluate((b) => !b.classList.contains('hidden'));
    eq('3D Chad waits in the chest, pixel Chad is free, a theme that was taken out gives way to pixel Chad', [(await look())[0], await kid.evaluate(() => [getDisplayTier(), ...state.profile.unlockedThemes].join()), await banner(), await kid.locator('#view-container img[alt="Chad the Chicken 3D"]').count()], ['chad', '7,chad,minecraft', true, 0]);
    await kid.locator('#stage-chest-btn').evaluate((b) => b.click()); await kid.waitForFunction(() => document.getElementById('loot-dialog').open);
    if (process.env.SHOT_DIR) { await shot(kid, 'gift'); }
    await kid.locator('#claim-loot-confirm-btn').evaluate((b) => b.click());
    await settle(kid);
    for (let i = 0; i < 100 && !dbGet(['starquest_families', 'CHAD_kids', 'kid_1']).profile.giftsClaimed; i++) await kid.waitForTimeout(100); // the 3D farm starts at the same time and keeps the page busy
    const saved = dbGet(['starquest_families', 'CHAD_kids', 'kid_1']).profile;
    eq('claiming is free, applies at once and is saved', [saved.activeTheme, saved.giftsClaimed, saved.currentPoints, await kid.locator('#loot-dialog').evaluate((d) => d.open), await banner()], ['chad_poly', ['chad_poly'], 900, false, false]);
    eq('Chad starts at the form for the level', await look(), ['chad_poly', './themes/chad_poly/form-6.webp', 900]);
    await kid.evaluate(() => pullFromCloud(true, true));
    eq('the gift comes only once, even in another theme', await kid.evaluate(() => { state.profile.activeTheme = 'chad'; renderShell(); const r = [getPendingGift(), state.profile.unlockedThemes.includes('chad_poly')]; state.profile.activeTheme = 'chad_poly'; renderShell(); return r; }), [null, true]);
    const levels = [0, 2, 3, 6, 10, 15, 20, 30, 40, 50, 99];
    eq('Chad grows with the level', await kid.evaluate((ls) => ls.map((l) => getEvolutionInfo(l, 'chad_poly').tier), levels), [1, 2, 2, 4, 5, 6, 7, 9, 9, 10, 10]);
    eq('a theme without levels has three forms', await kid.evaluate((ls) => ls.map((l) => getEvolutionInfo(l, 'nintendo').tier), levels), [1, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3]);
    await kid.evaluate(() => openEvoArmoryModal());
    eq('album shows ten forms, seven unlocked', [await kid.locator('#evo-forms-grid > *').count(), await kid.locator('[data-select-evo]').count()], [10, 7]);
    await kid.locator('[data-select-evo="2"]').evaluate((b) => b.click());
    eq('an earlier Chad can be worn', (await look())[1], './themes/chad_poly/form-chick.webp');
    await kid.evaluate(() => { document.getElementById('evo-armory-dialog').close(); state.profile.baseLevel = 30; checkEvolutionUnlock(22); renderShell(); });
    await kid.waitForFunction(() => document.getElementById('evo-reveal-dialog').open);
    eq('levelling up shows the new Chad', [(await look())[1], await kid.locator('#evo-reveal-kicker').textContent(), await kid.evaluate(() => state.profile.selectedFormTier)], ['./themes/chad_poly/form-big.webp', 'CHAD GREW UP!', 1]);
    eq('on a holiday he wears a hat', await kid.evaluate(() => { caasiSky.hat = () => 'wealth'; renderShell(); const src = document.querySelector('#stage-hero-avatar img').getAttribute('src').split('?')[0]; caasiSky.hat = () => ''; renderShell(); return src; }), './themes/chad_poly/form-wealth.webp');
    const closeShop = await sellSpace(kid);
    eq('a locked theme cannot be worn, 500 C open it', await kid.evaluate(() => {
      document.querySelectorAll('dialog[open]').forEach((d) => d.close());
      state.childTab = 'themes'; state.profile.activeTheme = 'space'; saveState(false); renderShell();
      const r = [state.profile.activeTheme, state.profile.currentPoints, document.querySelectorAll('#view-container .theme-lock').length];
      document.querySelector('[data-buy-theme="space"]').click(); document.getElementById('buy-theme-confirm').click(); renderShell();
      r.push(state.profile.activeTheme, state.profile.currentPoints, document.querySelectorAll('#view-container .theme-lock').length);
      state.profile.activeTheme = 'chad_poly'; state.profile.currentPoints = 900; saveState(true); renderShell();
      return r;
    }), ['chad', 900, 1, 'space', 400, 0]);
    await closeShop();
    await kid.evaluate(() => renderShell());
    eq('the base theme is never offered', await kid.evaluate(() => [Object.keys(THEMES), Boolean(THEMES.nintendo)]), [['chad_poly', 'chad'], true]);
    eq('all theme images and fonts load', await kid.evaluate(async () => {
      const urls = Object.values(THEMES).flatMap((t) => [...t.forms.map((f) => f.img), t.stageImg, t.chestImg]).filter((u) => u.startsWith('./themes/'));
      const bad = [];
      await Promise.all(urls.map(async (src) => { const i = new Image(); i.src = src; try { await i.decode(); } catch (e) { bad.push(src); } }));
      for (const id of ['chad', 'chad_poly']) { useThemeStyles(id); for (const f of document.fonts) if (/Jersey|Fredoka|Fusion|KuaiLe|Icons/.test(f.family)) await f.load().catch(() => bad.push(f.family)); }
      useThemeStyles('chad_poly');
      return [urls.length, bad];
    }), [24, []]);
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
    eq('the kid pages use the letters and icons of the theme', await kid.evaluate(async () => { renderShell(); await document.fonts.load('20px "Chad Icons"', '📚'); await document.fonts.load('20px "Chad 3D Icons"', '📚'); return [/^"Chad (3D )?Icons"/.test(getComputedStyle(document.querySelector('#hud-points')).fontFamily), [...document.fonts].some((f) => /Icons/.test(f.family) && f.status === 'loaded')]; }), [true, true]);
    eq('parent screens keep their own look', await dad.evaluate(() => { renderShell(); return [state.profile.activeTheme, document.documentElement.dataset.theme, document.getElementById('caasi-theme-css').textContent.length < 200]; }), ['chad_poly', 'nintendo', true]);

    // Archived themes: only parents see them, until one is released
    const shelf = () => kid.evaluate(() => { state.childTab = 'themes'; renderShell(); return [Object.keys(THEMES).join(), document.querySelectorAll('[data-buy-theme]').length]; });
    const press = async () => { await dad.evaluate(() => { openParentSub('settings', 'themes'); document.querySelector('[data-release-theme="godzilla"]').click(); }); await settle(dad); await kid.evaluate(() => pullFromCloud(true, false)); await kid.evaluate(() => checkThemes()); await settle(kid); };
    eq('parents see the archive', await dad.evaluate(async () => { await checkThemes(); openParentSub('settings', 'themes'); return [document.querySelectorAll('[data-archived]').length, document.querySelectorAll('[data-archived].is-locked').length]; }), [7, 7]);
    const before = await shelf(); await press();
    const opened = await shelf();
    await kid.evaluate(() => { state.profile.currentPoints = 900; document.querySelector('[data-buy-theme="godzilla"]').click(); document.getElementById('buy-theme-confirm').click(); renderShell(); }); await settle(kid);
    await kid.reload(); await kid.waitForFunction(() => window.__caasiKeeperLoaded);
    const worn = await kid.evaluate(() => [state.profile.activeTheme, document.documentElement.dataset.theme, state.profile.currentPoints]);
    await dad.evaluate(() => pullFromCloud(true, false)); await settle(dad);
    const dadSees = await dad.evaluate(() => state.profile.activeTheme);
    await press(); const closed = await shelf(), after = await kid.evaluate(() => state.profile.activeTheme);
    await press();
    eq('a released theme can be bought, taken back and stays the kid\'s', [before, opened, worn, dadSees, closed, after, await kid.evaluate(() => state.profile.unlockedThemes.includes('godzilla'))],
      [['chad_poly,chad', 0], ['chad_poly,chad,godzilla', 1], ['godzilla', 'godzilla', 400], 'godzilla', ['chad_poly,chad', 0], 'chad', true]);

    // A kid who claimed pixel Chad in v57 and wears an earlier form
    dbSet(['starquest_families', 'V57'], family);
    dbSet(['starquest_families', 'V57_kids', 'kid_1'], kidData({ activeTheme: 'chad', unlockedThemes: ['chad', 'nintendo'], chadGiftClaimed: true, chadFormTier: 2, baseLevel: 12, currentPoints: 50 }));
    const old = await device('v57 kid', '', 'V57');
    await old.evaluate(() => pullFromCloud(true, false));
    eq('a v57 kid keeps pixel Chad and gets the 3D gift', await old.evaluate(() => { renderShell(); return [document.documentElement.dataset.theme, getDisplayTier(), getPendingGift()?.id, state.profile.currentPoints]; }), ['chad', 2, 'chad_poly', 50]);
  }

  // Themes come from the server, without an app update
  async function themeTests() {
    const kid = await device('theme kid', '', 'THEME');
    const cloudFiles = {}; // path → text served to this device instead of the file on disk (null = missing)
    await kid.context().route('**/themes/**', (route) => {
      const text = cloudFiles[new URL(route.request().url()).pathname];
      if (text === undefined) return route.continue();
      return text === null ? route.fulfill({ status: 404 }) : route.fulfill({ body: text });
    });
    const index = JSON.parse(fs.readFileSync(path.join(root, 'themes/index.json'), 'utf8'));
    const poly = JSON.parse(fs.readFileSync(path.join(root, 'themes/chad_poly/theme.json'), 'utf8'));
    const publish = async (id, rev, def, css) => {
      if (def) Object.assign(cloudFiles, { [`/themes/${id}/theme.json`]: typeof def === 'string' ? def : JSON.stringify(def), [`/themes/${id}/theme.css`]: css });
      const at = index.themes.findIndex((t) => t.id === id);
      if (at < 0) index.themes.push({ id, rev }); else index.themes[at] = { id, rev };
      cloudFiles['/themes/index.json'] = JSON.stringify(index);
    };
    const space = { ...poly, id: 'space', name: 'Space', shortEn: 'Space', shortZh: '太空', cost: 0, free: true, gift: undefined, stageImg: 'bg.webp', forms: [{ img: 'a.webp', nameEn: 'Rookie', nameZh: '新手' }] };
    await publish('space', 'aaa1', space, '[data-theme="space"] { --surface: #112233; }');
    eq('a new theme arrives while the app is open', await kid.evaluate(async () => { const changed = await checkThemes(); state.profile.activeTheme = 'space'; saveState(true); renderShell(); return [changed, state.profile.unlockedThemes.includes('space'), document.documentElement.dataset.theme, getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()]; }), [true, true, 'space', '#112233']);
    await publish('space', 'aaa2', { ...space, name: 'Deep Space' }, '[data-theme="space"] { --surface: #445566; }');
    eq('a changed theme replaces the old one', await kid.evaluate(async () => { await checkThemes(); return [THEMES.space.name, getComputedStyle(document.documentElement).getPropertyValue('--surface').trim()]; }), ['Deep Space', '#445566']);
    await publish('space', 'aaa3', '{ broken', '');
    await publish('empty', 'bbb1', { id: 'empty', name: 'Empty' }, '');
    eq('broken themes are skipped and the last good copy stays', await kid.evaluate(async () => { await checkThemes(); renderShell(); return [THEMES.space.name, 'empty' in THEMES, document.documentElement.dataset.theme]; }), ['Deep Space', false, 'space']);
    cloudFiles['/themes/index.json'] = null;
    await kid.evaluate(() => saveState(false));
    await kid.reload();
    await kid.waitForFunction(() => window.__caasiKeeperLoaded);
    eq('without the theme server the downloaded themes still start', await kid.evaluate(() => [Object.keys(THEMES).length, document.documentElement.dataset.theme]), [3, 'space']);
    eq('a first start without themes falls back and keeps the choice', await kid.evaluate(() => { localStorage.removeItem('caasi_themes_v1'); saveState(false); }).then(() => kid.reload()).then(() => kid.waitForFunction(() => window.__caasiKeeperLoaded)).then(() => kid.evaluate(() => { renderShell(); return [Object.keys(THEMES).join(), document.documentElement.dataset.theme, state.profile.activeTheme]; })), ['', 'nintendo', 'space']);
    delete cloudFiles['/themes/index.json'];
    eq('themes come back once the server answers', await kid.evaluate(async () => { await checkThemes(); return Object.keys(THEMES).length; }), 2);

    // With the real service worker: themes survive without a network
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route((u) => u.hostname !== 'localhost', (r) => r.abort());
    const page = await ctx.newPage();
    await page.goto(base);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => navigator.serviceWorker.controller).catch(() => {});
    await page.reload();
    await page.waitForFunction(() => window.__caasiKeeperLoaded && window.caasiEvening && THEMES.chad_poly);
    await page.evaluate(() => { caasiEvening.paused = true; }); // the evening suite asks by hand
    await page.evaluate(() => { claimGift(THEMES.chad_poly); });
    await page.waitForFunction(async () => (await (await caches.open('caasi-themes-v1')).keys()).filter((k) => k.url.includes('chad_poly/form-')).length === 13);
    await page.waitForFunction(async () => (await (await caches.open('caasi-themes-v1')).keys()).some((k) => k.url.includes('chad_poly/scene3d.js')));
    const asked = []; page.on('request', (r) => { if (/\.(js|css|html)(\?|$)|\/$/.test(r.url()) && r.url().startsWith(base) && !r.url().includes('/sw.js')) asked.push(r); });
    await page.reload();
    await page.waitForFunction(() => window.__caasiKeeperLoaded && !document.documentElement.classList.contains('booting'));
    eq('the installed app opens from the device, without waiting for the server', [asked.length > 10, (await Promise.all(asked.map(async (r) => (await r.response())?.fromServiceWorker() ? '' : r.url()))).filter(Boolean).join(), await page.waitForFunction(() => getComputedStyle(document.getElementById('boot')).visibility === 'hidden', null, { timeout: 5000 }).then(() => 'hidden')], [true, '', 'hidden']);
    page.on('console', (m) => { if (m.type() === 'warning' && m.text().startsWith('keeper')) console.log(`  (the farm did not start: ${m.text().slice(0, 200)})`); });
    await ctx.setOffline(true);
    await page.reload();
    await page.waitForFunction(() => window.__caasiKeeperLoaded);
    eq('3D Chad works offline, the live scene too', await page.evaluate(async () => {
      renderShell();
      const img = () => document.querySelector('#stage-hero-avatar img'), live = () => document.querySelector('.finch-stage-bg').classList.contains('is-live');
      for (let i = 0; i < 200 && !(img().naturalWidth && live()); i++) await new Promise((r) => setTimeout(r, 200));
      return [document.documentElement.dataset.theme, img().naturalWidth, live()];
    }), ['chad_poly', 480, true]);
    // An iPad with Reduce Motion showed a frozen farm before v77
    const moves = () => page.evaluate(async () => {
      const seen = new Set(), o = Object.assign(document.createElement('canvas'), { width: 160, height: 90 }).getContext('2d', { willReadFrequently: true }); renderShell();
      for (let i = 0; i < 60 && seen.size < 6; i++) { await new Promise((r) => setTimeout(r, 200)); await new Promise((r) => requestAnimationFrame(() => { o.drawImage(document.querySelector('.scene-live canvas'), 0, 0, 160, 90); seen.add(o.getImageData(0, 0, 160, 90).data.join()); r(); })); }
      return [matchMedia('(prefers-reduced-motion: reduce)').matches, seen.size];
    });
    // The graphics fail twice, as on a tablet that is short of memory: the farm comes to life by itself
    await page.addInitScript(() => { let n = 0; const get = HTMLCanvasElement.prototype.getContext; window.refused = () => n; HTMLCanvasElement.prototype.getContext = function (type, ...a) { return String(type).startsWith('webgl') && ++n <= 4 ? null : get.call(this, type, ...a); }; });
    await page.reload(); await page.waitForFunction(() => window.__caasiKeeperLoaded);
    eq('a farm that cannot start tries again', await page.waitForFunction(() => window.refused() > 4 && document.querySelector('.finch-stage-bg').classList.contains('is-live'), null, { timeout: 40000 }).then(() => true, () => false), true);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    eq('with Reduce Motion the farm still moves', await moves(), [true, 6]);
    eq('and everything else too', await page.evaluate(() => { Juice.celebrate('⭐', 'x', ' '); Juice.sendOff(['⭐']); Juice.coinFountain(3); document.querySelector('.finch-stage-bg').classList.add('stage-tapped'); return [document.querySelectorAll('.kid-party').length, document.querySelectorAll('.kid-letter').length, document.querySelectorAll('.flying-coin').length, getComputedStyle(document.querySelector('.kid-party b')).animationName, getComputedStyle(document.querySelector('#stage-hero-avatar img')).animationName !== 'none']; }), [1, 1, 3, 'kidBig', true]);
  }

  // The keeper's mood, the four categories and the daily coins
  async function keeperTests() {
    const DAY = 86400000;
    const base = { zone: 'kid_room', basePoints: 100, deadlineType: 'none', photoPolicy: 'none', enabled: true, cap: { period: 'day', max: 1 } };
    const tasks = [['T1', 'housekeeping'], ['T2', 'housekeeping'], ['T3', 'study'], ['M1', 'health']].map(([id, domain]) => ({ ...base, id, title: id, titleEn: id, domain }));
    const family = (days, more = {}) => ({ updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 3, kids: [{ id: 'kid_1', name: 'Kid' }], tasks, keeper: { cats: ['study', 'housekeeping'], pace: 'normal', fine: 100, paused: false, since: Date.now() - days * DAY, ...more } });
    const bucket = { updatedAt: Date.now() - 3600000, profile: { activeTheme: 'chad_poly', unlockedThemes: ['nintendo', 'chad_poly'], giftsClaimed: ['chad_poly'], currentPoints: 250, baseLevel: 22 }, ledger: [], submissions: [], redemptions: [] };
    const start = (code, days, more) => { dbSet(['starquest_families', code], family(days, more)); dbSet(['starquest_families', `${code}_kids`, 'kid_1'], bucket); };

    start('KEEP', 0);
    const kid = await device('keeper kid', '', 'KEEP');
    await kid.evaluate(() => pullFromCloud(true, true));
    const mood = await kid.evaluate((D) => {
      state.tasks = state.tasks.filter((t) => /^[TM]\d$/.test(t.id));
      const at = (days, work = []) => {
        state.keeper.since = Date.now() - days * D;
        state.submissions = work.map(([id, ago, status = 'claimed'], i) => ({ id: `W${i}`, taskId: id, status, createdAt: new Date(Date.now() - ago * D).toISOString() }));
        const k = getKeeperState(); return [k.stage, k.caught];
      };
      const every = (ids) => Array.from({ length: 41 }, (_, d) => ids.map((id) => [id, d])).flat();
      return { days: [0, 4, 8, 14, 21, 22, 40].map((d) => at(d)), good: at(40, every(['T1'])), meals: at(40, every(['M1'])), freed: at(24, [['T1', 0]]), rejected: at(24, [['T1', 0, 'rejected']]), pending: at(24, [['T2', 0, 'pending']]) };
    }, DAY);
    eq('kind, hungry, evil, and caught after three full weeks', mood.days, [[1, false], [1, false], [2, false], [3, false], [3, false], [3, true], [3, true]]);
    eq('keeping up keeps him kind', mood.good, [1, false]);
    eq('only the chosen categories count', mood.meals, [3, true]);
    eq('one good day frees Chad, also before approval, but not if rejected', [mood.freed, mood.pending, mood.rejected].map((x) => x[1]), [false, false, true]);
    eq('a marked task counts in any category, twice', await kid.evaluate(() => { state.tasks = state.tasks.filter((t) => /^[TM]\d$/.test(t.id)); const q = state.tasks.find((t) => t.id === 'M1'); q.critical = false; const plain = getKeeperState().target; q.critical = true; const marked = getKeeperState().target; q.critical = false; return marked > plain; }), true);

    // Caught: 100 a day, never below zero, never twice
    start('CATCH', 24);
    const cloudKid = () => dbGet(['starquest_families', 'CATCH_kids', 'kid_1']);
    // Extra presets of the app would be added to this small task list, so they are switched off
    const only = (p) => p.evaluate(() => { state.tasks.forEach((t) => { if (!/^[TM]\d$/.test(t.id)) t.enabled = false; }); renderShell(); });
    const a = await device('caught kid', '', 'CATCH');
    await a.evaluate(() => pullFromCloud(true, true));
    for (let i = 0; i < 60 && (cloudKid().ledger || []).length < 3; i++) await settle(a); // drawing without a graphics chip slows the page down
    eq('three caught days cost 100 each until nothing is left', [cloudKid().profile.currentPoints, cloudKid().ledger.map((l) => l.points).sort((x, y) => x - y)], [0, [-100, -100, -50]]);
    const b = await device('second kid device', '', 'CATCH');
    await b.evaluate(() => pullFromCloud(true, true)); await a.evaluate(() => pullFromCloud(true, true)); await settle(a);
    eq('another device does not charge again', cloudKid().ledger.length, 3);
    eq('Chad sits in the cage', await a.evaluate(() => [document.querySelector('.finch-stage-bg').dataset.keeper, document.getElementById('stage-keeper-btn').classList.contains('hidden')]), ['caught', false]);
    eq('tapping the farmer opens no window', await a.evaluate(() => { document.getElementById('stage-keeper-btn').click(); return document.querySelectorAll('dialog[open]').length; }), 0);
    await only(a);
    eq('doing the tasks opens the cage', await a.evaluate(() => { ['T1', 'T2'].forEach((id) => state.submissions.unshift({ id: `S-${id}`, taskId: id, status: 'pending', createdAt: new Date().toISOString() })); renderShell(); return document.querySelector('.finch-stage-bg').dataset.keeper !== 'caught'; }), true);

    // Parent side
    start('PARK', 24);
    const dad = await device('keeper dad', 'parent.html', 'PARK');
    await dad.evaluate(() => pullFromCloud(true, true));
    await settle(dad);
    eq('the parent app never charges', dbGet(['starquest_families', 'PARK_kids', 'kid_1']).profile.currentPoints, 250);
    const press = async (sel) => { await dad.evaluate((x) => openParentSub('tasks', 'farm'), sel); await dad.evaluate((x) => document.querySelector(x).click(), sel); await settle(dad); };
    await dad.evaluate(() => { openTaskEditor('M1'); document.getElementById('edit-task-critical').checked = true; document.getElementById('task-editor-form').requestSubmit(); }); await settle(dad); await press('[data-keeper-fine="0"]'); await press('[data-keeper-cat="study"]'); await press('[data-keeper-cat="housekeeping"]');
    const saved = dbGet(['starquest_families', 'PARK']);
    eq('parent choices reach the cloud and start fresh', [saved.tasks.find((t) => t.id === 'M1').critical, saved.keeper.fine, (saved.keeper.cats || []).length, Date.now() - saved.keeper.since < 60000], [true, 0, 0, true]);
    await press('[data-keeper-pause]');
    eq('pause stops everything', [dbGet(['starquest_families', 'PARK']).keeper.paused, await dad.evaluate(() => getKeeperState(Date.now() + 60 * 86400000).caught)], [true, false]);

    // A v57 family gets the new categories once, prices untouched
    const old = { updatedAt: 5, zoneTasksVersion: 1, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: [['网球', 'extra'], ['钢琴', 'extra'], ['喝奶', 'health'], ['晚上刷牙', 'health'], ['作业', 'study']].map(([title, domain], i) => ({ ...base, id: `O${i}`, title, titleEn: title, domain, basePoints: 325 })) };
    dbSet(['starquest_families', 'CATS'], old);
    const mum = await device('category mum', 'parent.html', 'CATS');
    await mum.evaluate(() => pullFromCloud(true, false)); await settle(mum);
    const up = dbGet(['starquest_families', 'CATS']);
    eq('old categories are sorted into the four new ones', [up.tasks.filter((t) => t.id.startsWith('O')).map((t) => t.domain), up.tasks.find((t) => t.id === 'O0').basePoints, up.categoriesVersion, up.keeper.cats], [['active', 'study', 'health', 'active', 'study'], 325, 3, ['study', 'housekeeping']]);
    // v63: the "all week" tidy tasks go off once; a parent can bring them back
    const on = () => dbGet(['starquest_families', 'WEEKLY']).tasks.filter((t) => t.id.startsWith('UPK-') && t.enabled).map((t) => t.id);
    dbSet(['starquest_families', 'WEEKLY'], { updatedAt: 5, zoneTasksVersion: 1, categoriesVersion: 1, kids: old.kids, tasks: ['UPK-01', 'UPK-03', 'UPK-05'].map((id) => ({ ...base, id, title: id, titleEn: id, domain: 'housekeeping' })) });
    const pa = await device('weekly dad', 'parent.html', 'WEEKLY');
    await pa.evaluate(() => pullFromCloud(true, false)); await settle(pa); const first = on();
    await pa.evaluate(() => { state.tasks.find((t) => t.id === 'UPK-03').enabled = true; return saveState(true, false, 'config'); });
    await pa.evaluate(() => pullFromCloud(true, true)); await settle(pa);
    eq('weekly tidy tasks are switched off once', [first, on()], [['UPK-05'], ['UPK-03', 'UPK-05']]);
  }

  async function holdTests() {
    dbSet(['starquest_families', 'HOLD'], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: [{ id: 'A', title: 'A', titleEn: 'A', icon: '⭐', domain: 'extra', basePoints: 100, enabled: true }] });
    const now = new Date().toISOString();
    dbSet(['starquest_families', 'HOLD_kids', 'kid_1'], { updatedAt: 5, profile: { currentPoints: 600, giftsClaimed: ['chad_poly'] }, ledger: [], redemptions: [], submissions: [{ id: 'S1', taskId: 'A', taskTitle: 'A', status: 'approved_unclaimed', basePoints: 100, finalPoints: 100, createdAt: now, approvedAt: now }] });
    const kid = await device('hold kid', '', 'HOLD');
    await kid.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    const coins = () => kid.evaluate(() => state.profile.currentPoints);
    const press = async (sel, ms) => { const b = kid.locator(sel); await b.scrollIntoViewIfNeeded(); await b.hover(); await kid.mouse.down(); await kid.waitForTimeout(ms); await kid.mouse.up(); };
    const hint = (sel) => kid.evaluate((s) => { const b = document.querySelector(s); return b.classList.contains('hold-hint') && b.dataset.hint; }, sel);
    await kid.locator('#stage-chest-btn').evaluate((b) => b.click());
    const shaking = await kid.evaluate(() => [Boolean(document.querySelector('.chest-layer img')), document.getElementById('loot-dialog').open]);
    await kid.waitForFunction(() => document.getElementById('loot-dialog').open);
    eq('the chest moves first, then the card opens', [shaking, await kid.evaluate(() => document.querySelectorAll('.chest-layer').length)], [[true, false], 0]);
    await kid.waitForTimeout(700);
    await press('#claim-loot-confirm-btn', 120);
    eq('a tap does not claim, it tells how', [await coins(), await hint('#claim-loot-confirm-btn'), await kid.evaluate(() => document.getElementById('loot-dialog').open)], [600, 'Long press to claim', true]);
    await press('#claim-loot-confirm-btn', 1100);
    eq('holding claims once', [await coins(), await kid.evaluate(() => state.ledger.length)], [700, 1]);
    await sellSpace(kid);
    await kid.evaluate(() => { state.childTab = 'themes'; renderShell(); });
    await kid.waitForTimeout(400);
    await press('[data-buy-theme="space"]', 60);
    const asked = await kid.evaluate(() => [document.getElementById('buy-theme-dialog').open, state.profile.currentPoints]);
    await press('#buy-theme-confirm', 120);
    const tapped = [await coins(), await hint('#buy-theme-confirm')];
    await press('#buy-theme-confirm', 1100);
    eq('a theme is bought only after a question and a long press', [asked, tapped, await coins(), await kid.evaluate(() => [state.profile.activeTheme, document.getElementById('buy-theme-dialog').open])], [[true, 700], [700, 'Long press to buy'], 200, ['space', false]]);
  }

  async function sceneTests() {
    const noon = Math.floor(Date.now() / 86400000) * 86400000 + 3600000; // midday in Sydney: at night everybody sleeps
    // The live scene really moves, in every mood and in both looks, without errors
    const profile = { currentPoints: 250, baseLevel: 22, giftsClaimed: ['chad_poly'] };
    for (const [days, theme] of [[0, 'chad_poly'], [8, 'chad'], [18, 'chad_poly'], [24, 'chad']].filter(([d]) => !process.env.DAYS || process.env.DAYS.split(',').includes(String(d)))) { // DAYS=0,8 runs a part
      const code = `MOVE${days}`;
      dbSet(['starquest_families', code], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], keeper: { cats: ['study', 'housekeeping'], pace: 'normal', fine: 100, paused: false, since: noon - days * 86400000 } });
      dbSet(['starquest_families', `${code}_kids`, 'kid_1'], { updatedAt: Date.now() - 3600000, profile: { ...profile, activeTheme: theme, unlockedThemes: ['nintendo', theme] }, ledger: [], submissions: [], redemptions: [] });
      const p = await device(`scene ${days}`, '', code, noon);
      const warnings = [];
      p.on('console', (m) => { if (m.text().startsWith('keeper')) warnings.push(m.text()); });
      await p.setViewportSize({ width: 390, height: 844 });
      await sellSpace(p, { free: true });
      const res = await p.evaluate(async () => {
        document.querySelector('.finch-stage-bg').style.cssText = 'height: 224px; width: 340px'; // the utility classes come from a CDN, which the tests block
        await pullFromCloud(true, true);
        const man = document.getElementById('stage-keeper-btn'), seen = new Set(), stage = document.querySelector('.finch-stage-bg');
        for (let i = 0; i < 450 && seen.size < 8; i++) { if (stage.classList.contains('is-live')) seen.add(man.style.transform + document.getElementById('stage-hero-btn').style.transform); // the farmer mostly stands, Chad walks
          await new Promise((r) => setTimeout(r, 100)); }
        const inside = [man, document.getElementById('stage-hero-btn'), document.getElementById('stage-chest-btn')].every((b) => { const r = b.getBoundingClientRect(), s = stage.getBoundingClientRect(); return r.left > s.left - 60 && r.right < s.right + 60 && r.bottom < s.bottom + 5; }) || [man, document.getElementById('stage-hero-btn'), document.getElementById('stage-chest-btn'), stage].map((b) => { const r = b.getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom].map(Math.round); });
        state.profile.activeTheme = 'space'; saveState(false); renderShell();
        return [seen.size >= 8 || [...seen], inside, stage.querySelectorAll('canvas').length, stage.classList.contains('is-live'), document.getElementById('stage-hero-btn').style.transform];
      });
      eq(`the live ${theme} scene moves on day ${days} and leaves nothing behind`, [res, warnings], [[true, true, 0, false, ''], []]);
      await p.context().close();
    }
  }

  // The visitor from space, sounds, holidays, the cover while starting, and praise that names the deed
  async function visitTests() {
    const p = await device('visit', '', 'VISIT');
    const LOOK = process.env.LOOK || 'chad_poly'; await p.evaluate((l) => { window.LOOK = l; }, LOOK); // LOOK=chad SUITES=visit drives the pixel scene
    await p.waitForFunction(() => !document.documentElement.classList.contains('booting'), null, { timeout: 12000 });
    const parent = await device('visit parent', 'parent.html', 'VISIT');
    await parent.waitForFunction(() => !document.documentElement.classList.contains('booting'), null, { timeout: 12000 });
    eq('the start cover goes away in both apps', await parent.evaluate(() => getComputedStyle(document.body).opacity), '1');
    eq('nothing covers the sky, and one button changes the language', await p.evaluate(() => {
      const before = activeLang(); document.getElementById('kid-lang-btn').click(); const after = activeLang(); document.getElementById('kid-lang-btn').click();
      return [document.querySelectorAll('.finch-stage .stage-pill').length, document.querySelectorAll('#kid-top-bar .stage-pill').length >= 3, before !== after, activeLang() === before, document.getElementById('kid-pair-btn').classList.contains('hidden')];
    }), [0, true, true, true, true]);
    eq('a new kid device shows how to connect, takes a pairing link, and never shows the code again', await p.evaluate(async () => {
      const { dbUrl, familyCode } = state.cloudSync, $ = (id) => document.getElementById(id), link = `https://x.y/?role=kid#pair=${btoa(JSON.stringify({ d: dbUrl, c: familyCode })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
      state.cloudSync.familyCode = ''; renderShell(); const b = $('kid-pair-btn'), shown = b.offsetWidth > 200 && !document.querySelector('#kid-sync-dialog[open]'); b.click();
      $('kid-cloud-family-code').value = link; $('kid-save-cloud-btn').click(); const joined = state.cloudSync.familyCode === familyCode && state.cloudSync.dbUrl === dbUrl; renderShell();
      const gone = b.classList.contains('hidden'); $('mobile-app-icon-refresh-btn').dispatchEvent(new PointerEvent('pointerdown')); await new Promise((r) => setTimeout(r, 1700));
      const open = $('kid-sync-dialog').open, fields = ['kid-cloud-db-url', 'kid-cloud-family-code'].map((id) => [$(id).type, $(id).value, $(id).placeholder].join()); $('kid-save-cloud-btn').click(); // nothing typed: nothing changes
      return [shown, joined, gone, open, fields, document.body.innerHTML.includes(familyCode), state.cloudSync.familyCode === familyCode, document.querySelectorAll('img[src*="icon-c-coin"]').length];
    }), [true, true, true, true, ['password,,********', 'password,,********'], false, true, 0]);
    await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
    eq('wild tapping: Chad jumps once, the chest opens once, and nothing below can be tapped meanwhile', await p.evaluate(async () => {
      const saved = state.submissions, tap = (id, n) => { for (let i = 0; i < n; i++) document.getElementById(id).click(); };
      let jumps = 0, clucks = 0; const amb = AudioEngine.ambient; AudioEngine.ambient = (n) => { if (n === 'cluck') clucks++; };
      const vib = Juice.vibrate; Juice.vibrate = () => { jumps++; }; tap('stage-hero-btn', 12); Juice.vibrate = vib; AudioEngine.ambient = amb;
      const toasts = document.querySelectorAll('#toast-container > *').length;
      state.submissions = [{ id: 'WILD', taskId: 'x', title: 'Wild', status: 'approved_unclaimed', finalPoints: 5, basePoints: 5, submittedAt: new Date().toISOString() }];
      tap('stage-chest-btn', 12);
      const layers = document.querySelectorAll('.chest-layer').length, over = layers && document.elementFromPoint(innerWidth / 2, innerHeight - 40).closest('.chest-layer') !== null;
      for (let i = 0; i < 80 && !document.getElementById('loot-dialog').open; i++) await new Promise((r) => setTimeout(r, 50));
      const open = document.querySelectorAll('dialog[open]').length; document.getElementById('loot-dialog').close(); state.submissions = saved;
      return [jumps, clucks <= 1, layers, over, open, document.querySelectorAll('.keeper-bubble, #hero-speech-bubble').length];
    }), [1, true, 1, true, 1, 0]);
    await p.locator('[data-caasi-refresh-trigger]:visible').first().click({ delay: 2600 });
    eq('a long press on the icon opens pairing and does not reload', await p.evaluate(() => { const d = document.getElementById('kid-sync-dialog'), open = Boolean(d && d.open); if (open) d.close(); return open; }), true);
    eq('the parent looking at the kid view can go back', await parent.evaluate(() => {
      state.mode = 'child'; renderShell(); const b = document.querySelector('#kid-top-bar #parent-quick-return-btn'); b.click(); return state.mode;
    }), 'parent');
    eq('in his shell Chad never leaves his place, a hatched one does', await p.evaluate(async () => {
      const res = [];
      for (const [form, stage] of [[0, 1], [0, 2], [0, 3], [1, 1]]) {
        const host = document.createElement('div'); host.style.cssText = 'width:320px;height:210px'; document.body.append(host);
        const s = await (await import(new URL(THEMES[window.LOOK].scene.live, document.baseURI).href)).mount(host, { say() {}, sound() {}, layout() {}, paused: () => true, debug: { visit: 999 } });
        s.set({ form, stage, caught: false, chase: 0.5, loot: false, still: false, sky: null }); s.start();
        const seen = new Set();
        for (let t = 0; t < 30; t += 0.05) { s.advance(0.05); const c = s.state.chad; if (!c.held) seen.add(`${c.pos.x.toFixed(2)},${c.pos.z.toFixed(2)}`); }
        res.push(seen.size === 1); s.destroy(); host.remove();
      }
      return res;
    }), [true, true, true, false]);
    eq('grown Chad flies a round over the yard and lands, a younger one stays on the ground', await p.evaluate(async () => {
      const res = [];
      for (const form of [7, 3]) {
        const host = document.createElement('div'); host.style.cssText = 'width:320px;height:210px'; document.body.append(host);
        const s = await (await import(new URL(THEMES[window.LOOK].scene.live, document.baseURI).href)).mount(host, { say() {}, sound() {}, layout() {}, paused: () => true, debug: { act: 'fly', visit: 999 } });
        s.set({ form, stage: 1, caught: false, chase: 0, loot: false, still: false, sky: null }); s.start();
        let top = 0, landed = false; const sides = new Set();
        for (let t = 0; t < 24; t += 0.05) { s.advance(0.05); const c = s.state.chad; top = Math.max(top, c.y); if (top > 0.6 && c.y === 0) landed = true; sides.add(((Math.round(c.h / (Math.PI / 2)) % 4) + 4) % 4); }
        res.push([top > 0.6, landed, sides.size]); s.destroy(); host.remove();
      }
      return res;
    }), [[true, true, 4], [false, false, 4]]);
    // Drives the scene without a clock: fn gets { s, heard, go(seconds, each), at(position), tap(position) }
    const stage3d = (mood, fn, arg) => p.evaluate(async ([mood, src, arg]) => {
      const heard = [], host = document.createElement('div'); host.style.cssText = 'width:390px;height:232px'; document.body.append(host);
      const s = await (await import(new URL(THEMES[window.LOOK].scene.live, document.baseURI).href)).mount(host, { say: (l) => heard.push(`say ${l}`), sound: (n) => heard.push(n), woke: (n) => heard.push(`woke ${n}`), layout() {}, paused: () => true, debug: { visit: mood.visit === undefined ? 999 : mood.visit } });
      const base = { form: 4, stage: 1, caught: false, chase: 0, loot: false, still: false, hour: 12, awake: [], sky: null };
      const set = (m) => s.set({ ...base, ...m }), go = (secs, each) => { for (let t = 0; t < secs; t += 1 / 40) { s.advance(1 / 40); if (each) each(s.state); } };
      set(mood); s.start(); s.draw(); go(0.1);
      try { return await new Function('k', 'arg', `return (${src})(k, arg)`)({ s, st: () => s.state, heard, set, go, tap: (o, up = 0.2) => s.tap(...s.state.where(o.position.clone().setY(o.position.y + up))) }, arg); } finally { s.destroy(); host.remove(); }
    }, [mood, String(fn), arg]);
    // Twitching is a movement that turns round again and again within a few frames
    const twitch = ({ s, go }) => { let last = null, speed = 0, flips = 0; go(40, () => { const c = s.state.chad, r = c.tilt.rotation.z + (c.p.sit[0]?.rotation.z || 0), v = last === null ? 0 : (r - last) * 40; if (Math.abs(v) > 0.4 && Math.abs(speed) > 0.4 && v * speed < 0) flips++; last = r; speed = v; }); return flips; };
    eq('Chad never twitches, in his shell, grown or in the cage', [await stage3d({ form: 0 }, twitch), await stage3d({ form: 4 }, twitch), await stage3d({ form: 4, stage: 3, caught: true }, twitch)].map((n) => n < 3), [true, true, true]);
    eq('everything on the farm answers a tap, one thing at a time', await stage3d({}, ({ st, heard, go, tap, s }) => {
      st().hens.forEach((h) => { h.away = true; }); // nobody walks in front
      const f = st().farm, of = (kind, n = 0) => f.pieces.filter((o) => o.kind === kind)[n], res = [];
      for (const [o, up] of [[of('tree'), of('tree').h], [of('pumpkin'), 0.2], [of('barn'), 2.4], [of('can'), 0.3]]) { res.push(tap(o.g, up)); const w = o.busy; tap(o.g, up); res.push(o.busy === w && w > 0); }
      let fell = false; go(3, (x) => { fell = fell || x.apples.some((a) => a.state === 'fall'); });
      const grass = s.tap(60, 218), beast = Boolean(st().critter.s); go(12);
      return [...res, fell, grass, beast, !st().critter.on, ['rustle', 'thock', 'knock', 'tink'].every((n) => heard.includes(n))];
    }), ['tree', true, 'pumpkin', true, 'barn', true, 'can', true, true, 'grass', true, true, true]);
    const abed = (x) => [x.hens.every((h) => h.asleep), x.chad.asleep, x.man.home];
    eq('the farmer leaves the kid alone; a tap makes him feed, three taps pick the same bird up, the can brings water, and nobody talks', await stage3d({}, ({ s, st, heard, go, tap }) => {
      const did = (name) => { for (let t = 0; t < 20; t += 0.5) { let yes = false; go(0.5, (x) => { yes ||= x.doing === name; }); if (yes) { go(4); return true; } } return false; } /* he first ends what he is doing */, res = [];
      go(60); res.push(heard.some((h) => h.startsWith('say'))); go(4);
      s.poke(); s.heroTap(); res.push(did('feed')); go(12);
      for (let i = 0; i < 3; i++) { s.poke(); s.heroTap(); go(0.35); } res.push(did('cuddle')); go(14);
      st().hens.forEach((h) => { if (h !== st().hens[0]) h.away = true; }); st().hens[0].pos.x = 0.4; st().hens[0].pos.z = 1.5; go(0.05); for (let i = 0; i < 3; i++) { tap(st().hens[0].root); go(0.35); } res.push(did('cuddle')); go(14);
      st().hens.forEach((h) => { h.away = true; }); const can = st().farm.pieces.find((o) => o.kind === 'can'); res.push(tap(can.g, can.h), did('water'), heard.some((h) => h.startsWith('say')));
      return res;
    }), [false, true, true, true, 'can', true, false]);
    const sky = (more) => ({ alt: 40, az: 0, track: 0.5, south: true, moon: 0.5, cloud: 0, rain: 0, snow: 0, cover: 0, fog: 0, storm: false, wind: 0.2, flag: '', ...more });
    eq('the picture looks west: the sun sets behind the hills, rises behind us, and the shadows follow', [await stage3d({ hour: 7, sky: sky({ alt: 5, az: 100 }) }, ({ st, go }) => { go(1); return [st().sunAt.z > 0, st().sun.z > 0]; }), ...await Promise.all([8, 2, -4].map((alt) => stage3d({ hour: 19, sky: sky({ alt, az: -110 }) }, ({ st, go }) => { go(1); return [st().sunAt.z < 0, st().sunAt.y > 0, st().sun.z < 0]; })))], [[true, true], [true, true, true], [true, false, true], [true, false, true]]);
    if (LOOK === 'chad_poly') eq('sunset in the low-poly theme: the sun goes down on the left, light and shade part into warm and cool, the golden edge is there only then', await Promise.all([[5, -110, 0], [5, -110, 1], [40, -110, 0], [5, 100, 0], [-12, -110, 0]].map(([alt, az, cloud]) => stage3d({ hour: 18, sky: sky({ alt, az, cloud }) }, ({ st, go, s }) => { go(3); s.draw(); const x = st(); return [x.golden, x.sunAt.x < -0.1, x.warm.r > x.warm.b * 2.5 && x.shade.b > x.shade.r * 1.25]; }))), [[true, true, true], [false, true, false], [false, false, false], [false, false, false], [false, true, false]]);
    eq('after sunset the sky and the ground go from orange to purple, blue-violet and deep blue before it is dark', await Promise.all([-1, -4.5, -7, -10, -18].map((alt) => stage3d({ hour: 19, sky: sky({ alt, az: -110 }) }, ({ st, go }) => { go(3); const x = st(), k = x.mid, tone = (c) => (c.r > c.b ? 'orange' : c.r > c.b * 0.6 ? 'purple' : c.r > c.b * 0.18 ? 'violet' : 'blue'); return [k.r + k.g + k.b < 0.08 ? 'dark' : tone(k), x.shade.r / x.shade.b]; }))).then((l) => [l.map((x) => x[0]), l.slice(1, 4).every((x, i, a) => !i || x[1] < a[i - 1][1] * 0.8)]), [['orange', 'purple', 'violet', 'blue', 'dark'], true]);
    eq('the fire burns in the evening only, and a tap brings a song or marshmallows', [await stage3d({ hour: 13, sky: sky({}) }, ({ st, go }) => { go(3); return st().fire > 0.1; }), await stage3d({ hour: 20.5, sky: sky({ alt: -20 }) }, ({ st, go, tap }) => { go(3); st().hens.forEach((h) => { h.away = true; }); const f = st().farm.pieces.find((o) => o.kind === 'fire'), hit = tap(f.g), d = new Set(); go(8, (x) => d.add(x.doing)); return [st().fire > 0.5, hit, d.has('guitar') || d.has('roast')]; })], [false, [true, 'fire', true]]);
    eq('an outfit changes his whole picture, not just his feet; diamond armour only on the grown-up', await stage3d({ hour: 12, form: 8 }, ({ s, st, set, go }) => {
      go(2); const c = document.createElement('canvas'), shot = () => { s.draw(); c.width = 390; c.height = 232; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(s.canvas, 0, 0, 390, 232); return x.getImageData(0, 0, 390, 232).data; };
      const changed = (outfit, form) => { set({ outfit: '', form }); const a = shot(); set({ outfit, form }); const b = shot(); let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) n++; return n; };
      return [changed('titan', 8) > 250, changed('robot', 2) > 60, changed('diamond', 8) > 250, changed('diamond', 2) > 20];
    }), [true, true, true, false]);
    eq('flags on the two national days only', await p.evaluate(() => [[9, 1], [0, 26], [9, 2], [11, 25]].map(([m, d]) => caasiSky.flagDay(new Date(2027, m, d, 12).getTime()))), ['cn', 'au', '', '']);
    eq('tapping the farmer opens no window, he hums: calm, fond, angry with the UFO or as the cook, sad when a hen is gone', [await p.evaluate(() => { document.getElementById('stage-keeper-btn').click(); return document.querySelectorAll('dialog[open]').length; }),
      ...await stage3d({}, ({ s, set, go, heard }) => {
        const res = [], tap = () => { heard.length = 0; const m = s.manTap(); res.push(`${m} ${heard.find((h) => h.startsWith('hum')) || ''}`.trim()); };
        go(6); tap(); go(0.3); tap(); go(2); tap(); go(8); set({ gone: ['hen0'] }); tap(); go(8); set({ aunt: true, stage: 3 }); go(1); tap(); go(8); set({ aunt: true, hour: 23 }); go(40); tap(); return res;
      })], [0, 'calm hum-uncle-calm', '', 'fond hum-uncle-fond', 'sad hum-uncle-sad', 'angry hum-aunt-angry', '']);
    eq('the aunt wears the same clothes, with long hair and another build', await stage3d({}, ({ s, set, st }) => { const him = st().man; set({ aunt: true }); const her = st().man; return [him.aunt, her.aunt, him.stage === her.stage, her.shoulder.x < him.shoulder.x, him !== her]; }), [false, true, true, true, true]);
    eq('left alone the animals are quiet, a tap is answered at once', await stage3d({}, ({ s, go, heard }) => {
      const calls = () => heard.filter((h) => /^(cluck|squawk|coo|peep|moo)$/.test(h)).length; go(300); const alone = calls(); s.heroTap(); return [alone <= 5, calls() > alone || heard.at(-1) === 'crow'];
    }), [true, true]);
    eq('the music is in tune, stops when a parent switches it off, and turns eerie while the UFO is there', await p.evaluate(async () => {
      const keys = [[0, 2, 4, 6, 7, 9, 11], [1, 2, 4, 6, 7, 9, 11]], wrong = keys.map((key, n) => caasiMusic.compose(n).notes.filter((x) => !['shaker', 'kick', 'block'].includes(x[1]) && !key.includes(((x[2] % 12) + 12) % 12)).length);
      AudioEngine.ensure(); const until = async (f) => { for (let i = 0; i < 100 && !f(); i++) await new Promise((r) => setTimeout(r, 100)); return f(); }, mode = state.mode; state.mode = 'child'; state.music = true;
      const on = await until(() => caasiMusic.playing !== ''); state.music = false; const off = await until(() => caasiMusic.playing === ''); state.music = true;
      const here = window.ufoHere; window.ufoHere = () => 'here'; const eerie = await until(() => caasiMusic.playing === 'ufo'); window.ufoHere = () => ''; const over = await until(() => caasiMusic.playing === ''); window.ufoHere = here; state.mode = mode; return [wrong, on, off, eerie, over];
    }), [[0, 0], true, true, true, true]);
    eq('parent pages change at once: no fading and no red status bar', await parent.evaluate(async () => {
      const before = state.mode, tab = state.parentTab; state.mode = 'parent'; const colours = new Set(), meta = document.querySelector('meta[name="theme-color"]'), seen = new MutationObserver(() => colours.add(meta.content)); seen.observe(meta, { attributes: true });
      let moving = 0; for (const t of ['tasks', 'redeem', 'approvals']) { state.parentTab = t; renderShell(); moving += document.getElementById('view-container').getAnimations().length; await new Promise((r) => setTimeout(r, 0)); }
      seen.disconnect(); state.mode = before; state.parentTab = tab; renderShell(); return [moving, [...colours].filter((c) => !['#F6F5F2', '#111214'].includes(c))];
    }), [0, []]);
    eq('from 22:00 everybody sleeps and a tap wakes nobody', await stage3d({ hour: 21.9 }, ({ s, st, set, go, heard, tap }, abed) => {
      const f = new Function('x', `return (${abed})(x)`), before = f(st()); set({ hour: 22 }); go(40); const night = f(st()); s.heroTap(); st().hens.forEach((h) => tap(h.root)); tap(st().farm.house.g, 1.6); go(20);
      set({ hour: 5.9 }); go(5); return [before, night, f(st()), heard.some((h) => h.startsWith('woke'))];
    }, String(abed)), [[false, false, false], [true, true, true], [true, true, true], false]);
    eq('from 6:00 a tap wakes them, at 8:00 they wake up alone', await stage3d({ hour: 6.1 }, ({ s, st, set, go, heard, tap }, abed) => {
      const f = new Function('x', `return (${abed})(x)`), before = f(st()); s.heroTap(); go(1); const chad = f(st()); tap(st().farm.house.g, 1.6); go(12); const man = f(st());
      set({ hour: 8 }); go(12); return [before, chad, man, st().hens.some((h) => h.asleep), heard.filter((h) => h.startsWith('woke')).join()];
    }, String(abed)), [[true, true, true], [true, false, true], [true, false, false], false, 'woke chad,woke keeper']);
    eq('who was woken stays awake when the app opens again', await stage3d({ hour: 7, awake: ['chad'] }, ({ st }, abed) => new Function('x', `return (${abed})(x)`)(st()), String(abed)), [true, false, true]);
    eq('snow lies in a cold winter, never on a December farm in Melbourne', await p.evaluate(() => { const dec = Date.UTC(2026, 11, 25), jul = Date.UTC(2026, 6, 10), c = (ms, lat, w, f) => caasiSky.snowCover(ms, { lat }, w, f) > 0; return [c(dec, -37.8, null), c(dec, 60, null), c(dec, 45, { snow: 0.2, temp: -1 }), c(dec, 45, { snow: 0, temp: 8 }), c(jul, 60, null), c(jul, -37.8, { snow: 0, temp: 9 }), c(jul, -36, null, true)]; }), [false, true, true, false, false, false, true]);
    // when: the moment from which it is tapped (a condition on u), or '' for never
    const play = (stage, caught, loot, when, more = {}) => p.evaluate(async ([stage, caught, loot, when, more]) => {
      const heard = [], lost = [], marks = [], speeds = [], host = document.createElement('div'); host.style.cssText = 'width:320px;height:210px'; document.body.append(host);
      const s = await (await import(new URL(THEMES[window.LOOK].scene.live, document.baseURI).href)).mount(host, { say: () => heard.push('said'), won: () => heard.push('won'), took: (id) => lost.push([id, Math.round(s.state.u.age - seen)]), sound: (n) => heard.push(n), layout() {}, paused: () => true, debug: { visit: 1, loot } });
      s.set({ form: 4, stage, caught, chase: 0.5, loot: false, still: false, sky: null, gone: [], ...more }); s.start();
      let came = false, seen = 0, taps = 0, held = false, high = true, back = 0, away = 0, marksInFight = 0, low = 9; const ready = new Function('u', `return ${when || 'false'}`), thing = () => (loot.startsWith('hen') ? s.state.hens[Number(loot.slice(3))] : s.state.farm.pieces.find((o) => o.id === loot));
      for (let t = 0; t < 130 && back < 100; t += 0.05) {
        s.advance(0.05); const { u, alarm, man } = s.state, o = thing(); if (came && !u && !back) { s.set({ form: 4, stage, caught, chase: 0.5, still: true, sky: null, ...more }); back = 1; } else if (back) back++; came = came || Boolean(u); if (u && u.seen && !seen) seen = u.age; if (u && u.seen && !u.gone && u.age > seen + 1) { const [x, y] = s.state.where(u.pos); if (x < 16 || x > 304 || y < 4 || y > 132 || u.pos.z > -6) high = false; } /* in the sky, and in the picture */ held = held || o.held; if (o.gone || o.stolen) away += 0.05;
        if (u && !u.alert && ready(u) && s.ufoTap() > 0) { taps++; marks.push(alarm.n); speeds.push(u.fast); } if (man.act === 'aim') marksInFight = Math.max(marksInFight, alarm.n);
      }
      const st = s.state, o = thing(), at = o.g ? o.g.position.distanceTo(o.home) < 0.01 : o.root.visible, out = { came, left: back > 0, taps, marks: marks.join(''), marksInFight, faster: speeds.map((x) => x.toFixed(2)).join(' '), shot: heard.includes('missile'), high, won: heard.filter((n) => n === 'won').length, held, lost, home: at && !o.held && !(o.gone || o.stolen), ok: st.hens.every((h) => Number.isFinite(h.pos.x)), spoke: heard.includes('said') };
      s.destroy(); host.remove(); return out;
    }, [stage, caught, loot, when, more]);
    const alone = (id) => ({ came: true, left: true, taps: 0, marks: '', marksInFight: 0, faster: '', shot: false, high: true, won: 0, held: true, lost: [[id, 80]], home: false, ok: true, spoke: false }), fight = { ...alone(''), taps: 3, marks: '123', marksInFight: 0, faster: '2.99 3.89 5.05', shot: true, won: 1, lost: [], home: true };
    eq('nobody helps: after 45 + 15 + 20 seconds a hen is gone', await play(1, false, 'hen0', ''), alone('hen0'));
    eq('a pumpkin can be taken as well', await play(2, false, 'pumpkin1', ''), alone('pumpkin1'));
    eq('every tree has ground under it, not the sky', await stage3d({ hour: 13 }, ({ s, st, go }) => {
      go(0.5); s.draw(); const cv = s.canvas, box = cv.getBoundingClientRect(), k = cv.width / box.width, c = Object.assign(document.createElement('canvas'), { width: cv.width, height: cv.height }).getContext('2d'); c.drawImage(cv, 0, 0); let n = 0; const sky = [];
      for (const o of st().farm.pieces.filter((q) => ['tree', 'pine'].includes(q.kind))) { const [x, y] = st().where(o.home); if (x < 3 || x > box.width - 3) continue; n++; const [r, g, b] = c.getImageData(Math.round(x * k), Math.round((y + 4) * k), 1, 1).data; if (b > g) sky.push([o.id, r, g, b]); } return [n > 4, sky];
    }), [true, []]);
    eq('animals and farm things can be taken, trees never', await stage3d({}, ({ s, st }) => [s.kinds().sort(), st().farm.pieces.some((o) => o.kind === 'tree')]), [['can', 'chick', 'hen', 'pumpkin', 'roo', 'trough'], true]);
    eq('three taps while it looks around: three marks, faster each time, the rocket, and nothing is lost', await play(1, false, 'hen0', 'u.seen'), { ...fight, held: false });
    eq('three taps while it pulls: the hen sinks back', await play(1, false, 'hen0', 'u.lift > 0.2'), fight);
    eq('the pumpkin too, back in its place', await play(2, false, 'pumpkin0', 'u.lift > 0.2'), fight);
    eq('three taps while it flees with the trough: it comes back', await play(1, false, 'trough0', 'u.aboard'), fight);
    eq('the third tap in the last moment: it stays until the rocket has hit', await play(1, false, 'can0', 'u.hits < 2 ? u.seen : u.aboard && u.age > u.until - 0.12'), fight);
    eq('the evil cook hits it too, also while Chad sits in the cage', [await play(3, false, 'hen2', 'u.lift > 0.2'), await play(3, true, 'hen2', 'u.lift > 0.2')], [fight, fight]);
    eq('two taps are not enough', await play(1, false, 'trough0', 'u.seen && u.hits < 2'), { ...alone('trough0'), taps: 2, marks: '12', faster: '2.99 3.89' });
    eq('it is often not where it was a quarter of a second ago, a hit stops the picture for a moment, a touch beside it misses', await stage3d({ hour: 20, ufo: true, visit: 1 }, ({ s, st, go }) => {
      const step = () => s.advance(1 / 40), was = [], res = []; while (!st().u?.seen) step(); for (let i = 0; i < 2; i++) { s.ufoTap(); go(3.1); }
      let ok = 0, n = 0; while (st().u.age < 38) { step(); const p = st().where(st().u.pos); was.push(p); if (was.length > 10) { n++; ok += st().touches(...was[was.length - 11]); } }
      const [x, y] = st().where(st().u.pos), miss = s.ufoTap(x + (x > 195 ? -190 : 190), y), hits = st().u.hits, at = () => st().u.pos.x; const hit = s.ufoTap(x, y), a = at(); step(); step(); const b = at(); go(0.5);
      return [n > 500, ok / n < 0.75 && ok / n > 0.03, miss, hits, hit, a === b, at() !== b];
    }), [true, true, 0, 2, 3, true, true]);
    eq('a hat or a new form for Chad while he sleeps does not lose the picture', await stage3d({ hour: 23 }, ({ s, st, go, set }) => { const seen = () => { go(4); const c = st().chad; return [c.asleep, Number.isFinite(c.h + c.pos.x + s.state.where(st().hens[0].pos)[0])]; }; const out = [seen()]; set({ hour: 23, sky: { hat: 'santa' } }); out.push(seen()); set({ hour: 23, form: 2 }); out.push(seen()); st().chad.pos.x = NaN; out.push(seen()); return out; }), [[true, true], [true, true], [true, true], [true, true]]);
    eq('fifteen seconds before the UFO comes the music changes', await stage3d({ hour: 20, visit: null }, ({ s, st, go, set }) => { const quiet = s.visitor; set({ hour: 20, ufo: true }); const first = s.visitor; let n = 0, wait = 0; while (!s.visitor && n++ < 80) go(0.25); const soon = s.visitor; while (!st().u && wait < 30) { go(0.25); wait += 0.25; } /* each step is 11 frames */ return [quiet, first, n * 0.25 > 3, soon, Math.abs(wait * 1.1 - 15) < 1, s.visitor]; }), ['', '', true, 'soon', true, 'here']);
    eq('after a hit nothing hurts it for three seconds, and it darts about', await stage3d({ hour: 20, ufo: true, visit: 1 }, ({ s, st, heard }) => {
      const step = () => s.advance(1 / 40); while (!st().u?.seen) step(); const path = (secs) => { let sum = 0, turns = 0, dir = 0; for (let i = 0; i < secs * 40; i++) { const [x, y] = st().where(st().u.pos); step(); const [a, b] = st().where(st().u.pos), d = Math.sign(a - x); sum += Math.hypot(a - x, b - y); if (d && dir && d !== dir) turns++; if (d) dir = d; } return [sum, turns]; };
      const calm = path(14); const first = s.ufoTap(); const wild = [0, 0], again = []; for (let i = 0; i < 4; i++) { const w = path(0.7); wild[0] += w[0]; wild[1] += w[1]; again.push(s.ufoTap()); } path(0.7); return [s.visitor === 'here' && first, again, wild[0] / 2.8 > 120, wild[1] >= 2, heard.includes('tink'), s.ufoTap(), st().u.hits];
    }), [1, [-1, -1, -1, -1], true, true, true, 2, 2]);
    eq('what is gone cannot be tapped or taken again, the farmer does without, and it sinks back when it is returned', await stage3d({ gone: ['can0', 'pumpkin1', 'hen0', 'hen1', 'hen2', 'hen3', 'hen4'] }, ({ s, st, go, set, tap }) => {
      const f = st().farm, can = f.pieces.find((o) => o.id === 'can0'), other = f.pieces.find((o) => o.id === 'pumpkin1'), before = [can.gone, other.gone, st().hens.every((h) => h.stolen && !h.root.visible), tap(can.g, 0.3) === 'can']; go(60);
      set({ gone: ['hen0', 'hen1', 'hen2', 'hen3'] }); go(1); const air = [can.held && can.g.position.y > 1, st().hens[4].held]; go(8);
      return [...before, ...air, !can.gone && !can.held && can.g.position.distanceTo(can.home) < 0.01, !other.gone, st().hens.map((h) => h.root.visible)];
    }), [true, true, true, false, true, true, true, true, [false, false, false, false, true]]);
    eq('it brings back what was freed, one after the other, cannot be hit, and nobody is angry', await stage3d({ gone: ['pumpkin0', 'hen0', 'can0'], back: ['pumpkin0', 'hen0'] }, ({ s, st, go, set, calls }) => {
      const f = st().farm, p = f.pieces.find((o) => o.id === 'pumpkin0'), can = f.pieces.find((o) => o.id === 'can0'); let t = 0, held = false, hits = 0, hum = ''; while (!st().u?.seen && t++ < 60) go(0.5); const came = Boolean(st().u?.seen); hum = s.manTap();
      for (let i = 0; i < 40; i++) { go(1); hits += s.ufoTap(); held ||= p.held; } return [came, hits, held, hum, !p.gone && !p.held && p.g.position.distanceTo(p.home) < 0.01, st().hens[0].stolen, can.gone, st().u];
    }), [true, 0, true, 'sad', true, false, true, null]);
    eq('ten o\'clock strikes in the middle of a fight: the farmer goes to bed after it', await stage3d({ hour: 21.95, ufo: true, visit: 4 }, ({ s, st, go, set, heard }) => {
      let t = 0; while (!st().u?.seen && t++ < 60) go(1); for (let i = 0; i < 3; i++) { s.ufoTap(); if (i < 2) go(3.1); } set({ hour: 22, ufo: false }); let shot = false; for (let i = 0; i < 20; i++) go(1, (x) => { shot ||= Boolean(x.rocket); }); go(30); return [shot, heard.includes('panic'), st().man.home];
    }), [true, true, true]);
    const quiet = await p.evaluate(async () => {
      const calls = [], host = document.createElement('div'); host.style.cssText = 'width:320px;height:210px'; document.body.append(host);
      const s = await (await import(new URL(THEMES[window.LOOK].scene.live, document.baseURI).href)).mount(host, { say() {}, sound: (n) => { if (n === 'boom' && !s.state.u) calls.push(n); }, layout() {}, paused: () => true, visit: () => calls.push('visit'), won: () => calls.push('won'), shown: () => calls.push('shown') });
      const mood = { form: 4, stage: 1, caught: false, chase: 0, loot: false, still: false, sky: { alt: -30, cloud: 0, rain: 0, snow: 0, fog: 0, storm: false } };
      const go = (secs, tap) => { calls.length = 0; for (let t = 0; t < secs; t += 0.05) { s.advance(0.05); if (tap && s.state.u?.seen) s.ufoTap(); } return calls.join(' ').replace(/boom( boom)+/, 'booms'); };
      s.set(mood); s.start(); const none = go(90);
      s.set({ ...mood, ufo: true }); const ufo = go(75, true);
      s.set({ ...mood, show: 2 }); const show = go(75);
      s.destroy(); host.remove(); return [none, ufo, show];
    });
    eq('saucer and fireworks come only when the app asks, and once', quiet, ['', 'visit won', 'shown booms']);
    eq('taps make one and the same short sound, never a tune', await p.evaluate(() => {
      const seen = new Set(), start = AudioEngine.start; AudioEngine.start = (n) => seen.add(n); for (let i = 0; i < 12; i++) { AudioEngine.lastTick = 0; AudioEngine.tick(); } AudioEngine.start = start;
      const pitch = (name, v) => { const d = caasiSound.make(name, v); let best = 0, at = 0; for (let f = 300; f < 1500; f += 10) { let a = 0, b = 0; for (let i = 0; i < 2560; i++) { const w = 2 * Math.PI * f * i / caasiSound.rate; a += d[i] * Math.cos(w); b += d[i] * Math.sin(w); } if (a * a + b * b > best) { best = a * a + b * b; at = f; } } return at; }, spread = (name) => { const l = [1, 2, 3].map((v) => pitch(name, v)); return Math.max(...l) - Math.min(...l) <= 40; }; // the strongest frequency
      return [[...seen], spread('tick'), spread('tap'), caasiSound.make('tick', 1).length / caasiSound.rate < 0.2];
    }), [['tick'], true, true, true]);
    eq('every sound can be made', await p.evaluate(() => { const bad = caasiSound.names.filter((n) => { const d = caasiSound.make(n, 2); return d.length < 2000 || d.some((v) => !(Math.abs(v) <= 1)) || !d.some((v) => Math.abs(v) > 0.1); }); Object.values(THEMES).forEach((t) => Object.entries(t.sounds || {}).forEach(([k, l]) => { if (caasiSound.notes(l).some((v) => !(Math.abs(v) <= 1))) bad.push(`${t.id} ${k}`); })); return bad; }), []);
    const day = (list) => p.evaluate((l) => l.map(([y, m, d]) => (caasiSky.holiday(+new Date(y, m - 1, d, 21)) || [0])[0]), list);
    const hats = (list) => p.evaluate((l) => l.map(([y, m, d]) => caasiSky.hat(+new Date(y, m - 1, d, 12))), list);
    eq('the right hat for the day', await hats([[2026, 12, 11], [2026, 12, 24], [2026, 12, 27], [2027, 1, 1], [2027, 1, 26], [2027, 2, 4], [2027, 2, 5], [2027, 2, 20], [2027, 2, 21], [2027, 4, 25], [2027, 10, 1]]), ['', 'santa', '', 'party', 'party', '', 'wealth', 'wealth', '', '', 'party']);
    eq('fireworks: big days, smaller holidays, none on Anzac Day or a plain day', await day([[2026, 12, 25], [2027, 1, 26], [2027, 2, 6], [2027, 2, 7], [2027, 10, 1], [2027, 3, 28], [2027, 9, 15], [2027, 11, 2], [2027, 4, 25], [2027, 7, 14]]), [2, 2, 2, 2, 2, 1, 1, 1, 0, 0]);
    eq('praise names the deed, not the child', await p.evaluate(() => {
      const said = ['en', 'zh'].flatMap((lang) => { state.lang = lang; return whatWentWell({ taskId: 'HLT-MILK', taskTitle: 'x' }); });
      const all = [...said, ...I18N_TEXTS(), ...Object.values(THEMES).flatMap((t) => [t.phrasesEn, t.phrasesZh, ...(t.scene ? t.scene.keeper.stages.flatMap((k) => [k.linesEn, k.linesZh]) : [])]).flat().filter(Boolean)];
      return [all.filter((x) => /good (boy|girl|kid)|clever|genius|乖|聪明|天才|小能手|好孩子/i.test(x)), said.every((x) => x.length > 20)];
      function I18N_TEXTS() { return [populatePraiseChips, claimGift].map(String); }
    }), [[], true]);
  }

  // Easter egg and fireworks, with a scene that does nothing by itself
  async function eggTests() {
    dbSet(['starquest_families', 'EGG'], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 3, kids: [{ id: 'kid_1', name: 'Kid' }] });
    dbSet(['starquest_families', 'EGG_kids', 'kid_1'], { updatedAt: 5, profile: { currentPoints: 100, giftsClaimed: ['chad_poly'], activeTheme: 'chad' }, ledger: [], redemptions: [], submissions: [] });
    const open = async (name, at) => { const p = await device(name, '', 'EGG', at); await p.waitForFunction(() => window.testScene); return p; };
    const D = 86400000, one = Date.UTC(2026, 11, 28) / D;
    const dad = await device('egg dad', 'parent.html', 'EGG', one * D + D / 24);
    const plan = await dad.evaluate((d) => ufoDays('kid_1', d, 40), one);
    eq('the plan: 2 to 5 days apart', plan.slice(1).every((d, i) => d - plan[i] >= 2 && d - plan[i] <= 5), true);
    eq('parents see the next 30 days', await dad.evaluate(() => { state.parentTab = 'tasks'; openParentSub('tasks', 'farm'); renderShell(); return document.querySelectorAll('.ufo-day[data-ufo]').length; }), plan.filter((d) => d < one + 30).length);
    eq('today is marked in the calendar', await dad.evaluate(() => [...document.querySelectorAll('.ufo-day.today b')].map((x) => x.textContent)), ['28']);
    // Two parents switch days at the same time; the kid's device follows
    {
      const mum = await device('egg mum', 'parent.html', 'EGG', one * D + D / 24), k = await open('egg planner', one * D + D / 24);
      const free = plan.find((d, i) => plan[i + 1] - d > 2) + 1, tap = (p, d) => p.evaluate((x) => { state.parentTab = 'tasks'; openParentSub('tasks', 'farm'); renderShell(); document.querySelector(`[data-ufo-day="${x}"]`).click(); return Boolean(document.querySelector(`[data-ufo-day="${x}"][data-ufo]`)); }, d);
      const sees = async (p) => { for (let i = 0; i < 3; i++) { await p.evaluate(() => pullFromCloud(true)); await settle(p); } return p.evaluate((d) => ufoDays('kid_1', d, 40), one); };
      const now = await Promise.all([tap(dad, free), tap(mum, plan[1])]); await settle(dad); await settle(mum);
      const want = [...plan.filter((d) => d !== plan[1]), free].sort((a, b) => a - b);
      eq('a tap on a date adds or removes the UFO, on all devices', [now, await sees(dad), await sees(mum), await sees(k)], [[true, false], want, want, want]);
      eq('days that are over cannot be tapped', await dad.evaluate((d) => [...document.querySelectorAll('.ufo-day.off')].every((x) => x.disabled) && !document.querySelector(`[data-ufo-day="${d - 1}"]`), one), true);
      await tap(dad, free); await tap(dad, plan[1]); await settle(dad);
      eq('a second tap brings the plan back', [await sees(k), await sees(mum)], [plan, plan]);
    }
    const evening = plan[0] * D + (9 * D) / 24, kid = await open('egg kid', evening - D / 12), tablet = await open('egg tablet', evening); // 20:00 in Melbourne
    const visit = async (p, win) => { const due = await p.evaluate((w) => { renderShell(); const { api, mood } = window.testScene; if (!mood.ufo) return false; api.visit(); if (w) { for (const i of [1, 2]) { const id = `L-UFO-${state.profile.ufoSeen}-x${i}`; if (!state.ledger.some((l) => l.id === id)) state.ledger.unshift({ id, type: 'earn', title: 'x', points: 0, gem: 1, time: stamp() }); } api.won(); api.won(); } return true; }, win); /* two pieces are there already, so every victory makes a whole gem */ await settle(p); return due; };
    const early = await visit(kid, false); await kid.clock.setFixedTime(new Date(evening));
    eq('it never comes before 7 in the evening', early, false);
    const both = [await visit(kid, true), await visit(tablet, true)];
    const words = await kid.evaluate(() => document.querySelector('.kid-party')?.textContent.trim());
    for (const p of [kid, tablet, kid]) { await p.evaluate(() => pullFromCloud(true)); await settle(p); }
    const cloud = () => dbGet(['starquest_families', 'EGG_kids', 'kid_1']);
    const entries = (end) => cloud().ledger.filter((l) => l.id.startsWith('L-UFO-') && l.id.endsWith(end)), won = () => entries('').filter((l) => l.box), prizes = () => entries('-GOT').map((l) => l.prize), first = won()[0].box;
    const fetchAll = async () => { for (const p of [kid, tablet, dad, kid]) { await p.evaluate(() => pullFromCloud(true)); await settle(p); } };
    const chest = (p) => p.evaluate(() => { renderShell(); return [!document.getElementById('stage-chest-dot').classList.contains('hidden'), window.testScene.mood.loot, window.testScene.mood.outfit]; });
    const openChest = async (p) => { const r = await p.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); if (!pendingPrizes().length) return null; openNextLootModal(); const d = document.getElementById('loot-dialog'), text = d.textContent, b = document.getElementById('claim-loot-confirm-btn'); b.click(); return text; }); await settle(p); return r; };
    eq('the UFO leaves one prize in the chest and no coins, also with two devices', [both, words.length > 5, cloud().profile.currentPoints, won().length, cloud().profile.outfits || [], prizes(), await kid.evaluate(() => [state.profile.currentPoints, state.profile.weeklyPoints, state.submissions.length])], [[true, true], true, 100, 1, [], [], [100, 0, 0]]);
    eq('the chest glows on both devices, nothing is worn yet', [await chest(kid), await chest(tablet)], [[true, true, ''], [true, true, '']]);
    // The parent sees it in the chest and takes it back
    const card = () => dad.evaluate(() => { openParentSub('settings', 'themes'); return ['got', 'chest', 'locked'].map((x) => [...document.querySelectorAll(`#prize-card [data-prize="${x}"] [data-move-prize]`)].filter((b) => !b.dataset.movePrize.includes('/')).length); });
    await dad.evaluate(() => { openParentSub('settings', 'themes'); document.querySelector('[data-farmer="aunt"]').click(); document.querySelector('[data-music="0"]').click(); }); await settle(dad); await fetchAll();
    eq('a parent chooses the aunt and switches the music off, and the kid gets both', await kid.evaluate(() => { renderShell(); return [state.farmer, window.testScene ? testScene.mood.aunt : true, state.music]; }), ['aunt', true, false]);
    const move = async (id, taps = 1) => { const r = await dad.evaluate(([x, n]) => { openParentSub('settings', 'themes'); const at = () => document.querySelector(x ? `[data-move-prize^="${x}"]` : '[data-prize="chest"] [data-move-prize]'); for (let i = 0; i < n; i++) at().click(); return at()?.closest('[data-prize]').dataset.prize; }, [id, taps]); await settle(dad); await fetchAll(); return r; };
    await fetchAll(); const waiting = await card(); await move(''); const back = await card();
    eq('parents see every prize and can take one back while it is in the chest', [waiting, back, await chest(kid), await chest(tablet)], [[0, 1, 7], [0, 0, 8], [false, false, ''], [false, false, '']]);
    // Today switched off and on again: it comes once more
    const today = () => dad.evaluate((d) => { state.parentTab = 'tasks'; openParentSub('tasks', 'farm'); renderShell(); document.querySelector(`[data-ufo-day="${d}"]`).click(); return Boolean(document.querySelector(`[data-ufo-day="${d}"][data-ufo]`)); }, plan[0]);
    await dad.clock.setFixedTime(new Date(evening)); const before = await visit(kid, false), off = await today(); await settle(dad); await fetchAll(); const without = await visit(kid, false), on = await today(); await settle(dad); await fetchAll();
    eq('switched off and on again it comes once more today', [before, off, without, on, await visit(kid, true), await visit(kid, false)], [false, false, false, true, true, false]);
    await fetchAll(); const second = won().find((l) => !cloud().ledger.some((x) => x.id === `${l.id}-BACK`)).box;
    eq('the chest does not say what is inside', /armou?r|mech|Gundam|hunter|singer|star|monster|hero/i.test(await openChest(kid)), false);
    await fetchAll();
    eq('opened: Chad wears it on both devices, still no coins', [(await chest(kid))[2], (await chest(tablet))[2], prizes(), cloud().profile.currentPoints, await card()], [second, second, [second], 100, [1, 0, 7]]);
    { // Opened by the kid and taken back by a parent in the same moment: the kid keeps it, everybody agrees
      const kd = await kid.evaluate(() => { state.ledger.unshift({ id: 'L-UFO-test', type: 'earn', title: 'x', points: 0, box: 'kaiju', time: stamp() }); return saveState(true); }); await settle(kid); await fetchAll();
      await Promise.all([kid.evaluate(() => claimPrize('L-UFO-test')), dad.evaluate(() => { openParentSub('settings', 'themes'); document.querySelector('[data-prize="chest"] [data-move-prize="kaiju"]').click(); })]); await settle(kid); await settle(dad); await fetchAll(); await fetchAll();
      eq('opened and taken back at the same time: the kid keeps it', [kd, cloud().profile.outfits.includes('kaiju'), await dad.evaluate(() => state.profile.outfits.includes('kaiju')), await tablet.evaluate(() => state.profile.outfits.includes('kaiju'))], [true, true, true, true]);
    }
    const wardrobe = () => kid.evaluate(() => { state.childTab = 'themes'; renderShell(); return [...document.querySelectorAll('#view-container [data-wear]')].map((b) => b.dataset.wear); });
    eq('the kid sees only what was found, and no locked theme', [(await wardrobe()).sort(), await kid.evaluate(() => document.querySelectorAll('#view-container .theme-lock, #prize-card, #pixel-card').length)], [['', ...cloud().profile.outfits].sort(), 0]);
    eq('it can be taken off and on', await kid.evaluate((id) => ['', id].map((x) => { document.querySelector(`[data-wear="${x}"]`).click(); return window.testScene.mood.outfit; }), second), ['', second]);
    await settle(kid);
    // A parent locks the pixel theme: the kid gets 3D and has to win it back
    const lock = () => move('chad/', 2);
    const theme = () => kid.evaluate(() => { state.childTab = 'themes'; renderShell(); return [state.profile.activeTheme, state.profile.unlockedThemes.includes('chad'), document.querySelectorAll('#view-container [data-equip-theme]').length]; });
    await lock(); const locked = await theme(), put = await move('chad/'), hidden = (await theme())[1]; await openChest(kid); await fetchAll(); const reopened = await theme(); await lock();
    eq('a parent can lock the pixel theme, put it into the chest and take it back once more', [locked, put, hidden, reopened.slice(1), (await theme()).slice(0, 2)], [['chad_poly', false, 1], 'chest', false, [true, 2], ['chad_poly', false]]);
    { // What the kid already has: one tap is not enough. Taken back it is gone on every device, also when an old copy still lists it
      const worn = await kid.evaluate((id) => { document.querySelector(`[data-wear="${id}"]`).click(); return window.testScene.mood.outfit; }, second); await settle(kid); await fetchAll();
      const once = await move(second), asked = await move(second, 2);
      await tablet.evaluate((id) => { state.profile.outfits.push(id); return saveState(true); }, second); await settle(tablet); await fetchAll(); await fetchAll();
      const has = (p) => p.evaluate((id) => { renderShell(); return [ownedPrizes().includes(id), state.profile.outfits.includes(id), window.testScene?.mood.outfit === id, pendingPrizes().length]; }, second);
      eq('a parent takes back what the kid has, after a second tap', [worn === second, once, asked, await has(kid), await has(tablet), (await wardrobe()).includes(second)], [true, 'got', 'locked', [false, false, false, 0], [false, false, false, 0], false]);
      // Two parents put it into the chest at the same time: one box. The kid opens it, and it can be taken back again.
      const mum = await device('egg mum 2', 'parent.html', 'EGG', evening), tap = (p) => p.evaluate((id) => { openParentSub('settings', 'themes'); document.querySelector(`[data-move-prize="${id}"]`).click(); }, second);
      await mum.evaluate(() => pullFromCloud(true)); await settle(mum); await Promise.all([tap(dad), tap(mum)]); await settle(dad); await settle(mum); await fetchAll(); await fetchAll();
      const boxes = cloud().ledger.filter((l) => l.id.startsWith('L-BOX-') && l.box === second).length, glow = await chest(kid); await openChest(kid); await fetchAll();
      const got = [await has(kid), await has(tablet)], again = await move(second, 2), gone = [await has(kid), await has(tablet)]; await move(second); await openChest(kid); await fetchAll();
      eq('a parent puts it into the chest, the kid opens it, as often as wanted', [boxes, glow[0], got.map((x) => x[0]), again, gone.map((x) => x[0]), (await has(kid))[0], cloud().profile.currentPoints], [1, true, [true, true], 'locked', [false, false], true, 100]);
    }
    const came = [];
    for (let d = plan[0] + 1; d < one + 40; d++) { await kid.clock.setFixedTime(new Date(d * D + (9 * D) / 24)); if (await visit(kid, false)) came.push(d); if (await visit(kid, false)) came.push('twice'); }
    eq('it comes on the planned days, once', came, plan.slice(1));
    eq('nothing in the kid app gives the plan away', await kid.evaluate(() => document.querySelectorAll('#ufo-card, [data-ufo-days]').length), 0);
    eq('who does nothing gets nothing', [cloud().profile.currentPoints, cloud().profile.outfits.length], [100, 2]);
    const found = [...cloud().profile.outfits];
    for (const d of (await kid.evaluate((x) => ufoDays('kid_1', x, 60), one + 40)).slice(0, 9)) {
      await kid.clock.setFixedTime(new Date(d * D + (9 * D) / 24));
      if (await visit(kid, true)) { await openChest(kid); const p = cloud().profile.outfits.find((x) => !found.includes(x)); if (p) found.push(p); }
    }
    eq('never the same twice, the pixel theme is among them, diamond only for the grown-up', [found.length, new Set(found).size, found.some((x) => x.startsWith('chad/')), found.includes('diamond'), cloud().profile.currentPoints], [8, 8, true, false, 100]);
    eq('the pixel theme is back', (await theme())[1], true);
    eq('with everything found the UFO brings just the cheer', await kid.evaluate(() => document.querySelector('.kid-party p')?.textContent.length > 0), true);
    await lock(); await settle(dad); await fetchAll();
    const at = async (iso) => { await kid.clock.setFixedTime(new Date(iso)); };
    const hide = (v) => kid.evaluate((h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); }, v);
    const show = () => kid.evaluate(() => { renderShell(); const n = window.testScene.mood.show; if (n) window.testScene.api.shown(); return n; });
    const reopen = async (from, to) => { await at(from); await hide(true); await at(to); await hide(false); return show(); };
    eq('fireworks: first opening on a holiday evening, and after more than two hours', [
      await reopen('2027-01-25T08:00:00Z', '2027-01-25T10:30:00Z'), // the evening before
      await reopen('2027-01-25T10:40:00Z', '2027-01-26T10:30:00Z'), await show(), // Australia Day 21:30, then a redraw
      await reopen('2027-01-26T10:31:00Z', '2027-01-26T11:30:00Z'), // one hour later
      await reopen('2027-01-26T11:31:00Z', '2027-01-26T13:40:00Z'), // more than two hours later, past midnight
      await reopen('2027-01-26T13:41:00Z', '2027-01-27T10:30:00Z') // the day after
    ], [0, 2, 0, 0, 2, 0]);
  }

  // What it takes: 50 coins or what is there, and every time it is chased away one thing comes back with the same coins
  async function takenTests() {
    dbSet(['starquest_families', 'TAKEN'], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 3, kids: [{ id: 'kid_1', name: 'Kid' }] });
    dbSet(['starquest_families', 'TAKEN_kids', 'kid_1'], { updatedAt: 5, profile: { currentPoints: 80, totalXP: 500, giftsClaimed: ['chad_poly'], activeTheme: 'chad' }, ledger: [], redemptions: [], submissions: [] });
    const D = 86400000, one = Date.UTC(2026, 11, 28) / D, open = async (name) => { const p = await device(name, '', 'TAKEN', one * D); await p.waitForFunction(() => window.testScene); return p; };
    const [kid, tablet, dad] = await Promise.all([open('taken kid'), open('taken tablet'), device('taken dad', 'parent.html', 'TAKEN', one * D)]);
    const fetchAll = async () => { for (const p of [kid, tablet, dad, kid]) { await p.evaluate(() => pullFromCloud(true)); await settle(p); } }, cloud = () => dbGet(['starquest_families', 'TAKEN_kids', 'kid_1']);
    const days = await kid.evaluate((x) => ufoDays('kid_1', x, 60), one), coins = (p) => p.evaluate(() => [state.profile.currentPoints, missingThings().map((l) => l.took), window.testScene.mood.gone, state.profile.weeklyPoints, state.profile.totalXP]);
    const night = async (d, what, on = [kid]) => { for (const p of on) await p.clock.setFixedTime(new Date(d * D + (9 * D) / 24)); await Promise.all(on.map((p) => p.evaluate((w) => { renderShell(); const { api, mood } = window.testScene; if (!mood.ufo) return; api.visit(); if (w) { api.took(w); api.took('hen3'); api.won(); } else { api.won(); api.won(); } }, what))); for (const p of on) await settle(p); };
    const start = (await coins(kid))[0], xp = (await coins(kid)).slice(3), seen = [];
    await night(days[0], 'hen0'); seen.push(await coins(kid)); await night(days[1], 'pumpkin2'); seen.push(await coins(kid)); await night(days[2], 'can0'); seen.push(await coins(kid));
    await fetchAll(); const mum = await dad.evaluate(() => { state.parentTab = 'tasks'; openParentSub('tasks', 'farm'); renderShell(); return document.querySelector('[data-ufo-missing]')?.dataset.ufoMissing; });
    await tablet.evaluate(() => pullFromCloud(true)); await settle(tablet);
    eq('what it takes costs 50, or what is there, or nothing', [seen.map((x) => x.slice(0, 3)), mum], [[[30, ['hen0'], ['hen0']], [0, ['hen0', 'pumpkin2'], ['hen0', 'pumpkin2']], [0, ['hen0', 'pumpkin2', 'can0'], ['hen0', 'pumpkin2', 'can0']]], '3']);
    // Chasing it away brings nothing back, only a piece of a gem
    await night(days[3], '', [kid, tablet]); await fetchAll(); await fetchAll(); await night(days[4], ''); await night(days[5], ''); await night(days[6], ''); await fetchAll();
    eq('chasing it away frees nothing and pays nothing', [await coins(kid), await coins(tablet)].map((x) => x.slice(0, 2)), [[0, ['hen0', 'pumpkin2', 'can0']], [0, ['hen0', 'pumpkin2', 'can0']]]);
    await kid.waitForTimeout(6000); await kid.waitForFunction(() => !document.querySelector('.gem-slot.is-whole')); // the whole gem is shown for a moment, 4 s after the third victory
    const pieces = (p) => p.evaluate(() => [state.ledger.filter((l) => l.gem).length, state.ledger.filter((l) => l.box).length, pendingPrizes().length, document.querySelector('.gem-slot [role]')?.getAttribute('aria-label') || '']);
    eq('three victories make one gem and one prize, the fourth begins a new gem', [cloud().ledger.filter((l) => l.gem).length, cloud().ledger.filter((l) => l.box).map((l) => l.id), await pieces(kid), await pieces(tablet)], [4, ['L-UFO-GEM1'], [4, 1, 1, '1/3'], [4, 1, 1, '1/3']]);
    // Pieces five and six are won on two devices that do not know of each other: together they make the second gem, once
    await Promise.all([night(days[7], '', [kid]), night(days[8], '', [tablet])]); await fetchAll(); await fetchAll();
    eq('pieces from two devices are joined, once', [cloud().ledger.filter((l) => l.box).map((l) => l.id).sort(), await pieces(kid), await pieces(tablet), await dad.evaluate(() => { state.parentTab = 'tasks'; openParentSub('tasks', 'farm'); renderShell(); return document.querySelector('[data-gem]').dataset.gem; })], [['L-UFO-GEM1', 'L-UFO-GEM2'], [6, 2, 2, ''], [6, 2, 2, ''], '0']);
    // The jail: pick a thing, pick an important task, a parent approves, and the next time the app is opened the UFO brings it
    await dad.evaluate(() => { state.tasks = state.tasks.slice(0, 6).map((q, i) => ({ ...q, enabled: true, critical: i < 3, deadlineType: 'none', photoPolicy: 'none', cap: { period: 'day', max: 1 }, domain: 'health', isHomeworkLadder: false, subSingleHint: false })); state.keeper = { cats: [], pace: 'normal', fine: 0, paused: true }; saveState(true, false, 'config'); }); await settle(dad); await fetchAll();
    const jail = await kid.evaluate(() => { document.querySelector('.jail-btn').click(); const d = document.querySelector('.jail-dialog'), res = [document.querySelector('.jail-btn em').textContent, d.querySelectorAll('[data-jail]').length, d.querySelectorAll('[data-jail-task]').length, d.querySelectorAll('.jail-cell img').length]; d.querySelectorAll('[data-jail]')[1].click(); const words = d.innerText.split('\n').map((x) => x.trim()).filter((x) => /[a-z\u4e00-\u9fff]/i.test(x)), names = state.tasks.map(taskTitle); return [...res, words.every((w) => names.includes(w)), d.querySelector('[aria-pressed="true"]').getAttribute('aria-label')]; });
    eq('the jail shows what was taken and only the important tasks, without words', jail, ['3', 3, 3, 3, true, 'Pumpkin']);
    await kid.evaluate(() => { document.querySelector('[data-jail-task]').click(); }); const form = await kid.evaluate(() => [document.getElementById('submit-dialog').open, document.querySelectorAll('#submit-rescue .jail-cell').length]);
    await kid.evaluate(() => { document.getElementById('confirm-submit-btn').click(); }); await settle(kid); await fetchAll();
    const back = (p) => p.evaluate(() => [window.testScene.mood.back, missingThings().map((l) => l.took)]), sub = cloud().submissions.find((s) => s.rescue);
    eq('the request remembers what it is for and waits', [form, sub.rescue.endsWith('-TAKE'), sub.status, await kid.evaluate(() => document.querySelectorAll('.jail-cell.is-asked').length >= 0 && document.querySelector('.jail-btn em').textContent), await back(kid)], [[true, 1], true, 'pending', '3', [[], ['hen0', 'pumpkin2', 'can0']]]);
    const note = await dad.evaluate(() => { state.parentTab = 'approvals'; openParentSub('approvals', 'todo'); renderShell(); return /救回 🎃|Frees 🎃/.test(document.body.innerText); });
    const clock = days[6] * D + (10 * D) / 24; for (const p of [kid, tablet, dad]) await p.clock.setFixedTime(new Date(clock));
    const had = (await coins(kid))[0]; await dad.evaluate((id) => document.querySelector(`[data-quick-approve-sub="${id}"]`).click(), sub.id); await settle(dad); await kid.clock.setFixedTime(new Date(clock)); await fetchAll();
    const reopen = (p) => p.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); });
    for (const p of [kid, tablet]) { await p.clock.setFixedTime(new Date(clock + 60000)); await reopen(p); }
    const coming = [await back(kid), await back(tablet)]; await Promise.all([kid, tablet].map((p) => p.evaluate(() => { const { api } = window.testScene; api.returned('can0'); api.returned('pumpkin2'); api.returned('pumpkin2'); }))); for (const p of [kid, tablet]) await settle(p); await fetchAll(); await fetchAll();
    eq('approved: the UFO brings exactly that one, with its coins, once, also with two devices', [note, coming, await coins(kid).then((x) => [x[0] - had, x[1]]), await coins(tablet).then((x) => [x[0] - had, x[1]]), cloud().profile.currentPoints - had], [true, Array(2).fill([['pumpkin2'], ['hen0', 'pumpkin2', 'can0']]), [30, ['hen0', 'can0']], [30, ['hen0', 'can0']], 30]);
    // Sent back by the parent: it stays in jail and can be asked for again
    const refused = await kid.evaluate(() => { const l = missingThings()[0]; state.submissions.unshift({ id: 'SUB-NO', taskId: state.tasks[1].id, taskTitle: 'x', status: 'rejected', rescue: l.id, basePoints: 1, createdAt: stamp(), rejectedAt: stamp() }); renderShell(); document.querySelector('.jail-btn').click(); const n = document.querySelectorAll('.jail-dialog [data-jail]').length; document.querySelector('[data-jail-close]').click(); return [n, window.testScene.mood.back]; });
    eq('a refused request frees nothing and can be repeated', refused, [2, []]);
    eq('coins that come back are not earned again', (await coins(kid)).slice(3)[1], xp[1]);
    // Older versions took trees too: they stand again by themselves, a rescue that was asked for goes on
    eq('a tree from an older version is not missing any more, its coins stay as they are', await kid.evaluate(() => { const before = state.profile.currentPoints, n = missingThings().length, l = { id: 'L-UFO-1-TAKE', type: 'spend', title: 'x', points: -50, took: 'tree1', time: stamp() }; state.ledger.unshift(l); const plain = missingThings().length - n, s = { id: 'SUB-T', taskId: 'x', status: 'pending', rescue: l.id }; state.submissions.unshift(s); const asked = missingThings().length - n; state.submissions.shift(); state.ledger.shift(); return [plain, asked, state.profile.currentPoints - before]; }), [0, 1, 0]);
  }

  // Place and weather: found by any parent device, only read by the kid
  async function weatherTests() {
    const family = { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }] };
    const until = async (page, fn) => { for (let i = 0; i < 40 && !(await page.evaluate(fn)); i++) await settle(page); };
    dbSet(['starquest_families', 'SKY'], family);
    const kid = await device('sky kid', '', 'SKY');
    const near = (ms, iso) => Math.abs(ms - Date.parse(iso)) < 3 * 60000;
    const facts = await kid.evaluate(() => { const at = Date.parse('2026-12-24T02:00:00Z'), june = Date.parse('2026-06-21T02:00:00Z'); return { dec: caasiSky.sunTimes(at), jun: caasiSky.sunTimes(june), full: caasiSky.moonPhase(at), fresh: caasiSky.moonPhase(Date.parse('2026-12-09T00:52:00Z')), noon: caasiSky.current(at).alt, night: caasiSky.current(at + 43200000), polar: caasiSky.sunTimes(june, { lat: 80, lon: 0 }).rise }; });
    eq('Melbourne sunrise and sunset, summer and winter', [near(facts.dec.rise, '2026-12-23T18:55:00Z'), near(facts.dec.set, '2026-12-24T09:42:00Z'), near(facts.jun.rise, '2026-06-20T21:35:00Z'), near(facts.jun.set, '2026-06-21T07:08:00Z'), facts.polar], [true, true, true, true, null]);
    eq('full and new moon, high sun, dark night', [Math.abs(facts.full - 0.5) < 0.03, Math.min(facts.fresh, 1 - facts.fresh) < 0.03, facts.noon > 70, facts.night.alt < -20], [true, true, true, true]);
    eq('without a parent: Melbourne, fair weather', await kid.evaluate(() => [caasiSky.data, caasiSky.current().rain]), [{ place: null, weather: null }, 0]);

    sky.now = { temperature_2m: 17.6, precipitation: 2, weather_code: 63, cloud_cover: 100, wind_speed_10m: 25 };
    const dad = await device('sky dad', 'parent.html', 'SKY', null, { latitude: -33.8688, longitude: 151.2093 });
    for (let i = 0; i < 60 && !dbGet(['starquest_families', 'SKY_sky'])?.place?.lat; i++) await settle(dad);
    const shared = dbGet(['starquest_families', 'SKY_sky']);
    eq('one parent device shares a rough place and the weather', [shared.place.lat, shared.place.lon, shared.weather.code, shared.weather.temp], [-33.9, 151.2, 63, 17.6]);
    eq('the exact position never leaves the device', [sky.asked.every((a) => a[1].length < 6 && a[2].length < 6), JSON.stringify(db).includes('33.8688')], [true, false]);
    eq('the family config is untouched', dbGet(['starquest_families', 'SKY']).place, undefined);
    const mum = await device('sky mum', 'parent.html', 'SKY');
    await until(mum, () => caasiSky.data.weather);
    await kid.evaluate(() => caasiSky.refresh());
    eq('the other parent and the kid just use it', [[...new Set(sky.asked.map((a) => a[0]).filter((n) => n.startsWith('sky')))], await mum.evaluate(() => caasiSky.data.place.lat), await kid.evaluate(() => { const c = caasiSky.current(); return [caasiSky.data.place.lat, c.rain > 0.4, c.cloud]; })], [['sky dad'], -33.9, [-33.9, true, 1]]);
    await mum.evaluate(() => { openParentSub('tasks', 'farm'); });
    eq('the parent card shows it', await mum.evaluate(() => /18°C/.test(document.getElementById('sky-card').textContent)), true);
    sky.now = { temperature_2m: 20, precipitation: 0, weather_code: 0, cloud_cover: 5, wind_speed_10m: 5 };
    eq('parents away: the kid device looks it up for the shared place and changes nothing in the cloud', await kid.evaluate(async () => { const old = JSON.parse(localStorage.getItem('caasi_sky_v1')); return old.weather.at > 0; }) && await (async () => {
      const far = dbGet(['starquest_families', 'SKY_sky']); dbSet(['starquest_families', 'SKY_sky', 'weather', 'at'], Date.now() - 5 * 3600000);
      const second = await device('second sky kid', '', 'SKY'); await until(second, () => caasiSky.data.weather?.code === 0);
      return [sky.asked.filter((x) => /^(sky|second sky)/.test(x[0])).at(-1).slice(0, 2), dbGet(['starquest_families', 'SKY_sky']).weather.code, far.place.lat];
    })(), [['second sky kid', '-33.9'], 63, -33.9]);
    eq('broken data is ignored', await kid.evaluate(async () => { const real = window.fetch; window.fetch = async () => new Response('{"place":{"lat":"x"},"weather":{"code":"<b>"}}'); await caasiSky.refresh(true); window.fetch = real; return [caasiSky.data.place.lat, caasiSky.data.weather.code]; }), [-33.9, 63]);
  }

  async function repeatTests() {
    dbSet(['starquest_families', 'EAT'], { updatedAt: 1, zoneTasksVersion: 1, kids: [{ id: 'kid_1', name: 'Kid' }] });
    const kid = await device('eat kid', '', 'EAT');
    const res = await kid.evaluate(() => {
      state.mode = 'child';
      const meal = { id: 'MEAL', icon: '🍚', title: '吃完饭', titleEn: 'Finish meal', domain: 'health', zone: 'dining_kitchen', basePoints: 100, deadlineType: 'none', photoPolicy: 'none', enabled: true, cap: { period: 'none', max: 0 }, addedAt: 0 };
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

  // Talking Chad: hears, repeats, answers, and gives the microphone back
  async function talkTests() {
    dbSet(['starquest_families', 'TALK'], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 3, kids: [{ id: 'kid_1', name: 'Kid' }] });
    dbSet(['starquest_families', 'TALK_kids', 'kid_1'], { updatedAt: 5, profile: { currentPoints: 100, giftsClaimed: ['chad_poly'], activeTheme: 'chad' }, ledger: [], redemptions: [], submissions: [] });
    const kid = await device('talk kid', '', 'TALK'), dad = await device('talk dad', 'parent.html', 'TALK');
    eq('parents have no talking Chad', await dad.evaluate(() => Boolean(document.getElementById('talk-btn'))), false);
    // A car: noise all the time, 0.8 s of speech, a cough, then a radio that never stops
    eq('the ear cuts out speech, not the road', await kid.evaluate(() => {
      const rate = 48000, takes = [], ear = caasiTalk.makeEar(rate, { onTake: (t) => takes.push(t && t.length / rate) }); let at = 0;
      const play = (sec, noise, voice) => { for (let n = 0; n < sec * rate; n += 2048) ear.hear(Float32Array.from({ length: 2048 }, () => (Math.random() * 2 - 1) * noise + Math.sin((at++ / rate) * 2 * Math.PI * 300) * voice)); };
      play(4, 0.04, 0); const road = takes.length; play(0.8, 0.04, 0.35); play(1.5, 0.04, 0); const said = takes.slice(); play(0.1, 0.04, 0.35); play(1.5, 0.04, 0); const cough = takes[1]; play(30, 0.04, 0.12);
      return [road, said.length, said[0] > 0.8 && said[0] < 1.6, cough, takes.length <= 4 && takes.slice(2).every((x) => x === null)];
    }), [0, 1, true, null, true]);
    eq('longer speech keeps its pitch', await kid.evaluate(() => {
      const rate = 48000, x = Float32Array.from({ length: rate }, (_, i) => Math.sin((i / rate) * 2 * Math.PI * 250) * 0.5), y = caasiTalk.stretch(x, 1.25, rate); let n = 0;
      for (let i = 4800; i < 4800 + rate / 2; i++) if (y[i - 1] < 0 && y[i] >= 0) n++;
      return [Math.abs(y.length / x.length - 1.25) < 0.06, Math.abs(n * 2 - 250) <= 6];
    }), [true, true]);
    // Seven voices: a tone of 250 Hz comes out lower or higher, as loud as ever, and all have their turn before one comes again
    const tones = await kid.evaluate(() => { const rate = 48000, x = Float32Array.from({ length: rate }, (_, i) => Math.sin((i / rate) * 2 * Math.PI * 250) * 0.5);
      return caasiTalk.VOICES.map((v) => { const y = caasiTalk.dress(x, rate, { ...v, growl: null, air: 0, before: null, after: null }), z = caasiTalk.dress(x, rate, v); let n = 0, top = 0; for (let i = 9601; i < 24000; i++) if (y[i - 1] < 0 && y[i] >= 0) n++; for (const a of z) top = Math.max(top, Math.abs(a)); return [v.id, n / 0.3, z.length / rate, top, z.every(Number.isFinite)]; }); });
    eq('every voice has its own pitch', tones.filter(([id, hz, sec, top, ok]) => { const want = 250 * { giant: 0.56, zombie: 0.62, gollum: 0.93, grandpa: 0.76, chicken: 1.45, mermaid: 1.24, mouse: 1.95 }[id]; return !ok || Math.abs(hz / want - 1) > 0.1 || sec < 0.7 || sec > 2.4 || top < 0.5 || top > 0.8; }), []);
    eq('all seven take turns', await kid.evaluate(() => { const l = Array.from({ length: 21 }, () => caasiTalk.nextVoice().id); return [0, 7, 14].map((i) => new Set(l.slice(i, i + 7)).size).concat(l.filter((x, i) => x === l[i - 1]).length); }), [7, 7, 7, 0]);
    await kid.evaluate(() => { caasiTalk.force = caasiTalk.VOICES.find((v) => v.id === 'chicken'); });
    const before = await kid.evaluate(() => JSON.stringify([state.ledger, state.profile.currentPoints, state.submissions]));
    // A microphone made of an oscillator; the clicks go through the real buttons
    await kid.evaluate(() => {
      window.heard = []; const start = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { heard.push([this.buffer.duration, this.playbackRate.value]); return start.apply(this, a); };
      navigator.mediaDevices.getUserMedia = async () => { const ctx = AudioEngine.ensure(), osc = ctx.createOscillator(), g = ctx.createGain(), to = ctx.createMediaStreamDestination(); osc.frequency.value = 400; g.gain.value = 0; osc.connect(g); g.connect(to); osc.start(); window.speak = (sec) => { g.gain.setValueAtTime(0.4, ctx.currentTime); g.gain.setValueAtTime(0, ctx.currentTime + sec); }; window.micTrack = to.stream.getTracks()[0]; return to.stream; };
    });
    const press = (id) => kid.locator(`[data-talk="${id}"]`).click(), noises = () => kid.evaluate(() => heard.map((h) => Math.round(h[1] * 100)));
    const poke = (x, y) => kid.evaluate(([a, b]) => { const r = document.querySelector('.talk-room'); r.dispatchEvent(new PointerEvent('pointerdown', { clientX: a * innerWidth, clientY: b * innerHeight, bubbles: true })); }, [x, y]);
    await kid.locator('#talk-btn').click(); await kid.waitForFunction(() => document.querySelector('.talk-room canvas')); await kid.waitForTimeout(2500);
    eq('he stands there in 3D and listens, the music waits', await kid.evaluate(() => [document.getElementById('talk-dialog').open, document.querySelector('[data-talk="mic"]').getAttribute('aria-pressed'), caasiMusic.playing]), [true, 'true', '']);
    eq('three buttons, and two small ones', await kid.evaluate(() => [document.querySelectorAll('.talk-bar button').length, document.querySelectorAll('#talk-dialog button').length, [...document.querySelectorAll('#talk-dialog button')].every((b) => b.getAttribute('aria-label'))]), [3, 5, true]);
    if (process.env.SHOT_DIR) await shot(kid, 'talk-open');
    await kid.evaluate(() => { heard.length = 0; speak(1); }); await kid.waitForTimeout(2600);
    eq('he repeats it once', await kid.evaluate(() => [heard.length, heard[0] && heard[0][0] > 0.8 && heard[0][0] < 1.7]), [1, true]);
    await kid.waitForTimeout(1500);
    eq('and does not answer himself', (await noises()).length, 1);
    await press('phone'); await kid.waitForTimeout(3600);
    eq('the phone rings, then he says hello', (await noises()).slice(1).length, 2);
    if (process.env.SHOT_DIR) await shot(kid, 'talk-phone');
    // Never the words of the kid: his answers are his own sounds or words, so none is as long as the question
    await kid.evaluate(() => { heard.length = 0; speak(3); }); await kid.waitForTimeout(5200);
    eq('on the phone he answers instead', await kid.evaluate(() => [heard.length, heard[0] && heard[0][0] < 2.4]), [1, true]);
    await press('phone'); await kid.waitForTimeout(500); await kid.evaluate(() => { heard.length = 0; });
    await press('drink'); await kid.waitForTimeout(3900); eq('he drinks and burps', (await noises()).length, 2);
    await kid.evaluate(() => { heard.length = 0; }); await press('corn'); await kid.waitForTimeout(4700); eq('he eats, and that has consequences', (await noises()).length, 2);
    await kid.evaluate(() => { heard.length = 0; }); await poke(0.05, 0.4); await kid.waitForTimeout(200); eq('a tap beside him does nothing', (await noises()).length, 0);
    for (let i = 0; i < 6; i++) await poke(0.5, 0.5); await kid.waitForTimeout(1300);
    const fell = (await noises()).length; await poke(0.5, 0.5); await kid.waitForTimeout(200);
    eq('poked six times he falls over and is left alone', [fell, (await noises()).length], [7, 7]);
    if (process.env.SHOT_DIR) await shot(kid, 'talk-fall');
    await press('close'); await kid.waitForTimeout(300);
    eq('closing switches the microphone and the 3D picture off', await kid.evaluate(() => [document.getElementById('talk-dialog').open, micTrack.readyState, caasiTalk.open, document.querySelectorAll('.talk-room *').length]), [false, 'ended', false, 0]);
    eq('no coins, nothing recorded', await kid.evaluate(() => JSON.stringify([state.ledger, state.profile.currentPoints, state.submissions])) === before, true);
    // No microphone and no 3D: the still picture does the same
    const flat = await device('talk flat', '', 'TALK');
    await flat.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : get.call(this, t, ...a); }; navigator.mediaDevices.getUserMedia = async () => { throw new DOMException('no', 'NotAllowedError'); }; window.heard = 0; const start = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { heard++; return start.apply(this, a); }; });
    await flat.locator('#talk-btn').click(); await flat.waitForFunction(() => document.querySelector('.talk-flat img')?.naturalWidth); await flat.waitForTimeout(1300);
    if (process.env.SHOT_DIR) await shot(flat, 'talk-flat');
    eq('without 3D and microphone he still reacts', await flat.evaluate(() => { heard = 0; const r = document.querySelector('.talk-flat div').getBoundingClientRect(); document.querySelector('.talk-room').dispatchEvent(new PointerEvent('pointerdown', { clientX: r.left + r.width / 2, clientY: r.top + r.height * 0.6, bubbles: true })); return [document.querySelector('[data-talk="mic"]').classList.contains('is-off'), /chad_poly/.test(document.querySelector('.talk-flat img').src), heard]; }), [true, true, 1]);
    const marks = await kid.evaluate(() => ['chad', 'chad_poly'].flatMap((id) => { const t = THEMES[id], f = (u) => u.replace(/^.*\/|\?.*$/g, ''); return [...t.forms.flatMap((x) => [x.img, ...Object.values(x.hats || {})]), ...Object.values(t.outfits)].map(f).filter((x) => !t.beaks[x]); }));
    eq('every form and outfit has a beak', marks, []);
  }

  async function jumpTests() {
    dbSet(['starquest_families', 'JUMP'], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 3, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: [{ id: 'T1', icon: '🧹', title: 'T1', titleEn: 'T1', domain: 'study', zone: '', basePoints: 100, deadlineType: 'none', enabled: true, addedAt: 0 }] });
    dbSet(['starquest_families', 'JUMP_kids', 'kid_1'], { updatedAt: 5, profile: { currentPoints: 100, totalXP: 300, giftsClaimed: ['chad_poly'], activeTheme: 'chad' }, ledger: [], redemptions: [], submissions: [] });
    const [kid, dad, mum] = await Promise.all([device('jump kid', '', 'JUMP'), device('jump dad', 'parent.html', 'JUMP'), device('jump mum', 'parent.html', 'JUMP')]);
    eq('parents have no jumping game', await dad.evaluate(() => Boolean(document.getElementById('jump-btn'))), false);
eq('20 kinds of tiles and the present', await kid.evaluate(async () => { const m = await import('/chad/jump3d.js'), k = caasiJump.KINDS; return [k.length, k.every((x) => m.tiles.includes(x.id)), m.tiles.length]; }), [20, true, 21]);
    const open = async (p = kid) => { await p.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close())); await p.locator('#jump-btn').click(); await p.waitForFunction(() => caasiJump.play && !document.querySelector('.jump-card').hidden); };
    const begin = async () => { await kid.locator('#jump-start').hover(); await kid.mouse.down(); await kid.waitForTimeout(1000); await kid.mouse.up(); await kid.waitForFunction(() => caasiJump.play.mode === 'ready'); };
    // Holds as long as the next tile is far, plus `extra` seconds, on the real picture
    const jump = async (extra = 0, only) => { await kid.evaluate(([x, o]) => new Promise((done) => { const r = document.querySelector('.jump-room'), t = performance.now(), sec = o || caasiJump.play.need + x, go = (n, at) => { const e = new PointerEvent(n, { pointerId: 5, clientX: 300, clientY: 500, bubbles: true }); Object.defineProperty(e, 'timeStamp', { value: at }); r.dispatchEvent(e); }; go('pointerdown', t); // the event carries the time, so a busy machine does not spoil the jump
      const wait = () => (performance.now() - t >= sec * 1000 ? (go('pointerup', t + sec * 1000), done()) : setTimeout(wait, 4)); wait(); }), [extra, only]); await kid.waitForFunction(() => ['ready', 'down'].includes(caasiJump.play.mode)); return kid.evaluate(() => caasiJump.play.mode); };
    const book = () => kid.evaluate(() => [state.profile.currentPoints, state.ledger.filter((l) => l.id.startsWith('L-JMP-')).map((l) => [l.id.replace(/^.*?(-WIN|-BOX1)?$/, '$1'), l.points]).reverse()]);
    await open(); await kid.evaluate(() => { caasiJump.force = [['cheese', 10], ['gift'], ['gold', 100], ['hay', 5]]; });
    if (process.env.SHOT_DIR) { await kid.waitForTimeout(700); await shot(kid, 'jump-open'); }
    await kid.locator('#jump-start').click(); await kid.waitForTimeout(200); eq('a short tap costs nothing', await book(), [100, []]);
    await begin(); eq('a game costs 10', await book(), [90, [['', -10]]]);
    const chances = await kid.evaluate(() => { const f = caasiJump.force, n = {}; caasiJump.force = null; for (let i = 0; i < 20000; i++) { const t = caasiJump.next(9).id; n[t] = (n[t] || 0) + 1; } caasiJump.force = f; return n; });
    eq('one tile in a hundred is a present, and every kind turns up', [chances.gift > 130 && chances.gift < 280, Object.keys(chances).length], [true, 21]);
    eq('too short: he stays where he is', [await jump(0, 0.05), await kid.evaluate(() => caasiJump.play.count)], ['ready', 1]);
    eq('three good jumps', [await jump(), await jump(), await jump()], ['ready', 'ready', 'ready']);
    if (process.env.SHOT_DIR) await shot(kid, 'jump-gold');
    eq('the present lies in the chest at once, the coins are counted', [await kid.evaluate(() => [pendingPrizes().length, document.querySelector('.jump-score').textContent.trim()]), await book()], [[1, '110'], [90, [['', -10], ['-BOX1', 0]]]]);
    eq('too far: he falls', await jump(0, 1.6), 'down'); await kid.waitForFunction(() => document.querySelector('.jump-arcade strong')); await settle(kid);
    if (process.env.SHOT_DIR) await shot(kid, 'jump-over');
    eq('the coins are booked once and reach the cloud', [await book(), dbGet(['starquest_families', 'JUMP_kids', 'kid_1']).profile.currentPoints], [[200, [['', -10], ['-BOX1', 0], ['-WIN', 110]]], 200]);
    eq('coins from the game are not earned by tasks', await kid.evaluate(() => [state.profile.weeklyPoints, state.profile.totalXP]), [0, 300]);
    // Another coin within the countdown: he goes on where he was
    const shown = () => kid.evaluate(() => [document.querySelector('.jump-score').textContent.trim(), caasiJump.play.count]);
    await kid.evaluate(() => { caasiJump.force = [['cake', 7]]; }); const atFall = await shown(); await kid.locator('#jump-start').hover(); await kid.mouse.down(); await kid.waitForTimeout(1000); await kid.mouse.up();
    if (process.env.SHOT_DIR) await shot(kid, 'jump-insert');
    eq('nothing is paid while the coin still falls', (await book())[0], 200); await kid.waitForFunction(() => caasiJump.play.mode === 'ready');
    eq('continue costs another 10 and keeps the way and the coins shown', [(await book())[0], await shown()], [190, atFall]);
    eq('the tile he missed is still there', [await jump(), (await shown())[0]], ['ready', '115']);
    await jump(0, 1.6); await settle(kid); eq('the second coin is booked by itself', [(await book())[0], await kid.evaluate(() => state.ledger.filter((l) => /-WIN$/.test(l.id)).map((l) => l.points))], [195, [5, 110]]);
    await kid.waitForFunction(() => caasiJump.play.mode === 'hurt', null, { timeout: 25000 }); if (process.env.SHOT_DIR) { await kid.waitForTimeout(1100); await shot(kid, 'jump-hurt'); } eq('he gives up: Chad has a bump and says so', await kid.evaluate(() => document.querySelector('.jump-arcade q').textContent.length > 3), true);
    await kid.waitForFunction(() => /GAME OVER/.test(document.querySelector('.jump-arcade').textContent), null, { timeout: 25000 }); eq('the countdown ends, then it is a new game', [await kid.evaluate(() => document.querySelector('.jump-card').dataset.what), (await book())[0]], ['over', 195]);
    if (process.env.SHOT_DIR) await shot(kid, 'jump-end');
    // The app dies in the middle of a game
    await kid.evaluate(() => { caasiJump.force = [['gold', 100], ['hay', 5]]; }); await begin(); eq('he reaches the gold', await jump(), 'ready'); await settle(kid); await kid.reload(); await kid.waitForFunction(() => window.caasiJump && caasiJump.pay && state.ledger.length >= 7, null, { timeout: 20000 }); await settle(kid);
    eq('closed in the middle: nothing is lost, nothing paid twice', [(await book())[0], await kid.evaluate(() => state.ledger.filter((l) => /-WIN$/.test(l.id)).map((l) => l.points))], [285, [100, 5, 110]]);
    // Whatever his skill, he is about even after thirty games. One game can go either way.
    const odds = await kid.evaluate(() => { const keep = [state.ledger, state.profile.currentPoints, saveState, renderShell, prizesLeft, localStorage.getItem('caasi_jump_skill_v1')], res = [];
      saveState = window.renderShell = () => {}; window.prizesLeft = () => []; caasiJump.force = null;
      for (const hit of [0.65, 0.75, 0.9, 0.97]) { state.ledger = []; state.profile.currentPoints = 1e6; const net = []; localStorage.removeItem('caasi_jump_skill_v1');
        for (let i = 0; i < 2400; i++) { const at = state.profile.currentPoints, g = caasiJump.pay(); for (let n = 1; ; n++) { const t = caasiJump.next(n); if (Math.random() > hit) break; g.jumps = n; if (t.pays) caasiJump.win(t.pays); } caasiJump.settle(g); net.push(state.profile.currentPoints - at); }
        const tens = []; for (let i = 0; i < 2400; i += 10) tens.push(net.slice(i, i + 10).reduce((a, b) => a + b, 0)); tens.sort((a, b) => a - b);
        res.push({ hit, ten: tens.reduce((a, b) => a + b, 0) / 240, p10: tens[24], mid: tens[120], p90: tens[216], won: net.filter((x) => x > 0).length / 2400, best: Math.max(...net) }); }
      [state.ledger, state.profile.currentPoints, saveState, window.renderShell, window.prizesLeft] = keep; if (keep[5]) localStorage.setItem('caasi_jump_skill_v1', keep[5]); return res; });
    if (process.env.ODDS) console.table(odds);
    eq('about even for every skill, and single games are won', odds.filter((o) => o.ten < -14 || o.ten > 10 || o.won < 0.15).map((o) => JSON.stringify(o)), []);
    await open(); await kid.evaluate(() => { caasiJump.force = [['cheese', 10], ['cake', 7], ['drum', 3], ['hay', 50]]; }); await begin(); await kid.waitForTimeout(700); if (process.env.SHOT_DIR) await shot(kid, 'jump-coin');
    const had = await book(); await kid.evaluate(() => { window.played = []; const b = AudioEngine.buffer.bind(AudioEngine); AudioEngine.buffer = (n, ...a) => { played.push(n); return b(n, ...a); }; });
    await kid.evaluate(async () => { const r = document.querySelector('.jump-room'), t = performance.now(), go = (n, at) => { const e = new PointerEvent(n, { pointerId: 5, bubbles: true }); Object.defineProperty(e, 'timeStamp', { value: at }); r.dispatchEvent(e); }, sec = caasiJump.play.edge; go('pointerdown', t); await new Promise((d) => setTimeout(d, sec * 1000)); go('pointerup', t + sec * 1000); });
    await kid.waitForFunction(() => caasiJump.play.mode === 'edge'); if (process.env.SHOT_DIR) { await kid.waitForTimeout(350); await shot(kid, 'jump-edge'); } await kid.waitForFunction(() => caasiJump.play.mode === 'ready');
    eq('on the edge he struggles, stays up, says phew and gets the coin', [await kid.evaluate(() => [played.includes('jump-edge'), played.includes('jump-phew'), played.includes('jump-splat'), document.querySelector('.jump-score').textContent.trim()]), had[0]], [[true, true, false, '10'], had[0]]);
    await jump(0, 1.6); await kid.waitForFunction(() => document.querySelector('.jump-arcade strong')); await kid.locator('.jump-close').click(); await kid.waitForTimeout(200);
    eq('leaving the countdown is giving up', await kid.evaluate(() => [caasiJump.open, caasiJump.play.mode]), [true, 'hurt']);
    await kid.locator('.jump-close').click(); eq('closing removes the 3D picture', await kid.evaluate(() => [caasiJump.open, document.querySelectorAll('.jump-room *').length]), [false, 0]);
    // The limit is family config. A phone that comes from an older version must not put its default over the choice of the other parent.
    await mum.evaluate(() => { delete state.configBase.jumpCap; });
    await dad.evaluate(() => { openParentSub('settings', 'themes'); document.querySelector('[data-jump-cap="0"]').click(); }); await settle(dad); await mum.evaluate(() => { state.tasks[0].basePoints = 150; saveState(true, false, 'config'); }); await settle(mum);
    if (process.env.SHOT_DIR) await dad.locator('#jump-card').screenshot({ path: `${process.env.SHOT_DIR}/jump-parent.png` });
    eq('the choice of one parent survives a save of the other', [dbGet(['starquest_families', 'JUMP']).jumpCap, await mum.evaluate(() => state.jumpCap)], [0, 0]);
    await kid.evaluate(() => pullFromCloud(true)); await settle(kid);
    eq('a parent can take the game away', await kid.evaluate(() => [state.jumpCap, document.getElementById('jump-btn').offsetParent === null]), [0, true]);
  }

  // SUITES=chad,keeper runs only those, so several processes can share the work
  async function eveningTests() {
    const at = (t) => new Date(`2026-12-16T${t}+11:00`);
    const task = (id, more = {}) => ({ id, icon: '🧹', title: id, titleEn: id, domain: 'housekeeping', zone: '', basePoints: 100, deadlineType: 'none', photoPolicy: 'none', enabled: true, cap: { period: 'day', max: 1 }, addedAt: 0, ...more });
    dbSet(['starquest_families', 'NIGHT'], { updatedAt: 1, zoneTasksVersion: 1, categoriesVersion: 2, kids: [{ id: 'kid_1', name: 'Kid' }], tasks: [...['E1', 'E2', 'E3', 'E4'].map((id) => task(id)), task('PHOTO', { photoPolicy: 'required' }), task('WEEK', { cap: { period: 'week', max: 1 } })] });
    const kid = await device('evening kid', '', 'NIGHT', at('20:20:00'));
    const dad = await device('evening dad', 'parent.html', 'NIGHT', at('20:20:00'));
    await kid.evaluate(async () => { await pullFromCloud(true, true); state.tasks = state.tasks.filter((t) => /^(E\d|PHOTO|WEEK)$/.test(t.id)); state.profile.giftsClaimed = ['chad_poly', 'chad']; document.querySelectorAll('dialog[open]').forEach((d) => d.close()); await saveState(true); });
    const check = (t) => kid.clock.setFixedTime(at(t)).then(() => kid.evaluate(() => { const r = caasiEvening.check(); return [r, Boolean(document.getElementById('evening-dialog')?.open)]; }));
    const close = () => kid.evaluate(() => document.getElementById('evening-dialog').close());
    eq('no reminder before 20:30', await check('20:29:00'), [false, false]);
    await kid.evaluate(() => openSubmitModal('E1'));
    eq('never over an open window', await check('20:31:00'), [false, false]);
    await kid.evaluate(() => document.getElementById('submit-dialog').close());
    eq('it asks from 20:30', await check('20:31:00'), [true, true]);
    eq('it shows what can still be claimed today', await kid.evaluate(() => [...document.querySelectorAll('#evening-dialog .kid-pick .kid-name')].map((x) => x.textContent).filter((x) => /^(E|PHOTO|WEEK)/.test(x))), ['E1', 'E2', 'E3', 'E4', 'PHOTO']);
    eq('a task that needs a photo is not ticked', await kid.locator('#evening-dialog [data-open-submit="PHOTO"]').count(), 1);
    await close();
    eq('not again within ten minutes', await check('20:36:00'), [false, false]);
    eq('a second time later', await check('20:45:00'), [true, true]);
    for (const id of ['E1', 'E2', 'E3']) await kid.locator(`#evening-dialog [data-review-toggle="${id}"]`).click();
    await kid.locator('#evening-dialog [data-submit-today-review]').hover(); await kid.mouse.down(); await kid.waitForTimeout(1000); await kid.mouse.up();
    await kid.waitForSelector('#evening-dialog .kid-handover');
    eq('ticked tasks are sent and the kid is told to show a parent', await kid.evaluate(() => [state.submissions.map((s) => `${s.taskId}/${s.status}/${s.finalPoints}`).sort(), document.querySelectorAll('#evening-dialog .kid-sticker').length]), [['E1/pending/100', 'E2/pending/100', 'E3/pending/100'], 3]);
    await kid.locator('[data-evening="close"]').click();
    await settle(kid);

    // Two approvals are not a check-in, three in one go are
    await dad.clock.setFixedTime(at('20:47:00'));
    await dad.evaluate(async () => { await pullFromCloud(true, true); openParentSub('approvals', 'todo'); });
    for (let i = 0; i < 2; i++) { await dad.evaluate(() => document.querySelector('[data-quick-approve-sub]').click()); await settle(dad); }
    await kid.evaluate(() => pullFromCloud(true, true));
    eq('two approvals do not count', await kid.evaluate(() => [state.submissions.filter((s) => s.status === 'approved_unclaimed').length, caasiEvening.done()]), [2, false]);
    await dad.evaluate(() => document.querySelector('[data-quick-approve-sub]').click());
    await settle(dad);
    await kid.evaluate(async () => { await pullFromCloud(true, true); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });
    eq('after three the reminder stays away', [await kid.evaluate(() => caasiEvening.done()), await check('21:10:00')], [true, [false, false]]);
    // Next evening, nothing approved: three times and no more
    const next = [];
    for (const t of ['20:31', '20:45', '21:00', '21:15']) { await kid.clock.setFixedTime(new Date(at(`${t}:00`).getTime() + DAY)); next.push(await kid.evaluate(() => { const r = caasiEvening.check(); document.getElementById('evening-dialog').close(); return r; })); }
    eq('three times in an evening at most', next, [true, true, true, false]);

    // The other kid pages
    eq('one chest after the other', await kid.evaluate(async () => {
      openNextLootModal(); document.getElementById('claim-loot-confirm-btn').click();
      await new Promise((r) => setTimeout(r, 2600));
      const open = document.getElementById('loot-dialog').open;
      document.getElementById('claim-loot-confirm-btn').click();
      return [open, state.profile.currentPoints];
    }), [true, 200]);
    eq('every win is a sticker with its own card', await kid.evaluate(() => {
      document.querySelectorAll('dialog[open]').forEach((d) => d.close());
      state.childTab = 'history'; window.__childHistoryTab = 'tasks'; renderShell();
      const n = document.querySelectorAll('#view-container [data-sticker]').length;
      document.querySelector('#view-container .kid-sticker:not(.gift)').click();
      return [n, document.getElementById('sticker-dialog').open, /\+100/.test(document.getElementById('sticker-dialog').textContent)];
    }), [3, true, true]);

    // Parent pages: nothing got lost behind a sub page
    const has = (tab, page, sel) => dad.evaluate(([t, p, s]) => { openParentSub(t, p); return s.filter((x) => !document.querySelector(`#view-container ${x}`)); }, [tab, page, sel]);
    eq('every parent tool is on its page', [
      await has('tasks', 'list', ['#add-new-task-btn', '[data-toggle-task]', '[data-task-zone]', '[data-tool-ai]', '#sort-tasks-btn', '[data-add-zone]']), await has('tasks', 'economy', ['#caasi-adaptive-card', '#save-advanced-assets-btn']), await has('tasks', 'farm', ['#keeper-card', '#sky-card']),
      await has('approvals', 'log', ['[data-parent-history-filter]']),
      await has('adhoc', 'weekly', []), await has('settings', 'cloud', ['#cloud-family-code', '#cloud-db-url']), await has('settings', 'backup', ['[data-tool-backup]', '[data-tool-restore]'])
    ].flat(), []);
    eq('the editor sets how often and what is important', await dad.evaluate(() => {
      openTaskEditor('E4');
      const was = document.getElementById('edit-task-cap').value;
      document.getElementById('edit-task-cap').value = 'days:1:3'; document.getElementById('edit-task-critical').checked = true;
      document.getElementById('task-editor-form').requestSubmit();
      const q = state.tasks.find((t) => t.id === 'E4');
      return [was, q.cap, q.critical];
    }), ['day:1', { period: 'days', intervalDays: 3, max: 1 }, true]);

    // Hold a task to delete it; a built-in one must not come back
    await dad.evaluate(() => { state.tasks.push({ ...state.tasks[0], id: 'HLT-MILK', title: 'milk', titleEn: 'milk' }); return saveState(true, false, 'config'); });
    await dad.evaluate(() => openParentSub('tasks', 'list'));
    const row = dad.locator('[data-task-row="HLT-MILK"] [data-edit-task]');
    const asked = () => dad.evaluate(() => [Boolean(document.getElementById('delete-task-dialog')?.open), document.getElementById('task-editor-dialog').open]);
    await row.hover(); await dad.mouse.down(); await dad.waitForTimeout(750); await dad.mouse.up(); await dad.waitForTimeout(100);
    eq('holding a task asks first and does not open the editor', await asked(), [true, false]);
    await dad.locator('#delete-task-confirm').click();
    await settle(dad);
    await open(dad, 'parent.html');
    await kid.evaluate(() => pullFromCloud(true, true));
    await open(kid, '');
    const gone = (p) => p.evaluate(() => state.tasks.some((t) => t.id === 'HLT-MILK'));
    eq('a deleted task stays gone everywhere, also after a restart', [await gone(dad), await gone(kid), dbGet(['starquest_families', 'NIGHT']).tasks.some((t) => t.id === 'HLT-MILK')], [false, false, false]);
    await dad.evaluate(() => { openParentSub('tasks', 'list'); });
    await dad.locator('[data-task-row="E3"] [data-edit-task]').click();
    eq('a tap still opens the editor', await asked(), [false, true]);
    await dad.evaluate(() => document.getElementById('task-editor-dialog').close());

    // Hold a reward that was not opened yet to correct it or take it back
    const give = (id, points) => dad.evaluate(([i, p2]) => { const now = new Date().toISOString(); state.submissions.unshift({ id: i, taskId: 'ADHOC', taskTitle: 'Race Dad', initiatedBy: 'parent', status: 'approved_unclaimed', basePoints: p2, parentAdjustment: 0, finalPoints: p2, parentNote: 'x', createdAt: now, approvedAt: now }); return saveState(true); }, [id, points]);
    const holdAward = async (id) => { await dad.evaluate(() => openParentSub('approvals', 'log')); await dad.locator(`[data-edit-award="${id}"]`).hover(); await dad.mouse.down(); await dad.waitForTimeout(750); await dad.mouse.up(); await dad.locator('#edit-award-title').waitFor(); };
    const kidSees = (id) => kid.evaluate(async (i) => { await pullFromCloud(true, true); const s = state.submissions.find((x) => x.id === i); return [s.status, s.taskTitle, s.finalPoints]; }, id);
    await kid.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });
    await give('AW-1', 200); await kidSees('AW-1');
    await holdAward('AW-1');
    await dad.locator('#edit-award-title').fill('Race Mum'); await dad.locator('#edit-award-points').fill('50');
    await dad.locator('#edit-award-save').click(); await settle(dad);
    eq('a corrected reward reaches the kid, who had the old one', await kidSees('AW-1'), ['approved_unclaimed', 'Race Mum', 50]);
    await kid.evaluate(() => saveState(true)); await settle(kid);
    eq('and stays corrected in the cloud', dbGet(['starquest_families', 'NIGHT_kids', 'kid_1']).submissions.find((s) => s.id === 'AW-1').finalPoints, 50);
    await give('AW-2', 900); await kidSees('AW-2');
    await holdAward('AW-2');
    await dad.locator('#edit-award-undo').click(); await dad.locator('#edit-award-undo').click(); await settle(dad);
    eq('a reward taken back is gone for the kid', (await kidSees('AW-2'))[0], 'rejected');
    await give('AW-3', 100); await kidSees('AW-3');
    await holdAward('AW-3');
    await kid.evaluate(() => { const s = state.submissions.find((x) => x.id === 'AW-3'); s.status = 'claimed'; return saveState(true); });
    await dad.locator('#edit-award-points').fill('999'); await dad.locator('#edit-award-save').click(); await settle(dad);
    eq('a reward the kid opened meanwhile keeps its coins', await kidSees('AW-3'), ['claimed', 'Race Dad', 100]);
  }

  const suites = { talk: talkTests, jump: jumpTests, evening: eveningTests, sync: syncTests, clock: () => clockTests(), plain: () => clockTests('PLAIN'), blip: blipTests, chaos: () => chaosTests(), chaosplain: () => chaosTests('PLAINCHAOS'), hold: holdTests, egg: eggTests, taken: takenTests, week: weekTests, deadline: deadlineTests, zone: zoneTests, list: listTests, tool: toolTests, adaptive: adaptiveTests, chad: chadTests, theme: themeTests, keeper: keeperTests, scene: sceneTests, weather: weatherTests, visit: visitTests, repeat: repeatTests };
  // These steer the mock database, so they take turns
  let turn = Promise.resolve();
  ['clock', 'plain', 'blip', 'chaos', 'chaosplain'].forEach((n) => { const run = suites[n]; suites[n] = () => (turn = turn.then(() => { return run(); })); });
  await Promise.all((process.env.SUITES || Object.keys(suites).join()).split(',').map((n) => suites[n]()));
  await browser.close();
  server.close();
  console.log(failed ? `\n${failed} failed` : '\nAll passed');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
