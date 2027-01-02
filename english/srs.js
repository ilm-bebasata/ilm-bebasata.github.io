/* ============================================================
   حكايات — srs.js
   مراجعة متباعدة (SM-2) + عدّاد «كلمات عرفتها» + ملخص أسبوعي
   ملف واحد · ES5 · من غير مكتبات ولا ملفات خارجية
   التخزين: hk_srs_v1  (وقراءة بس من ilm_hakayat_v1)
   ============================================================ */
(function () {
  "use strict";

  var KEY = "hk_srs_v1";          /* حالة المراجعة بتاعتنا */
  var LEGACY = "ilm_hakayat_v1";  /* مكتبة الكلمات الموجودة — قراءة بس */
  var LANGKEY = "hk_lang_v1";     /* مفتاح اللغة الموجود في التطبيق */
  var LADDER = [1, 3, 7, 16, 35, 75, 160, 340];
  var KNOWN_MIN = 16;
  var SESSION = 10;
  var DAY = 86400000;
  var VERSION = 1;

  /* ---------------- نصوص ---------------- */
  var TXT = {
    ar: {
      known: "كلمات عرفتها",
      knownSub: "الكلمات اللي عدّت 16 يوم في المراجعة",
      dueOne: "كلمة مستحقة النهاردة",
      dueMany: "كلمة مستحقة النهاردة",
      dueNone: "مفيش كلمات مستحقة النهاردة",
      start: "ابدأ المراجعة",
      reviewN: "راجع {n} كلمة",
      week: "الأسبوع ده",
      wLearn: "كلمة اتعلمتها",
      wRev: "مراجعة",
      days: "يوم",
      noWords: "لسه مفيش كلمات في مكتبتك — اقرأ قصة واضغط أي كلمة تضيفها",
      noWordsTitle: "مكتبتك فاضية",
      title: "مراجعة",
      card: "كلمة {i} من {n}",
      reveal: "شوف المعنى",
      hide: "اخفي المعنى",
      yes: "أعرفها",
      no: "بتراجعها",
      done: "خلصت مراجعة النهاردة",
      doneSub: "عرفتها {y} · بتراجعها {n}",
      nextDue: "أقرب مراجعة جاية: {d} · {n} كلمة",
      nextDueNone: "مفيش مراجعة جاية",
      close: "رجوع",
      empty: "مفيش كلمات مستحقة دلوقتي",
      emptySub: "كل كلماتك مراجعة لحد {d}. ارجع بكرة.",
      emptyNone: "أضف كلمات من القصص وهتلاقيها هنا.",
      newWord: "جديدة",
      learned: "اتعلمتها",
      learning: "بتتعلم",
      back: "‹ رجوع",
      lang: "EN",
      sound: "اسمع الكلمة",
      doneMark: "✓",
      left: "{n} مستحقة",
      prog: "تم {n} من {t}"
    },
    en: {
      known: "Words you know",
      knownSub: "Words that reached 16 days in review",
      dueOne: "word due today",
      dueMany: "words due today",
      dueNone: "No words due today",
      start: "Start review",
      reviewN: "Review {n} words",
      week: "This week",
      wLearn: "words learned",
      wRev: "reviews",
      days: "days",
      noWords: "Your word library is empty — open a story and add a word",
      noWordsTitle: "Your library is empty",
      title: "Review",
      card: "Word {i} of {n}",
      reveal: "Show meaning",
      hide: "Hide meaning",
      yes: "I know it",
      no: "I'm learning",
      done: "Review done for today",
      doneSub: "Known {y} · learning {n}",
      nextDue: "Next review: {d} · {n} words",
      nextDueNone: "Nothing scheduled",
      close: "Back",
      empty: "Nothing due right now",
      emptySub: "Everything is scheduled up to {d}. Come back tomorrow.",
      emptyNone: "Add words from stories and they will show up here.",
      newWord: "new",
      learned: "known",
      learning: "learning",
      back: "‹ Back",
      lang: "ع",
      sound: "Hear the word",
      doneMark: "✓",
      left: "{n} due",
      prog: "{n} of {t}"
    }
  };

  var lang = "ar";
  function t(k, vars) {
    var s = (TXT[lang] && TXT[lang][k]) || (TXT.ar[k] || k);
    if (vars) {
      for (var p in vars) {
        if (vars.hasOwnProperty(p)) s = s.replace("{" + p + "}", vars[p]);
      }
    }
    return s;
  }

  /* ---------------- تواريخ (كلها محلية، يوم = YYYY-MM-DD) ---------------- */
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function dstr(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function today() { return dstr(new Date()); }
  function parseDay(s) {
    var p = String(s || "").split("-");
    if (p.length !== 3) return null;
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    return isNaN(d.getTime()) ? null : d;
  }
  function addDays(s, n) {
    var d = parseDay(s);
    if (!d) d = new Date();
    d.setDate(d.getDate() + n);
    return dstr(d);
  }
  function diffDays(a, b) {
    var da = parseDay(a), db = parseDay(b);
    if (!da || !db) return 0;
    return Math.round((db.getTime() - da.getTime()) / DAY);
  }
  var MON_AR = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  var MON_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDay(s) {
    var d = parseDay(s);
    if (!d) return "—";
    if (lang === "en") return MON_EN[d.getMonth()] + " " + d.getDate();
    return d.getDate() + " " + MON_AR[d.getMonth()];
  }

  /* ---------------- التخزين ---------------- */
  var C = null;   /* {v, cards:{key:{...}}, days:{}, migrated:true} */

  function readLS(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function writeLS(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* مكتبة الكلمات الموجودة — بنقراها بأي شكل قديم كانت متخزنة بيه */
  function legacyWords() {
    var out = {}, raw, w, i, k, v;
    try { raw = JSON.parse(readLS(LEGACY) || "{}"); } catch (e) { return out; }
    if (!raw || typeof raw !== "object") return out;
    w = raw.words;
    if (!w) return out;
    if (Object.prototype.toString.call(w) === "[object Array]") {
      for (i = 0; i < w.length; i++) {
        v = w[i];
        if (typeof v === "string") out[norm(v)] = { en: v, ar: "", ctx: "", story: "" };
        else if (v && typeof v === "object") {
          k = norm(v.en || v.w || v.word || "");
          if (k) out[k] = { en: v.en || v.w || v.word, ar: v.ar || v.mean || "", ctx: v.ctx || "", story: v.story || "" };
        }
      }
    } else if (typeof w === "object") {
      for (k in w) {
        if (!w.hasOwnProperty(k)) continue;
        v = w[k];
        if (typeof v === "string") out[k] = { en: k, ar: v, ctx: "", story: "" };
        else if (v && typeof v === "object") out[k] = { en: v.en || k, ar: v.ar || "", ctx: v.ctx || "", story: v.story || "" };
        else out[k] = { en: k, ar: "", ctx: "", story: "" };
      }
    }
    return out;
  }
  function norm(s) { return String(s || "").replace(/[\u2019]/g, "'").toLowerCase().replace(/^\s+|\s+$/g, ""); }

  function load() {
    var o = null, ok = false;
    try { o = JSON.parse(readLS(KEY) || "null"); } catch (e) { o = null; }
    if (o && typeof o === "object" && o.cards) ok = true;
    if (!ok) { o = { v: VERSION, cards: {}, days: {}, migrated: false, created: today() }; }
    if (!o.days || typeof o.days !== "object") o.days = {};
    if (!o.cards || typeof o.cards !== "object") o.cards = {};
    o.v = VERSION;
    C = o;
    return C;
  }
  function persist() { writeLS(KEY, JSON.stringify(C)); }

  function newCard(word) {
    return {
      en: word.en || "", ar: word.ar || "", ctx: word.ctx || "",
      interval: 0, ease: 2.5, reps: 0, lapses: 0,
      due: today(), last: "", added: today()
    };
  }

  /* أول تشغيل: نعمل كارت لكل كلمة موجودة، من غير ما نلمس مكتبة الكلمات نفسها */
  function migrate() {
    if (!C) load();
    var words = legacyWords(), changed = false, k, card;
    for (k in words) {
      if (!words.hasOwnProperty(k)) continue;
      card = C.cards[k];
      if (!card) {
        C.cards[k] = newCard(words[k]);
        changed = true;
      } else {
        /* نحدّث النص بس، من غير ما نلمس الجدولة */
        if (words[k].en && card.en !== words[k].en) { card.en = words[k].en; changed = true; }
        if (words[k].ar && card.ar !== words[k].ar) { card.ar = words[k].ar; changed = true; }
        if (words[k].ctx && card.ctx !== words[k].ctx) { card.ctx = words[k].ctx; changed = true; }
      }
    }
    /* الكلمة اللي اتشالت من المكتبة بيخرج كرتها من المراجعة */
    for (k in C.cards) {
      if (!C.cards.hasOwnProperty(k)) continue;
      if (!words[k]) { delete C.cards[k]; changed = true; }
    }
    if (!C.migrated) { C.migrated = true; changed = true; }
    if (changed) persist();
    return C;
  }

  /* ---------------- الجدولة (SM-2) ---------------- */
  /* أعرفها: 1 → 3 → 7 → 16 → 35 → 75 يوم (السلم)، ومضروب في معامل السهولة (بس السلم هو السقف).
     بتراجعها: الجدول يرجع لأول درجة، معامل السهولة ينقص 0.2 (أقل حاجة 1.3). */
  function schedule(card, known, day) {
    var d = day || today();
    if (!card) return card;
    if (typeof card.ease !== "number" || !card.ease) card.ease = 2.5;
    if (typeof card.reps !== "number") card.reps = 0;
    if (known) {
      var step = card.reps < 0 ? 0 : card.reps;
      var base = LADDER[step < LADDER.length ? step : LADDER.length - 1];
      var iv = Math.round(base * (card.ease / 2.5));
      if (iv < 1) iv = 1;
      card.reps = step + 1;
      card.interval = iv;
      card.ease = Math.min(2.5, Math.round((card.ease + 0.05) * 100) / 100);
    } else {
      card.lapses = (card.lapses || 0) + 1;
      card.reps = 0;
      card.interval = 1;
      card.ease = Math.max(1.3, Math.round((card.ease - 0.2) * 100) / 100);
    }
    card.last = d;
    card.due = addDays(d, card.interval);
    return card;
  }

  function isKnown(card) { return !!card && card.interval >= KNOWN_MIN; }
  function knownCount() {
    var n = 0, k;
    for (k in C.cards) if (C.cards.hasOwnProperty(k) && isKnown(C.cards[k])) n++;
    return n;
  }
  function dueCards() {
    var d = today(), list = [], k, card;
    for (k in C.cards) {
      if (!C.cards.hasOwnProperty(k)) continue;
      card = C.cards[k];
      if (!card.due || card.due <= d) list.push(k);
    }
    list.sort(function (a, b) {
      var ca = C.cards[a], cb = C.cards[b];
      if (ca.due !== cb.due) return ca.due < cb.due ? -1 : 1;
      if (isKnown(ca) !== isKnown(cb)) return isKnown(ca) ? -1 : 1;
      if ((ca.reps || 0) !== (cb.reps || 0)) return (ca.reps || 0) - (cb.reps || 0);
      return a < b ? -1 : (a > b ? 1 : 0);
    });
    return list;
  }
  function nextDueInfo() {
    var d = today(), best = "", n = 0, k;
    for (k in C.cards) {
      if (!C.cards.hasOwnProperty(k)) continue;
      var due = C.cards[k].due;
      if (!due || due <= d) continue;
      if (!best || due < best) { best = due; n = 1; }
      else if (due === best) n++;
    }
    return { day: best, n: n };
  }
  function totalCards() { var n = 0, k; for (k in C.cards) if (C.cards.hasOwnProperty(k)) n++; return n; }

  /* ---------------- إحصائيات اليوم والأسبوع ---------------- */
  function bump(known, wasKnown) {
    var d = today(), row = C.days[d];
    if (!row) { row = C.days[d] = { r: 0, l: 0 }; }
    row.r = (row.r || 0) + 1;
    if (known && !wasKnown) row.l = (row.l || 0) + 1;
    /* نمسح الأيام القديمة عشان التخزين يفضل صغير */
    var keys = [], k;
    for (k in C.days) if (C.days.hasOwnProperty(k)) keys.push(k);
    if (keys.length > 420) {
      keys.sort();
      for (var i = 0; i < keys.length - 400; i++) delete C.days[keys[i]];
    }
  }
  function weekStats() {
    var out = { learned: 0, reviews: 0 }, k, i, d;
    for (i = 0; i < 7; i++) {
      d = addDays(today(), -i);
      if (C.days[d]) {
        out.learned += C.days[d].l || 0;
        out.reviews += C.days[d].r || 0;
      }
    }
    return out;
  }

  /* ---------------- الشكل (CSS) ---------------- */
  var CSS = [
    /* البطاقة في الشاشة الرئيسية */
    ".hks-card{margin:12px 0 4px;background:var(--surface-2);border:1px solid var(--line);border-radius:20px;padding:14px 14px 12px;font-family:inherit;direction:inherit;text-align:start;color:var(--ink)}",
    ".hks-top{display:flex;align-items:center;gap:10px}",
    ".hks-badge{flex:0 0 auto;min-width:52px;height:52px;border-radius:16px;background:var(--surface-2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;color:var(--ok-l);font-weight:900;font-size:20px;padding:0 8px}",
    ".hks-txt{flex:1;min-width:0}",
    ".hks-title{font-size:14.5px;font-weight:900;color:var(--ink);line-height:1.3}",
    ".hks-sub{font-size:11.5px;font-weight:700;color:var(--ink-2);margin-top:2px;line-height:1.4}",
    ".hks-due{font-size:12.5px;font-weight:800;color:var(--ok-l);margin-top:10px}",
    ".hks-due.off{color:var(--ink-2)}",
    ".hks-go{display:block;width:100%;margin-top:10px;background:var(--ok);color:var(--on-brand);border-radius:14px;padding:12px;font:900 14px/1.2 inherit;font-family:inherit;box-shadow:0 3px 0 var(--line)}",
    ".hks-go:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}",
    ".hks-go[disabled]{background:var(--surface-2);color:var(--ink-2);box-shadow:none;opacity:1}",
    ".hks-div{height:1px;background:var(--surface-3);margin:12px 0 10px}",
    ".hks-wk{display:flex;align-items:stretch;gap:6px}",
    ".hks-wk>div{flex:1;min-width:0;text-align:center}",
    ".hks-wk b{display:block;font-size:17px;font-weight:900;color:var(--ink);line-height:1.2}",
    ".hks-wk span{display:block;font-size:10.5px;font-weight:700;color:var(--ink-2);line-height:1.35;margin-top:2px}",
    ".hks-wklab{font-size:11px;font-weight:900;color:var(--ink-2);margin-bottom:8px;letter-spacing:0}",
    /* الشريط في شاشة المسار */
    ".hks-chip{display:flex;align-items:center;gap:9px;width:100%;margin:0 0 10px;padding:11px 13px;border-radius:16px;background:var(--surface-2);border:1px solid var(--line);color:var(--ink);font-family:inherit;text-align:start}",
    ".hks-chip:active{transform:scale(.99)}",
    ".hks-chip .hks-ic{flex:0 0 auto;width:32px;height:32px;border-radius:11px;background:var(--surface-2);color:var(--ok-l);display:flex;align-items:center;justify-content:center}",
    ".hks-chip .hks-ic svg{width:17px;height:17px;display:block;stroke:var(--ok-l);fill:none;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}",
    ".hks-chip .hks-tx{flex:1;min-width:0;font-size:13px;font-weight:800;color:var(--ink);line-height:1.35}",
    ".hks-chip .hks-tx b{color:var(--ok-l)}",
    ".hks-chip .hks-n{flex:0 0 auto;font-size:11.5px;font-weight:900;color:var(--on-brand);background:var(--ok);border-radius:999px;padding:6px 10px;white-space:nowrap}",
    ".hks-chip .hks-n.zero{background:var(--surface-2);color:var(--ink-2)}",
    /* شاشة المراجعة */
    ".hks-ov{position:fixed;inset:0;z-index:200;background:var(--surface);display:none;flex-direction:column;font-family:inherit;color:var(--ink);overflow-y:auto;-webkit-overflow-scrolling:touch}",
    ".hks-ov.on{display:flex}",
    ".hks-hd{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;border-bottom:1px solid var(--line)}",
    ".hks-hdttl{flex:1;min-width:0;font-size:15px;font-weight:900;color:var(--ink)}",
    ".hks-x,.hks-lang{flex:0 0 auto;background:var(--surface-2);border:1px solid var(--line);color:var(--ink);border-radius:12px;font-family:inherit;font-weight:900}",
    ".hks-x{width:36px;height:36px;font-size:15px}",
    ".hks-lang{padding:8px 11px;font-size:12.5px}",
    ".hks-bd{flex:1;display:flex;flex-direction:column;justify-content:center;padding:14px 14px calc(20px + env(safe-area-inset-bottom));max-width:540px;width:100%;margin:0 auto}",
    ".hks-prog{display:flex;align-items:center;gap:10px;margin-bottom:12px}",
    ".hks-prog span{font-size:11.5px;font-weight:800;color:var(--ink-2);white-space:nowrap}",
    ".hks-bar{flex:1;height:8px;background:var(--surface-2);border-radius:99px;overflow:hidden}",
    ".hks-bar i{display:block;height:100%;width:0;background:var(--ok);border-radius:99px;transition:width .25s ease}",
    ".hks-cardw{background:var(--surface-2);border:1px solid var(--line);border-radius:22px;padding:22px 16px 18px;text-align:center;min-height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}",
    ".hks-word{font-family:Lora,Georgia,serif;font-size:clamp(19px,7.6vw,30px);font-weight:800;color:var(--ink);direction:ltr;line-height:1.25;overflow-wrap:break-word;word-break:normal;max-width:100%}",
    ".hks-tag{font-size:11px;font-weight:900;color:var(--ink-2);background:var(--surface-2);border-radius:999px;padding:4px 10px}",
    ".hks-reveal{background:none;border:1px dashed var(--line);border-radius:12px;color:var(--ink-2);font:800 12.5px/1.2 inherit;font-family:inherit;padding:9px 14px}",
    ".hks-mean{font-size:19px;font-weight:900;color:var(--ok-l);line-height:1.5}",
    ".hks-ctx{font-size:12.5px;font-weight:700;color:var(--ink-2);direction:ltr;line-height:1.6;max-width:100%;word-break:break-word}",
    ".hks-acts{display:flex;gap:8px;margin-top:12px}",
    ".hks-acts button{flex:1;padding:15px 10px;border-radius:16px;font:900 14.5px/1.2 inherit;font-family:inherit}",
    ".hks-no{background:var(--surface-2);border:2px solid var(--line);color:var(--ink)}",
    ".hks-yes{background:var(--ok);color:var(--on-brand);border:2px solid var(--line);box-shadow:0 3px 0 var(--line)}",
    ".hks-yes:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}",
    ".hks-no:active{transform:translateY(2px)}",
    ".hks-foot{margin-top:12px;text-align:center}",
    ".hks-snd{display:inline-flex;align-items:center;gap:7px;background:var(--surface-2);border:1px solid var(--line);color:var(--ink);border-radius:12px;padding:9px 14px;font:800 12.5px/1.2 inherit;font-family:inherit}",
    ".hks-snd svg{width:16px;height:16px;display:block;stroke:var(--line);fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}",
    ".hks-done{text-align:center;padding:18px 6px 6px}",
    ".hks-emo{width:74px;height:74px;border-radius:50%;background:var(--surface-2);border:2px solid var(--line);color:var(--ok-l);display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;margin:0 auto}",
    ".hks-dttl{font-size:19px;font-weight:900;color:var(--ink);margin-top:10px}",
    ".hks-dsub{font-size:13px;font-weight:800;color:var(--ok-l);margin-top:8px}",
    ".hks-dnext{font-size:12px;font-weight:700;color:var(--ink-2);margin-top:10px;line-height:1.6}",
    ".hks-note{font-size:12px;font-weight:700;color:var(--ink-2);margin-top:12px;line-height:1.7}",
    ".hks-ov .hks-go{margin-top:18px}",
    "body.hks-lock{overflow:hidden}"
  ].join("\n");

  function injectCSS() {
    if (document.getElementById("hks-css")) return;
    var s = document.createElement("style");
    s.id = "hks-css";
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------------- عناصر الواجهة ---------------- */
  var SVG_LOOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.6-5.7L20 8"/><path d="M20 4v4h-4"/><path d="M20 12a8 8 0 0 1-13.6 5.7L4 16"/><path d="M4 20v-4h4"/></svg>';
  var SVG_SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h3l5 4V5L7 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7"/></svg>';

  function el(tag, cls, html) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  }
  function txt(node, s) { if (node) node.textContent = s; }

  /* بطاقة الرئيسية (شاشة المستويات/الداشبورد) */
  function buildHomeCard() {
    if (document.getElementById("hksCard")) return;
    var wrap = document.querySelector("#s-levels .wrap");
    if (!wrap) return;
    var card = el("div", "hks-card");
    card.id = "hksCard";
    card.setAttribute("dir", "rtl");
    card.innerHTML =
      '<div class="hks-top">' +
        '<div class="hks-badge" id="hksKnown">0</div>' +
        '<div class="hks-txt">' +
          '<div class="hks-title" id="hksTitle"></div>' +
          '<div class="hks-sub" id="hksSub"></div>' +
        '</div>' +
      '</div>' +
      '<div class="hks-due" id="hksDue"></div>' +
      '<button class="hks-go" id="hksGo" type="button"></button>' +
      '<div class="hks-div"></div>' +
      '<div class="hks-wklab" id="hksWkLab"></div>' +
      '<div class="hks-wk">' +
        '<div><b id="hksWLearn">0</b><span id="hksWLearnL"></span></div>' +
        '<div><b id="hksWRev">0</b><span id="hksWRevL"></span></div>' +
      '</div>';
    var stats = wrap.querySelector(".stats");
    if (stats && stats.nextSibling) wrap.insertBefore(card, stats.nextSibling);
    else if (stats) wrap.appendChild(card);
    else wrap.insertBefore(card, wrap.firstChild);
    card.querySelector("#hksGo").onclick = openReview;
  }

  /* شريط في شاشة المسار (الرئيسية الافتراضية) */
  function buildPathChip() {
    if (document.getElementById("hksChip")) return;
    var wrap = document.querySelector("#s-path .pathwrap");
    if (!wrap) return;
    var b = el("button", "hks-chip");
    b.id = "hksChip";
    b.type = "button";
    b.setAttribute("dir", "rtl");
    b.innerHTML = '<span class="hks-ic">' + SVG_LOOP + '</span><span class="hks-tx" id="hksChipTx"></span><span class="hks-n" id="hksChipN">0</span>';
    var banner = wrap.querySelector(".unitbanner");
    if (banner) wrap.insertBefore(b, banner); else wrap.insertBefore(b, wrap.firstChild);
    b.onclick = openReview;
  }

  function buildOverlay() {
    if (document.getElementById("hksOv")) return;
    var ov = el("div", "hks-ov");
    ov.id = "hksOv";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.innerHTML =
      '<div class="hks-hd">' +
        '<button class="hks-x" id="hksClose" type="button">✕</button>' +
        '<div class="hks-hdttl" id="hksHdTtl"></div>' +
        '<button class="hks-lang" id="hksLang" type="button"></button>' +
      '</div>' +
      '<div class="hks-bd" id="hksBd"></div>';
    document.body.appendChild(ov);
    ov.querySelector("#hksClose").onclick = closeReview;
    ov.querySelector("#hksLang").onclick = function () {
      var next = lang === "ar" ? "en" : "ar";
      writeLS(LANGKEY, next);
      setLang(next);
      refresh();
      if (S.on) render();
    };
  }

  /* ---------------- التحديث ---------------- */
  function refresh() {
    if (!C) load();
    migrate();
    buildHomeCard();
    buildPathChip();

    var n = totalCards(), known = knownCount(), due = dueCards().length;
    var dueTxt = due ? (due + " " + (due === 1 ? t("dueOne") : t("dueMany"))) : t("dueNone");

    /* البطاقة */
    var knownEl = document.getElementById("hksKnown");
    if (knownEl) {
      txt(knownEl, known);
      txt(document.getElementById("hksTitle"), t("known"));
      txt(document.getElementById("hksSub"), n ? t("knownSub") : t("noWords"));
      var d = document.getElementById("hksDue");
      /* n===0: #hksSub شايل رسالة «مكتبتك فاضية» — نسيب #hksDue فاضية بدل ما نكررها */
      if (d) { d.className = "hks-due" + (due ? "" : " off"); txt(d, n ? dueTxt : ""); }
      var go = document.getElementById("hksGo");
      if (go) {
        go.disabled = !n;
        txt(go, n ? (due ? t("reviewN", { n: Math.min(due, SESSION) }) : t("start")) : t("start"));
      }
      var wk = weekStats();
      txt(document.getElementById("hksWkLab"), t("week"));
      txt(document.getElementById("hksWLearn"), wk.learned);
      txt(document.getElementById("hksWLearnL"), t("wLearn"));
      txt(document.getElementById("hksWRev"), wk.reviews);
      txt(document.getElementById("hksWRevL"), t("wRev"));
    }

    /* شريط المسار */
    var chip = document.getElementById("hksChip");
    if (chip) {
      chip.style.display = n ? "flex" : "none";
      txt(document.getElementById("hksChipTx"), t("known") + ": " + known);
      var cn = document.getElementById("hksChipN");
      if (cn) {
        cn.className = "hks-n" + (due ? "" : " zero");
        txt(cn, due ? t("left", { n: due }) : t("dueNone"));
      }
    }
    txt(document.getElementById("hksLang"), t("lang"));
    txt(document.getElementById("hksHdTtl"), t("title"));
    setLang(lang);
  }

  /* ---------------- شاشة المراجعة ---------------- */
  var S = { on: false, deck: [], i: 0, yes: 0, no: 0, revealed: false };

  function openReview() {
    if (!C) load();
    migrate();
    var due = dueCards();
    S.deck = due.slice(0, SESSION);
    S.i = 0; S.yes = 0; S.no = 0; S.revealed = false; S.on = true;
    refresh();
    buildOverlay();
    var ov = document.getElementById("hksOv");
    ov.setAttribute("dir", lang === "en" ? "ltr" : "rtl");
    ov.classList.add("on");
    document.body.classList.add("hks-lock");
    render();
    var bd = document.getElementById("hksBd");
    if (bd) bd.scrollTop = 0;
  }
  function closeReview() {
    S.on = false;
    var ov = document.getElementById("hksOv");
    if (ov) ov.classList.remove("on");
    document.body.classList.remove("hks-lock");
    refresh();
  }

  function render() {
    var bd = document.getElementById("hksBd");
    if (!bd) return;
    txt(document.getElementById("hksHdTtl"), t("title"));
    txt(document.getElementById("hksLang"), t("lang"));
    var xb = document.getElementById("hksClose");
    if (xb) xb.setAttribute("aria-label", t("close"));
    var lb = document.getElementById("hksLang");
    if (lb) lb.setAttribute("aria-label", lang === "ar" ? "English" : "العربية");
    var n = S.deck.length;

    if (!n) {
      var info = nextDueInfo(), have = totalCards();
      var sub = !have ? t("noWords") : (info.day ? t("emptySub", { d: fmtDay(info.day) }) : t("emptyNone"));
      bd.innerHTML =
        '<div class="hks-done">' +
          '<div class="hks-emo">' + esc(t("doneMark")) + '</div>' +
          '<div class="hks-dttl">' + esc(have ? t("empty") : t("noWordsTitle")) + '</div>' +
          '<div class="hks-dnext">' + esc(sub) + '</div>' +
          '<button class="hks-go" id="hksBack" type="button">' + esc(t("close")) + '</button>' +
        '</div>';
      bindBack(bd);
      return;
    }
    if (S.i >= n) {
      var nx = nextDueInfo();
      bd.innerHTML =
        '<div class="hks-done">' +
          '<div class="hks-emo">' + esc(t("doneMark")) + '</div>' +
          '<div class="hks-dttl">' + esc(t("done")) + '</div>' +
          '<div class="hks-dsub">' + esc(t("doneSub", { y: S.yes, n: S.no })) + '</div>' +
          '<div class="hks-dnext">' + esc(nx.day ? t("nextDue", { d: fmtDay(nx.day), n: nx.n }) : t("nextDueNone")) + '</div>' +
          '<button class="hks-go" id="hksBack" type="button">' + esc(t("close")) + '</button>' +
        '</div>';
      bindBack(bd);
      return;
    }

    var key = S.deck[S.i], card = C.cards[key] || { en: key, ar: "", ctx: "" };
    var pct = Math.round(S.i / n * 100);
    bd.innerHTML =
      '<div class="hks-prog"><span>' + esc(t("card", { i: S.i + 1, n: n })) + '</span>' +
        '<div class="hks-bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="hks-cardw">' +
        (card.interval >= KNOWN_MIN ? '<span class="hks-tag">' + esc(t("learned")) + '</span>' : '') +
        '<div class="hks-word" dir="ltr">' + esc(card.en || key) + '</div>' +
        (S.revealed
          ? '<div class="hks-mean">' + esc(card.ar || "—") + '</div>' +
            (card.ctx ? '<div class="hks-ctx">' + esc(card.ctx) + '</div>' : '')
          : '<button class="hks-reveal" id="hksReveal" type="button">' + esc(t("reveal")) + '</button>') +
      '</div>' +
      '<div class="hks-acts">' +
        '<button class="hks-no" id="hksNo" type="button">' + esc(t("no")) + '</button>' +
        '<button class="hks-yes" id="hksYes" type="button">' + esc(t("yes")) + ' ✓</button>' +
      '</div>' +
      '<div class="hks-foot"><button class="hks-snd" id="hksSnd" type="button">' + SVG_SPK + esc(t("sound")) + '</button></div>';

    var rev = document.getElementById("hksReveal");
    if (rev) rev.onclick = function () { S.revealed = true; render(); };
    document.getElementById("hksNo").onclick = function () { answer(false); };
    document.getElementById("hksYes").onclick = function () { answer(true); };
    var snd = document.getElementById("hksSnd");
    if (snd) snd.onclick = function () {
      try { if (typeof window.speak === "function") window.speak(card.en || key, "en-US", 0.85); } catch (e) {}
    };
  }
  function bindBack(bd) {
    var b = bd.querySelector("#hksBack");
    if (b) b.onclick = closeReview;
  }
  function answer(known) {
    var key = S.deck[S.i];
    var card = C.cards[key];
    if (card) {
      var wasKnown = isKnown(card);
      schedule(card, known);
      bump(known, wasKnown);
      persist();
      if (known) S.yes++; else S.no++;
    }
    S.i++;
    S.revealed = false;
    render();
    refresh();
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------------- اللغة ---------------- */
  function readLang() {
    var v = readLS(LANGKEY);
    if (!v) return "ar";
    v = String(v).replace(/^"|"$/g, "");
    if (v.indexOf("{") === 0) {
      try { var o = JSON.parse(v); return (o && (o.lang === "en" || o.lang === "EN")) ? "en" : "ar"; } catch (e) { return "ar"; }
    }
    return (v === "en" || v === "EN" || v === "en-US") ? "en" : "ar";
  }
  function setLang(v) {
    lang = (v === "en") ? "en" : "ar";
    var dir = lang === "en" ? "ltr" : "rtl";
    var ids = ["hksCard", "hksChip", "hksOv"];
    for (var i = 0; i < ids.length; i++) {
      var n = document.getElementById(ids[i]);
      if (n) n.setAttribute("dir", dir);
    }
  }

  /* ---------------- الربط مع التطبيق ---------------- */
  function hook() {
    if (typeof window.go === "function" && !window.go.__hks) {
      var _go = window.go;
      var g = function (id) { _go(id); try { refresh(); } catch (e) {} };
      g.__hks = 1;
      window.go = g;
    }
    if (typeof window.save === "function" && !window.save.__hks) {
      var _save = window.save;
      var s = function () { _save(); try { refresh(); } catch (e) {} };
      s.__hks = 1;
      window.save = s;
    }
    if (typeof window.renderHome === "function" && !window.renderHome.__hks) {
      var _rh = window.renderHome;
      var rh = function () { _rh(); try { refresh(); } catch (e) {} };
      rh.__hks = 1;
      window.renderHome = rh;
    }
  }

  function init() {
    injectCSS();
    load();
    setLang(readLang());
    hook();
    refresh();
    /* اللغة ممكن تتغير من تاب تاني */
    try {
      window.addEventListener("storage", function (e) {
        if (e && e.key === LANGKEY) { setLang(readLang()); refresh(); if (S.on) render(); }
        if (e && e.key === LEGACY) { refresh(); }
      });
    } catch (e) {}
    /* Esc يقفل المراجعة */
    document.addEventListener("keydown", function (e) {
      if (S.on && (e.key === "Escape" || e.keyCode === 27)) closeReview();
    });
    /* لو التطبيق رندر حاجات بعدينا */
    setTimeout(function () { try { refresh(); } catch (e) {} }, 600);
    setTimeout(function () { try { refresh(); } catch (e) {} }, 1800);
  }

  /* ---------------- الواجهة البرمجية ---------------- */
  /* تسجيل مراجعة كارت من أي شاشة (فلاش كاردز «أعرفها / راجعها تاني»).
     قبل كده extra.js كان بيزوّد عدّاد على الشاشة بس، فالجدول ماكانش بيتغيّر خالص:
     interval/reps/last فاضيين وdue فاضل النهاردة للأبد. */
  function mark(key, known, day) {
    if (!C) load();
    var k = norm(key);
    if (!k) return null;
    if (!C.cards[k]) {
      var words = legacyWords();
      if (!words[k]) return null;
      C.cards[k] = newCard(words[k]);
    }
    schedule(C.cards[k], !!known, day);
    persist();
    return C.cards[k];
  }

  window.HK_SRS = {
    version: VERSION,
    refresh: function () { refresh(); return weekStats(); },
    open: openReview,
    close: closeReview,
    isOpen: function () { return S.on; },
    /* الدالة اللي بتحدد الجدول — مكشوفة عشان تتختبر لوحدها */
    schedule: function (card, known, day) { return schedule(card, known, day); },
    mark: mark,
    knownCount: knownCount,
    dueCount: function () { return dueCards().length; },
    dueKeys: dueCards,
    total: totalCards,
    week: weekStats,
    state: function () { return C; },
    words: legacyWords,
    today: today,
    setLang: function (v) { writeLS(LANGKEY, v === "en" ? "en" : "ar"); setLang(readLang()); refresh(); if (S.on) render(); },
    lang: function () { return lang; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
