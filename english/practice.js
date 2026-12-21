/* ============ حكايات — التدريب (practice) ============
   اختبار كلمات لكل درس · (بعدها) تحديد المستوى والمراجعة المتباعدة
   مستقل تمامًا: مش بيلمس ملفات التطبيق، وبيحفظ تقدمه في مفتاح localStorage لوحده. */
(function () {
  "use strict";

  var KEY = "hk_practice_v1";
  var DAY = 86400000;

  function def() {
    return { srs: {}, placement: null, stats: { quizzes: 0, answered: 0, correct: 0, reviews: 0 }, last: null };
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
      var d = def();
      for (var k in d) { if (!(k in o) || o[k] == null) o[k] = d[k]; }
      return o;
    } catch (e) { return def(); }
  }
  var PS = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(PS)); } catch (e) {} }

  /* ---------- أدوات ---------- */
  function stories() {
    return (typeof window.STORIES !== "undefined" && Array.isArray(window.STORIES)) ? window.STORIES : [];
  }
  function levels() {
    var L = window.LEVELS;
    if (Array.isArray(L) && L.length) return L;
    return [{ code: "A1", name: "مبتدئ" }, { code: "A2", name: "ما قبل المتوسط" }, { code: "B1", name: "متوسط" }];
  }
  function nrm(w) { return String(w == null ? "" : w).replace(/[\u2019]/g, "'").toLowerCase().trim(); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /* أي نص لاتيني جوّه جملة عربية يتلفّ في bdi عشان الأقواس والاتجاه */
  function lat(s) { return '<bdi dir="ltr">' + esc(s) + "</bdi>"; }
  function say(w) { if (typeof window.speak === "function") { try { window.speak(w, "en-US", 0.85); } catch (e) {} } }
  function toast(m) { if (typeof window.toast === "function") { try { window.toast(m); } catch (e) {} } }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ---------- كلمات الدرس ---------- */
  function keyWords(st) {
    var out = [], seen = {};
    (st.key || []).forEach(function (k) {
      if (!k || !k.w) return;
      var key = nrm(k.w);
      if (!key || seen[key]) return;
      var ar = k.ar || (st.gloss && st.gloss[key]) || "";
      if (!ar) return;
      seen[key] = 1;
      out.push({ en: String(k.w), ar: String(ar), key: key });
    });
    return out;
  }
  function wordsOf(st) {
    var out = [], seen = {};
    function add(en, ar) {
      var k = nrm(en);
      if (!k || !ar || seen[k]) return;
      seen[k] = 1;
      out.push({ en: String(en), ar: String(ar), key: k });
    }
    (st.key || []).forEach(function (k) {
      if (k && k.w) add(k.w, k.ar || (st.gloss && st.gloss[nrm(k.w)]) || "");
    });
    if (out.length < 6 && st.gloss) {
      Object.keys(st.gloss).forEach(function (w) { add(w, st.gloss[w]); });
    }
    return out;
  }

  /* بنك المعاني: كلمات كل القصص + حصيلة المستويات — للاختيارات الغلط */
  var POOL = null;
  function pool() {
    if (POOL) return POOL;
    var arr = [];
    stories().forEach(function (st) {
      (st.key || []).forEach(function (k) { if (k && k.w && k.ar) arr.push({ en: k.w, ar: k.ar }); });
    });
    if (window.VOCAB) {
      levels().forEach(function (L) {
        (window.VOCAB[L.code] || []).forEach(function (p) {
          if (p && p[0] && p[1]) arr.push({ en: p[0], ar: p[1] });
        });
      });
    }
    POOL = arr;
    return POOL;
  }

  function takeDistinct(list, n, field, skip) {
    var out = [], used = {};
    used[nrm(skip)] = 1;
    shuffle(list.slice()).forEach(function (x) {
      if (out.length >= n) return;
      var t = nrm(x[field]);
      if (!t || used[t]) return;
      used[t] = 1;
      out.push(x);
    });
    return out;
  }

  /* ---------- بناء اختبار 5 أسئلة من كلمات درس ---------- */
  function buildQuiz(st) {
    var ws = keyWords(st);
    if (ws.length < 4) ws = wordsOf(st);
    if (ws.length < 4) return null;
    var picked = shuffle(ws.slice()).slice(0, Math.min(5, ws.length));
    var bank = pool();
    var items = [];
    picked.forEach(function (w, i) {
      var en2ar = (i % 2 === 0); /* نص الكلمات معنى، والنص التاني كلمة */
      var others = bank.filter(function (x) { return nrm(x.ar) !== nrm(w.ar) && nrm(x.en) !== w.key; });
      var picks = takeDistinct(others, 2, en2ar ? "ar" : "en", en2ar ? w.ar : w.en);
      var opts = picks.map(function (p) { return en2ar ? p.ar : p.en; });
      opts.push(en2ar ? w.ar : w.en);
      shuffle(opts);
      items.push({
        dir: en2ar ? "en2ar" : "ar2en",
        en: w.en,
        ar: w.ar,
        key: w.key,
        options: opts,
        answer: opts.indexOf(en2ar ? w.ar : w.en)
      });
    });
    return { storyId: st.id, title: st.title, titleAr: st.titleAr || st.title, level: st.level, items: items, i: 0, correct: 0, wrong: [] };
  }

  /* ---------- المراجعة المتباعدة (1 / 3 / 7 أيام) ---------- */
  function srsWrong(en, ar) {
    var k = nrm(en);
    if (!k) return;
    var cur = PS.srs[k];
    if (!cur) PS.srs[k] = { en: en, ar: ar || "", box: 1, due: Date.now() + DAY, wrong: 1, right: 0, at: Date.now() };
    else { cur.wrong = (cur.wrong || 0) + 1; cur.box = 1; cur.due = Date.now() + DAY; if (ar && !cur.ar) cur.ar = ar; }
    save();
  }
  function srsRight(en) {
    var cur = PS.srs[nrm(en)];
    if (!cur) return;
    cur.right = (cur.right || 0) + 1;
    cur.box = Math.min(4, (cur.box || 1) + 1);
    var days = cur.box >= 4 ? null : (cur.box === 2 ? 3 : cur.box === 3 ? 7 : 1);
    cur.due = Date.now() + (days == null ? 3650 * DAY : days * DAY);
    save();
  }
  function dueNow() {
    var now = Date.now(), out = [];
    Object.keys(PS.srs).forEach(function (k) {
      var w = PS.srs[k];
      if (w && w.box < 4 && w.due <= now) out.push(w);
    });
    return out.sort(function (a, b) { return a.due - b.due; });
  }

  /* ---------- هيكل الواجهة ---------- */
  var UI = null;
  function shell() {
    if (UI) return UI;
    var fab = document.createElement("button");
    fab.type = "button";
    fab.className = "hkp-fab";
    fab.id = "hkpFab";
    fab.setAttribute("aria-label", "التدريب: اختبار كلمات ومراجعة");
    fab.innerHTML = '<span class="hkp-ic">✎</span><span>تدريب</span><span class="hkp-badge" id="hkpBadge" hidden>0</span>';
    fab.addEventListener("click", open);

    var bg = document.createElement("div");
    bg.className = "hkp-bg";
    bg.id = "hkpBg";
    bg.addEventListener("click", close);

    var sheet = document.createElement("div");
    sheet.className = "hkp-sheet";
    sheet.id = "hkpSheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.innerHTML =
      '<div class="hkp-head">' +
        '<div class="hkp-title" id="hkpTitle">التدريب<small id="hkpSubTitle">اختبار كلمات لكل درس</small></div>' +
        '<button type="button" class="hkp-x" id="hkpX" aria-label="إغلاق">✕</button>' +
      "</div>" +
      '<div class="hkp-body" id="hkpBody"></div>';

    document.body.appendChild(bg);
    document.body.appendChild(sheet);
    document.body.appendChild(fab);

    sheet.querySelector("#hkpX").addEventListener("click", close);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    UI = { fab: fab, bg: bg, sheet: sheet, body: sheet.querySelector("#hkpBody"), title: sheet.querySelector("#hkpTitle"), sub: sheet.querySelector("#hkpSubTitle"), badge: fab.querySelector("#hkpBadge") };
    paintBadge();
    return UI;
  }
  /* الزرار العائم يختفي في الشاشات المليانة (القارئ والتمارين) عشان م يغطّيش أزرارها */
  var HIDE_ON = { "s-read": 1, "s-ex": 1, "s-quiz": 1, "s-result": 1, "s-celebrate": 1, "s-intro": 1 };
  function syncFab() {
    if (!UI) return;
    var cur = window.current || "";
    UI.fab.hidden = !!HIDE_ON[cur];
  }
  function paintBadge() {
    if (!UI) return;
    syncFab();
    var n = dueNow().length;
    UI.badge.textContent = n > 99 ? "99+" : String(n);
    UI.badge.hidden = n === 0;
  }
  function open() {
    shell();
    UI.bg.classList.add("on");
    UI.sheet.classList.add("on");
    document.documentElement.style.overflow = "hidden";
    renderHome();
  }
  function close() {
    if (!UI) return;
    UI.bg.classList.remove("on");
    UI.sheet.classList.remove("on");
    document.documentElement.style.overflow = "";
  }
  function head(t, s) {
    if (!UI) return;
    UI.title.childNodes[0].nodeValue = t;
    UI.sub.textContent = s || "";
  }
  function body(html) { if (UI) UI.body.innerHTML = html; }

  /* ---------- الشاشة الرئيسية ---------- */
  var Q = null, LV = "all";

  function renderHome() {
    head("التدريب", "اختبر كلمات الدرس، وحدّد مستواك، وراجع اللي غلطت فيه");
    var due = dueNow().length;
    var h = "";
    h += '<div class="hkp-sub">التقدم كله محفوظ على جهازك. الاختبار 5 أسئلة من كلمات الدرس نفسه.</div>';
    h += tile("wordtest", "✎", "اختبار كلمات الدرس", "اختار درس واختبر 5 كلمات منه — تصحيح فوري ونتيجة");
    h += tile("review", "🔁", "المراجعة المتباعدة", due ? (due + " كلمة مستنية المراجعة دلوقتي") : "الكلمات اللي بتغلط فيها بترجع بعد 1 و3 و7 أيام");
    if (PS.stats.quizzes) {
      h += '<div class="hkp-card hkp-row"><div class="hkp-grow"><div class="hkp-en" style="font-size:13.5px">اختباراتك: ' + PS.stats.quizzes +
        '</div><div class="hkp-ar">' + PS.stats.correct + " صح من " + PS.stats.answered + " سؤال</div></div>" +
        '<span class="hkp-chip g">' + (PS.stats.answered ? Math.round(PS.stats.correct / PS.stats.answered * 100) : 0) + "%</span></div>";
    }
    h += '<div class="hkp-foot">حكايات · علم ببساطة</div>';
    body(h);
    bindHome();
  }
  function tile(act, ic, t, s) {
    return '<button type="button" class="hkp-tile" data-act="' + act + '">' +
      '<span class="hkp-tile-ic">' + ic + "</span>" +
      '<span class="hkp-tile-t"><b>' + esc(t) + "</b><span>" + esc(s) + "</span></span>" +
      '<span class="hkp-arrow">‹</span></button>';
  }
  function bindHome() {
    if (!UI) return;
    UI.body.querySelectorAll("[data-act]").forEach(function (b) {
      b.addEventListener("click", function () {
        var a = b.getAttribute("data-act");
        if (a === "wordtest") renderPick();
        else if (a === "review") renderReview();
      });
    });
  }

  /* ---------- اختيار الدرس ---------- */
  function renderPick() {
    head("اختبار كلمات الدرس", "5 أسئلة من كلمات الدرس نفسه");
    var all = stories();
    if (!all.length) { body('<div class="hkp-empty">القصص لسه بتحمّل… جرّب تاني بعد ثانية.</div>'); return; }
    var lvls = levels().map(function (L) { return L.code; });
    var h = '<div class="hkp-levelrow">' + '<button type="button" class="hkp-lv' + (LV === "all" ? " on" : "") + '" data-lv="all">كل المستويات</button>';
    lvls.forEach(function (c) { h += '<button type="button" class="hkp-lv' + (LV === c ? " on" : "") + '" data-lv="' + esc(c) + '">' + esc(c) + "</button>"; });
    h += "</div>";

    var list = all.filter(function (s) { return LV === "all" || s.level === LV; });
    h += '<div class="hkp-sub">' + list.length + " درس متاح</div>";
    list.forEach(function (s) {
      var n = Math.min(5, Math.max(keyWords(s).length, 5));
      h += '<button type="button" class="hkp-card hkp-tile" style="margin-bottom:9px" data-story="' + esc(s.id) + '">' +
        '<span class="hkp-tile-t"><b>' + lat(s.title) + "</b>" +
        '<span>' + esc(s.titleAr || "") + "</span></span>" +
        '<span class="hkp-chip">' + esc(s.level || "") + "</span>" +
        '<span class="hkp-due">' + n + " أسئلة</span></button>";
    });
    body(h);
    UI.body.querySelectorAll("[data-lv]").forEach(function (b) {
      b.addEventListener("click", function () { LV = b.getAttribute("data-lv"); renderPick(); });
    });
    UI.body.querySelectorAll("[data-story]").forEach(function (b) {
      b.addEventListener("click", function () { startQuiz(b.getAttribute("data-story")); });
    });
  }

  /* ---------- تشغيل الاختبار ---------- */
  function startQuiz(storyId) {
    var st = stories().filter(function (s) { return s.id === storyId; })[0];
    if (!st) { toast("الدرس مش موجود"); return; }
    var q = buildQuiz(st);
    if (!q) { toast("الدرس ده مفيهوش كلمات كفاية للاختبار"); return; }
    Q = q;
    renderQuiz();
  }

  function renderQuiz() {
    if (!Q) { renderHome(); return; }
    head("اختبار: " + (Q.titleAr || Q.title), Q.level + " · 5 أسئلة");
    var it = Q.items[Q.i];
    var pct = Math.round((Q.i / Q.items.length) * 100);
    var h = '<div class="hkp-bar"><i style="width:' + pct + '%"></i></div>';
    h += '<div class="hkp-meta"><span>سؤال <b>' + (Q.i + 1) + "</b> من " + Q.items.length + "</span><span>✓ <b>" + Q.correct + "</b></span></div>";

    if (it.dir === "en2ar") {
      h += '<div class="hkp-q">إيه معنى الكلمة دي؟<span class="hkp-big">' + lat(it.en) + "</span></div>";
      h += '<div class="hkp-qsub">اختار المعنى العربي الصح</div>';
    } else {
      h += '<div class="hkp-q">أنهي كلمة إنجليزي معناها:<span class="hkp-big">' + esc(it.ar) + "</span></div>";
      h += '<div class="hkp-qsub">اختار الكلمة الصح</div>';
    }
    it.options.forEach(function (o, i) {
      var txt = it.dir === "en2ar" ? esc(o) : lat(o);
      h += '<button type="button" class="hkp-opt" data-i="' + i + '"><span class="hkp-mark"></span><span class="hkp-grow">' + txt + "</span></button>";
    });
    h += '<div id="hkpFb"></div><div id="hkpNext"></div>';
    body(h);

    UI.body.querySelectorAll(".hkp-opt").forEach(function (b) {
      b.addEventListener("click", function () { answer(parseInt(b.getAttribute("data-i"), 10)); });
    });
  }

  function answer(i) {
    var it = Q.items[Q.i];
    var ok = i === it.answer;
    var opts = UI.body.querySelectorAll(".hkp-opt");
    opts.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === it.answer) { b.classList.add("hkp-ok"); b.querySelector(".hkp-mark").textContent = "✓"; }
      else if (idx === i) { b.classList.add("hkp-bad"); b.querySelector(".hkp-mark").textContent = "✕"; }
      else b.classList.add("hkp-dim");
    });
    PS.stats.answered++;
    if (ok) { Q.correct++; PS.stats.correct++; }
    else { Q.wrong.push({ en: it.en, ar: it.ar }); srsWrong(it.en, it.ar); }
    save();
    say(it.en);

    var fb = document.getElementById("hkpFb");
    if (fb) {
      fb.innerHTML = '<div class="hkp-fb ' + (ok ? "hkp-good" : "hkp-bad") + '">' +
        '<span class="hkp-fbt">' + (ok ? "✓ صح" : "✗ مش صح") + "</span>" +
        "<span>" + lat(it.en) + " = " + esc(it.ar) + "</span>" +
        (ok ? "" : '<span class="hkp-fbm"><br>اتضافت للمراجعة — هترجعلك بكرة.</span>') + "</div>";
    }
    var last = Q.i >= Q.items.length - 1;
    var nx = document.getElementById("hkpNext");
    if (nx) {
      nx.innerHTML = '<button type="button" class="hkp-btn" id="hkpGo">' + (last ? "شوف النتيجة" : "السؤال اللي بعده") + "</button>";
      document.getElementById("hkpGo").addEventListener("click", function () {
        if (last) { renderResult(); } else { Q.i++; renderQuiz(); }
      });
    }
    paintBadge();
  }

  function renderResult() {
    var total = Q.items.length, c = Q.correct;
    var pct = Math.round((c / total) * 100);
    head("نتيجة الاختبار", Q.titleAr || Q.title);
    var msg = c === total ? "ممتاز! كل الإجابات صح." : (c >= Math.ceil(total * 0.6) ? "كويس، شوية مراجعة وتثبت." : "محتاج مراجعة، والكلمات الصعبة اتسجلت.");
    var h = '<div class="hkp-card hkp-score"><div class="n"><bdi dir="ltr">' + c + " / " + total + "</bdi></div>" +
      '<div class="t">' + pct + "% · " + esc(msg) + "</div></div>";
    if (Q.wrong.length) {
      h += '<div class="hkp-sub" style="margin-top:6px">الكلمات اللي غلطت فيها</div>';
      Q.wrong.forEach(function (w) {
        h += '<div class="hkp-card hkp-row"><div class="hkp-grow"><div class="hkp-en">' + lat(w.en) + '</div><div class="hkp-ar">' + esc(w.ar) + "</div></div>" +
          '<button type="button" class="hkp-spk" data-say="' + esc(w.en) + '">🔊</button></div>';
      });
    }
    h += '<button type="button" class="hkp-btn" id="hkpAgain">اختبار تاني لنفس الدرس</button>';
    h += '<button type="button" class="hkp-btn2" id="hkpOther">اختار درس تاني</button>';
    h += '<button type="button" class="hkp-btn3" id="hkpHome">رجوع للتدريب</button>';
    body(h);
    PS.stats.quizzes++;
    PS.last = { story: Q.storyId, at: Date.now(), score: c, total: total };
    save();
    paintBadge();
    document.getElementById("hkpAgain").addEventListener("click", function () { startQuiz(Q.storyId); });
    document.getElementById("hkpOther").addEventListener("click", renderPick);
    document.getElementById("hkpHome").addEventListener("click", renderHome);
    UI.body.querySelectorAll("[data-say]").forEach(function (b) {
      b.addEventListener("click", function () { say(b.getAttribute("data-say")); });
    });
  }

  /* ---------- المراجعة (المرحلة الجاية) ---------- */
  function renderReview() {
    head("المراجعة المتباعدة", "الكلمات الصعبة ترجع بعد 1 و3 و7 أيام");
    var due = dueNow().length, total = Object.keys(PS.srs).length;
    var h = '<div class="hkp-card hkp-score"><div class="n">' + due + '</div><div class="t">كلمة مستنية المراجعة دلوقتي</div></div>';
    h += '<div class="hkp-sub">إجمالي الكلمات المسجلة: ' + total + " · المراجعة نفسها هتتفتح في التحديث الجاي.</div>";
    h += '<button type="button" class="hkp-btn2" id="hkpHome">رجوع</button>';
    body(h);
    document.getElementById("hkpHome").addEventListener("click", renderHome);
  }

  /* ---------- التشغيل ---------- */
  function boot() {
    try { shell(); } catch (e) {}
    setInterval(function () { try { syncFab(); } catch (e) {} }, 800);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.HKPractice = {
    open: open,
    close: close,
    start: startQuiz,
    pick: renderPick,
    state: PS,
    due: dueNow,
    words: wordsOf,
    reset: function () { PS = def(); save(); paintBadge(); renderHome(); }
  };
})();
