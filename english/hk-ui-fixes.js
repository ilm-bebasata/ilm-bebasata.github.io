/* ============================================================
   حكايات · hk-ui-fixes.js · v2
   إصلاحات واجهة (25/12):

   1) نجوم شاشة «خلصت الدرس» (s-celebrate): كانت بتفضل رمادي لأن
      hkShowCelebrate() كانت بتوصل للشاشة من غير ما تحدد النجوم.
      دلوقتي بتتلوّن على حسب الدقة: 3 لـ100% · 2 لـ70%+ · 1 لـ50%+.

   2) الأوفرلاي (شارة جديدة / هدف اليوم / مستوى جديد) مش يغطّي نص قصة
      ولا سؤال: لو الشاشة الحالية قصة/تمرين/كويز/نتيجة، الاحتفال بيتأجل
      ويظهر أول ما المستخدم يروح لشاشة تانية (مسار/مكتبة/كلماتي...).

   مستقل: بيلمس الدوال العامة بس (go · hkShowCelebrate · celebrate ·
   CELEBRATE.done) وبيرجّع سلوكها الأصلي في كل الحالات التانية.
   ============================================================ */
(function () {
  "use strict";
  if (window.HKUIFixes && window.HKUIFixes.v >= 2) { return; }

  /* الشاشات اللي فيها نص قصة أو سؤال — الأوفرلاي ممنوع يظهر فوقها */
  var CONTENT = { "s-read": 1, "s-quiz": 1, "s-ex": 1, "s-cards": 1, "s-result": 1, "s-celebrate": 1 };

  function curScreen() {
    try { if (typeof window.current === "string" && window.current) { return window.current; } } catch (e) {}
    var on = document.querySelector(".screen.on");
    return on && on.id ? on.id : "";
  }
  function onContent() { return !!CONTENT[curScreen()]; }

  /* ---------------- 1) النجوم ---------------- */
  function accuracy() {
    var a = (window.LES && window.LES.all) || {};
    var t = a.total || (window.LES && window.LES.ex ? window.LES.ex.length : 0);
    var k = a.correct || 0;
    return t ? (k / t) : 1;
  }
  /* العتبات: نجمة على الأقل لمجرد إنه خلّص · 60% نجمتين · 85% تلاتة */
  function starsFor(r) { return r >= 0.85 ? 3 : r >= 0.6 ? 2 : 1; }
  function paintStars(force) {
    var st = document.getElementById("celStars");
    if (!st) { return; }
    var n = force == null ? starsFor(accuracy()) : force;
    var cs = st.children;
    for (var i = 0; i < cs.length; i++) {
      var want = i < n;
      if (cs[i].classList.contains("on") !== want) { cs[i].classList.toggle("on", want); }
    }
  }

  var origShow = window.hkShowCelebrate;
  if (typeof origShow === "function") {
    window.hkShowCelebrate = function () {
      var r = origShow.apply(this, arguments);
      try { paintStars(); } catch (e) {}
      return r;
    };
  }
  var origCel = window.celebrate;
  if (typeof origCel === "function") {
    window.celebrate = function (xp, msg, stars) {
      var r = origCel.apply(this, arguments);
      try { if (stars == null) { paintStars(); } } catch (e) {}
      return r;
    };
  }

  /* ---------------- 2) تأجيل الأوفرلاي ---------------- */
  var pending = null;

  function wrapCelebrate() {
    var C = window.CELEBRATE;
    if (!C || typeof C.done !== "function" || C.__hkDefer) { return; }
    var od = C.done;
    C.done = function (opts) {
      if (onContent()) { pending = opts; return null; }   /* مؤجل — مش فوق نص أو سؤال */
      return od.apply(this, arguments);
    };
    C.__hkDefer = 1;
  }
  function flush() {
    if (!pending || onContent()) { return; }
    var o = pending; pending = null;
    try { if (window.CELEBRATE && CELEBRATE.done) { CELEBRATE.done(o); } } catch (e) {}
  }

  var origGo = window.go;
  if (typeof origGo === "function") {
    window.go = function (id) {
      var r = origGo.apply(this, arguments);
      try {
        if (id === "s-celebrate") { paintStars(); }
        flush();
      } catch (e) {}
      return r;
    };
  }

  /* مودال «خلصت الفصل» (hk-fun): لو الكويز/التمرين فتح وهو مفتوح،
     المودال بيتقفل فوراً — السؤال ميغطّاش أبداً. الـXP اتحسب خلاص
     في الهيدر قبل ما المودال يترسم، فمفيش حاجة بتضيع. */
  function dropChapterModal() {
    var ov = document.querySelector(".hkf-ov");
    if (!ov) { return; }
    var sc = curScreen();
    if (sc !== "s-quiz" && sc !== "s-ex") { return; }
    try { if (ov.parentNode) { ov.parentNode.removeChild(ov); } } catch (e) {}
    try { document.body.style.overflow = ""; } catch (e) {}
    try {
      var d = document.querySelectorAll(".hkf-lock, .hk-lock");
      for (var i = 0; i < d.length; i++) { if (d[i].parentNode) { d[i].parentNode.removeChild(d[i]); } }
    } catch (e) {}
  }
  try {
    var mo = new MutationObserver(function () { dropChapterModal(); });
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class"] });
  } catch (e) {}
  setInterval(dropChapterModal, 400);

  /* ---------------- 3) عدّاد الدرس = عدد الأسئلة المعروضة فعلاً ----------------
     كان hkSplitEx بينقل أسئلة «رتّب/املا» من التمارين على الكويز، فالكويز
     يعرض 7 والعدّاد يقول 7 والمستخدم فاكر إن أسئلة القصة 5. دلوقتي:
       · مرحلة التمارين = كل أسئلة ex
       · مرحلة الكويز  = أسئلة القصة بس (les.quiz)
       · كل سؤال بيتعرض مرة واحدة، ومقام النتيجة = مجموع المرحلتين
     بنعمل ده بس لو القصة عندها أسئلة كويز فعلاً، وإلا نسيب السلوك الأصلي. */
  function withSplit(fake, fn, self, args) {
    var keep = window.hkSplitEx;
    window.hkSplitEx = fake;
    try { return fn.apply(self, args); } finally { window.hkSplitEx = keep; }
  }
  function storyOf(id) {
    var S = window.STORIES || [];
    for (var i = 0; i < S.length; i++) { if (S[i] && S[i].id === id) { return S[i]; } }
    return null;
  }
  function lessonsOf(st) { return (st && st.lesson) ? st.lesson : null; }

  var origWT = window.startWordTest;
  if (typeof origWT === "function") {
    window.startWordTest = function () {
      var st = (window.LES && window.LES.story) || (window.R && window.R.story) || null;
      var les = lessonsOf(st);
      if (!les || !les.ex || !les.ex.length) { return origWT.apply(this, arguments); }
      var all = les.ex.slice();
      return withSplit(function () { return { first: all.slice(), carry: [] }; }, origWT, this, arguments);
    };
  }

  var origSQ = window.startQuiz;
  if (typeof origSQ === "function") {
    window.startQuiz = function () {
      var st = (window.LES && window.LES.story) || (window.R && window.R.story) || null;
      var les = lessonsOf(st);
      if (!les || !les.quiz || !les.quiz.length) { return origSQ.apply(this, arguments); }
      return withSplit(function () { return { first: [], carry: [] }; }, origSQ, this, arguments);
    };
  }

  wrapCelebrate();
  setTimeout(wrapCelebrate, 300);
  setTimeout(wrapCelebrate, 1500);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { wrapCelebrate(); });
  }
  /* شبكة أمان: لو حاجة فتحت شاشة الاحتفال من غير go() */
  setInterval(function () {
    var sc = document.getElementById("s-celebrate");
    if (sc && sc.classList.contains("on")) { paintStars(); }
  }, 1200);

  window.HKUIFixes = { v: 2, paintStars: paintStars, pending: function () { return pending; } };
})();
