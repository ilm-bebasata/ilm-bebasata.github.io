/* ================================================================
   حكايات · هدف المستوى والتقدم (v1)
   - كل مستوى بيوريك: خلّصت كام قصة من كام، وعرفت كام كلمة من كام.
   - لما المستوى يخلص (كل قصصه + نسبة الكلمات) بيتفتح اللي بعده تلقائيًا
     مع رسالة «خلصت A1 — المستوى اللي بعده فتح».
   - مفيش أي قفل جديد: بيعتمد على hk_unlocked_v1 اللي hk-levels-lock بيقراه.
   ================================================================ */
(function () {
  var ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var WORD_GOAL = 0.8;   /* ٨٠٪ من كلمات المستوى = «اتعلّمت» */
  var STORY_GOAL = 1;    /* كل القصص */

  function wordsOfLevel(code) {
    var out = [], V = window.VOCAB || {};
    (V[code] || []).forEach(function (p) { if (p && p[0]) out.push(String(p[0]).toLowerCase()); });
    return out;
  }
  function readSet() {
    var S = window.S || {};
    return { read: S.read || {}, pos: S.pos || {}, words: S.words || {} };
  }
  function stat(code) {
    var S = readSet();
    var stories = (window.STORIES || []).filter(function (s) { return s.level === code && !s.imported && s.kind !== "dialogue" && !s.isBook && !s.book; });
    /* الكتب اللي في المستوى بتتحسب في رقم الكارت (المستخدم بيعدّ اللي شايفه في المكتبة)،
       بس مش في التقدّم — التقدّم على القصص بس. */
    var books = (window.STORIES || []).filter(function (s) { return s.level === code && !s.imported && (s.isBook || s.book); }).length;
    var read = stories.filter(function (s) { return S.read[s.id] || (S.pos[s.id] || 0) > 0; }).length;
    var words = wordsOfLevel(code);
    var known = 0;
    for (var i = 0; i < words.length; i++) if (S.words[words[i]]) known++;
    return {
      code: code,
      stories: stories.length,
      books: books,
      total: stories.length + books,
      read: read,
      words: words.length,
      known: known,
      storyDone: stories.length > 0 && read >= Math.ceil(stories.length * STORY_GOAL),
      wordDone: words.length > 0 && known >= Math.ceil(words.length * WORD_GOAL),
      pct: words.length ? Math.round(known / words.length * 100) : 0
    };
  }
  function complete(code) {
    var s = stat(code);
    return s.storyDone && s.wordDone;
  }
  function unlockNext(code) {
    var i = ORDER.indexOf(code);
    if (i < 0 || i >= ORDER.length - 1) return;
    var next = ORDER[i + 1];
    var cur = null;
    try { cur = String(localStorage.getItem("hk_unlocked_v1") || "").toUpperCase(); } catch (e) {}
    var curI = ORDER.indexOf(cur);
    if (curI >= i + 1) return;                 /* مفتوح أصلاً */
    try { localStorage.setItem("hk_unlocked_v1", next); } catch (e) {}
    var flag = "hk_lvl_done_" + code;
    var shown = false;
    try { shown = localStorage.getItem(flag) === "1"; } catch (e) {}
    if (!shown) {
      try { localStorage.setItem(flag, "1"); } catch (e) {}
      try {
        if (typeof window.toast === "function") {
          window.toast("خلصت " + code + " — المستوى اللي بعده فتح: " + next + " 🎉");
        }
      } catch (e) {}
    }
    try { if (typeof window.renderLevels === "function") window.renderLevels(); } catch (e) {}
  }
  function checkAll() {
    for (var i = 0; i < ORDER.length - 1; i++) {
      if (complete(ORDER[i])) unlockNext(ORDER[i]);
    }
  }
  /* سطر التقدم جوه كارت كل مستوى */
  var rerenderAt = 0, depth = 0;
  function decorate() {
    var box = document.getElementById("levelsList") || document.querySelector("#s-levels .levels, #s-levels");
    if (!box) return;
    var cards = box.querySelectorAll(".card.lvl");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var badge = card.querySelector(".badge");
      var code = badge ? (badge.textContent || "").trim().toUpperCase() : "";
      if (ORDER.indexOf(code) < 0) continue;
      var s = stat(code);
      var line = card.querySelector(".hk-goal-line");
      if (!line) {
        line = document.createElement("div");
        line.className = "lvlmeta hk-goal-line";
        var meta = card.querySelector(".lvlmeta");
        if (meta && meta.parentNode) meta.parentNode.insertBefore(line, meta.nextSibling);
        else card.appendChild(line);
      }
      /* رقم القصص اللي فوق بيتحسب وقت الرسم وممكن يبقى قديم (الكارت بيترسم قبل ما كل
         القصص توصل) — نطابقه مع القائمة الحقيقية، ولو مختلف نعيد الرسم مرة واحدة */
      var p = card.querySelector("p");
      if (p && p.textContent.indexOf(String(s.total)) < 0 && depth < 2) {
        var now = new Date().getTime();
        if (now - rerenderAt > 8000 && typeof window.renderLevels === "function") {
          rerenderAt = now;
          depth++;
          try { window.renderLevels(); } catch (e) {}
          decorate();
          depth--;
          return;
        }
      }
      var nEl = card.querySelector(".lvl-n");
      if (nEl) nEl.textContent = "· " + s.total + " قصة";
      else {
        /* كارت اتبنى من ريندرر تاني (من غير span) — نصلّح رقمه من نفس المصدر */
        var pEl = card.querySelector("p");
        if (pEl) {
          var parts = (pEl.textContent || "").split(" · ");
          if (parts.length >= 2) {
            var cnt = s.total + " " + (s.total === 1 ? "قصة" : (s.total === 2 ? "قصتين" : "قصة"));
            if (parts[parts.length - 1].replace(/\s+/g, " ").trim() !== cnt) {
              parts[parts.length - 1] = cnt;
              pEl.textContent = parts.join(" · ");
            }
          }
        }
      }
      line.textContent = "خلصت " + s.read + " من " + s.stories + " قصة · " + s.known + " من " + s.words + " كلمة";
      if (s.storyDone && s.wordDone && !card.querySelector(".hk-goal-done")) {
        var d = document.createElement("div");
        d.className = "hk-goal-done";
        d.style.cssText = "font-size:12px;font-weight:800;color:#58CC02;margin-top:4px";
        d.textContent = "خلصت المستوى ✓";
        card.appendChild(d);
      }
    }
  }
  function boot() {
    checkAll();
    decorate();
    setInterval(function () { try { checkAll(); decorate(); } catch (e) {} }, 4000);
  }
  window.HKLevelGoal = { stat: stat, complete: complete, checkAll: checkAll, WORD_GOAL: WORD_GOAL };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
