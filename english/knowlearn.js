/*!
 * knowlearn.js — وحدة «أعرفها / هتعلمها» لتطبيق حكايات
 * ES5 · من غير أي مكتبات · متلمسش index.html
 * بتشتغل لوحدها على شاشة مقدمة الدرس (#s-intro) وبتتكامل مع مكتبة التطبيق (S.words + save) لو موجودة،
 * ولو مش موجودة بتحفظ في localStorage: hk_learn_v1 و hk_know_v1.
 */
(function () {
  "use strict";

  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.HKKnowLearn) return;

  var K_LEARN = "hk_learn_v1";   /* الكلمات اللي بتتعلمها: {key:{en,ar,streak,lib,ts}} */
  var K_KNOW  = "hk_know_v1";    /* الكلمات اللي عرفتها: {key:{en,ar,ts}} */
  var PROMOTE_AT = 3;            /* 3 صح متتاليين في المراجعة → من بتعلم لعرفت */

  /* ================= تخزين ================= */
  function readStore(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return {};
      var o = JSON.parse(raw);
      if (!o || typeof o !== "object" || o instanceof Array) return {};
      return o;
    } catch (e) { return {}; }
  }
  function writeStore(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch (e) {}
  }
  function size(o) {
    var n = 0, k;
    for (k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) n++; }
    return n;
  }

  var L = readStore(K_LEARN);
  var W = readStore(K_KNOW);

  /* نفس تطبيع التطبيق: ’ → ' + lowercase */
  function nk(w) {
    try {
      return String(w == null ? "" : w).replace(/\u2019/g, "'").replace(/^\s+|\s+$/g, "").toLowerCase();
    } catch (e) { return ""; }
  }
  function isKnown(k) { return !!(k && W[k]); }
  function isLearn(k) { return !!(k && L[k]); }
  function counts() { return { learn: size(L), know: size(W) }; }

  /* ================= توست ================= */
  function say(msg) {
    try { if (typeof window.toast === "function") { window.toast(msg); return; } } catch (e) {}
  }

  /* ================= مكتبة التطبيق (extra.js / app.v5.js) ================= */
  /* بيرجع true لو الكلمة بقت في المكتبة */
  function libAdd(word, ar) {
    try {
      if (!window.S || !S.words || typeof window.save !== "function") return false;
      var k = nk(word);
      if (!k) return false;
      if (S.words[k]) return false;                    /* موجودة خلاص */
      S.words[k] = {
        en: word,
        ar: ar || "",
        story: (window.R && R.story && R.story.id) ? R.story.id : "",
        ctx: "",
        ts: Date.now()
      };
      window.save();
      try { if (typeof window.renderMine === "function") window.renderMine(); } catch (e) {}
      try { if (typeof window.renderHome === "function") window.renderHome(); } catch (e) {}
      return true;
    } catch (e) { return false; }
  }
  function libRemove(word) {
    try {
      if (!window.S || !S.words || typeof window.save !== "function") return;
      var k = nk(word);
      if (!S.words[k]) return;
      delete S.words[k];
      window.save();
      try { if (typeof window.renderMine === "function") window.renderMine(); } catch (e) {}
      try { if (typeof window.renderHome === "function") window.renderHome(); } catch (e) {}
    } catch (e) {}
  }

  /* ================= الحالة ================= */
  function addLearn(word, ar) {
    var k = nk(word);
    if (!k) return;
    var prev = L[k] || {};
    var added = libAdd(word, ar);
    L[k] = {
      en: word,
      ar: ar || prev.ar || "",
      streak: prev.streak || 0,
      lib: (prev.lib || added) ? 1 : 0,   /* lib=1 معناها إحنا اللي ضفناها للمكتبة */
      ts: Date.now()
    };
    if (W[k]) delete W[k];
    writeStore(K_LEARN, L);
    writeStore(K_KNOW, W);
    refresh();
  }

  function addKnow(word, ar) {
    var k = nk(word);
    if (!k) return;
    var prev = W[k] || {};
    W[k] = {
      en: word,
      ar: ar || (L[k] && L[k].ar) || prev.ar || "",
      ts: Date.now()
    };
    if (L[k]) delete L[k];
    writeStore(K_LEARN, L);
    writeStore(K_KNOW, W);
    refresh();
  }

  /* حذف بتراجع: بنشيل الكلمة فورًا (الإحساس سريع) وبنسيب 5 ثواني «تراجع».
     قبل كده كانت دوسة غلط واحدة تضيّع الكلمة نهائي من غير تأكيد ولا رجوع. */
  function hkUndoBar(msg, undo) {
    var old = document.getElementById("hkUndoBar");
    if (old && old.parentNode) { old.parentNode.removeChild(old); }
    var bar = document.createElement("div");
    bar.id = "hkUndoBar";
    bar.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:104px;z-index:2147483000;" +
      "display:flex;align-items:center;gap:12px;max-width:88vw;padding:11px 14px;border-radius:14px;" +
      "background:#223C45;color:#EAF2F5;font:700 14px/1.4 Cairo,system-ui,sans-serif;" +
      "box-shadow:0 10px 30px rgba(0,0,0,.45);direction:rtl";
    var t = document.createElement("span");
    t.textContent = msg;
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "تراجع";
    b.style.cssText = "border:0;border-radius:10px;padding:8px 12px;background:#3FD4C0;color:#07201D;font:800 14px/1 inherit;cursor:pointer";
    bar.appendChild(t); bar.appendChild(b);
    document.body.appendChild(bar);
    var done = false;
    var timer = setTimeout(function () { done = true; if (bar.parentNode) bar.parentNode.removeChild(bar); }, 5000);
    b.onclick = function () {
      if (done) return;
      done = true; clearTimeout(timer);
      if (bar.parentNode) bar.parentNode.removeChild(bar);
      try { undo(); } catch (e) {}
    };
  }

  function forget(word) {
    var k = nk(word);
    if (!k) return;
    var snapL = L[k] ? JSON.parse(JSON.stringify(L[k])) : null;
    var snapW = W[k] ? JSON.parse(JSON.stringify(W[k])) : null;
    var snapS = (window.S && S.words && S.words[k]) ? JSON.parse(JSON.stringify(S.words[k])) : null;
    var wasLib = !!(L[k] && L[k].lib) || !!snapS;
    delete L[k];
    delete W[k];
    writeStore(K_LEARN, L);
    writeStore(K_KNOW, W);
    if (wasLib) libRemove(word);
    refresh();
    hkUndoBar('اتشالت «' + word + '»', function () {
      if (snapL) L[k] = snapL;
      if (snapW) W[k] = snapW;
      writeStore(K_LEARN, L);
      writeStore(K_KNOW, W);
      if (snapS && window.S && S.words) { S.words[k] = snapS; try { if (typeof window.save === "function") window.save(); } catch (e) {} }
      try { if (typeof window.renderMine === "function") window.renderMine(); } catch (e) {}
      try { if (typeof window.renderHome === "function") window.renderHome(); } catch (e) {}
      refresh();
    });
  }

  /* ================= CSS ================= */
  var CSS =
    "#introBody .hkkl-bar{direction:rtl;display:flex;align-items:center;flex-wrap:wrap;gap:6px;" +
      "background:#1B2A31;color:#F1F7FB;border:1px solid #37464F;border-radius:14px;" +
      "padding:10px 14px;margin:2px 0 12px;font-size:13px;font-weight:800;line-height:1.6}" +
    "#introBody .hkkl-bar b{color:#58CC02;font-size:16px;font-weight:900;margin:0 4px}" +
    "#introBody .hkkl-bar .hkkl-sep{color:#41555F;margin:0 2px}" +
    "#introBody .hkkl-bar .hkkl-line{flex:1 1 100%;display:block;text-align:right;unicode-bidi:isolate}" +
    "#introBody .hkkl-btns{direction:rtl;display:flex;align-items:center;flex-wrap:wrap;gap:8px;" +
      "width:100%;margin-top:9px}" +
    "#introBody .hkkl-btn{font-family:inherit!important;font-size:12.5px!important;font-weight:800!important;" +
      "line-height:1!important;letter-spacing:0!important;padding:8px 12px!important;margin:0!important;" +
      "width:auto!important;height:auto!important;min-width:0!important;min-height:40px!important;" +
      "border-radius:11px!important;border:1px solid #37464F!important;background:#1B2A31!important;" +
      "color:#F1F7FB!important;cursor:pointer!important;white-space:nowrap!important;box-shadow:none!important;" +
      "display:inline-flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;vertical-align:middle!important}" +
    "#introBody .hkkl-btn:active{background:#26363E!important}" +
    "#introBody .hkkl-know.hkkl-on{background:#58CC02!important;border-color:#58CC02!important;color:#0E1A12!important}" +
    "#introBody .hkkl-learn.hkkl-on{background:#1E3A2B!important;border-color:#58CC02!important;color:#58CC02!important}" +
    "#introBody .hkkl-dot{display:inline-block;width:6px;height:6px;border-radius:99px;background:#58CC02;" +
      "margin-inline-start:6px;vertical-align:middle}";

  function injectCSS() {
    try {
      if (document.getElementById("hkkl-css")) return;
      var st = document.createElement("style");
      st.id = "hkkl-css";
      st.appendChild(document.createTextNode(CSS));
      (document.head || document.documentElement).appendChild(st);
    } catch (e) {}
  }

  /* ================= الواجهة ================= */
  function paintCounter() {
    try {
      var bar = document.getElementById("hkklBar");
      if (!bar) return;
      var c = counts();
      /* سطر واحد اتجاهه rtl — قبل كده كان فلكس وكل جزء بيبقى عنصر لوحده،
         فترتيب «بتعلم 0 · عرفت 0» كان بيطلع مقلوب على الشاشة */
      var html = '<span class="hkkl-line" dir="rtl">بتعلم <b>' + c.learn + '</b> <span class="hkkl-sep">·</span> عرفت <b>' + c.know + '</b></span>';
      if (bar.__hkklHtml !== html) { bar.innerHTML = html; bar.__hkklHtml = html; }
    } catch (e) {}
  }

  function paintRow(row) {
    try {
      if (!row) return;
      var k = row.getAttribute("data-hk");
      if (!k) return;
      var btns = row.querySelector(".hkkl-btns");
      if (!btns) return;
      var bk = btns.querySelector(".hkkl-know");
      var bl = btns.querySelector(".hkkl-learn");
      var kn = isKnown(k), ln = isLearn(k);
      var ck = "hkkl-btn hkkl-know" + (kn ? " hkkl-on" : "");
      var tk = kn ? "✓ أعرفها" : "أعرفها";
      var cl = "hkkl-btn hkkl-learn" + (ln ? " hkkl-on" : "");
      var tl = ln ? "✓ هتعلمها" : "هتعلمها";
      if (bk) {
        if (bk.className !== ck) bk.className = ck;
        if (bk.textContent !== tk) bk.textContent = tk;
      }
      if (bl) {
        if (bl.className !== cl) bl.className = cl;
        if (bl.textContent !== tl) bl.textContent = tl;
      }
    } catch (e) {}
  }

  function refresh() {
    paintCounter();
    try {
      var body = document.getElementById("introBody");
      if (!body) return;
      var rows = body.querySelectorAll("[data-hk]");
      for (var i = 0; i < rows.length; i++) paintRow(rows[i]);
    } catch (e) {}
  }

  function decorateRow(row) {
    try {
      if (!row || !row.getAttribute) return;
      if (row.getAttribute("data-hk")) { paintRow(row); return; }
      var enEl = row.querySelector(".en");
      if (!enEl) return;
      var word = String(enEl.textContent || "").replace(/^\s+|\s+$/g, "");
      if (!word) return;
      var k = nk(word);
      if (!k) return;

      var arEl = row.querySelector(".ar");
      var ar = arEl ? String(arEl.textContent || "").split("·")[0].replace(/\s+$/g, "").replace(/^\s+/g, "") : "";

      row.setAttribute("data-hk", k);
      row.setAttribute("data-hk-ar", ar);
      try { row.style.flexWrap = "wrap"; } catch (e) {}

      var box = document.createElement("div");
      box.className = "hkkl-btns";
      box.setAttribute("dir", "rtl");

      var bk = document.createElement("button");
      bk.type = "button";
      bk.className = "hkkl-btn hkkl-know";
      bk.setAttribute("data-hk-act", "know");
      bk.innerHTML = "أعرفها";

      var bl = document.createElement("button");
      bl.type = "button";
      bl.className = "hkkl-btn hkkl-learn";
      bl.setAttribute("data-hk-act", "learn");
      bl.innerHTML = "هتعلمها";

      bk.onclick = function (ev) {
        try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (e) {}
        try {
          var kk = row.getAttribute("data-hk"), ww = word, aa = row.getAttribute("data-hk-ar") || "";
          if (isKnown(kk)) { forget(ww); say("شيلنا العلامة"); }
          else { addKnow(ww, aa); say("عرفتها ✓ مش هتظهر في التمارين"); }
          paintRow(row);
        } catch (e) {}
        return false;
      };

      bl.onclick = function (ev) {
        try { if (ev && ev.stopPropagation) ev.stopPropagation(); } catch (e) {}
        try {
          var kk = row.getAttribute("data-hk"), ww = word, aa = row.getAttribute("data-hk-ar") || "";
          if (isLearn(kk)) { forget(ww); say("شيلنا الكلمة من بتعلم"); }
          else { addLearn(ww, aa); say("اتضافت لمكتبتك — هتتعلمها"); }
          paintRow(row);
        } catch (e) {}
        return false;
      };

      box.appendChild(bk);
      box.appendChild(bl);
      row.appendChild(box);
      paintRow(row);
    } catch (e) {}
  }

  var busy = false;
  function decorate() {
    if (busy) return;
    busy = true;
    try {
      if (!document.getElementById("s-intro")) return;         /* الشاشة مش موجودة */
      var body = document.getElementById("introBody");
      if (!body) return;
      var rows = body.querySelectorAll(".vrow");
      if (!rows || !rows.length) return;                        /* الكلمات مش ظاهرة */

      var bar = document.getElementById("hkklBar");
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "hkklBar";
        bar.className = "hkkl-bar";
        bar.setAttribute("dir", "rtl");
        if (body.firstChild) body.insertBefore(bar, body.firstChild);
        else body.appendChild(bar);
      }
      paintCounter();

      for (var i = 0; i < rows.length; i++) decorateRow(rows[i]);
    } catch (e) {
    } finally { busy = false; }
  }

  function scheduleDecorate() {
    setTimeout(function () { try { decorate(); } catch (e) {} }, 0);
    setTimeout(function () { try { decorate(); } catch (e) {} }, 250);
  }

  /* ================= الخطافات ================= */
  function wrapGlobal(name, make) {
    try {
      var orig = window[name];
      if (typeof orig !== "function" || orig.__hkKnowLearnWrapped) return;
      var w = make(orig);
      w.__hkKnowLearnWrapped = true;
      window[name] = w;
    } catch (e) {}
  }

  /* 1) استبعاد الكلمات اللي عرفتها من تمارين الدرس والكويز */
  function filterItems(items) {
    if (!items || !items.length) return items;
    var out = [], i, j, it, drop, keep;
    for (i = 0; i < items.length; i++) {
      it = items[i];
      drop = false;
      if (!it || typeof it !== "object") { out.push(it); continue; }
      if (it.word && isKnown(nk(it.word))) drop = true;
      if (!drop && it.type === "match" && it.pairs && it.pairs.length) {
        keep = [];
        for (j = 0; j < it.pairs.length; j++) {
          var p = it.pairs[j];
          if (!p || !p[0] || !isKnown(nk(p[0]))) keep.push(p);
        }
        if (keep.length !== it.pairs.length) {
          if (!keep.length) drop = true;
          else it.pairs = keep;
        }
      }
      if (!drop) out.push(it);
    }
    return out;
  }

  function hookExercises() {
    wrapGlobal("startExercises", function (orig) {
      return function (items, phase) {
        var list = items;
        try { list = filterItems(items); } catch (e) { list = items; }
        return orig.call(this, list, phase);
      };
    });
  }

  /* 2) الكلمة اللي عرفتها مش بتتضاف للمراجعة */
  function hookSrs() {
    wrapGlobal("srsMark", function (orig) {
      return function (word) {
        try { if (isKnown(nk(word))) return; } catch (e) {}
        return orig.apply(this, arguments);
      };
    });
  }

  /* 3) المراجعة: استبعاد الكلمات المعروفة من الكروت */
  function currentCardKey() {
    try {
      if (window.FC && FC.deck && FC.deck.length && typeof FC.i === "number") {
        return nk(FC.deck[FC.i]);
      }
    } catch (e) {}
    return "";
  }
  function filterDeck() {
    try {
      if (!window.FC || !FC.deck || !FC.deck.length) return;
      var kept = [], removed = 0, removedBefore = 0, i;
      for (i = 0; i < FC.deck.length; i++) {
        if (isKnown(nk(FC.deck[i]))) {
          removed++;
          if (i < FC.i) removedBefore++;
        } else {
          kept.push(FC.deck[i]);
        }
      }
      if (!removed) return;
      FC.deck = kept;
      FC.i = Math.max(0, FC.i - removedBefore);
      if (typeof FC.total === "number") FC.total = Math.max(0, FC.total - removed);
    } catch (e) {}
  }
  function hookCards() {
    wrapGlobal("renderCards", function (orig) {
      return function () {
        try { filterDeck(); } catch (e) {}
        return orig.apply(this, arguments);
      };
    });

    /* 3 صح متتاليين → من «بتعلم» لـ«عرفت» */
    wrapGlobal("cardKnown", function (orig) {
      return function () {
        var k = currentCardKey();
        var r = orig.apply(this, arguments);
        try {
          if (k && L[k]) {
            L[k].streak = (L[k].streak || 0) + 1;
            if (L[k].streak >= PROMOTE_AT) {
              var w = L[k].en || k, a = L[k].ar || "";
              addKnow(w, a);
              say("خلصت «" + w + "» — اتنقلت لعرفت ✓");
            } else {
              writeStore(K_LEARN, L);
              refresh();
            }
          }
        } catch (e) {}
        return r;
      };
    });

    wrapGlobal("cardAgain", function (orig) {
      return function () {
        var k = currentCardKey();
        var r = orig.apply(this, arguments);
        try {
          if (k && L[k] && L[k].streak) {
            L[k].streak = 0;
            writeStore(K_LEARN, L);
            refresh();
          }
        } catch (e) {}
        return r;
      };
    });
  }

  /* 4) الزينة أول ما شاشة المقدمة تفتح */
  function hookGo() {
    wrapGlobal("go", function (orig) {
      return function (id) {
        var r = orig.apply(this, arguments);
        try { if (id === "s-intro") scheduleDecorate(); } catch (e) {}
        return r;
      };
    });
  }

  function watchIntro() {
    try {
      var body = document.getElementById("introBody");
      if (!body || body.__hkklWatched || !window.MutationObserver) return;
      body.__hkklWatched = true;
      var mo = new MutationObserver(function (muts) {
        if (busy) return;
        try {
          /* أي تغيير جوه عناصرنا نفسها مش محتاج زينة تانية (يمنع اللف اللانهائي) */
          var mine = false, i, n;
          for (i = 0; i < muts.length; i++) {
            n = muts[i].target;
            while (n && n !== body) {
              if (n.id === "hkklBar" || String(n.className || "").indexOf("hkkl") > -1) { mine = true; break; }
              n = n.parentNode;
            }
            if (!mine) break;
          }
          if (!mine) decorate();
        } catch (e) {}
      });
      mo.observe(body, { childList: true, subtree: true });
    } catch (e) {}
  }

  function hookAll() {
    injectCSS();
    hookGo();
    hookExercises();
    hookSrs();
    hookCards();
    watchIntro();
  }

  /* ================= تشغيل ================= */
  function init() {
    try { hookAll(); } catch (e) {}
    try { decorate(); } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  /* لو الملف اتحمّل قبل باقي سكربتات التطبيق */
  setTimeout(function () { try { hookAll(); decorate(); } catch (e) {} }, 600);
  setTimeout(function () { try { hookAll(); decorate(); } catch (e) {} }, 2000);

  /* API صغير لو حبيت تنادي من مكان تاني */
  window.HKKnowLearn = {
    learn: addLearn,
    know: addKnow,
    forget: forget,
    counts: counts,
    isKnown: function (w) { return isKnown(nk(w)); },
    isLearning: function (w) { return isLearn(nk(w)); },
    refresh: refresh,
    decorate: decorate
  };
})();

