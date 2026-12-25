'use strict';
/* Parent Edition only: AI task import/export, and full backup/restore to a local file. */
(function initCaasiParentTools() {
  if (window.__caasiParentToolsLoaded) return;
  window.__caasiParentToolsLoaded = true;

  const UNDO_KEY = 'caasi_last_import';
  const BACKUP_KEY = 'caasi_last_backup';
  const en = () => activeLang() === 'en';
  const L = (zh, enText) => (en() ? enText : zh);
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // --- Task format shared with the AI ---
  const CATEGORIES = ['study', 'housekeeping', 'health', 'active'];
  const DEADLINE_IDS = DEADLINES.map((d) => d[0]);
  const PHOTOS = ['none', 'optional', 'required'];
  const FIELD_LABELS = {
    title: ['中文名称', 'Chinese name'], titleEn: ['英文名称', 'English name'], desc: ['中文说明', 'Chinese note'], descEn: ['英文说明', 'English note'],
    icon: ['图标', 'Icon'], points: ['分值', 'Points'], category: ['类别', 'Category'], zone: ['分区', 'Zone'],
    limit: ['次数上限', 'Limit'], deadline: ['截止', 'Deadline'], photo: ['拍照', 'Photo'], critical: ['重点', 'Important'], enabled: ['启用', 'Enabled']
  };

  function capToLimit(cap) {
    if (!cap || cap.period === 'none' || !(cap.max > 0)) return 'unlimited';
    return `${cap.max}/${cap.period === 'days' ? `${cap.intervalDays || 3}days` : cap.period}`;
  }
  function limitToCap(limit) {
    if (limit === 'unlimited') return { period: 'none', max: 0 };
    const m = /^([1-9]\d?)\/(?:(day|week)|([2-9]|[1-9]\d)days)$/.exec(String(limit).replace(/\s/g, ''));
    if (!m) return null;
    return m[2] ? { period: m[2], max: Number(m[1]) } : { period: 'days', max: Number(m[1]), intervalDays: Number(m[3]) };
  }
  function toSimple(q) {
    return {
      id: q.id, title: q.title || '', titleEn: q.titleEn || '', desc: q.desc || '', descEn: q.descEn || '', icon: q.icon || '⭐',
      points: q.isHomeworkLadder ? 'auto' : q.basePoints, category: q.domain, zone: q.zone,
      limit: capToLimit(getTaskCap(q)), deadline: q.deadlineType || 'none', photo: q.photoPolicy || 'none', critical: q.critical === true, enabled: q.enabled !== false
    };
  }

  function buildAiPrompt() {
    return `你是我们家「Caasi」家务积分 App 的任务助手。我会用口语告诉你想怎么改任务，请把它转换成下面的 JSON，我再贴回 App 导入。

规则：
1. 只输出一个 JSON 代码块，格式是 {"tasks":[ ... ]}，不要加注释或多余栏位。
2. 只写需要新增或修改的任务。没写到的任务会保持不变。
3. 修改：写上原来的 id，再写有变化的栏位即可。
4. 新增：不要写 id。title、titleEn、points、category、limit 必填。
5. 不能删除任务。我说「删除」时，用 "enabled": false 停用。
6. 任务要具体、孩子自己能判断有没有做到，例如「今天没有在电视厅留下我的杂物」，不要写「打扫一下」。
7. 我说得不清楚时，先问我，不要猜。

栏位：
- title / titleEn：中文 / 英文名称，简短
- desc / descEn：中文 / 英文说明，写清楚怎样才算完成
- icon：一个 emoji
- points：分值，25 的倍数，25 到 5000（"auto" 表示由 App 自动计算，不能改）
- category：study 学习（学校、悟空课、钢琴等）、housekeeping 家务收拾、health 吃饭喝奶、active 睡觉刷牙和运动（网球等）
- zone：在哪里做。跟地方无关的任务（例如看书）写空字串 ""；其他只能用这些 id：${getManagedZones().map((z) => `${z.id} ${z.labelZh}`).join('、')}
- limit：次数上限，写法 "unlimited"、"1/day"、"2/week"、"1/3days"（每 3 天 1 次）
- deadline：过了这个时间孩子就不能再申请（每天的隔天重新开放，其他的下周一重新开放）。只能用：${DEADLINES.map((d) => `${d[0]} ${d[1]}`).join('、')}
- photo：none 不用、optional 选填、required 必须
- critical：true 表示重点任务，一直没做的话 App 里的农场主会变成厨师追小鸡；一般是 false
- enabled：true 或 false

现有任务：
{"tasks":[
${state.tasks.map((q) => JSON.stringify(toSimple(q))).join(',\n')}
]}

我想这样改：
`;
  }

  function parseAiText(text) {
    const start = text.search(/[[{]/);
    const end = Math.max(text.lastIndexOf('}'), text.lastIndexOf(']'));
    if (start < 0 || end < start) return null;
    const raw = text.slice(start, end + 1);
    // Phones and chat apps like to add curly quotes, and AIs like trailing commas
    for (const s of [raw, raw.replace(/,(\s*[\]}])/g, '$1'), raw.replace(/[“”]/g, '"').replace(/,(\s*[\]}])/g, '$1')]) {
      try {
        const data = JSON.parse(s);
        const list = Array.isArray(data) ? data : data && data.tasks;
        if (Array.isArray(list)) return list;
      } catch (e) {}
    }
    return null;
  }

  // Returns { errors, items: [{ id, isNew, name, before, after }] }; before/after hold only changed fields
  function planImport(text) {
    const list = parseAiText(text);
    if (!list) return { errors: [L('找不到可导入的内容。请让 AI 只输出 {"tasks":[...]} 的 JSON，并完整复制。', 'No importable content found. Ask the AI for {"tasks":[...]} JSON only and copy all of it.')], items: [] };
    const errors = [];
    const items = [];
    const seen = new Set();
    const zones = getManagedZones();
    list.forEach((input, i) => {
      if (!input || typeof input !== 'object' || Array.isArray(input)) { errors.push(L(`第 ${i + 1} 项不是任务`, `Item ${i + 1} is not a task`)); return; }
      const label = `${i + 1}. ${input.title || input.titleEn || input.id || '?'}`;
      const fail = (zh, enText) => errors.push(`${label}：${L(zh, enText)}`);
      const norm = (s) => String(s || '').trim().toLowerCase();
      const existing = input.id
        ? state.tasks.find((q) => q.id === input.id)
        : state.tasks.find((q) => (input.title && norm(q.title) === norm(input.title)) || (input.titleEn && norm(q.titleEn) === norm(input.titleEn)));
      if (input.id && !existing) { fail(`找不到 id「${input.id}」。新任务请不要写 id`, `unknown id "${input.id}". Leave id out for new tasks`); return; }
      const key = existing ? existing.id : `new:${norm(input.titleEn || input.title)}`;
      if (seen.has(key)) { fail('重复出现', 'appears twice'); return; }
      seen.add(key);

      const next = {};
      Object.entries(input).forEach(([field, value]) => {
        if (field === 'id' || field === 'stars') return; // stars: from a text copied before v74
        if (!FIELD_LABELS[field]) { fail(`不认识的栏位「${field}」`, `unknown field "${field}"`); return; }
        if (['title', 'titleEn', 'desc', 'descEn', 'icon'].includes(field)) {
          const max = field === 'icon' ? 12 : field.startsWith('title') ? 120 : 500;
          // Task text is shown through innerHTML elsewhere in the app
          const v = typeof value === 'string' ? value.trim().replace(/</g, '＜').replace(/>/g, '＞') : null;
          if (v === null || v.length > max || (!v && !field.startsWith('desc'))) fail(`「${field}」是空的或太长`, `"${field}" is empty or too long`);
          else next[field] = v;
        } else if (field === 'points') {
          if (existing && existing.isHomeworkLadder) {
            if (value !== 'auto') fail('这个任务的分值由 App 自动计算，不能改', 'points for this task are calculated by the app');
          } else if (!Number.isInteger(value) || value < 25 || value > 5000 || value % 25) fail(`分值「${value}」要是 25 到 5000 之间、25 的倍数`, `points "${value}" must be a multiple of 25 from 25 to 5000`);
          else next.points = value;
        } else if (field === 'zone') {
          const z = ['', 'none'].includes(norm(value)) ? { id: '' } : zones.find((x) => [x.id, x.labelZh, x.labelEn].some((n) => norm(n) === norm(value)));
          if (z) next.zone = z.id;
          else fail(`没有分区「${value}」，请先在任务页的区域那一行点 ＋ 新增`, `no zone "${value}"; add it with ＋ in the row of zones`);
        } else if (field === 'limit') {
          const cap = limitToCap(value);
          if (cap) next.limit = capToLimit(cap);
          else fail(`看不懂次数上限「${value}」`, `cannot read limit "${value}"`);
        } else {
          const allowed = { category: CATEGORIES, deadline: DEADLINE_IDS, photo: PHOTOS, critical: [true, false], enabled: [true, false] }[field];
          // A task may already hold a value outside the list; sending it back unchanged is fine
          if (allowed.includes(value) || (existing && toSimple(existing)[field] === value)) next[field] = value;
          else fail(`「${field}」不能是「${value}」，可用：${allowed.join('、')}`, `"${field}" cannot be "${value}"; use ${allowed.join(', ')}`);
        }
      });

      if (existing) {
        const cur = toSimple(existing);
        const before = {};
        const after = {};
        Object.keys(next).forEach((f) => { if (next[f] !== cur[f]) { before[f] = cur[f]; after[f] = next[f]; } });
        items.push({ id: existing.id, isNew: false, name: taskTitle(existing), before, after });
      } else {
        const missing = ['title', 'titleEn', 'points', 'category', 'limit'].filter((f) => !(f in input));
        if (missing.length) fail(`新任务缺少：${missing.join('、')}`, `new task is missing: ${missing.join(', ')}`);
        items.push({ id: null, isNew: true, name: en() ? next.titleEn : next.title, before: null, after: Object.assign({ zone: '', desc: '', descEn: '', icon: '⭐', deadline: 'none', photo: 'optional', critical: false, enabled: true }, next) });
      }
    });
    if (!list.length) errors.push(L('里面没有任务', 'It contains no tasks'));
    return { errors, items };
  }

  function applyFields(q, f) {
    ['title', 'titleEn', 'desc', 'descEn', 'icon', 'critical', 'enabled'].forEach((k) => { if (k in f) q[k] = f[k]; });
    if ('points' in f && f.points !== 'auto') q.basePoints = f.points;
    if ('category' in f) q.domain = f.category;
    if ('zone' in f) { q.zone = f.zone; q.zones = [f.zone]; }
    if ('limit' in f) q.cap = limitToCap(f.limit);
    if ('deadline' in f) q.deadlineType = f.deadline;
    if ('photo' in f) q.photoPolicy = f.photo;
  }

  // Edit on top of the newest family config, never a stale copy
  async function pullLatest() {
    return !getCloudEndpoint() || pullFromCloud(true, false);
  }
  const offlineMsg = () => L('连不上云端，没有改动任何任务。请检查网络后再试。', 'Cannot reach the cloud. Nothing was changed. Check your network and try again.');
  async function saveConfig() {
    const ok = await saveState(true, false, 'config');
    return ok || !getCloudEndpoint();
  }
  const unsyncedMsg = () => L('已改好，但还没存到云端。联网后会自动存上去。', 'Changed here but not saved to the cloud yet. It is sent once you are online.');

  async function applyImport(text) {
    if (!await pullLatest()) return { errors: [offlineMsg()] };
    const plan = planImport(text);
    const items = plan.items.filter((x) => x.isNew || Object.keys(x.after).length);
    if (plan.errors.length || !items.length) return plan;
    const now = Date.now();
    items.forEach((x, i) => {
      if (x.isNew) {
        x.id = `CST-${now}-${i}`;
        const q = { id: x.id, addedAt: now };
        applyFields(q, x.after);
        state.tasks.unshift(q);
      } else applyFields(state.tasks.find((q) => q.id === x.id), x.after);
    });
    try { localStorage.setItem(UNDO_KEY, JSON.stringify({ at: now, items: items.map(({ id, before }) => ({ id, before })) })); } catch (e) {}
    window.__caasiImportedIds = items.map((x) => x.id);
    return { errors: [], count: items.length, synced: await saveConfig() };
  }

  function getUndo() {
    try { return JSON.parse(localStorage.getItem(UNDO_KEY)); } catch (e) { return null; }
  }
  async function undoImport() {
    const undo = getUndo();
    if (!undo) return;
    if (!await pullLatest()) { showToast(offlineMsg(), 'warn'); return; }
    const used = new Set(Object.values(state.kidData).flatMap((b) => (b.submissions || []).map((s) => s.taskId)));
    undo.items.forEach(({ id, before }) => {
      const q = state.tasks.find((x) => x.id === id);
      if (!q) return;
      if (before) applyFields(q, before);
      else if (used.has(id)) q.enabled = false; // the kid already claimed it, so keep the record
      else state.tasks = state.tasks.filter((x) => x.id !== id);
    });
    localStorage.removeItem(UNDO_KEY);
    window.__caasiImportedIds = null;
    const ok = await saveConfig();
    showToast(ok ? L('已撤销上次导入', 'Last import undone') : unsyncedMsg(), ok ? 'success' : 'warn');
    renderShell();
  }

  // --- Dialogs ---
  function openDialog(id, html) {
    let dlg = document.getElementById(id);
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = id;
      document.body.appendChild(dlg);
    }
    dlg.innerHTML = `<div class="pop-card p-5 space-y-3.5">${html}</div>`;
    dlg.querySelector('[data-tool-close]').onclick = () => dlg.close();
    if (!dlg.open) dlg.showModal();
    return dlg;
  }
  const header = (title) => `
    <div class="flex items-center justify-between gap-2">
      <h3 class="text-base font-semibold">${title}</h3>
      <button type="button" data-tool-close aria-label="${L('关闭', 'Close')}" class="btn-3d btn-white w-9 h-9 text-xs shrink-0">✕</button>
    </div>`;

  window.openParentDialog = (id, title, html) => openDialog(id, header(title) + html);

  async function copyText(text, fallbackEl) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    fallbackEl.value = text;
    fallbackEl.classList.remove('hidden');
    fallbackEl.select();
    try { return document.execCommand('copy'); } catch (e) { return false; }
  }

  function showValue(field, value) {
    if (field === 'enabled' || field === 'critical') return value ? L('开', 'on') : L('关', 'off');
    if (field === 'zone') return getZoneMeta(value).label;
    if (field === 'category') return (QUEST_DOMAINS.find((d) => d.id === value) || {})[en() ? 'labelEn' : 'labelZh'] || value;
    if (field === 'limit') return formatCapLabel(limitToCap(value), activeLang());
    if (field === 'deadline') return deadlineLabel(value);
    const words = {
      photo: { none: ['不用', 'none'], optional: ['选填', 'optional'], required: ['必须', 'required'] }
    }[field]?.[value];
    return words ? words[en() ? 1 : 0] : value === '' ? L('（空）', '(empty)') : value;
  }
  function renderPlan(plan) {
    if (plan.errors.length) {
      return `
        <div class="p-3 rounded-xl border space-y-1.5" style="border-color:var(--accent-red,#FF4B4B);">
          <div class="text-sm font-semibold">${L('还不能导入，没有改动任何任务', 'Cannot import yet. Nothing was changed')}</div>
          <ul id="ai-import-errors" class="text-xs space-y-1">${plan.errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
          <button type="button" id="ai-copy-errors" class="btn-3d btn-white px-3 py-2 text-xs">${L('复制问题，贴回给 AI', 'Copy for the AI')}</button>
        </div>`;
    }
    const changed = plan.items.filter((x) => x.isNew || Object.keys(x.after).length);
    const same = plan.items.length - changed.length;
    const note = same ? `<div class="text-xs text-muted">${L(`另有 ${same} 项和现在一样，不会改动。`, `${same} more already match and stay as they are.`)}</div>` : '';
    return changed.map((x) => {
      const off = !x.isNew && x.after.enabled === false;
      const tag = x.isNew ? L('🆕 新增', '🆕 New') : off ? L('⏸️ 停用', '⏸️ Turn off') : L('✏️ 修改', '✏️ Change');
      const rows = Object.keys(x.after).filter((f) => !(x.isNew && (x.after[f] === '' || f === 'title' || f === 'titleEn' || f === 'icon' || f === 'enabled')));
      return `
        <div class="p-3 rounded-xl surface-alt border space-y-1" data-plan-item>
          <div class="text-sm font-semibold">${tag}：${esc(x.isNew ? `${x.after.icon} ${x.after.title} / ${x.after.titleEn}` : x.name)}</div>
          ${rows.map((f) => `<div class="text-xs"><span class="text-muted">${FIELD_LABELS[f][en() ? 1 : 0]}：</span>${x.isNew ? '' : `<span class="text-muted">${esc(showValue(f, x.before[f]))}</span> → `}<b>${esc(showValue(f, x.after[f]))}</b></div>`).join('')}
        </div>`;
    }).join('') + note;
  }

  function openAiDialog() {
    const dlg = openDialog('ai-task-dialog', `
      ${header(L('用 AI 改任务', 'Edit tasks with AI'))}
      <div class="space-y-2">
        <p class="text-sm">${L('1. 复制说明和现有任务，贴给任何 AI，再说出你想怎么改。', '1. Copy the guide and current tasks into any AI, then say what to change.')}</p>
        <button type="button" id="ai-copy-btn" class="btn-3d btn-blue w-full py-2.5 text-sm">${L('复制给 AI', 'Copy for AI')}</button>
        <textarea id="ai-copy-fallback" readonly aria-label="${L('要复制的内容', 'Text to copy')}" class="hidden theme-input w-full px-3 py-2 text-xs" rows="4"></textarea>
      </div>
      <div class="space-y-2">
        <label for="ai-import-text" class="block text-sm">${L('2. 把 AI 的回复贴在这里。', "2. Paste the AI's reply here.")}</label>
        <textarea id="ai-import-text" rows="5" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder='{"tasks":[ ... ]}' class="theme-input w-full px-3 py-2 text-xs font-mono"></textarea>
        <button type="button" id="ai-preview-btn" class="btn-3d btn-white w-full py-2.5 text-sm">${L('查看改动', 'Preview changes')}</button>
      </div>
      <div id="ai-import-plan" class="space-y-2" aria-live="polite"></div>
      <button type="button" id="ai-apply-btn" class="btn-3d btn-green w-full py-2.5 text-sm hidden"></button>
      ${getUndo() ? `<button type="button" data-tool-undo class="btn-3d btn-white w-full py-2.5 text-sm">↩ ${L('撤销上次导入', 'Undo last import')}</button>` : ''}`);
    const $ = (id) => dlg.querySelector('#' + id);
    const input = $('ai-import-text');
    const applyBtn = $('ai-apply-btn');

    function show(plan) {
      $('ai-import-plan').innerHTML = renderPlan(plan);
      const count = plan.errors.length ? 0 : plan.items.filter((x) => x.isNew || Object.keys(x.after).length).length;
      applyBtn.classList.toggle('hidden', !count);
      applyBtn.textContent = L(`确认导入 ${count} 项`, `Import ${count}`);
      const copyErr = $('ai-copy-errors');
      if (copyErr) {
        copyErr.onclick = async () => {
          const ok = await copyText(`导入失败，请修正后重新输出完整的 JSON：\n${plan.errors.join('\n')}`, $('ai-copy-fallback'));
          showToast(ok ? L('已复制', 'Copied') : L('请长按文字手动复制', 'Select the text to copy it'), ok ? 'success' : 'warn');
        };
      }
      (count ? applyBtn : $('ai-import-plan')).scrollIntoView({ block: 'nearest' });
    }
    $('ai-copy-btn').onclick = async () => {
      AudioEngine.tap();
      const ok = await copyText(buildAiPrompt(), $('ai-copy-fallback'));
      showToast(ok ? L('已复制，去贴给 AI 吧', 'Copied. Paste it into your AI') : L('请长按文字手动复制', 'Select the text to copy it'), ok ? 'success' : 'warn');
    };
    $('ai-preview-btn').onclick = () => { AudioEngine.tap(); show(planImport(input.value)); };
    input.oninput = () => { $('ai-import-plan').innerHTML = ''; applyBtn.classList.add('hidden'); };
    applyBtn.onclick = async () => {
      applyBtn.disabled = true;
      const res = await applyImport(input.value);
      applyBtn.disabled = false;
      if (!res.count) { show(Object.assign({ items: [] }, res)); return; }
      dlg.close();
      AudioEngine.submit();
      showToast(res.synced ? L(`已导入 ${res.count} 项并同步`, `Imported and synced ${res.count}`) : unsyncedMsg(), res.synced ? 'success' : 'warn');
      openParentSub('tasks', 'list'); // new tasks are on top
    };
  }

  // --- Delete a task: hold its row, or the button in the editor ---
  async function deleteTask(id) {
    if (!await pullLatest()) { showToast(offlineMsg(), 'warn'); return false; }
    state.tasks = state.tasks.filter((q) => q.id !== id);
    state.deletedTaskIds = [...new Set([...(state.deletedTaskIds || []), id])];
    const ok = await saveConfig();
    showToast(ok ? L('已删除', 'Deleted') : unsyncedMsg(), ok ? 'success' : 'warn');
    renderShell();
    return true;
  }
  function askDelete(id) {
    const q = state.tasks.find((x) => x.id === id);
    if (!q) return;
    const dlg = openDialog('delete-task-dialog', `
      ${header(L('删除这个任务？', 'Delete this task?'))}
      <p class="text-base font-semibold">${esc(q.icon || '⭐')} ${esc(taskTitle(q))}</p>
      <p class="text-sm text-muted">${L('已经得到的金币和记录会保留。', 'Coins and records already earned stay.')}</p>
      <div class="flex gap-2">
        <button type="button" id="delete-task-cancel" class="btn-3d btn-white flex-1 py-3 text-sm">${L('取消', 'Cancel')}</button>
        <button type="button" id="delete-task-confirm" class="btn-3d btn-red flex-1 py-3 text-sm">${L('删除', 'Delete')}</button>
      </div>`);
    dlg.querySelector('#delete-task-cancel').onclick = () => dlg.close();
    dlg.querySelector('#delete-task-confirm').onclick = async (e) => {
      e.currentTarget.disabled = true;
      if (await deleteTask(id)) document.getElementById('task-editor-dialog').close();
      dlg.close();
    };
  }
  // --- A reward that was sent but not opened yet can still be changed or taken back ---
  const findAward = (id) => state.submissions.find((s) => s.id === id && s.status === 'approved_unclaimed');
  async function changeAward(id, kidId, change) {
    if (!await pullLatest()) { showToast(L('连不上云端，没有改动。请检查网络后再试。', 'Cannot reach the cloud. Nothing was changed. Check your network and try again.'), 'warn'); return false; }
    if (state.activeKidId !== kidId) switchActiveKid(kidId);
    const sub = findAward(id);
    if (!sub) { showToast(L('孩子已经领走了，不能再改', 'Already claimed, so it cannot be changed'), 'warn'); renderShell(); return true; }
    change(sub);
    sub.editedAt = stamp(sub.editedAt || sub.approvedAt || sub.createdAt);
    const ok = await saveState(true) || !getCloudEndpoint();
    showToast(ok ? L('已改好', 'Changed') : L('已改好，联网后会同步', 'Changed here. It syncs once online.'), ok ? 'success' : 'warn');
    renderShell();
    return true;
  }
  function editAward(id, kidId) {
    if (state.activeKidId !== kidId) switchActiveKid(kidId);
    const sub = findAward(id);
    if (!sub) return;
    const field = (label, html) => `<label class="block space-y-1"><span class="text-xs text-muted">${label}</span>${html}</label>`;
    const cls = 'class="w-full px-3.5 py-3 rounded-xl border surface-alt text-sm"';
    const dlg = openDialog('edit-award-dialog', `
      ${header(L('修改奖励', 'Change this reward'))}
      ${field(L('名称', 'Title'), `<input id="edit-award-title" ${cls} maxlength="80" value="${esc(sub.taskTitle)}">`)}
      ${field(L('分数', 'Coins'), `<input id="edit-award-points" ${cls} type="number" inputmode="numeric" min="1" max="100000" step="1" value="${Number(sub.finalPoints) || 0}">`)}
      ${field(L('留言', 'Note'), `<input id="edit-award-note" ${cls} maxlength="200" value="${esc(sub.parentNote)}">`)}
      <div class="flex gap-2">
        <button type="button" id="edit-award-undo" class="btn-3d btn-red flex-1 py-3 text-sm">${L('撤回', 'Take back')}</button>
        <button type="button" id="edit-award-save" class="btn-3d btn-green flex-1 py-3 text-sm">${L('保存', 'Save')}</button>
      </div>`);
    const buttons = [...dlg.querySelectorAll('#edit-award-undo, #edit-award-save')];
    const run = async (change) => {
      buttons.forEach((b) => { b.disabled = true; });
      if (await changeAward(id, kidId, change)) dlg.close(); else buttons.forEach((b) => { b.disabled = false; });
    };
    dlg.querySelector('#edit-award-save').onclick = () => {
      const title = dlg.querySelector('#edit-award-title').value.trim(), points = Math.round(Number(dlg.querySelector('#edit-award-points').value)), text = dlg.querySelector('#edit-award-note').value.trim();
      if (!title || !(points >= 1 && points <= 100000)) { showToast(L('请填好名称和分数', 'Fill in a title and the coins'), 'warn'); return; }
      run((s) => { s.taskTitle = title; s.finalPoints = points; s.parentAdjustment = points - (Number(s.basePoints) || 0); s.parentNote = text; });
    };
    let sure = false; // the second tap takes it back
    dlg.querySelector('#edit-award-undo').onclick = (e) => {
      if (!sure) { sure = true; e.currentTarget.textContent = L('再点一次撤回', 'Tap again'); return; }
      run((s) => { s.status = 'rejected'; s.rejectedAt = stamp(); });
    };
  }
  // --- Zones: hold one in the row above the task list, or add one with ＋ ---
  const ZONE_ICONS = '🛏️ 🛋️ 📺 🍽️ 🍳 🛁 🚽 🚿 🧺 🧸 📚 💻 ✏️ 🎹 🎨 🚪 🪜 🌿 🌳 🪴 ☀️ 🚗 🚲 🐶 🐱 🧹 🗑️ 👕 👟 🎒 🏫 ⚽ 🏊 🛒 👨 👩 👵 👶 🌙 ⭐ ❤️ 📍 🏠 🏡'.split(' ');
  const ZONE_IDEAS = [['🛏️', '自己房间', 'My Room'], ['🛁', '浴室', 'Bathroom'], ['🛋️', '客厅', 'Living Room'], ['🍽️', '餐厅厨房', 'Kitchen'], ['🧸', '玩具区', 'Playroom'], ['📚', '书房', 'Study'], ['🧺', '洗衣房', 'Laundry'], ['🚪', '玄关', 'Entryway'], ['🚗', '车库', 'Garage'], ['🌿', '花园', 'Garden'], ['☀️', '阳台', 'Balcony'], ['🏫', '学校', 'School'], ['🐶', '宠物角', 'Pet Corner'], ['🏊', '游泳馆', 'Pool'], ['🛒', '外出', 'Outings']];
  async function saveZones(change) {
    if (!await pullLatest()) { showToast(offlineMsg(), 'warn'); return false; }
    const zones = change(getManagedZones());
    state.zones = zones; state.profile.zones = zones;
    syncManagedZonesToGlobal();
    const ok = await saveConfig();
    AudioEngine.submit();
    showToast(ok ? L('已保存', 'Saved') : unsyncedMsg(), ok ? 'success' : 'warn');
    renderShell();
    return true;
  }
  function editZone(id) {
    const all = getManagedZones(), z = id ? all.find((x) => x.id === id) : { icon: '📍', labelZh: '', labelEn: '' };
    if (!z) return;
    const ideas = id ? [] : ZONE_IDEAS.filter(([, zh, eng]) => !all.some((x) => x.labelZh === zh || x.labelEn === eng));
    const input = 'class="theme-input w-full px-3.5 py-3 text-base" maxlength="40"';
    const dlg = openDialog('zone-dialog', `
      ${header(id ? L('修改区域', 'Edit zone') : L('加区域', 'Add a zone'))}
      ${ideas.length ? `<div class="flex flex-wrap gap-1.5">${ideas.map(([icon, zh, eng], i) => `<button type="button" data-zone-idea="${i}" class="caasi-cap-btn" style="padding:7px 10px;font-size:13px;">${icon} ${L(zh, eng)}</button>`).join('')}</div>` : ''}
      <div class="flex gap-2.5">
        <button type="button" id="zone-icon" aria-label="${L('换图标', 'Change the icon')}" class="theme-input text-3xl shrink-0 flex items-center justify-center" style="width:64px;"></button>
        <div class="flex-1 min-w-0 space-y-2"><input id="zone-zh" ${input} aria-label="中文" placeholder="中文名称"><input id="zone-en" ${input} aria-label="English" placeholder="English"></div>
      </div>
      <div id="zone-icons" class="hidden grid grid-cols-8 gap-1">${ZONE_ICONS.map((x) => `<button type="button" data-zone-icon="${x}" class="h-10 rounded-lg text-xl flex items-center justify-center">${x}</button>`).join('')}</div>
      <div class="flex gap-2">
        ${id ? `<button type="button" id="zone-delete" class="btn-3d btn-red flex-1 py-3 text-sm">${L('删除', 'Delete')}</button>` : ''}
        <button type="button" id="zone-save" class="btn-3d btn-blue flex-1 py-3 text-sm">${L('保存', 'Save')}</button>
      </div>`);
    const $ = (x) => dlg.querySelector(x);
    const fill = (icon, zh, eng) => { $('#zone-icon').textContent = icon; $('#zone-zh').value = zh; $('#zone-en').value = eng; };
    const run = async (b, change) => { b.disabled = true; if (await saveZones(change)) dlg.close(); else b.disabled = false; };
    fill(z.icon, z.labelZh, z.labelEn);
    dlg.querySelectorAll('[data-zone-idea]').forEach((b) => { b.onclick = () => { AudioEngine.tap(); fill(...ideas[b.dataset.zoneIdea]); }; });
    $('#zone-icon').onclick = () => { AudioEngine.tap(); $('#zone-icons').classList.toggle('hidden'); };
    dlg.querySelectorAll('[data-zone-icon]').forEach((b) => { b.onclick = () => { AudioEngine.tap(); $('#zone-icon').textContent = b.dataset.zoneIcon; $('#zone-icons').classList.add('hidden'); }; });
    $('#zone-save').onclick = (e) => {
      // Zone names are shown through innerHTML elsewhere in the app
      const clean = (x) => $(x).value.trim().replace(/</g, '＜').replace(/>/g, '＞'), zh = clean('#zone-zh') || clean('#zone-en');
      if (!zh) { showToast(L('请写上名称', 'Please enter a name'), 'warn'); return; }
      const next = { id: id || `zone_${familyNow()}`, icon: $('#zone-icon').textContent, labelZh: zh, labelEn: clean('#zone-en') || zh };
      run(e.currentTarget, (zones) => { if (!id) showListedZone(next.id); return zones.some((x) => x.id === id) ? zones.map((x) => (x.id === id ? next : x)) : [...zones, next]; });
    };
    if (id) $('#zone-delete').onclick = () => { AudioEngine.tap(); askDeleteZone(z); };
  }
  function askDeleteZone(z) {
    const inside = state.tasks.filter((q) => q.zone === z.id), daily = inside.some((q) => q.id.startsWith('ZONE-') && q.enabled);
    if (getManagedZones().length < 2) { showToast(L('至少保留 1 个区域', 'Keep at least 1 zone'), 'warn'); return; }
    const dlg = openDialog('zone-dialog', `
      ${header(L('删除这个区域？', 'Delete this zone?'))}
      <p class="text-base font-semibold">${esc(z.icon)} ${esc(L(z.labelZh, z.labelEn))}</p>
      ${inside.length ? `<p class="text-sm text-muted">${L(`这里的 ${inside.length} 个任务会留下，改成「不限区域」。`, `Its ${inside.length} tasks stay, without a zone.`)}${daily ? L('「今天没有在这里留下杂物」那个任务会关掉。', ' The daily "free from my mess" task of this zone is switched off.') : ''}</p>` : ''}
      <div class="flex gap-2">
        <button type="button" id="zone-keep" class="btn-3d btn-white flex-1 py-3 text-sm">${L('取消', 'Cancel')}</button>
        <button type="button" id="zone-delete-confirm" class="btn-3d btn-red flex-1 py-3 text-sm">${L('删除', 'Delete')}</button>
      </div>`);
    dlg.querySelector('#zone-keep').onclick = () => dlg.close();
    dlg.querySelector('#zone-delete-confirm').onclick = async (e) => {
      const b = e.currentTarget;
      b.disabled = true;
      const ok = await saveZones((zones) => {
        const left = zones.filter((x) => x.id !== z.id);
        state.tasks.forEach((q) => {
          if (Array.isArray(q.zones)) q.zones = q.zones.filter((x) => x !== z.id);
          if (q.zone !== z.id) return;
          q.zone = '';
          if (q.id.startsWith('ZONE-')) q.enabled = false; // its room is gone
        });
        return left.length ? left : zones;
      });
      if (ok) dlg.close(); else b.disabled = false;
    };
  }

  let hold = null, swallowClick = false;
  const endHold = () => { if (!hold) return; clearTimeout(hold.timer); hold.row.classList.remove('is-held'); hold = null; };
  document.addEventListener('pointerdown', (e) => {
    swallowClick = false;
    endHold();
    const row = state.mode === 'parent' && e.target.closest('[data-task-row], [data-edit-award], [data-hold-zone]');
    if (!row) return;
    row.classList.add('is-held');
    hold = { row, x: e.clientX, y: e.clientY, timer: setTimeout(() => { endHold(); swallowClick = true; Juice.vibrate(30); if (row.dataset.editAward) editAward(row.dataset.editAward, row.dataset.subKid); else if (row.dataset.holdZone) editZone(row.dataset.holdZone); else askDelete(row.dataset.taskRow); }, 600) };
  });
  document.addEventListener('pointermove', (e) => { if (hold && Math.hypot(e.clientX - hold.x, e.clientY - hold.y) > 10) endHold(); });
  ['pointerup', 'pointercancel'].forEach((n) => document.addEventListener(n, endHold));
  // Lifting the finger after a hold is not a tap on whatever is under it
  window.addEventListener('click', (e) => { if (swallowClick) { swallowClick = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  document.getElementById('edit-task-delete').addEventListener('click', () => { AudioEngine.tap(); askDelete(document.getElementById('edit-task-id').value); });

  // --- Backup & restore ---
  const BACKUP_FIELDS = ['kids', 'deviceBindings', 'tasks', 'zoneTasksVersion', 'categoriesVersion', 'deletedTaskIds', 'releasedThemes', 'ufoChanges', 'ufoRuns', 'pixelLock', 'keeper', 'zones', 'redeemAssets', 'adaptiveEngine', 'kidData'];

  async function exportBackup() {
    commitActiveKidState(false);
    const fresh = await pullLatest();
    commitActiveKidState(false);
    // The family code and ntfy topic stay out: whoever has them can change the live data
    const data = {};
    BACKUP_FIELDS.forEach((k) => { data[k] = state[k] ?? null; });
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const name = `caasi-backup-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}.json`;
    const file = new File([JSON.stringify({ caasiBackup: 1, createdAt: now.toISOString(), data })], name, { type: 'application/json' });

    // Home-screen apps on iPhone and iPad cannot download, but can save through the share sheet
    const isIOS = /iPad|iPhone/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    let shared = false;
    if (isIOS && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); shared = true; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    if (!shared) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    }
    localStorage.setItem(BACKUP_KEY, String(now.getTime()));
    showToast(fresh ? L('备份文件已生成', 'Backup file created') : L('云端连不上，备份的是这台设备上的资料', 'Cloud unreachable. Backed up the data on this device'), fresh ? 'success' : 'warn');
    renderShell();
  }

  function readBackup(text) {
    try {
      const { caasiBackup, createdAt, data } = JSON.parse(text);
      const ok = caasiBackup === 1 && Array.isArray(data.tasks) && data.tasks.length && Array.isArray(data.kids) && data.kids.length
        && data.kids.every((k) => k && k.id && data.kidData[k.id] && data.kidData[k.id].profile);
      return ok ? { createdAt, data } : null;
    } catch (e) { return null; }
  }

  async function restoreBackup(data) {
    const newest = Math.max(0, ...Object.values(state.kidData || {}).map((b) => Number(b.updatedAt) || 0), Number(state.adaptiveEngine?.updatedAt) || 0);
    BACKUP_FIELDS.forEach((k) => { state[k] = data[k] ?? getDefaultState()[k]; });
    // forceResetAt makes other devices take this copy instead of merging their newer records back in
    Object.values(state.kidData).forEach((b) => { b.forceResetAt = nextTime(Math.max(Number(b.forceResetAt) || 0, newest)); b.updatedAt = nextVersion(b.forceResetAt); b.dirty = true; });
    state.configBase = state.configPrev = null; // the whole config of the backup counts
    if (state.adaptiveEngine) state.adaptiveEngine.updatedAt = nextVersion(newest);
    if (!state.kids.some((k) => k.id === state.activeKidId)) state.activeKidId = state.kids[0].id;
    loadActiveKidIntoState();
    window.syncManagedZonesToGlobal();
    let ok = await saveConfig();
    if (getCloudEndpoint()) {
      const kids = await Promise.all(state.kids.map((k) => pushKidBucketToCloud(k.id, true).catch(() => false)));
      ok = ok && kids.every(Boolean);
    }
    localStorage.removeItem(UNDO_KEY);
    window.__caasiImportedIds = null;
    renderShell();
    return ok;
  }

  function openRestoreDialog(backup) {
    const rows = backup.data.kids.map((k) => {
      const now = state.kidData[k.id];
      const pts = (b) => (b ? Number(b.profile.currentPoints) || 0 : 0).toLocaleString();
      return `<div class="flex justify-between gap-3 text-sm"><span>${esc(k.avatar || '')} ${esc(k.name)}</span><span class="tabular-nums">${now ? pts(now) : '—'} → <b>${pts(backup.data.kidData[k.id])}</b> C</span></div>`;
    }).join('');
    const dlg = openDialog('restore-dialog', `
      ${header(L('从备份恢复', 'Restore a backup'))}
      <p class="text-sm">${L('备份时间', 'Backed up')}：<b>${esc(new Date(backup.createdAt).toLocaleString(en() ? 'en-AU' : 'zh-CN'))}</b></p>
      <div class="p-3 rounded-xl surface-alt border space-y-1.5">
        ${rows}
        <div class="flex justify-between gap-3 text-sm"><span>${L('任务', 'Tasks')}</span><span class="tabular-nums">${state.tasks.length} → <b>${backup.data.tasks.length}</b></span></div>
      </div>
      <p class="text-sm">${L('备份之后的积分、任务和记录都会丢失，所有设备都会换成这份资料。', 'Points, tasks and records from after the backup will be lost. Every device switches to this copy.')}</p>
      <button type="button" id="restore-backup-first" class="btn-3d btn-white w-full py-2.5 text-sm">${L('先备份现在的资料', 'Back up current data first')}</button>
      <button type="button" id="restore-confirm" class="btn-3d btn-red w-full py-2.5 text-sm">${L('确认恢复', 'Restore')}</button>`);
    dlg.querySelector('#restore-backup-first').onclick = exportBackup;
    dlg.querySelector('#restore-confirm').onclick = async (e) => {
      e.target.disabled = true;
      const ok = await restoreBackup(backup.data);
      dlg.close();
      showToast(ok ? L('已恢复备份', 'Backup restored') : L('已恢复到这台设备，但还没完全存到云端。联网后请再恢复一次。', 'Restored on this device, but not fully saved to the cloud. Restore again once online.'), ok ? 'success' : 'warn');
    };
  }

  function pickBackupFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.id = 'restore-file-input';
    input.accept = '.json,application/json';
    input.onchange = async () => {
      const file = input.files[0];
      const backup = file && readBackup(await file.text());
      input.remove();
      if (backup) openRestoreDialog(backup);
      else if (file) showToast(L('这不是 Caasi 的备份文件，或文件已损坏', 'Not a Caasi backup, or the file is damaged'), 'warn');
    };
    document.getElementById('restore-file-input')?.remove();
    input.className = 'hidden';
    document.body.appendChild(input);
    input.click();
  }

  // --- Settings ---
  // Themes that were taken out of the app: parents can look at them and put them into the kid's shop
  function themeArchive() {
    const open = state.releasedThemes || [], list = archivedThemes();
    return `<div id="theme-archive" class="pop-card p-4 sm:p-5 space-y-3">
      <h3 class="text-base font-semibold">${L('收起来的主题', 'Archived themes')}</h3>
      <p class="text-xs text-muted">${L('孩子看不到这些主题。点「放出来」，它就会出现在孩子的「装扮」页，用金币买。随时可以收回，买过的记录会保留。', 'The kid cannot see these. Release one and it appears under Looks, to be bought with coins. You can take it back any time; what was bought stays recorded.')}</p>
      ${list.length ? `<div class="grid grid-cols-2 gap-3">${list.map((th) => {
        const on = open.includes(th.id);
        return `<div class="rounded-2xl surface-alt border overflow-hidden" data-archived="${esc(th.id)}">
          <div class="theme-shelf" style="background-image:url('${th.stageImg}')"><img src="${th.heroImg}" alt="" class="${on ? '' : 'is-locked'}">${on ? '' : '<span class="theme-lock" aria-hidden="true">🔒</span>'}</div>
          <div class="p-2.5 space-y-2"><p class="text-sm font-semibold truncate">${esc(L(th.shortZh, th.shortEn))}</p>
            <button type="button" data-release-theme="${esc(th.id)}" class="btn-3d ${on ? 'btn-white' : 'btn-blue'} w-full py-2 text-xs">${on ? L('收回', 'Take back') : L(`放出来 · ${th.cost} C`, `Release · ${th.cost} C`)}</button></div>
        </div>`;
      }).join('')}</div>` : `<p class="text-sm text-muted">${L('连上网后会显示', 'Shown once you are online')}</p>`}
    </div>`;
  }
  document.addEventListener('click', (e) => {
    const id = e.target.closest('[data-release-theme]')?.dataset.releaseTheme;
    if (!id) return;
    const open = state.releasedThemes || [], on = !open.includes(id), th = THEMES[id];
    state.releasedThemes = on ? [...open, id] : open.filter((x) => x !== id);
    AudioEngine.tap();
    refreshThemes(); saveState(true, false, 'config'); renderShell();
    showToast(on ? L(`「${th.shortZh}」已放进孩子的装扮页`, `${th.shortEn} is in the kid's Looks page now`) : L(`「${th.shortZh}」已收回`, `${th.shortEn} was taken back`), 'success');
  });

  const prevSettings = window.renderParentSettings;
  window.renderParentSettings = function (container) {
    const r = prevSettings.apply(this, arguments);
    if (parentSub('settings') === 'cloud' && getCloudEndpoint()) container.firstElementChild.insertAdjacentHTML('beforeend', `<p id="sync-mode" class="text-xs text-muted px-1">${tags.write ? L('🛡️ 防撞车保存：已启用', '🛡️ Protected saving: on') : tags.write === null && tags.read ? L('🛡️ 防撞车保存：下次保存任务或设置时检测', '🛡️ Protected saving: checked at the next save of tasks or settings') : L('⚠️ 防撞车保存：备用方式。请避免两位家长同时改任务', '⚠️ Protected saving: fallback. Two parents should not edit tasks at the same time')}</p>`);
    if (parentSub('settings') === 'themes') container.firstElementChild.insertAdjacentHTML('beforeend', pixelCard() + themeArchive());
    if (parentSub('settings') !== 'backup') return r;
    const last = Number(localStorage.getItem(BACKUP_KEY));
    const days = Math.floor((Date.now() - last) / 86400000);
    const when = !last ? L('这台设备还没备份过', 'Never backed up on this device') : days < 1 ? L('今天备份过', 'Backed up today') : L(`上次备份：${days} 天前`, `Last backup: ${days}d ago`);
    container.firstElementChild.insertAdjacentHTML('beforeend', `
      <div id="caasi-backup-card" class="pop-card p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <h3 class="text-base font-semibold">${L('备份与恢复', 'Backup & restore')}</h3>
          <span class="text-xs text-muted">${when}</span>
        </div>
        <p class="text-xs text-muted">${L('任务、金币、记录和照片都在里面，不含家庭代码。请自己收好文件。', 'Holds tasks, coins, records and photos, but not the family code. Keep the file private.')}</p>
        <div class="flex flex-wrap gap-2">
          <button type="button" data-tool-backup class="btn-3d btn-blue px-3.5 py-2 text-xs">${L('备份到本地', 'Back up to file')}</button>
          <button type="button" data-tool-restore class="btn-3d btn-white px-3.5 py-2 text-xs">${L('从文件恢复', 'Restore from file')}</button>
        </div>
      </div>`);
    return r;
  };

  document.addEventListener('click', (e) => {
    const hit = (name) => e.target.closest(`[data-tool-${name}]`);
    if (hit('ai')) { AudioEngine.tap(); openAiDialog(); }
    else if (e.target.closest('[data-add-zone]')) { AudioEngine.tap(); editZone(null); }
    else if (hit('undo')) { hit('undo').disabled = true; undoImport().finally(() => document.getElementById('ai-task-dialog').close()); }
    else if (hit('backup')) { AudioEngine.tap(); exportBackup(); }
    else if (hit('restore')) { AudioEngine.tap(); pickBackupFile(); }
  });

  renderShell();
})();
