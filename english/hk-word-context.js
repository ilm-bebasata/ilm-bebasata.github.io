/* ============================================================================
   حكايات · hk-word-context.js · v2
   معنى الكلمة في سياق الجملة (طلب محمد، 30 ديسمبر): «rose» في «The sun rose
   over the quiet street» معناها ارتفعت مش وردة.
   - بنبعت **جملة واحدة** بس (اللي فيها الكلمة) لخدمة الترجمة المجانية نفسها
     اللي التطبيق بيستخدمها في الاستيراد.
   - لو ترجمة الجملة فيها المعنى القاموسي، مفيش أي حاجة بتتغير.
   - لو مش فيه، بنضيف سطر «في الجملة دي: …» بدل ما نعرض معنى غلط.
   - كاش محلي عشان الجملة ما تتبعتش مرتين، ولو النت وقع مفيش أي تغيير.
   ES5 · ملف مستقل · من غير مكتبات.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__hkwctx) { return; }
  window.__hkwctx = 1;
  var CACHE_KEY = "hk_tr_ctx_v1";
  var MAX_ENTRIES = 300;

  function cache() { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function put(k, v) {
    try {
      var c = cache(); c[k] = v;
      var ks = Object.keys(c);
      if (ks.length > MAX_ENTRIES) { var cut = {}; ks.slice(-MAX_ENTRIES).forEach(function (x) { cut[x] = c[x]; }); c = cut; }
      localStorage.setItem(CACHE_KEY, JSON.stringify(c));
    } catch (e) {}
  }
  function norm(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  /* الجملة اللي فيها الكلمة — جملة واحدة بس */
  function sentenceWith(ctx, word) {
    var t = norm(ctx);
    if (!t) { return ""; }
    var w = String(word || "").toLowerCase();
    var parts = t.split(/(?<=[.!?])\s+/);
    for (var i = 0; i < parts.length; i++) {
      if (new RegExp("(^|[^a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z]|$)", "i").test(parts[i])) {
        return norm(parts[i]);
      }
    }
    return norm(parts[0] || t);
  }

  function translate(text) {
    var url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=" + encodeURIComponent(text);
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var to = setTimeout(function () { try { if (ctrl) { ctrl.abort(); } } catch (e) {} }, 7000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(to);
        var out = "";
        if (j && j[0] && j[0].length) {
          for (var i = 0; i < j[0].length; i++) { if (j[0][i] && j[0][i][0]) { out += j[0][i][0]; } }
        }
        return norm(out);
      })
      .catch(function () { clearTimeout(to); return ""; });
  }

  function line() {
    var el = document.getElementById("shInCtx");
    if (!el) {
      var mean = document.getElementById("shMean");
      if (!mean || !mean.parentNode) { return null; }
      el = document.createElement("div");
      el.id = "shInCtx";
      el.dir = "rtl";
      el.style.cssText = "margin-top:8px;font:600 13px/1.6 Cairo,system-ui,sans-serif;color:var(--gold);" +
        "background:rgba(255,183,77,.10);border:1px solid var(--warm-soft);border-radius:10px;padding:8px 10px;display:none";
      mean.parentNode.insertBefore(el, mean.nextSibling);
    }
    return el;
  }

  /* السطر يظهر للكلمات اللي ليها أكتر من نوع واحد بس، ولما النوع في الجملة
     يختلف عن أول نوع في القاموس (rose = وردة/ارتفع). غير كده مفيش لبس، ومفيش سطر.
     القياس (30 ديسمبر): 8 من 10 كلمات عادية كانت بتطلع السطر — ده كان واسع أوي. */
  var STOP = " am is are was were be been being do does did have has had will would can could may might must shall should not no".split(" ");
  /* القرار: هل يستاهل نسأل عن معنى الجملة؟
     قبل كده كانت الكلمات اللي مش في HK_POS (وكمان اللي لها نوع واحد) مابتدخلش
     خالص، فكلمة زي "book" في جملة «We book the tickets» كانت تفضل «كتاب» لو
     القاموس مصنّفها نوع واحد. دلوقتي بنسأل عن أي كلمة محتوى، والفصل النهائي
     في show(): لو ترجمة الجملة فيها المعنى القاموسي مفيش سطر. */
  function ambiguous(word, ctx) {
    var w = String(word || "").toLowerCase();
    if (STOP.indexOf(w) >= 0) { return false; }      /* أفعال مساعدة: اللبس نحوي مش معنوي */
    if (w.length < 3) { return false; }
    var P = window.HK_POS && window.HK_POS[w];
    if (!P) { return true; }                          /* مفيش تصنيف: نسأل الجملة */
    var tags = String(P).replace(/[^a-z]/g, "");
    if (tags.length < 2) { return true; }             /* نوع واحد في القاموس — ممكن يكون غلط في السياق */
    var c = "";
    try { c = window.posByContext ? String(window.posByContext(P, word, ctx) || "") : ""; } catch (e) { c = ""; }
    if (!c) { return true; }
    return c.charAt(0) !== tags.charAt(0);
  }

  function run() {
    var SH = window.SH || {};
    var word = SH.word, ar = SH.ar, ctx = SH.ctx;
    var el = line();
    if (el) { el.style.display = "none"; el.textContent = ""; }
    if (!word || !ar || !ctx || !el) { return; }
    if (!ambiguous(word, ctx)) { return; }
    var sent = sentenceWith(ctx, word);
    if (!sent || sent.split(/\s+/).length > 28) { return; }     /* جملة واحدة قصيرة بس */
    var key = sent.toLowerCase();
    var hit = cache()[key];
    if (hit) { show(el, hit, ar); return; }
    translate(sent).then(function (tr) {
      if (!tr) { return; }
      put(key, tr);
      if (window.SH && window.SH.word === word) { show(el, tr, ar); }
    });
  }

  /* تطبيع العربي: «حيطة» و«الحائط» نفس المعنى — من غير ده السطر بيطلع زيادة */
  function arNorm(s) {
    return String(s == null ? "" : s)
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/\u0629/g, "\u0647")
      .replace(/^\u0627\u0644/, "")
      .replace(/(\u064A\u0646|\u0648\u0646|\u0627\u062A|\u0647\u0627|\u0647\u0645|\u0646\u0627)$/, "")
      .replace(/[^\u0621-\u064A]/g, "")
      .trim();
  }
  /* هيكل الكلمة: من غير الحروف الضعيفة (ا و ي ئ ء) والهاء الأخيرة
     «حيطة» → ح ط   ·   «الحائط» → ح ط   (نفس الجذر، عامية/فصحى) */
  function arSk(s) {
    return arNorm(s)
      .replace(/[\u0627\u0648\u064A\u0621\u0626\u0624]/g, "")
      .replace(/\u0647$/, "");
  }
  function sameAr(a, b) {
    a = arNorm(a); b = arNorm(b);
    if (!a || !b) { return false; }
    if (a === b) { return true; }
    if (a.length >= 3 && b.indexOf(a) >= 0) { return true; }
    if (b.length >= 3 && a.indexOf(b) >= 0) { return true; }
    var ka = arSk(a), kb = arSk(b);
    if (ka && ka === kb && ka.length >= 2) { return true; }
    return false;
  }
  function show(el, tr, ar) {
    var alts = String(ar).split(/[\u060C,\/]/).map(function (x) { return x.trim(); }).filter(Boolean);
    var has = alts.some(function (x) { return sameAr(tr, x); });
    if (has) { el.style.display = "none"; return; }             /* المعنى القاموسي مطابق للسياق */
    el.innerHTML = '<b style="opacity:.85">في الجملة دي:</b> ' + esc(tr);
    el.style.display = "block";
  }

  /* بنشغّل لما شيت الكلمة يفتح */
  function boot() {
    var sheet = document.getElementById("sheet");
    if (!sheet) { setTimeout(boot, 600); return; }
    if (sheet.__hkwctx) { return; }
    sheet.__hkwctx = 1;
    try {
      var mo = new MutationObserver(function () {
        if (sheet.classList.contains("on")) { setTimeout(run, 60); }
      });
      mo.observe(sheet, { attributes: true, attributeFilter: ["class"] });
    } catch (e) {}
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boot); } else { boot(); }
  window.HKWordCtx = { run: run, sentenceWith: sentenceWith };
})();