/* ===== ملاءمة الكلمات الطويلة في كروت مفردات الدرس =====
   الكارت عرضه ثابت (~100px) والكلمة بخط 21px، فـ«somewhere» كانت بتتقطع «somewh/ere».
   هنا بنقيس الفعلي وننزّل الخط لحد ما الكلمة تدخل في سطر واحد. */
(function () {
  var SIZES = [21, 19, 17, 15, 13, 12, 11, 10];
  /* الخصائص دي لازم تتحط بـ!important: قواعد الـCSS بتحطّها !important،
     والـinline العادي بيخسر قدامها — ده اللي كان بيخلّي الملاءمة من غير أي أثر. */
  function setImp(el, p, v) {
    try { el.style.setProperty(p, v, "important"); } catch (e) { try { el.style[p] = v; } catch (e2) {} }
  }
  function ok(el, phrase) {
    if (el.scrollWidth > el.clientWidth + 1) { return false; }  /* الكلمة أوسع من الخانة */
    if (phrase) { return true; }                                 /* الجملة بتلف عند المسافات، مش جوه الكلمة */
    var cs = getComputedStyle(el);
    var lh = parseFloat(cs.lineHeight);
    if (!lh || isNaN(lh)) { lh = parseFloat(cs.fontSize) * 1.3; }
    return el.getBoundingClientRect().height <= lh * 1.45;
  }
  function fit(el) {
    if (!el || !el.style) { return; }
    var t = String(el.textContent || "").replace(/^\s+|\s+$/g, "");
    if (!t) { return; }
    var phrase = /\s/.test(t);
    setImp(el, "word-break", "normal");
    setImp(el, "overflow-wrap", "normal");
    setImp(el, "hyphens", "none");
    setImp(el, "white-space", phrase ? "normal" : "nowrap");
    if (el.clientWidth < 8) { return; }   /* مخفي أو مش مرسوم: منقيسش على صفر */
    for (var i = 0; i < SIZES.length; i++) {
      setImp(el, "font-size", SIZES[i] + "px");
      if (ok(el, phrase)) { return; }
    }
  }
  function run(root) {
    try {
      var r = root || document;
      var els = r.querySelectorAll(".vrow .en, .hkWords .en, .hkkl .en");
      for (var i = 0; i < els.length; i++) { fit(els[i]); }
    } catch (e) {}
  }
  var t = null;
  function soon() { clearTimeout(t); t = setTimeout(run, 90); }
  window.hkFitWords = run;   /* يقبل عنصر جذر اختياري */
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", soon); } else { soon(); }
  document.addEventListener("DOMContentLoaded", function () {
    try {
      var b = document.getElementById("introBody");
      if (b && window.MutationObserver) { new MutationObserver(soon).observe(b, { childList: true, subtree: true }); }
    } catch (e) {}
  });
  window.addEventListener("resize", soon);
  setInterval(soon, 1500);
})();
