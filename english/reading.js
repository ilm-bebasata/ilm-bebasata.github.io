/* =====================================================================
   حكايات — القراءة المزدوجة + أسئلة الفهم
   reading.js · v1.0.0 · ملف واحد مستقل (ES5، من غير مكتبات، من غير شبكة)
   ---------------------------------------------------------------------
   بيعمل إيه:
   1) اضغط أي جملة → ترجمتها العربية تبان تحتها (من بيانات القصة نفسها).
   2) وضع مزدوج: إنجليزي وعربي في عمودين على الشاشات الواسعة،
      ومتراكمين فوق بعض على الموبايل. مش بيكسر وضع «كلمة بكلمة».
   3) آخر كل فصل: 3 أسئلة فهم من جمل الفصل نفسه (بلوك HKQ تحت).
      بيقبل الإجابة المكتوبة بكلمات مختلفة (عربي أو إنجليزي)،
      ولو الإجابة غلط بيوريك الجملة اللي فيها الإجابة.
   4) بيحترم مفتاح اللغة hk_lang_v1 لو موجود (ar / en).

   مفاتيح التخزين (كلها hk_): hk_bi_v1 · hk_tap_v1 · hk_readquiz_v1
   ===================================================================== */
(function () {
  "use strict";

  var VERSION = "1.0.0";
  var LS_BI = "hk_bi_v1";         /* الوضع المزدوج مفتوح/مقفول */
  var LS_TAP = "hk_tap_v1";       /* الضغط على الجملة يوري الترجمة */
  var LS_QUIZ = "hk_readquiz_v1"; /* أحسن نتيجة لكل فصل */
  var LS_LANG = "hk_lang_v1";     /* مفتاح لغة التطبيق لو موجود */

  /* إعدادات سريعة */
  var CFG = {
    /* "tap" = الترجمة تظهر لما تضغط على الجملة (الافتراضي)
       "all" = كل الترجمة ظاهرة دايمًا زي النسخة القديمة */
    arDefault: "all"
  };

  function bank() {
    return (typeof HKQ !== "undefined" && HKQ) ? HKQ : {};
  }

  /* ---------------- أدوات صغيرة ---------------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------------- لغة الواجهة (hk_lang_v1) ---------------- */
  function uiLang() {
    var v = String(lsGet(LS_LANG, "")).toLowerCase();
    if (!v) return "ar";
    if (v.indexOf("ar") === 0) return "ar";
    if (v.indexOf("en") === 0) return "en";
    if (v.indexOf("\"en\"") > -1 || v.indexOf(":en") > -1) return "en";
    return "ar";
  }
  var STR = {
    ar: {
      hint: "اضغط أي جملة تشوف ترجمتها",
      bi: "عرض مزدوج", biOn: "عرض مزدوج ✓",
      cardTtl: "اختبر فهمك", cardSub: "3 أسئلة على الفصل ده — تقدر تجاوب بكلماتك",
      start: "ابدأ الأسئلة", best: "أحسن نتيجة", notYet: "لسه ما جربتش",
      quizTtl: "فهم الفصل", qOf: "سؤال", of: "من",
      qHint: "اختار إجابة، أو اكتب إجابتك بكلماتك (عربي أو إنجليزي).",
      ph: "اكتب إجابتك بكلماتك…", check: "تحقق",
      good: "صح", bad: "مش دقيق",
      srcLbl: "الجملة اللي فيها الإجابة", goSrc: "وريني الجملة",
      next: "السؤال اللي بعده", close: "اقفل", retry: "أعد الأسئلة",
      score: "نتيجتك", typedGood: "إجابتك ماشية — نفس المعنى.",
      noQ: "الفصل ده لسه من غير أسئلة فهم."
    },
    en: {
      hint: "Tap any sentence to see its Arabic",
      bi: "Bilingual", biOn: "Bilingual ✓",
      cardTtl: "Check your understanding", cardSub: "3 questions on this chapter — answer in your own words",
      start: "Start the questions", best: "Best score", notYet: "not tried yet",
      quizTtl: "Chapter understanding", qOf: "Question", of: "of",
      qHint: "Pick an answer, or type your answer in your own words (Arabic or English).",
      ph: "Type your answer…", check: "Check",
      good: "Correct", bad: "Not quite",
      srcLbl: "The sentence with the answer", goSrc: "Show me the sentence",
      next: "Next question", close: "Close", retry: "Try again",
      score: "Your score", typedGood: "That works — same meaning.",
      noQ: "No comprehension questions for this chapter yet."
    }
  };
  function t(k) { var L = STR[uiLang()] || STR.ar; return L[k] || STR.ar[k] || k; }

  /* ---------------- محرّك المطابقة المتسامحة ---------------- */
  var STOP = {};
  ("a an the is are was were am be been being do does did he she it they we you i his her their our your my me him them us "
    + "to of in on at and or but so that this these those with for from by as not no never very too some any then there here "
    + "what which who whom whose when where why how all also just only about into over under than again more most much many "
    + "can could will would shall should may might must have has had one two").split(" ").forEach(function (w) { STOP[w] = 1; });
  ("في من على عن الى ان انه انها هو هي هم احنا انا انت انتم لكن بس ده دي دا كده كان كانت كانوا اللي عشان علشان مش لا ما فيه "
    + "فيها مع بعد قبل كل بعض زي يعني ايه دا دة واحد اتنين").split(" ").forEach(function (w) { STOP[w] = 1; });
  var NEG = { not: 1, no: 1, never: 1, nothing: 1, cannot: 1, dont: 1, doesnt: 1, didnt: 1, cant: 1, wont: 1,
    "مش": 1, "لا": 1, "مفيش": 1, "مش": 1, "غير": 1, "مافيش": 1 };

  function normText(s) {
    s = String(s == null ? "" : s).toLowerCase();
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
    s = s.replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
         .replace(/\u0649/g, "\u064A")
         .replace(/\u0629/g, "\u0647")
         .replace(/\u0624/g, "\u0648")
         .replace(/\u0626/g, "\u064A");
    s = s.replace(/[^a-z0-9\u0600-\u06FF\s]/g, " ");
    s = s.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
    return s;
  }
  function toks(s) {
    var raw = normText(s).split(" "), out = [], i, w;
    for (i = 0; i < raw.length; i++) {
      w = raw[i];
      if (!w || w.length < 2 || STOP[w]) continue;
      if (w.length > 4 && w.indexOf("\u0627\u0644") === 0) w = w.slice(2); /* شيل «ال» */
      if (!w || STOP[w]) continue;
      out.push(w);
    }
    return out;
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, i, j, prev = [], cur = [], c;
    if (!m) return n;
    if (!n) return m;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        c = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + c);
      }
      prev = cur.slice(0);
    }
    return prev[n];
  }
  function sameWord(a, b) {
    if (a === b) return true;
    if (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) return true;
    if (a.length >= 5 && b.length >= 5 && lev(a, b) <= 1) return true;
    return false;
  }
  function hasNeg(s) {
    var ts = normText(s).split(" "), i;
    for (i = 0; i < ts.length; i++) { if (NEG[ts[i]]) return true; }
    return false;
  }
  /* بيقبل الإجابة لو معنى إجابة نموذجية موجود بكلماتها أو قريبة منها */
  function accepts(answer, list) {
    if (!list || !list.length) return false;
    var aT = toks(answer);
    if (!aT.length) return false;
    var aNeg = hasNeg(answer), i, j, k, need, near, hit, ok;
    for (i = 0; i < list.length; i++) {
      need = toks(list[i]);
      if (!need.length) continue;
      if (hasNeg(list[i]) !== aNeg) continue;
      near = 0; hit = 0;
      for (j = 0; j < need.length; j++) {
        for (k = 0; k < aT.length; k++) {
          if (sameWord(need[j], aT[k])) { near++; if (need[j] === aT[k]) hit++; break; }
        }
      }
      ok = (near === need.length) || (need.length >= 3 && near / need.length >= 0.75 && hit >= 1);
      if (ok) return true;
    }
    return false;
  }

  /* ---------------- تخزين النتايج ---------------- */
  function loadStore() {
    try {
      var o = JSON.parse(lsGet(LS_QUIZ, "{}"));
      return (o && typeof o === "object") ? o : {};
    } catch (e) { return {}; }
  }
  var STORE = loadStore();
  function chKey(id, ci) { return id + ":" + ci; }
  function bestOf(id, ci) { var r = STORE[chKey(id, ci)]; return (r && typeof r.b === "number") ? r : null; }
  function saveBest(id, ci, score, total) {
    var k = chKey(id, ci), cur = STORE[k];
    if (!cur || score > cur.b) STORE[k] = { b: score, t: total, ts: Date.now() };
    else cur.t = total;
    lsSet(LS_QUIZ, JSON.stringify(STORE));
  }

  /* ---------------- ستايل الوحدة (كله دارك، من غير أسطح بيضا) ---------------- */
  var CSS = ""
    + "#rText .sent .ar{display:none}"
    + "#rText.showar .sent .ar,#rText.hkr-all .sent .ar,#rText .sent.hkr-ar .ar,#rText.hkr-bi .sent .ar{display:block}"
    + "#rText .sent .ar{background:var(--surface-2);border:1px solid var(--line);border-radius:12px;padding:9px 12px;margin-top:9px;"
    +   "color:var(--ink);font-size:15px;line-height:1.9}"
    + "#rText .sent{cursor:pointer}"
    + "#rText.hkr-bi{display:block}"
    + "#rText.hkr-bi .sent{display:grid;grid-template-columns:1fr;gap:6px;align-items:start;padding-bottom:14px;"
    +   "border-bottom:1px solid var(--line);margin-bottom:14px}"
    + "#rText.hkr-bi .sent:last-child{border-bottom:0}"
    + "#rText.hkr-bi .hkr-en{grid-column:1;direction:ltr;text-align:left}"
    + "#rText.hkr-bi .hkr-ar{grid-column:1}"
    + "#rText.hkr-bi .sent .ar{margin-top:0;border:0;border-radius:10px;background:var(--surface-2);padding:10px 12px;font-size:16px;line-height:2}"
    + "@media (min-width:760px){"
    +   "body.hkr-bi .app{max-width:1060px}"
    +   "body.hkr-bi #s-read .text{padding-left:26px;padding-right:26px}"
    +   "#rText.hkr-bi .sent{grid-template-columns:1fr 1fr;gap:22px}"
    +   "#rText.hkr-bi .hkr-en{grid-column:1}"
    +   "#rText.hkr-bi .hkr-ar{grid-column:2;border-left:1px solid var(--line);padding-left:20px}"
    +   "#rText.hkr-bi .sent .ar{background:transparent;padding:0}"
    + "}"
    + "@media (min-width:920px){"
    +   "body.hkr-bi #rText{font-size:21px}"
    + "}"
    + "#rText .sent.hkr-flash{background:var(--surface-2);border-radius:10px;box-shadow:0 0 0 2px var(--ok)}"
    + "#rText.hkr-bi .sent.hkr-flash{box-shadow:none}"
    + ".hkr-bar{display:flex;align-items:center;gap:8px;padding:10px 16px 0;flex-wrap:wrap}"
    + ".hkr-bar .hkr-btn{background:var(--surface-2);border:1px solid var(--line);border-radius:12px;padding:8px 11px;"
    +   "color:var(--brand);font-weight:800;font-size:12.5px;line-height:1.2;font-family:inherit;display:inline-flex;align-items:center;gap:6px}"
    + ".hkr-bar .hkr-btn.on{background:var(--surface-2);border-color:var(--line);color:var(--ok-l)}"
    + ".hkr-bar .hkr-hint{color:var(--ink-2);font-size:11.5px;font-weight:700}"
    + ".hkr-card{margin:6px 14px 4px;background:var(--surface-2);border:1px solid var(--line);border-radius:18px;padding:14px 15px;"
    +   "box-shadow:none;direction:rtl;text-align:right;font-family:'Cairo',Tahoma,sans-serif}"
    + ".hkr-card .hkr-ttl{color:var(--ink);font-size:15px;font-weight:800}"
    + ".hkr-card .hkr-sub{color:var(--ink);font-size:12px;font-weight:600;margin-top:4px;line-height:1.7}"
    + ".hkr-card .hkr-row{display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap}"
    + ".hkr-card .hkr-go{background:var(--ok);color:var(--on-brand);border-radius:13px;padding:11px 15px;font-weight:800;font-size:13.5px;line-height:1;font-family:inherit;min-height:40px;display:inline-flex;align-items:center}"
    + ".hkr-card .hkr-score{color:var(--ok-l);font-size:12px;font-weight:800}"
    + ".hkr-card .hkr-score b{font-size:15px}"
    + ".hkr-card .hkr-dots{display:flex;gap:5px;margin-inline-start:auto}"
    + ".hkr-card .hkr-dots i{width:8px;height:8px;border-radius:99px;background:var(--surface-3);display:block}"
    + ".hkr-card .hkr-dots i.on{background:var(--ok)}"
    /* ===== شاشة الأسئلة ===== */
    + "#hkrQ{position:fixed;inset:0;z-index:140;background:var(--surface);display:none;overflow-y:auto;"
    +   "-webkit-overflow-scrolling:touch;direction:rtl;font-family:'Cairo',Tahoma,sans-serif}"
    + "#hkrQ.on{display:block}"
    + "#hkrQ .hkrq-in{max-width:720px;margin:0 auto;padding:14px 16px calc(30px + env(safe-area-inset-bottom))}"
    + "#hkrQ .hkrq-top{display:flex;align-items:center;gap:10px;padding:6px 0 12px;position:sticky;top:0;"
    +   "background:var(--surface);border-bottom:1px solid var(--line);z-index:2}"
    + "#hkrQ .hkrq-ttl{color:var(--ink);font-size:15px;font-weight:800;flex:1}"
    + "#hkrQ .hkrq-count{color:var(--ink);font-size:12px;font-weight:800;direction:ltr}"
    + "#hkrQ .hkrq-x{background:var(--surface-2);border:1px solid var(--line);border-radius:11px;width:34px;height:34px;"
    +   "color:var(--brand);font-size:17px;line-height:1}"
    + "#hkrQ .hkrq-bar{height:5px;background:var(--surface-2);border-radius:99px;overflow:hidden;margin:12px 0 18px}"
    + "#hkrQ .hkrq-bar i{display:block;height:100%;background:var(--ok);border-radius:99px;transition:width .25s}"
    + "#hkrQ .hkrq-q{color:var(--ink);font-size:19px;font-weight:800;line-height:1.75;direction:ltr;text-align:left;"
    +   "font-family:'Lora',Georgia,serif}"
    + "#hkrQ .hkrq-hint{color:var(--ink);font-size:12px;font-weight:600;margin-top:8px;line-height:1.8}"
    + "#hkrQ .hkrq-opts{display:flex;flex-direction:column;gap:9px;margin-top:14px}"
    + "#hkrQ .hkrq-opt{background:var(--surface-2);border:2px solid var(--line);border-radius:15px;padding:13px 15px;color:var(--ink);"
    +   "font-weight:700;font-size:15px;line-height:1.55;font-family:'Cairo',Tahoma,sans-serif;text-align:left;direction:ltr}"
    + "#hkrQ .hkrq-opt:active{transform:translateY(2px)}"
    + "#hkrQ .hkrq-opt.hkrq-ok{border-color:var(--ok);background:var(--surface-2);color:var(--ok-l)}"
    + "#hkrQ .hkrq-opt.hkrq-bad{border-color:var(--bad);background:var(--surface-2);color:var(--bad)}"
    + "#hkrQ .hkrq-opt.hkrq-alt{border-color:var(--brand);background:var(--surface-2);color:var(--brand)}"
    + "#hkrQ .hkrq-or{display:flex;align-items:center;gap:10px;margin:16px 0 10px;color:var(--ink-2);font-size:11.5px;font-weight:800}"
    + "#hkrQ .hkrq-or:before,#hkrQ .hkrq-or:after{content:'';height:1px;background:var(--surface-3);flex:1}"
    + "#hkrQ .hkrq-type{display:flex;gap:8px}"
    + "#hkrQ .hkrq-type input{flex:1;min-width:0;background:var(--surface-2);border:1px solid var(--line);border-radius:13px;"
    +   "padding:12px 13px;color:var(--ink);font-weight:600;font-size:14px;line-height:1.4;font-family:'Cairo',Tahoma,sans-serif}"
    + "#hkrQ .hkrq-type input::placeholder{color:var(--ink-2)}"
    + "#hkrQ .hkrq-chk{background:var(--surface-2);border:1px solid var(--line);border-radius:13px;padding:0 15px;color:var(--brand);"
    +   "font-weight:800;font-size:13px;line-height:1;font-family:inherit}"
    + "#hkrQ .hkrq-fb{margin-top:16px;border-radius:15px;padding:13px 15px;font-size:13.5px;font-weight:700;line-height:1.85}"
    + "#hkrQ .hkrq-fb.hkrq-good{background:var(--surface-2);border:1px solid var(--line);color:var(--ok-l)}"
    + "#hkrQ .hkrq-fb.hkrq-bad{background:var(--surface-2);border:1px solid var(--line);color:var(--bad)}"
    + "#hkrQ .hkrq-src{margin-top:11px;background:var(--surface-2);border:1px solid var(--line);border-radius:13px;padding:12px 13px}"
    + "#hkrQ .hkrq-src .hkrq-lbl{color:var(--ink-2);font-size:11px;font-weight:800;margin-bottom:6px}"
    + "#hkrQ .hkrq-src .hkrq-srcen{color:var(--ink);font-family:'Lora',Georgia,serif;font-size:15px;line-height:1.7;direction:ltr;text-align:left}"
    + "#hkrQ .hkrq-src .hkrq-srcar{color:var(--ink);font-size:13px;line-height:1.85;margin-top:6px}"
    + "#hkrQ .hkrq-src .hkrq-srcgo{margin-top:9px;background:var(--surface-2);border:1px solid var(--line);border-radius:10px;"
    +   "padding:7px 11px;color:var(--brand);font-weight:800;font-size:11.5px;line-height:1;font-family:inherit}"
    + "#hkrQ .hkrq-next{width:100%;margin-top:16px;background:var(--ok);color:var(--on-brand);border-radius:15px;"
    +   "padding:14px;font-weight:800;font-size:15px;line-height:1;font-family:inherit}"
    + "#hkrQ .hkrq-end{text-align:center;padding:26px 6px 6px}"
    + "#hkrQ .hkrq-big{color:var(--ink);font-size:40px;font-weight:800;direction:ltr}"
    + "#hkrQ .hkrq-endtxt{color:var(--ink);font-size:14px;font-weight:700;margin-top:8px;line-height:1.8}"
    + "#hkrQ .hkrq-end .hkrq-next{margin-top:18px}"
    + "#hkrQ .hkrq-again{display:block;width:100%;margin-top:9px;background:var(--surface-2);border:1px solid var(--line);"
    +   "border-radius:15px;padding:13px;color:var(--brand);font-weight:800;font-size:14px;line-height:1;font-family:inherit}"
    + "@media (prefers-reduced-motion:reduce){#hkrQ .hkrq-bar i{transition:none}}";

  function injectCSS() {
    if ($("hkrs-css")) return;
    var s = document.createElement("style");
    s.id = "hkrs-css";
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------------- حالة الوحدة ---------------- */
  var S = {
    tapped: false,   /* اتضغط على جملة قبل كده */
    rev: {},         /* الجمل المفتوحة: "story:chapter" -> [si, si] */
    bar: null,
    card: null,
    quiz: null,
    q: null          /* حالة الأسئلة الحالية */
  };

  function inReader() {
    var el = $("s-read");
    return !!(el && el.className.indexOf("on") > -1);
  }
  function curStory() { return (window.R && R.story) ? R.story : null; }
  function curChapter() {
    var st = curStory();
    if (!st) return null;
    var ci = (window.R && typeof R.ch === "number") ? R.ch : 0;
    return st.chapters && st.chapters[ci] ? st.chapters[ci] : null;
  }
  function questionsFor(id, ci) {
    var b = bank();
    if (!b[id] || !b[id][ci]) return null;
    var arr = b[id][ci];
    return (arr && arr.length) ? arr : null;
  }

  /* ---------------- 1) الضغط على جملة يوري الترجمة ---------------- */
  function tapOn() { return lsGet(LS_TAP, "1") !== "0"; }

  function onReaderClick(e) {
    var s = e.target && e.target.closest ? e.target.closest("#rText .sent") : null;
    if (!s) return;
    if (e.target.closest(".w")) return;          /* الضغط على كلمة = كارت الكلمة */
    if (e.target.closest("a,button,input")) return;
    if (!tapOn()) return;
    var si = parseInt(s.getAttribute("data-s"), 10);
    var isOn = s.className.indexOf("hkr-ar") > -1;
    if (isOn) s.className = s.className.replace(/\s*hkr-ar\b/, "");
    else s.className = (s.className ? s.className + " " : "") + "hkr-ar";
    setRevealed(si, !isOn);
    if (!S.tapped) { S.tapped = true; paintHint(); }
  }

  function revKey() {
    var st = curStory();
    if (!st) return "";
    return st.id + ":" + ((window.R && typeof R.ch === "number") ? R.ch : 0);
  }
  function setRevealed(si, on) {
    var k = revKey();
    if (!k) return;
    var arr = S.rev[k] || (S.rev[k] = []), i, at = -1;
    for (i = 0; i < arr.length; i++) { if (arr[i] === si) { at = i; break; } }
    if (on && at < 0) arr.push(si);
    if (!on && at > -1) arr.splice(at, 1);
  }
  function isRevealed(si) {
    var k = revKey(), arr = S.rev[k] || [], i;
    for (i = 0; i < arr.length; i++) { if (arr[i] === si) return true; }
    return false;
  }
  /* التطبيق بيعيد رسم نص الفصل كل شوية (مزامنة كلمة بكلمة)، فبنرجّع
     الجمل المفتوحة بعد كل رسم عشان الترجمة تفضل ظاهرة */
  function applyReveals() {
    var box = $("rText");
    if (!box) return;
    var sents = box.querySelectorAll(".sent"), i, s, si, flash = S.flash, k = revKey();
    for (i = 0; i < sents.length; i++) {
      s = sents[i];
      si = parseInt(s.getAttribute("data-s"), 10);
      if (isNaN(si)) continue;
      if (isRevealed(si)) {
        if (s.className.indexOf("hkr-ar") < 0) s.className = (s.className ? s.className + " " : "") + "hkr-ar";
      } else if (s.className.indexOf("hkr-ar") > -1) {
        s.className = s.className.replace(/\s*hkr-ar\b/, "");
      }
      if (flash && flash.key === k && flash.si === si && Date.now() < flash.until) {
        if (s.className.indexOf("hkr-flash") < 0) s.className = s.className + " hkr-flash";
      } else if (s.className.indexOf("hkr-flash") > -1) {
        s.className = s.className.replace(/\s*hkr-flash\b/, "");
      }
    }
  }

  /* ---------------- 2) الوضع المزدوج ---------------- */
  function biOn() { return lsGet(LS_BI, "0") === "1"; }

  function restructure() {
    /* بيلفّ إنجليزي الجملة في .hkr-en والعربي في .hkr-ar مرة واحدة بس */
    var box = $("rText");
    if (!box) return;
    var sents = box.querySelectorAll(".sent"), i, s, en, ar, arEl, kids, k;
    for (i = 0; i < sents.length; i++) {
      s = sents[i];
      if (s.getAttribute("data-hkbi") === "1") continue;
      arEl = null;
      kids = s.childNodes;
      for (k = kids.length - 1; k >= 0; k--) {
        if (kids[k].nodeType === 1 && kids[k].className === "ar") { arEl = kids[k]; break; }
      }
      if (!arEl) continue;
      en = document.createElement("span");
      en.className = "hkr-en";
      while (s.firstChild && s.firstChild !== arEl) en.appendChild(s.firstChild);
      ar = document.createElement("span");
      ar.className = "hkr-ar";
      s.insertBefore(en, arEl);
      ar.appendChild(arEl);
      s.appendChild(ar);
      s.setAttribute("data-hkbi", "1");
    }
  }
  function unrestructure() {
    var box = $("rText");
    if (!box) return;
    var sents = box.querySelectorAll(".sent"), i, s, en, ar, arEl, j;
    for (i = 0; i < sents.length; i++) {
      s = sents[i];
      if (s.getAttribute("data-hkbi") !== "1") continue;
      en = s.querySelector(".hkr-en");
      ar = s.querySelector(".hkr-ar");
      arEl = ar ? ar.querySelector(".ar") : null;
      if (en) { while (en.firstChild) s.insertBefore(en.firstChild, en); s.removeChild(en); }
      if (arEl) s.appendChild(arEl);
      if (ar) s.removeChild(ar);
      s.removeAttribute("data-hkbi");
    }
  }
  function applyBi() {
    var box = $("rText");
    if (!box) return;
    var on = biOn() && inReader();
    document.body.className = on
      ? (document.body.className.replace(/\s*hkr-bi\b/, "") + " hkr-bi")
      : document.body.className.replace(/\s*hkr-bi\b/, "");
    if (on) {
      restructure();
      if (box.className.indexOf("hkr-bi") < 0) box.className = (box.className ? box.className + " " : "") + "hkr-bi";
    } else {
      box.className = box.className.replace(/\s*hkr-bi\b/, "");
      unrestructure();
    }
    paintBar();
  }
  function toggleBi() {
    lsSet(LS_BI, biOn() ? "0" : "1");
    applyBi();
  }

  function shuffleIdx(n) {
    var a = [], i, j, t2;
    for (i = 0; i < n; i++) a.push(i);
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t2 = a[i]; a[i] = a[j]; a[j] = t2; }
    return a;
  }

  /* ---------------- شريط الأدوات بتاع القراءة ---------------- */
  function paintBar() {
    if (!S.bar) return;
    var b = S.bar.querySelector("#hkrBi");
    if (b) {
      b.className = "hkr-btn" + (biOn() ? " on" : "");
      b.textContent = biOn() ? t("biOn") : t("bi");
    }
    paintHint();
  }
  function paintHint() {
    if (!S.bar) return;
    var h = S.bar.querySelector(".hkr-hint");
    if (!h) return;
    h.textContent = S.tapped ? "" : t("hint");
    h.style.display = S.tapped ? "none" : "";
  }
  function ensureBar() {
    var txt = $("rText");
    if (!txt || !txt.parentNode) return;
    if (S.bar && S.bar.parentNode === txt.parentNode) { paintBar(); return; }
    var old = $("hkrBar");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var bar = document.createElement("div");
    bar.id = "hkrBar";
    bar.className = "hkr-bar";
    var btn = document.createElement("button");
    btn.id = "hkrBi";
    btn.type = "button";
    btn.className = "hkr-btn" + (biOn() ? " on" : "");
    btn.textContent = biOn() ? t("biOn") : t("bi");
    btn.onclick = function (ev) { if (ev && ev.preventDefault) ev.preventDefault(); toggleBi(); };
    var hint = document.createElement("span");
    hint.className = "hkr-hint";
    bar.appendChild(btn);
    bar.appendChild(hint);
    txt.parentNode.insertBefore(bar, txt);
    S.bar = bar;
    paintBar();
  }

  /* ---------------- كارت «اختبر فهمك» ---------------- */
  function ensureCard() {
    var txt = $("rText");
    if (!txt || !txt.parentNode) return;
    var st = curStory(), ci = (window.R && typeof R.ch === "number") ? R.ch : 0;
    var qs = st ? questionsFor(st.id, ci) : null;
    var old = $("hkrQCard");
    if (!qs) { if (old && old.parentNode) old.parentNode.removeChild(old); S.card = null; return; }
    var sig = st.id + ":" + ci + ":" + qs.length + ":" + (bestOf(st.id, ci) ? bestOf(st.id, ci).b : "x");
    if (old && old.parentNode && old.getAttribute("data-sig") === sig) { S.card = old; return; }
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var best = bestOf(st.id, ci);
    var card = document.createElement("div");
    card.id = "hkrQCard";
    card.className = "hkr-card";
    card.setAttribute("data-sig", sig);
    var dots = "", i;
    for (i = 0; i < qs.length; i++) dots += "<i class=\"" + (best && i < best.b ? "on" : "") + "\"></i>";
    card.innerHTML = "<div class=\"hkr-ttl\">" + esc(t("cardTtl")) + "</div>"
      + "<div class=\"hkr-sub\">" + esc(t("cardSub")) + "</div>"
      + "<div class=\"hkr-row\">"
      + "<button class=\"hkr-go\" type=\"button\">" + esc(t("start")) + "</button>"
      + "<span class=\"hkr-score\">" + esc(t("best")) + " <b>" + (best ? best.b + "/" + qs.length : "—") + "</b></span>"
      + "<span class=\"hkr-dots\">" + dots + "</span>"
      + "</div>";
    var nav = txt.parentNode.querySelector(".chapnav");
    if (nav && nav.parentNode === txt.parentNode) txt.parentNode.insertBefore(card, nav);
    else txt.parentNode.appendChild(card);
    card.querySelector(".hkr-go").onclick = function () { openQuiz(st.id, ci); };
    S.card = card;
  }

  /* ---------------- شاشة الأسئلة ---------------- */
  function ensureQuiz() {
    if (S.quiz) return S.quiz;
    var ov = document.createElement("div");
    ov.id = "hkrQ";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.innerHTML = "<div class=\"hkrq-in\" id=\"hkrqIn\"></div>";
    document.body.appendChild(ov);
    S.quiz = ov;
    return ov;
  }
  function closeQuiz(silent) {
    if (!S.quiz) return;
    S.quiz.className = "";
    S.q = null;
    if (!silent) {
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
      ensureCard();
    }
  }
  function openQuiz(id, ci) {
    var qs = questionsFor(id, ci);
    if (!qs) return;
    ensureQuiz();
    var i2;
    for (i2 = 0; i2 < qs.length; i2++) {
      qs[i2].answered = false;
      qs[i2].ord = shuffleIdx(qs[i2].o.length);
    }
    S.q = { id: id, ci: ci, items: qs, i: 0, score: 0, asked: 0 };
    S.quiz.className = "on";
    renderQ();
  }
  function srcSentence(id, ci, si) {
    var st = null, i;
    var all = window.STORIES || [];
    for (i = 0; i < all.length; i++) { if (all[i].id === id) { st = all[i]; break; } }
    if (!st || !st.chapters[ci] || !st.chapters[ci].sentences[si]) return null;
    return st.chapters[ci].sentences[si];
  }
  function renderQ() {
    var Q = S.q;
    if (!Q) return;
    var box = $("hkrqIn");
    var it = Q.items[Q.i];
    var n = Q.items.length;
    if (!it) { renderEnd(); return; }
    var html = ""
      + "<div class=\"hkrq-top\">"
      +   "<div class=\"hkrq-ttl\">" + esc(t("quizTtl")) + "</div>"
      +   "<div class=\"hkrq-count\">" + (Q.i + 1) + " / " + n + "</div>"
      +   "<button class=\"hkrq-x\" type=\"button\" id=\"hkrqX\" aria-label=\"" + esc(t("close")) + "\">✕</button>"
      + "</div>"
      + "<div class=\"hkrq-bar\"><i style=\"width:" + Math.round((Q.i / n) * 100) + "%\"></i></div>"
      + "<div class=\"hkrq-q\">" + esc(it.q) + "</div>"
      + "<div class=\"hkrq-hint\">" + esc(t("qHint")) + "</div>"
      + "<div class=\"hkrq-opts\" id=\"hkrqOpts\">";
    var ord = it.ord || shuffleIdx(it.o.length);
    for (var k = 0; k < ord.length; k++) {
      html += "<button class=\"hkrq-opt\" type=\"button\" data-k=\"" + ord[k] + "\">" + esc(it.o[ord[k]]) + "</button>";
    }
    html += "</div>"
      + "<div class=\"hkrq-or\">" + esc(uiLang() === "en" ? "or" : "أو") + "</div>"
      + "<div class=\"hkrq-type\">"
      +   "<input id=\"hkrqIn2\" type=\"text\" dir=\"auto\" autocomplete=\"off\" placeholder=\"" + esc(t("ph")) + "\">"
      +   "<button class=\"hkrq-chk\" type=\"button\" id=\"hkrqChk\">" + esc(t("check")) + "</button>"
      + "</div>"
      + "<div id=\"hkrqFb\"></div>";
    box.innerHTML = html;
    $("hkrqX").onclick = function () { closeQuiz(); };
    var opts = box.querySelectorAll(".hkrq-opt"), j;
    for (j = 0; j < opts.length; j++) {
      opts[j].onclick = (function (el) { return function () { pick(parseInt(el.getAttribute("data-k"), 10)); }; })(opts[j]);
    }
    $("hkrqChk").onclick = function () { typed(); };
    $("hkrqIn2").onkeydown = function (e) {
      if (e.keyCode === 13) { if (e.preventDefault) e.preventDefault(); typed(); }
    };
    var inp = $("hkrqIn2");
    if (inp && window.innerWidth > 700) { try { inp.focus(); } catch (e) {} }
  }
  function srcBlock(it, extra) {
    var sen = srcSentence(S.q.id, S.q.ci, it.s);
    if (!sen) return "";
    return "<div class=\"hkrq-src\">"
      + "<div class=\"hkrq-lbl\">" + esc(t("srcLbl")) + "</div>"
      + "<div class=\"hkrq-srcen\">" + esc(sen.en) + "</div>"
      + "<div class=\"hkrq-srcar\">" + esc(sen.ar) + "</div>"
      + "<button class=\"hkrq-srcgo\" type=\"button\" id=\"hkrqGo\">" + esc(t("goSrc")) + "</button>"
      + "</div>" + (extra || "");
  }
  function lockOptions() {
    var opts = $("hkrqOpts").querySelectorAll(".hkrq-opt"), j;
    for (j = 0; j < opts.length; j++) opts[j].disabled = true;
    var c = $("hkrqChk"); if (c) c.disabled = true;
    var i2 = $("hkrqIn2"); if (i2) i2.disabled = true;
  }
  function showFb(kind, text, html) {
    var fb = $("hkrqFb");
    if (!fb) return;
    fb.innerHTML = "<div class=\"hkrq-fb " + kind + "\">" + text + html + "</div>"
      + "<button class=\"hkrq-next\" type=\"button\" id=\"hkrqNext\">" + esc(t("next")) + "</button>";
    var nx = $("hkrqNext");
    nx.onclick = function () { S.q.i++; renderQ(); };
    var go = $("hkrqGo");
    if (go) go.onclick = function () { jumpToSource(S.q.id, S.q.ci, S.q.items[S.q.i] ? S.q.items[S.q.i].s : 0); };
    try { nx.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {}
  }
  function pick(k) {
    var Q = S.q;
    if (!Q) return;
    var it = Q.items[Q.i];
    if (it.answered) return;
    it.answered = true;
    Q.asked++;
    var ok = (k === it.a) || (it.alt && it.alt.indexOf(k) > -1), j;
    var chosen = $("hkrqOpts").querySelector(".hkrq-opt[data-k=\"" + k + "\"]");
    if (chosen) chosen.className = "hkrq-opt " + (ok ? "hkrq-ok" : "hkrq-bad");
    if (!ok) {
      var right = $("hkrqOpts").querySelector(".hkrq-opt[data-k=\"" + it.a + "\"]");
      if (right) right.className = "hkrq-opt hkrq-ok";
      if (it.alt) {
        for (j = 0; j < it.alt.length; j++) {
          var altEl = $("hkrqOpts").querySelector(".hkrq-opt[data-k=\"" + it.alt[j] + "\"]");
          if (altEl) altEl.className = "hkrq-opt hkrq-alt";
        }
      }
    }
    lockOptions();
    if (ok) {
      Q.score++;
      showFb("hkrq-good", esc(t("good")) + " ✓", srcBlock(it));
    } else {
      showFb("hkrq-bad", esc(t("bad")), srcBlock(it));
    }
    saveBest(Q.id, Q.ci, Q.score, Q.items.length);
  }
  function typed() {
    var Q = S.q;
    if (!Q) return;
    var it = Q.items[Q.i];
    if (it.answered) return;
    var inp = $("hkrqIn2");
    var val = inp ? inp.value : "";
    if (!val || !val.replace(/\s/g, "")) return;
    var ok = accepts(val, it.acc || []);
    it.answered = true;
    Q.asked++;
    var opts = $("hkrqOpts").querySelectorAll(".hkrq-opt"), j;
    for (j = 0; j < opts.length; j++) opts[j].disabled = true;
    var rightEl = $("hkrqOpts").querySelector(".hkrq-opt[data-k=\"" + it.a + "\"]");
    if (rightEl) rightEl.className = "hkrq-opt hkrq-ok";
    var c = $("hkrqChk"); if (c) c.disabled = true;
    if (inp) inp.disabled = true;
    if (ok) {
      Q.score++;
      showFb("hkrq-good", esc(t("good")) + " ✓ — " + esc(t("typedGood")), srcBlock(it));
    } else {
      showFb("hkrq-bad", esc(t("bad")), srcBlock(it));
    }
    saveBest(Q.id, Q.ci, Q.score, Q.items.length);
  }
  function renderEnd() {
    var Q = S.q, n = Q.items.length, s = Q.score;
    var box = $("hkrqIn");
    var msg = uiLang() === "en"
      ? (s === n ? "All correct. Great reading." : s >= n - 1 ? "Almost there — look again at the sentences you missed." : "Read the chapter again and try once more.")
      : (s === n ? "كل الإجابات صح. قراءة ممتازة." : s >= n - 1 ? "قريب جدًا — بص تاني على الجمل اللي فاتتك." : "اقرا الفصل تاني وجرب مرة كمان.");
    box.innerHTML = "<div class=\"hkrq-top\"><div class=\"hkrq-ttl\">" + esc(t("quizTtl")) + "</div>"
      + "<button class=\"hkrq-x\" type=\"button\" id=\"hkrqX\" aria-label=\"" + esc(t("close")) + "\">✕</button></div>"
      + "<div class=\"hkrq-end\">"
      + "<div class=\"hkrq-big\">" + s + " / " + n + "</div>"
      + "<div class=\"hkrq-endtxt\">" + esc(msg) + "</div>"
      + "<button class=\"hkrq-next\" type=\"button\" id=\"hkrqAgain\">" + esc(t("retry")) + "</button>"
      + "<button class=\"hkrq-again\" type=\"button\" id=\"hkrqDone\">" + esc(t("close")) + "</button>"
      + "</div>";
    $("hkrqX").onclick = function () { closeQuiz(); };
    $("hkrqDone").onclick = function () { closeQuiz(); };
    $("hkrqAgain").onclick = function () {
      var id = Q.id, ci = Q.ci;
      closeQuiz(true);
      openQuiz(id, ci);
    };
    saveBest(Q.id, Q.ci, s, n);
  }
  function jumpToSource(id, ci, si) {
    closeQuiz(true);
    S.flash = { key: id + ":" + ci, si: si, until: Date.now() + 2400 };
    setRevealed(si, true);
    var st = curStory();
    if (!st || st.id !== id) return;
    if (R.ch !== ci) { R.ch = ci; if (window.renderChapter) renderChapter(); }
    var el = document.querySelector("#rText .sent[data-s=\"" + si + "\"]");
    if (!el) return;
    el.className = (el.className ? el.className + " " : "") + "hkr-ar hkr-flash";
    try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
    setTimeout(function () {
      el.className = el.className.replace(/\s*hkr-flash\b/, "");
      S.flash = null;
    }, 2400);
    ensureCard();
  }

  /* ---------------- الربط بالتطبيق ---------------- */
  function onRendered() {
    injectCSS();
    var bx = $("rText");
    if (CFG.arDefault === "all" && bx && bx.className.indexOf("hkr-all") < 0) {
      bx.className = (bx.className ? bx.className + " " : "") + "hkr-all";
    }
    ensureBar();
    ensureCard();
    applyBi();
    applyReveals();
  }

  function boot() {
    injectCSS();
    S.lang = uiLang();
    document.addEventListener("click", onReaderClick, true);
    document.addEventListener("keydown", function (e) {
      if (e && (e.keyCode === 27 || e.key === "Escape")) {
        if (S.quiz && S.quiz.className === "on") { closeQuiz(); }
      }
    });
    var _rc = window.renderChapter;
    if (typeof _rc === "function" && !_rc._hkRead) {
      var wrapped = function () {
        var r = _rc.apply(this, arguments);
        try { onRendered(); } catch (e) {}
        return r;
      };
      wrapped._hkRead = 1;
      window.renderChapter = wrapped;
    }
    /* مراقبة خفيفة: الشاشة بتتغير من كود التطبيق نفسه */
    setInterval(function () {
      try {
        if (!inReader()) {
          if (document.body.className.indexOf("hkr-bi") > -1) {
            document.body.className = document.body.className.replace(/\s*hkr-bi\b/, "");
          }
          return;
        }
        if (!$("hkrBar")) ensureBar();
        if (biOn() && $("rText") && $("rText").className.indexOf("hkr-bi") < 0) applyBi();
        var lg = uiLang();
        if (lg !== S.lang) {
          S.lang = lg;
          paintBar();
          var cc = $("hkrQCard");
          if (cc) { cc.removeAttribute("data-sig"); ensureCard(); }
        }
      } catch (e) {}
    }, 1200);
    if (inReader()) onRendered();
  }

  if (document.readyState === "complete" || document.readyState === "interactive") setTimeout(boot, 0);
  else document.addEventListener("DOMContentLoaded", boot);

  /* واجهة بسيطة للاختبار والتشخيص */
  window.HKREAD = {
    version: VERSION,
    accepts: accepts,
    questionsFor: questionsFor,
    bestOf: bestOf,
    open: openQuiz,
    coverage: function () {
      var b = bank(), out = { stories: 0, chapters: 0, questions: 0, byStory: {} };
      for (var id in b) {
        if (!b.hasOwnProperty(id)) continue;
        var chs = 0, qs = 0, i;
        for (i = 0; i < b[id].length; i++) { if (b[id][i] && b[id][i].length) { chs++; qs += b[id][i].length; } }
        out.stories++; out.chapters += chs; out.questions += qs;
        out.byStory[id] = { chapters: chs, questions: qs };
      }
      return out;
    }
  };
})();

