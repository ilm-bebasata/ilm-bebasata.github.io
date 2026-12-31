/* ============================================================================
   حكايات · hk-cardbg.js — خلفيات الفلاش كاردز (v104)
   ----------------------------------------------------------------------------
   بيعمل إيه:
   1) خلفيات للكاردز مبنية بالكود (CSS gradients + patterns) — صفر صور خارجية
      وصفر خطوط ويب، فالتطبيق بيفضل شغال أوفلاين.
   2) زرار صغير 44×44 في هيدر شاشة الكروت («خلفية») بيفتح شيت بسيط،
      مش شريط نقط دايم بيزحم الشاشة.
   3) الاختيار بيتحفظ لكل درس (وقصته) ولكل مستوى في localStorage:
      hk_cardbg_v1 = { v:2, byStory:{...}, byLevel:{...} }
      ولو مفيش اختيار: نفس الافتراضي القديم لكل مستوى زي ما هو.
   4) مش بيلمس منطق الكاردز: لا تقليب، لا SRS، لا نطق، لا تقدم ولا صعوبة.
   ----------------------------------------------------------------------------
   ES5 · من غير مكتبات · RTL · موبايل أولًا
   ========================================================================== */
(function () {
  "use strict";

  var KEY = "hk_cardbg_v1";     /* اختيارات الخلفية */
  var K_LEVEL = "hk_last_level"; /* آخر مستوى اتفتح (مشترك مع باقي الملفات) */
  var K_STORY = "hk_last_story"; /* آخر قصة اتفتحت (بنكتبه إحنا) */
  var K_LANG = "hk_lang_v1";

  /* الافتراضي لكل مستوى — نفس ترتيب النسخة القديمة بالحرف،
     فأي مستخدم عنده اختيار قديم (1..6) هيلاقي نفس الشكل. */
  var DEFAULT = { A1: 5, A2: 3, B1: 2, B2: 4, C1: 6, C2: 1 };

  /* الثيمات: ألوان الوش/الضهر/الخلفية. كله CSS خالص. */
  var THEMES = [
    { n: 1, mood: "calm", ar: "بسيط", en: "Plain",
      bg: "var(--ink-3)", f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 2, mood: "calm", ar: "نجوم", en: "Starry",
      bg: "radial-gradient(circle,var(--brand-soft) 0 1px,transparent 1.7px)," +
          "radial-gradient(circle,var(--brand-soft) 0 1px,transparent 1.7px)," +
          "radial-gradient(120% 80% at 50% 0%,var(--ink-3) 0%,var(--ink-3) 72%)",
      bgSize: "46px 46px,71px 71px,auto", bgPos: "0 0,23px 31px,0 0",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 3, mood: "calm", ar: "بحر", en: "Sea",
      bg: "radial-gradient(120% 80% at 50% 0%,var(--ink-3) 0%,var(--ink-3) 68%)",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 4, mood: "calm", ar: "غروب", en: "Sunset",
      bg: "radial-gradient(120% 80% at 50% 0%,var(--ink-3) 0%,var(--ink-3) 68%)",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 5, mood: "fun", ar: "حديقة", en: "Garden",
      bg: "radial-gradient(120% 80% at 50% 0%,var(--ink-3) 0%,var(--ink-3) 68%)",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 6, mood: "fun", ar: "شبكة", en: "Grid",
      bg: "repeating-linear-gradient(0deg,var(--ok-soft) 0 1px,transparent 1px 26px)," +
          "repeating-linear-gradient(90deg,var(--ok-soft) 0 1px,transparent 1px 26px)," +
          "var(--ink-3)",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 7, mood: "fun", ar: "فجر", en: "Dawn",
      bg: "linear-gradient(180deg,var(--ink-3) 0%,var(--ink-3) 44%,var(--ink-3) 100%)",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" },
    { n: 8, mood: "fun", ar: "احتفال", en: "Confetti",
      bg: "radial-gradient(circle,var(--warm-soft) 0 2.6px,transparent 3.2px)," +
          "radial-gradient(circle,var(--brand-soft) 0 2px,transparent 2.6px)," +
          "radial-gradient(circle,var(--bad-soft) 0 2.2px,transparent 2.8px)," +
          "var(--ink-3)",
      bgSize: "58px 58px,36px 36px,47px 47px,auto",
      bgPos: "0 0,17px 21px,29px 11px,0 0",
      f1: "var(--ink-3)", f2: "var(--ink-3)", b: "var(--ink-3)" }
  ];

  var TXT = {
    ar: {
      btn: "خلفية الكروت",
      title: "خلفية الكروت",
      calm: "هادية — مريحة للعين بالليل",
      fun: "مشجعة — لما تحب الحماس",
      note: "الاختيار بيتحفظ للدرس ده لوحده. مش بيغيّر مستوى الصعوبة ولا تقدمك.",
      level: "مستوى ",
      close: "إغلاق"
    },
    en: {
      btn: "Card background",
      title: "Card background",
      calm: "Calm — easy on the eyes at night",
      fun: "Uplifting — when you want energy",
      note: "Saved for this lesson only. It doesn't change difficulty or your progress.",
      level: "Level ",
      close: "Close"
    }
  };

  /* ---------------- أدوات صغيرة ---------------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lang() {
    return String(lsGet(K_LANG) || "").toLowerCase().indexOf("en") === 0 ? "en" : "ar";
  }
  function T() { return TXT[lang()]; }
  function themeByN(n) {
    for (var i = 0; i < THEMES.length; i++) { if (THEMES[i].n === Number(n)) { return THEMES[i]; } }
    return THEMES[0];
  }
  function level() {
    var v = String(lsGet(K_LEVEL) || "");
    return /^[ABC][12]$/.test(v) ? v : "A1";
  }
  function readStore() {
    var raw = null;
    try { raw = JSON.parse(lsGet(KEY) || "null"); } catch (e) { raw = null; }
    if (!raw || typeof raw !== "object") { return { v: 2, byLevel: {}, byStory: {} }; }
    if (raw.v === 2) {
      return { v: 2, byLevel: raw.byLevel || {}, byStory: raw.byStory || {} };
    }
    /* النسخة القديمة: خريطة مستوى → رقم. بنرقّيها من غير ما نضيّع اختيار حد. */
    return { v: 2, byLevel: raw, byStory: {} };
  }
  function writeStore(s) { lsSet(KEY, JSON.stringify({ v: 2, byLevel: s.byLevel, byStory: s.byStory })); }

  /* الدرس الحالي: قصة الكارت اللي قدامه، وإلا آخر قصة اتفتحت */
  function currentStory() {
    try {
      if (typeof FC !== "undefined" && FC && FC.deck && FC.deck.length && FC.i < FC.deck.length) {
        if (typeof S !== "undefined" && S && S.words) {
          var w = S.words[FC.deck[FC.i]];
          if (w && w.story) { return String(w.story); }
        }
      }
    } catch (e) {}
    return String(lsGet(K_STORY) || "");
  }
  function storyTitle(id) {
    try {
      if (id && typeof STORIES !== "undefined" && STORIES) {
        for (var i = 0; i < STORIES.length; i++) {
          if (String(STORIES[i].id) === String(id)) { return STORIES[i].titleAr || ""; }
        }
      }
    } catch (e) {}
    return "";
  }
  function resolveN() {
    var s = readStore();
    var sid = currentStory();
    if (sid && s.byStory[sid]) { return Number(s.byStory[sid]); }
    var L = level();
    if (s.byLevel[L]) { return Number(s.byLevel[L]); }
    return DEFAULT[L] || 1;
  }
  function saveN(n) {
    var s = readStore();
    var sid = currentStory();
    if (sid) { s.byStory[sid] = n; }
    s.byLevel[level()] = n;
    writeStore(s);
  }

  /* ---------------- الرسم ---------------- */
  function paintLayers(el, t) {
    if (!el) { return; }
    el.style.background = t.bg;
    el.style.backgroundColor = "";
    el.style.backgroundSize = t.bgSize || "auto";
    el.style.backgroundPosition = t.bgPos || "0 0";
    el.style.backgroundRepeat = t.bgSize ? "repeat" : "repeat";
  }

  function bgLayer() {
    var sec = document.getElementById("s-cards");
    if (!sec) { return null; }
    var el = sec.querySelector(".fcbg");
    if (!el) {
      el = document.createElement("div");
      el.className = "fcbg";
      el.setAttribute("aria-hidden", "true");
      sec.insertBefore(el, sec.firstChild);
    }
    return el;
  }

  function paint(n) {
    var sec = document.getElementById("s-cards");
    if (!sec) { return; }
    var t = themeByN(n);
    var el = bgLayer();
    paintLayers(el, t);
    sec.setAttribute("data-fcbg", String(t.n));
    sec.style.setProperty("--fct-f1", t.f1);
    sec.style.setProperty("--fct-f2", t.f2);
    sec.style.setProperty("--fct-b", t.b);
    markSelected(t.n);
  }

  function markSelected(n) {
    var opts = document.querySelectorAll(".fcbg-opt");
    for (var i = 0; i < opts.length; i++) {
      opts[i].setAttribute("aria-checked", Number(opts[i].getAttribute("data-bg")) === Number(n) ? "true" : "false");
    }
  }

  /* ---------------- الزرار + الشيت ---------------- */
  var sheet = null, scrim = null, btn = null, lastFocus = null, sheetLang = null;

  function buildButton() {
    var sec = document.getElementById("s-cards");
    if (!sec || sec.querySelector(".fcbg-btn")) { return; }
    var top = sec.querySelector(".top");
    if (!top) { return; }
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fcbg-btn";
    btn.setAttribute("aria-label", T().btn);
    btn.setAttribute("title", T().btn);
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"></circle>' +
      '<circle cx="9" cy="9.5" r="1.3" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="15" cy="9.5" r="1.3" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="9.5" cy="15" r="1.3" fill="currentColor" stroke="none"></circle>' +
      '<circle cx="15.5" cy="14.5" r="1.3" fill="currentColor" stroke="none"></circle>' +
      '</svg>';
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (sheet && sheet.classList.contains("on")) { closeSheet(); } else { openSheet(); }
    });
    top.appendChild(btn);
  }

  function buildSheet() {
    if (!document.body) { return; }
    /* لو المستخدم غيّر لغة الواجهة، بنعيد بناء الشيت بالنصوص الجديدة */
    if (sheet && sheetLang !== lang()) {
      if (sheet.parentNode) { sheet.parentNode.removeChild(sheet); }
      if (scrim && scrim.parentNode) { scrim.parentNode.removeChild(scrim); }
      sheet = null; scrim = null;
    }
    if (sheet) { return; }
    sheetLang = lang();
    scrim = document.createElement("div");
    scrim.className = "fcbg-scrim";
    scrim.addEventListener("click", closeSheet);

    sheet = document.createElement("div");
    sheet.className = "fcbg-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-labelledby", "fcbgTitle");

    var t = T();
    var html =
      '<div class="fcbg-grab"></div>' +
      '<div class="fcbg-head">' +
        '<div class="fcbg-h1"><b id="fcbgTitle">' + t.title + '</b><span id="fcbgSub"></span></div>' +
        '<button type="button" class="fcbg-x" id="fcbgClose" aria-label="' + t.close + '">✕</button>' +
      '</div>' +
      '<div class="fcbg-grp">' + t.calm + '</div>' +
      '<div class="fcbg-grid" id="fcbgGridCalm" role="radiogroup" aria-label="' + t.calm + '"></div>' +
      '<div class="fcbg-grp">' + t.fun + '</div>' +
      '<div class="fcbg-grid" id="fcbgGridFun" role="radiogroup" aria-label="' + t.fun + '"></div>' +
      '<p class="fcbg-note">' + t.note + '</p>';
    sheet.innerHTML = html;
    document.body.appendChild(scrim);
    document.body.appendChild(sheet);

    sheet.querySelector("#fcbgClose").addEventListener("click", closeSheet);
    fillGrids();
  }

  function fillGrids() {
    var calm = sheet.querySelector("#fcbgGridCalm");
    var fun = sheet.querySelector("#fcbgGridFun");
    var L = lang();
    for (var i = 0; i < THEMES.length; i++) {
      var th = THEMES[i];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "fcbg-opt";
      b.setAttribute("data-bg", String(th.n));
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.setAttribute("aria-label", (L === "en" ? th.en : th.ar));
      b.innerHTML = '<span class="sw" aria-hidden="true"></span><span class="nm">' +
                    (L === "en" ? th.en : th.ar) + "</span>";
      paintLayers(b.querySelector(".sw"), th);
      b.addEventListener("click", function () {
        var n = Number(this.getAttribute("data-bg"));
        saveN(n);
        paint(n);
        closeSheet();
      });
      (th.mood === "calm" ? calm : fun).appendChild(b);
    }
  }

  function subtitle() {
    var sid = currentStory();
    var ttl = storyTitle(sid);
    var L = level();
    if (ttl) { return ttl + " · " + L; }
    return T().level + L;
  }

  function openSheet() {
    buildSheet();
    if (!sheet) { return; }
    lastFocus = document.activeElement;
    var sub = sheet.querySelector("#fcbgSub");
    if (sub) { sub.textContent = subtitle(); }
    markSelected(resolveN());
    scrim.classList.add("on");
    sheet.classList.add("on");
    if (btn) { btn.setAttribute("aria-expanded", "true"); }
    try { document.body.classList.add("fcbg-open"); } catch (e) {}
    try { document.body.style.overflow = "hidden"; } catch (e) {}
    var x = sheet.querySelector("#fcbgClose");
    if (x) { try { x.focus({ preventScroll: true }); } catch (e) {} }
  }

  function closeSheet() {
    if (!sheet) { return; }
    sheet.classList.remove("on");
    if (scrim) { scrim.classList.remove("on"); }
    if (btn) { btn.setAttribute("aria-expanded", "false"); }
    try { document.body.classList.remove("fcbg-open"); } catch (e) {}
    try { document.body.style.overflow = ""; } catch (e) {}
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------------- الربط مع التطبيق ---------------- */
  function mount() {
    buildButton();
    paint(resolveN());
    /* لو النسخة القديمة سايبة شريط نقط، نشيله (بيزحم الشاشة) */
    var old = document.querySelector("#s-cards .fcpick");
    if (old && old.parentNode) { old.parentNode.removeChild(old); }
  }

  /* أي تغيير في الدرس/المستوى وإحنا على شاشة الكروت: نرسم الخلفية على طول */
  function syncSoon() {
    try {
      var sec = document.getElementById("s-cards");
      if (!sec || (" " + sec.className + " ").indexOf(" on ") < 0) { return; }
      var want = String(themeByN(resolveN()).n);
      if (sec.getAttribute("data-fcbg") !== want) { paint(resolveN()); }
    } catch (e) {}
  }

  function hook() {
    try {
      document.addEventListener("click", function () { setTimeout(syncSoon, 40); setTimeout(syncSoon, 220); }, true);
    } catch (e) {}
    try {
      if (window.MutationObserver) {
        new MutationObserver(function () { setTimeout(syncSoon, 40); })
          .observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      }
    } catch (e) {}
    /* تتبّع القصة/المستوى اللي بيتفتح (نفس اللي كان بيعمله البلوك القديم) */
    try {
      if (typeof window.openStory === "function" && !window.__hkCardbgStoryHook) {
        var _open = window.openStory;
        window.openStory = function (id) {
          try {
            if (typeof STORIES !== "undefined" && STORIES) {
              for (var i = 0; i < STORIES.length; i++) {
                if (String(STORIES[i].id) === String(id) && STORIES[i].level) {
                  lsSet(K_LEVEL, STORIES[i].level);
                  break;
                }
              }
            }
            lsSet(K_STORY, String(id));
          } catch (e) {}
          var r = _open.apply(this, arguments);
          /* الخلفية تتغير فورًا لو إحنا على شاشة الكروت (مش بعد ~800ms) */
          try {
            var sec = document.getElementById("s-cards");
            if (sec && (" " + sec.className + " ").indexOf(" on ") > -1) {
              paint(resolveN());
              setTimeout(function () { try { paint(resolveN()); } catch (e) {} }, 60);
            }
          } catch (e) {}
          return r;
        };
        window.__hkCardbgStoryHook = true;
      }
    } catch (e) {}

    /* كل مرة ندخل شاشة الكروت: نظبط الزرار والخلفية حسب الدرس */
    try {
      if (typeof window.go === "function" && !window.__hkCardbgGoHook) {
        var _go = window.go;
        window.go = function (id) {
          var r = _go.apply(this, arguments);
          if (id === "s-cards") { setTimeout(mount, 0); }
          return r;
        };
        window.__hkCardbgGoHook = true;
      }
    } catch (e) {}

    try {
      if (typeof window.startCards === "function" && !window.__hkCardbgStartHook) {
        var _start = window.startCards;
        window.startCards = function () {
          var r = _start.apply(this, arguments);
          setTimeout(mount, 0);
          return r;
        };
        window.__hkCardbgStartHook = true;
      }
    } catch (e) {}

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sheet && sheet.classList.contains("on")) { closeSheet(); }
    });

    /* أي ضغط على تاب «مراجعة» → نظبط بعد ما الشاشة تفتح */
    document.addEventListener("click", function (e) {
      var t = e.target;
      try {
        if (t && t.closest && t.closest('[data-nav="s-cards"]')) { setTimeout(mount, 60); }
      } catch (err) {}
    }, true);

    mount();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hook);
  } else {
    hook();
  }
})();
