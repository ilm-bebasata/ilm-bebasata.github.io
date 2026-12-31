/* ============================================================
   dashboard.js — التقدم اليومي + الستريك + الشارات · تطبيق حكايات
   مستقل: مش بيعدّل index.html ولا أي ملف من التطبيق.
   بيقرأ: ilm_hakayat_v1 · hk_streak_v1 · hk_daily_v1 · hk_onb_v1 · hk_practice_v1
   بيكتب: hk_goal_v1 · hk_dayoff_v1 · hk_badges_v1 · hk_dash_v1
          (+ hk_streak_v1 نفسه للاسترجاع وحماية يوم الراحة، مش ستريك تاني)
   ES5 · بدون مكتبات · RTL · ثيم غامق
   ============================================================ */
function dayWord(n){ if(n===1) return 'يوم'; if(n===2) return 'يومين'; if(n>=3&&n<=10) return n+' أيام'; return n+' يوم'; }
var DASHBOARD = (function () {
  'use strict';

  var K_APP = 'ilm_hakayat_v1', K_STREAK = 'hk_streak_v1', K_DAILY = 'hk_daily_v1',
      K_ONB = 'hk_onb_v1', K_PRACT = 'hk_practice_v1', K_GOAL = 'hk_goal_v1',
      K_DAYOFF = 'hk_dayoff_v1', K_BADGES = 'hk_badges_v1', K_SELF = 'hk_dash_v1';
  var DAY = 86400000, MAX_OFF = 3;

  /* ---------------- تخزين ---------------- */
  function read(k, d) {
    try { var r = window.localStorage.getItem(k); return r ? JSON.parse(r) : d; }
    catch (e) { return d; }
  }
  function write(k, v) {
    try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  /* ---------------- تواريخ ---------------- */
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function today() { return dayKey(new Date()); }
  function parse(k) { var a = String(k || '').split('-'); return new Date(+a[0], (+a[1] || 1) - 1, +a[2] || 1); }
  function shift(k, n) { var d = parse(k); d.setDate(d.getDate() + n); return dayKey(d); }
  function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / DAY); }
  var AR_WEEK = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  var AR_LETTER = ['سب', 'أح', 'ات', 'ثل', 'أر', 'خم', 'جم'];
  var AR_MONTH = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  /* 0 = السبت (بداية الأسبوع عندنا) */
  function weekIndex(k) { return (parse(k).getDay() + 1) % 7; }
  function weekStart(k) { return shift(k, -weekIndex(k)); }

  /* ---------------- حالة الوحدة ---------------- */
  var ST = null;
  function defState() {
    return { v: 1, since: '', log: {}, shadow: { n: 0, last: '' },
      seen: { chapters: 0, words: 0, quizzes: 0 }, seenInit: 0, restored: 0, restoredOn: '',
      restoredDays: {}, boot: '' };
  }
  function loadState() {
    var o = read(K_SELF, null) || {}, d = defState(), k;
    for (k in d) { if (!(k in o) || o[k] == null) o[k] = d[k]; }
    if (!o.log || typeof o.log !== 'object') o.log = {};
    if (!o.seen) o.seen = d.seen;
    if (!o.shadow) o.shadow = d.shadow;
    if (!o.restoredDays) o.restoredDays = {};
    return o;
  }
  function saveState() { write(K_SELF, ST); }
  function logOf(k) {
    k = k || today();
    if (!ST.log[k]) ST.log[k] = { ch: 0, w: 0, q: 0, m: 0, am: 0 };
    var L = ST.log[k];
    L.ch = L.ch || 0; L.w = L.w || 0; L.q = L.q || 0; L.m = L.m || 0; L.am = L.am || 0;
    return L;
  }

  /* ---------------- قراءة حالة التطبيق ---------------- */
  function appS() { return read(K_APP, {}) || {}; }
  function stories() { return (window.STORIES && window.STORIES.length) ? window.STORIES : []; }
  function levels() {
    var L = window.LEVELS;
    return (L && L.length) ? L : [{ code: 'A1' }, { code: 'A2' }, { code: 'B1' }];
  }
  /* فصول متقراة (تراكمي): قصة خلصت = كل فصولها، قصة بدأت = آخر فصل وصل له */
  function chaptersDone() {
    var S = appS(), list = stories(), n = 0;
    for (var i = 0; i < list.length; i++) {
      var st = list[i], tot = (st.chapters || []).length;
      if (S.read && S.read[st.id]) n += tot;
      else if (S.pos && S.pos[st.id]) n += Math.min(tot, S.pos[st.id] || 0);
    }
    return n;
  }
  function storiesDone() {
    var S = appS(), list = stories(), n = 0;
    for (var i = 0; i < list.length; i++) { if (S.read && S.read[list[i].id]) n++; }
    return n;
  }
  function wordsDone() {
    var S = appS();
    return (S.words && typeof S.words === 'object') ? Object.keys(S.words).length : 0;
  }
  function quizzesDone() {
    var p = read(K_PRACT, null);
    return (p && p.stats && p.stats.quizzes) ? Number(p.stats.quizzes) || 0 : 0;
  }
  /* دقايق اليوم: المصدر الوحيد HK_GOAL (hk_time_v1 بالثواني)، وhk_daily_v1 ميرور */
  function goalSecondsToday() {
    try { if (window.HK_GOAL && HK_GOAL.seconds) { return Math.max(0, Number(HK_GOAL.seconds()) || 0); } } catch (e) {}
    return null;
  }
  function appMinutes(k) {
    var key = k || today();
    if (key === today()) { var s = goalSecondsToday(); if (s != null) return Math.floor(s / 60); }
    var d = read(K_DAILY, null);
    if (!d || d.date !== key) return 0;
    return Math.max(0, Number(d.minutes) || 0);
  }
  /* مستوى كامل = كل قصص المستوى اتقرت · بيرجع {done:[codes], b1:bool} */
  function levelsDone() {
    var S = appS(), list = stories(), byLevel = {}, i, st;
    for (i = 0; i < list.length; i++) {
      st = list[i];
      if (!byLevel[st.level]) byLevel[st.level] = { total: 0, read: 0 };
      byLevel[st.level].total++;
      if (S.read && S.read[st.id]) byLevel[st.level].read++;
    }
    var done = [], b1 = false;
    for (var c in byLevel) {
      if (byLevel[c].total && byLevel[c].read >= byLevel[c].total) done.push(c);
    }
    if (byLevel.B1 && byLevel.B1.total && byLevel.B1.read >= byLevel.B1.total) b1 = true;
    return { done: done, b1: b1, byLevel: byLevel };
  }

  /* ---------------- الهدف اليومي (hk_goal_v1) ----------------
     المصدر الأساسي شاشة الهدف الموجودة في الأونبوردنغ (hk_onb_v1.mins).
     الوحدة بتقراها وتنسخها في hk_goal_v1، وبتقدر تحوّل الهدف لفصول. */
  function goal() {
    var g = read(K_GOAL, null);
    if (g && (g.type === 'minutes' || g.type === 'chapters') && Number(g.value) > 0) {
      return { type: g.type, value: Number(g.value), src: g.src || 'user' };
    }
    var onb = read(K_ONB, null), d = read(K_DAILY, null);
    var mins = (onb && Number(onb.mins)) || (d && Number(d.goal)) || 20;
    var seed = { type: 'minutes', value: mins, src: 'onb', updated: today() };
    write(K_GOAL, seed);
    return { type: 'minutes', value: mins, src: 'onb' };
  }
  function setGoal(type, value, src) {
    var v = Math.max(1, Math.round(Number(value) || 1));
    if (type !== 'chapters') type = 'minutes';
    var g = { type: type, value: v, src: src || 'user', updated: today() };
    write(K_GOAL, g);
    syncDailyGoal(g);
    if (type === 'minutes' && src !== 'onb') {
      var onb = read(K_ONB, null);
      if (onb && typeof onb === 'object') { onb.mins = v; write(K_ONB, onb); }
    }
    saveState();
    return g;
  }
  /* خلي شريط الهدف القديم في celebrate.js يقرا نفس الرقم */
  function syncDailyGoal(g) {
    try {
      if (!window.CELEBRATE || !CELEBRATE.daily) return;
      if (g.type !== 'minutes') return;
      var info = CELEBRATE.dailyInfo ? CELEBRATE.dailyInfo() : null;
      if (info && Number(info.goal) === Number(g.value)) return;
      CELEBRATE.daily({ goal: g.value });
    } catch (e) {}
  }
  /* لو المستخدم غيّر الدقايق من شاشة الهدف القديمة، نتبعها */
  function pullOnbGoal() {
    var onb = read(K_ONB, null);
    if (!onb || !Number(onb.mins)) return false;
    var g = goal();
    /* هدف المستخدم المحفوظ في hk_goal_v1 هو الحاكم — قيمة onb القديمة ما تكتبش فوقه */
    if (g.src === 'user') return false;
    if (g.type !== 'minutes') return false;
    if (Number(g.value) === Number(onb.mins)) return false;
    write(K_GOAL, { type: 'minutes', value: Number(onb.mins), src: 'onb', updated: today() });
    return true;
  }

  /* ---------------- تسجيل النشاط (دلتا) ---------------- */
  function syncActivity() {
    if (!ST.since) ST.since = today();
    var L = logOf(today());
    var ch = chaptersDone(), w = wordsDone(), q = quizzesDone(), am = appMinutes();
    var sc = ST.seen || { chapters: 0, words: 0, quizzes: 0 };
    /* أول مرة: بناخد الوضع الحالي كخط أساس، عشان تقدمك القديم مايتحسبش «النهاردة» */
    if (ST.seenInit) {
      if (ch > sc.chapters) L.ch += (ch - sc.chapters);
      if (w > sc.words) L.w += (w - sc.words);
      if (q > sc.quizzes) L.q += (q - sc.quizzes);
    }
    if (am > L.am) L.am = am;
    ST.seen = { chapters: ch, words: w, quizzes: q };
    ST.seenInit = 1;
    saveState();
    return L;
  }

  /* ---------------- دقايق القراءة الحقيقية ----------------
     بنعدّ ثواني وإنت في شاشة القارئ (الصفحة ظاهرة ومفيش سكون).
     دقايق اليوم = الأكبر بين اللي عدّيناه ورقم التطبيق نفسه (مفيش جمع مكرر). */
  var RT = { sec: 0, last: 0 };
  function readerOpen() {
    var el = document.getElementById('s-read');
    if (el && el.className.indexOf('on') >= 0) return true;
    return window.current === 's-read';
  }
  function tickReading() {
    var now = Date.now(), active = (now - RT.last) < 90000;
    if (document.visibilityState === 'visible' && readerOpen() && active) {
      RT.sec += 5;
      if (RT.sec >= 60) {
        RT.sec -= 60;
        var L = logOf(today());
        L.m = (L.m || 0) + 1;
        saveState();
        if (UI && UI.open) paintDaily();
        paintCard();
      }
    }
  }
  function touchActive() { RT.last = Date.now(); }
  function minutesOf(k) {
    var key = k || today();
    if (key === today()) { var s = goalSecondsToday(); if (s != null) return Math.floor(s / 60); }
    var L = logOf(key);
    return Math.max(L.m || 0, L.am || 0);
  }

  /* ---------------- محرّك الستريك ----------------
     الرقم الحقيقي في hk_streak_v1 (نفس مفتاح celebrate.js) — بنكمله مش بنكرره.
     shadow = آخر حالة سليمة شفناها، عشان نقدر نرجّع الستريك بعد يوم فايت. */
  function streakRaw() {
    var s = read(K_STREAK, null) || {};
    return { n: Math.max(0, Number(s.n) || 0), last: String(s.last || '') };
  }
  function streakSet(n, last) {
    var v = { n: Math.max(0, Math.round(Number(n) || 0)), last: last || today() };
    write(K_STREAK, v);
    paintStreakDom();
    return v;
  }
  function paintStreakDom() {
    var n = streakRaw().n;
    var a = document.getElementById('streakN'); if (a) a.textContent = n;
    var b = document.getElementById('pStreak'); if (b) b.textContent = n;
  }
  function dayOffSet() {
    var o = read(K_DAYOFF, null) || {}, days = o.days || {}, out = {};
    for (var k in days) out[k] = 1;
    return out;
  }
  function missingDays(fromK, toK) {
    var out = [], k = shift(fromK, 1), guard = 0;
    while (diffDays(k, toK) > 0 && guard++ < 400) { out.push(k); k = shift(k, 1); }
    return out;
  }
  /* بيرجع {n, canRestore, missed, restoreN, note} */
  function streakCheck() {
    var st = streakRaw(), sh = ST.shadow || { n: 0, last: '' }, t = today();
    var out = { n: st.n, canRestore: false, missed: '', restoreN: 0, note: '' };
    if (!sh.last) { ST.shadow = { n: st.n, last: st.last || t }; saveState(); out.n = st.n; return out; }
    var gap = st.last ? diffDays(sh.last, st.last === t ? t : st.last) : 99;
    if (st.last === t) {
      if (sh.last === t) {
        if (st.n > sh.n) { ST.shadow = { n: st.n, last: t }; saveState(); }
      } else if (gap === 1) {
        var n1 = Math.max(st.n, sh.n + 1);
        streakSet(n1, t); ST.shadow = { n: n1, last: t }; saveState(); out.n = n1;
      } else if (gap > 1) {
        var miss = missingDays(sh.last, t), offs = dayOffSet(), allOff = miss.length > 0;
        for (var i = 0; i < miss.length; i++) { if (!offs[miss[i]]) allOff = false; }
        if (allOff) {
          var n2 = sh.n + 1;
          streakSet(n2, t); ST.shadow = { n: n2, last: t }; saveState();
          out.n = n2; out.note = 'protected';
        } else if (miss.length === 1 && !ST.restored && (Date.now() - parse(miss[0]).getTime()) <= 48 * 3600000) {
          out.canRestore = true; out.missed = miss[0]; out.restoreN = sh.n + 1;
        } else {
          ST.shadow = { n: st.n, last: st.last }; saveState();
        }
      } else {
        ST.shadow = { n: st.n, last: st.last }; saveState();
      }
    } else {
      /* لسه التطبيق ما لمسش النهاردة: الستريك حي لو آخر يوم إمبارح */
      var g2 = st.last ? diffDays(st.last, t) : 99;
      if (g2 <= 1) { if (st.n > sh.n) { ST.shadow = { n: st.n, last: st.last }; saveState(); } }
      else {
        var miss2 = missingDays(st.last, t), offs2 = dayOffSet(), ok2 = miss2.length > 0;
        for (var j = 0; j < miss2.length; j++) { if (!offs2[miss2[j]]) ok2 = false; }
        if (ok2) { var n3 = st.n + 1; streakSet(n3, t); ST.shadow = { n: n3, last: t }; saveState(); out.n = n3; out.note = 'protected'; }
      }
    }
    out.n = streakRaw().n;
    return out;
  }
  function restoreStreak() {
    var c = streakCheck();
    if (!c.canRestore) return false;
    streakSet(c.restoreN, today());
    ST.restored = (ST.restored || 0) + 1;
    ST.restoredOn = today();
    ST.restoredDays[c.missed] = 1;
    ST.shadow = { n: c.restoreN, last: today() };
    var L = logOf(c.missed); L.rs = 1;
    saveState();
    return true;
  }

  /* ---------------- الشارات (10) ---------------- */
  var BADGES = [
    { id: 'first_story', title: 'أول قصة', desc: 'خلصت أول قصة كاملة', test: function (x) { return x.stories >= 1; } },
    { id: 'streak_3', title: '3 أيام', desc: 'ستريك 3 أيام', test: function (x) { return x.streak >= 3; } },
    { id: 'streak_7', title: '7 أيام', desc: 'ستريك 7 أيام', test: function (x) { return x.streak >= 7; } },
    { id: 'words_50', title: '50 كلمة', desc: '50 كلمة في مكتبتك', test: function (x) { return x.words >= 50; } },
    { id: 'words_100', title: '100 كلمة', desc: '100 كلمة في مكتبتك', test: function (x) { return x.words >= 100; } },
    { id: 'level_first', title: 'مستوى كامل', desc: 'خلصت كل قصص مستوى', test: function (x) { return x.levels >= 1; } },
    { id: 'quiz_10', title: '10 كويزات', desc: 'خلصت 10 اختبارات', test: function (x) { return x.quizzes >= 10; } },
    { id: 'chapters_10', title: '10 فصول', desc: 'قرأت 10 فصول', test: function (x) { return x.chapters >= 10; } },
    { id: 'min_60', title: 'ساعة قراءة', desc: '60 دقيقة قراءة', test: function (x) { return x.minutes >= 60; } },
    { id: 'level_b1', title: 'B1 كامل', desc: 'كل قصص B1 اتقرت', test: function (x) { return x.b1; } }
  ];
  function flameIcon(sz) {
    return '<svg viewBox="0 0 24 24" width="' + sz + '" height="' + sz + '" aria-hidden="true" style="vertical-align:-2px">' +
      '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.5.7-2.7 1.6-3.8C9.4 9.6 10 8.6 10 7c1 .8 1.6 1.8 1.8 3 .4-1.2.4-3 .2-7z" fill="var(--warm)"/></svg>';
  }
  /* أيقونات SVG جوّه الكود — مفيش إيموجي ولا ملفات خارجية */
  function badgeIcon(id) {
    var d = {
      first_story: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v18H6.5A2.5 2.5 0 0 0 4 23z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v18h4.5A2.5 2.5 0 0 1 20 23z"/>',
      streak_3: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.5.7-2.7 1.6-3.8C9.4 9.6 10 8.6 10 7c1 .8 1.6 1.8 1.8 3 .4-1.2.4-3 .2-7z"/>',
      streak_7: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-1.5.7-2.7 1.6-3.8C9.4 9.6 10 8.6 10 7c1 .8 1.6 1.8 1.8 3 .4-1.2.4-3 .2-7z"/><path d="M12 13c1 1.4 1.6 2.2 1.6 3.3a1.6 1.6 0 0 1-3.2 0c0-1.1.6-1.9 1.6-3.3z"/>',
      words_50: '<path d="M4 4h4v16H4z"/><path d="M8 4h4v16H8z"/><path d="M12.6 4.6l3.6-.8 3.2 15.6-3.6.8z"/>',
      words_100: '<path d="M4 4h4v16H4z"/><path d="M8 4h4v16H8z"/><path d="M12.6 4.6l3.6-.8 3.2 15.6-3.6.8z"/><path d="M9 21h6"/>',
      level_first: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 22l5-2.6L17 22l-1.5-8.5"/>',
      quiz_10: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12.4l2.8 2.8L16 9.6"/>',
      chapters_10: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6"/><path d="M9 16h4"/>',
      min_60: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4.2l2.6 1.6"/><path d="M9 2h6"/>',
      level_b1: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/>'
    };
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (d[id] || '') + '</svg>';
  }
  function badgeStore() {
    var o = read(K_BADGES, null) || {};
    if (!o || typeof o !== 'object') o = {};
    if (!o.unlocked || typeof o.unlocked !== 'object') o.unlocked = {};
    return o;
  }
  function snapshot() {
    var lv = levelsDone();
    return {
      stories: storiesDone(), chapters: chaptersDone(), words: wordsDone(),
      quizzes: quizzesDone(), minutes: totalMinutes(), streak: streakRaw().n,
      levels: lv.done.length, b1: lv.b1
    };
  }
  function totalMinutes() {
    var t = 0, k;
    for (k in ST.log) { if (ST.log[k]) t += minutesOf(k); }
    return t;
  }
  /* بيرجع الشارات اللي اتفتحت دلوقتي (جديد) */
  function checkBadges(quiet) {
    var x = snapshot(), store = badgeStore(), fresh = [], i, b;
    for (i = 0; i < BADGES.length; i++) {
      b = BADGES[i];
      if (store.unlocked[b.id]) continue;
      var ok = false;
      try { ok = !!b.test(x); } catch (e) { ok = false; }
      if (!ok) continue;
      store.unlocked[b.id] = { ts: Date.now(), day: today() };
      fresh.push(b);
    }
    if (fresh.length) write(K_BADGES, store);
    if (fresh.length && !quiet) celebrateBadge(fresh[0]);
    return fresh;
  }
  function celebrateBadge(b) {
    /* ما نزعجش المستخدم وهو بيقرأ أو في تمرين — البوب أب كان بيطلع فوق القارئ
       وبيرجع تاني بعد ما يتقفل. بنأجّله لما يرجع لشاشة عادية. */
    try {
      var cur = window.current || '';
      if (cur === 's-read' || cur === 's-quiz' || cur === 's-ex' || cur === 's-cards' || cur === 's-intro') {
        setTimeout(function () {
          try {
            var c2 = window.current || '';
            if (c2 !== 's-read' && c2 !== 's-quiz' && c2 !== 's-ex' && c2 !== 's-cards' && c2 !== 's-intro') celebrateBadge(b);
          } catch (e) {}
        }, 4000);
        return;
      }
    } catch (e) {}
    try {
      if (window.CELEBRATE && CELEBRATE.done) {
        CELEBRATE.done({ message: 'فتحت شارة: ' + b.title, sub: b.desc + ' · افتح «تقدمي» تشوف كل الشارات', xp: 0 });
        return;
      }
    } catch (e) {}
    toast('فتحت شارة: ' + b.title);
  }

  /* ---------------- تجميع الأرقام ---------------- */
  function dayStat(k) {
    var L = logOf(k);
    return { ch: L.ch || 0, w: L.w || 0, q: L.q || 0, min: minutesOf(k), off: !!dayOffSet()[k], rs: !!L.rs };
  }
  /* نسبة اليوم مقابل الهدف */
  function dayPct(k) {
    var g = goal(), s = dayStat(k), have = (g.type === 'chapters') ? s.ch : s.min;
    var pct = g.value ? Math.round(have / g.value * 100) : 0;
    return { have: have, goal: g.value, type: g.type, pct: Math.min(100, Math.max(0, pct)), left: Math.max(0, g.value - have) };
  }
  function dayDone(k) { return dayPct(k).pct >= 100; }
  /* الأسبوع: من السبت · بنحسب الأيام اللي عدّت بس */
  function weekStat(anchor) {
    var start = weekStart(anchor || today()), days = [], i, sum = 0, met = 0, g = goal();
    var elapsed = diffDays(start, today()) + 1;
    if (elapsed < 1) elapsed = 1;
    if (elapsed > 7) elapsed = 7;
    for (i = 0; i < 7; i++) {
      var k = shift(start, i), s = dayStat(k), p = dayPct(k);
      var inWeek = i < elapsed;
      days.push({ k: k, ch: s.ch, min: s.min, w: s.w, pct: p.pct, met: p.pct >= 100, future: !inWeek, off: s.off });
      if (inWeek) { sum += Math.min(p.pct, 100); if (p.pct >= 100) met++; }
    }
    return { start: start, days: days, pct: Math.round(sum / (elapsed * 100) * 100), met: met, elapsed: elapsed, goal: g };
  }
  /* الشهر: أيام فيها نشاط / أيام فايتة / أيام راحة / قبل تثبيت الوحدة */
  function monthStat(y, m) {
    var total = new Date(y, m + 1, 0).getDate(), out = [], i, offs = dayOffSet();
    var t = today(), since = ST.since || t;
    for (i = 1; i <= total; i++) {
      var k = y + '-' + p2(m + 1) + '-' + p2(i), s = dayStat(k), p = dayPct(k);
      var state;
      if (diffDays(t, k) > 0) state = 'future';
      else if (s.off) state = 'off';
      else if (p.pct >= 100) state = 'done';
      else if (s.ch || s.w || s.min || s.q || s.rs) state = 'some';
      else if (diffDays(since, k) >= 0 && diffDays(k, t) >= 0) state = 'miss';
      else state = 'old';
      out.push({ k: k, n: i, state: state, pct: p.pct, ch: s.ch, min: s.min, wd: weekIndex(k) });
    }
    return out;
  }
  function monthTally(y, m) {
    var a = monthStat(y, m), r = { done: 0, some: 0, miss: 0, off: 0 };
    for (var i = 0; i < a.length; i++) {
      if (a[i].state === 'done') r.done++;
      else if (a[i].state === 'some') r.some++;
      else if (a[i].state === 'miss') r.miss++;
      else if (a[i].state === 'off') r.off++;
    }
    return r;
  }

  /* ---------------- CSS ---------------- */
  var C = { bg: 'var(--ink-3)', card: 'var(--ink-3)', card2: 'var(--ink-3)', line: 'var(--ink-3)',
    text: 'var(--ink)', soft: 'var(--ink-2)', green: 'var(--ok)', greenD: 'var(--ink-3)',
    gold: 'var(--warm)', goldD: 'var(--warm)', fox: 'var(--warm)', red: 'var(--bad)', blue: 'var(--brand)' };
  var CSS = '' +
    '.hkd-card{margin:0 16px 12px;background:' + C.card + ';border:1px solid ' + C.line + ';border-radius:18px;' +
      'padding:12px;display:flex;align-items:center;gap:12px;direction:rtl;color:' + C.text + ';font-family:inherit}' +
    '.hkd-ring{position:relative;width:64px;height:64px;flex:0 0 64px;border-radius:50%;' +
      'background:conic-gradient(' + C.green + ' calc(var(--p,0) * 1%), var(--surface-2) 0);display:flex;align-items:center;justify-content:center}' +
    '.hkd-ring:after{content:"";position:absolute;inset:7px;border-radius:50%;background:' + C.card + '}' +
    '.hkd-ring b{position:relative;z-index:1;font-size:15px;font-weight:800;color:' + C.text + ';direction:ltr}' +
    '.hkd-ring.gold{background:conic-gradient(' + C.gold + ' calc(var(--p,0) * 1%), var(--surface-2) 0)}' +
    '.hkd-cmain{flex:1 1 auto;min-width:0;padding-inline-end:8px}' +
    '.hkd-ct{font-size:13px;font-weight:800;display:flex;align-items:center;gap:6px}' +
    '.hkd-cs{font-size:11.5px;color:' + C.soft + ';margin-top:3px;overflow-wrap:anywhere;line-height:1.35}' +
    '.hkd-dots{display:flex;gap:4px;margin-top:7px}' +
    '.hkd-dots i{width:14px;height:6px;border-radius:3px;background:var(--surface-2);display:block}' +
    '.hkd-dots i.on{background:' + C.green + '}' +
    '.hkd-dots i.some{background:' + C.gold + '}' +
    '.hkd-dots i.off{background:' + C.blue + '}' +
    '@media (max-width:360px){.hkd-card{gap:8px;padding:10px}.hkd-ring{width:56px;height:56px;flex-basis:56px}.hkd-go{padding:7px 8px;font-size:11.5px}}' +
    '.hkd-go{flex:0 0 auto;background:' + C.card2 + ';border:1px solid ' + C.line + ';color:' + C.text + ';' +
      'border-radius:12px;padding:8px 10px;font:800 12px/1 inherit;font-family:inherit;cursor:pointer}' +
    '.hkd-fire{display:inline-flex;align-items:center;gap:4px;background:var(--surface);border:1px solid ' + C.goldD + ';' +
      'color:' + C.gold + ';border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800}' +
    /* ---- overlay ---- */
    '.hkd-bg{position:fixed;inset:0;background:var(--line-2);z-index:9990;display:none}' +
    '.hkd-bg.on{display:block}' +
    '.hkd-sheet{position:fixed;inset:0;z-index:9991;display:none;flex-direction:column;direction:rtl;' +
      'background:' + C.bg + ';color:' + C.text + ';font-family:inherit}' +
    '.hkd-sheet.on{display:flex}' +
    '.hkd-head{display:flex;align-items:center;gap:10px;padding:14px 16px 10px;border-bottom:1px solid ' + C.line + ';' +
      'width:100%;max-width:540px;margin:0 auto}' +
    '.hkd-head h2{font-size:17px;font-weight:800;flex:1;margin:0}' +
    '.hkd-x{width:34px;height:34px;border-radius:10px;background:' + C.card + ';border:1px solid ' + C.line + ';' +
      'color:' + C.text + ';font-size:16px;cursor:pointer;font-family:inherit}' +
    '.hkd-tabs{display:flex;gap:8px;padding:10px 16px 0;width:100%;max-width:540px;margin:0 auto}' +
    '.hkd-tabs button{flex:1;background:' + C.card + ';border:1px solid ' + C.line + ';color:' + C.soft + ';' +
      'border-radius:12px;padding:9px 0;font:800 13px/1 inherit;font-family:inherit;cursor:pointer}' +
    '.hkd-tabs button.on{background:' + C.card2 + ';border-color:' + C.green + ';color:' + C.text + '}' +
    '.hkd-body{flex:1;overflow-y:auto;padding:14px 16px calc(28px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch;' +
      'width:100%;max-width:540px;margin:0 auto}' +
    '.hkd-sec{background:' + C.card + ';border:1px solid ' + C.line + ';border-radius:16px;padding:14px;margin-bottom:12px}' +
    '.hkd-sec h3{font-size:13px;font-weight:800;margin:0 0 10px;color:' + C.text + '}' +
    '.hkd-sec h3 span{color:' + C.soft + ';font-weight:600;font-size:11.5px}' +
    /* ring big */
    '.hkd-big{display:flex;flex-direction:column;align-items:center;gap:8px;padding:6px 0 2px}' +
    '.hkd-bigring{position:relative;width:150px;height:150px;border-radius:50%;' +
      'background:conic-gradient(' + C.green + ' calc(var(--p,0) * 1%), var(--surface-2) 0);display:flex;align-items:center;justify-content:center}' +
    '.hkd-bigring:after{content:"";position:absolute;inset:13px;border-radius:50%!important;background:' + C.card + '}' +
    /* الحلقة الكبيرة كانت بتطلع مربع لأن border-radius كان بيتغلب من ستايل تاني */
    /* ستايل التوكِنز [class*="hkd-"] بيغلب border-radius، فبنرفع الأولوية */
    'html body .hkd-bigring{border-radius:50%!important;overflow:hidden}' +
    'html body .hkd-bigring:after{border-radius:50%!important}' +
    'html body .hkd-bin{background:transparent!important;border-radius:50%!important}' +
    '.hkd-bin{position:relative;z-index:1;text-align:center;line-height:1.15;background:transparent!important;border-radius:50%!important}' +
    '.hkd-bin b{display:block;font-size:30px;font-weight:800;direction:ltr}' +
    '.hkd-bin span{font-size:11px;color:' + C.soft + '}' +
    '.hkd-left{font-size:13.5px;font-weight:800}' +
    '.hkd-left.done{color:' + C.green + '}' +
    '.hkd-sub{font-size:11.5px;color:' + C.soft + ';text-align:center}' +
    /* stat chips */
    '.hkd-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}' +
    '.hkd-chip{flex:1 1 30%;background:' + C.card2 + ';border:1px solid ' + C.line + ';border-radius:12px;padding:9px 10px}' +
    '.hkd-chip b{display:block;font-size:17px;font-weight:800;direction:ltr;text-align:right}' +
    '.hkd-chip span{font-size:11px;color:' + C.soft + '}' +
    /* 7 day bars */
    '.hkd-week{display:flex;gap:6px;align-items:flex-end;height:96px;margin-top:6px}' +
    '.hkd-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;height:100%;justify-content:flex-end}' +
    '.hkd-bar{width:100%;max-width:26px;border-radius:6px 6px 3px 3px;background:var(--surface-2);min-height:4px;position:relative;transition:height .3s}' +
    '.hkd-bar.on{background:' + C.green + '}' +
    '.hkd-bar.some{background:' + C.gold + '}' +
    '.hkd-bar.off{background:' + C.blue + '}' +
    '.hkd-col small{font-size:10px;color:' + C.soft + '}' +
    '.hkd-col.today small{color:' + C.green + ';font-weight:800}' +
    /* week grid */
    '.hkd-wrow{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--line-2)}' +
    '.hkd-wrow:last-child{border-bottom:0}' +
    '.hkd-wrow .d{width:52px;font-size:12px;color:' + C.soft + '}' +
    '.hkd-wrow .t{flex:1;height:9px;border-radius:999px;background:var(--surface-2);overflow:hidden}' +
    '.hkd-wrow .t i{display:block;height:100%;border-radius:999px;background:' + C.green + '}' +
    '.hkd-wrow .t i.part{background:' + C.gold + '}' +
    '.hkd-wrow .v{width:44px;text-align:left;font-size:11px;color:' + C.soft + ';direction:ltr}' +
    /* calendar */
    '.hkd-calhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}' +
    '.hkd-calhead b{font-size:14px}' +
    '.hkd-nav{width:30px;height:30px;border-radius:9px;background:' + C.card2 + ';border:1px solid ' + C.line + ';' +
      'color:' + C.text + ';font-size:15px;cursor:pointer;font-family:inherit}' +
    '.hkd-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}' +
    '.hkd-cal .wd{font-size:10.5px;color:' + C.soft + ';text-align:center;padding-bottom:2px}' +
    '.hkd-cal .d{aspect-ratio:1/1;border-radius:9px;background:' + C.card2 + ';border:1px solid transparent;' +
      'display:flex;align-items:center;justify-content:center;font-size:12px;color:' + C.soft + ';position:relative}' +
    '.hkd-cal .d.done{background:' + C.green + ';color:var(--on-brand);font-weight:800}' +
    '.hkd-cal .d.some{background:var(--surface-3);color:var(--ok-l);font-weight:800;border-color:' + C.greenD + '}' +
    '.hkd-cal .d.miss{background:var(--surface-2);color:var(--bad);border-color:var(--line)}' +
    '.hkd-cal .d.off{background:var(--surface-2);color:var(--brand);border-color:var(--line)}' +
    '.hkd-cal .d.future{opacity:.35}' +
    '.hkd-cal .d.old{opacity:.55}' +
    '.hkd-cal .d.today{outline:2px solid ' + C.gold + ';outline-offset:1px}' +
    '.hkd-cal .d.empty{background:none}' +
    '.hkd-legend{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;font-size:10.5px;color:' + C.soft + '}' +
    '.hkd-legend i{width:9px;height:9px;border-radius:3px;display:inline-block;margin-left:4px}' +
    /* badges */
    '.hkd-badges{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}' +
    '.hkd-badge{background:' + C.card2 + ';border:1px solid ' + C.line + ';border-radius:14px;padding:9px 4px;text-align:center}' +
    '.hkd-badge.on{border-color:' + C.goldD + ';background:var(--surface)}' +
    '.hkd-badge .ic{height:24px;display:flex;align-items:center;justify-content:center;color:' + C.soft + ';opacity:.6}' +
    '.hkd-badge.on .ic{color:' + C.gold + ';opacity:1}' +
    '.hkd-badge .nm{font-size:11px;font-weight:800;margin-top:3px;line-height:1.25;color:' + C.text + '}' +
    '.hkd-badge .pr{font-size:11px;font-weight:700;color:' + C.soft + ';margin-top:2px;direction:ltr}' +
    /* day off */
    '.hkd-offrow{display:flex;gap:6px;flex-wrap:wrap}' +
    '.hkd-offrow button{background:' + C.card2 + ';border:1px solid ' + C.line + ';color:' + C.text + ';border-radius:11px;' +
      'padding:8px 10px;font:800 11.5px/1.2 inherit;font-family:inherit;cursor:pointer;text-align:center;min-width:56px}' +
    '.hkd-offrow button.on{background:var(--surface-2);border-color:' + C.blue + ';color:var(--brand)}' +
    '.hkd-goalrow button.on{background:' + C.card2 + ';border-color:' + C.green + ';color:' + C.text + '}' +
    '.hkd-note{font-size:11px;color:' + C.soft + ';margin-top:8px;line-height:1.6}' +
    '.hkd-btn{width:100%;background:' + C.green + ';color:var(--on-brand);border:0;border-radius:13px;padding:12px;' +
      'font:800 14px/1 inherit;font-family:inherit;cursor:pointer;margin-top:10px}' +
    '.hkd-btn.gold{background:' + C.gold + '}' +
    '.hkd-btn.ghost{background:' + C.card2 + ';color:' + C.text + ';border:1px solid ' + C.line + '}' +
    '.hkd-alert{background:var(--surface);border:1px solid ' + C.goldD + ';border-radius:14px;padding:12px;margin-bottom:12px}' +
    '.hkd-alert b{color:' + C.gold + ';font-size:13px;display:block;margin-bottom:4px}' +
    '.hkd-alert p{font-size:11.5px;color:' + C.text + ';line-height:1.6;margin:0 0 2px}' +
    '@media(max-width:360px){.hkd-badges{grid-template-columns:repeat(4,1fr)}}';

  function mountCSS() {
    if (document.getElementById('hkd-css')) return;
    var s = document.createElement('style');
    s.id = 'hkd-css';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------------- أدوات واجهة ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function toast(m) {
    try { if (typeof window.toast === 'function') { window.toast(m); return; } } catch (e) {}
    var d = document.getElementById('hkdToast');
    if (!d) {
      d = document.createElement('div');
      d.id = 'hkdToast';
      d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:9995;background:' +
        C.card2 + ';border:1px solid ' + C.line + ';color:' + C.text + ';padding:10px 16px;border-radius:12px;' +
        'font:700 12.5px/1.3 Cairo,system-ui,sans-serif;direction:rtl;max-width:86vw;text-align:center';
      document.body.appendChild(d);
    }
    d.textContent = m;
    d.style.display = 'block';
    clearTimeout(d._t);
    d._t = setTimeout(function () { d.style.display = 'none'; }, 1900);
  }
  function chAr(n) {
    n = Math.round(n || 0);
    if (n === 1) return 'فصل';
    if (n === 2) return 'فصلين';
    if (n >= 3 && n <= 10) return n + ' فصول';
    return n + ' فصل';
  }
  function minsAr(n) {
    n = Math.round(n || 0);
    if (n === 1) return 'دقيقة';
    if (n === 2) return 'دقيقتين';
    if (n >= 3 && n <= 10) return n + ' دقايق';
    return n + ' دقيقة';
  }
  function fmtMin(m) {
    m = Math.round(m || 0);
    if (m < 60) return m + ' دقيقة';
    var h = Math.floor(m / 60), r = m % 60;
    return h + ' ساعة' + (r ? ' و' + r + ' دقيقة' : '');
  }
  function prettyDay(k) {
    var d = parse(k);
    return d.getDate() + ' ' + AR_MONTH[d.getMonth()];
  }
  function enUI() {
    try {
      if (document.body && document.body.classList.contains('hk-en')) return true;
      return String(localStorage.getItem('hk_lang_v1') || '').toLowerCase() === 'en';
    } catch (e) { return false; }
  }
  function durAr(n) {
    n = Math.round(n || 0);
    if (enUI()) return n + ' min';
    if (n === 1) return 'دقيقة';
    if (n === 2) return 'دقيقتين';
    if (n >= 3 && n <= 10) return n + ' دقائق';
    return n + ' دقيقة';
  }
  function goalLabel(g) {
    if (g.type === 'chapters') return enUI() ? (g.value + ' chapters') : (g.value + ' فصول');
    return durAr(g.value);
  }
  /* سطر كارت هدف اليوم: الرقم مش بيتكرر، والجمع صح */
  function cardLine(p, g) {
    if (p.left <= 0) return 'خلصت هدف اليوم ✓';
    var total = g.type === 'chapters' ? chAr(g.value) : durAr(g.value);
    /* العنوان فوقه بيقول «هدف اليوم» — مش بنكررها هنا */
    if (Math.round(p.left) === Math.round(g.value)) return total;
    var left = p.type === 'chapters' ? chAr(p.left) : durAr(p.left);
    return 'باقي ' + left + ' من ' + total + ' · مفيش قلوب ولا حجب — تقدر تكمّل في أي وقت';
  }
  function leftLabel(p) {
    if (p.left <= 0) return 'خلصت هدف اليوم ✓';
    if (p.type === 'chapters') return 'باقي ' + chAr(p.left);
    return 'باقي ' + minsAr(p.left);
  }

  /* ---------------- الكارت داخل الرئيسية ---------------- */
  var CARDS = [];
  function cardHosts() {
    var out = [], p = document.querySelector('#s-path .pathwrap');
    if (p) out.push({ host: p, ref: (p.querySelector('.unitbanner') || {}).nextSibling || p.firstChild });
    var h = document.querySelector('#s-levels .wrap');
    if (h) out.push({ host: h, ref: h.firstChild });
    return out;
  }
  function buildCard() {
    mountCSS();
    var live = 0, i;
    for (i = 0; i < CARDS.length; i++) { if (CARDS[i] && CARDS[i].parentNode) live++; }
    if (live) return CARDS[0];
    CARDS = [];
    var hosts = cardHosts();
    for (i = 0; i < hosts.length; i++) {
      var el = document.createElement('div');
      el.className = 'hkd-card';
      el.setAttribute('data-hkd', '1');
      hosts[i].host.insertBefore(el, hosts[i].ref);
      CARDS.push(el);
    }
    paintCard();
    return CARDS[0] || null;
  }
  function paintCard() {
    if (!CARDS.length) return;
    var p = dayPct(), s = dayStat(), g = goal(), n = streakRaw().n, i, dots = '';
    for (i = 6; i >= 0; i--) {
      var k = shift(today(), -i), d = dayStat(k), pp = dayPct(k);
      var cls = pp.pct >= 100 ? 'on' : ((d.ch || d.w || d.min) ? 'some' : (d.off ? 'off' : ''));
      dots += '<i class="' + cls + '"></i>';
    }
    var html =
      '<div class="hkd-ring' + (p.pct >= 100 ? ' gold' : '') + '" style="--p:' + p.pct + '"><b>' + p.pct + '%</b></div>' +
      '<div class="hkd-cmain">' +
        '<div class="hkd-ct">هدف اليوم' +
          (n ? '<span class="hkd-fire">' + flameIcon(13) + n + '</span>' : '') + '</div>' +
        '<div class="hkd-cs">' + esc(cardLine(p, g)) + '</div>' +
        '<div class="hkd-dots">' + dots + '</div>' +
      '</div>' +
      '<button class="hkd-go" type="button">التقدم</button>';
    for (i = 0; i < CARDS.length; i++) {
      if (!CARDS[i] || !CARDS[i].parentNode) continue;
      CARDS[i].innerHTML = html;
      var b = CARDS[i].querySelector('.hkd-go');
      if (b) b.onclick = open;
    }
  }

  /* ---------------- الشيت الكامل ---------------- */
  var UI = null;
  function shell() {
    if (UI) return UI;
    mountCSS();
    var bg = document.createElement('div');
    bg.className = 'hkd-bg'; bg.id = 'hkdBg';
    bg.addEventListener('click', close);

    var sheet = document.createElement('div');
    sheet.className = 'hkd-sheet'; sheet.id = 'hkdSheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.innerHTML =
      '<div class="hkd-head"><h2>تقدمي</h2><button class="hkd-x" id="hkdX" type="button" aria-label="إغلاق">✕</button></div>' +
      '<div class="hkd-tabs" id="hkdTabs">' +
        '<button type="button" data-t="day" class="on">يومي</button>' +
        '<button type="button" data-t="week">أسبوعي</button>' +
        '<button type="button" data-t="month">شهري</button>' +
      '</div>' +
      '<div class="hkd-body" id="hkdBody">' +
        '<div id="hkdTab"></div>' +
        '<div id="hkdBadgeSec"></div>' +
        '<div id="hkdOffSec"></div>' +
      '</div>';

    document.body.appendChild(bg);
    document.body.appendChild(sheet);
    sheet.querySelector('#hkdX').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var tabs = sheet.querySelector('#hkdTabs');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button[data-t]') : null;
      if (!b) return;
      setTab(b.getAttribute('data-t'));
    });
    UI = { bg: bg, sheet: sheet, body: sheet.querySelector('#hkdBody'),
      tab: sheet.querySelector('#hkdTab'), badges: sheet.querySelector('#hkdBadgeSec'),
      off: sheet.querySelector('#hkdOffSec'), name: 'day', open: false,
      month: { y: new Date().getFullYear(), m: new Date().getMonth() } };
    return UI;
  }
  function setTab(t) {
    if (!UI) return;
    UI.name = t || 'day';
    var bs = UI.sheet.querySelectorAll('#hkdTabs button');
    for (var i = 0; i < bs.length; i++) bs[i].className = (bs[i].getAttribute('data-t') === UI.name) ? 'on' : '';
    render();
  }
  function open() {
    var u = shell();
    syncActivity(); pullOnbGoal();
    u.open = true;
    u.bg.classList.add('on');
    u.sheet.classList.add('on');
    document.body.style.overflow = 'hidden';
    render();
  }
  function close() {
    if (!UI) return;
    UI.open = false;
    UI.bg.classList.remove('on');
    UI.sheet.classList.remove('on');
    document.body.style.overflow = '';
    paintCard();
  }
  function render() {
    if (!UI) return;
    if (UI.name === 'week') paintWeek(); else if (UI.name === 'month') paintMonth(); else paintDaily();
    paintBadgesSec();
    paintOffSec();
  }

  /* ---------------- تاب يومي ---------------- */
  function paintDaily() {
    if (!UI || UI.name !== 'day') return;
    var p = dayPct(), s = dayStat(), g = goal(), n = streakRaw().n, chk = streakCheck();
    var h = '';
    if (chk.canRestore) {
      h += '<div class="hkd-alert"><b>الستريك بتاعك اتكسر امبارح</b>' +
        '<p>فاتك يوم واحد (' + esc(prettyDay(chk.missed)) + ') وعدّى أقل من 48 ساعة. تقدر ترجّعه مرة واحدة مجانًا وترجع لـ ' +
        chk.restoreN + ' يوم.</p>' +
        '<button class="hkd-btn gold" id="hkdRestore" type="button">رجّع الستريك (' + chk.restoreN + ' يوم)</button></div>';
    }
    h += '<div class="hkd-sec">' +
      '<div class="hkd-big">' +
        '<div class="hkd-bigring" style="--p:' + p.pct + '"><div class="hkd-bin"><b>' + p.pct + '%</b><span>من هدف اليوم</span></div></div>' +
        '<div class="hkd-left' + (p.left <= 0 ? ' done' : '') + '">' + esc(leftLabel(p)) + '</div>' +
        '<div class="hkd-sub">' + esc(p.have + ' من ' + (p.type === 'chapters' ? (g.value + ' فصل') : durAr(g.value))) + '</div>' +
      '</div>' +
      '<div class="hkd-chips">' +
        '<div class="hkd-chip"><b>' + s.min + '</b><span>دقيقة قراءة</span></div>' +
        '<div class="hkd-chip"><b>' + s.ch + '</b><span>فصل النهاردة</span></div>' +
        '<div class="hkd-chip"><b>' + s.w + '</b><span>كلمة جديدة</span></div>' +
        '<div class="hkd-chip"><b>' + s.q + '</b><span>كويز</span></div>' +
        '<div class="hkd-chip"><b>ستريك</b><span>' + dayWord(n) + '</span></div>' +
      '</div>' +
    '</div>';
    /* 7 أيام */
    var bars = '', i, mx = 1;
    for (i = 6; i >= 0; i--) { var pp = dayPct(shift(today(), -i)); if (pp.have > mx) mx = pp.have; }
    for (i = 6; i >= 0; i--) {
      var k = shift(today(), -i), d = dayStat(k), pp2 = dayPct(k);
      var hh = Math.max(4, Math.round((pp2.have / mx) * 74));
      var cls = pp2.pct >= 100 ? 'on' : ((d.ch || d.w || d.min) ? 'some' : (d.off ? 'off' : ''));
      bars += '<div class="hkd-col' + (i === 0 ? ' today' : '') + '">' +
        '<div class="hkd-bar ' + cls + '" style="height:' + hh + 'px"></div>' +
        '<small>' + AR_LETTER[weekIndex(k)] + '</small></div>';
    }
    h += '<div class="hkd-sec"><h3>آخر 7 أيام <span>' + (g.type === 'chapters' ? 'فصول في اليوم' : 'دقايق في اليوم') + '</span></h3>' +
      '<div class="hkd-week">' + bars + '</div></div>';
    /* الهدف */
    var mins = [5, 10, 15, 20, 30], chs = [1, 2, 3], chips = '', j;
    for (j = 0; j < mins.length; j++) {
      chips += '<button type="button" data-goal="m' + mins[j] + '" class="' + ((g.type === 'minutes' && g.value === mins[j]) ? 'on' : '') + '">' + mins[j] + ' د</button>';
    }
    for (j = 0; j < chs.length; j++) {
      chips += '<button type="button" data-goal="c' + chs[j] + '" class="' + ((g.type === 'chapters' && g.value === chs[j]) ? 'on' : '') + '">' + chs[j] + ' فصل</button>';
    }
    h += '<div class="hkd-sec"><h3>هدف اليوم <span>بيتحدد من شاشة الهدف، وتقدر تغيّره من هنا</span></h3>' +
      '<div class="hkd-offrow hkd-goalrow" id="hkdGoalRow">' + chips + '</div>' +
      '<div class="hkd-note">الهدف محفوظ في <bdi dir="ltr">hk_goal_v1</bdi> — والدقايق بتتزامن مع شاشة الهدف الأصلية.</div></div>';
    UI.tab.innerHTML = h;

    var r = document.getElementById('hkdRestore');
    if (r) r.onclick = function () {
      if (restoreStreak()) { toast('رجّعنا الستريك 🔥 ' + streakRaw().n + ' يوم'); render(); paintCard(); }
    };
    var gr = document.getElementById('hkdGoalRow');
    if (gr) gr.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('button[data-goal]') : null;
      if (!b) return;
      var v = b.getAttribute('data-goal');
      if (v.charAt(0) === 'm') setGoal('minutes', +v.slice(1)); else setGoal('chapters', +v.slice(1));
      render(); paintCard(); toast('الهدف بقى ' + goalLabel(goal()));
    };
  }

  /* ---------------- تاب أسبوعي ---------------- */
  function paintWeek() {
    if (!UI) return;
    var w = weekStat(), g = w.goal, rows = '', i;
    for (i = 0; i < 7; i++) {
      var d = w.days[i], pctW = Math.min(100, d.pct);
      var val = d.future ? '—' : ((g.type === 'chapters' ? d.ch + ' فصل' : d.min + ' د'));
      rows += '<div class="hkd-wrow">' +
        '<div class="d">' + AR_WEEK[i] + '</div>' +
        '<div class="t"><i class="' + (pctW >= 100 ? '' : 'part') + '" style="width:' + pctW + '%"></i></div>' +
        '<div class="v">' + val + '</div></div>';
    }
    var chs = 0, wds = 0;
    for (i = 0; i < w.days.length; i++) { chs += w.days[i].ch; wds += w.days[i].w; }
    var h = '<div class="hkd-sec">' +
      '<div class="hkd-big">' +
        '<div class="hkd-bigring" style="--p:' + w.pct + '"><div class="hkd-bin"><b>' + w.pct + '%</b><span>إنجاز الأسبوع</span></div></div>' +
        '<div class="hkd-left' + (w.pct >= 100 ? ' done' : '') + '">' +
          (w.met ? w.met + ' يوم هدف مكتمل' : 'لسه مفيش يوم هدف مكتمل') + '</div>' +
        '<div class="hkd-sub">' + w.elapsed + ' من 7 أيام · الهدف ' + esc(goalLabel(g)) + '</div>' +
      '</div>' +
      '<div class="hkd-chips">' +
        '<div class="hkd-chip"><b>' + w.met + '/' + w.elapsed + '</b><span>أيام حققت الهدف</span></div>' +
        '<div class="hkd-chip"><b>' + chs + '</b><span>فصل الأسبوع</span></div>' +
        '<div class="hkd-chip"><b>' + wds + '</b><span>كلمة الأسبوع</span></div>' +
        '<div class="hkd-chip"><b>ستريك</b><span>' + dayWord(streakRaw().n) + '</span></div>' +
      '</div></div>' +
      '<div class="hkd-sec"><h3>يوم بيوم <span>من السبت</span></h3>' + rows + '</div>';
    UI.tab.innerHTML = h;
  }

  /* ---------------- تاب شهري ---------------- */
  function paintMonth() {
    if (!UI) return;
    var y = UI.month.y, m = UI.month.m, list = monthStat(y, m), tal = monthTally(y, m);
    var first = y + '-' + p2(m + 1) + '-01', offset = weekIndex(first), cells = '', i;
    for (i = 0; i < offset; i++) cells += '<div class="d empty"></div>';
    for (i = 0; i < list.length; i++) {
      var d = list[i], cls = 'd ' + d.state + (d.k === today() ? ' today' : '');
      cells += '<div class="' + cls + '" title="' + d.k + '">' + d.n + '</div>';
    }
    var wd = '';
    for (i = 0; i < 7; i++) wd += '<div class="wd">' + AR_LETTER[i] + '</div>';
    var h = '<div class="hkd-sec">' +
      '<div class="hkd-calhead">' +
        '<button class="hkd-nav" type="button" id="hkdPrev" aria-label="الشهر اللي فات">›</button>' +
        '<b>' + AR_MONTH[m] + ' ' + y + '</b>' +
        '<button class="hkd-nav" type="button" id="hkdNext" aria-label="الشهر اللي جاي">‹</button>' +
      '</div>' +
      '<div class="hkd-cal">' + wd + cells + '</div>' +
      '<div class="hkd-legend">' +
        '<span><i style="background:' + C.green + '"></i>هدف مكتمل ' + tal.done + '</span>' +
        '<span><i style="background:var(--surface-3)"></i>فيه نشاط ' + tal.some + '</span>' +
        '<span><i style="background:var(--surface-3)"></i>فات ' + tal.miss + '</span>' +
        '<span><i style="background:var(--surface-3)"></i>راحة ' + tal.off + '</span>' +
      '</div>' +
      '<div class="hkd-note">' + (tal.done + tal.some) + ' يوم فيهم نشاط الشهر ده · الأيام الرمادية قبل ما الوحدة تتثبت مش محسوبة عليك.</div>' +
    '</div>' +
    '<div class="hkd-sec"><h3>الستريك</h3>' +
      '<div class="hkd-chips">' +
        '<div class="hkd-chip"><b>ستريك</b><span>' + dayWord(streakRaw().n) + '</span></div>' +
        '<div class="hkd-chip"><b>' + (ST.restored || 0) + '</b><span>مرات الاسترجاع</span></div>' +
      '</div>' +
      '<div class="hkd-note">الستريك بيحميه يوم الراحة اللي بتحجزه، أو استرجاع مرة واحدة مجانًا لو فات يوم واحد خلال 48 ساعة.</div>' +
    '</div>';
    UI.tab.innerHTML = h;
    var pv = document.getElementById('hkdPrev'), nx = document.getElementById('hkdNext');
    if (pv) pv.onclick = function () { stepMonth(-1); };
    if (nx) nx.onclick = function () { stepMonth(1); };
  }
  function stepMonth(d) {
    if (!UI) return;
    var m = UI.month.m + d, y = UI.month.y;
    if (m < 0) { m = 11; y--; } else if (m > 11) { m = 0; y++; }
    UI.month = { y: y, m: m };
    paintMonth();
  }

  /* ---------------- الشارات ---------------- */
  function badgeProgress(id, x) {
    switch (id) {
      case 'first_story': return x.stories + '/1';
      case 'streak_3': return x.streak + '/3';
      case 'streak_7': return x.streak + '/7';
      case 'words_50': return x.words + '/50';
      case 'words_100': return x.words + '/100';
      case 'level_first': return x.levels + '/1';
      case 'quiz_10': return x.quizzes + '/10';
      case 'chapters_10': return x.chapters + '/10';
      case 'min_60': return x.minutes + '/60';
      case 'level_b1': return x.b1 ? '✓' : '—';
    }
    return '';
  }
  function paintBadgesSec() {
    if (!UI) return;
    var store = badgeStore(), x = snapshot(), got = 0, cells = '', i;
    for (i = 0; i < BADGES.length; i++) {
      var b = BADGES[i], on = !!store.unlocked[b.id];
      if (on) got++;
      cells += '<div class="hkd-badge' + (on ? ' on' : '') + '" title="' + esc(b.title + ' — ' + b.desc) + '">' +
        '<div class="ic">' + badgeIcon(b.id) + '</div>' +
        '<div class="nm">' + esc(b.title) + '</div>' +
        '<div class="pr">' + (on ? '✓' : esc(badgeProgress(b.id, x))) + '</div></div>';
    }
    UI.badges.innerHTML = '<div class="hkd-sec"><h3>الشارات <span>' + got + ' من ' + BADGES.length + '</span></h3>' +
      '<div class="hkd-badges">' + cells + '</div></div>';
  }

  /* ---------------- يوم الراحة ---------------- */
  function toggleOff(k) {
    var o = read(K_DAYOFF, null) || {};
    o.days = o.days || {};
    if (o.days[k]) { delete o.days[k]; write(K_DAYOFF, o); return true; }
    var n = 0, x;
    for (x in o.days) n++;
    if (n >= MAX_OFF) { toast('الحد الأقصى ' + MAX_OFF + ' أيام راحة مقدمة'); return false; }
    o.days[k] = Date.now();
    write(K_DAYOFF, o);
    return true;
  }
  function paintOffSec() {
    if (!UI) return;
    var offs = dayOffSet(), chips = '', i;
    for (i = 1; i <= 7; i++) {
      var k = shift(today(), i), d = parse(k);
      var lab = (i === 1 ? 'بكرة' : AR_WEEK[weekIndex(k)]) + ' ' + d.getDate();
      chips += '<button type="button" data-off="' + k + '" class="' + (offs[k] ? 'on' : '') + '">' + lab + '</button>';
    }
    UI.off.innerHTML = '<div class="hkd-sec"><h3>يوم راحة <span>بيحمي الستريك</span></h3>' +
      '<div class="hkd-offrow" id="hkdOffRow">' + chips + '</div>' +
      '<div class="hkd-note">احجز يوم مقدّم (لحد ' + MAX_OFF + ' أيام) لو عارف إنك مش هتقرا. اليوم ده مش بيكسر الستريك ومش بيزوّده. محفوظ في <bdi dir="ltr">hk_dayoff_v1</bdi>.</div></div>';
    var row = document.getElementById('hkdOffRow');
    if (row) row.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('button[data-off]') : null;
      if (!b) return;
      var k = b.getAttribute('data-off');
      if (toggleOff(k)) { paintOffSec(); paintCard(); toast(dayOffSet()[k] ? 'اتحجز يوم راحة ✓' : 'اتلغى يوم الراحة'); }
    };
  }

  /* ---------------- التشغيل ---------------- */
  var started = false;
  function ensure() { if (!ST) ST = loadState(); return ST; }
  function beat() {
    ensure();
    if (document.visibilityState === 'hidden') return;
    syncActivity();
    checkBadges(false);
    var alive = 0, ci;
    for (ci = 0; ci < CARDS.length; ci++) { if (CARDS[ci] && CARDS[ci].parentNode) alive++; }
    if (!alive) buildCard(); else paintCard();
    if (UI && UI.open) {
      paintBadgesSec();
      if (UI.name === 'day') paintDaily();
    }
  }
  function onStorage(e) {
    if (!e || !e.key) return;
    var k = e.key;
    if (k === K_APP || k === K_STREAK || k === K_ONB || k === K_PRACT || k === K_DAILY || k === K_GOAL || k === K_DAYOFF) {
      ensure();
      syncActivity();
      pullOnbGoal();
      streakCheck();
      checkBadges(false);
      paintCard();
      if (UI && UI.open) render();
    }
  }
  function start() {
    if (started) return;
    started = true;
    RT.last = Date.now();
    ensure();
    if (!ST.since) ST.since = today();
    if (!ST.boot) ST.boot = today();
    saveState();
    mountCSS();
    syncActivity();
    pullOnbGoal();
    syncDailyGoal(goal());
    streakCheck();
    checkBadges(true);
    paintStreakDom();
    buildCard();

    document.addEventListener('pointerdown', touchActive, true);
    document.addEventListener('keydown', touchActive, true);
    document.addEventListener('scroll', touchActive, true);
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', function () { syncActivity(); paintCard(); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') { syncActivity(); checkBadges(false); paintCard(); }
    });
    setInterval(tickReading, 5000);
    setInterval(beat, 10000);
  }

  /* ---------------- الـ API ---------------- */
  var API = {
    open: open,
    close: close,
    refresh: function () { ensure(); syncActivity(); paintCard(); if (UI && UI.open) render(); },
    goal: goal,
    setGoal: setGoal,
    goalKey: K_GOAL,
    stats: function () { ensure(); return snapshot(); },
    badges: function () { return BADGES.slice(); },
    unlocked: function () { return badgeStore().unlocked; },
    checkBadges: function () { ensure(); return checkBadges(false); },
    streak: function () { ensure(); return streakCheck(); },
    restoreStreak: function () { ensure(); return restoreStreak(); },
    dayOff: function () { return dayOffSet(); },
    toggleDayOff: function (k) { return toggleOff(k); },
    dayStat: function (k) { ensure(); return dayStat(k); },
    weekStat: function () { ensure(); return weekStat(); },
    monthStat: function (y, m) { ensure(); return monthStat(y, m); },
    keys: { goal: K_GOAL, dayoff: K_DAYOFF, badges: K_BADGES, self: K_SELF, streak: K_STREAK }
  };
  window.DASHBOARD = API;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 900); });
  } else {
    setTimeout(start, 900);
  }
  return API;
})();
