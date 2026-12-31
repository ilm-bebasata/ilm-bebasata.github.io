/* ============ كويز لكل قصة ============
   قصص كتير (المولّدة والمستوردة) كان lesson.quiz فيها فاضي، فزرار «كويز القصة»
   كان بيرمي الطالب على شاشة المستويات. هنا بنبني الكويز من نص القصة نفسها،
   مرة واحدة، وبيفضل محفوظ على القصة في الجلسة.
   قواعد صارمة: الجملة لازم تكون كاملة (علامة ترقيم + 5 كلمات على الأقل)
   والكلمة المستهدفة لازم تكون ليها معنى في القصة. */
(function () {
  var STOP = {};
  ("the a an and or but if so to of in on at by for with from as is are was were be been being am do does did " +
   "have has had i you he she it we they me him her us them my your his its our their this that these those there " +
   "here not no yes very just then than when what which who whom whose how why where all any some more most other " +
   "into over under about after before again also because while would could should can will shall may might must " +
   "one two said says say went came come get got make made take took give gave know knew think thought").split(/\s+/)
    .forEach(function (w) { if (w) STOP[w] = 1; });

  function complete(s, isDlg, minW) {
    if (!s) return false;
    /* سطور الحوار مش جمل مكتوبة: أغلبها من غير نقطة في الآخر، وكانت بتتشال كلها
       فالحوارات تفضل من غير كويز. في الحوار بنقبل السطر لو 4 كلمات أو أكتر،
       ولو الحوار كله سطوره قصيرة بننزل لـ3 كلمات بدل ما يفضل من غير كويز. */
    var need = minW || (isDlg ? 4 : 5);
    if (!isDlg && !/[.!?]["'\u201d\u2019)\]]?$/.test(s)) return false;
    if ((s.match(/[A-Za-z']+/g) || []).length < need) return false;
    if (s.indexOf("___") >= 0) return false;
    return true;
  }
  function sentencesOf(st) {
    var out = [];
    (st.chapters || []).forEach(function (c) {
      (c.sentences || []).forEach(function (s) { if (s && s.en) out.push(String(s.en).replace(/\s+/g, " ").trim()); });
    });
    return out;
  }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function build(st) {
    var les = st.lesson;
    if (!les) return null;
    var isDlg = (st.kind === "dialogue");
    var all = sentencesOf(st);
    var full = all.filter(function (s) { return complete(s, isDlg); });
    if (isDlg && full.length < 3) { full = all.filter(function (s) { return complete(s, true, 3); }); }
    if (full.length < (isDlg ? 3 : 4)) return null;
    var gloss = st.gloss || {};
    var pool = Object.keys(gloss).filter(function (w) { return w && w.indexOf(" ") < 0 && w.length >= 4; });
    var keyW = (st.key || []).map(function (k) { return k && k.w; }).filter(Boolean);
    pool = pool.concat(keyW.filter(function (w) { return pool.indexOf(w) < 0; }));
    var quiz = [];
    var used = {};
    /* 4 أسئلة معنى من جمل كاملة، موزّعة على القصة */
    for (var step = 0; step < 4 && quiz.length < 4; step++) {
      var idx = Math.floor(step * full.length / 4);
      for (var tries = 0; tries < full.length && quiz.length <= step; tries++) {
        var s = full[(idx + tries) % full.length];
        if (!s || used[s]) continue;
        var cands = (s.match(/[A-Za-z']{4,}/g) || []).filter(function (w) {
          var k = w.toLowerCase();
          return !STOP[k] && gloss[k] && pool.indexOf(k) >= 0;
        });
        if (!cands.length) continue;
        var w0 = cands[Math.floor(cands.length / 2)].toLowerCase();
        var others = pool.filter(function (w) { return w !== w0 && !new RegExp("\\b" + w + "\\b", "i").test(s); });
        if (others.length < 2) continue;
        shuffle(others);
        var opts = shuffle([w0, others[0], others[1]]);
        used[s] = 1;
        quiz.push({
          type: "mcq",
          q: s.replace(new RegExp("\\b" + w0 + "\\b", "i"), "___"),
          options: opts,
          answer: opts.indexOf(w0),
          word: w0,
          why: w0 + " = " + gloss[w0]
        });
        break;
      }
    }
    /* سؤال ترتيب من جملة كاملة قصيرة */
    var ord = full.filter(function (s) {
      var n = (s.match(/[A-Za-z']+/g) || []).length;
      return n >= 5 && n <= 10 && !used[s];
    })[0];
    if (ord) {
      var ans = ord.replace(/[.!?]+$/, "");
      quiz.push({ type: "order", words: shuffle(ans.split(/\s+/)), answer: ans, why: "الترتيب الصح: " + ans });
    }
    return quiz.length >= 3 ? quiz : null;
  }

  function run() {
    var list = (typeof STORIES !== "undefined") ? STORIES : [];
    var filled = 0, failed = [];
    list.forEach(function (st) {
      try {
        if (!st || !st.lesson) return;
        if (st.lesson.quiz && st.lesson.quiz.length) return;
        var q = build(st);
        if (q) { st.lesson.quiz = q; filled++; }
        else { failed.push(st.id); }
      } catch (e) {}
    });
    try { window.__hkQuizFill = { filled: filled, failed: failed.length, failedIds: failed.slice(0, 40) }; } catch (e) {}
    if (failed.length) { try { console.warn("HK_QUIZ_FILL: " + failed.length + " stories without a quiz", failed.slice(0, 20)); } catch (e) {} }
  }
  window.hkQuizFor = function (id) {
    var st = (typeof STORIES !== "undefined") ? STORIES.filter(function (x) { return x.id === id; })[0] : null;
    return st && st.lesson && st.lesson.quiz && st.lesson.quiz.length ? st.lesson.quiz : null;
  };
  /* القصص بتتحمّل على دفعات (hk-story-loader) — أول تشغيل بيحصل قبل ما الدفعات
     توصل، فقصص كتير كانت بتفضل من غير كويز. بنعيد التشغيل لما الدفعات تخلص
     ولما القصص تزيد، وrun نفسها بتتخطى أي قصة عندها كويز بالفعل. */
  var lastCount = -1, tries = 0;
  function runWhenReady() {
    run();
    var n = (typeof STORIES !== "undefined") ? STORIES.length : 0;
    tries++;
    if (n !== lastCount && tries < 40) { lastCount = n; setTimeout(runWhenReady, 900); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(runWhenReady, 60); });
  else setTimeout(runWhenReady, 60);
  try { document.addEventListener("hk-stories-loaded", function () { setTimeout(run, 80); }); } catch (e) {}
})();
