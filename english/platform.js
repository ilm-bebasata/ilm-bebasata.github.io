/* ============================================================
   حكايات — platform.js  (v1 · ملف واحد)
   1) تحميل أوفلاين: زرار لكل قصة + زرار لكل مستوى، شارة "متخزن"
      وحجم تقديري — بيستخدم كاش الـ service worker الموجود.
   2) ليهـة تابلت/كمبيوتر: ميديا كويري بتوسّع القارئ وتعمل جريد
      للمكتبة، ومن غير أي لمس لليهـة الموبايل.
   3) مواضيع شات حرة: 20 موضوع، كل موضوع 3 أسئلة إنجليزي + تلميح
      عربي — بتشتغل مع الشات الموجود في التطبيق.
   4) كتابة يومية: برومبت واحد في اليوم + فحص شكلي محلي أمين.
   ES5 · بدون مكتبات · بدون نت · localStorage بمفاتيح hk_
   ============================================================ */
(function () {
  "use strict";

  var V = 1;
  var LS = "hk_platform_v1";
  var C = {
    bg: "var(--ink-3)", surface: "var(--ink-3)", field: "var(--ink-3)", line: "var(--ink-3)",
    ink: "var(--ink)", soft: "var(--ink)", mut: "var(--ink-2)",
    grn: "var(--ok)", grnD: "var(--ink-3)", grnInk: "var(--ink-3)", grnSoft: "var(--ok-l)",
    org: "var(--warm)", blue: "var(--brand)", bad: "var(--bad)", badBg: "var(--ink-3)",
    okBg: "var(--ink-3)"
  };

  /* ---------- أدوات ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) {
    var n = (r || document).querySelectorAll(s), a = [], i;
    for (i = 0; i < n.length; i++) a.push(n[i]);
    return a;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function say(msg) {
    try {
      if (typeof window.toast === "function") { window.toast(msg); return; }
    } catch (e) {}
    var t = document.getElementById("hkxToast");
    if (!t) { t = document.createElement("div"); t.id = "hkxToast"; document.body.appendChild(t); }
    t.textContent = msg; t.className = "on";
    clearTimeout(t._t); t._t = setTimeout(function () { t.className = ""; }, 2200);
  }
  /* ---------- لغة الواجهة (hk_lang_v1) ---------- */
  function en() {
    try { if (document.body && document.body.classList.contains("hk-en")) return true; } catch (e) {}
    try { return String(localStorage.getItem("hk_lang_v1") || "").toLowerCase() === "en"; } catch (e) {}
    return false;
  }
  function L(ar, e) { return en() ? e : ar; }

  function bytes(s) {
    var n = 0, i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charCodeAt(i);
      if (c < 0x80) n += 1;
      else if (c < 0x800) n += 2;
      else if (c >= 0xD800 && c <= 0xDBFF) { n += 4; i++; }
      else n += 3;
    }
    return n;
  }
  function kb(n) {
    if (n == null) return "—";
    if (n < 1024) return n + (en() ? " B" : " بايت");
    var k = n / 1024;
    return (k < 10 ? Math.round(k * 10) / 10 : Math.round(k)) + (en() ? " KB" : " ك.ب");
  }
  function pad2(n) { return n < 10 ? "0" + n : "" + n; }
  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function dayNo() {
    var n = new Date(), s = new Date(n.getFullYear(), 0, 0);
    return Math.floor((n - s) / 86400000);
  }

  /* ---------- الحالة ---------- */
  var DEF = { v: V, dl: {}, seen: {}, draft: "", byDay: {}, pendingQ: "" };
  var ST = load();
  function load() {
    var o = {}, k;
    try { o = JSON.parse(localStorage.getItem(LS) || "{}") || {}; } catch (e) { o = {}; }
    for (k in DEF) if (!(k in o)) o[k] = DEF[k];
    return o;
  }
  function save() { try { localStorage.setItem(LS, JSON.stringify(ST)); } catch (e) {} }

  /* ---------- بيانات: 20 موضوع شات حر ---------- */
  var CATS = ["يومي", "شغل", "سفر", "أكل", "رأي"];
  var TOPICS = [
    { cat: "يومي", ar: "روتين الصبح", en: "Morning routine", hint: "اتكلم عن أول ساعة في يومك.", q: [
      "What time do you usually wake up, and what is the first thing you do?",
      "Do you prefer a quiet morning or a busy one? Why?",
      "What is one small thing that makes your morning better?" ] },
    { cat: "يومي", ar: "المواصلات", en: "Getting around", hint: "المشوار اليومي للشغل أو الدراسة.", q: [
      "How do you usually get to work or school?",
      "What do you do on the way? Do you listen to something?",
      "If you could change one thing about your daily trip, what would it be?" ] },
    { cat: "يومي", ar: "آخر اليوم", en: "Evening wind-down", hint: "آخر ساعة قبل النوم.", q: [
      "What do you usually do in the last hour before you sleep?",
      "Do you check your phone before bed? How does that feel?",
      "What would a perfect quiet evening look like for you?" ] },
    { cat: "يومي", ar: "الويكند", en: "Your weekend", hint: "بتعمل إيه في الويكند؟", q: [
      "What did you do last weekend?",
      "Do you plan your weekend or decide on the day?",
      "What is one thing you always want to do but never find time for?" ] },
    { cat: "شغل", ar: "أول شغل", en: "Your first job", hint: "أول شغل اشتغلته واتعلمت منه إيه.", q: [
      "What was your first job, and what did you learn from it?",
      "What was the hardest part of starting to work?",
      "What advice would you give someone starting the same job today?" ] },
    { cat: "شغل", ar: "الاجتماعات", en: "Meetings", hint: "الاجتماعات في شغلك.", q: [
      "How many meetings do you have in a normal week?",
      "What makes a meeting useful or a waste of time for you?",
      "If you could change one rule in meetings, what would it be?" ] },
    { cat: "شغل", ar: "زميل صعب", en: "A difficult colleague", hint: "التعامل مع حد صعب في الشغل.", q: [
      "Have you ever worked with someone hard to deal with? What happened?",
      "How do you stay calm in that situation?",
      "Would you talk to them directly or to the manager? Why?" ] },
    { cat: "شغل", ar: "مقابلة شغل", en: "Job interview", hint: "تدريب على أسئلة الإنترفيو.", q: [
      "Tell me about yourself in three sentences.",
      "What is your biggest strength at work? Give one example.",
      "Where do you want to be in two years?" ] },
    { cat: "سفر", ar: "آخر رحلة", en: "Last trip", hint: "آخر مكان سافرت له.", q: [
      "Where did you go on your last trip?",
      "What surprised you most there?",
      "Would you go back? Why or why not?" ] },
    { cat: "سفر", ar: "شنطة السفر", en: "Packing", hint: "بتحضّر الشنطة إزاي؟", q: [
      "What are the five things you always pack?",
      "Do you pack early or the night before?",
      "What is something you always forget?" ] },
    { cat: "سفر", ar: "بلد نفسك تزورها", en: "A country you want to visit", hint: "بلد واحدة في دماغك.", q: [
      "Which country would you like to visit, and why?",
      "What would you eat first there?",
      "Would you travel alone or with someone?" ] },
    { cat: "سفر", ar: "مشكلة في السفر", en: "Travel problems", hint: "لما الخطة بتتغير فجأة.", q: [
      "Have you ever missed a flight or a train?",
      "What do you do when plans suddenly change?",
      "How do you keep calm in an airport?" ] },
    { cat: "أكل", ar: "أكل البيت", en: "Home cooking", hint: "أكلة بتعملها بإيدك.", q: [
      "What is the one dish you can cook well?",
      "Who taught you to cook it?",
      "What do you eat when you have no time to cook?" ] },
    { cat: "أكل", ar: "مطعم مفضل", en: "Favourite restaurant", hint: "مكان قريب بتحبه.", q: [
      "What is your favourite place to eat near your home?",
      "What do you always order there?",
      "What makes a restaurant good for you?" ] },
    { cat: "أكل", ar: "أكل غريب", en: "Trying new food", hint: "أغرب حاجة جربتها.", q: [
      "What is the strangest food you have tried?",
      "Are you brave about trying new food?",
      "What food from another country do you want to try?" ] },
    { cat: "أكل", ar: "قهوة ولا شاي", en: "Coffee or tea", hint: "مشروبك المفضل.", q: [
      "Coffee or tea: which one, and how do you drink it?",
      "How many cups a day is too many?",
      "What is your favourite drink when you are tired?" ] },
    { cat: "رأي", ar: "التليفون على السفرة", en: "Phones at the table", hint: "رأيك في الموبايل وقت الأكل.", q: [
      "Do you think phones should stay off the table at meals?",
      "What do you do if someone keeps checking their phone?",
      "Is it different with family and with friends?" ] },
    { cat: "رأي", ar: "الشغل من البيت", en: "Working from home", hint: "شغل البيت أحسن ولا المكتب؟", q: [
      "Is working from home better than the office? Why?",
      "What is hard about it for you?",
      "Would you take a job that is fully remote?" ] },
    { cat: "رأي", ar: "تعلّم اللغات", en: "Learning languages", hint: "إنت بتتعلم إنجليزي ليه؟", q: [
      "Why are you learning English?",
      "What is hardest for you: listening, speaking, reading or writing?",
      "What advice would you give a friend who is just starting?" ] },
    { cat: "رأي", ar: "وقت الفراغ", en: "Free time", hint: "بتعمل إيه في الساعة الفاضية؟", q: [
      "Do you think people have less free time than before?",
      "What do you do when you have a free hour?",
      "Is it better to rest or to do something useful in that hour?" ] }
  ];

  /* ---------- بيانات: برومبتات الكتابة ---------- */
  var PROMPTS = [
    { en: "Write about your morning in five sentences.", ar: "اكتب عن صباحك في خمس جمل." },
    { en: "Describe the room you are in right now.", ar: "اوصف الأوضة اللي إنت فيها دلوقتي." },
    { en: "Write about a person who helped you this year.", ar: "اكتب عن حد ساعدك السنة دي." },
    { en: "What did you do yesterday after work or school?", ar: "عملت إيه امبارح بعد الشغل أو الدراسة؟" },
    { en: "Describe your favourite meal and how it is made.", ar: "اوصف أكلة بتحبها وبتتعمل إزاي." },
    { en: "Write about a place in your city that you like.", ar: "اكتب عن مكان في مدينتك بتحبه." },
    { en: "What is one thing you want to learn this year, and why?", ar: "حاجة نفسك تتعلمها السنة دي وليه." },
    { en: "Describe a day when everything went wrong.", ar: "اوصف يوم كل حاجة فيه باظت." },
    { en: "Write a short message to a friend you have not seen for a long time.", ar: "اكتب رسالة قصيرة لصاحب مشفتهوش من فترة." },
    { en: "What do you usually do when you feel tired?", ar: "بتعمل إيه عادة لما تحس إنك تعبان؟" },
    { en: "Describe the weather today and how it changed your plans.", ar: "اوصف الجو النهاردة وغيّر خططك إزاي." },
    { en: "Write about a film or a series you finished recently.", ar: "اكتب عن فيلم أو مسلسل خلصته قريب." },
    { en: "What is your favourite way to travel, and why?", ar: "طريقة السفر المفضلة عندك وليه." },
    { en: "Describe your job or your study in three sentences.", ar: "اوصف شغلك أو دراستك في تلات جمل." },
    { en: "Write about a small habit you want to start.", ar: "عادة صغيرة نفسك تبدأها." },
    { en: "What would you do with one free day and no phone?", ar: "هتعمل إيه في يوم فاضي من غير موبايل؟" },
    { en: "Describe a shop or a market near your home.", ar: "اوصف دكان أو سوق قريب من بيتك." },
    { en: "Write about a time you were late.", ar: "اكتب عن مرة اتأخرت فيها." },
    { en: "What makes a good friend? Give one example.", ar: "إيه اللي بيعمل الصاحب الحقيقي؟ ادّي مثال." },
    { en: "Describe your perfect weekend.", ar: "اوصف الويكند المثالي عندك." },
    { en: "Write about something you bought and never used.", ar: "اكتب عن حاجة اشتريتها وعمرك ما استخدمتها." },
    { en: "What is the best advice you have received?", ar: "أحسن نصيحة وصلتلك." },
    { en: "Describe a sound you hear every day.", ar: "اوصف صوت بتسمعه كل يوم." },
    { en: "Write about a language mistake you made and what you learned.", ar: "غلطة في اللغة عملتها واتعلمت منها إيه." },
    { en: "What would you change about your street?", ar: "هتغيّر إيه في شارعك؟" },
    { en: "Describe how you make tea or coffee, step by step.", ar: "اوصف عمل الشاي أو القهوة خطوة خطوة." },
    { en: "Write about a person you admire and why.", ar: "اكتب عن حد بتعجب بيه وليه." },
    { en: "What do you do when you cannot sleep?", ar: "بتعمل إيه لما النوم يهرب منك؟" },
    { en: "Describe your favourite season in your city.", ar: "اوصف الفصل اللي بتحبه في مدينتك." },
    { en: "Write about a plan for next month.", ar: "اكتب عن خطة للشهر الجاي." },
    { en: "Describe the last thing that made you laugh.", ar: "آخر حاجة ضحكتك." },
    { en: "What is one thing you would tell your younger self?", ar: "حاجة واحدة تقولها لنفسك الصغيرة." }
  ];

  /* ---------- ستايل الموديول ---------- */
  var CSS = ""
    + "#hkxToast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:900;background:var(--surface-2);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px 16px;font:800 13px/1.4 'Cairo','Segoe UI',Tahoma,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s ease;max-width:86vw;text-align:center}"
    + "#hkxToast.on{opacity:1}"
    + ".hkx-card{background:var(--surface-2);border:1px solid var(--line);border-radius:16px;padding:12px 14px}"
    + ".hkx-act{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:var(--ok);color:var(--on-brand);border:1px solid var(--line);border-radius:12px;padding:9px 12px;min-height:40px;font:800 12.5px/1 'Cairo','Segoe UI',Tahoma,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}"
    + ".hkx-act:active{transform:scale(.98)}"
    + ".hkx-act.hkx-ghost{background:var(--surface-2);color:var(--ok-l);border-color:var(--line)}"
    + ".hkx-act.off{background:var(--surface-2);color:var(--ink-2);border-color:var(--line)}"
    + ".hkx-act[aria-busy='true']{opacity:.75}"
    + ".hkx-pill{display:inline-flex;align-items:center;gap:4px;font:800 11px/1 'Cairo','Segoe UI',Tahoma,sans-serif;border-radius:999px;padding:5px 9px;border:1px solid var(--line);background:var(--surface);color:var(--ink-2)}"
    + ".hkx-pill.hkx-ok{background:var(--surface-2);border-color:var(--line);color:var(--ok-l)}"
    + ".hkx-dl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;padding-top:10px;border-top:1px solid var(--line)}"
    + ".hkx-size{font:800 11.5px/1 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2)}"
    + ".hkx-dl .hkx-act{margin-inline-start:auto}"
    + ".hkx-bar{background:var(--surface-2);border:1px dashed var(--line);border-radius:16px;padding:12px 14px;margin-bottom:14px}"
    + ".hkx-bar h4{font:800 14px/1.35 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink)}"
    + ".hkx-bar p{font:700 11.5px/1.65 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2);margin-top:4px}"
    + ".hkx-bar .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px}"
    + ".hkx-chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 8px;margin:0 -2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}"
    + ".hkx-chips::-webkit-scrollbar{display:none}"
    + ".hkx-chip{flex:0 0 auto;background:var(--surface-2);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:8px 14px;min-height:40px;display:inline-flex;align-items:center;font:800 12.5px/1 'Cairo','Segoe UI',Tahoma,sans-serif;cursor:pointer}"
    + ".hkx-chip.on{background:var(--surface-2);border-color:var(--line);color:var(--ok-l)}"
    + ".hkx-topic{margin-bottom:12px}"
    + ".hkx-topic .hd{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}"
    + ".hkx-topic h3{font:800 15px/1.4 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink)}"
    + ".hkx-topic .hkx-en{font:700 11.5px/1.4 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2);direction:ltr;text-align:right;unicode-bidi:isolate}"
    + ".hkx-topic .hint{font:700 12px/1.65 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2);margin-top:3px}"
    + ".hkx-q{display:flex;gap:8px;align-items:flex-start;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:9px 10px;margin-top:8px}"
    + ".hkx-q .t{flex:1 1 auto;min-width:0;direction:ltr;text-align:left;unicode-bidi:isolate;font:600 13.5px/1.6 'Lora',Georgia,serif;color:var(--ink)}"
    + ".hkx-q .b{display:flex;gap:6px;flex:0 0 auto}"
    + ".hkx-mini{background:var(--surface-2);border:1px solid var(--line);color:var(--ok-l);border-radius:10px;padding:7px 9px;font:800 11px/1 'Cairo','Segoe UI',Tahoma,sans-serif;cursor:pointer;white-space:nowrap;min-height:40px;display:inline-flex;align-items:center;justify-content:center}"
    + ".hkx-mini.copy{color:var(--ink-2)}"
    + ".hkx-prompt{margin-bottom:12px}"
    + ".hkx-prompt .lab{font:800 11px/1 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--warm);letter-spacing:.3px}"
    + ".hkx-prompt .hkx-en{direction:ltr;text-align:left;unicode-bidi:isolate;font:700 16px/1.5 'Lora',Georgia,serif;color:var(--ink);margin-top:6px}"
    + ".hkx-prompt .hkx-ar{font:700 12px/1.65 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2);margin-top:6px}"
    + ".hkx-ta{display:block;width:100%;min-height:170px;background:var(--surface);border:1px solid var(--line);border-radius:14px;color:var(--ink);padding:12px;font:600 15px/1.75 'Lora',Georgia,serif;resize:vertical;outline:none}"
    + ".hkx-ta:focus{border-color:var(--line)}"
    + ".hkx-stat{display:flex;gap:14px;flex-wrap:wrap;margin-top:8px;font:800 11.5px/1 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2)}"
    + ".hkx-checks{margin-top:12px}"
    + ".hkx-check{display:flex;gap:8px;align-items:flex-start;font:700 12.5px/1.6 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink);margin-top:6px}"
    + ".hkx-check .i{width:18px;height:18px;border-radius:6px;display:grid;place-items:center;font:900 11px/1 'Cairo',sans-serif;flex:0 0 auto;margin-top:2px}"
    + ".hkx-check.hkx-ok .i{background:var(--surface-2);color:var(--ok-l);border:1px solid var(--line)}"
    + ".hkx-check.hkx-no .i{background:var(--surface-2);color:var(--bad);border:1px solid var(--bad)}"
    + ".hkx-note{font:700 11.5px/1.75 'Cairo','Segoe UI',Tahoma,sans-serif;color:var(--ink-2);background:var(--surface-2);border:1px solid var(--line);border-radius:12px;padding:9px 11px;margin-top:12px}"
    + ".hkx-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}"
    + ".hkx-days{display:flex;gap:6px;margin-top:10px}"
    + ".hkx-day{width:26px;height:26px;border-radius:8px;background:var(--surface-2);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;color:var(--ink-2)}"
    + ".hkx-day i{font-style:normal;line-height:1}"
    + ".hkx-day.on{background:var(--ok);border-color:var(--line);color:var(--on-brand)}"
    + "@media (min-width:768px){"
    +   ".app{max-width:880px}"
    +   ".wrap{padding:18px 20px 40px}"
    +   "#s-levels .wrap,#s-mine .wrap,#s-cards .wrap{max-width:640px;margin:0 auto}"
    +   "#libList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:stretch}"
    +   "#libList .hkx-bar{grid-column:1/-1}"
    +   "#libList .story{margin-bottom:0}"
    +   "#libList .story .cover{height:172px}"
    +   "#rText{max-width:66ch;margin:0 auto;font-size:21px}"
    +   "#s-read .reader-art{height:250px}"
    +   "#s-read .chapnav,#s-read .controls{max-width:66ch;margin:0 auto}"
    +   "#hkxTopicList{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}"
    +   "#hkxWriteWrap{max-width:720px;margin:0 auto}"
    +   ".hkx-ta{min-height:230px}"
    + "}"
    + "@media (min-width:1120px){"
    +   ".app{max-width:1040px}"
    +   "#libList{grid-template-columns:repeat(3,minmax(0,1fr))}"
    +   "#hkxTopicList{grid-template-columns:repeat(3,minmax(0,1fr))}"
    + "}";

  /* ---------- ملفات القصص + الكاش ---------- */
  var FILES = [
    ["STORIES_A1_NEW", "./stories-a1-new.js"],
    ["STORIES_A2B1_NEW", "./stories-a2b1-new.js"],
    ["STORIES_DIARY", "./stories-diary.js"],
    ["STORIES_B2", "./stories-b2.js"],
    ["STORIES_VOA", "./voa-stories.js"]
  ];
  var FS = {};              /* ملف -> {cached,size,at} */
  var BYFILE = {};          /* ملف -> [repaint] */
  var cacheNameP = null;

  function allStories() { return (window.STORIES && window.STORIES.length) ? window.STORIES : []; }
  function findStory(id) {
    var a = allStories(), i;
    for (i = 0; i < a.length; i++) if (a[i] && a[i].id === id) return a[i];
    return null;
  }
  function storyFile(id) {
    var i, j, arr;
    for (i = 0; i < FILES.length; i++) {
      arr = window[FILES[i][0]];
      if (!arr || !arr.length) continue;
      for (j = 0; j < arr.length; j++) if (arr[j] && arr[j].id === id) return FILES[i][1];
    }
    return "./stories.js";
  }
  function levelOf(code) {
    var a = allStories(), out = [], i;
    for (i = 0; i < a.length; i++) if (a[i] && a[i].level === code) out.push(a[i]);
    return out;
  }
  function levelFiles(code) {
    var st = levelOf(code), seen = {}, out = [], f, i;
    for (i = 0; i < st.length; i++) {
      f = storyFile(st[i].id);
      if (!seen[f]) { seen[f] = 1; out.push(f); }
    }
    return out;
  }
  function absUrl(f) {
    var a = document.createElement("a");
    a.href = f;
    return a.href;
  }
  function cacheReady() { return ("caches" in window) && typeof caches.match === "function"; }
  function appCache() {
    if (!cacheReady()) return Promise.resolve(null);
    if (cacheNameP) return cacheNameP;
    return caches.keys().then(function (keys) {
      var best = null, i;
      for (i = 0; i < keys.length; i++) if (keys[i].indexOf("hakayat-") === 0) best = keys[i];
      if (best) cacheNameP = Promise.resolve(best);
      return best;
    }).catch(function () { return null; });
  }
  function probe(file) {
    var hit = FS[file];
    if (hit && (hit.cached || Date.now() - hit.at < 4000)) return Promise.resolve(hit);
    return appCache().then(function (name) {
      if (!name) return { cached: false, size: null, at: Date.now() };
      return caches.open(name).then(function (c) {
        return c.match(absUrl(file));
      }).then(function (resp) {
        if (!resp) return { cached: false, size: null, at: Date.now() };
        return resp.clone().arrayBuffer().then(function (buf) {
          return { cached: true, size: buf.byteLength, at: Date.now() };
        });
      });
    }).then(function (r) { FS[file] = r; return r; })
      .catch(function () { return { cached: false, size: null, at: Date.now() }; });
  }
  function ensure(file) {
    return probe(file).then(function (p) {
      if (p.cached) return { cached: true, size: p.size, got: 0 };
      return fetch(absUrl(file), { credentials: "same-origin" }).then(function (resp) {
        if (!resp || !resp.ok) throw new Error("http " + (resp ? resp.status : "?"));
        var copy = resp.clone();
        return resp.arrayBuffer().then(function (buf) {
          var size = buf.byteLength;
          return appCache().then(function (name) {
            if (!name) return { cached: false, size: size, got: size };
            return caches.open(name).then(function (c) {
              return c.put(absUrl(file), copy);
            }).then(function () {
              FS[file] = { cached: true, size: size, at: Date.now() };
              return { cached: true, size: size, got: size };
            });
          });
        });
      });
    });
  }

  /* ---------- زرار التحميل جوه كارت القصة ---------- */
  function wireDownload(row, act, story, file) {
    var pill = row.querySelector(".hkx-pill");
    function paint(state, size) {
      if (state === "ok") {
        pill.className = "hkx-pill hkx-ok";
        pill.textContent = L("✓ متخزن", "✓ Saved");
        act.className = "hkx-act hkx-ghost";
        act.textContent = L("متخزن ✓", "Saved ✓");
        act.removeAttribute("aria-busy");
      } else if (state === "busy") {
        pill.className = "hkx-pill";
        pill.textContent = L("بيتحمّل…", "Downloading…");
        act.className = "hkx-act";
        act.setAttribute("aria-busy", "true");
        act.textContent = L("لحظة…", "One moment…");
      } else if (state === "no") {
        pill.className = "hkx-pill";
        pill.textContent = L("مش متخزن", "Not saved");
        act.className = "hkx-act";
        act.textContent = L("جرّب تاني", "Try again");
        act.removeAttribute("aria-busy");
      } else if (state === "idle") {
        pill.className = "hkx-pill";
        pill.textContent = L("مش متخزن", "Not saved");
        act.className = "hkx-act";
        act.textContent = L("حمّل القصة", "Download story");
        act.removeAttribute("aria-busy");
      }
      var sz = row.querySelector(".hkx-size");
      if (sz && size != null) sz.textContent = kb(size);
    }
    function run(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      if (act.getAttribute("aria-busy") === "true") return;
      paint("busy");
      ensure(file).then(function (r) {
        if (!r.cached) {
          paint("no");
          say("مش قادر أحمل — اتأكد من النت وجرب تاني");
          return;
        }
        ST.dl[story.id] = 1; save();
        paint("ok");
        var kin = BYFILE[file] || [], k;
        for (k = 0; k < kin.length; k++) kin[k]();
        say(r.got ? "اتحملت: " + story.title + " (" + kb(r.got) + ")" : "القصة متخزنة على جهازك أصلًا ✓");
      }).catch(function () {
        paint("no");
        say("مش قادر أحمل — اتأكد من النت وجرب تاني");
      });
    }
    act.onclick = run;
    act.onkeydown = function (e) {
      if (e.key === "Enter" || e.key === " ") run(e);
    };
    row._hkxRepaint = function () {
      probe(file).then(function (p) {
        if (p.cached) paint("ok"); else paint("idle");
      });
    };
    (BYFILE[file] = BYFILE[file] || []).push(row._hkxRepaint);
    row._hkxRepaint();
  }

  /* قصص المستوى الحقيقية (مش حوارات ومش كتب) — نفس وحدة العنوان والعدّاد */
  function levelStoryList(code) {
    var st = levelOf(code), out = [], i, s;
    for (i = 0; i < st.length; i++) {
      s = st[i];
      if (!s || s.kind === "dialogue" || s.isBook || s.book) continue;
      out.push(s);
    }
    return out;
  }

  /* عدّ عربي واحد لكل عدد قصص (بيجي من hk-levels-lock.js لو موجود) */
  function storyCount(n) {
    if (en()) { n = Math.round(Number(n) || 0); return n + (n === 1 ? " story" : " stories"); }
    if (typeof window.hkStoryCount === "function") return window.hkStoryCount(n);
    n = Math.round(Number(n) || 0);
    if (n === 1) return "قصة واحدة";
    if (n === 2) return "قصتين";
    if (n >= 3 && n <= 10) return n + " قصص";
    return n + " قصة";
  }

  /* ---------- شريط المستوى ---------- */
  function paintBar(bar, code) {
    if (bar.getAttribute("data-lvl") !== code) {
      bar.setAttribute("data-lvl", code);
      bar.innerHTML = '<h4></h4><p></p><div class="row"><span class="hkx-pill" data-p>…</span><span class="hkx-size" data-s></span>'
        + '<span class="hkx-act" role="button" tabindex="0" data-go>حمّل المستوى</span></div>';
    }
    var st = levelOf(code), files = levelFiles(code), est = 0, i;
    for (i = 0; i < st.length; i++) est += bytes(JSON.stringify(st[i]));
    /* وحدة واحدة في الشريط كله: «قصة». عدد الملفات داخلي ومش بيتعرض كرقم للقارئ. */
    var stories = levelStoryList(code), nSt = stories.length;
    var perFile = {}, f, j;
    for (j = 0; j < stories.length; j++) {
      f = storyFile(stories[j].id);
      perFile[f] = (perFile[f] || 0) + 1;
    }
    bar.querySelector("h4").textContent = L("تحميل المستوى " + code + " · " + storyCount(nSt),
      "Download level " + code + " · " + storyCount(nSt));
    bar.querySelector("p").textContent = L(
      "القصص بتيجي مع التطبيق من أول زيارة. الزرار بيتأكد إن قصص المستوى متخزنة على جهازك ويحمّل اللي ناقص.",
      "The level stories come with the app from your first visit. This button checks they are stored on your device and downloads what is missing.");
    var sz = bar.querySelector("[data-s]");
    sz.textContent = "≈ " + kb(est);
    /* الرقم المعروض = نفس اللي بيتحمّل فعليًا (حجم ملفات المستوى).
       لو المقاس الحقيقي لسه مش معروف، بنعرض تقدير حجم نص القصص. */
    var realSize = 0, realKnown = 0;
    function paintSize() {
      sz.textContent = "≈ " + kb(realKnown >= files.length ? realSize : est);
    }
    var pill = bar.querySelector("[data-p]");
    var act = bar.querySelector("[data-go]");
    if (!nSt) { pill.textContent = L("مفيش قصص", "No stories yet"); act.style.display = "none"; return; }
    act.style.display = "";
    var cached = {}, known = 0;
    function doneStories() {
      var n = 0, k;
      for (k in perFile) { if (cached[k]) n += perFile[k]; }
      return n;
    }
    function count() {
      var n = doneStories(), full = known >= files.length && n >= nSt;
      pill.className = "hkx-pill" + (full ? " hkx-ok" : "");
      if (!known) { pill.textContent = L("بيفحص…", "Checking…"); return; }
      pill.textContent = full ? L("✓ متخزن " + storyCount(nSt), "✓ Saved: " + storyCount(nSt))
        : L("متخزن " + n + " من " + storyCount(nSt), n + " of " + storyCount(nSt) + " saved");
      act.textContent = full ? L("متخزن ✓", "Saved ✓") : L("حمّل المستوى", "Download level");
      act.className = "hkx-act" + (full ? " hkx-ghost" : "");
    }
    count();
    for (i = 0; i < files.length; i++) {
      (function (file) {
        probe(file).then(function (p) {
          known++;
          realKnown++;
          if (p.size) { realSize += p.size; }
          if (p.cached) cached[file] = 1;
          paintSize();
          count();
        });
      })(files[i]);
    }
    function run(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      if (act.getAttribute("aria-busy") === "true") return;
      act.setAttribute("aria-busy", "true");
      var got = 0, i = 0;
      act.textContent = L("بيحمّل…", "Downloading…");
      (function next() {
        if (i >= files.length) {
          act.removeAttribute("aria-busy");
          known = files.length;
          for (var k = 0; k < files.length; k++) { cached[files[k]] = 1; }
          count();
          say(got ? "المستوى اتحمل (" + kb(realSize || got) + ")" : "المستوى كله متخزن على جهازك ✓");
          decorateLib(true);
          return;
        }
        var f = files[i++];
        ensure(f).then(function (r) {
          if (r && r.got) got += r.got;
          if (r && r.cached) cached[f] = 1;
          known = Math.max(known, i);
          count();
          next();
        }).catch(function () {
          act.removeAttribute("aria-busy");
          act.textContent = L("جرّب تاني", "Try again");
          say("مش قادر أحمل ملف — اتأكد من النت");
        });
      })();
    }
    act.onclick = run;
    act.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") run(e); };
  }

  function levelCode() {
    if (typeof window.libLevel === "string" && window.libLevel) return window.libLevel;
    var sub = document.getElementById("libSub");
    var m = sub && /^([A-Z][0-9])/.exec(sub.textContent || "");
    return m ? m[1] : "A1";
  }

  /* ---------- تزيين المكتبة ---------- */
  function decorateLib(force) {
    var list = document.getElementById("libList");
    if (!list) return;
    var code = levelCode();
    var bar = list.querySelector(".hkx-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "hkx-bar";
      list.insertBefore(bar, list.firstChild);
    }
    paintBar(bar, code);
    var cards = $$(".story", list), i;
    for (i = 0; i < cards.length; i++) {
      var card = cards[i];
      var m = /openStory\('([^']+)'\)/.exec(card.getAttribute("onclick") || "");
      if (!m) continue;
      var story = findStory(m[1]);
      if (!story) continue;
      if (card.getAttribute("data-hkx") === "1") {
        if (force) {
          var old = card.querySelector(".hkx-dl");
          if (old && old._hkxRepaint) old._hkxRepaint();
        }
        continue;
      }
      card.setAttribute("data-hkx", "1");
      var body = card.querySelector(".body") || card;
      var row = document.createElement("div");
      row.className = "hkx-dl";
      var est = bytes(JSON.stringify(story));
      row.innerHTML = '<span class="hkx-pill">…</span><span class="hkx-size">' + kb(est) + "</span>";
      var act = document.createElement("span");
      act.className = "hkx-act";
      act.setAttribute("role", "button");
      act.setAttribute("tabindex", "0");
      act.textContent = L("حمّل القصة", "Download story");
      row.appendChild(act);
      body.appendChild(row);
      wireDownload(row, act, story, storyFile(story.id));
    }
  }

  /* ---------- مواضيع الشات الحر ---------- */
  var curCat = "الكل";
  function copyText(t) {
    var done = function () { say("اتنسخ ✓"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(done, function () { legacyCopy(t, done); });
    } else legacyCopy(t, done);
  }
  function legacyCopy(t, done) {
    var ta = document.createElement("textarea");
    ta.value = t;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { say("مش قادر أنسخ — اختار النص بإيدك"); }
    document.body.removeChild(ta);
  }
  function fillChat(text) {
    ST.pendingQ = text; save();
    var fab = document.getElementById("hkFab");
    if (fab) fab.click();
    var tries = 0;
    (function wait() {
      var inp = document.getElementById("hkInput");
      if (inp) {
        inp.value = text;
        try { inp.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
        try { inp.focus(); } catch (e2) {}
        ST.pendingQ = ""; save();
        say("السؤال في خانة الشات — راجعه وابعته");
        return;
      }
      if (++tries > 80) { say("الشات محتاج دخول — سجّل دخول وبعدين اضغط السؤال تاني"); return; }
      setTimeout(wait, 500);
    })();
  }
  function renderTopics() {
    var chips = document.getElementById("hkxChips");
    if (!chips) return;
    var cats = ["الكل"], i, html = "";
    for (i = 0; i < CATS.length; i++) cats.push(CATS[i]);
    for (i = 0; i < cats.length; i++) {
      html += '<button class="hkx-chip' + (cats[i] === curCat ? " on" : "") + '" type="button" data-cat="'
        + esc(cats[i]) + '">' + esc(cats[i]) + "</button>";
    }
    chips.innerHTML = html;
    for (i = 0; i < chips.children.length; i++) {
      chips.children[i].onclick = function () {
        curCat = this.getAttribute("data-cat");
        renderTopics();
      };
    }
    var list = document.getElementById("hkxTopicList");
    html = "";
    for (i = 0; i < TOPICS.length; i++) {
      var t = TOPICS[i];
      if (curCat !== "الكل" && t.cat !== curCat) continue;
      html += '<div class="hkx-card hkx-topic"><div class="hd"><h3>' + esc(t.ar)
        + '</h3><span class="hkx-pill">' + esc(t.cat) + '</span></div>'
        + '<div class="hkx-en">' + esc(t.en) + '</div>'
        + '<div class="hint">' + esc(t.hint) + "</div>";
      for (var j = 0; j < t.q.length; j++) {
        html += '<div class="hkx-q"><span class="t">' + esc(t.q[j]) + '</span><span class="b">'
          + '<button class="hkx-mini" type="button" data-t="' + i + '" data-q="' + j + '">في الشات</button>'
          + '<button class="hkx-mini copy" type="button" data-c="' + i + "_" + j + '">نسخ</button>'
          + "</span></div>";
      }
      html += "</div>";
    }
    list.innerHTML = html;
    list.onclick = function (e) {
      var b = e.target;
      while (b && b !== list && !b.getAttribute) b = b.parentNode;
      if (!b || b === list) return;
      var tq = b.getAttribute("data-t"), cc = b.getAttribute("data-c");
      if (tq !== null && tq !== undefined) {
        var ti = parseInt(tq, 10), qi = parseInt(b.getAttribute("data-q"), 10);
        fillChat(TOPICS[ti].q[qi]);
      } else if (cc) {
        var p = cc.split("_");
        copyText(TOPICS[parseInt(p[0], 10)].q[parseInt(p[1], 10)]);
      }
    };
  }

  /* ---------- الكتابة اليومية ---------- */
  var STOP = ("a an the and or but so to of in on at for with from by as is am are was were be been being " +
    "i you he she it we they me him her us them my your his its our their this that these those " +
    "do does did have has had will would can could should shall may might must not no yes if then than " +
    "there here what when where who how why all some any very just too also about into over out up down " +
    "one two more most much many other another such only own same each few both").split(" ");
  function tokens(t) {
    var m = t.match(/[A-Za-z][A-Za-z'’]*/g);
    return m || [];
  }
  function checkWriting(txt) {
    var out = [], t = txt.replace(/^\s+|\s+$/g, "");
    if (!t) return out;
    var toks = tokens(t), wc = toks.length;
    var first = /[A-Za-z]/.exec(t);
    if (first && first[0] !== first[0].toUpperCase()) {
      out.push({ ok: 0, m: 'ابدأ بحرف كبير: "' + first[0] + '" تبقى "' + first[0].toUpperCase() + '"' });
    } else {
      out.push({ ok: 1, m: "بدأت بحرف كبير" });
    }
    if (/[.!?]["')\]]*\s*$/.test(t)) out.push({ ok: 1, m: "قفلت الجملة الأخيرة بعلامة" });
    else out.push({ ok: 0, m: "اقفل الجملة الأخيرة بعلامة (. ! ?)" });

    var parts = t.split(/[.!?]+/), longs = [], i, pw;
    for (i = 0; i < parts.length; i++) {
      pw = tokens(parts[i]).length;
      if (pw > 25) longs.push({ n: pw, s: tokens(parts[i]).slice(0, 4).join(" ") });
    }
    if (longs.length) {
      out.push({ ok: 0, m: "في " + longs.length + " جملة أطول من 25 كلمة (أطولها " + longs[0].n
        + ' كلمة، بتبدأ بـ "' + longs[0].s + '…") — قصّها لجملتين' });
    } else {
      out.push({ ok: 1, m: "مفيش جملة أطول من 25 كلمة" });
    }

    var cnt = {}, w, rep = [];
    for (i = 0; i < toks.length; i++) {
      w = toks[i].toLowerCase();
      if (w.length < 3 || STOP.indexOf(w) >= 0) continue;
      cnt[w] = (cnt[w] || 0) + 1;
    }
    for (w in cnt) if (cnt.hasOwnProperty(w) && cnt[w] >= 3) rep.push(w + " ×" + cnt[w]);
    if (rep.length) out.push({ ok: 0, m: "كلمات اتكررت كتير: " + rep.slice(0, 4).join("، ") + " — جرّب مرادف" });
    else out.push({ ok: 1, m: "مفيش كلمة متكررة أكتر من مرتين" });

    return out;
  }
  function paintChecks(txt) {
    var box = document.getElementById("hkxChecks");
    if (!box) return;
    var toks = tokens(txt), list = checkWriting(txt), html = "", i;
    var wc = toks.length;
    var sc = txt.replace(/^\s+|\s+$/g, "") ? txt.replace(/^\s+|\s+$/g, "").split(/[.!?]+/).filter(function (s) {
      return tokens(s).length > 0;
    }).length : 0;
    var st = document.getElementById("hkxStats");
    if (st) st.innerHTML = "<span>" + wc + " كلمة</span><span>·</span><span>" + sc + " جملة</span><span>·</span><span>"
      + (wc ? Math.round(wc / (sc || 1)) : 0) + " كلمة في الجملة</span>";
    if (!list.length) {
      box.innerHTML = '<div class="hkx-check"><span class="i">i</span><span>اكتب أول جملة وأنا أفحص لك الشكل.</span></div>';
      return;
    }
    for (i = 0; i < list.length; i++) {
      html += '<div class="hkx-check ' + (list[i].ok ? "hkx-ok" : "hkx-no") + '"><span class="i">'
        + (list[i].ok ? "✓" : "!") + "</span><span>" + esc(list[i].m) + "</span></div>";
    }
    box.innerHTML = html;
  }
  function paintDays() {
    var box = document.getElementById("hkxDays");
    if (!box) return;
    var html = "", i, d, k;
    var WD = ["ح", "ن", "ث", "ر", "خ", "ج", "س"];   /* أحد … سبت */
    for (i = 6; i >= 0; i--) {
      d = new Date();
      d.setDate(d.getDate() - i);
      k = d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
      html += '<span class="hkx-day' + (ST.byDay[k] ? " on" : "") + '" title="' + k + '" aria-label="' + k + '"><i>' + WD[d.getDay()] + '</i></span>';
    }
    box.innerHTML = html;
    var n = 0;
    for (k in ST.byDay) if (ST.byDay.hasOwnProperty(k)) n++;
    var lab = document.getElementById("hkxDaysLab");
    if (lab) lab.textContent = n ? "كتبت " + n + " يوم" : "لسه أول يوم";
  }
  function paintWrite() {
    var p = PROMPTS[dayNo() % PROMPTS.length];
    var el = document.getElementById("hkxPromptEn");
    if (el) el.textContent = p.en;
    var ar = document.getElementById("hkxPromptAr");
    if (ar) ar.textContent = p.ar;
    var d = new Date();
    var dt = document.getElementById("hkxDate");
    if (dt) dt.textContent = d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear();
    var ta = document.getElementById("hkxText");
    if (ta) { ta.value = ST.draft || ""; paintChecks(ta.value); }
    paintDays();
  }
  function bindWrite() {
    var ta = document.getElementById("hkxText");
    if (!ta || ta.getAttribute("data-b") === "1") return;
    ta.setAttribute("data-b", "1");
    var timer = null;
    ta.oninput = function () {
      paintChecks(ta.value);
      clearTimeout(timer);
      timer = setTimeout(function () { ST.draft = ta.value; save(); }, 400);
    };
    var sv = document.getElementById("hkxSave");
    if (sv) sv.onclick = function () {
      var v = ta.value.replace(/^\s+|\s+$/g, "");
      if (!v) { say("اكتب حاجة الأول"); return; }
      ST.draft = ta.value;
      ST.byDay[todayKey()] = { w: tokens(v).length, at: Date.now() };
      save(); paintDays();
      say("اتحفظ في الجهاز ✓ (" + tokens(v).length + " كلمة)");
    };
    var cl = document.getElementById("hkxClear");
    if (cl) cl.onclick = function () {
      if (!ta.value) return;
      ta.value = ""; ST.draft = ""; save(); paintChecks(""); ta.focus();
    };
  }

  /* ---------- الشاشات ---------- */
  function injectCSS() {
    if (document.getElementById("hkx-css")) return;
    var s = document.createElement("style");
    s.id = "hkx-css";
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }
  function mkSection(id, html) {
    var sec = document.createElement("section");
    sec.id = id;
    sec.className = "screen";
    sec.setAttribute("dir", "rtl");
    sec.innerHTML = html;
    var app = document.querySelector(".app") || document.body;
    app.appendChild(sec);
    return sec;
  }
  function addScreens() {
    if (!document.getElementById("s-hkx-topics")) {
      mkSection("s-hkx-topics",
        '<div class="top" style="padding-bottom:14px">'
        + '<button class="iconbtn light" onclick="go(\'s-levels\')">‹</button>'
        + '<div class="appname" style="font-size:20px;margin-top:10px">مواضيع حرة</div>'
        + '<div class="brand" style="margin-top:4px">20 موضوع · 3 أسئلة لكل موضوع · إنجليزي + تلميح عربي</div>'
        + "</div>"
        + '<div class="wrap"><div class="hkx-chips" id="hkxChips"></div>'
        + '<div id="hkxTopicList"></div>'
        + '<div class="hkx-note">الشات محتاج نت ودخول. لو إنت أوفلاين، الأسئلة دي تصلح للكلام بصوت عالي أو للكتابة لوحدك، وزرار «نسخ» بياخد السؤال لأي مكان.</div>'
        + "</div>");
    }
    if (!document.getElementById("s-hkx-write")) {
      mkSection("s-hkx-write",
        '<div class="top" style="padding-bottom:14px">'
        + '<button class="iconbtn light" onclick="go(\'s-levels\')">‹</button>'
        + '<div class="appname" style="font-size:20px;margin-top:10px">كتابة اليوم</div>'
        + '<div class="brand" style="margin-top:4px" id="hkxDaysLab">لسه أول يوم</div>'
        + "</div>"
        + '<div class="wrap"><div id="hkxWriteWrap">'
        + '<div class="hkx-card hkx-prompt"><div class="lab">برومبت النهاردة · <span id="hkxDate"></span></div>'
        + '<div class="hkx-en" id="hkxPromptEn"></div><div class="hkx-ar" id="hkxPromptAr"></div></div>'
        + '<textarea id="hkxText" class="hkx-ta" dir="auto" placeholder="اكتب 5 جمل على الأقل…" spellcheck="false"></textarea>'
        + '<div class="hkx-stat" id="hkxStats"></div>'
        + '<div class="hkx-checks" id="hkxChecks"></div>'
        + '<div class="hkx-note">فحص شكلي بس (أول حرف، علامة الآخر، جمل طويلة، كلمة متكررة). الجرامر والإملاء مش بيتصححوا هنا — محتاجين حد أو نت.</div>'
        + '<div class="hkx-acts"><button class="hkx-act" id="hkxSave" type="button">احفظ في الجهاز</button>'
        + '<button class="hkx-act off" id="hkxClear" type="button">امسح</button></div>'
        + '<div class="hkx-days" id="hkxDays"></div>'
        + "</div></div>");
    }
    if (window.SCREENS && SCREENS.push) {
      if (typeof window.hkRegisterScreen === "function") window.hkRegisterScreen("s-hkx-topics"); else if (SCREENS.indexOf("s-hkx-topics") < 0) SCREENS.push("s-hkx-topics");
      if (typeof window.hkRegisterScreen === "function") window.hkRegisterScreen("s-hkx-write"); else if (SCREENS.indexOf("s-hkx-write") < 0) SCREENS.push("s-hkx-write");
    }
  }
  function openScreen(id) {
    if (typeof window.go === "function") window.go(id);
    var nb = document.querySelector(".nav");
    if (nb) nb.style.display = "none";
    document.body.style.paddingBottom = "0px";
  }
  function addQuick() {
    var qr = document.querySelector("#s-levels .quickrow");
    if (!qr || document.getElementById("hkxQuick")) return;
    var row = document.createElement("div");
    row.className = "quickrow";
    row.id = "hkxQuick";
    row.innerHTML = '<button type="button" id="hkxGoTopics">مواضيع حرة</button>'
      + '<button type="button" id="hkxGoWrite">كتابة اليوم</button>';
    qr.parentNode.insertBefore(row, qr.nextSibling);
    document.getElementById("hkxGoTopics").onclick = function () {
      renderTopics();
      openScreen("s-hkx-topics");
    };
    document.getElementById("hkxGoWrite").onclick = function () {
      bindWrite(); paintWrite();
      openScreen("s-hkx-write");
    };
  }

  /* ---------- التهيئة ---------- */
  function hookLib() {
    if (typeof window.renderLib === "function" && !window.renderLib._hkx) {
      var orig = window.renderLib;
      window.renderLib = function () {
        var r = orig.apply(this, arguments);
        try { decorateLib(); } catch (e) {}
        return r;
      };
      window.renderLib._hkx = 1;
    }
    var list = document.getElementById("libList");
    if (list && window.MutationObserver && !list._hkxMo) {
      var mo = new MutationObserver(function () { try { decorateLib(); } catch (e) {} });
      mo.observe(list, { childList: true });
      list._hkxMo = mo;
    }
  }
  function boot() {
    if (document.getElementById("hkx-css")) return;
    try { injectCSS(); } catch (e) {}
    try { addScreens(); } catch (e2) {}
    try { addQuick(); } catch (e3) {}
    try { hookLib(); } catch (e4) {}
    try { renderTopics(); } catch (e5) {}
    try { bindWrite(); paintWrite(); } catch (e6) {}
    try { decorateLib(); } catch (e7) {}
  }
  function ready() {
    boot();
    var n = 0;
    var t = setInterval(function () {
      n++;
      if (!window.STORIES || !window.go) { if (n > 40) clearInterval(t); return; }
      hookLib();
      addQuick();
      decorateLib();
      if (document.getElementById("hkxText") && !document.getElementById("hkxText").getAttribute("data-b")) {
        bindWrite(); paintWrite();
      }
      if (n > 3) clearInterval(t);
    }, 400);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();

  /* تبديل اللغة: بار التحميل وصفوف التحميل ترسم تاني بالنص الصح */
  var lg = en() ? "en" : "ar";
  setInterval(function () {
    var n = en() ? "en" : "ar";
    if (n === lg) return;
    lg = n;
    try { decorateLib(true); } catch (e) {}
  }, 700);

  /* واجهة صغيرة للتست والتصحيح اليدوي */
  window.HKP = {
    version: V, topics: TOPICS, prompts: PROMPTS,
    decorate: decorateLib, check: checkWriting, open: openScreen,
    reset: function () { FS = {}; cacheNameP = null; },
    state: function () { return ST; }
  };
})();
