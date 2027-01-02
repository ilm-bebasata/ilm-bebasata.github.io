/* ================================================================
   حكايات · تصحيح مستويات القصص بعد تدقيق CEFR
   hk-story-levels.js · v1.0 · ES5 · بدون مكتبات · بدون شبكة

   بيصلّح level و levelAr لـ 10 قصة نصّها مقاس بمعيار CEFR أقل من المستوى
   اللي هي فيه. النصوص نفسها ما اتلمستش — التصنيف بس.

   سطر الربط: آخر حاجة قبل </body> في index.html (بعد كل ملفات القصص):
   <script src="hk-story-levels.js?v=1"></script>

   المستويات: A1 مبتدئ · A2 ما قبل المتوسط · B1 متوسط · B2 فوق المتوسط · C1 متقدم · C2 إتقان
   ================================================================ */
(function () {
  var MAP = {"bk-b1-envelope-from-alexandria": "B1", "broken": "A2", "c1-monkeyspaw": "B2", "c1-regret": "B2", "diary10": "C1", "diary9": "B2", "phone": "A2", "plans": "A2", "power": "A2", "train": "A2", "voa-world-cup-surprise": "A2", "voa-robot-cow": "A2", "street-s2-a2-taxi": "B1", "bk-a1-wallet": "A2"};
  var AR = {A1:"مبتدئ",A2:"ما قبل المتوسط",B1:"متوسط",B2:"فوق المتوسط",C1:"متقدم",C2:"إتقان"};
  function fix(list) {
    if (!list || !list.length) return;
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      if (!s || !s.id) continue;
      var lv = MAP[s.id];
      if (lv) { s.level = lv; s.levelAr = AR[lv] || s.levelAr; }
    }
  }
  function run() {
    var names = ["STORIES","STORIES_A1_CORE","STORIES_A1_NEW","STORIES_A2B1_NEW","STORIES_DIARY",
                 "STORIES_B2","STORIES_VOA_BATCH1","STORIES_ORIGINAL_BATCH1","STORIES_CLASSICS_BATCH1",
                 "STORIES_VOA","BOOKS_A1","BOOKS_A2","BOOKS_B1"];
    for (var i = 0; i < names.length; i++) {
      try { if (window[names[i]]) fix(window[names[i]]); } catch (e) {}
    }
  }
  run();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  if (window.addEventListener) window.addEventListener("load", run);
  setTimeout(run, 0);
  setTimeout(run, 400);
  window.hkStoryLevels = MAP;
})();