/* =====================================================================
   HKQ — أسئلة الفهم، مؤلَّفة من جمل كل فصل نفسه
   الشكل: HKQ[storyId][chapterIndex] = [سؤال, سؤال, سؤال]
   السؤال: q = نص السؤال · o = الاختيارات · a = رقم الاختيار الصح
           alt = اختيارات إضافية مقبولة (لو موجودة)
           acc = إجابات مكتوبة مقبولة (عربي أو إنجليزي)
           s = رقم الجملة في الفصل اللي فيها الإجابة
   الفصول اللي مش موجودة هنا = لسه من غير أسئلة (مفيش أسئلة وهمية).
   ===================================================================== */
var HKQ = {"cat":[[{"q":"Where does Sara sit every morning?","o":["On her balcony","In the kitchen","At the shop on the corner"],"a":0,"acc":["balcony","on the balcony","her balcony","البلكونة"],"s":0},{"q":"Why does Sara give the cat some milk?","o":["Because the cat looks hungry","Because the cat is her pet","Because the milk is warm"],"a":0,"acc":["the cat is hungry","she is hungry","it is hungry","she asks if the cat is hungry","القطة جعانة"],"s":3},{"q":"How is the cat when Sara first sees it?","o":["Thin and wet","Big and strong","Clean and warm"],"a":0,"acc":["thin and wet","it is thin and wet","رفيعة ومبلولة"],"s":2}],[{"q":"What name does Sara give the cat?","o":["Nour","Layla","Hana"],"a":0,"acc":["nour","نور"],"s":0},{"q":"What happens one morning?","o":["Nour does not come","The wall falls down","Sara moves to a new flat"],"a":0,"acc":["nour does not come","the cat does not come","she does not come","نور مجتش"],"s":1},{"q":"What does Sara's mother think happened to the cat?","o":["Maybe she found a new home","Maybe she is hungry again","Maybe she is under the stairs"],"a":0,"acc":["she found a new home","found a new home","a new home","لقيت بيت جديد"],"s":3}],[{"q":"Where does Sara look for Nour?","o":["Under the stairs and behind the wall","In the kitchen and on the roof","At the shop and in the street"],"a":0,"acc":["under the stairs","under the stairs and behind the wall","تحت السلم"],"s":0},{"q":"What does Sara hear after ten minutes?","o":["A small sound","A car in the street","Her mother calling her"],"a":0,"acc":["a small sound","a sound","صوت صغير"],"s":2},{"q":"Who is with Nour under the chair?","o":["Two baby cats","An old man","Sara's mother"],"a":0,"acc":["two baby cats","two small cats","two cats","قطتين صغيرين"],"s":3}],[{"q":"What does Sara bring for the cats?","o":["A box and a warm cloth","Milk and bread","A chair and a lamp"],"a":0,"acc":["a box and a warm cloth","box and cloth","كارتونة وقماشة"],"s":0},{"q":"What does Sara's mother say about the balcony?","o":["It is big","It is too small","It is very cold"],"a":0,"acc":["it is big","the balcony is big","our balcony is big","البلكونة كبيرة"],"s":2},{"q":"What does \"Nour is not a guest anymore\" mean?","o":["Nour lives with them like family now","Nour has a guest at home","Nour is only visiting"],"a":0,"acc":["she is family","nour is family now","she lives with them","بقت من العيلة"],"s":3}]],"bus":[[{"q":"What is Omar's job?","o":["He is a nurse","He is a driver","He is a teacher"],"a":0,"acc":["nurse","he is a nurse","ممرض"],"s":0},{"q":"What time does Omar wake up?","o":["At five","At seven","At ten"],"a":0,"acc":["five","at five","five o'clock","خمسة"],"s":1},{"q":"What does Omar's mother tell him at the door?","o":["Do not be late","Do not forget your shirt","Come home early"],"a":0,"acc":["do not be late","dont be late","متتأخرش"],"s":2}],[{"q":"Why is Omar worried in the street?","o":["The bus does not come","He lost his money","He forgot his shirt"],"a":0,"acc":["the bus does not come","the bus is late","الباص مجاش"],"s":0},{"q":"What does the old man say about the bus on Monday?","o":["It is always late","It is always early","It never comes"],"a":0,"acc":["it is always late","always late","دايما بيتأخر"],"s":2},{"q":"What does Omar do when the bus still does not come?","o":["He starts to walk, then runs","He goes back home","He waits for a taxi"],"a":0,"acc":["he walks then runs","he runs down the street","he starts to walk","جري في الشارع"],"s":3}],[{"q":"What stops next to Omar?","o":["A yellow taxi","A police car","An old bus"],"a":0,"acc":["a yellow taxi","taxi","تاكسي اصفر"],"s":0},{"q":"Why does Omar say he cannot take the taxi?","o":["He has no money","He is not going far","The taxi is full"],"a":0,"acc":["he has no money","no money","معنديش فلوس"],"s":1},{"q":"Why does the driver still take him?","o":["He knows the hospital","Omar is his friend","Omar pays him later"],"a":0,"acc":["he knows the hospital","the driver knows the hospital","عارف المستشفى"],"s":2}],[{"q":"How does Omar feel when he arrives?","o":["Ashamed, his face is red","Happy and calm","Angry with the driver"],"a":0,"acc":["his face is red","he is ashamed","embarrassed","وشه احمر"],"s":0},{"q":"What does Nadia do when she sees him?","o":["She smiles","She shouts at him","She sends him home"],"a":0,"acc":["she smiles","smiles","ابتسمت"],"s":1},{"q":"What does Omar tell his mother at night?","o":["The bus was late, but the day was good","He wants a new job","The hospital is far away"],"a":0,"acc":["the bus was late but the day was good","the day was good","الباص اتأخر بس اليوم كان حلو"],"s":3}]],"key":[[{"q":"Who does Layla live with?","o":["Her grandmother","Her mother","Her uncle"],"a":0,"acc":["her grandmother","grandmother","ستها"],"s":0},{"q":"What do they buy every Friday?","o":["Bread and cheese","Milk and tea","Fish and rice"],"a":0,"acc":["bread and cheese","عيش وجبنة"],"s":1},{"q":"Where is the key today?","o":["In her coat pocket","In her bag","On the table"],"a":0,"acc":["in her coat pocket","her coat pocket","جيب بالطوها"],"s":2}],[{"q":"What does Layla find in her pocket at the shop?","o":["Nothing, the key is not there","The key, but it is broken","Some money"],"a":0,"acc":["the key is not there","nothing","no key","المفتاح مش موجود"],"s":0},{"q":"How does Layla look when she says she lost the key?","o":["Her face is white","Her face is red","She is laughing"],"a":0,"acc":["her face is white","white face","وشها ابيض"],"s":2},{"q":"What did Layla lose?","o":["The key of the flat","Her grandmother's bag","Her coat"],"a":0,"acc":["the key","the flat key","المفتاح"],"s":2}],[{"q":"What do they look at on the way home?","o":["The ground","The sky","The shop window"],"a":0,"acc":["the ground","الارض"],"s":0},{"q":"Who do they ask first?","o":["The doorman","The woman in the first flat","The shopkeeper"],"a":0,"acc":["the doorman","البواب"],"s":1},{"q":"Does the woman in the first flat have a key?","o":["No, she has no key","Yes, she gives them one","Yes, but it is old"],"a":0,"acc":["no she has no key","no","معهاش مفتاح"],"s":2}],[{"q":"Where does the grandmother tell Layla to look?","o":["In her bag","Under the stairs","In the shop"],"a":0,"acc":["in her bag","her bag","شنطتها"],"s":0},{"q":"Where is the key?","o":["Inside the small bag","Under the doorman's desk","In her coat pocket"],"a":0,"acc":["inside the bag","in the bag","في الشنطة"],"s":1},{"q":"How does the grandmother react at the end?","o":["She laughs","She is angry","She cries"],"a":0,"acc":["she laughs","laughs","ضحكت"],"s":2}]],"seat":[[{"q":"When does Mariam take the bus to work?","o":["Every morning at seven","Every evening at seven","Every morning at nine"],"a":0,"acc":["seven in the morning","at seven","every morning","سبعة الصبح"],"s":0},{"q":"Where does Mariam stand?","o":["Near the door","At the back","Next to the driver"],"a":0,"acc":["near the door","by the door","جنب الباب"],"s":1},{"q":"Who gets on the bus and looks for a seat?","o":["An old woman","A young man","A child"],"a":0,"acc":["an old woman","old woman","ست كبيرة"],"s":2}],[{"q":"What does Mariam do for the old woman?","o":["She gives her her seat","She pays for her ticket","She carries her bag"],"a":0,"acc":["she gives her her seat","gives her seat","ادتها مكانها"],"s":0},{"q":"How long does Mariam stand?","o":["Twenty minutes","Ten minutes","An hour"],"a":0,"acc":["twenty minutes","عشرين دقيقة"],"s":2},{"q":"Her feet hurt, but what does she do?","o":["She says nothing","She asks for a seat","She gets off the bus"],"a":0,"acc":["she says nothing","nothing","مقالتش حاجة"],"s":3}],[{"q":"Who is at the bus stop the next morning?","o":["The same old woman","Mariam's mother","A new driver"],"a":0,"acc":["the same old woman","the same woman","نفس الست"],"s":0},{"q":"What does the old woman give Mariam?","o":["A small bag of bread","Some money","A cup of tea"],"a":0,"acc":["a bag of bread","bread","كيس عيش"],"s":1},{"q":"Why does the old woman give her the bread?","o":["Because Mariam gave her her seat yesterday","Because Mariam is her daughter","Because the bread is old"],"a":0,"acc":["mariam gave her her seat","she gave her her seat yesterday","اديتيني مكانك"],"s":2}]],"neighbor":[[{"q":"Who moves into the flat next to Hassan?","o":["A new family","An old teacher","A young doctor"],"a":0,"acc":["a new family","family","عيلة جديدة"],"s":0},{"q":"Why can't Hassan sleep?","o":["He hears boxes and children all day","The flat is very cold","His neighbours play music"],"a":0,"acc":["he hears boxes and children","the noise","كراتين وعيال"],"s":1},{"q":"What does Hassan do at night?","o":["He knocks on their door and asks them to be quiet","He calls the police","He moves to another flat"],"a":0,"acc":["he knocks on their door","asks them to be quiet","خبط على بابهم"],"s":2}],[{"q":"How does the mother look when she opens the door?","o":["Tired","Happy","Angry"],"a":0,"acc":["tired","her face is tired","وشها تعبان"],"s":0},{"q":"Why are the children awake?","o":["They are afraid of the dark","They are waiting for food","They are playing a game"],"a":0,"acc":["afraid of the dark","they fear the dark","خايفين من الضلمة"],"s":1},{"q":"What does Hassan bring them?","o":["A small lamp","Some bread","A warm cloth"],"a":0,"acc":["a small lamp","lamp","لمبة صغيرة"],"s":3}],[{"q":"What does the mother bring Hassan the next evening?","o":["A cup of tea","A bag of bread","A small lamp"],"a":0,"acc":["a cup of tea","tea","كوباية شاي"],"s":0},{"q":"What does she tell him about the children?","o":["They sleep now","They are still afraid","They want to meet him"],"a":0,"acc":["they sleep now","they are asleep","العيال بيناموا"],"s":1},{"q":"How does the building feel to Hassan at the end?","o":["Quiet and warm","Empty and cold","Loud and busy"],"a":0,"acc":["quiet and warm","هادية ودافية"],"s":2}]],"lastbus":[[{"q":"Why does Youssef run?","o":["To catch the last bus","To catch a taxi","To meet his friend"],"a":0,"acc":["to catch the last bus","the last bus","يلحق اخر باص"],"s":0},{"q":"What does the station look like?","o":["Dark, with only one old bus","Full of people","Bright and new"],"a":0,"acc":["dark with one old bus","dark","المحطة ضلمة"],"s":1},{"q":"Where does Youssef sit on the bus?","o":["At the back","Near the door","Next to the driver"],"a":0,"acc":["at the back","the back","في الاخر"],"s":2}],[{"q":"What does Youssef see after ten minutes?","o":["Streets he does not know","The hospital","His own street"],"a":0,"acc":["streets he does not know","unknown streets","شوارع ميعرفهاش"],"s":0},{"q":"Where does Youssef want to go?","o":["Abbasia","Alexandria","The sea"],"a":0,"acc":["abbasia","العباسية"],"s":1},{"q":"Why can't Youssef take a taxi?","o":["His phone is dead and he has no money","The taxis are all full","He does not know the way"],"a":0,"acc":["no money and his phone is dead","he has no money","معاهوش فلوس"],"s":3}],[{"q":"What does the driver buy Youssef at the cafe?","o":["Tea","Bread","Water"],"a":0,"acc":["tea","شاي"],"s":0},{"q":"When does the driver's friend pass this way?","o":["At midnight","At sunset","In the morning"],"a":0,"acc":["at midnight","midnight","نص الليل"],"s":1},{"q":"How does Youssef get home?","o":["The driver's friend takes him","He walks all the way","He takes another bus"],"a":0,"acc":["the drivers friend takes him","his friend takes him home","صاحبه وصله"],"s":2}]],"rain":[[{"q":"Why can't Salma sleep?","o":["It rains all night","Her brother is ill","The house is cold"],"a":0,"acc":["it rains all night","the rain","الدنيا بتمطر"],"s":0},{"q":"Where does Salma sit?","o":["By the window","On the balcony","In the kitchen"],"a":0,"acc":["by the window","the window","جنب الشباك"],"s":1},{"q":"Who comes and sits next to her?","o":["Her little brother","Her mother","Her neighbour"],"a":0,"acc":["her little brother","brother","اخوها الصغير"],"s":2}],[{"q":"What is the brother afraid of?","o":["That they are not safe","The dark","The cold"],"a":0,"acc":["that they are not safe","the water","انهم مش في امان"],"s":0},{"q":"How is the house while the water is high in the street?","o":["The house is dry","The house is full of water","The house is dark"],"a":0,"acc":["the house is dry","dry","البيت ناشف"],"s":1},{"q":"What does Salma do to help her brother?","o":["She makes him a warm drink and tells him a funny story","She takes him to the street","She calls their mother"],"a":0,"acc":["a warm drink and a funny story","she makes him a drink","مشروب سخن وحكتله حكاية"],"s":3}],[{"q":"What happens in the morning?","o":["The rain stops and the sun comes out","The rain gets stronger","The family leaves the house"],"a":0,"acc":["the rain stops and the sun comes out","the sun comes out","المطر وقف"],"s":0},{"q":"What do the neighbours do together?","o":["They clean the street","They cook food","They repair the walls"],"a":0,"acc":["they clean the street","clean the street","بينضفوه"],"s":1},{"q":"How does the story end for the brother?","o":["He laughs and jumps in a small pool","He is still afraid","He goes back to bed"],"a":0,"acc":["he laughs and jumps in a pool","he laughs","ضحك ونط في بركة"],"s":2}]],"shop":[[{"q":"Where is Abu Khaled's shop?","o":["On the corner of the street","Next to the school","Inside the market"],"a":0,"acc":["on the corner","corner of the street","ناصية الشارع"],"s":0},{"q":"What does he sell?","o":["Bread, water and a few tins","Clothes and shoes","Fruit and vegetables"],"a":0,"acc":["bread water and tins","bread and water","عيش وماية ومعلبات"],"s":1},{"q":"What opens across the road one morning?","o":["A big new shop","A new school","A small cafe"],"a":0,"acc":["a big new shop","a new shop","دكان كبير جديد"],"s":2}],[{"q":"For how long does nobody come to the shop?","o":["Two weeks","Two days","Two months"],"a":0,"acc":["two weeks","اسبوعين"],"s":0},{"q":"What does Abu Khaled think about doing?","o":["Closing the shop","Hiring a helper","Moving to another street"],"a":0,"acc":["closing the shop","close","يقفل"],"s":2},{"q":"What does his wife tell him?","o":["Wait, people know your name","Sell the shop quickly","Buy a bigger shop"],"a":0,"acc":["wait people know your name","wait a little","الناس عارفين اسمك"],"s":3}],[{"q":"Who comes in that evening?","o":["The old teacher","The new shop owner","His wife's brother"],"a":0,"acc":["the old teacher","a teacher","المدرس القديم"],"s":0},{"q":"What does the teacher tell the neighbours?","o":["His bread is better and he is one of us","The new shop is cheaper","The shop is closing"],"a":0,"acc":["his bread is better","he is one of us","عيشه احسن"],"s":1},{"q":"What happens to Abu Khaled's shop at the end?","o":["The people come back and he keeps it open","He closes it and moves away","He sells it to the new shop"],"a":0,"acc":["the people come back","he keeps his shop","الناس رجعت"],"s":2}]],"letter":[[{"q":"Where does Sara find the envelope?","o":["Under the door of her flat","In her coat pocket","At the shop"],"a":0,"acc":["under the door","under the door of her flat","تحت باب شقتها"],"s":0},{"q":"What is strange about the envelope?","o":["There is no stamp","It is very big","The name is wrong"],"a":0,"acc":["there is no stamp","no stamp","مفيش طابع"],"s":1},{"q":"What is inside the envelope?","o":["One line in old handwriting","A photo","Some money"],"a":0,"acc":["one line in old handwriting","one line","سطر واحد"],"s":2}],[{"q":"What does the line in the letter say?","o":["I am sorry for the words I said in the summer","Come and visit us in the summer","I am moving to another city"],"a":0,"acc":["sorry for the words i said in the summer","i am sorry","انا اسف على الكلام"],"s":0},{"q":"Whose handwriting is it?","o":["Her uncle's","Her mother's","Her teacher's"],"a":0,"acc":["her uncles","her uncle","خط عمها"],"s":2},{"q":"How long did they not speak?","o":["Two years","Two months","Two weeks"],"a":0,"acc":["two years","سنتين"],"s":3}],[{"q":"What does Sara write back?","o":["Three short lines","A long letter","Nothing"],"a":0,"acc":["three short lines","three lines","تلات سطور"],"s":0},{"q":"What does she invite him to do?","o":["Come for lunch on Friday","Come for tea tonight","Meet her at the market"],"a":0,"acc":["come for lunch on friday","lunch on friday","نتغدى يوم الجمعة"],"s":1},{"q":"What happens when they meet at the door?","o":["They say nothing at first, then they laugh","They argue again","He leaves without speaking"],"a":0,"acc":["they laugh","they say nothing then they laugh","ضحكوا"],"s":3}]],"market":[[{"q":"When does Nour go to the old market?","o":["Every Saturday","Every Friday","Every Sunday"],"a":0,"acc":["every saturday","saturday","كل سبت"],"s":0},{"q":"Why is the market loud?","o":["People call and cars wait at the corner","Music plays all day","Children are shouting"],"a":0,"acc":["people call and cars wait","people are calling","ناس بتنادي"],"s":1},{"q":"What does her mother buy?","o":["Tomatoes, onions and fresh bread","Fish and rice","Cheese and tea"],"a":0,"acc":["tomatoes onions and bread","tomatoes and onions","طماطم وبصل وعيش"],"s":2}],[{"q":"What does Nour stop to look at?","o":["A yellow bird in a cage","A red toy car","A big fish"],"a":0,"acc":["a yellow bird","a bird in a cage","عصفور اصفر"],"s":0},{"q":"What does Nour feel when she cannot see her mother?","o":["Her heart beats fast and she wants to cry","She is angry","She laughs"],"a":0,"acc":["her heart beats fast","she wants to cry","عايزة تعيط"],"s":2},{"q":"What did her mother tell her to do if they get lost?","o":["Wait by the bread shop","Go home alone","Ask a policeman"],"a":0,"acc":["wait by the bread shop","wait at the bread shop","استني عند دكان العيش"],"s":3}],[{"q":"Where does Nour go?","o":["To the bread shop","To the police station","Back home"],"a":0,"acc":["to the bread shop","the bread shop","دكان العيش"],"s":0},{"q":"How long does her mother take to find her?","o":["Five minutes","Ten minutes","Half an hour"],"a":0,"acc":["five minutes","خمس دقايق"],"s":1},{"q":"What does her mother say to her?","o":["You remembered. I am proud of you","You are in trouble","Let us go home now"],"a":0,"acc":["i am proud of you","you remembered","انا فخورة بيكي"],"s":2}]],"sea":[[{"q":"How old is Tarek?","o":["Twelve","Ten","Fourteen"],"a":0,"acc":["twelve","12","اتناشر"],"s":0},{"q":"What does his father do on the train?","o":["He reads a newspaper","He sleeps","He talks to a friend"],"a":0,"acc":["reads a newspaper","reading a newspaper","بيقرا جورنال"],"s":1},{"q":"What does Tarek smell when he opens the window?","o":["Salt and fish","Bread and tea","Rain and dust"],"a":0,"acc":["salt and fish","ملح وسمك"],"s":2}],[{"q":"What does the sea look like when they arrive?","o":["Grey and very wide","Blue and calm","Small and green"],"a":0,"acc":["grey and very wide","grey","رمادي وواسع"],"s":0},{"q":"What does Tarek shout at the water?","o":["It is cold","It is beautiful","Come here"],"a":0,"acc":["it is cold","cold","ساقعة"],"s":2},{"q":"What does Tarek find and keep?","o":["A small shell","A small fish","A stone"],"a":0,"acc":["a small shell","shell","صدفة صغيرة"],"s":4}],[{"q":"What does Tarek do on the train home?","o":["He sleeps on his father's shoulder","He reads the newspaper","He eats bread"],"a":0,"acc":["he sleeps on his fathers shoulder","he sleeps","نام على كتف ابوه"],"s":0},{"q":"What does his father promise?","o":["Next summer we come again","We will move to the sea","We will take the bus next time"],"a":0,"acc":["next summer we come again","come again next summer","الصيف الجاي نيجي تاني"],"s":2},{"q":"How does his father feel at the end?","o":["He smiles quietly","He is tired and angry","He wants to go home fast"],"a":0,"acc":["he smiles quietly","he smiles","ابتسم بهدوء"],"s":1}]],"garden":[[{"q":"Where is the small garden?","o":["Behind the building","On the roof","In front of the school"],"a":0,"acc":["behind the building","ورا العمارة"],"s":0},{"q":"Who takes care of the garden?","o":["An old man","Hana's father","A young teacher"],"a":0,"acc":["an old man","old man","راجل عجوز"],"s":1},{"q":"What does Hana want to do?","o":["Help in the garden","Take the flowers home","Play with her friends"],"a":0,"acc":["help","she wants to help","عايزة تساعد"],"s":2}],[{"q":"What work does the old man give Hana?","o":["Cutting the dry leaves","Watering the plants","Cleaning the path"],"a":0,"acc":["cutting the dry leaves","cut the dry leaves","تقصي الورق الناشف"],"s":1},{"q":"What goes wrong?","o":["She cuts too much and a small plant falls","She breaks a window","She loses the water can"],"a":0,"acc":["she cuts too much and a plant falls","a small plant falls","زرعة صغيرة وقعت"],"s":2},{"q":"How does Hana feel about her mistake?","o":["Her eyes are wet, she is sorry","She laughs about it","She says nothing and leaves"],"a":0,"acc":["her eyes are wet","she is sorry","عنيها غرقت"],"s":3}],[{"q":"What does the old man say about the plant?","o":["We plant it again","We throw it away","We buy a new one"],"a":0,"acc":["we plant it again","plant it again","نزرعها تاني"],"s":0},{"q":"What does Hana do every morning before school?","o":["She brings water","She cuts leaves","She opens the gate"],"a":0,"acc":["she brings water","brings water","بتجيب ماية"],"s":2},{"q":"What does Hana do in autumn?","o":["She brings her friends to see the garden","She plants new trees","She says goodbye to the old man"],"a":0,"acc":["she brings her friends","she shows the garden to her friends","جابت صحابها"],"s":3}]],"lesson":[[{"q":"How old is Kareem?","o":["Forty","Thirty","Fifty"],"a":0,"acc":["forty","40","اربعين"],"s":0},{"q":"Where does Kareem sit in the class?","o":["At the back","Near the teacher","At the door"],"a":0,"acc":["at the back","the back","في الاخر"],"s":1},{"q":"What does Kareem do when the teacher asks his name?","o":["He says nothing","He answers in English","He asks a question"],"a":0,"acc":["he says nothing","nothing","مقالش حاجة"],"s":2}],[{"q":"Who stops Kareem at the door after class?","o":["A young woman called Rana","The teacher","A tourist"],"a":0,"acc":["a young woman","rana","بنت صغيرة اسمها رنا"],"s":0},{"q":"What is Rana's job?","o":["She is a nurse","She is a teacher","She works in a shop"],"a":0,"acc":["nurse","she is a nurse","ممرضة"],"s":1},{"q":"What do they do every day after that?","o":["They practise three sentences","They read a book","They write a letter"],"a":0,"acc":["they practise three sentences","practise three sentences","يتمرنوا على تلات جمل"],"s":3}],[{"q":"What does a tourist ask Kareem for?","o":["Water","Bread","The way to the market"],"a":0,"acc":["water","ماية"],"s":0},{"q":"How does Kareem answer?","o":["In English","In Arabic","He calls Rana"],"a":0,"acc":["in english","بالانجليزي"],"s":1},{"q":"Why does Kareem call Rana?","o":["To tell her the news, laughing","To ask her for a lesson","To say he is late"],"a":0,"acc":["to tell her the news","he says a long sentence laughing","عشان يقولها الخبر"],"s":2}]],"cold":[[{"q":"What is missing in the flat?","o":["A heater","A window","A bed"],"a":0,"acc":["a heater","heater","دفاية"],"s":0},{"q":"What does Dina put on?","o":["Two jackets","A warm coat","Her son's jacket"],"a":0,"acc":["two jackets","جاكتين"],"s":1},{"q":"Why does Dina give her son her blanket?","o":["He cannot sleep because of the cold","He is ill","His blanket is wet"],"a":0,"acc":["he cannot sleep","because he is cold","مش قادر ينام"],"s":2}],[{"q":"What does Dina do with her money in the morning?","o":["She counts it on the table","She puts it in the bank","She gives it to her neighbour"],"a":0,"acc":["she counts it","counting her money","عدت فلوسها"],"s":0},{"q":"Is there enough money for a heater?","o":["No, only for food","Yes, for food and a heater","No, not even for food"],"a":0,"acc":["no only for food","not for a heater","مش لدفاية"],"s":1},{"q":"What does Dina ask her neighbour?","o":["Can I clean your house this week?","Can I borrow a heater?","Can you take my son?"],"a":0,"acc":["can i clean your house","to clean her house","اقدر انضف بيتك"],"s":3}],[{"q":"How many days does Dina work?","o":["Three days","Two days","A week"],"a":0,"acc":["three days","تلات ايام"],"s":0},{"q":"What does she buy with the money?","o":["A small heater","A new blanket","Food for the week"],"a":0,"acc":["a small heater","heater","دفاية صغيرة"],"s":1},{"q":"How does the story end?","o":["Her son sleeps and she smiles beside him","They move to a warmer flat","The neighbour gives them a heater"],"a":0,"acc":["her son sleeps and she smiles","he sleeps","نام وقعدت جنبه"],"s":2}]]};
