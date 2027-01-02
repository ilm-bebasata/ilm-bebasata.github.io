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

  /* ---------------- بحث المكتبة وفلترتها (Phase 9B) ----------------
     البحث بيشتغل على ميتاداتا stories-meta.js (HK_STORY_META) مدموجة
     مع كائن القصة: النص لما بينزل بيستبدل مدخل الميتاداتا في STORIES،
     فالـtags والدقايق وعدد الكلمات بيتاخدوا من الميتاداتا دايمًا.
     التطبيع العربي: همزات (إأآ←ا)، ة←ه، ى←ي، ؤ←و، ئ←ي، وحذف
     التشكيل والتطويل — «القطه» تلاقي «القطة» و«اسكندريه» تلاقي «إسكندرية».
     الإنجليزي: حروف صغيرة ومن غير فواصل، والمطابقة جزئية لكل كلمة بحث. */
  var libQuery = "", libTheme = "", libLength = "", libSort = "";
  function normalizeSearch(t) {
    return String(t == null ? "" : t).toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ء/g, "")
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9\u0621-\u064A]+/g, " ")
      .replace(/(^| )ال(?=[\u0621-\u064A]{2,})/g, "$1")  /* «القطه» تلاقي «قطة» */
      .replace(/\s+/g, " ").trim();
  }
  function metaOf(s) {
    var m = window.HK_STORY_META || [], i;
    if (!s) { return null; }
    if (s.tags && s.newWords != null) { return s; }   /* المدخل نفسه ميتاداتا */
    for (i = 0; i < m.length; i++) { if (m[i] && m[i].id === s.id) { return m[i]; } }
    return null;
  }
  function minutesOf(s) {
    var m = metaOf(s);
    return Number((m && m.minutes) || (s && s.minutes)) || 0;
  }
  function allStories() {
    /* كل المستويات من غير تكرار id (آخر نسخة تكسب) ومن غير المستورد؛
       الكتب داخلة عشان البحث يلاقيها، ووسمها «كتب طويلة». */
    var all = window.STORIES || [], last = {}, i, out = [];
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].id) { last[all[i].id] = i; } }
    for (i = 0; i < all.length; i++) {
      var s = all[i];
      if (!s || !s.id || last[s.id] !== i || s.imported) { continue; }
      out.push(s);
    }
    return out;
  }
  function haystackOf(s) {
    var m = metaOf(s) || {};
    return normalizeSearch([s.title, s.titleAr, m.title, m.titleAr,
      (m.tags || s.tags || []).join(" "), m.sectionAr || s.sectionAr || "",
      levelOf(s) || m.level || ""].join(" "));
  }
  function searchStories(list, query) {
    var toks = normalizeSearch(query).split(" ").filter(Boolean), i, j, out = [];
    if (!toks.length) { return (list || []).slice(); }
    for (i = 0; i < (list || []).length; i++) {
      var hay = haystackOf(list[i]), ok = true;
      for (j = 0; j < toks.length; j++) { if (hay.indexOf(toks[j]) < 0) { ok = false; break; } }
      if (ok) { out.push(list[i]); }
    }
    return out;
  }
  function lengthBucket(s) {
    var m = minutesOf(s);
    return m <= 4 ? "short" : (m <= 8 ? "medium" : "long");
  }
  function filterStories(list, opts) {
    opts = opts || {};
    var out = searchStories(list, opts.query || "");
    if (opts.level) {
      out = out.filter(function (s) {
        var m = metaOf(s) || {};
        return (levelOf(s) || m.level) === opts.level;
      });
    }
    if (opts.theme) {
      out = out.filter(function (s) {
        var m = metaOf(s) || {};
        return (m.tags || s.tags || []).indexOf(opts.theme) >= 0;
      });
    }
    if (opts.length) {
      out = out.filter(function (s) { return lengthBucket(s) === opts.length; });
    }
    return sortStories(out, opts.sort || "");
  }
  function sortStories(list, sort) {
    var out = (list || []).slice();
    if (!sort) { return out; }
    var ORD = ["A1", "A2", "B1", "B2", "C1", "C2"];
    function words(s) { var m = metaOf(s) || {}; return Number(m.words || s.words) || wordsOf(s); }
    function fresh(s) { var m = metaOf(s) || {}; return Number(m.newWords != null ? m.newWords : (s.key || []).length) || 0; }
    out.sort(function (a, b) {
      if (sort === "minutes-asc") { return minutesOf(a) - minutesOf(b); }
      if (sort === "minutes-desc") { return minutesOf(b) - minutesOf(a); }
      if (sort === "words-asc") { return words(a) - words(b); }
      if (sort === "newwords-desc") { return fresh(b) - fresh(a); }
      if (sort === "level") {
        return ORD.indexOf(levelOf(a) || "") - ORD.indexOf(levelOf(b) || "") ||
          minutesOf(a) - minutesOf(b);
      }
      if (sort === "title") {
        return String(a.title || "").localeCompare(String(b.title || ""));
      }
      return 0;
    });
    return out;
  }
  function themeCounts() {
    var m = window.HK_STORY_META || [], counts = {}, i, j;
    for (i = 0; i < m.length; i++) {
      var tags = (m[i] && m[i].tags) || [];
      for (j = 0; j < tags.length; j++) { counts[tags[j]] = (counts[tags[j]] || 0) + 1; }
    }
    return counts;
  }
  function searchActive() { return !!(libQuery || libTheme || libLength); }
  function clearSearch() { libQuery = ""; libTheme = ""; libLength = ""; libSort = ""; }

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
    var hook = hookOf(s), p = pctOf(s), m = metaOf(s) || {};
    var w = Number(m.words || s.words) || wordsOf(s);
    var titleAr = s.titleAr || m.titleAr || "";
    var tags = (m.tags || s.tags || []).slice(0, 2).join(" · ");
    return '<button class="hl2-row" onclick="openStory(\'' + esc(s.id) + '\')">' +
      '<div class="hl2-cv">' + (window.ART && ART[s.art] ? ART[s.art] : '') + '</div>' +
      '<div class="hl2-m">' +
        '<div class="hl2-n" lang="en" dir="ltr" style="text-align:left">' + esc(s.title) + '</div>' +
        (titleAr ? '<div class="hl2-h">' + esc(titleAr) + (hook ? ' — <span lang="en" dir="ltr">' + esc(hook) + '</span>' : '') + '</div>'
                 : (hook ? '<div class="hl2-h">' + esc(hook) + '</div>' : '')) +
        '<div class="hl2-meta"><em>' + wordsN(w) + '</em> · ' + minsN(minutesOf(s)) + ' · ' +
          esc(levelOf(s) || m.level || s.level || "") +
          (m.newWords != null ? ' · ✨ ' + m.newWords : '') +
          (tags ? ' · ' + esc(tags) : '') + '</div>' +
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
      '<div class="hl2-rec"><div class="hl2-rect">' + T("القصص لسه ما نزلتش 🦊", "The stories haven\u2019t loaded yet.") + '</div>' +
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


    var searching = searchActive();
    var ct = searching ? null : continueTarget(all);
    /* بحث/موضوع/طول: من كل المستويات. ترتيب لوحده: جوه المستوى الحالي. */
    var filtered = searching
      ? filterStories(allStories(), { query: libQuery, theme: libTheme, length: libLength, sort: libSort })
      : sortStories(all, libSort);
    var rows = searching ? filtered.slice(0, 80)
      : (expanded || libSort ? filtered : filtered.slice(0, 4));
    var shown = rows.map(cardRow).join("");
    /* إعادة الرسم مع كل حرف ما تضيّعش تركيز خانة البحث ولا مكان المؤشر */
    var focusSearch = false, caret = 0;
    try {
      var ae = document.activeElement;
      if (ae && ae.id === "hl2Search") { focusSearch = true; caret = ae.selectionStart || 0; }
    } catch (e) {}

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
      if (!lockedCode(c)) { clearSearch(); openLevel(c); return; }
      var prev = ORD[Math.max(0, iOf(c) - 1)];
      /* نفس البوب-أب بتاع شاشة المستويات — كان هنا شريط صغير 195×120 بشكل مختلف */
      try {
        if (window.HKLockNote && typeof window.HKLockNote.open === "function") { window.HKLockNote.open(c); return; }
      } catch (e) {}
      var msg = "المستوى " + c + " لسه مقفول — خلّص " + prev + " الأول، وإنت قدها 🦊";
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
          ".hl2-chip.locked .lk{font-size:11px;margin-inline-end:4px;opacity:.9}" +
          ".hl2-tools{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}" +
          ".hl2-tools input[type=search]{flex:1 1 100%;min-height:44px;padding:10px 12px;border:1px solid var(--line-2,#ddd);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#111);font:inherit;font-size:15px}" +
          ".hl2-tools select{flex:1 1 30%;min-height:44px;padding:8px;border:1px solid var(--line-2,#ddd);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#111);font:inherit;font-size:13px;font-weight:700}" +
          ".hl2-nores{padding:18px 12px;text-align:center;color:var(--ink-2,#555);font-weight:700}";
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
            (ct.fresh ? T('ابدأ', 'Start') : T('كمّل', 'Continue')) + ' · ' + minsN(minutesOf(s)) + '</button>' +
        '</div></div>';
    }

    html += '<div class="hl2-chips">' + chips + '</div>';
    /* أدوات البحث: عنوان عربي أو إنجليزي (جزئي)، موضوع، طول، ترتيب */
    var tc = themeCounts();
    var themeOpts = '<option value="">' + T('كل الموضوعات', 'All themes') + '</option>' +
      Object.keys(tc).sort(function (a, b) { return tc[b] - tc[a]; }).map(function (t) {
        return '<option value="' + esc(t) + '"' + (t === libTheme ? ' selected' : '') + '>' +
          esc(t) + ' (' + tc[t] + ')</option>';
      }).join("");
    function selOpts(pairs, cur) {
      return pairs.map(function (pr) {
        return '<option value="' + pr[0] + '"' + (pr[0] === cur ? ' selected' : '') + '>' + pr[1] + '</option>';
      }).join("");
    }
    html += '<div class="hl2-tools" role="search">' +
      '<input type="search" id="hl2Search" value="' + esc(libQuery) + '" ' +
        'placeholder="' + T('ابحث بالعربي أو الإنجليزي… مثال: قطة أو wallet', 'Search Arabic or English… e.g. wallet') + '" ' +
        'aria-label="' + T('ابحث في المكتبة', 'Search the library') + '" ' +
        'oninput="HKLIB2.setQuery(this.value)">' +
      '<select aria-label="' + T('الموضوع', 'Theme') + '" onchange="HKLIB2.setTheme(this.value)">' + themeOpts + '</select>' +
      '<select aria-label="' + T('الطول', 'Length') + '" onchange="HKLIB2.setLength(this.value)">' +
        selOpts([["", T('أي طول', 'Any length')], ["short", T('قصيرة ≤4 دقايق', 'Short ≤4 min')],
                 ["medium", T('متوسطة 5–8', 'Medium 5–8')], ["long", T('طويلة 9+', 'Long 9+')]], libLength) + '</select>' +
      '<select aria-label="' + T('الترتيب', 'Sort') + '" onchange="HKLIB2.setSort(this.value)">' +
        selOpts([["", T('الترتيب الأصلي', 'Default order')], ["minutes-asc", T('الأقصر الأول', 'Shortest first')],
                 ["minutes-desc", T('الأطول الأول', 'Longest first')], ["level", T('حسب المستوى', 'By level')],
                 ["newwords-desc", T('كلمات جديدة أكتر', 'Most new words')], ["title", T('العنوان أ–ي', 'Title A–Z')]], libSort) + '</select>' +
      '</div>';
    html += '<div class="hl2-sh"><b>' + (searching
        ? T('نتائج البحث من كل المستويات', 'Results from all levels') + ' · ' + filtered.length
        : T('قصص', 'Stories') + ' · ' + esc(code)) + '</b>' +
      (searching
        ? '<button class="hl2-prac" onclick="HKLIB2.clearSearch()">' + T('امسح البحث ✕', 'Clear ✕') + '</button>'
        : '<button class="hl2-prac" onclick="document.getElementById(\'hkpLibBtn\')&&document.getElementById(\'hkpLibBtn\').click()">✎ ' + T('تمرين', 'Practice') + '</button>') + '</div>';
    html += shown;
    if (searching && !filtered.length) {
      html += '<div class="hl2-nores">' + T('مفيش حكاية بالبحث ده 🦊 جرّب كلمة أقصر أو امسح الفلاتر.', 'No story matches that search. Try a shorter word or clear the filters.') + '</div>';
    } else if (searching && filtered.length > rows.length) {
      html += '<div class="hl2-nores">' + T('عرضنا أول ' + rows.length + ' من ' + filtered.length + ' — ضيّق البحث شوية.', 'Showing the first ' + rows.length + ' of ' + filtered.length + ' — narrow the search.') + '</div>';
    }
    if (!searching && !libSort && !expanded && all.length > rows.length) {
      /* الزر كان بيقول «stories» وبيعدّ الحوارات كمان (44 بدل 40) —
         والكارت في المسار بيقول 40 قصة. الاتنين بقوا نفس التفصيل. */
      var lbl = T(arN(CNT.total, 'قصة واحدة', 'قصتين', 'قصص', 'قصة') + (nDial ? ' وحوار' : ''),
                  CNT.total + (nDial ? ' stories and dialogues' : ' stories'));
      html += '<button class="hl2-all" onclick="HKLIB2.expand()">' + T('شوف كل ' + lbl + ' ←', 'See all ' + lbl + ' →') + '</button>';
    } else if (!searching && !libSort && expanded && all.length > 4) {
      html += '<button class="hl2-all" onclick="HKLIB2.collapse()">' + T('أقل', 'Show less') + '</button>';
    }
    html += '</div>';

    box.innerHTML = html;
    if (focusSearch) {
      try {
        var inp = document.getElementById("hl2Search");
        if (inp) { inp.focus(); inp.setSelectionRange(caret, caret); }
      } catch (e) {}
    }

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
    collapse: function () { expanded = false; render(); },
    /* بحث وفلترة وترتيب (Phase 9B) — الدوال النقية متصدّرة للفحص الآلي */
    setQuery: function (q) { libQuery = String(q || ""); render(); },
    setTheme: function (t) { libTheme = String(t || ""); render(); },
    setLength: function (l) { libLength = String(l || ""); render(); },
    setSort: function (s) { libSort = String(s || ""); render(); },
    clearSearch: function () { clearSearch(); render(); },
    normalizeSearch: normalizeSearch,
    searchStories: searchStories,
    filterStories: filterStories,
    sortStories: sortStories,
    themeCounts: themeCounts,
    allStories: allStories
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
