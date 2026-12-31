/* ============================================================
   حكايات — listenbook.js
   وضع «اسمع وأنا ماشي» + «دفتر الأخطاء»
   ملف واحد · ES5 · من غير مكتبات ولا ملفات خارجية ولا نت
   بيقرا: ilm_hakayat_v1 و hk_srs_v1 و hk_lang_v1 (قراءة بس)
   بيكتب: hk_listen_v1 و hk_mistakes_v1 (وبس)
   ============================================================ */
(function () {
  "use strict";

  var VERSION = 1;
  var K_LISTEN = "hk_listen_v1";
  var K_MIST   = "hk_mistakes_v1";
  var K_APP    = "ilm_hakayat_v1";   /* قراءة بس */
  var K_SRS    = "hk_srs_v1";        /* قراءة بس */
  var K_LANG   = "hk_lang_v1";       /* قراءة بس */
  var GAP_SENT = 850;                /* فاصل بين الجمل */
  var GAP_CHAP = 1500;               /* فاصل بين الفصول */
  var MAX_ITEMS = 400;
  var Z = 200;

  /* ---------------- أدوات صغيرة ---------------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function jread(k, dflt) {
    var s = lsGet(k);
    if (!s) return dflt;
    try { var o = JSON.parse(s); return (o && typeof o === "object") ? o : dflt; } catch (e) { return dflt; }
  }
  function jwrite(k, o) { return lsSet(k, JSON.stringify(o)); }
  function lang() { return lsGet(K_LANG) === "en" ? "en" : "ar"; }
  function T(ar, en) { return lang() === "en" ? en : ar; }
  function now() { return (new Date()).getTime(); }
  function norm(w) {
    return String(w == null ? "" : w).replace(/[\u2018\u2019]/g, "'").replace(/^\s+|\s+$/g, "").toLowerCase();
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function mk(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function upTo(node, test) {
    var n = node;
    while (n && n !== document) {
      if (test(n)) return n;
      n = n.parentNode;
    }
    return null;
  }
  function byId(id) { return document.getElementById(id); }
  function clamp(n, a, b) { return n < a ? a : (n > b ? b : n); }
  function arr(a) { return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }

  /* ---------------- حالة دفتر الأخطاء ---------------- */
  var MST = null;
  function mist() {
    if (MST) return MST;
    var o = jread(K_MIST, null);
    if (!o || !arr(o.items).length && !o.items) o = { v: VERSION, items: [] };
    if (!o.items || typeof o.items.length !== "number") o.items = [];
    o.v = VERSION;
    MST = o;
    return o;
  }
  function mistSave() { jwrite(K_MIST, mist()); }

  function mitKey(it) {
    return [it.type || "x", norm(it.w).slice(0, 40), String(it.ctx || "").slice(0, 60)].join("|");
  }
  function addMistake(it) {
    var st = mist(), items = st.items, i, key = mitKey(it), found = -1;
    for (i = 0; i < items.length; i++) {
      if (items[i] && items[i].id === key) { found = i; break; }
    }
    var t = now();
    it.id = key;
    it.type = it.type || "tap";
    it.w = it.w || "";
    it.ctx = it.ctx || "";
    it.ar = it.ar || "";
    it.lvl = it.lvl || "—";
    it.ts = t;
    it.n = 1;
    if (found >= 0) {
      /* نفس الغلطة اتسجلت من مسارين في نفس اللحظة؟ ما نكررهاش */
      if (t - (items[found].ts || 0) < 3000) return items[found];
      it.n = (items[found].n || 1) + 1;
      items.splice(found, 1);
    }
    items.unshift(it);
    if (items.length > MAX_ITEMS) items.length = MAX_ITEMS;
    mistSave();
    paintChip();
    return it;
  }
  function dropMistake(id) {
    var st = mist(), items = st.items, i;
    for (i = 0; i < items.length; i++) {
      if (items[i] && items[i].id === id) { items.splice(i, 1); break; }
    }
    mistSave();
    paintChip();
  }
  function mistCount() { return mist().items.length; }

  /* ---------------- قراءة بيانات التطبيق (قراءة بس) ---------------- */
  function appWords() {
    var o = jread(K_APP, {});
    return (o && o.words && typeof o.words === "object") ? o.words : {};
  }
  function stories() { return (typeof STORIES !== "undefined" && STORIES) ? STORIES : []; }
  function storyById(id) {
    var A = stories(), i;
    for (i = 0; i < A.length; i++) { if (A[i] && A[i].id === id) return A[i]; }
    return null;
  }
  function levelOf(storyId) {
    var s = storyById(storyId);
    return (s && s.level) ? s.level : "—";
  }
  function levelOrder(l) {
    var m = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
    return m[l] || 9;
  }
  function readerStory() {
    try { return (typeof R !== "undefined" && R && R.story) ? R.story : null; } catch (e) { return null; }
  }
  function appSaved(key) {
    var w = appWords();
    return !!(w && w[key]);
  }

  /* ---------------- CSS ---------------- */
  var CSS = [
    ".hklb-root{position:fixed;inset:0;z-index:" + Z + ";display:none;flex-direction:column;",
    "background:var(--bg);color:var(--ink);font-family:'Cairo','Nunito',system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;",
    "padding:calc(10px + env(safe-area-inset-top)) 16px calc(14px + env(safe-area-inset-bottom));",
    "-webkit-tap-highlight-color:transparent;overflow-y:auto;overscroll-behavior:contain}",
    ".hklb-root.on{display:flex}",
    ".hklb-root *{box-sizing:border-box}",
    ".hklb-hd{display:flex;align-items:center;justify-content:space-between;gap:10px}",
    ".hklb-kicker{font-size:12px;font-weight:700;color:var(--ink-2);letter-spacing:.2px}",
    ".hklb-x{width:40px;height:40px;border-radius:12px;background:var(--surface-2);color:var(--ink);border:1px solid var(--line);",
    "font-size:17px;line-height:1;display:flex;align-items:center;justify-content:center}",
    ".hklb-x:active{transform:translateY(1px)}",
    ".hklb-mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:0}",
    ".hklb-big{width:132px;height:132px;border-radius:50%;border:none;",
    "background:linear-gradient(150deg,var(--warm),var(--warm));color:var(--on-warm);font-size:44px;line-height:1;",
    "display:flex;align-items:center;justify-content:center;box-shadow:0 10px 0 var(--line),0 16px 30px var(--line-2)}",
    ".hklb-big:active{transform:translateY(4px);box-shadow:0 6px 0 var(--line),0 10px 22px var(--line-2)}",
    ".hklb-big.paused{background:linear-gradient(150deg,var(--surface-3),var(--surface-2));color:var(--ink);box-shadow:0 10px 0 var(--line),0 16px 30px var(--line-2)}",
    ".hklb-prog{font-size:15px;font-weight:800;color:var(--ink);text-align:center;direction:inherit}",
    ".hklb-prog b{color:var(--warm)}",
    ".hklb-bar{width:100%;max-width:340px;height:8px;border-radius:99px;background:var(--surface-2);overflow:hidden}",
    ".hklb-bar i{display:block;height:100%;background:var(--warm);border-radius:99px;transition:width .3s ease}",
    ".hklb-row{display:flex;gap:10px;width:100%;max-width:360px}",
    ".hklb-btn{flex:1;min-height:52px;border-radius:14px;background:var(--surface-2);border:1px solid var(--line);color:var(--ink);",
    "font-family:inherit;font-size:14px;font-weight:800;padding:10px 8px;display:flex;flex-direction:column;",
    "align-items:center;justify-content:center;gap:2px;line-height:1.3}",
    ".hklb-btn small{font-size:10.5px;font-weight:700;color:var(--ink-2)}",
    ".hklb-btn:active{background:var(--surface-2)}",
    ".hklb-btn:disabled{opacity:.45}",
    ".hklb-btn.on{border-color:var(--warm);color:var(--gold)}",
    ".hklb-note{font-size:11.5px;line-height:1.7;color:var(--ink-2);text-align:center;max-width:340px}",
    ".hklb-resume{font-size:12px;color:var(--gold);font-weight:700;text-align:center}",
    ".hklb-entry{display:flex;align-items:center;gap:10px;width:100%;margin:10px 0 0;padding:13px 14px;",
    "border-radius:16px;border:1px solid var(--line);background:linear-gradient(140deg,var(--surface-2),var(--surface));",
    "color:var(--ink);font-family:inherit;font-size:14px;font-weight:800;text-align:start;direction:inherit}",
    ".hklb-entry span.em{font-size:19px;line-height:1;flex:0 0 auto;width:34px;height:34px;border-radius:11px;",
    "display:flex;align-items:center;justify-content:center;background:var(--warm);color:var(--on-warm)}",
    ".hklb-entry small{display:block;font-size:11.5px;font-weight:700;color:var(--ink-2);margin-top:2px}",
    ".hklb-entry:active{transform:translateY(1px)}",
    /* chip */
    ".hkm-chip{display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:12px;",
    "background:var(--surface-2);border:1px solid var(--line);color:var(--ink);font-family:inherit;font-size:12.5px;font-weight:800}",
    ".hkm-chip b{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;",
    "padding:0 5px;border-radius:99px;background:var(--warm);color:var(--on-warm);font-size:11.5px;font-weight:900}",
    ".hkm-chip.zero{opacity:.72}",
    /* notebook */
    ".hkm-body{flex:1;min-height:0;overflow-y:auto;margin:12px -4px 0;padding:0 4px 8px}",
    ".hkm-lvl{display:flex;align-items:center;gap:8px;margin:14px 2px 8px;font-size:12.5px;font-weight:800;color:var(--ink-2)}",
    ".hkm-lvl b{color:var(--ink);font-size:13px}",
    ".hkm-lvl i{flex:1;height:1px;background:var(--surface-2);display:block}",
    ".hkm-it{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:11px 12px;margin-bottom:9px;",
    "display:flex;gap:10px;align-items:flex-start}",
    ".hkm-it .t{flex:1;min-width:0}",
    ".hkm-w{font-size:16px;font-weight:800;color:var(--ink);direction:ltr;text-align:start;unicode-bidi:isolate}",
    ".hkm-ar{font-size:12.5px;color:var(--ink-2);margin-top:2px}",
    ".hkm-ctx{font-size:11.5px;color:var(--ink-2);margin-top:5px;direction:ltr;text-align:start;line-height:1.6;unicode-bidi:isolate}",
    ".hkm-tag{display:inline-block;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;margin-top:6px;",
    "background:var(--surface-2);color:var(--gold);border:1px solid var(--line)}",
    ".hkm-del{flex:0 0 auto;width:40px;height:40px;border-radius:11px;background:var(--surface-2);border:1px solid var(--line);",
    "color:var(--ok-l);font-size:16px;display:flex;align-items:center;justify-content:center}",
    ".hkm-del:active{background:var(--surface-3)}",
    ".hkm-empty{text-align:center;color:var(--ink-2);font-size:13px;line-height:1.9;padding:34px 12px}",
    ".hkm-empty b{display:block;font-size:30px;margin-bottom:8px}",
    ".hkm-go{width:100%;min-height:54px;border-radius:16px;border:none;background:linear-gradient(150deg,var(--warm),var(--warm));",
    "color:var(--on-warm);font-family:inherit;font-size:15.5px;font-weight:900;margin-top:4px;",
    "box-shadow:0 5px 0 var(--line)}",
    ".hkm-go:active{transform:translateY(2px);box-shadow:0 3px 0 var(--line)}",
    ".hkm-go:disabled{background:var(--surface-2);color:var(--ink-2);box-shadow:none}",
    /* review */
    ".hkm-card{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:22px 16px;text-align:center}",
    ".hkm-card .big{font-size:27px;font-weight:800;color:var(--ink);direction:ltr;unicode-bidi:isolate}",
    ".hkm-card .mean{font-size:16px;color:var(--blue);margin-top:8px}",
    ".hkm-card .sent{font-size:12.5px;color:var(--ink-2);margin-top:12px;line-height:1.7;direction:ltr;unicode-bidi:isolate}",
    ".hkm-acts{display:flex;gap:10px;margin-top:14px}",
    ".hkm-acts button{flex:1;min-height:52px;border-radius:14px;font-family:inherit;font-size:14.5px;font-weight:900}",
    ".hkm-no{background:var(--surface-2);border:1px solid var(--line);color:var(--ink)}",
    ".hkm-yes{background:var(--surface-3);border:1px solid var(--line);color:var(--ink)}",
    ".hkm-yes:active{transform:translateY(1px)}",
    ".hkm-p{font-size:12px;font-weight:800;color:var(--ink-2);display:flex;justify-content:space-between;margin-bottom:10px}"
  ].join("");

  function injectCSS() {
    if (byId("hklb-css")) return;
    var s = document.createElement("style");
    s.id = "hklb-css";
    s.appendChild(document.createTextNode(CSS + (typeof CSS2 !== "undefined" && CSS2 ? CSS2 : "")));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ============================================================
     1) الالتقاط: «بتراجعها» في المراجعة · الغلط في الكويز · كلمة
        اتلمست في القارئ واتقفلت من غير ما تتحفظ
     ============================================================ */

  /* --- (أ) «بتراجعها» في المراجعة المتباعدة --- */
  function srsCurrentCard() {
    var el = document.querySelector("#hksBd .hks-word");
    if (!el) return null;
    var w = (el.textContent || "").replace(/^\s+|\s+$/g, "");
    if (!w) return null;
    var key = norm(w), card = null, words = null;
    try {
      if (window.HK_SRS && window.HK_SRS.state) {
        var C = window.HK_SRS.state();
        card = (C && C.cards) ? C.cards[key] : null;
      }
      if (window.HK_SRS && window.HK_SRS.words) words = window.HK_SRS.words()[key];
    } catch (e) {}
    var aw = appWords()[key] || {};
    return {
      w: w,
      ar: (card && card.ar) || (words && words.ar) || aw.ar || "",
      ctx: (card && card.ctx) || (words && words.ctx) || aw.ctx || "",
      story: (words && words.story) || aw.story || ""
    };
  }
  function onSrsAgain() {
    try {
      var c = srsCurrentCard();
      if (!c) return;
      addMistake({
        w: c.w, ar: c.ar, ctx: c.ctx, type: "srs",
        lvl: c.story ? levelOf(c.story) : "—", story: c.story
      });
    } catch (e) {}
  }

  /* --- (ب) الغلط في كويز الفهم --- */
  function lesState() {
    try { return (typeof LES !== "undefined" && LES) ? LES : null; } catch (e) { return null; }
  }
  function quizRecord(it, pick) {
    var les = lesState();
    var q = (it && (it.q || it.say)) ? String(it.q || it.say) : "";
    var word = (it && it.word) ? it.word : q.slice(0, 80);
    var right = (it && it.options && typeof it.answer === "number") ? it.options[it.answer] : "";
    var bad = (it && it.options && typeof pick === "number") ? it.options[pick] : "";
    addMistake({
      w: word, ar: (it && it.why) || "", ctx: q, ok: right || "", bad: bad || "",
      type: "quiz",
      lvl: levelOf(quizStoryId()),
      story: quizStoryId()
    });
  }
  function quizStoryId() {
    var les = lesState(), st = null;
    if (les && les.story && les.story.id) st = les.story.id;
    else {
      try { if (typeof R !== "undefined" && R && R.story && R.story.id) st = R.story.id; } catch (e) {}
    }
    return st || "";
  }
  function quizFromLes() {
    var les = lesState();
    if (!les || les.phase !== "quiz") return;
    var w = les.wrong && les.wrong[les.wrong.length - 1];
    if (!w) return;
    var q = document.querySelector("#quizArea .qtext");
    addMistake({
      w: w.word || "", ar: w.why || "", ctx: q ? (q.textContent || "") : "",
      type: "quiz",
      lvl: levelOf(quizStoryId()),
      story: quizStoryId()
    });
  }
  var QOBS = false;
  function hookQuiz() {
    var f = window.answerMcq;
    if (typeof f === "function" && !f.__hklb) {
      var wrapped = function (it, i, box) {
        try {
          if (it && typeof i === "number" && i !== it.answer) quizRecord(it, i);
        } catch (e) {}
        return f.apply(this, arguments);
      };
      wrapped.__hklb = true;
      window.answerMcq = wrapped;
    }
    /* مسار احتياطي: تمارين التوصيل والترتيب جوه الكويز (مرة واحدة بس) */
    if (!window.MutationObserver || QOBS) return;
    QOBS = true;
    var mo = new MutationObserver(function (muts) {
      var i, j, n;
      for (i = 0; i < muts.length; i++) {
        n = muts[i].addedNodes || [];
        for (j = 0; j < n.length; j++) {
          if (n[j].nodeType !== 1) continue;
          if (n[j].className && String(n[j].className).indexOf("fb") > -1) {
            var cls = " " + String(n[j].className) + " ";
            if (cls.indexOf(" bad ") > -1) { try { quizFromLes(); } catch (e) {} }
            return;
          }
        }
      }
    });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }

  /* --- (ج) كلمة اتلمست في القارئ --- */
  var PEND = null;
  function onReaderWord(el) {
    try {
      var st = readerStory();
      if (!st) return;
      var si = parseInt(el.getAttribute("data-s"), 10);
      if (isNaN(si)) si = 0;
      var ch = (typeof R !== "undefined" && R) ? R.ch : 0;
      var chap = st.chapters[ch];
      var sen = (chap && chap.sentences && chap.sentences[si]) ? chap.sentences[si] : null;
      var w = (el.textContent || "").replace(/^\s+|\s+$/g, "");
      if (!w) return;
      flushTap();
      PEND = {
        w: w, key: norm(w),
        ctx: sen ? sen.en : "", ar: sen ? sen.ar : "",
        story: st.id, lvl: st.level || "—", ch: ch, si: si
      };
    } catch (e) {}
  }
  function flushTap() {
    var p = PEND;
    PEND = null;
    if (!p) return;
    try {
      if (appSaved(p.key)) return;          /* حفظها؟ يبقى مش غلطة */
      addMistake({ w: p.w, ar: p.ar, ctx: p.ctx, type: "tap", lvl: p.lvl, story: p.story, ch: p.ch, si: p.si });
    } catch (e) {}
  }

  /* --- ربط الالتقاط كله --- */
  function hookClicks() {
    document.addEventListener("click", function (e) {
      var t = e.target;
      /* المراجعة */
      if (upTo(t, function (n) { return n.id === "hksNo"; })) { onSrsAgain(); return; }
      /* القارئ */
      var wEl = upTo(t, function (n) {
        return n.nodeType === 1 && n.className && (" " + String(n.className) + " ").indexOf(" w ") > -1 &&
          n.getAttribute && n.getAttribute("data-s") !== null &&
          upTo(n.parentNode, function (p) { return p.id === "rText"; }) !== null;
      });
      if (wEl) { onReaderWord(wEl); }
    }, true);

    /* الشيت بيتقفل → نحكم: حفظها ولا لأ */
    var cs = window.closeSheet;
    if (typeof cs === "function" && !cs.__hklb) {
      var wrapped = function () {
        try { flushTap(); } catch (e) {}
        return cs.apply(this, arguments);
      };
      wrapped.__hklb = true;
      window.closeSheet = wrapped;
    }
    /* لو خرج من الصفحة والشيت لسه مفتوح */
    /* لو الشيت اتقفل بأي طريقة (ضغط بره، ✕، إضافة) */
    var sh = byId("sheet");
    if (sh && window.MutationObserver) {
      new MutationObserver(function () {
        var cls = " " + String(sh.className || "") + " ";
        if (cls.indexOf(" on ") === -1) flushTap();
      }).observe(sh, { attributes: true, attributeFilter: ["class"] });
    }
    window.addEventListener("pagehide", function () { flushTap(); });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") flushTap();
    });
  }

  /* ============================================================
     2) زر الدخول في القارئ + شيب العدّاد في الرئيسية
     ============================================================ */
  function ensureEntry() {
    /* زرار «اسمع وأنا ماشي» كان بيطلع مخفي 0×0 ومش بيتضغط. «▶ اتكلم» في شريط
       القارئ بيعمل نفس الحاجة (صوت + تظليل + تسلسل)، فشلناه بدل ما يفضل مخفي. */
    var old = byId("hklbEntry");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    return;
    /* eslint-disable no-unreachable */
    var read = byId("s-read");
    if (!read) return;
    if (byId("hklbEntry")) return;
    var b = document.createElement("button");
    b.id = "hklbEntry";
    b.type = "button";
    b.className = "hklb-entry";
    b.setAttribute("data-hk-keep", "");
    b.innerHTML = '<span class="em" aria-hidden="true">🎧</span><span>' +
      esc(T("اسمع وأنا ماشي", "Listen on the go")) +
      "<small>" + esc(T("الفصل كله بالصوت من غير شاشة", "Whole chapter by voice, screen off")) +
      "</small></span>";
    b.onclick = function () { openListen(); };
    /* كان بيتحط جوه #rAudio اللي بيتخفي لما مفيش صوت أصلي → زرار 0×0.
       بنحطه قبل نص القصة، ولو لسه مش ظاهر بننقله لأول الـwrap. */
    var txt = byId("rText");
    if (txt && txt.parentNode) txt.parentNode.insertBefore(b, txt);
    else read.appendChild(b);
    setTimeout(function () {
      try {
        /* أي قاعدة تانية بتحطه display:none — بنفرض الظهور inline */
        b.style.setProperty("display", "flex", "important");
        b.style.setProperty("visibility", "visible", "important");
        if (!b.offsetWidth || !b.offsetHeight) {
          var w = read.querySelector(".wrap");
          if (w && w.firstChild) w.insertBefore(b, w.firstChild);
          else if (w) w.appendChild(b);
        }
      } catch (e) {}
    }, 400);
  }

  function paintChip() {
    var host = document.querySelector("#s-path .ptop");
    if (!host) return;
    var chip = byId("hkmChip");
    if (!chip) {
      chip = document.createElement("button");
      chip.id = "hkmChip";
      chip.type = "button";
      chip.setAttribute("data-hk-keep", "");
      chip.onclick = function () { flushTap(); openNotebook(); };
      host.appendChild(chip);
    }
    var n = mistCount(), L = lang();
    var sig = n + "|" + L;
    if (chip.__sig === sig) return;
    chip.__sig = sig;
    chip.className = "hkm-chip" + (n ? "" : " zero");
    chip.setAttribute("dir", L === "en" ? "ltr" : "rtl");
    chip.innerHTML = '<span aria-hidden="true">📓</span>' +
      esc(T("دفتر الأخطاء", "Mistake book")) + "<b>" + n + "</b>";
    chip.setAttribute("aria-label", T("دفتر الأخطاء", "Mistake book") + ": " + n);
  }

  var LASTLANG = null;
  function watch() {
    if (!window.MutationObserver) return;
    var t = null;
    var mo = new MutationObserver(function () {
      if (t) return;
      t = setTimeout(function () {
        t = null;
        ensureEntry();
        paintChip();
        var L = lang();
        if (L !== LASTLANG) { LASTLANG = L; refreshOpen(); }
      }, 140);
    });
    try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }

  /* ============================================================
     3) وضع الاستماع «اسمع وأنا ماشي»
     ============================================================ */
  var SILENT = "data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";

  var LB = {
    root: null, playing: false, story: null, ch: 0, si: 0, rate: 1,
    gap: null, wd: null, ka: null, voice: null, silentRuns: 0, warned: false
  };

  function synth() { return window.speechSynthesis || null; }

  function pickVoice() {
    var s = synth();
    if (!s) return null;
    var vs = s.getVoices() || [], i, us = null, any = null;
    for (i = 0; i < vs.length; i++) {
      var lg = String(vs[i].lang || "");
      if (/^en[-_]US/i.test(lg) && !us) us = vs[i];
      if (/^en/i.test(lg) && !any) any = vs[i];
    }
    return us || any || null;
  }

  function lstate() {
    var o = jread(K_LISTEN, null);
    if (!o || typeof o !== "object") o = { v: VERSION, rate: 1, pos: {}, last: null };
    if (!o.pos || typeof o.pos !== "object") o.pos = {};
    if (!o.rate) o.rate = 1;
    o.v = VERSION;
    return o;
  }
  function lsave(o) { jwrite(K_LISTEN, o || lstate()); }
  function posOf(storyId) {
    var p = lstate().pos[storyId];
    return (p && typeof p.c === "number") ? p : null;
  }
  function savePos() {
    if (!LB.story) return;
    var o = lstate();
    o.pos[LB.story.id] = { c: LB.ch, s: LB.si, ts: now() };
    o.last = { story: LB.story.id, c: LB.ch, s: LB.si, ts: now() };
    o.rate = LB.rate;
    lsave(o);
  }
  function clearPos() {
    if (!LB.story) return;
    var o = lstate();
    delete o.pos[LB.story.id];
    lsave(o);
  }

  function keepAliveOn() {
    try {
      if (!LB.ka) {
        var a = document.createElement("audio");
        a.id = "hklbKA";
        a.loop = true;
        a.volume = 0.02;
        a.preload = "auto";
        a.src = SILENT;
        a.setAttribute("aria-hidden", "true");
        document.body.appendChild(a);
        LB.ka = a;
      }
      var p = LB.ka.play();
      if (p && p["catch"]) p["catch"](function () {});
    } catch (e) {}
  }
  function keepAliveOff() {
    try { if (LB.ka) LB.ka.pause(); } catch (e) {}
  }

  function estimate(text) {
    var n = String(text || "").length;
    return Math.round((300 + 58 * n) / (LB.rate || 1));
  }
  function clearWd() { if (LB.wd) { clearTimeout(LB.wd); LB.wd = null; } }
  function clearGap() { if (LB.gap) { clearTimeout(LB.gap); LB.gap = null; } }

  function chapterCount() { return (LB.story && LB.story.chapters) ? LB.story.chapters.length : 0; }
  function curChapter() {
    return (LB.story && LB.story.chapters) ? LB.story.chapters[LB.ch] : null;
  }
  function sentCount() {
    var c = curChapter();
    return (c && c.sentences) ? c.sentences.length : 0;
  }

  function render() {
    if (!LB.root) return;
    var n = sentCount(), i = clamp(LB.si, 0, Math.max(0, n - 1));
    var pb = byId("hklbProg");
    if (pb) {
      pb.innerHTML = esc(T("فصل ", "Chapter ")) + "<b>" + (LB.ch + 1) + "</b>" + esc(T(" من ", " of ")) + chapterCount() +
        " · " + esc(T("جملة ", "Sentence ")) + "<b>" + (n ? (i + 1) : 0) + "</b>" + esc(T(" من ", " of ")) + n;
    }
    var bar = byId("hklbBar");
    if (bar) bar.style.width = (n ? Math.round(((i + (LB.playing ? 1 : 0)) / n) * 100) : 0) + "%";
    var pbtn = byId("hklbPlay");
    if (pbtn) {
      pbtn.className = "hklb-big" + (LB.playing ? "" : " paused");
      pbtn.innerHTML = LB.playing ? "&#10074;&#10074;" : "&#9654;";
      pbtn.setAttribute("aria-label", LB.playing ? T("وقف", "Pause") : T("شغّل", "Play"));
    }
    var r = byId("hklbRate");
    if (r) {
      r.innerHTML = LB.rate + "×<small>" + esc(T("السرعة", "Speed")) + "</small>";
      r.className = "hklb-btn" + (LB.rate === 1 ? "" : " on");
    }
    var pv = byId("hklbPrev"), nx = byId("hklbNext");
    if (pv) pv.disabled = LB.ch <= 0;
    if (nx) nx.disabled = LB.ch >= chapterCount() - 1;
    var note = byId("hklbNote");
    if (note && LB.warned) {
      note.textContent = T("المتصفح ده مش بيشغّل صوت القراءة. جرّب كروم أو سفاري، أو اسمع من التطبيق نفسه.",
        "This browser is not playing the reading voice. Try Chrome or Safari.");
      note.style.color = "#FFB37A";
    }
  }

  function speakCur() {
    if (!LB.playing) return;
    var c = curChapter();
    if (!c || !c.sentences || !c.sentences.length) { finishAll(); return; }
    if (LB.si >= c.sentences.length) { endChapter(); return; }
    var text = c.sentences[LB.si].en || "";
    savePos();
    render();
    var s = synth();
    if (!s) { LB.warned = true; render(); LB.playing = false; render(); return; }
    if (!LB.voice) LB.voice = pickVoice();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    if (LB.voice) u.voice = LB.voice;
    u.rate = LB.rate;
    u.pitch = 1;
    var done = false;
    u.onstart = function () {
      LB.silentRuns = 0;
      clearWd();
      armWd(estimate(text) * 1.7 + 4000);
    };
    u.onend = function () {
      if (done) return; done = true;
      clearWd();
      if (!LB.playing) return;
      clearGap();
      LB.gap = setTimeout(function () { LB.gap = null; nextSentence(); }, GAP_SENT);
    };
    u.onerror = function () {
      if (done) return; done = true;
      clearWd();
      if (!LB.playing) return;
      clearGap();
      LB.gap = setTimeout(function () { LB.gap = null; nextSentence(); }, GAP_SENT);
    };
    try { s.cancel(); } catch (e) {}
    try { s.speak(u); } catch (e) { LB.warned = true; render(); }
    /* لو مفيش onstart خالص (متصفح من غير صوت) ما نعلّقش: نمشي بالتقدير */
    clearWd();
    LB.wd = setTimeout(function () {
      LB.wd = null;
      if (!LB.playing || done) return;
      LB.silentRuns++;
      if (LB.silentRuns >= 2 && !LB.warned) { LB.warned = true; render(); }
      done = true;
      nextSentence();
    }, estimate(text) + 1200);
  }

  function armWd(ms) {
    clearWd();
    LB.wd = setTimeout(function () {
      LB.wd = null;
      if (!LB.playing) return;
      nextSentence();
    }, ms);
  }

  function nextSentence() {
    if (!LB.playing) return;
    LB.si++;
    if (LB.si >= sentCount()) { endChapter(); return; }
    speakCur();
  }

  function endChapter() {
    clearGap();
    if (LB.ch < chapterCount() - 1) {
      LB.ch++;
      LB.si = 0;
      savePos();
      render();
      clearGap();
      LB.gap = setTimeout(function () { LB.gap = null; if (LB.playing) speakCur(); }, GAP_CHAP);
    } else {
      finishAll();
    }
  }

  function finishAll() {
    LB.playing = false;
    clearWd(); clearGap();
    keepAliveOff();
    if (LB.story) {
      var o = lstate();
      delete o.pos[LB.story.id];
      lsave(o);
    }
    render();
    var pb = byId("hklbProg");
    if (pb) pb.innerHTML = esc(T("خلصت الفصل الأخير ✓", "Last chapter done ✓"));
  }

  function startPlay() {
    if (LB.playing) return;
    if (!LB.story) return;
    LB.playing = true;
    LB.warned = false;
    keepAliveOn();
    mediaOn();
    if (LB.si >= sentCount()) { LB.si = 0; }
    render();
    speakCur();
  }
  function pausePlay() {
    LB.playing = false;
    clearWd(); clearGap();
    try { if (synth()) synth().cancel(); } catch (e) {}
    keepAliveOff();
    savePos();
    render();
  }
  function toggle() { if (LB.playing) pausePlay(); else startPlay(); }

  function skip(dir) {
    var was = LB.playing;
    LB.playing = false;
    clearWd(); clearGap();
    try { if (synth()) synth().cancel(); } catch (e) {}
    var nc = clamp(LB.ch + dir, 0, chapterCount() - 1);
    LB.ch = nc;
    LB.si = 0;
    savePos();
    LB.playing = was;
    render();
    if (was) speakCur();
  }

  function cycleRate() {
    var order = [0.8, 1, 1.2], i, at = 0;
    for (i = 0; i < order.length; i++) { if (Math.abs(order[i] - LB.rate) < 0.01) { at = i; break; } }
    LB.rate = order[(at + 1) % order.length];
    savePos();
    if (LB.playing) {
      try { if (synth()) synth().cancel(); } catch (e) {}
      clearGap(); clearWd();
      speakCur();
    } else { render(); }
  }

  function mediaOn() {
    if (!navigator.mediaSession) return;
    try {
      if (window.MediaMetadata) {
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: T("اسمع وأنا ماشي", "Listen on the go"),
          artist: LB.story ? LB.story.title : "",
          album: "حكايات"
        });
      }
    } catch (e) {}
    try { navigator.mediaSession.setActionHandler("play", function () { startPlay(); }); } catch (e) {}
    try { navigator.mediaSession.setActionHandler("pause", function () { pausePlay(); }); } catch (e) {}
    try { navigator.mediaSession.setActionHandler("nexttrack", function () { skip(1); }); } catch (e) {}
    try { navigator.mediaSession.setActionHandler("previoustrack", function () { skip(-1); }); } catch (e) {}
  }

  function buildListen() {
    if (LB.root) return LB.root;
    var d = document.createElement("div");
    d.className = "hklb-root";
    d.id = "hklbRoot";
    d.setAttribute("data-hk-keep", "");
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.innerHTML =
      '<div class="hklb-hd">' +
        '<div><div class="hklb-kicker">&#127911; ' + esc(T("اسمع وأنا ماشي", "Listen on the go")) + '</div></div>' +
        '<button class="hklb-x" id="hklbClose" type="button" aria-label="' + esc(T("قفل", "Close")) + '">&#10005;</button>' +
      '</div>' +
      '<div class="hklb-mid">' +
        '<div class="hklb-prog" id="hklbProg"></div>' +
        '<div class="hklb-bar"><i id="hklbBar" style="width:0%"></i></div>' +
        '<button class="hklb-big paused" id="hklbPlay" type="button">&#9654;</button>' +
        '<div class="hklb-resume" id="hklbResume"></div>' +
        '<div class="hklb-row">' +
          '<button class="hklb-btn" id="hklbPrev" type="button">&#9198;<small>' + esc(T("اللي فات", "Previous")) + '</small></button>' +
          '<button class="hklb-btn" id="hklbNext" type="button">&#9197;<small>' + esc(T("تخطي", "Skip")) + '</small></button>' +
          '<button class="hklb-btn" id="hklbRate" type="button">1×<small>' + esc(T("السرعة", "Speed")) + '</small></button>' +
        '</div>' +
      '</div>' +
      '<div class="hklb-note" id="hklbNote">' +
        esc(T("لو قفلت الشاشة، بعض الموبايلات بتوقف الصوت — سيب التطبيق شغال في الخلفية.",
              "Some phones stop the audio when the screen locks. Keep the app running in the background.")) +
      '</div>';
    document.body.appendChild(d);
    LB.root = d;
    byId("hklbClose").onclick = closeListen;
    byId("hklbPlay").onclick = toggle;
    byId("hklbPrev").onclick = function () { skip(-1); };
    byId("hklbNext").onclick = function () { skip(1); };
    byId("hklbRate").onclick = cycleRate;
    return d;
  }

  function paintListenChrome() {
    if (!LB.root) return;
    var k = LB.root.querySelector(".hklb-kicker");
    if (k) k.innerHTML = "&#127911; " + esc(T("اسمع وأنا ماشي", "Listen on the go"));
    var x = byId("hklbClose");
    if (x) x.setAttribute("aria-label", T("قفل", "Close"));
    var pv = byId("hklbPrev"), nx = byId("hklbNext"), rt = byId("hklbRate");
    if (pv) pv.innerHTML = "&#9198;<small>" + esc(T("اللي فات", "Previous")) + "</small>";
    if (nx) nx.innerHTML = "&#9197;<small>" + esc(T("تخطي", "Skip")) + "</small>";
    if (rt) rt.innerHTML = LB.rate + "\u00d7<small>" + esc(T("السرعة", "Speed")) + "</small>";
    var note = byId("hklbNote");
    if (note && !LB.warned) {
      note.style.color = "";
      note.textContent = T("لو قفلت الشاشة، بعض الموبايلات بتوقف الصوت \u2014 سيب التطبيق شغال في الخلفية.",
        "Some phones stop the audio when the screen locks. Keep the app running in the background.");
    }
  }

  function refreshOpen() {
    if (LB.root && LB.root.className.indexOf("on") > -1) {
      LB.root.setAttribute("dir", lang() === "en" ? "ltr" : "rtl");
      render();
    }
    if (NBRoot && NBRoot.className.indexOf("on") > -1) renderNotebook();
    if (RV.root && RV.root.className.indexOf("on") > -1) renderReview();
    paintChip();
    ensureEntry();
  }

  function openListen() {
    var st = readerStory();
    if (!st) {
      try { if (typeof toast === "function") toast(T("افتح قصة الأول", "Open a story first")); } catch (e) {}
      return;
    }
    flushTap();
    try { if (typeof stopPlay === "function") stopPlay(); } catch (e) {}
    try { if (synth()) synth().cancel(); } catch (e) {}
    LB.story = st;
    LB.rate = lstate().rate || 1;
    var p = posOf(st.id);
    var atStart = true;
    if (p) {
      LB.ch = clamp(p.c, 0, st.chapters.length - 1);
      LB.si = clamp(p.s, 0, Math.max(0, (st.chapters[LB.ch].sentences || []).length - 1));
      atStart = !(p.c || p.s);
    } else {
      LB.ch = (typeof R !== "undefined" && R && typeof R.ch === "number") ? clamp(R.ch, 0, st.chapters.length - 1) : 0;
      LB.si = 0;
    }
    var d = buildListen();
    d.setAttribute("dir", lang() === "en" ? "ltr" : "rtl");
    d.className = "hklb-root on";
    document.body.style.overflow = "hidden";
    var rs = byId("hklbResume");
    if (rs) {
      if (!atStart) {
        rs.innerHTML = esc(T("هتكمل من جملة ", "Continuing from sentence ")) + (LB.si + 1) +
          ' · <button id="hklbFromStart" type="button" style="background:none;border:0;color:var(--warm);font:inherit;font-weight:900;text-decoration:underline">' +
          esc(T("من أول الفصل", "from the chapter start")) + '</button>';
        var fs = byId("hklbFromStart");
        if (fs) fs.onclick = function () {
          LB.si = 0;
          if (LB.playing) { LB.playing = false; clearWd(); clearGap(); try { if (synth()) synth().cancel(); } catch (e) {} }
          clearPos();
          var r2 = byId("hklbResume"); if (r2) r2.innerHTML = "";
          render();
          startPlay();
        };
      } else {
        rs.innerHTML = "";
      }
    }
    paintListenChrome();
    render();
  }

  function closeListen() {
    pausePlay();
    if (LB.root) LB.root.className = "hklb-root";
    document.body.style.overflow = "";
    try { if (navigator.mediaSession) navigator.mediaSession.metadata = null; } catch (e) {}
  }

  /* ============================================================
     4) دفتر الأخطاء
     ============================================================ */
  var CSS2 = [
    ".hkm-ok{font-size:11.5px;color:var(--ok-l);margin-top:5px;line-height:1.6;unicode-bidi:isolate}",
    ".hkm-ok b{direction:ltr;unicode-bidi:isolate}",
    ".hkm-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}",
    ".hkm-ttl{font-size:19px;font-weight:900;color:var(--ink);line-height:1.3}",
    ".hkm-sub{font-size:12px;font-weight:700;color:var(--ink-2);margin-top:3px}",
    ".hkm-rv{position:fixed;inset:0;z-index:210;display:none;flex-direction:column;background:var(--bg);color:var(--ink);",
    "padding:calc(10px + env(safe-area-inset-top)) 16px calc(14px + env(safe-area-inset-bottom));",
    "font-family:'Cairo','Nunito',system-ui,sans-serif;overflow-y:auto}",
    ".hkm-rv.on{display:flex}",
    ".hkm-rv .hkm-body{display:flex;flex-direction:column;justify-content:center}",
    ".hkm-done{text-align:center;color:var(--ink);padding:30px 10px}",
    ".hkm-done .em{font-size:38px}",
    ".hkm-done .tt{font-size:17px;font-weight:900;margin-top:8px}",
    ".hkm-done .sb{font-size:13px;color:var(--ink-2);margin-top:6px}"
  ].join("");

  var NBRoot = null, RV = { root: null, deck: [], i: 0, removed: 0 };

  function tagOf(type) {
    if (type === "srs") return T("بتراجعها", "Marked to review");
    if (type === "quiz") return T("غلط في الكويز", "Quiz mistake");
    return T("لم تحفظها", "Tapped, not saved");
  }

  function itemHTML(it, withDel) {
    var h = '<div class="hkm-it">' +
      '<div class="t">' +
        '<div class="hkm-w">' + esc(it.w) + '</div>' +
        (it.ar ? '<div class="hkm-ar">' + esc(it.ar) + '</div>' : '') +
        (it.ctx && norm(it.ctx) !== norm(it.w) ? '<div class="hkm-ctx">' + esc(it.ctx) + '</div>' : '') +
        (it.ok ? '<div class="hkm-ok">' + esc(T("الصح: ", "Correct: ")) + '<b>' + esc(it.ok) + '</b></div>' : '') +
        '<span class="hkm-tag">' + esc(tagOf(it.type)) + (it.n > 1 ? " ×" + it.n : "") + '</span>' +
      '</div>';
    if (withDel) {
      h += '<button class="hkm-del" type="button" data-del="' + esc(it.id) + '" aria-label="' +
        esc(T("شيلها من الدفتر", "Remove from the book")) + '">&#10003;</button>';
    }
    h += '</div>';
    return h;
  }

  function buildNotebook() {
    if (NBRoot) return NBRoot;
    var d = document.createElement("div");
    d.className = "hklb-root";
    d.id = "hkmRoot";
    d.setAttribute("data-hk-keep", "");
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.innerHTML =
      '<div class="hkm-hd">' +
        '<div>' +
          '<div class="hkm-ttl">&#128211; ' + esc(T("دفتر الأخطاء", "Mistake book")) + '</div>' +
          '<div class="hkm-sub" id="hkmSub"></div>' +
        '</div>' +
        '<button class="hklb-x" id="hkmClose" type="button" aria-label="' + esc(T("قفل", "Close")) + '">&#10005;</button>' +
      '</div>' +
      '<button class="hkm-go" id="hkmGo" type="button"></button>' +
      '<div class="hkm-body" id="hkmBody"></div>';
    document.body.appendChild(d);
    NBRoot = d;
    byId("hkmClose").onclick = closeNotebook;
    byId("hkmGo").onclick = function () { startReview(); };
    byId("hkmBody").onclick = function (e) {
      var t = upTo(e.target, function (n) { return n.nodeType === 1 && n.getAttribute && n.getAttribute("data-del"); });
      if (!t) return;
      var id = t.getAttribute("data-del");
      dropMistake(id);
      renderNotebook();
    };
    return d;
  }

  function paintNotebookChrome() {
    if (!NBRoot) return;
    var t = NBRoot.querySelector(".hkm-ttl");
    if (t) t.innerHTML = "&#128211; " + esc(T("دفتر الأخطاء", "Mistake book"));
    var x = byId("hkmClose");
    if (x) x.setAttribute("aria-label", T("قفل", "Close"));
  }

  function renderNotebook() {
    if (!NBRoot) return;
    paintNotebookChrome();
    var items = mist().items, n = items.length;
    var sub = byId("hkmSub");
    if (sub) sub.textContent = n ? (n + " " + T("حاجة محتاجة مراجعة", "items to review")) : T("فاضي دلوقتي", "Empty for now");
    var go = byId("hkmGo");
    if (go) {
      go.disabled = !n;
      go.textContent = n ? (T("راجعهم دلوقتي", "Review them now") + " · " + n) : T("راجعهم", "Review");
    }
    var body = byId("hkmBody");
    if (!body) return;
    if (!n) {
      body.innerHTML = '<div class="hkm-empty"><b>&#127881;</b>' +
        esc(T("مفيش حاجة في دفتر الأخطاء.", "Nothing in the mistake book.")) + '<br>' +
        esc(T("أي كلمة تضغط عليها في القصة وما تحفظهاش، أو تغلط فيها في الكويز، أو تقول «بتراجعها» في المراجعة — هتلاقيها هنا.",
              "Any word you tap in a story without saving it, miss in a quiz, or mark as review-again will show up here.")) +
        '</div>';
      return;
    }
    var byLvl = {}, order = [], i, it, L;
    for (i = 0; i < items.length; i++) {
      it = items[i];
      if (!it) continue;
      L = it.lvl || "—";
      if (!byLvl[L]) { byLvl[L] = []; order.push(L); }
      byLvl[L].push(it);
    }
    order.sort(function (a, b) {
      var d = levelOrder(a) - levelOrder(b);
      return d !== 0 ? d : (a < b ? -1 : 1);
    });
    var html = "";
    for (i = 0; i < order.length; i++) {
      L = order[i];
      var list = byLvl[L];
      html += '<div class="hkm-lvl"><b>' + esc(L) + '</b><span>' + list.length + " " +
        esc(T("حاجة", "items")) + '</span><i></i></div>';
      for (var j = 0; j < list.length; j++) html += itemHTML(list[j], true);
    }
    body.innerHTML = html;
  }

  function openNotebook() {
    flushTap();
    buildNotebook();
    NBRoot.setAttribute("dir", lang() === "en" ? "ltr" : "rtl");
    NBRoot.className = "hklb-root on";
    document.body.style.overflow = "hidden";
    renderNotebook();
  }
  function closeNotebook() {
    if (NBRoot) NBRoot.className = "hklb-root";
    document.body.style.overflow = "";
  }

  /* ---------- جلسة المراجعة ---------- */
  function buildReview() {
    if (RV.root) return RV.root;
    var d = document.createElement("div");
    d.className = "hkm-rv";
    d.id = "hkmRv";
    d.setAttribute("data-hk-keep", "");
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.innerHTML =
      '<div class="hkm-hd">' +
        '<div><div class="hkm-ttl">' + esc(T("راجعهم", "Review them")) + '</div>' +
        '<div class="hkm-sub" id="hkmRvSub"></div></div>' +
        '<button class="hklb-x" id="hkmRvClose" type="button" aria-label="' + esc(T("قفل", "Close")) + '">&#10005;</button>' +
      '</div>' +
      '<div class="hkm-body" id="hkmRvBody"></div>';
    document.body.appendChild(d);
    RV.root = d;
    byId("hkmRvClose").onclick = closeReview;
    byId("hkmRvBody").onclick = function (e) {
      var t = upTo(e.target, function (n) { return n.nodeType === 1 && n.getAttribute && n.getAttribute("data-act"); });
      if (!t) return;
      var act = t.getAttribute("data-act");
      if (act === "yes") { var id = t.getAttribute("data-id"); if (id) { dropMistake(id); RV.removed++; } }
      RV.i++;
      renderReview();
    };
    return d;
  }

  function startReview() {
    var items = mist().items.slice(0, 60), deck = [], i;
    for (i = 0; i < items.length; i++) deck.push(items[i].id);
    if (!deck.length) return;
    RV.deck = deck;
    RV.i = 0;
    RV.removed = 0;
    buildReview();
    RV.root.setAttribute("dir", lang() === "en" ? "ltr" : "rtl");
    RV.root.className = "hkm-rv on";
    document.body.style.overflow = "hidden";
    renderReview();
  }
  function closeReview() {
    if (RV.root) RV.root.className = "hkm-rv";
    document.body.style.overflow = "";
    renderNotebook();
  }

  function findItem(id) {
    var items = mist().items, i;
    for (i = 0; i < items.length; i++) { if (items[i] && items[i].id === id) return items[i]; }
    return null;
  }

  function paintReviewChrome() {
    if (!RV.root) return;
    var t = RV.root.querySelector(".hkm-ttl");
    if (t) t.innerHTML = esc(T("راجعهم", "Review them"));
    var x = byId("hkmRvClose");
    if (x) x.setAttribute("aria-label", T("قفل", "Close"));
  }

  function renderReview() {
    if (!RV.root) return;
    paintReviewChrome();
    var body = byId("hkmRvBody"), sub = byId("hkmRvSub");
    var n = RV.deck.length;
    if (sub) sub.textContent = Math.min(RV.i + 1, n) + " " + T("من", "of") + " " + n;
    if (!body) return;
    if (RV.i >= n) {
      body.innerHTML = '<div class="hkm-done"><div class="em">&#127881;</div>' +
        '<div class="tt">' + esc(T("خلصت المراجعة", "Review done")) + '</div>' +
        '<div class="sb">' + esc(T("شيلت ", "Removed ")) + RV.removed + esc(T(" من الدفتر", " from the book")) + '</div>' +
        '<button class="hkm-go" id="hkmRvEnd" type="button">' + esc(T("رجوع للدفتر", "Back to the book")) + '</button></div>';
      var b = byId("hkmRvEnd");
      if (b) b.onclick = closeReview;
      return;
    }
    var it = findItem(RV.deck[RV.i]);
    if (!it) { RV.i++; renderReview(); return; }
    var h = '<div class="hkm-p"><span>' + esc(it.lvl || "—") + '</span><span>' + esc(tagOf(it.type)) + '</span></div>' +
      '<div class="hkm-card">' +
        '<div class="big">' + esc(it.w) + '</div>' +
        (it.ar ? '<div class="mean">' + esc(it.ar) + '</div>' : '') +
        (it.ctx && norm(it.ctx) !== norm(it.w) ? '<div class="sent">' + esc(it.ctx) + '</div>' : '') +
        (it.ok ? '<div class="hkm-ok">' + esc(T("الصح: ", "Correct: ")) + '<b>' + esc(it.ok) + '</b></div>' : '') +
      '</div>' +
      '<div class="hkm-acts">' +
        '<button class="hkm-no" type="button" data-act="no" data-id="' + esc(it.id) + '">' + esc(T("لسه مش عارفها", "Still learning")) + '</button>' +
        '<button class="hkm-yes" type="button" data-act="yes" data-id="' + esc(it.id) + '">' + esc(T("عرفتها ✓", "I know it ✓")) + '</button>' +
      '</div>' +
      '<div class="hklb-note" style="margin-top:14px">' +
        esc(T("«عرفتها» بتشيلها من الدفتر.", "I know it removes it from the book.")) + '</div>';
    body.innerHTML = h;
  }

  /* ============================================================
     تشغيل
     ============================================================ */
  function hookKeys() {
    document.addEventListener("keydown", function (e) {
      var k = e.key || "";
      if (k !== "Escape" && e.keyCode !== 27) return;
      if (RV.root && RV.root.className.indexOf("on") > -1) { closeReview(); e.preventDefault(); return; }
      if (NBRoot && NBRoot.className.indexOf("on") > -1) { closeNotebook(); e.preventDefault(); return; }
      if (LB.root && LB.root.className.indexOf("on") > -1) { closeListen(); e.preventDefault(); }
    });
  }

  function boot() {
    injectCSS();
    hookKeys();
    hookClicks();
    hookQuiz();
    ensureEntry();
    paintChip();
    watch();
    LASTLANG = lang();
    setInterval(function () {
      hookQuiz();
      ensureEntry();
      paintChip();
      var L = lang();
      if (L !== LASTLANG) { LASTLANG = L; refreshOpen(); }
    }, 2500);
  }

  window.HKListenBook = {
    version: VERSION,
    openListen: openListen,
    closeListen: closeListen,
    openNotebook: openNotebook,
    closeNotebook: closeNotebook,
    review: startReview,
    mistakes: function () { return mist().items; },
    count: mistCount,
    listen: function () { return lstate(); },
    lang: lang
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
