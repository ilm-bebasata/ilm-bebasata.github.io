/* ============================================================
   حكايات — hk-errors-fix.js
   إصلاح «دفتر الأخطاء»:
   1) الدفتر يخزّن معنى الكلمة من القاموس، مش ترجمة الجملة
   2) أسماء العلم (كبيرة ومش في القاموس) متدخلش الدفتر ولا اقتراح «أضف للمكتبة»
   3) ترحيل الصفوف القديمة المتسخة (معنى > 4 كلمات أو فيه علامات جملة)
   4) الصف يوضّح حالته: «محتاجة مراجعة» بدل ✓ المضللة
   ملف واحد · ES5 · من غير مكتبات · بيتحمّل بعد listenbook.js
   بيقرا: ilm_hakayat_v1 و VOCAB و STORIES و BOOKS_A1/A2/B1 (قراءة بس)
   بيكتب: hk_mistakes_v1 (تنضيف بس) و hk_errors_fix_v1 (علامة النسخة)
   ============================================================ */
(function () {
  "use strict";

  if (window.__HK_ERRORS_FIX) return;
  window.__HK_ERRORS_FIX = 1;

  var K_MIST  = "hk_mistakes_v1";
  var K_FLAG  = "hk_errors_fix_v1";
  var K_LANG  = "hk_lang_v1";
  var K_APP   = "ilm_hakayat_v1";
  var VER     = 2;
  var MAXW    = 4;                       /* أكتر من كده = جملة مش معنى */
  var SENT_P  = /[.!?؟…؛:«»"]|،/;        /* علامات جملة */

  var STATS = { fixed: 0, dropped: 0, names: 0, checked: 0 };

  /* ---------------- أدوات ---------------- */
  function str(v) { return String(v == null ? "" : v); }
  function trim(s) { return str(s).replace(/^\s+|\s+$/g, ""); }
  function arrOf(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  function byId(id) { return document.getElementById(id); }
  function lang() { try { return localStorage.getItem(K_LANG) === "en" ? "en" : "ar"; } catch (e) { return "ar"; } }
  function T(ar, en) { return lang() === "en" ? en : ar; }
  function norm(w) {
    return trim(str(w).replace(/[\u2018\u2019]/g, "'")).toLowerCase();
  }
  /* الكلمة من غير علامات ترقيم حوالينها */
  function cleanWord(w) {
    return trim(str(w)
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/^[\s"'“”«»()\[\]]+/, "")
      .replace(/[\s"'“”«»()\[\].,;:!?؟…]+$/, ""));
  }

  /* localStorage الأصلي — بنمسكه قبل أي تعديل */
  var rawGet = (function () {
    try {
      var f = window.localStorage.getItem;
      return function (k) { return f.call(window.localStorage, k); };
    } catch (e) { return function () { return null; }; }
  })();
  var rawSet = (function () {
    try {
      var f = window.localStorage.setItem;
      return function (k, v) { try { f.call(window.localStorage, k, v); return true; } catch (e) { return false; } };
    } catch (e) { return function () { return false; }; }
  })();

  /* ---------------- القاموس ---------------- */
  var DICT = null;   /* key -> [معاني مرشحة بالترتيب] */

  function isClean(ar) {
    var s = trim(ar);
    if (!s) return false;
    if (SENT_P.test(s)) return false;
    var n = s.replace(/[()«»"'“”\[\]]/g, " ").split(/\s+/).filter(function (x) { return !!x; }).length;
    return n >= 1 && n <= MAXW;
  }
  /* القاموس نفسه بيعَلّم أسماء العلم كده: «يوسف (اسم)» · «العباسية (منطقة)» */
  function isNameGloss(ar) { return /\(\s*(اسم|منطقة|مدينة|بلد|دولة|شارع|محافظة|قرية|نهر|جبل)/.test(str(ar)); }

  function buildDict() {
    if (DICT) return DICT;
    DICT = {};
    function put(w, ar) {
      var k = norm(cleanWord(w)), s = trim(ar);
      if (!k || !s) return;
      if (!DICT[k]) DICT[k] = [];
      if (DICT[k].indexOf(s) < 0) DICT[k].push(s);
    }
    /* ١) كلمات المستخدم المحفوظة (لو معناها سليم) */
    try {
      var st = JSON.parse(rawGet(K_APP) || "{}");
      var ws = (st && st.words) || {};
      for (var k in ws) { if (ws[k]) put(k, ws[k].ar); }
    } catch (e) {}
    /* ٢) حصيلة المستويات */
    var V = window.VOCAB;
    if (V) {
      for (var L in V) {
        if (!Object.prototype.hasOwnProperty.call(V, L)) continue;
        arrOf(V[L]).forEach(function (p) { if (p) put(p[0], p[1]); });
      }
    }
    /* ٣) كتب القراءة المتدرجة */
    ["BOOKS_A1", "BOOKS_A2", "BOOKS_B1"].forEach(function (name) {
      arrOf(window[name]).forEach(function (b) {
        arrOf(b && b.key).forEach(function (x) { if (x && x.w) put(x.w, x.ar); });
      });
    });
    /* ٤) قصص حكايات: gloss + key */
    arrOf(window.STORIES).forEach(function (s) {
      if (!s) return;
      var g = s.gloss;
      if (g && typeof g === "object") {
        for (var w in g) { if (Object.prototype.hasOwnProperty.call(g, w)) put(w, g[w]); }
      }
      arrOf(s.key).forEach(function (x) { if (x && x.w) put(x.w, x.ar); });
    });
    return DICT;
  }

  function meaningOf(word) {
    var d = buildDict(), list = d[norm(cleanWord(word))];
    if (!list) return "";
    for (var i = 0; i < list.length; i++) { if (isClean(list[i])) return list[i]; }
    return "";
  }

  /* اسم علم = الكلمة كبيرة في النص + مش في القاموس (أو القاموس نفسه معلّمها «اسم») */
  function isProperNoun(word) {
    var w = cleanWord(word);
    if (!w || w.length < 2) return false;
    var c = w.charAt(0);
    if (c !== c.toUpperCase()) return false;     /* مش كبيرة → مش اسم علم */
    var list = buildDict()[norm(w)];
    if (!list) return true;                      /* كبيرة ومش في القاموس */
    for (var i = 0; i < list.length; i++) { if (isNameGloss(list[i])) return true; }
    return false;
  }

  /* ---------------- تنضيف صف ---------------- */
  /* بيرجّع: 1 = اتغيّر · 0 = سليم زي ما هو · -1 = لازم يتشال */
  function sanitizeItem(it) {
    if (!it || typeof it !== "object") return -1;
    STATS.checked++;
    var w = cleanWord(it.w);
    if (!w) return -1;
    var r = 0;
    if (it.w !== w) { it.w = w; r = 1; }                    /* نشيل الترقيم من الكلمة */
    if (isProperNoun(w)) { STATS.names++; return -1; }      /* أسماء العلم مش من هنا */
    if (it.ar && isClean(it.ar)) return r;                  /* المعنى سليم */
    var m = meaningOf(w);
    if (m) {
      if (trim(it.ar) !== m) { it.ar = m; it.fx = 1; STATS.fixed++; return 1; }
      return r;
    }
    if (trim(it.ar)) { STATS.dropped++; return -1; }        /* كان جملة ومفيش بديل */
    it.ar = "";                                             /* مالوش معنى من الأصل */
    return r;
  }

  function sanitizeList(items) {
    if (!items || typeof items.length !== "number") return false;
    var out = [], changed = false, i, r;
    for (i = 0; i < items.length; i++) {
      r = sanitizeItem(items[i]);
      if (r < 0) { changed = true; continue; }
      if (r > 0) changed = true;
      out.push(items[i]);
    }
    if (out.length !== items.length) {
      items.length = 0;
      for (i = 0; i < out.length; i++) items.push(out[i]);
      changed = true;
    }
    return changed;
  }

  function liveItems() {
    try {
      if (window.HKListenBook && typeof window.HKListenBook.mistakes === "function") {
        return window.HKListenBook.mistakes();
      }
    } catch (e) {}
    return null;
  }

  /* ---------------- اعتراض التخزين ---------------- */
  function patchStorage() {
    var LS;
    try { LS = window.localStorage; } catch (e) { return; }
    if (!LS) return;
    var g = LS.getItem, s = LS.setItem;
    if (!g || !s) return;
    try {
      LS.getItem = function (k) {
        var v = g.call(LS, k);
        if (k !== K_MIST || !v) return v;
        try {
          var o = JSON.parse(v);
          if (o && o.items) { sanitizeList(o.items); o.v = VER; return JSON.stringify(o); }
        } catch (e) {}
        return v;
      };
    } catch (e) {}
    try {
      LS.setItem = function (k, v) {
        if (k === K_MIST && v) {
          try {
            var o = JSON.parse(v);
            if (o && o.items) {
              sanitizeList(o.items);
              o.v = VER;
              v = JSON.stringify(o);
              var live = liveItems();
              if (live) sanitizeList(live);     /* نظّب اللي في الذاكرة كمان */
            }
          } catch (e) {}
        }
        return s.call(LS, k, v);
      };
    } catch (e) {}
  }

  /* ---------------- الترحيل ---------------- */
  function migrate() {
    var changed = false, stored = null;
    try { stored = JSON.parse(rawGet(K_MIST) || "null"); } catch (e) {}
    if (stored && stored.items) {
      if (sanitizeList(stored.items)) changed = true;
      stored.v = VER;
    }
    var live = liveItems();
    if (live) { if (sanitizeList(live)) changed = true; }
    if (changed && stored && stored.items) {
      rawSet(K_MIST, JSON.stringify(stored));
      rawSet(K_FLAG, JSON.stringify({ v: VER, at: (new Date()).getTime(), fixed: STATS.fixed, dropped: STATS.dropped, names: STATS.names }));
      refreshChip();
      rerenderIfOpen();
    }
  }

  function refreshChip() {
    var chip = byId("hkmChip");
    if (!chip) return;
    var live = liveItems();
    var n = live ? live.length : 0;
    var b = chip.querySelector("b");
    if (b) b.textContent = String(n);
    chip.__sig = null;               /* نخلي listenbook يعيد الرسم في الدورة الجاية */
  }

  function notebookOpen() {
    var r = byId("hkmRoot");
    return !!(r && (" " + r.className + " ").indexOf(" on ") > -1);
  }
  function rerenderIfOpen() {
    if (!notebookOpen()) return;
    try { if (window.HKListenBook && HKListenBook.openNotebook) HKListenBook.openNotebook(); } catch (e) {}
  }

  /* ---------------- الشكل: صف الدفتر ---------------- */
  var CSS = [
    ".hkm-state{display:inline-block;font-size:10.5px;font-weight:900;padding:3px 9px;border-radius:99px;",
    "background:#3A2A12;color:#FFC69B;border:1px solid #6A4A1E;margin:7px 6px 0 0;line-height:1.5}",
    ".hkm-fx{font-size:10.5px;font-weight:700;color:#8FE0A8;margin-top:6px;line-height:1.6}",
    ".hkm-it .hkm-del{width:44px;height:44px;background:#1A2740;border:1px solid #2A3B55;color:#C9D6E8;",
    "font-size:15px;border-radius:12px;display:flex;align-items:center;justify-content:center}",
    ".hkm-ar.miss{color:#FFC69B;font-weight:700}",
    ".hkm-tag{clear:both}",
    ".hkn-name{opacity:.45;font-weight:800}"
  ].join("");

  function injectCSS() {
    if (byId("hkn-fix-css")) return;
    var s = document.createElement("style");
    s.id = "hkn-fix-css";
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  function findItem(id) {
    var live = liveItems(), i;
    if (!live) return null;
    for (i = 0; i < live.length; i++) { if (live[i] && live[i].id === id) return live[i]; }
    return null;
  }

  function decorateRows() {
    var body = byId("hkmBody");
    if (!body) return;
    var rows = body.querySelectorAll(".hkm-it"), i;
    for (i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.getAttribute("data-hkfx") === "1") continue;
      row.setAttribute("data-hkfx", "1");
      var del = row.querySelector(".hkm-del");
      var it = del ? findItem(del.getAttribute("data-del")) : null;
      if (del) {
        del.innerHTML = "&#128465;";                 /* 🗑 بدل ✓ المضللة */
        del.setAttribute("aria-label", T("شيلها من الدفتر", "Remove from the book"));
        del.setAttribute("title", T("شيلها من الدفتر", "Remove from the book"));
      }
      var host = row.querySelector(".t") || row;
      if (it && !trim(it.ar)) {
        var arEl = row.querySelector(".hkm-ar");
        if (!arEl) {
          arEl = document.createElement("div");
          arEl.className = "hkm-ar miss";
          var ctxEl = row.querySelector(".hkm-ctx");
          if (ctxEl && ctxEl.parentNode) ctxEl.parentNode.insertBefore(arEl, ctxEl);
          else host.appendChild(arEl);
        }
        arEl.className = "hkm-ar miss";
        arEl.textContent = T("المعنى مش متسجل", "No meaning saved");
      }
      var st = document.createElement("span");
      st.className = "hkm-state";
      st.textContent = T("محتاجة مراجعة", "Needs review");
      host.appendChild(st);
      if (it && it.fx) {
        var fx = document.createElement("div");
        fx.className = "hkm-fx";
        fx.textContent = T("المعنى اتظبط من القاموس", "Meaning fixed from the dictionary");
        host.appendChild(fx);
      }
    }
  }

  /* ---------------- الشكل: شيت الكلمة ---------------- */
  function decorateSheet() {
    var wEl = byId("shWord"), btn = byId("shAdd");
    if (!btn || !wEl) return;
    var name = isProperNoun(wEl.textContent || "");
    if (name) {
      btn.disabled = true;
      btn.classList.add("hkn-name");
      btn.textContent = T("اسم علم — مش بيتحفظ في المكتبة", "Proper name — not saved to the library");
    } else {
      btn.disabled = false;
      btn.classList.remove("hkn-name");
    }
  }

  /* حماية إضافية: لو الزر اتفعّل بأي طريقة، نمنع الإضافة */
  function guardAdd() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      var b = (t && t.closest) ? t.closest("#shAdd") : null;
      if (!b) return;
      var wEl = byId("shWord");
      if (wEl && isProperNoun(wEl.textContent || "")) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  /* ---------------- مراقبة الشكل ---------------- */
  var TICK = null;
  function tick() {
    injectCSS();
    if (notebookOpen()) decorateRows();
    var sh = byId("sheet");
    if (sh && (" " + sh.className + " ").indexOf(" on ") > -1) decorateSheet();
  }
  function schedule() {
    if (TICK) return;
    TICK = setTimeout(function () { TICK = null; try { tick(); } catch (e) {} }, 120);
  }
  function watchDom() {
    if (!window.MutationObserver || !document.body) return;
    var mo = new MutationObserver(function () { schedule(); });
    try {
      mo.observe(document.body, {
        childList: true, subtree: true,
        attributes: true, attributeFilter: ["class"]
      });
    } catch (e) {}
    schedule();
  }

  /* شبكة أمان: أي حاجة عدت من غير ما نلقطها */
  function sweep() {
    var changed = false, stored = null;
    try { stored = JSON.parse(rawGet(K_MIST) || "null"); } catch (e) {}
    if (stored && stored.items) { if (sanitizeList(stored.items)) changed = true; }
    var live = liveItems();
    if (live) { if (sanitizeList(live)) changed = true; }
    if (changed) {
      if (stored && stored.items) rawSet(K_MIST, JSON.stringify(stored));
      refreshChip();
      rerenderIfOpen();
    }
  }

  /* ---------------- تشغيل ---------------- */
  function boot() {
    buildDict();
    patchStorage();
    injectCSS();
    migrate();
    guardAdd();
    watchDom();
    setInterval(function () { try { sweep(); } catch (e) {} }, 2000);
  }

  window.HKErrorsFix = {
    version: VER,
    stats: function () { return STATS; },
    meaningOf: meaningOf,
    isProperNoun: isProperNoun,
    isClean: isClean,
    dictSize: function () { return Object.keys(buildDict()).length; },
    sweep: sweep
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
