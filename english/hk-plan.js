/* ============================================================
   حكايات · hk-plan.js · v1
   طبقة الخطة: خطة أسبوعية + تاريخ متوقع + شارات + مراجعة أسبوعية.
   ملف مستقل · ES5 · من غير أي مكتبات ولا شبكة ولا صور.
   بيقرا:  ilm_hakayat_v1 · hk_dash_v1 · hk_streak_v1 · hk_badges_v1
           hk_goal_v1 · hk_onb_v1 · hk_practice_v1 · hk_last_level
           hk_level_v1 · HKLevel.get() · STORIES · LEVELS · VOCAB
   بيكتب:  hk_plan_v1 (وبس)
   صفر إجبار: مفيش إشعارات ولا مودالات — كل حاجة بتتقرا في مكانها.
   ============================================================ */
(function () {
  'use strict';
  if (window.HKPlan) { return; }

  var K = 'hk_plan_v1';
  var DAY = 86400000;
  var CSS_ID = 'hkpl-css';
  var CSS_HREF = 'hk-plan.css?v=2';

  /* ---------------- أدوات ---------------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function jread(k, d) {
    var s = lsGet(k);
    if (!s) { return d; }
    try { var o = JSON.parse(s); return (o === null || o === undefined) ? d : o; } catch (e) { return d; }
  }
  function jwrite(k, o) { return lsSet(k, JSON.stringify(o)); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (txt !== undefined && txt !== null) { e.textContent = txt; }
    return e;
  }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function todayKey() { return dayKey(new Date()); }
  function parseKey(k) { var a = String(k || '').split('-'); return new Date(+a[0], (+a[1] || 1) - 1, +a[2] || 1); }
  function shift(k, n) { var d = parseKey(k); d.setDate(d.getDate() + n); return dayKey(d); }
  function diffDays(a, b) { return Math.round((parseKey(b) - parseKey(a)) / DAY); }
  function weekIndex(k) { return (parseKey(k).getDay() + 1) % 7; }  /* 0 = السبت */
  function weekStart(k) { return shift(k, -weekIndex(k)); }
  function clamp(n, lo, hi) { n = Math.round(n); return n < lo ? lo : (n > hi ? hi : n); }

  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function isEn() {
    try { return !!(window.HKLang && window.HKLang.get && window.HKLang.get() === 'en'); } catch (e) { return false; }
  }
  function T(ar, en) { return isEn() ? en : ar; }
  function fmtDate(d) {
    var m = isEn() ? MONTHS_EN[d.getMonth()] : MONTHS_AR[d.getMonth()];
    var s = d.getDate() + ' ' + m;
    if (d.getFullYear() !== new Date().getFullYear()) { s += ' ' + d.getFullYear(); }
    return s;
  }

  /* ---------------- جمع الأعداد ---------------- */
  var F_STORY = { one: 'قصة واحدة', two: 'قصتين', few: 'قصص', many: 'قصة', en1: 'story', en2: 'stories' };
  var F_WORD = { one: 'كلمة واحدة', two: 'كلمتين', few: 'كلمات', many: 'كلمة', en1: 'word', en2: 'words' };
  var F_QUIZ = { one: 'تمرين واحد', two: 'تمرينين', few: 'تمارين', many: 'تمرين', en1: 'quiz', en2: 'quizzes' };
  function cnt(n, f, withNum) {
    n = Math.round(Number(n) || 0);
    if (isEn()) { return (withNum === false ? '' : n + ' ') + (n === 1 ? f.en1 : f.en2); }
    if (n === 1) { return f.one; }
    if (n === 2) { return f.two; }
    if (withNum === false) { return (n >= 3 && n <= 10) ? f.few : f.many; }
    return n + ' ' + ((n >= 3 && n <= 10) ? f.few : f.many);
  }

  /* ---------------- الحالة بتاعتنا ---------------- */
  function defState() {
    return { v: 1, since: '', log: {}, seen: { ch: 0, w: 0, q: 0 }, seenInit: 0,
      unlocked: {}, review: { last: '', at: 0 } };
  }
  var ST = load();
  function load() {
    var o = jread(K, null) || {}, d = defState(), k;
    for (k in d) { if (!(k in o) || o[k] === null || o[k] === undefined) { o[k] = d[k]; } }
    if (!o.log || typeof o.log !== 'object') { o.log = {}; }
    if (!o.unlocked || typeof o.unlocked !== 'object') { o.unlocked = {}; }
    if (!o.review || typeof o.review !== 'object') { o.review = { last: '', at: 0 }; }
    return o;
  }
  function save() { jwrite(K, ST); }

  /* ---------------- المستوى ---------------- */
  function normLevel(v) {
    if (v === null || v === undefined) { return ''; }
    if (typeof v === 'object') { return normLevel(v.level || v.code || ''); }
    var s = String(v).replace(/["'\s]/g, '').toUpperCase();
    return /^[ABC][12]$/.test(s) ? s : '';
  }
  function levelFromKey(k) {
    var s = lsGet(k);
    if (!s) { return ''; }
    var v = '';
    try { v = normLevel(JSON.parse(s)); } catch (e) {}
    return v || normLevel(s);
  }
  function getLevel() {
    var v = '';
    try {
      if (window.HKLevel && typeof window.HKLevel.get === 'function') { v = normLevel(window.HKLevel.get()); }
    } catch (e) {}
    if (!v) { v = levelFromKey('hk_level_v1'); }
    if (!v) { v = levelFromKey('hk_last_level'); }
    if (!v) { var o = jread('hk_onb_v1', null); if (o && typeof o === 'object') { v = normLevel(o.level); } }
    return v || 'A1';
  }

  /* ---------------- بيانات التطبيق ---------------- */
  function appS() { var o = jread('ilm_hakayat_v1', {}); return (o && typeof o === 'object') ? o : {}; }
  function allStories() { return (window.STORIES && window.STORIES.length) ? window.STORIES : []; }
  function levelList() { var L = window.LEVELS; return (L && L.length) ? L : [{ code: 'A1', name: 'مبتدئ' }]; }
  function levelName(code) {
    var a = levelList(), i;
    for (i = 0; i < a.length; i++) { if (a[i].code === code) { return a[i].name || code; } }
    return code;
  }
  /* القصص = كل حاجة مش كتاب ومش حوار. الحوارات بقيت في تاب «محادثات»،
     فمينفعش تتعدّ قصة في أي رقم هنا. */
  function isDialogue(s) { return !!(s && s.kind === 'dialogue'); }
  function isBook(s) { return !!(s && (s.isBook || s.book)); }
  function storiesIn(code, realOnly) {
    return allStories().filter(function (s) {
      if (!s || s.level !== code || isDialogue(s)) { return false; }
      return realOnly ? !isBook(s) : true;
    });
  }
  function readMap() { var S = appS(); return (S.read && typeof S.read === 'object') ? S.read : {}; }
  function posMap() { var S = appS(); return (S.pos && typeof S.pos === 'object') ? S.pos : {}; }
  function wordsMap() { var S = appS(); return (S.words && typeof S.words === 'object') ? S.words : {}; }
  function storiesReadIn(code) {
    var r = readMap();
    return storiesIn(code, true).filter(function (s) { return !!r[s.id]; }).length;
  }
  function booksRead() {
    var r = readMap();
    return allStories().filter(function (s) { return isBook(s) && r[s.id]; }).length;
  }
  function storiesReadAll() {
    var r = readMap();
    return allStories().filter(function (s) { return !isDialogue(s) && !isBook(s) && r[s.id]; }).length;
  }
  function chaptersDone() {
    var r = readMap(), p = posMap(), n = 0;
    allStories().forEach(function (s) {
      var tot = (s.chapters || []).length;
      if (r[s.id]) { n += tot; }
      else if (p[s.id]) { n += Math.min(tot, +p[s.id] || 0); }
    });
    return n;
  }
  function quizzesDone() {
    var p = jread('hk_practice_v1', null);
    return (p && p.stats && Number(p.stats.quizzes)) || 0;
  }
  function streakN() { var s = jread('hk_streak_v1', null); return (s && Number(s.n)) || 0; }
  function goalMins() {
    var g = jread('hk_goal_v1', null);
    if (g && Number(g.value) > 0) { return Number(g.value); }
    var o = jread('hk_onb_v1', null);
    if (o && Number(o.mins) > 0) { return Number(o.mins); }
    var d = jread('hk_daily_v1', null);
    if (d && Number(d.goal) > 0) { return Number(d.goal); }
    return 20;
  }
  function vocabTotal(code) {
    var V = window.VOCAB;
    return (V && V[code] && V[code].length) ? V[code].length : 0;
  }
  function vocabLearned(code) {
    try {
      if (typeof window.levelCoverage === 'function') {
        var c = window.levelCoverage(code);
        if (c && c.total) { return c.learned; }
      }
    } catch (e) {}
    var V = window.VOCAB, w = wordsMap(), n = 0, seen = {};
    if (V && V[code]) {
      V[code].forEach(function (p) {
        var k = String((p && p[0]) || '').toLowerCase().trim();
        if (k && !seen[k]) { seen[k] = 1; if (w[k]) { n++; } }
      });
    }
    return n;
  }
  function avgChapters(code) {
    var a = storiesIn(code, true), t = 0;
    if (!a.length) { return 3.5; }
    a.forEach(function (s) { t += (s.chapters || []).length; });
    return (t / a.length) || 3.5;
  }
  function avgMinutes(code) {
    var a = storiesIn(code, true), t = 0;
    if (!a.length) { return 5; }
    a.forEach(function (s) { t += Number(s.minutes) || 5; });
    return (t / a.length) || 5;
  }

  /* ---------------- السرعة اليومية ----------------
     بنقرا سجل dashboard (hk_dash_v1.log) لو موجود، ونسجل سجلنا الخاص
     كمان (hk_plan_v1.log) — وبناخد الأكبر لكل يوم، فالعدّ مايتكررش. */
  function dashLog() {
    var d = jread('hk_dash_v1', null);
    return (d && d.log && typeof d.log === 'object') ? d.log : {};
  }
  function dayData(k) {
    var a = dashLog()[k] || {}, b = (ST.log && ST.log[k]) || {};
    return {
      ch: Math.max(+a.ch || 0, +b.ch || 0),
      w: Math.max(+a.w || 0, +b.w || 0),
      q: Math.max(+a.q || 0, +b.q || 0)
    };
  }
  function sumDays(fromK, toK) {
    var s = { ch: 0, w: 0, q: 0, active: 0 }, k = fromK, guard = 0;
    while (diffDays(k, toK) >= 0 && guard++ < 400) {
      var d = dayData(k);
      s.ch += d.ch; s.w += d.w; s.q += d.q;
      if (d.ch || d.w || d.q) { s.active++; }
      k = shift(k, 1);
    }
    return s;
  }
  function myDay(k) {
    if (!ST.log[k] || typeof ST.log[k] !== 'object') { ST.log[k] = { ch: 0, w: 0, q: 0 }; }
    var L = ST.log[k];
    L.ch = +L.ch || 0; L.w = +L.w || 0; L.q = +L.q || 0;
    return L;
  }
  function logTick() {
    if (!ST.since) { ST.since = todayKey(); }
    var L = myDay(todayKey());
    var c = { ch: chaptersDone(), w: Object.keys(wordsMap()).length, q: quizzesDone() };
    var changed = false;
    if (ST.seenInit) {
      var s = ST.seen || { ch: 0, w: 0, q: 0 };
      if (c.ch > s.ch) { L.ch += c.ch - s.ch; changed = true; }
      if (c.w > s.w) { L.w += c.w - s.w; changed = true; }
      if (c.q > s.q) { L.q += c.q - s.q; changed = true; }
    }
    if (c.ch !== (ST.seen || {}).ch || c.w !== (ST.seen || {}).w || c.q !== (ST.seen || {}).q) { changed = true; }
    ST.seen = c; ST.seenInit = 1;
    if (changed) {
      pruneLog();
      save();
    }
    return L;
  }
  function pruneLog() {
    var keys = Object.keys(ST.log || {}), lim = shift(todayKey(), -120), i;
    if (keys.length < 100) { return; }
    for (i = 0; i < keys.length; i++) {
      if (keys[i] < lim) { delete ST.log[keys[i]]; }
    }
  }

  /* ---------------- الخطة ---------------- */
  function compute() {
    var t = todayKey();
    var lv = getLevel();
    var real = storiesIn(lv, true), all = storiesIn(lv, false);
    var total = real.length;
    var done = storiesReadIn(lv);
    var rem = Math.max(0, total - done);
    var avgCh = avgChapters(lv), avgMin = avgMinutes(lv);
    var vTotal = vocabTotal(lv), vLeft = Math.max(0, vTotal - vocabLearned(lv));
    var wps = total ? Math.round((vTotal || total * 8) / total) : 8;
    if (wps < 4) { wps = 4; }

    var p7 = sumDays(shift(t, -6), t);
    var paceStories = p7.ch / avgCh;
    var seeded = paceStories < 0.5;

    var tStories, tWords, tQuiz, basis;
    if (seeded) {
      var g = goalMins();
      tStories = clamp(g * 7 / avgMin, 2, 5);
      basis = done > 0
        ? T('نبدأ من جديد على هدفك اليومي (' + g + ' دقيقة)', 'Fresh start from your daily goal (' + g + ' min)')
        : T('خطة البداية على هدفك اليومي (' + g + ' دقيقة)', 'Starter plan from your daily goal (' + g + ' min)');
    } else {
      tStories = clamp(paceStories * 1.1, 1, Math.max(1, rem + 1));
      basis = T('على سرعتك آخر 7 أيام', 'From your last 7 days');
    }
    tWords = Math.max(5, Math.round(tStories * wps));
    if (vLeft > 0 && tWords > vLeft) { tWords = Math.max(5, vLeft); }
    if (vLeft === 0) { tWords = Math.max(5, Math.round(tStories * wps)); }
    tQuiz = p7.q > 0 ? clamp(p7.q * 1.1, 1, tStories) : clamp(tStories * 0.6, 1, tStories);

    var wk = sumDays(weekStart(t), t);
    var week = {
      stories: Math.min(Math.floor(wk.ch / avgCh), tStories),
      words: wk.w,
      quiz: wk.q,
      daysLeft: 6 - weekIndex(t)
    };

    var eta = { none: false, done: false, date: null, text: '', short: '' };
    if (rem === 0) {
      eta.done = true;
      eta.text = T('خلصت كل قصص ' + lv + ' ✓', 'You finished every ' + lv + ' story ✓');
      eta.short = eta.text;
    } else if (seeded) {
      eta.none = true;
      eta.text = T('اقرا قصة كمان وأنا أحسب لك هتخلص المستوى إمتى',
                   'Read one more story and I will work out your finish date');
      eta.short = T('اقرا قصة كمان عشان أحسب لك هتخلص المستوى إمتى',
                    'Read one more story to see your finish date');
    } else {
      var weeks = Math.max(1, Math.ceil(rem / paceStories));
      var d = new Date(Date.now() + weeks * 7 * DAY);
      eta.date = d;
      eta.text = T('لو كملت بالسرعة دي، تخلص ' + lv + ' حوالي ' + fmtDate(d),
                   'At this pace you finish ' + lv + ' around ' + fmtDate(d));
      eta.short = T('بالسرعة دي، تخلص ' + lv + ' حوالي ' + fmtDate(d),
                    'At this pace: ' + lv + ' around ' + fmtDate(d));
    }

    return {
      lv: lv, lvName: levelName(lv), total: total, done: done, rem: rem, books: all.length - real.length,
      plan: { stories: tStories, words: tWords, quiz: tQuiz, basis: basis, seeded: seeded },
      week: week, eta: eta, pace: paceStories, avgCh: avgCh,
      badges: badgeState(), review: reviewState(t)
    };
  }

  /* ---------------- الشارات ---------------- */
  var ICONS = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v18H6.5A2.5 2.5 0 0 0 4 23z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v18h4.5A2.5 2.5 0 0 1 20 23z"/>',
    flame: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.5.7-2.7 1.6-3.8C9.4 9.6 10 8.6 10 7c1 .8 1.6 1.8 1.8 3 .4-1.2.4-3 .2-7z"/>',
    flame7: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.5.7-2.7 1.6-3.8C9.4 9.6 10 8.6 10 7c1 .8 1.6 1.8 1.8 3 .4-1.2.4-3 .2-7z"/><path d="M12 13c1 1.4 1.6 2.2 1.6 3.3a1.6 1.6 0 0 1-3.2 0c0-1.1.6-1.9 1.6-3.3z"/>',
    words: '<path d="M4 4h4v16H4z"/><path d="M8 4h4v16H8z"/><path d="M12.6 4.6l3.6-.8 3.2 15.6-3.6.8z"/>',
    shelf: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h4"/>',
    mark: '<path d="M7 3h10v18l-5-4-5 4z"/>',
    medal: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 22l5-2.6L17 22l-1.5-8.5"/>',
    check: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.4l2.8 2.8L16 9.6"/>'
  };
  var BADGES = [
    { id: 'first_story', ic: 'book', ar: 'أول قصة', en: 'First story', dAr: 'خلصت أول قصة كاملة', dEn: 'You finished your first full story', get: function (x) { return x.stories; }, need: 1 },
    { id: 'streak_3', ic: 'flame', ar: '3 أيام', en: '3 days', dAr: 'قريت 3 أيام ورا بعض', dEn: '3 days in a row', get: function (x) { return x.streak; }, need: 3 },
    { id: 'words_100', ic: 'words', ar: '100 كلمة', en: '100 words', dAr: '100 كلمة في مكتبتك', dEn: '100 words in your library', get: function (x) { return x.words; }, need: 100 },
    { id: 'stories_10', ic: 'shelf', ar: '10 قصص', en: '10 stories', dAr: '10 قصص كاملة', dEn: '10 complete stories', get: function (x) { return x.stories; }, need: 10 },
    { id: 'streak_7', ic: 'flame7', ar: 'أسبوع كامل', en: 'Full week', dAr: 'قريت 7 أيام ورا بعض', dEn: '7 days in a row', get: function (x) { return x.streak; }, need: 7 },
    { id: 'first_book', ic: 'mark', ar: 'أول كتاب', en: 'First book', dAr: 'خلصت أول كتاب', dEn: 'You finished your first book', get: function (x) { return x.books; }, need: 1 },
    { id: 'level_done', ic: 'medal', ar: 'مستوى كامل', en: 'Level done', dAr: 'كل قصص مستوى اتقرت', dEn: 'Every story of a level read', get: function (x) { return x.levelDone ? 1 : 0; }, need: 1 },
    { id: 'quiz_5', ic: 'check', ar: '5 تمارين', en: '5 quizzes', dAr: '5 اختبارات كاملة', dEn: '5 completed quizzes', get: function (x) { return x.quizzes; }, need: 5 }
  ];
  function snapshot() {
    var lv = getLevel();
    var per = levelList().filter(function (L) {
      var a = storiesIn(L.code, true);
      return a.length && a.every(function (s) { return !!readMap()[s.id]; });
    });
    return {
      stories: storiesReadAll(), words: Object.keys(wordsMap()).length,
      streak: streakN(), quizzes: quizzesDone(), books: booksRead(),
      levelDone: per.length > 0, levelsDone: per.length, lv: lv
    };
  }
  function dashUnlocked() {
    var b = jread('hk_badges_v1', null);
    return (b && b.unlocked && typeof b.unlocked === 'object') ? b.unlocked : {};
  }
  function badgeState() {
    var x = snapshot(), du = dashUnlocked(), list = [], got = 0, changed = false;
    BADGES.forEach(function (b) {
      var have = 0;
      try { have = Number(b.get(x)) || 0; } catch (e) { have = 0; }
      var on = !!(ST.unlocked[b.id] || du[b.id] || have >= b.need);
      if (on && !ST.unlocked[b.id]) { ST.unlocked[b.id] = { ts: Date.now(), day: todayKey() }; changed = true; }
      if (on) { got++; }
      list.push({ id: b.id, ic: b.ic, name: isEn() ? b.en : b.ar,
        desc: isEn() ? b.dEn : b.dAr, on: on,
        prog: Math.min(have, b.need) + '/' + b.need });
    });
    if (changed) { save(); }
    return { list: list, got: got, total: BADGES.length };
  }

  /* ---------------- المراجعة الأسبوعية ---------------- */
  function reviewState(t) {
    var ws = weekStart(t);
    if (ST.review && ST.review.last === ws) { return { due: false }; }
    var lastA = sumDays(shift(ws, -7), shift(ws, -1));
    var lastB = sumDays(shift(ws, -14), shift(ws, -8));
    if (!lastA.ch && !lastA.w && !lastA.q) { return { due: false }; }
    var avgCh = avgChapters(getLevel());
    var a = { stories: Math.floor(lastA.ch / avgCh), words: lastA.w, quiz: lastA.q };
    var b = { stories: Math.floor(lastB.ch / avgCh), words: lastB.w, quiz: lastB.q };
    return { due: true, week: ws, a: a, b: b };
  }
  function dismissReview(ws) {
    ST.review = { last: ws || weekStart(todayKey()), at: Date.now() };
    save();
    var r = document.getElementById('hkplRev');
    if (r) { r.hidden = true; r.style.display = 'none'; }
  }

  /* ---------------- الستايل ---------------- */
  function linkCss() {
    if (document.getElementById(CSS_ID)) { return; }
    if (window.__HKPL_CSS_INLINE) { return; }   /* الستايل متحقن مع الملف */
    var l = document.createElement('link');
    l.id = CSS_ID; l.rel = 'stylesheet'; l.href = CSS_HREF;
    document.head.appendChild(l);
  }

  /* ---------------- بناء البلوك ---------------- */
  var SKELETON =
    '<div class="hkpl-rev" id="hkplRev" hidden>' +
      '<div class="hkpl-rh"><b class="hkpl-rt"></b>' +
        '<button class="hkpl-x" id="hkplRevX" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="hkpl-rl" id="hkplRevLast"></div>' +
      '<div class="hkpl-rd" id="hkplRevDiff"></div>' +
      '<div class="hkpl-rn" id="hkplRevNext"></div>' +
      '<button class="hkpl-rok" id="hkplRevOk" type="button"></button>' +
    '</div>' +
    '<div class="hkpl-card">' +
      '<div class="hkpl-h"><b class="hkpl-t" id="hkplTitle"></b>' +
        '<span class="hkpl-pill" id="hkplPill"></span></div>' +
      '<div class="hkpl-basis" id="hkplBasis"></div>' +
      '<div class="hkpl-3">' +
        '<div class="hkpl-s"><b id="hkplS1">0</b><span id="hkplL1"></span>' +
          '<i class="hkpl-bar"><u id="hkplB1"></u></i><em id="hkplP1"></em></div>' +
        '<div class="hkpl-s"><b id="hkplS2">0</b><span id="hkplL2"></span>' +
          '<i class="hkpl-bar"><u id="hkplB2"></u></i><em id="hkplP2"></em></div>' +
        '<div class="hkpl-s"><b id="hkplS3">0</b><span id="hkplL3"></span>' +
          '<i class="hkpl-bar"><u id="hkplB3"></u></i><em id="hkplP3"></em></div>' +
      '</div>' +
      '<div class="hkpl-eta" id="hkplEta"></div>' +
    '</div>' +
    '<div class="hkpl-badges">' +
      '<div class="hkpl-bh"><b id="hkplBTitle"></b><span id="hkplBCount"></span></div>' +
      '<div class="hkpl-grid" id="hkplGrid"></div>' +
    '</div>';

  function build() {
    var box = el('div', 'hkpl');
    box.id = 'hkplHome';
    box.setAttribute('dir', 'rtl');
    box.innerHTML = SKELETON;
    var x = box.querySelector('#hkplRevX');
    var ok = box.querySelector('#hkplRevOk');
    if (x) { x.onclick = function () { dismissReview(window.__hkplRevWeek); }; }
    if (ok) { ok.onclick = function () { dismissReview(window.__hkplRevWeek); }; }
    return box;
  }

  function mountHome() {
    var sec = document.getElementById('s-levels');
    if (!sec) { return null; }
    var wrap = sec.querySelector('.wrap');
    if (!wrap) { return null; }
    var box = document.getElementById('hkplHome');
    if (!box) { box = build(); }
    var anchor = wrap.querySelector('.sec-title');
    if (!anchor) { anchor = wrap.querySelector('.stats'); }
    if (anchor) {
      if (box.parentNode !== wrap || box.nextSibling !== anchor) { wrap.insertBefore(box, anchor); }
    } else if (box.parentNode !== wrap) {
      wrap.appendChild(box);
    }
    return box;
  }

  function mountPath() {
    var sec = document.getElementById('s-path');
    if (!sec) { return null; }
    var wrap = sec.querySelector('.pathwrap') || sec.querySelector('.wrap');
    if (!wrap) { return null; }
    var box = document.getElementById('hkplPath');
    if (!box) {
      box = el('div', 'hkpl-path');
      box.id = 'hkplPath';
      box.setAttribute('dir', 'rtl');
      box.innerHTML = '<span class="hkpl-pdot"></span><span class="hkpl-ptxt">' +
        '<b id="hkplPathTxt"></b><em id="hkplPathSub"></em></span>';
    }
    var banner = wrap.querySelector('.unitbanner');
    if (banner) {
      if (box.parentNode !== wrap || box.previousSibling !== banner) { wrap.insertBefore(box, banner.nextSibling); }
    } else if (box.parentNode !== wrap) {
      wrap.insertBefore(box, wrap.firstChild);
    }
    return box;
  }

  function setTxt(id, v) { var e = document.getElementById(id); if (e) { e.textContent = v; } }
  function setW(id, pct) { var e = document.getElementById(id); if (e) { e.style.width = clamp(pct, 0, 100) + '%'; } }

  function paint(d) {
    var en = isEn();

    /* --- كارت الخطة --- */
    setTxt('hkplTitle', T('خطتي الأسبوع ده', 'My week plan'));
    setTxt('hkplBasis', d.plan.basis);
    var dl = d.week.daysLeft;
    setTxt('hkplPill', dl <= 0 ? T('آخر يوم', 'Last day') : T('فاضل ' + dl + ' يوم', dl + ' days left'));

    setTxt('hkplS1', d.plan.stories); setTxt('hkplL1', cnt(d.plan.stories, F_STORY, false));
    setTxt('hkplS2', d.plan.words); setTxt('hkplL2', cnt(d.plan.words, F_WORD, false));
    setTxt('hkplS3', d.plan.quiz); setTxt('hkplL3', cnt(d.plan.quiz, F_QUIZ, false));

    setTxt('hkplP1', T('عملت ' + d.week.stories + ' من ' + d.plan.stories, d.week.stories + ' of ' + d.plan.stories));
    setTxt('hkplP2', T('عملت ' + d.week.words + ' من ' + d.plan.words, d.week.words + ' of ' + d.plan.words));
    setTxt('hkplP3', T('عملت ' + d.week.quiz + ' من ' + d.plan.quiz, d.week.quiz + ' of ' + d.plan.quiz));

    setW('hkplB1', d.plan.stories ? d.week.stories / d.plan.stories * 100 : 0);
    setW('hkplB2', d.plan.words ? d.week.words / d.plan.words * 100 : 0);
    setW('hkplB3', d.plan.quiz ? d.week.quiz / d.plan.quiz * 100 : 0);

    var eta = document.getElementById('hkplEta');
    if (eta) {
      eta.textContent = d.eta.text;
      eta.className = 'hkpl-eta' + (d.eta.done ? ' ok' : (d.eta.none ? ' soft' : ''));
    }

    /* --- الشارات --- */
    setTxt('hkplBTitle', T('شاراتي', 'My badges'));
    setTxt('hkplBCount', T(d.badges.got + ' من ' + d.badges.total, d.badges.got + ' of ' + d.badges.total));
    var grid = document.getElementById('hkplGrid');
    if (grid) {
      var sig = d.badges.list.map(function (b) { return b.id + (b.on ? '1' : '0'); }).join(',') + (en ? 'E' : 'A');
      if (grid.getAttribute('data-sig') !== sig) {
        grid.setAttribute('data-sig', sig);
        grid.innerHTML = '';
        d.badges.list.forEach(function (b) {
          var c = el('div', 'hkpl-b' + (b.on ? ' on' : ''));
          c.setAttribute('title', b.name + ' — ' + b.desc);
          var ic = el('div', 'hkpl-ic');
          ic.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" ' +
            'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            (ICONS[b.ic] || '') + '</svg>';
          c.appendChild(ic);
          c.appendChild(el('div', 'hkpl-n', b.name));
          c.appendChild(el('div', 'hkpl-p', b.on ? '✓' : b.prog));
          grid.appendChild(c);
        });
      }
    }

    /* --- المراجعة الأسبوعية --- */
    var rev = document.getElementById('hkplRev');
    if (rev) {
      if (d.review.due) {
        window.__hkplRevWeek = d.review.week;
        var a = d.review.a, b = d.review.b;
        var rl = document.getElementById('hkplRevLast');
        if (rl) { rl.textContent = T(
          'الأسبوع اللي فات: ' + cnt(a.stories, F_STORY) + ' · ' + cnt(a.words, F_WORD) + ' · ' + cnt(a.quiz, F_QUIZ),
          'Last week: ' + cnt(a.stories, F_STORY) + ' · ' + cnt(a.words, F_WORD) + ' · ' + cnt(a.quiz, F_QUIZ)); }
        var rd = document.getElementById('hkplRevDiff');
        if (rd) {
          var ds = a.stories - b.stories, dw = a.words - b.words;
          var txt;
          if (ds > 0 || (ds === 0 && dw > 0)) {
            txt = ds > 0
              ? T('أحسن من اللي قبله — ' + cnt(ds, F_STORY) + ' زيادة', 'Up ' + cnt(ds, F_STORY) + ' on the week before')
              : T('أحسن من اللي قبله — ' + cnt(dw, F_WORD) + ' زيادة', 'Up ' + cnt(dw, F_WORD) + ' on the week before');
          } else if (ds === 0 && dw === 0) {
            txt = T('زي اللي قبله بالظبط', 'Same as the week before');
          } else {
            txt = T('أقل من اللي قبله — ' + cnt(Math.abs(ds), F_STORY) + ' أقل. أسبوع جديد، نبدأ من هنا',
                    'Down ' + cnt(Math.abs(ds), F_STORY) + '. New week, fresh start');
          }
          rd.textContent = txt;
        }
        var rn = document.getElementById('hkplRevNext');
        if (rn) { rn.textContent = T(
          'الأسبوع الجاي: ' + cnt(d.plan.stories, F_STORY) + ' · ' + cnt(d.plan.words, F_WORD) + ' · ' + cnt(d.plan.quiz, F_QUIZ),
          'Next week: ' + cnt(d.plan.stories, F_STORY) + ' · ' + cnt(d.plan.words, F_WORD) + ' · ' + cnt(d.plan.quiz, F_QUIZ)); }
        var rt = rev.querySelector('.hkpl-rt');
        if (rt) { rt.textContent = T('مراجعة الأسبوع', 'Week review'); }
        var okb = document.getElementById('hkplRevOk');
        if (okb) { okb.textContent = T('تمام، شفت', 'Got it'); }
        rev.hidden = false; rev.style.display = 'block';
      } else {
        rev.hidden = true; rev.style.display = 'none';
      }
    }

    /* --- سطر المسار --- */
    var pbox = document.getElementById('hkplPath');
    if (pbox) {
      setTxt('hkplPathTxt', d.eta.short || d.eta.text);
      setTxt('hkplPathSub', d.eta.done ? ''
        : T('فاضل ' + cnt(d.rem, F_STORY) + ' في\u00a0' + d.lv, '\u2066' + cnt(d.rem, F_STORY) + ' left in\u00a0' + d.lv + '\u2069'));
      pbox.className = 'hkpl-path' + (d.eta.done ? ' ok' : '');
    }
  }

  /* ---------------- التشغيل ---------------- */
  var lastSig = '';
  function refresh(force) {
    try {
      logTick();
      var d = compute();
      var sig = [d.lv, d.total, d.done, d.week.stories, d.week.words, d.week.quiz,
        d.plan.stories, d.plan.words, d.plan.quiz, d.badges.got, d.review.due ? 1 : 0,
        isEn() ? 1 : 0].join('|');
      if (!force && sig === lastSig) { return; }
      lastSig = sig;
      mountHome();
      mountPath();
      paint(d);
    } catch (e) {}
  }

  function hook(name) {
    var fn = window[name];
    if (typeof fn !== 'function' || fn.__hkpl) { return; }
    var w = function () {
      var r = fn.apply(this, arguments);
      try { refresh(false); } catch (e) {}
      return r;
    };
    w.__hkpl = 1;
    window[name] = w;
  }

  function boot() {
    linkCss();
    refresh(true);
    hook('go'); hook('renderHome'); hook('renderPath'); hook('openLevel');
    setInterval(function () { refresh(false); }, 4000);
    window.addEventListener('storage', function () { refresh(true); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { refresh(true); }
    });
  }

  window.HKPlan = {
    refresh: function () { refresh(true); },
    plan: function () { return compute(); },
    key: K
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 60); });
  } else {
    setTimeout(boot, 60);
  }
})();
