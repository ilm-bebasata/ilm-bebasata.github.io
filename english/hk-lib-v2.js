/* ============================================================
   حكايات · hk-lib-v2.js · v1
   شكل مكتبة القصص: رف كروت مألوف — كارت «كمّل من حيث وقفت» فوق،
   مسار مستويات، وكارت لكل قصة (غلاف + اسم + سطر تشويق + عدد كلمات).
   بيشتغل فوق renderLib القديمة: بيناديها الأول وبعدين يرسم فوقها.
   منطق القصص والتقدم ما اتلمسش.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKLIB2 && window.HKLIB2.v >= 1) { return; }

  /* سطور التشويق — بتتضاف قصة قصة. اللي مش موجود فيها بيظهر من غير سطر. */
  var HOOKS = {
    interview: "Nine o'clock. One job. One question she didn't prepare for.",
    wallet: "He found a wallet with 400 pounds inside. Nobody was watching.",
    exam: "The results went online at midnight. She had failed.",
    shopkeeper: "He promised to keep the book until Friday. Then someone else wanted it.",
    offer: "A letter from Dubai. One signature changes everything."
  };

  var expanded = false;
  var started = false;
  var ready = false;   /* مفيش رسم قبل ما مستويات القصص تخلص */
  var shown = "";      /* skel | lib | rec — اللي على الشاشة دلوقتي */

  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------------- لغة الشاشة ----------------
     التطبيق عربي افتراضيًا، والشاشة دي كانت كلها إنجليزي وسط تطبيق عربي.
     T(عربي, إنجليزي) بترجّع حسب لغة الواجهة (hk_lang_v1) — اختيار المستخدم
     في «عن التطبيق» بيتحترم، والافتراضي عربي. */
  function ENUI() {
    try { if (document.body && document.body.classList.contains("hk-en")) { return true; } } catch (e) {}
    try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) {}
    return false;
  }
  function T(ar, en) { return ENUI() ? en : ar; }
  /* عدّ عربي مصري: 1 مفرد · 2 مثنى · 3–10 جمع · 11+ مفرد */
  function arN(n, one, two, few, many) {
    n = Math.round(Number(n) || 0);
    if (n === 1) { return one; }
    if (n === 2) { return two; }
    return n + " " + (n >= 3 && n <= 10 ? few : many);
  }
  function storiesN(n) { return T(arN(n, "قصة واحدة", "قصتين", "قصص", "قصة"), n + (n === 1 ? " story" : " stories")); }
  function dialN(n) { return T(arN(n, "حوار واحد", "حوارين", "حوارات", "حوار"), n + (n === 1 ? " dialogue" : " dialogues")); }
  function booksN(n) { return T(arN(n, "كتاب واحد", "كتابين", "كتب", "كتاب"), n + (n === 1 ? " book" : " books")); }
  function wordsN(n) { return T(arN(n, "كلمة واحدة", "كلمتين", "كلمات", "كلمة"), n + (n === 1 ? " word" : " words")); }
  function minsN(n) {
    n = Math.round(Number(n) || 0);
    return T(n === 1 ? "دقيقة" : (n === 2 ? "دقيقتين" : (n >= 3 && n <= 10 ? n + " دقايق" : n + " دقيقة")),
             n + " min");
  }
  var LV_AR = { A1: "مبتدئ", A2: "ما قبل المتوسط", B1: "متوسط", B2: "فوق المتوسط", C1: "متقدم", C2: "إتقان" };
  /* سطر الشد بييجي من teaser القصة في الداتا (ومكانش بيتعرض خالص قبل كده) */
  function hookOf(s) { return (s && s.teaser) || HOOKS[s.id] || ""; }
  function wordsOf(s) {
    var n = 0, ch = s.chapters || [], i, j, m;
    for (i = 0; i < ch.length; i++) {
      var sn = ch[i].sentences || [];
      for (j = 0; j < sn.length; j++) {
        m = (sn[j].en || "").match(/[A-Za-z']+/g);
        if (m) { n += m.length; }
      }
    }
    return n;
  }
  function pctOf(s) {
    var S = window.S || {};
    try {
      if (S.read && S.read[s.id]) { return 100; }
      var tot = (s.chapters || []).length || 1;
      var pos = (S.pos && S.pos[s.id]) || 0;
      return Math.max(0, Math.min(100, Math.round(pos / tot * 100)));
    } catch (e) { return 0; }
  }
  var EN = { A1: "Beginner", A2: "Pre-Intermediate", B1: "Intermediate", B2: "Upper-Intermediate", C1: "Advanced", C2: "Mastery" };
  function levelInfo(code) {
    return { code: code, name: T(LV_AR[code] || code, EN[code] || code) };
  }
  /* مستوى القصة من خريطة المستويات (hkStoryLevels) — هي المصدر اللي التطبيق
     نفسه بيطبّقه على القصص. الاعتماد على s.level لوحده كان بيخلّي العدد
     يتغيّر لحظة ما نص مستوى ينزل، وHK_STORY_META فيها مستويات قديمة. */
  function levelOf(s) {
    var m = window.hkStoryLevels || {};
    return m[s.id] || s.level;
  }
  function storiesOf(code) {
    /* نفس تعريف tools/story-stats.mjs: القصة المكرّرة بنفس الـid بتتحسب مرة واحدة
       (آخر نسخة)، وإلا العدد في المكتبة يطلع أكبر من stats.json. */
    var all = window.STORIES || [], last = {}, i, out = [];
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].id) { last[all[i].id] = i; } }
    for (i = 0; i < all.length; i++) {
      var s = all[i];
      if (!s) { continue; }
      if (s.id && last[s.id] !== i) { continue; }
      if (levelOf(s) === code && !s.imported && !s.isBook && !s.book) { out.push(s); }
    }
    return out;
  }

  /* مصدر واحد للأرقام: المكتبة (الهيدر + الزر) ومسار المستويات بياخدوا
     نفس العد من هنا بدل ما كل واحد يعدّ لوحده. */
  function countsFor(code) {
    var all = window.STORIES || [], last = {}, i, c = { stories: 0, dialogues: 0, books: 0, total: 0 };
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].id) { last[all[i].id] = i; } }
    for (i = 0; i < all.length; i++) {
      var s = all[i];
      if (!s || !s.id || last[s.id] !== i || s.imported) { continue; }
      if (levelOf(s) !== code) { continue; }
      if (s.isBook || s.book) { c.books++; continue; }
      if (s.kind === 'dialogue') { c.dialogues++; } else { c.stories++; }
    }
    c.total = c.stories + c.dialogues;
    return c;
  }
  try { window.HKLIB2 = window.HKLIB2 || {}; window.HKLIB2.countsFor = countsFor; } catch (e) {}

  function continueTarget(list) {
    var i, s, p, best = null, bestP = -1;
    for (i = 0; i < list.length; i++) {
      s = list[i]; p = pctOf(s);
      if (p > 0 && p < 100 && p > bestP) { bestP = p; best = s; }
    }
    if (best) { return { story: best, fresh: false }; }
    for (i = 0; i < list.length; i++) {
      if (pctOf(list[i]) < 100) { return { story: list[i], fresh: true }; }
    }
    return null;
  }

  function cardRow(s) {
    var hook = hookOf(s), w = wordsOf(s), p = pctOf(s);
    return '<button class="hl2-row" onclick="openStory(\'' + esc(s.id) + '\')">' +
      '<div class="hl2-cv">' + (window.ART && ART[s.art] ? ART[s.art] : '') + '</div>' +
      '<div class="hl2-m">' +
        '<div class="hl2-n">' + esc(s.title) + '</div>' +
        (hook ? '<div class="hl2-h">' + esc(hook) + '</div>' : '') +
        '<div class="hl2-meta"><em>' + wordsN(w) + '</em> · ' + minsN(s.minutes || 0) + ' · ' + esc(s.level) + '</div>' +
      '</div>' +
      (p > 0 ? '<div class="hl2-pct">' + p + '%</div>' : '<div class="hl2-pct hl2-zero">0%</div>') +
      '</button>';
  }

  function root() {
    var r = document.getElementById("hl2Root");
    if (r) { return r; }
    var lib = document.getElementById("libList");
    if (!lib || !lib.parentNode) { return null; }
    r = document.createElement("div");
    r.id = "hl2Root";
    lib.parentNode.insertBefore(r, lib);
    return r;
  }

  /* قبل ما القصص تخلص تحميل: هيكل فاضي — من غير أرقام ومن غير كروت */
  function paintSkeleton(box) {
    document.body.classList.add("hl2-on");
    document.body.classList.add("hl2-wait");
    var sk = "", i;
    for (i = 0; i < 4; i++) { sk += '<div class="hl2-skel"></div>'; }
    box.innerHTML = '<div class="hl2">' +
      '<div class="hl2-head"><h1>' + T("المكتبة", "Library") + '</h1><div class="hl2-sub">' + T("بتحمّل\u2026", "Loading\u2026") + '</div></div>' + sk + '</div>';
  }

  /* لو القصص ما نزلتش: حالة واضحة + زرار محاولة تانية — مش أرقام مؤقتة */
  function paintRecovery(box) {
    document.body.classList.add("hl2-on");
    document.body.classList.add("hl2-wait");
    box.innerHTML = '<div class="hl2">' +
      '<div class="hl2-head"><h1>' + T("المكتبة", "Library") + '</h1><div class="hl2-sub">' + T("مش محمّلة", "Not loaded") + '</div></div>' +
      '<div class="hl2-rec"><div class="hl2-rect">' + T("القصص ما نزلتش.", "We couldn\u2019t load the stories.") + '</div>' +
      '<div class="hl2-recs">' + T("اتأكد من النت وجرّب تاني.", "Check your connection and try again.") + '</div>' +
      '<button class="hl2-retry" onclick="HKLIB2.retry()">' + T("حاول تاني", "Try again") + '</button></div></div>';
  }

  function render() {
    var box = root();
    if (!box) { return; }
    if (!ready) { paintSkeleton(box); return; }
    var lib = document.getElementById("libList");
    var code = window.libLevel || "A1";
    var all = storiesOf(code);
    if (!all.length) { return; }              /* مفيش داتا: نسيب الرسم القديم */
    document.body.classList.add("hl2-on");
    document.body.classList.remove("hl2-wait");   /* الداتا كاملة: القايمة القديمة ترجع زي ما كانت */
    var info = levelInfo(code);


    var ct = continueTarget(all);
    var rows = expanded ? all : all.slice(0, 4);
    var shown = rows.map(cardRow).join("");

    /* التبويبات المقفولة لازم تبان مقفولة، والضغط عليها يرد بحاجة
       (قبل كده الضغط كان بيسكت خالص والمستخدم يفتكر التطبيق باظ) */
    var ORD = ["A1", "A2", "B1", "B2", "C1", "C2"];
    function iOf(c) { return ORD.indexOf(String(c || "").toUpperCase()); }
    function curLvl() {
      try {
        if (window.HKLevelTest && typeof HKLevelTest.currentLevel === "function") { return HKLevelTest.currentLevel(); }
        return localStorage.getItem("hk_level_v1") || "A1";
      } catch (e) { return "A1"; }
    }
    function unlockedLvl() {
      try { return String(localStorage.getItem("hk_unlocked_v1") || "").toUpperCase(); } catch (e) { return ""; }
    }
    function lockedCode(c) {
      var i = iOf(c), un = iOf(unlockedLvl()), cur = iOf(curLvl());
      if (i < 0) { return false; }
      if (un >= 0 && i <= un) { return false; }
      return i > cur + 1;                       /* المستوى اللي بعده مسموح كتشويقة */
    }
    function chipClick(c) {
      if (!lockedCode(c)) { openLevel(c); return; }
      var prev = ORD[Math.max(0, iOf(c) - 1)];
      /* نفس البوب-أب بتاع شاشة المستويات — كان هنا شريط صغير 195×120 بشكل مختلف */
      try {
        if (window.HKLockNote && typeof window.HKLockNote.open === "function") { window.HKLockNote.open(c); return; }
      } catch (e) {}
      var msg = "المستوى " + c + " مقفول — خلّص " + prev + " الأول";
      try {
        if (typeof window.hkUndoBar === "function") {
          window.hkUndoBar(msg, function () { try { go("s-levels"); } catch (e) {} });
          var bar = document.getElementById("hkUndoBar");
          if (bar) { var b = bar.querySelector("button"); if (b) { b.textContent = "روح للمستويات"; } }
        } else if (typeof window.toastMsg === "function") {
          window.toastMsg(msg);
        }
      } catch (e) {}
    }
    try { window.hkChipClick = chipClick; window.hkLevelLocked = lockedCode; } catch (e) {}
    try {
      if (!document.getElementById("hl2LockCSS")) {
        var _st = document.createElement("style");
        _st.id = "hl2LockCSS";
        _st.textContent = ".hl2-chip.locked{opacity:.5;border-style:dashed}" +
          ".hl2-chip.locked .lk{font-size:11px;margin-inline-end:4px;opacity:.9}";
        (document.head || document.documentElement).appendChild(_st);
      }
    } catch (e) {}
    var chips = (window.LEVELS || []).map(function (L) {
      var lk = lockedCode(L.code);
      return '<button class="hl2-chip' + (L.code === code ? ' on' : '') + (lk ? ' locked' : '') +
        '" onclick="window.hkChipClick(\'' + L.code + '\')"' + (lk ? ' aria-disabled="true"' : '') + '>' +
        (lk ? '<span class="lk">🔒</span>' : '') + L.code + '</button>';
    }).join("");

    /* العدد من نفس تعريف stats.json: الحوارات مش قصص — بنعدّها لوحدها */
    var CNT = countsFor(code);
    var nStories = CNT.stories, nDial = CNT.dialogues;
    var head = code + " \u00b7 " + (info.name || "") + " \u00b7 " + storiesN(nStories) +
      (nDial ? (" \u00b7 " + dialN(nDial)) : "") +
      (CNT.books ? (" \u00b7 " + booksN(CNT.books)) : "");
    var html = '<div class="hl2">' +
      '<div class="hl2-head"><h1>' + T("المكتبة", "Library") + '</h1><div class="hl2-sub">' + esc(head) + '</div></div>';

    if (ct) {
      var s = ct.story, p = pctOf(s), hk = hookOf(s);
      html += '<div class="hl2-cont">' +
        '<div class="hl2-contcv">' + (window.ART && ART[s.art] ? ART[s.art] : '') +
          '<span class="hl2-tag">' + (ct.fresh ? T('ابدأ من هنا', 'START HERE') : T('كمّل', 'CONTINUE')) + '</span></div>' +
        '<div class="hl2-contbd">' +
          '<div class="hl2-contn">' + esc(s.title) + '</div>' +
          (hk ? '<div class="hl2-conth">' + esc(hk) + '</div>' : '') +
          '<div class="hl2-pr"><i style="width:' + (p || 3) + '%"></i></div>' +
          '<button class="hl2-go" onclick="openStory(\'' + esc(s.id) + '\')">▶ ' +
            (ct.fresh ? T('ابدأ', 'Start') : T('كمّل', 'Continue')) + ' · ' + minsN(s.minutes || 0) + '</button>' +
        '</div></div>';
    }

    html += '<div class="hl2-chips">' + chips + '</div>';
    html += '<div class="hl2-sh"><b>' + T('قصص', 'Stories') + ' · ' + esc(code) + '</b>' +
      '<button class="hl2-prac" onclick="document.getElementById(\'hkpLibBtn\')&&document.getElementById(\'hkpLibBtn\').click()">✎ ' + T('تمرين', 'Practice') + '</button></div>';
    html += shown;
    if (!expanded && all.length > rows.length) {
      /* الزر كان بيقول «stories» وبيعدّ الحوارات كمان (44 بدل 40) —
         والكارت في المسار بيقول 40 قصة. الاتنين بقوا نفس التفصيل. */
      var lbl = T(arN(CNT.total, 'قصة واحدة', 'قصتين', 'قصص', 'قصة') + (nDial ? ' وحوار' : ''),
                  CNT.total + (nDial ? ' stories and dialogues' : ' stories'));
      html += '<button class="hl2-all" onclick="HKLIB2.expand()">' + T('شوف كل ' + lbl + ' ←', 'See all ' + lbl + ' →') + '</button>';
    } else if (expanded && all.length > 4) {
      html += '<button class="hl2-all" onclick="HKLIB2.collapse()">' + T('أقل', 'Show less') + '</button>';
    }
    html += '</div>';

    box.innerHTML = html;

    /* عنوان الرف جوه الكونتينر بتاعنا — مش بنصارع على عنوان التطبيق */
  }

  function hookRender() {
    if (started) { return; }
    started = true;
    var orig = window.renderLib;
    if (typeof orig === "function") {
      window.renderLib = function () {
        var r = orig.apply(this, arguments);
        try { render(); } catch (e) {}
        return r;
      };
    }
  }

  window.HKLIB2 = {
    v: 1,
    hooks: HOOKS,
    render: render,
    retry: function () { try { location.reload(); } catch (e) {} },
    _state: function (which) { show(which || "skel"); },
    _wake: function () { wake(); },
    expand: function () { expanded = true; render(); },
    collapse: function () { expanded = false; render(); }
  };

  /* البار السفلي: 5 عناصر على 390 — سطر واحد وخط أصغر. بنحطها inline
     عشان قواعد التطبيق بتتضاف بعد ملف الـCSS بتاعنا. */
  function fixNav() {
    var nav = document.querySelector(".nav");
    if (!nav) { return; }
    var btns = nav.querySelectorAll("button"), i, b;
    for (i = 0; i < btns.length; i++) {
      b = btns[i];
      try {
        b.style.setProperty("font-size", "9.5px", "important");
        b.style.setProperty("line-height", "1.15", "important");
        b.style.setProperty("white-space", "nowrap", "important");
        b.style.setProperty("min-width", "0", "important");
        b.style.setProperty("padding", "4px 1px", "important");
        b.style.setProperty("flex", "1 1 0", "important");
        b.style.setProperty("letter-spacing", "-.1px", "important");
      } catch (e) {}
      var ic = b.querySelector("i, svg");
      if (ic) {
        try {
          ic.style.setProperty("font-size", "18px", "important");
          ic.style.setProperty("width", "18px", "important");
          ic.style.setProperty("height", "18px", "important");
        } catch (e) {}
      }
    }
  }

  function boot() {
    hookRender();
    try { fixNav(); } catch (e) {}
    setTimeout(function () { try { fixNav(); } catch (e) {} }, 1200);
    setTimeout(function () { try { fixNav(); } catch (e) {} }, 3000);
    try { wake(); } catch (e) {}
    try { render(); } catch (e) {}
    /* بنبص على الداتا نفسها كل نص ثانية بدل ما نستنى إشارة — الكاش الدافي
       كان بيخلّي الإشارة تسبق المستمع والشاشة تفضل هيكل فاضي للأبد. */
    var tries = 0;
    var poll = setInterval(function () {
      tries++;
      if (shown === "lib") { clearInterval(poll); return; }
      try { wake(); } catch (e) {}
      if (shown === "lib") { clearInterval(poll); return; }
      if (tries >= 13) { clearInterval(poll); if (shown !== "lib") { show("rec"); } }
    }, 400);
  }
  /* الهيكل الفاضي من أول لحظة: القايمة القديمة تتخبى فوراً، مفيش أرقام قبل الداتا */
  try { var b0 = root(); if (b0) { paintSkeleton(b0); shown = "skel"; } } catch (e) {}
  if (document.readyState === "complete") { setTimeout(boot, 40); }
  else { window.addEventListener("load", function () { setTimeout(boot, 60); }); }
  var LEVELS_ALL = ["A1", "A2", "B1", "B2", "C1", "C2"];
  function levelsDone() {
    try {
      var st = window.HKStoryLoader && HKStoryLoader.state();
      var T = window.HK_STORY_TEXT || {};
      if (!st || !st.state) { return false; }
      for (var i = 0; i < LEVELS_ALL.length; i++) {
        var L = LEVELS_ALL[i];
        if (st.state[L] === "done") { continue; }
        if (T[L] && T[L].length) { continue; }    /* النص موجود: المستوى جاهز فعلاً */
        return false;
      }
      return true;
    } catch (e) { return false; }
  }
  /* مستوى قال «خلص» ونصه مش موجود = فشل تحميل */
  function levelsFailed() {
    try {
      var st = window.HKStoryLoader && HKStoryLoader.state();
      if (!st || !st.state) { return false; }
      var T = window.HK_STORY_TEXT || {};
      for (var i = 0; i < LEVELS_ALL.length; i++) {
        var L = LEVELS_ALL[i];
        if (st.state[L] === "done" && !(T[L] && T[L].length)) { return true; }
      }
      return false;
    } catch (e) { return false; }
  }

  /* الداتا نفسها هي الإشارة: لو STORIES أو نص أي مستوى موجود، يبقى جاهز —
     مش بنستنى إشارة ممكن تكون طلقت قبل ما الموديول يسمعها (كاش دافي). */
  function dataReady() {
    try {
      if (window.STORIES && window.STORIES.length) { return true; }
      var T = window.HK_STORY_TEXT || {};
      for (var i = 0; i < LEVELS_ALL.length; i++) {
        if (T[LEVELS_ALL[i]] && T[LEVELS_ALL[i]].length) { return true; }
      }
    } catch (e) {}
    return false;
  }
  function wake() {
    if (shown === "lib") { return; }              /* خلص: مفيش رسم تلقائي تاني */
    if (dataReady()) { show("lib"); return; }     /* الداتا موجودة: ارسم على طول */
    if (levelsFailed()) { show("rec"); return; }  /* فشل مستوى: حالة استرجاع */
    if (levelsDone()) { show("lib"); return; }    /* كل حاجة تمام: ارسم */
  }
  function show(which) {
    var box = root(); if (!box) { return; }
    if (which === "rec") { paintRecovery(box); shown = "rec"; return; }
    if (which === "lib") {
      if (!ready) { ready = true; }
      try { render(); shown = "lib"; } catch (e) {}
      return;
    }
    paintSkeleton(box); shown = "skel";
  }
  try { document.addEventListener("hk-stories-loaded", function () { setTimeout(wake, 40); }); } catch (e) {}

})();
