/* ================================================================
   حكايات · تصحيح مستويات حوارات «الشارع» بعد تدقيق التعبيرات (CEFR)
   hk-dialogue-levels.js · v1.0 · ES5 · بدون مكتبات · بدون شبكة

   ما بقاش فيه أي تخفيض: كل الحوارات الـ26 بمستواها المعلن.
   (حوارات المطار والبنك والتسليم ومكالمة الفيديو أُغنيت في المرحلة الخامسة فحُذفت تخفيضاتها.)

   المعيار: صعوبة الحوار بتتقاس بالتعبيرات الاصطلاحية والأفعال المركبة
   اللي فيه (من قايمة key بتاعة كل حوار) + طول الجملة + شريط المفردات
   على Cambridge EVP. التعبيرات متقيّمة على EVP، والحوار مبيطلعش أكتر من
   مستوى واحد فوق شريط مفرداته.

   سطر الربط في index.html — بعد street.js وقبل أي حاجة بتقرا STREET:
   <script src="hk-dialogue-levels.js?v=1"></script>

   المستويات: A1 مبتدئ · A2 ما قبل المتوسط · B1 متوسط · B2 فوق المتوسط · C1 متقدم · C2 إتقان
   ================================================================ */
(function () {
  var MAP = {};
  var AR = {A1:"مبتدئ",A2:"ما قبل المتوسط",B1:"متوسط",B2:"فوق المتوسط",C1:"متقدم",C2:"إتقان"};
  function fix(list) {
    if (!list || !list.length) return 0;
    var n = 0, i, it, lv;
    for (i = 0; i < list.length; i++) {
      it = list[i];
      if (!it || !it.id) continue;
      lv = MAP[it.id];
      if (!lv) continue;
      it.level = lv;
      it.levelAr = AR[lv] || it.levelAr;
      n++;
    }
    return n;
  }
  var done = 0;
  if (typeof STREET !== "undefined") done += fix(STREET);
  if (typeof window !== "undefined") {
    if (window.STREET && window.STREET !== (typeof STREET !== "undefined" ? STREET : null)) done += fix(window.STREET);
    window.hkDialogueLevels = { map: MAP, applied: done };
  }
})();
