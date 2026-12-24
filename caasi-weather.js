'use strict';
/* Real sky for the stage: sun, moon and stars follow the family's place, the weather is the current one there.
   Any parent device finds the place (rounded to about 10 km) and the weather and shares both under
   starquest_families/<code>_sky, apart from the family config. Kid devices only read it and never ask for a permission.
   If no parent app was open for a while, a kid device looks the weather up itself, for the shared place. */
(function initCaasiWeather() {
  if (window.caasiSky) return;
  const MELBOURNE = { lat: -37.8, lon: 145 };
  const KEY = 'caasi_sky_v1', ASKED = 'caasi_sky_asked';
  const FRESH = 40 * 60000, CHECK = 10 * 60000, STALE = 3 * 3600000, DAY = 86400000;
  const isParent = window.CAASI_APP_EDITION === 'parent';
  const L = (zh, enText) => (activeLang() === 'en' ? enText : zh);
  const num = (v) => typeof v === 'number' && Number.isFinite(v);
  const okPlace = (p) => Boolean(p) && num(p.lat) && num(p.lon) && Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180;
  const okWeather = (w) => Boolean(w) && num(w.at) && num(w.code) && num(w.cloud) && num(w.rain) && num(w.wind) && num(w.temp);
  const clean = (d) => ({ place: okPlace(d && d.place) ? { lat: d.place.lat, lon: d.place.lon, at: Number(d.place.at) || 0 } : null, weather: okWeather(d && d.weather) ? d.weather : null });
  let data = { place: null, weather: null };
  try { data = clean(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const place = () => data.place || MELBOURNE;

  // ----- Sun and moon, worked out on the device (about one minute accurate) -----
  const rad = Math.PI / 180;
  function sunPosition(ms, p) {
    const d = ms / DAY - 10957.5; // days since 1 Jan 2000, noon UTC
    const g = (357.529 + 0.98560028 * d) * rad, q = 280.459 + 0.98564736 * d;
    const l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad, e = (23.439 - 0.00000036 * d) * rad;
    const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l));
    const h = (280.46062 + 360.98564737 * d + p.lon) * rad - ra; // hour angle
    const az = Math.atan2(-Math.cos(dec) * Math.sin(h), Math.sin(dec) * Math.cos(p.lat * rad) - Math.cos(dec) * Math.cos(h) * Math.sin(p.lat * rad)) / rad; // from north over east, afternoons are negative
    return { az, alt: Math.asin(Math.sin(p.lat * rad) * Math.sin(dec) + Math.cos(p.lat * rad) * Math.cos(dec) * Math.cos(h)) / rad, hour: Math.atan2(Math.sin(h), Math.cos(h)) / rad, dec };
  }
  /** Sunrise and sunset of the solar day around ms. null where the sun does not rise or set that day. */
  function sunTimes(ms, p = place()) {
    const noon = ms - (sunPosition(ms, p).hour / 360) * DAY;
    const edge = (sign) => {
      let t = noon + sign * DAY / 4;
      for (let i = 0; i < 4; i++) {
        const c = (Math.sin(-0.833 * rad) - Math.sin(p.lat * rad) * Math.sin(sunPosition(t, p).dec)) / (Math.cos(p.lat * rad) * Math.cos(sunPosition(t, p).dec));
        if (Math.abs(c) > 1) return null;
        t += ((sign * Math.acos(c) / rad - sunPosition(t, p).hour) / 360) * DAY;
      }
      return t;
    };
    return { rise: edge(-1), noon, set: edge(1) };
  }
  // 0 new, 0.5 full
  const moonPhase = (ms) => { const x = ((ms - 947182440000) / DAY / 29.530588853) % 1; return x < 0 ? x + 1 : x; };

  // WMO weather codes
  const inList = (c, ...l) => l.some(([a, b]) => c >= a && c <= b);
  function describe(w) {
    const c = w.code;
    if (c >= 95) return ['⛈', '雷雨', 'Storm'];
    if (inList(c, [71, 77], [85, 86])) return ['🌨', '下雪', 'Snow'];
    if (inList(c, [51, 57])) return ['🌦', '毛毛雨', 'Drizzle'];
    if (inList(c, [61, 67], [80, 82])) return ['🌧', '下雨', 'Rain'];
    if (inList(c, [45, 48])) return ['🌫', '有雾', 'Fog'];
    if (w.cloud > 75) return ['☁️', '阴天', 'Cloudy'];
    if (w.cloud > 30) return ['⛅', '多云', 'Partly cloudy'];
    return ['☀️', '晴朗', 'Clear'];
  }
  // Evenings with fireworks: public holidays of Australia and China, by the calendar of this device. 2 = the big ones.
  // Anzac Day, Good Friday and Qingming are holidays too, but days of remembrance: no fireworks.
  const lunar = (d) => { // [month, day] of the Chinese calendar, or null on devices without it
    // Browsers start the year 2027 a day late (the new moon comes at 23:56 in Beijing): it begins on 6 February
    const n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12) - new Date(2027, 1, 6, 12)) / DAY);
    if (n >= 0 && n < 30) return [1, n + 1];
    try { const p = Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-chinese', { month: 'numeric', day: 'numeric' }).formatToParts(d).map((x) => [x.type, x.value])); return /^\d+$/.test(p.month) ? [Number(p.month), Number(p.day)] : null; } catch (e) { return null; }
  };
  function easter(y) { const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), h = (19 * a + b - d - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114; return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1); }
  function holiday(ms = Date.now()) {
    const d = new Date(ms), y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate(), key = `${m}-${day}`, p = place();
    const fixed = { '1-1': [2, '新年', 'New Year'], '1-26': [2, '澳大利亚国庆日', 'Australia Day'], '5-1': [1, '劳动节', 'Labour Day (China)'], '10-1': [2, '中国国庆节', 'National Day of China'], '10-2': [1, '国庆假期', 'National Day holiday'], '10-3': [1, '国庆假期', 'National Day holiday'], '12-25': [2, '圣诞节', 'Christmas'], '12-26': [1, '节礼日', 'Boxing Day'], '12-31': [2, '跨年夜', "New Year's Eve"] }[key];
    const l = lunar(d), next = lunar(new Date(y, m - 1, day + 1, 12));
    if (next && next[0] === 1 && next[1] === 1) return [2, '除夕', "Chinese New Year's Eve"];
    if (l && l[0] === 1 && l[1] <= 3) return [2, '春节', 'Chinese New Year'];
    if (fixed) return fixed;
    if (l && l[0] === 5 && l[1] === 5) return [1, '端午节', 'Dragon Boat Festival'];
    if (l && l[0] === 8 && l[1] === 15) return [1, '中秋节', 'Mid-Autumn Festival'];
    const e = Math.round((new Date(y, m - 1, day) - easter(y)) / DAY);
    if (e === 0 || e === 1) return [1, '复活节', 'Easter'];
    const nth = Math.ceil(day / 7), week = d.getDay(), victoria = p.lat < -34 && p.lat > -39.5 && p.lon > 141 && p.lon < 150;
    if (victoria && m === 3 && week === 1 && nth === 2) return [1, '劳动节', 'Labour Day'];
    if (victoria && m === 6 && week === 1 && nth === 2) return [1, '国王诞辰日', "King's Birthday"];
    if (victoria && m === 11 && week === 2 && nth === 1) return [1, '墨尔本杯赛马日', 'Melbourne Cup Day'];
    return null;
  }
  // Fireworks: on the evening of a public holiday, when the app is opened for the first time that evening
  // or again after more than two hours. One show each time. A night belongs to the day it started on.
  const FIRE = 'caasi_fireworks';
  const fire = (() => { try { return JSON.parse(localStorage.getItem(FIRE)) || {}; } catch (e) { return {}; } })();
  const keepFire = () => { try { localStorage.setItem(FIRE, JSON.stringify(fire)); } catch (e) {} };
  const evening = () => familyNow() - DAY / 2, nightKey = () => new Date(evening()).toDateString();
  let longAway = false;
  const opened = () => { longAway = familyNow() - (Number(fire.seen) || 0) > 2 * 3600000; };
  const left = () => { fire.seen = familyNow(); longAway = false; keepFire(); };
  opened();
  document.addEventListener('visibilitychange', () => (document.hidden ? left() : opened()));
  window.addEventListener('pagehide', left);
  /** 0 = no show due, 1 = small, 2 = big. The scene waits for darkness and dry weather. */
  function fireworks() { const h = holiday(evening()); return h && (fire.night !== nightKey() || longAway) ? h[0] : 0; }
  function fired() { fire.night = nightKey(); longAway = false; keepFire(); }

  /** Today's hat for Chad: Santa around Christmas, God of Wealth from New Year's Eve to the Lantern Festival, a party hat on other public holidays. */
  function hat(ms = Date.now()) {
    const d = new Date(ms), m = d.getMonth() + 1, day = d.getDate(), l = lunar(d), next = lunar(new Date(d.getFullYear(), m - 1, day + 1, 12));
    if (next && next[0] === 1 && next[1] === 1 || l && l[0] === 1 && l[1] <= 15) return 'wealth';
    if (m === 12 && day >= 12 && day <= 26) return 'santa';
    return holiday(ms) ? 'party' : '';
  }
  /** National day: whose flag goes up behind the farmhouse */
  const flagDay = (ms = Date.now()) => { const d = new Date(ms), k = (d.getMonth() + 1) * 100 + d.getDate(); return k === 1001 ? 'cn' : k === 126 ? 'au' : ''; };
  /** How much snow lies on the farm, 0 to 1: what is measured there, or a guess for a cold winter place. Never in a Melbourne December. */
  function snowCover(ms, p, w, falling) {
    const m = new Date(ms).getUTCMonth(), winter = p.lat > 0 ? m === 11 || m < 2 : m > 4 && m < 8;
    if (falling) return 1;
    if (w && w.snow >= 0.01) return Math.min(1, 0.55 + w.snow * 2);
    if (w) return winter && w.temp <= -3 ? 0.6 : 0;
    return winter && Math.abs(p.lat) >= 50 ? 0.7 : 0; // no weather known
  }
  /** What the scene needs to know right now. */
  function current(ms = Date.now()) {
    const p = place(), s = sunPosition(ms, p), w = data.weather && Math.abs(ms - data.weather.at) < STALE ? data.weather : null;
    const c = w ? w.code : 0, wet = w ? Math.min(1, Math.max(w.rain / 4, inList(c, [51, 57]) ? 0.25 : 0, inList(c, [61, 67], [80, 82]) ? 0.45 : 0, c >= 95 ? 0.8 : 0)) : 0;
    const snow = inList(c, [71, 77], [85, 86]);
    const day = s.alt > -0.833, t = sunTimes(ms, p);
    let track = 0.5; // how far the sun or the moon is on its way across the sky
    if (t.rise && t.set) track = day ? (ms - t.rise) / (t.set - t.rise) : ((ms - t.set + DAY) % DAY) / (DAY - (t.set - t.rise));
    return { alt: s.alt, az: s.az, flag: flagDay(ms), track: Math.max(0, Math.min(1, track)), south: p.lat < 0, moon: moonPhase(ms), cloud: w ? w.cloud / 100 : 0.2, rain: snow ? 0 : wet, snow: snow ? Math.max(0.4, wet) : 0, cover: snowCover(ms, p, w, snow), fog: inList(c, [45, 48]) ? 1 : 0, storm: c >= 95, wind: w ? Math.min(1, w.wind / 50) : 0.2, hat: hat(ms) };
  }

  // ----- Sharing -----
  function keep(next) {
    data = clean(next);
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
    if (typeof renderShell !== 'function') return;
    if (typeof isUserInteractingWithUI === 'function' && isUserInteractingWithUI()) window.__caasiPendingRender = true; else renderShell();
  }
  const cloudUrl = () => { const c = getCloudBaseParts(); return c ? `${c.base}/starquest_families/${c.code}_sky.json` : ''; };
  async function readCloud() {
    const url = cloudUrl();
    if (!url) return;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return;
    const far = clean(await res.json());
    const next = { place: (far.place?.at || 0) > (data.place?.at || 0) ? far.place : data.place, weather: (far.weather?.at || 0) > (data.weather?.at || 0) ? far.weather : data.weather };
    if (next.place !== data.place || next.weather !== data.weather) keep(next);
  }
  async function writeCloud() {
    const url = cloudUrl();
    if (isParent && url) await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  }
  async function askWeather() {
    const p = place();
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,precipitation,weather_code,cloud_cover,wind_speed_10m&hourly=snow_depth&forecast_hours=1`, { cache: 'no-store', referrerPolicy: 'no-referrer' });
    if (!res.ok) return false;
    const all = await res.json(), c = all.current || {}, depth = Number(all.hourly && all.hourly.snow_depth && all.hourly.snow_depth[0]) || 0;
    const w = { at: Date.now(), code: c.weather_code, cloud: c.cloud_cover, rain: c.precipitation, wind: c.wind_speed_10m, temp: c.temperature_2m, snow: depth };
    if (!okWeather(w)) return false;
    keep({ place: data.place, weather: w });
    return true;
  }
  let running = null;
  // The first parent device that is open does the work; the others see that the weather is fresh
  const refresh = (force) => running || (running = (async () => {
    try {
      await readCloud().catch(() => {});
      const age = Date.now() - (data.weather?.at || 0);
      if (force || age > (isParent ? FRESH : FRESH * 2) || age < -60000) { if (await askWeather()) await writeCloud(); }
    } catch (e) { /* offline: the sky still follows the clock */ }
  })().finally(() => { running = null; }));

  const position = () => new Promise((ok, no) => {
    if (!navigator.geolocation) { no(new Error('none')); return; }
    navigator.geolocation.getCurrentPosition(ok, no, { enableHighAccuracy: false, timeout: 20000, maximumAge: 3600000 });
  });
  async function locate(byHand) {
    try {
      const { coords } = await position(), round = (v) => Math.round(v * 10) / 10; // about 10 km, enough for weather and sunrise
      if (running) await running;
      const moved = !data.place || data.place.lat !== round(coords.latitude) || data.place.lon !== round(coords.longitude);
      keep({ place: { lat: round(coords.latitude), lon: round(coords.longitude), at: Date.now() }, weather: moved ? null : data.weather });
      await refresh(true);
      await writeCloud();
      if (byHand) showToast(L('已定位，孩子端会用这里的天色和天气', 'Located. Kid devices will show this sky and weather'), 'success');
    } catch (e) {
      if (byHand) showToast(e && e.code === 1 ? L('没有定位权限，先用墨尔本。可在浏览器设置里允许定位', 'Location is blocked, so Melbourne is used. You can allow it in the browser settings') : L('暂时定位不到，请再试一次', 'Could not find the location. Please try again'), 'warn');
    }
  }
  // A parent device asks once by itself. Later it only looks again where that needs no question.
  async function autoLocate() {
    if (!isParent || !getCloudBaseParts()) return;
    let allowed = '';
    try { allowed = (await navigator.permissions.query({ name: 'geolocation' })).state; } catch (e) {}
    if (allowed === 'denied') return;
    if (allowed === 'granted') { if (Date.now() - (data.place?.at || 0) > DAY) await locate(false); return; }
    if (data.place || localStorage.getItem(ASKED)) return;
    localStorage.setItem(ASKED, '1');
    await locate(false);
  }

  // ----- Parent card -----
  function card() {
    const t = sunTimes(Date.now()), w = data.weather, d = w && describe(w);
    let zone;
    const party = holiday();
    if (!data.place) zone = 'Australia/Melbourne';
    const clock = (ms) => (ms ? new Date(ms).toLocaleTimeString(L('zh-CN', 'en-AU'), { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: zone }) : '—');
    return `<div class="pop-card p-4 space-y-2" id="sky-card">
      <div class="flex items-center justify-between gap-2"><h3 class="text-sm sm:text-base font-semibold">${d ? d[0] : '🌤'} ${L('农场的天色和天气', 'Sky and weather on the farm')}</h3>
        <button type="button" data-sky-locate class="caasi-cap-btn">📍 ${data.place ? L('重新定位', 'Locate again') : L('定位', 'Locate')}</button></div>
      <p class="text-xs text-muted">${data.place ? L('已定位', 'Located') : L('默认墨尔本', 'Melbourne (default)')} · ${d ? `${L(d[1], d[2])} ${Math.round(w.temp)}°C · ` : ''}${L('日出', 'Sunrise')} ${clock(t.rise)} · ${L('日落', 'Sunset')} ${clock(t.set)}</p>
      ${party ? `<p class="text-xs font-semibold">🎆 ${L(`今天是${party[1]}，天黑后不下雨就会放烟花`, `Today is ${party[2]}: fireworks after dark if it stays dry`)}</p>` : ''}
      <p class="text-xs text-muted">${L('孩子的农场跟着这里的天气变。只存大概位置，天气来自 Open-Meteo.com。', 'The farm follows the weather here. Only a rough position is stored. Weather by Open-Meteo.com.')}</p>
    </div>`;
  }
  if (isParent) {
    const base = window.renderParentTasks;
    window.renderParentTasks = function (container) {
      base.apply(this, arguments);
      if (parentSub('tasks') === 'farm') container.firstElementChild.insertAdjacentHTML('beforeend', card());
    };
    document.addEventListener('click', (e) => { if (e.target.closest('[data-sky-locate]')) { AudioEngine.tap(); locate(true); } });
  }

  window.caasiSky = { current, flagDay, snowCover, sunTimes, moonPhase, holiday, fireworks, fired, hat, refresh, locate, get data() { return data; } };
  const start = () => { if (!document.hidden) refresh(); };
  setInterval(start, CHECK);
  document.addEventListener('visibilitychange', start);
  refresh().then(autoLocate);
  if (isParent && state.parentTab === 'tasks') renderShell();
})();
