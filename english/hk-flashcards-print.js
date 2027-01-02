/* حكايات · hk-flashcards-print.js · Phase 7 — «كلمات القصة» بطاقات قابلة للطباعة
   بطاقات ورقية من بيانات القصص الموجودة أصلًا (story.key + جملة حقيقية من
   القصة + ترجمتها) — من غير أي محتوى جديد ومن غير شبكة: نص المستوى بيتحمّل
   بنفس آلية التطبيق (HKStoryLoader) لو لسه ما نزلش، ولو مش متاح بنعرض
   رسالة لطيفة بدل ما نكسر. الطباعة بـ window.print() وستايل @media print
   (A4، خطوط قصّ منقّطة) — «اطبع / احفظ PDF» مجانًا زي كل حاجة في حكايات.
   ES5 · ملف مستقل · الستايل محقون · الربط: window.HKFlashcardsPrint.open() */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window
    : (typeof globalThis !== 'undefined' ? globalThis : this);
  if (root.HKFlashcardsPrint && root.HKFlashcardsPrint.__v >= 1) { return; }

  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LVAR = { A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط', B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان' };
  var COUNTS = [24, 48, 96, 0]; /* 0 = الكل */

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function normW(w) { return String(w || '').toLowerCase().replace(/[^a-z'-]/g, ''); }

  /* ---------- استخراج البطاقات (منطق نقي قابل للفحص) ----------
     من قصص مستوى واحد: كلمات story.key بمعناها، من غير تكرار للكلمة،
     ومعاها أقصر جملة حقيقية من نفس القصة فيها الكلمة (أو صورة قريبة منها)
     وترجمتها العربية. ترتيب ثابت = ترتيب القصص، فالطبعة ثابتة كل مرة. */
  function sentencesOf(story) {
    var out = [];
    ((story && story.chapters) || []).forEach(function (ch) {
      ((ch && ch.sentences) || []).forEach(function (s) {
        if (s && s.en) { out.push({ en: String(s.en).trim(), ar: String(s.ar || '').trim() }); }
      });
    });
    return out;
  }
  function exampleFor(word, sents) {
    var w = normW(word), best = null, i, toks, j, t;
    if (!w) { return null; }
    for (i = 0; i < sents.length; i++) {
      toks = sents[i].en.toLowerCase().split(/[^a-z'-]+/);
      for (j = 0; j < toks.length; j++) {
        t = toks[j].replace(/^'+|'+$/g, '');
        /* الكلمة نفسها أو تصريف بيبدأ بيها (farm→farms/farming) */
        if (t === w || (w.length >= 4 && t.indexOf(w) === 0 && t.length - w.length <= 3)) {
          if (!best || sents[i].en.length < best.en.length) { best = sents[i]; }
          break;
        }
      }
    }
    return best;
  }
  function extractCards(stories, level, limit) {
    var seen = {}, cards = [];
    (stories || []).forEach(function (story) {
      if (!story || (level && story.level && story.level !== level)) { return; }
      var key = Array.isArray(story.key) ? story.key : [];
      if (!key.length) { return; }
      var sents = null; /* بنبني الجمل مرة واحدة للقصة عند الحاجة */
      key.forEach(function (k) {
        if (!k || !k.w || !k.ar) { return; }
        var w = String(k.w).trim(), id = normW(w);
        if (!id || seen[id]) { return; }
        seen[id] = 1;
        if (!sents) { sents = sentencesOf(story); }
        var ex = exampleFor(w, sents);
        cards.push({
          word: w, ar: String(k.ar).trim(), level: level || story.level || '',
          storyId: story.id || '', storyAr: story.titleAr || story.title || '',
          example: ex ? ex.en : '', exampleAr: ex ? ex.ar : ''
        });
      });
    });
    if (limit && limit > 0) { cards = cards.slice(0, limit); }
    return cards;
  }

  /* ---------- مصادر البيانات (بنفس ترتيب التطبيق) ---------- */
  function storiesFor(level) {
    var T = root.HK_STORY_TEXT;
    if (T && Array.isArray(T[level]) && T[level].length) { return T[level]; }
    var all = root.STORIES;
    if (Array.isArray(all)) {
      var full = all.filter(function (s) {
        return s && s.level === level && Array.isArray(s.key) && s.key.length;
      });
      if (full.length) { return full; }
    }
    return null;
  }
  function ensureLevel(level, cb) {
    var have = storiesFor(level);
    if (have) { cb(have); return; }
    if (root.HKStoryLoader && typeof root.HKStoryLoader.load === 'function') {
      try {
        root.HKStoryLoader.load(level, function () { cb(storiesFor(level)); });
        return;
      } catch (e) {}
    }
    cb(null);
  }
  function curLevel() {
    try {
      /* Phase8 QA: قيمة جديدة تالفة مش بتحجب القديمة السليمة */
      var l = localStorage.getItem('hk_level_v1');
      if (LEVELS.indexOf(l) >= 0) { return l; }
      l = localStorage.getItem('hkLevel');
      if (LEVELS.indexOf(l) >= 0) { return l; }
    } catch (e) {}
    return 'A1';
  }

  /* ---------- الستايل (محقون، زي باقي وحدات hk-*) ---------- */
  var CSS =
    '#hkFlashPrint{position:fixed;inset:0;z-index:1260;background:rgba(24,32,38,.72);' +
    'display:flex;align-items:flex-end;justify-content:center}' +
    '#hkFlashPrint .hkfp-sheet{background:var(--ds-bg,#FFF8EF);color:var(--ds-ink,#22303A);' +
    'width:100%;max-width:760px;max-height:94vh;overflow-y:auto;border-radius:26px 26px 0 0;' +
    'padding:20px 18px calc(22px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}' +
    '#hkFlashPrint h2{margin:0 0 4px;font-size:23px}' +
    '#hkFlashPrint .hkfp-sub{margin:0 0 12px;line-height:1.9;color:var(--ds-ink-2,#43555F)}' +
    '#hkFlashPrint .hkfp-head{display:flex;gap:12px;align-items:flex-start}' +
    '#hkFlashPrint .hkfp-x{margin-inline-start:auto;min-width:48px;min-height:48px;' +
    'border:2px solid var(--ds-border,#E3CDB2);background:var(--ds-raised,#fff);color:inherit;' +
    'border-radius:14px;font-size:19px;font-weight:900;cursor:pointer;flex:0 0 auto}' +
    '#hkFlashPrint .hkfp-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}' +
    '#hkFlashPrint .hkfp-chip{min-height:48px;min-width:56px;padding:10px 16px;border-radius:999px;' +
    'border:2px solid var(--ds-border,#F0E2D0);background:var(--ds-raised,#fff);color:inherit;' +
    'font-weight:900;font-size:16px;cursor:pointer}' +
    '#hkFlashPrint .hkfp-chip.on{background:#0FA3A3;border-color:#0B7C7C;color:#fff}' +
    '#hkFlashPrint .hkfp-print{width:100%;min-height:56px;border:0;border-bottom:5px solid #C24E12;' +
    'background:#F77F36;color:#fff;border-radius:18px;padding:14px 18px;font-weight:900;' +
    'font-size:18px;cursor:pointer;margin:6px 0 14px}' +
    '#hkFlashPrint .hkfp-print:disabled{opacity:.55;cursor:default}' +
    '#hkFlashPrint .hkfp-note{line-height:1.9;color:var(--ds-ink-2,#43555F);margin:8px 0}' +
    '#hkFlashPrint .hkfp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '#hkFlashPrint .hkfp-card{border:2px dashed #D9C6A8;border-radius:14px;padding:14px;' +
    'background:var(--ds-raised,#fff);break-inside:avoid;page-break-inside:avoid}' +
    '#hkFlashPrint .hkfp-w{font-size:26px;font-weight:900;direction:ltr;text-align:left;' +
    'overflow-wrap:break-word}' +
    '#hkFlashPrint .hkfp-ar{font-size:19px;font-weight:800;color:#0B7C7C;margin:2px 0 8px}' +
    '#hkFlashPrint .hkfp-ex{direction:ltr;text-align:left;line-height:1.6;overflow-wrap:break-word}' +
    '#hkFlashPrint .hkfp-exar{line-height:1.8;color:var(--ds-ink-2,#43555F);font-size:14.5px}' +
    '#hkFlashPrint .hkfp-foot{margin-top:10px;font-size:12.5px;color:var(--ds-ink-2,#647684);' +
    'display:flex;justify-content:space-between;gap:8px}' +
    'body.hk-night #hkFlashPrint .hkfp-sheet,body.hkp-night #hkFlashPrint .hkfp-sheet' +
    '{background:#1D2A31;color:#FFF8EF}' +
    'body.hk-night #hkFlashPrint .hkfp-card,body.hkp-night #hkFlashPrint .hkfp-card,' +
    'body.hk-night #hkFlashPrint .hkfp-chip,body.hkp-night #hkFlashPrint .hkfp-chip,' +
    'body.hk-night #hkFlashPrint .hkfp-x,body.hkp-night #hkFlashPrint .hkfp-x' +
    '{background:#24363F;color:#FFF8EF;border-color:#3A4A52}' +
    'body.hk-night #hkFlashPrint .hkfp-ar,body.hkp-night #hkFlashPrint .hkfp-ar{color:#7FD8D2}' +
    '@media (max-width:520px){#hkFlashPrint .hkfp-grid{grid-template-columns:1fr}}' +
    /* ---------- الطباعة: البطاقات بس، A4، خطوط قصّ ---------- */
    '@media print{' +
    '@page{size:A4;margin:10mm}' +
    'body.hkfp-printing>*:not(#hkFlashPrint){display:none!important}' +
    'body.hkfp-printing #hkFlashPrint{position:static;background:#fff;display:block}' +
    'body.hkfp-printing #hkFlashPrint .hkfp-sheet{max-width:none;max-height:none;overflow:visible;' +
    'background:#fff;color:#22303A;padding:0;border-radius:0}' +
    'body.hkfp-printing .hkfp-noprint{display:none!important}' +
    'body.hkfp-printing #hkFlashPrint .hkfp-grid{grid-template-columns:1fr 1fr;gap:6mm}' +
    'body.hkfp-printing #hkFlashPrint .hkfp-card{border:1.5px dashed #999;border-radius:4mm;' +
    'padding:5mm;min-height:52mm;background:#fff;color:#22303A;break-inside:avoid;page-break-inside:avoid}' +
    'body.hkfp-printing #hkFlashPrint .hkfp-ar{color:#0B7C7C}' +
    /* Phase8 QA: ملحوظة العدد كانت بلون متغير الثيم (فاتح في الليلي) على ورق أبيض */
    'body.hkfp-printing #hkFlashPrint .hkfp-note{color:#43555F}' +
    'body.hkfp-printing #hkFlashPrint .hkfp-exar,body.hkfp-printing #hkFlashPrint .hkfp-foot{color:#43555F}' +
    '}';

  var rootEl = null, state = { level: 'A1', count: 48, cards: [], total: 0, loading: false };

  function injectCss() {
    if (typeof document === 'undefined' || document.getElementById('hkfp-css')) { return; }
    var st = document.createElement('style');
    st.id = 'hkfp-css'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function close() {
    if (typeof window !== 'undefined' && window.HKA11Y && rootEl) { HKA11Y.release(rootEl); }
    if (rootEl) { rootEl.remove(); rootEl = null; }
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.remove('hkfp-printing');
    }
  }
  function cardHtml(c) {
    return '<div class="hkfp-card">' +
      '<div class="hkfp-w" dir="ltr" lang="en">' + esc(c.word) + '</div>' +
      '<div class="hkfp-ar">' + esc(c.ar) + '</div>' +
      (c.example ? '<div class="hkfp-ex" dir="ltr" lang="en">' + esc(c.example) + '</div>' : '') +
      (c.exampleAr ? '<div class="hkfp-exar">' + esc(c.exampleAr) + '</div>' : '') +
      '<div class="hkfp-foot"><span>' + esc(c.level) + ' · ' + esc(LVAR[c.level] || '') + '</span>' +
      '<span>🦊 ' + esc(c.storyAr) + '</span></div></div>';
  }
  function render() {
    if (!rootEl) { return; }
    var lvChips = LEVELS.map(function (l) {
      return '<button type="button" class="hkfp-chip' + (l === state.level ? ' on' : '') +
        '" data-lv="' + l + '" aria-pressed="' + (l === state.level) + '">' + l + '</button>';
    }).join('');
    var cntChips = COUNTS.map(function (n) {
      return '<button type="button" class="hkfp-chip' + (n === state.count ? ' on' : '') +
        '" data-cnt="' + n + '" aria-pressed="' + (n === state.count) + '">' +
        (n === 0 ? 'الكل' : n + ' بطاقة') + '</button>';
    }).join('');
    var body;
    if (state.loading) {
      body = '<p class="hkfp-note">بنجهّز كلمات مستوى ' + esc(state.level) + '… 🦊</p>';
    } else if (!state.cards.length) {
      body = '<p class="hkfp-note">كلمات المستوى ده لسه مش جاهزة على الجهاز. ' +
        'افتح قصة من مستوى ' + esc(state.level) + ' مرة واحدة (هتنزل وتتحفظ للأوفلاين)، ' +
        'وبعدين ارجع هنا وهتلاقي بطاقاتها جاهزة للطباعة.</p>';
    } else {
      body = '<p class="hkfp-note">' + state.cards.length + ' بطاقة من ' + state.total +
        ' كلمة مفتاحية في قصص ' + esc(state.level) + ' — كل بطاقة فيها الكلمة ومعناها ' +
        'وجملة حقيقية من قصتها. قصّ على الخط المنقّط وخليها في جيبك 🦊</p>' +
        '<div class="hkfp-grid">' + state.cards.map(cardHtml).join('') + '</div>';
    }
    rootEl.innerHTML =
      '<div class="hkfp-sheet" role="dialog" aria-modal="true" aria-label="كلمات القصة — بطاقات للطباعة">' +
      '<div class="hkfp-head hkfp-noprint"><div>' +
      '<h2>🖨️ كلمات القصة</h2>' +
      '<p class="hkfp-sub">بطاقات ورقية من كلمات قصصك نفسها — اطبعها أو احفظها PDF، مجانًا طبعًا.</p>' +
      '</div><button type="button" class="hkfp-x" aria-label="إغلاق">✕</button></div>' +
      '<div class="hkfp-row hkfp-noprint" role="group" aria-label="المستوى">' + lvChips + '</div>' +
      '<div class="hkfp-row hkfp-noprint" role="group" aria-label="عدد البطاقات">' + cntChips + '</div>' +
      '<button type="button" class="hkfp-print hkfp-noprint"' +
      (state.cards.length ? '' : ' disabled') + '>اطبع / احفظ PDF</button>' +
      body + '</div>';
    rootEl.querySelector('.hkfp-x').onclick = close;
    rootEl.querySelector('.hkfp-print').onclick = printCards;
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-lv]'), function (b) {
      b.onclick = function () { load(b.getAttribute('data-lv'), state.count); };
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-cnt]'), function (b) {
      b.onclick = function () { load(state.level, +b.getAttribute('data-cnt')); };
    });
  }
  function load(level, count) {
    state.level = LEVELS.indexOf(level) >= 0 ? level : 'A1';
    state.count = COUNTS.indexOf(count) >= 0 ? count : 48;
    state.loading = true; state.cards = []; state.total = 0;
    render();
    ensureLevel(state.level, function (stories) {
      if (!rootEl) { return; }
      state.loading = false;
      var all = extractCards(stories || [], state.level, 0);
      state.total = all.length;
      state.cards = state.count > 0 ? all.slice(0, state.count) : all;
      render();
    });
  }
  function printCards() {
    if (!state.cards.length || typeof window === 'undefined') { return; }
    document.body.classList.add('hkfp-printing');
    var done = function () {
      document.body.classList.remove('hkfp-printing');
      window.removeEventListener('afterprint', done);
    };
    window.addEventListener('afterprint', done);
    setTimeout(function () { try { window.print(); } catch (e) { done(); } }, 60);
    /* احتياطي لو afterprint ما وصلش (بعض متصفحات الموبايل) */
    setTimeout(done, 60000);
  }
  function open(level) {
    if (typeof document === 'undefined') { return; }
    injectCss(); close();
    rootEl = document.createElement('div');
    rootEl.id = 'hkFlashPrint'; rootEl.dir = 'rtl';
    document.body.appendChild(rootEl);
    if (typeof window !== 'undefined' && window.HKA11Y) { HKA11Y.trap(rootEl, { close: close }); } /* Phase8 a11y */
    rootEl.addEventListener('click', function (e) { if (e.target === rootEl) { close(); } });
    load(level || curLevel(), state.count);
  }

  root.HKFlashcardsPrint = {
    __v: 1, open: open, close: close,
    extractCards: extractCards, /* للفحص وإعادة الاستخدام */
    levels: LEVELS.slice()
  };
})();
