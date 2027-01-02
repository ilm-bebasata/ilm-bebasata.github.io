/* ============================================================================
   حكايات · hk-dialogue-lesson.js · v2
   المحادثات كانت بتخلص على «كلمات القصة» وزرارين — مفيش تمارين ولا كويز ولا
   احتفال (FAIL #5 في جرد build 23). الملف ده بيولّد لكل حوار درس زي القصص،
   كله من محتوى الحوار نفسه (مفيش نص مؤلَّف):
     - إيه معنى الكلمة؟   (من key)
     - اسمع الكلمة واكتبها (من key)
     - رتّب الكلمات جملة    (من جُمل الحوار)
     - مين قال الجملة؟      (من speakers + الجُمل)
   بيتركّب على st.lesson وقت الطلب، فمحرّك lesson.js بيلاقيه ويمشي بنفس الدورة:
   مقدمة → قراءة → تمارين → كويز → نتيجة → احتفال.
   ES5 · ملف مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__hkdl) { return; }
  window.__hkdl = 1;

  function sh(a) { var i, j, t; for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* الكلمة ممكن تكون جملة سؤال — لو دخلت زي ما هي يبقى عندنا «؟؟» في آخر السؤال */
  function bare(w) { return String(w == null ? "" : w).replace(/[\s?!.\u061F\u060C]+$/g, ""); }
  function isDlg(st) { return !!st && (st.kind === "dialogue" || /^street-/.test(String(st.id || ""))); }
  /* STORIES فيها ميتاداتا الحوار بس (مفيش chapters ولا key) — النص الكامل في
     HK_STORY_TEXT. قبل كده build() كانت بتشتغل على الميتاداتا فترجع null،
     وكل الـ26 حوار كانوا من غير تمارين. */
  function fullStory(st) {
    if (!st) { return st; }
    if (st.chapters && st.chapters.length) { return st; }
    try {
      var T = window.HK_STORY_TEXT || {};
      for (var lv in T) {
        if (!T.hasOwnProperty(lv)) { continue; }
        var a = T[lv] || [];
        for (var i = 0; i < a.length; i++) { if (a[i] && a[i].id === st.id) { return a[i]; } }
      }
    } catch (e) {}
    return st;
  }
  function sents(st) {
    var out = [];
    (st.chapters || []).forEach(function (ch) {
      (ch.sentences || []).forEach(function (s) { if (s && s.en && s.ar) { out.push(s); } });
    });
    return out;
  }

  function build(st) {
    var key = (st.key || []).filter(function (k) { return k && k.w && k.ar; });
    var ss = sents(st);
    var ex = [], quiz = [], i;

    /* 1) معنى الكلمة — 3 أسئلة */
    key.slice(0, 3).forEach(function (k) {
      var pool = key.filter(function (x) { return x.ar !== k.ar; });
      var opts = [k.ar];
      for (i = 0; i < pool.length && opts.length < 3; i++) {
        if (opts.indexOf(pool[i].ar) < 0) { opts.push(pool[i].ar); }
      }
      if (opts.length < 2) { return; }
      sh(opts);
      ex.push({ type: "mcq", q: "إيه معنى «" + bare(k.w) + "»\u200F؟", options: opts, answer: k.ar, word: k.w, why: k.w + " = " + k.ar });
    });

    /* 2) اختيار الكلمة — النوع "spell" مفيش له رندر في lesson.js (كان بيطلع
       تمرين فاضي)، فبنستخدم "choice" بنفس الفكرة: الكلمة العربية قدامك واختار
       الإنجليزية الصح من كلمات الحوار. */
    var single = key.filter(function (k) { return String(k.w).indexOf(" ") < 0; });
    if (single[0]) {
      var w0 = single[0], wopts = [w0.w];
      key.forEach(function (x) { if (x.w !== w0.w && wopts.length < 3) { wopts.push(x.w); } });
      if (wopts.length >= 2) {
        sh(wopts);
        ex.push({ type: "choice", q: "إيه الكلمة الإنجليزية اللي معناها «" + w0.ar + "»؟", options: wopts, answer: w0.w, word: w0.w, why: w0.w + " = " + w0.ar });
      }
    }

    /* 3) ترتيب جملة من الحوار */
    var ords = ss.filter(function (s) { var n = String(s.en).trim().split(/\s+/).length; return n >= 4 && n <= 8; });
    sh(ords);
    if (ords[0]) {
      quiz.push({ type: "order", answer: String(ords[0].en).trim(), why: ords[0].ar, word: "", q: "رتّب الكلمات عشان تعمل جملة صح" });
    }

    /* 4) مين قال الجملة */
    var spk = (st.speakers || []).slice(0, 4);
    if (spk.length > 1) {
      var who = ss.filter(function (s) { return s.sp && spk.indexOf(s.sp) > -1 && String(s.en).split(/\s+/).length <= 9; });
      sh(who);
      if (who[0]) {
        var opts2 = [who[0].sp];
        spk.forEach(function (p) { if (p !== who[0].sp && opts2.length < 3) { opts2.push(p); } });
        sh(opts2);
        quiz.push({ type: "mcq", q: 'مين قال «' + who[0].en + '»\u200F؟', options: opts2, answer: who[0].sp, word: "", why: "«" + who[0].en + "» = " + who[0].ar });
      }
    }

    if (!ex.length) { return null; }
    return { ex: ex, quiz: quiz, grammar: [] };
  }

  /* بنلفّ lessonOf: أي حوار مالوش درس، نولّدله واحد وندرجه على القصة نفسها */
  var orig = window.lessonOf;
  if (typeof orig === "function" && !orig.__hkdl) {
    var wrapped = function (id) {
      var l = null;
      try { l = orig(id); } catch (e) {}
      if (l) { return l; }
      try {
        var st = (window.STORIES || []).filter(function (x) { return x.id === id; })[0];
        if (isDlg(st)) {
          if (!st.lesson) { st.lesson = build(fullStory(st)); }
          return st.lesson || null;
        }
      } catch (e) {}
      return null;
    };
    wrapped.__hkdl = 1;
    window.lessonOf = wrapped;
  }
})();
