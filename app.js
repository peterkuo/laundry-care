'use strict';

(() => {
  const { CATEGORIES, SYMBOLS, PRESETS, byId, renderSvg, categoryIcon } = globalThis.LAUNDRY_DATA;
  const el = id => document.getElementById(id);

  const APP_SLUG = 'laundry-care';
  const LANG_KEY = 'laundry-care.language';
  const STATE_KEY = 'laundry-care.state.v1';
  const SCHEMA_VERSION = 1;
  const CAT_IDS = CATEGORIES.map(c => c.id);

  const UI_COPY = {
    en: {
      appTitle: 'Laundry Symbols',
      langSwitch: '繁中',
      langSwitchAria: 'Switch to Traditional Chinese',
      yourTag: 'Your care label',
      emptySlot: 'Not set',
      groupTumble: 'Tumble dry (machine)',
      groupNatural: 'Natural dry (air)',
      presetsTitle: 'Examples',
      cycleLabel: 'Lines under tub',
      cycleNormal: 'Normal',
      cycleGentle: '1 bar',
      cycleDelicate: '2 bars',
      copyGuide: 'Copy care guide',
      share: 'Share',
      savedTitle: 'Saved tags',
      saveTag: 'Save tag',
      namePlaceholder: 'e.g. Navy wool coat',
      savedEmpty: 'Save a garment label here to check it again offline.',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      deleteAria: 'Delete',
      undo: 'Undo',
      otherApps: 'Explore more apps by TaiOne ↗',
      verdictSafe: 'Safe',
      verdictGentle: 'Gentle',
      verdictCaution: 'Caution',
      verdictAvoid: 'Avoid',
      bar1Note: '1 bar under tub: gentle / reduced spin.',
      bar2Note: '2 bars under tub: very gentle / wool cycle, use a mesh bag.',
      copied: 'Care guide copied.',
      sharedCopied: 'Share summary & link copied.',
      cleared: 'Care label cleared.',
      presetLoaded: 'Example loaded:',
      savedOk: 'Saved to your tags.',
      savedNeedName: 'Enter a garment name first.',
      savedNeedSymbol: 'Pick at least one symbol before saving.',
      tagLoaded: 'Loaded:',
      tagDeleted: 'Deleted saved tag.',
      exported: 'JSON backup downloaded.',
      imported: 'Imported {n} tag(s).',
      importFailed: 'Could not read that JSON backup file.',
      importEmpty: 'No valid tags found in this file.',
      noSymbolsToCopy: 'Select at least one care symbol first.',
      customLabel: 'Custom combination',
      guideHeader: 'Laundry Care Guide',
      errorRecovered: 'Unexpected error occurred. Reload to continue.',
      helpIntro: '<strong>Match any garment tag in seconds.</strong> Pick a category (Wash, Bleach, Dry, Iron, or Dry Clean), tap the icon printed on your clothing tag, and read the full instruction below — no camera guesswork or subscription needed.',
      helpDecoder: '<strong>Quick dot &amp; bar decoder:</strong> <strong>1 dot</strong> = low / cool (~30°C), <strong>2 dots</strong> = medium / warm (~40°C), <strong>3 dots</strong> = high / hot. Under a washtub or dryer, <strong>1 bar</strong> = gentle cycle and <strong>2 bars</strong> = very gentle / delicate cycle.',
      helpBackup: '<strong>Offline storage &amp; JSON backup:</strong> Saved garment tags stay strictly on this device. Open <strong>Saved tags</strong> anytime to export or import a JSON backup.',
      helpBeta: '<strong>Beta note:</strong> v001 · Beta ships full English and Traditional Chinese symbol guides. The remaining 16 locales currently fall back to English for symbol text and will be completed before removing the Beta label.'
    },
    'zh-TW': {
      appTitle: '洗標圖示速查表',
      langSwitch: 'EN',
      langSwitchAria: '切換至英文介面',
      yourTag: '我的洗標組合',
      emptySlot: '未選',
      groupTumble: '機器烘乾（滾筒）',
      groupNatural: '自然晾乾與擰乾',
      presetsTitle: '常見範例',
      cycleLabel: '水盆下方橫線',
      cycleNormal: '標準',
      cycleGentle: '1 條線',
      cycleDelicate: '2 條線',
      copyGuide: '複製洗滌摘要',
      share: '分享',
      savedTitle: '已儲存衣物',
      saveTag: '儲存組合',
      namePlaceholder: '例如：深藍羊毛大衣',
      savedEmpty: '可將常穿衣物的洗標存在這台裝置，離線隨時查詢。',
      exportJson: '匯出 JSON',
      importJson: '匯入 JSON',
      deleteAria: '刪除',
      undo: '復原',
      otherApps: '查看 TaiOne 的其他應用程式 ↗',
      verdictSafe: '可安心',
      verdictGentle: '建議溫和',
      verdictCaution: '需留意',
      verdictAvoid: '禁止',
      bar1Note: '盆下 1 條橫線：緩和／柔洗行程，降低攪動與脫水轉速。',
      bar2Note: '盆下 2 條橫線：極輕柔／羊毛行程，建議裝入細網洗衣袋。',
      copied: '已複製完整洗滌摘要。',
      sharedCopied: '已複製分享摘要與連結。',
      cleared: '已清空目前洗標組合。',
      presetLoaded: '已載入範例：',
      savedOk: '已儲存至衣物清單。',
      savedNeedName: '請先輸入衣物名稱。',
      savedNeedSymbol: '請先至少點選一個洗標圖示。',
      tagLoaded: '已載入：',
      tagDeleted: '已刪除該筆洗標。',
      exported: '已下載 JSON 備份檔。',
      imported: '已匯入 {n} 筆衣物洗標。',
      importFailed: '無法讀取這個 JSON 備份檔。',
      importEmpty: '檔案內沒有有效的洗標紀錄。',
      noSymbolsToCopy: '請先至少選擇一個洗標圖示。',
      customLabel: '自訂洗標組合',
      guideHeader: '衣物洗滌保養摘要',
      errorRecovered: '發生非預期錯誤，請重新整理頁面。',
      helpIntro: '<strong>不靠易失誤的相機辨識，直接看圖查洗標。</strong>先選五大分類（水洗／漂白／烘晾／熨燙／乾洗），點選衣服內標上的對應圖示，立即查看完整注意事項與建議。',
      helpDecoder: '<strong>圓點與橫線速記：</strong><strong>1 個點</strong>代表低溫（約 30°C）、<strong>2 個點</strong>代表中溫（約 40°C）、<strong>3 個點</strong>代表高溫；水盆或烘衣框下方 <strong>1 條橫線</strong>代表柔洗／緩和，<strong>2 條橫線</strong>代表極輕柔／羊毛行程。',
      helpBackup: '<strong>本機保存與 JSON 備份：</strong>所有「已儲存衣物」僅儲存在這台裝置，不會上傳雲端。可隨時展開「已儲存衣物」一鍵匯出或匯入 JSON 備份。',
      helpBeta: '<strong>Beta 試作說明：</strong>目前 v001 · Beta 完整支援繁體中文與英文洗標說明；其餘 16 語系的外殼與安裝說明已齊備，洗標詳解暫以英文顯示，將於轉正前補齊。'
    }
  };

  function uiLang(code) {
    return code === 'zh-TW' ? 'zh-TW' : 'en';
  }

  function ui(key) {
    const lang = uiLang(currentLang());
    return UI_COPY[lang][key] ?? UI_COPY.en[key] ?? '';
  }

  function locText(obj) {
    if (!obj) return '';
    const lang = uiLang(currentLang());
    return obj[lang] ?? obj.en ?? '';
  }

  function defaultLabel() {
    return { ...PRESETS[0].label };
  }

  function sanitizeLabel(raw) {
    const out = { wash: null, bleach: null, dry: null, iron: null, dryclean: null, washBars: 0 };
    if (!raw || typeof raw !== 'object') return out;
    for (const cat of CAT_IDS) {
      const id = raw[cat];
      if (typeof id === 'string' && byId[id] && byId[id].cat === cat) out[cat] = id;
    }
    const b = Number(raw.washBars);
    out.washBars = (b === 1 || b === 2) ? b : 0;
    return out;
  }

  function sanitizeSaved(list) {
    if (!Array.isArray(list)) return [];
    const seen = new Set();
    const out = [];
    for (const item of list) {
      if (!item || typeof item !== 'object') continue;
      const name = typeof item.name === 'string' ? item.name.trim().slice(0, 40) : '';
      if (!name) continue;
      const label = sanitizeLabel(item.label);
      if (!CAT_IDS.some(c => label[c])) continue;
      const id = (typeof item.id === 'string' && item.id.length <= 40 && !seen.has(item.id))
        ? item.id
        : 'tag-' + Date.now().toString(36) + '-' + out.length;
      seen.add(id);
      out.push({ id, name, label, savedAt: typeof item.savedAt === 'string' ? item.savedAt : '' });
      if (out.length >= 100) break;
    }
    return out;
  }

  function loadState() {
    const fallback = { schemaVersion: SCHEMA_VERSION, label: defaultLabel(), saved: [] };
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return fallback;
      return {
        schemaVersion: SCHEMA_VERSION,
        label: sanitizeLabel(parsed.label),
        saved: sanitizeSaved(parsed.saved)
      };
    } catch {
      return fallback;
    }
  }

  function persistState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify({
        schemaVersion: SCHEMA_VERSION,
        label: state.label,
        saved: state.saved
      }));
    } catch { /* Private browsing or storage full — keep working in memory. */ }
  }

  function parseHashLabel() {
    const hash = location.hash.replace(/^#/, '');
    if (!hash) return null;
    const params = new URLSearchParams(hash);
    const keyMap = { wash: 'wash', bleach: 'bleach', dry: 'dry', iron: 'iron', dc: 'dryclean' };
    let found = false;
    const parsed = { wash: null, bleach: null, dry: null, iron: null, dryclean: null, washBars: 0 };
    for (const [k, cat] of Object.entries(keyMap)) {
      const val = params.get(k);
      if (val && byId[val] && byId[val].cat === cat) {
        parsed[cat] = val;
        found = true;
      }
    }
    const bars = Number(params.get('bars'));
    if (bars === 1 || bars === 2) parsed.washBars = bars;
    return found ? parsed : null;
  }

  function buildShareUrl() {
    const params = new URLSearchParams();
    if (state.label.wash) params.set('wash', state.label.wash);
    if (state.label.bleach) params.set('bleach', state.label.bleach);
    if (state.label.dry) params.set('dry', state.label.dry);
    if (state.label.iron) params.set('iron', state.label.iron);
    if (state.label.dryclean) params.set('dc', state.label.dryclean);
    if (state.label.washBars && byId[state.label.wash]?.numericTemp) {
      params.set('bars', String(state.label.washBars));
    }
    const base = location.protocol === 'file:'
      ? 'https://peterkuo.github.io/laundry-care/'
      : location.origin + location.pathname;
    const hashStr = params.toString();
    return hashStr ? base + '#' + hashStr : base;
  }

  // Language initialization following webapp-kit priority rules
  const languageSelect = el('language');
  const helpDialog = el('helpDialog');
  let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { choice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

  function currentLang() {
    return choice || detectLanguage(navigator.languages, navigator.language);
  }

  languageSelect.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) {
    languageSelect.add(new Option(text.name, code));
  }

  // State
  const state = loadState();
  const hashLabel = parseHashLabel();
  if (hashLabel) state.label = hashLabel;

  let activeCat = 'wash';
  let focusedSymId = state.label.wash || 'wash-30';
  let toastTimer = 0;
  let undoCallback = null;

  // Safe Top-Layer Toast with optional Undo
  function hideToast() {
    const toast = el('toast');
    if (!toast) return;
    toast.classList.remove('show');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
    undoCallback = null;
    const undoBtn = el('toastUndo');
    if (undoBtn) undoBtn.hidden = true;
  }

  function showToast(text, opts = {}) {
    const toast = el('toast');
    const toastText = el('toastText');
    const undoBtn = el('toastUndo');
    if (!toast || !toastText) return;
    clearTimeout(toastTimer);
    toastText.textContent = String(text ?? '');
    undoCallback = typeof opts.onUndo === 'function' ? opts.onUndo : null;
    if (undoBtn) {
      undoBtn.hidden = !undoCallback;
      undoBtn.textContent = ui('undo');
    }
    if (typeof toast.showPopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
      try { toast.showPopover(); } catch {}
    }
    toast.classList.add('show');
    const ms = opts.durationMs || (undoCallback ? 4200 : 2000);
    toastTimer = setTimeout(hideToast, ms);
  }

  el('toastUndo').onclick = () => {
    const fn = undoCallback;
    hideToast();
    if (fn) fn();
  };

  function matchingPreset() {
    return PRESETS.find(p =>
      CAT_IDS.every(c => state.label[c] === p.label[c]) &&
      ((!byId[state.label.wash]?.numericTemp) || state.label.washBars === p.label.washBars)
    ) || null;
  }

  function buildPlainSummary() {
    const parts = [];
    const preset = matchingPreset();
    parts.push(ui('guideHeader') + (preset ? ' — ' + locText(preset.name) : ''));
    for (const cat of CATEGORIES) {
      const symId = state.label[cat.id];
      if (!symId) continue;
      const sym = byId[symId];
      let line = '• ' + locText(cat) + ': ' + locText(sym.name);
      if (sym.numericTemp && state.label.washBars === 1) line += ' [' + ui('cycleGentle') + ']';
      if (sym.numericTemp && state.label.washBars === 2) line += ' [' + ui('cycleDelicate') + ']';
      parts.push(line);
    }
    return parts.length > 1 ? parts.join('\n') : '';
  }

  function renderLabelStrip() {
    const strip = el('labelStrip');
    strip.replaceChildren();
    const preset = matchingPreset();
    const hasAny = CAT_IDS.some(c => state.label[c]);
    el('tagSubtitle').textContent = preset
      ? locText(preset.name)
      : (hasAny ? ui('customLabel') : '');

    for (const cat of CATEGORIES) {
      const symId = state.label[cat.id];
      const sym = symId ? byId[symId] : null;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-slot' +
        (activeCat === cat.id ? ' is-active' : '') +
        (!sym ? ' is-empty' : '') +
        (sym?.verdict === 'avoid' ? ' is-avoid' : '');
      const bars = (cat.id === 'wash' && sym?.numericTemp) ? state.label.washBars : 0;
      btn.innerHTML = renderSvg(sym ? sym.id : 'empty', bars);
      const label = document.createElement('span');
      label.className = 'slot-cat';
      label.textContent = sym ? locText(sym.short) : locText(cat);
      btn.append(label);
      btn.setAttribute('aria-label', locText(cat) + ': ' + (sym ? locText(sym.name) : ui('emptySlot')));
      btn.setAttribute('aria-pressed', activeCat === cat.id ? 'true' : 'false');
      btn.onclick = () => {
        activeCat = cat.id;
        focusedSymId = sym?.id || SYMBOLS.find(s => s.cat === cat.id).id;
        renderAll();
      };
      strip.append(btn);
    }
  }

  function renderTabs() {
    const bar = el('categoryTabs');
    bar.replaceChildren();
    for (const cat of CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', activeCat === cat.id ? 'true' : 'false');
      btn.innerHTML = categoryIcon(cat.id);
      const span = document.createElement('span');
      span.textContent = locText(cat);
      btn.append(span);
      btn.onclick = () => {
        activeCat = cat.id;
        focusedSymId = state.label[cat.id] || SYMBOLS.find(s => s.cat === cat.id).id;
        renderAll();
      };
      bar.append(btn);
    }
  }

  function makeSymCard(sym) {
    const selected = state.label[sym.cat] === sym.id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sym-card verdict-' + sym.verdict;
    btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    const bars = (sym.cat === 'wash' && sym.numericTemp && selected) ? state.label.washBars : 0;
    btn.innerHTML = renderSvg(sym.id, bars);
    const name = document.createElement('span');
    name.className = 'sym-name';
    name.textContent = locText(sym.short);
    btn.append(name);
    btn.onclick = () => {
      state.label[sym.cat] = sym.id;
      if (sym.cat === 'wash' && !sym.numericTemp) state.label.washBars = 0;
      focusedSymId = sym.id;
      persistState();
      renderAll();
    };
    return btn;
  }

  function renderGrid() {
    const grid = el('symbolGrid');
    grid.replaceChildren();
    const list = SYMBOLS.filter(s => s.cat === activeCat);
    if (activeCat === 'dry') {
      for (const [grp, titleKey] of [['tumble', 'groupTumble'], ['natural', 'groupNatural']]) {
        const title = document.createElement('div');
        title.className = 'group-title';
        title.textContent = ui(titleKey);
        const wrap = document.createElement('div');
        wrap.className = 'grid-cards';
        for (const sym of list.filter(s => s.group === grp)) wrap.append(makeSymCard(sym));
        grid.append(title, wrap);
      }
    } else {
      const wrap = document.createElement('div');
      wrap.className = 'grid-cards';
      for (const sym of list) wrap.append(makeSymCard(sym));
      grid.append(wrap);
    }
  }

  function renderPresets() {
    const wrap = el('presetList');
    wrap.replaceChildren();
    const active = matchingPreset();
    for (const preset of PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn' + (active?.id === preset.id ? ' is-active' : '');
      btn.textContent = locText(preset.name);
      btn.onclick = () => {
        state.label = { ...preset.label };
        focusedSymId = state.label[activeCat] || preset.label.wash;
        persistState();
        renderAll();
        showToast(ui('presetLoaded') + ' ' + locText(preset.name));
      };
      wrap.append(btn);
    }
  }

  function renderDetail() {
    const sym = byId[focusedSymId] || byId[state.label[activeCat]] || SYMBOLS[0];
    const bars = (sym.cat === 'wash' && sym.numericTemp && state.label.wash === sym.id)
      ? state.label.washBars
      : 0;
    const glyph = el('detailGlyph');
    glyph.className = 'detail-glyph verdict-' + sym.verdict;
    glyph.innerHTML = renderSvg(sym.id, bars);

    const verdictMap = {
      safe: ui('verdictSafe'),
      gentle: ui('verdictGentle'),
      caution: ui('verdictCaution'),
      avoid: ui('verdictAvoid')
    };
    const badge = el('detailVerdict');
    badge.className = 'verdict-badge ' + sym.verdict;
    badge.textContent = verdictMap[sym.verdict];

    el('detailName').textContent = locText(sym.name);

    const metaWrap = el('detailMeta');
    metaWrap.replaceChildren();
    for (const chip of (sym.meta[uiLang(currentLang())] || sym.meta.en || [])) {
      const span = document.createElement('span');
      span.className = 'meta-chip';
      span.textContent = chip;
      metaWrap.append(span);
    }

    let summary = locText(sym.summary);
    if (bars === 1) summary += ' ' + ui('bar1Note');
    if (bars === 2) summary += ' ' + ui('bar2Note');
    el('detailSummary').textContent = summary;
    el('detailTip').textContent = locText(sym.tip);

    const showBars = sym.cat === 'wash' && sym.numericTemp && state.label.wash === sym.id;
    el('cycleModifier').hidden = !showBars;
    for (const b of [0, 1, 2]) {
      const btn = el('bar' + b);
      btn.setAttribute('aria-pressed', bars === b ? 'true' : 'false');
    }
  }

  function renderSaved() {
    el('savedCount').textContent = String(state.saved.length);
    const list = el('savedList');
    list.replaceChildren();
    el('savedEmpty').hidden = state.saved.length > 0;
    for (const item of state.saved) {
      const li = document.createElement('li');
      li.className = 'saved-item';
      const loadBtn = document.createElement('button');
      loadBtn.type = 'button';
      loadBtn.className = 'saved-load';
      const title = document.createElement('span');
      title.className = 'saved-title';
      title.textContent = item.name;
      const mini = document.createElement('span');
      mini.className = 'saved-mini-icons';
      for (const cat of CAT_IDS) {
        if (!item.label[cat]) continue;
        const wrap = document.createElement('span');
        const b = (cat === 'wash' && byId[item.label[cat]]?.numericTemp) ? (item.label.washBars || 0) : 0;
        wrap.innerHTML = renderSvg(item.label[cat], b);
        mini.append(wrap);
      }
      loadBtn.append(title, mini);
      loadBtn.onclick = () => {
        state.label = sanitizeLabel(item.label);
        focusedSymId = state.label[activeCat] || CAT_IDS.map(c => state.label[c]).find(Boolean) || 'wash-30';
        persistState();
        renderAll();
        showToast(ui('tagLoaded') + ' ' + item.name);
      };

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'saved-del';
      delBtn.setAttribute('aria-label', ui('deleteAria') + ' ' + item.name);
      delBtn.textContent = '×';
      delBtn.onclick = () => {
        const idx = state.saved.findIndex(x => x.id === item.id);
        if (idx === -1) return;
        const removed = state.saved.splice(idx, 1)[0];
        persistState();
        renderSaved();
        showToast(ui('tagDeleted'), {
          onUndo: () => {
            state.saved.splice(idx, 0, removed);
            persistState();
            renderSaved();
          }
        });
      };
      li.append(loadBtn, delBtn);
      list.append(li);
    }
  }

  function renderAll() {
    renderLabelStrip();
    renderTabs();
    renderGrid();
    renderPresets();
    renderDetail();
    renderSaved();
  }

  function translate() {
    const code = currentLang();
    const t = messages[code] || messages.en;
    document.documentElement.lang = code;
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
    document.title = ui('appTitle');
    el('appTitle').textContent = ui('appTitle');
    el('version').textContent = RELEASE + ' · Beta';
    const quick = el('langQuick');
    quick.textContent = ui('langSwitch');
    quick.setAttribute('aria-label', ui('langSwitchAria'));
    languageSelect.options[0].textContent = t.auto;
    languageSelect.value = choice || 'auto';
    for (const id of ['language', 'help', 'close']) el(id).setAttribute('aria-label', t[id]);
    for (const node of document.querySelectorAll('[data-text]')) {
      node.textContent = t[node.dataset.text] ?? messages.en[node.dataset.text] ?? '';
    }
    for (const node of document.querySelectorAll('[data-ui]')) {
      const k = node.dataset.ui;
      if (k.startsWith('help')) node.innerHTML = ui(k);
      else node.textContent = ui(k);
    }
    el('garmentName').placeholder = ui('namePlaceholder');
    const fb = el('feedback');
    if (fb) {
      const params = new URLSearchParams({ app: APP_SLUG, v: RELEASE, lang: code });
      fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
    }
    renderAll();
  }

  function setLangChoice(next) {
    choice = matchLanguage(next);
    try {
      if (choice) localStorage.setItem(LANG_KEY, choice);
      else localStorage.removeItem(LANG_KEY);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    translate();
  }

  languageSelect.onchange = () => setLangChoice(languageSelect.value);
  el('langQuick').onclick = () => {
    const next = uiLang(currentLang()) === 'zh-TW' ? 'en' : 'zh-TW';
    setLangChoice(next);
  };
  window.addEventListener('languagechange', () => { if (!choice) translate(); });

  el('help').onclick = () => helpDialog.showModal();
  document.addEventListener('keydown', event => {
    if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      event.preventDefault();
      if (!helpDialog.open) helpDialog.showModal();
    }
  });

  // Wash bar modifier buttons
  ['bar0', 'bar1', 'bar2'].forEach((id, b) => {
    el(id).onclick = () => {
      state.label.washBars = b;
      persistState();
      renderAll();
    };
  });

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }

  el('copyGuide').onclick = async () => {
    const text = buildPlainSummary();
    if (!text) return showToast(ui('noSymbolsToCopy'));
    await copyText(text);
    showToast(ui('copied'));
  };

  el('shareLabel').onclick = async () => {
    const summary = buildPlainSummary();
    if (!summary) return showToast(ui('noSymbolsToCopy'));
    const url = buildShareUrl();
    const payload = summary + '\n' + url;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: ui('appTitle'), text: summary, url });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    await copyText(payload);
    showToast(ui('sharedCopied'));
  };

  el('clearLabel').onclick = () => {
    const prev = { ...state.label };
    const hadAny = CAT_IDS.some(c => prev[c]);
    if (!hadAny) return showToast(ui('cleared'));
    state.label = { wash: null, bleach: null, dry: null, iron: null, dryclean: null, washBars: 0 };
    persistState();
    renderAll();
    showToast(ui('cleared'), {
      onUndo: () => {
        state.label = prev;
        persistState();
        renderAll();
      }
    });
  };

  el('saveForm').onsubmit = event => {
    event.preventDefault();
    const name = el('garmentName').value.trim().slice(0, 40);
    if (!name) return showToast(ui('savedNeedName'));
    if (!CAT_IDS.some(c => state.label[c])) return showToast(ui('savedNeedSymbol'));
    const item = {
      id: 'tag-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      name,
      label: { ...state.label },
      savedAt: new Date().toISOString().slice(0, 10)
    };
    state.saved.unshift(item);
    el('garmentName').value = '';
    persistState();
    renderSaved();
    showToast(ui('savedOk'));
  };

  el('exportJson').onclick = () => {
    const data = {
      app: APP_SLUG,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: new Date().toISOString(),
      saved: state.saved
    };
    const blob = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.download = APP_SLUG + '-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(ui('exported'));
  };

  el('importJsonBtn').onclick = () => el('importJsonFile').click();
  el('importJsonFile').onchange = async event => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const rawList = Array.isArray(parsed) ? parsed : parsed?.saved;
      const incoming = sanitizeSaved(rawList);
      if (!incoming.length) return showToast(ui('importEmpty'));
      const prev = state.saved.slice();
      const existingKeys = new Set(state.saved.map(s => s.id));
      let added = 0;
      for (const item of incoming) {
        if (!existingKeys.has(item.id)) {
          state.saved.push(item);
          existingKeys.add(item.id);
          added++;
        }
      }
      persistState();
      renderSaved();
      showToast(ui('imported').replace('{n}', String(added || incoming.length)), {
        onUndo: () => {
          state.saved = prev;
          persistState();
          renderSaved();
        }
      });
    } catch {
      showToast(ui('importFailed'));
    }
  };

  // Global error safety net
  window.addEventListener('hashchange', () => {
    const updated = parseHashLabel();
    if (!updated) return;
    state.label = updated;
    focusedSymId = updated[activeCat] || CAT_IDS.map(c => updated[c]).find(Boolean) || 'wash-30';
    renderAll();
  });
  window.addEventListener('error', () => showToast(ui('errorRecovered'), { durationMs: 3500 }));
  window.addEventListener('unhandledrejection', () => showToast(ui('errorRecovered'), { durationMs: 3500 }));

  translate();
})();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
