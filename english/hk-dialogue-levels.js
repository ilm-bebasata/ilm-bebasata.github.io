/* ================================================================
   حكايات · تصحيح مستويات حوارات «الشارع» بعد تدقيق التعبيرات (CEFR)
   hk-dialogue-levels.js · v1.0 · ES5 · بدون مكتبات · بدون شبكة

   بيصلّح level و levelAr لـ 10 حوار من الـ26. النصوص نفسها ما اتلمستش.

   المعيار: صعوبة الحوار بتتقاس بالتعبيرات الاصطلاحية والأفعال المركبة
   اللي فيه (من قايمة key بتاعة كل حوار) + طول الجملة + شريط المفردات
   على Cambridge EVP. التعبيرات متقيّمة على EVP، والحوار مبيطلعش أكتر من
   مستوى واحد فوق شريط مفرداته.

   سطر الربط في index.html — بعد street.js وقبل أي حاجة بتقرا STREET:
   <script src="hk-dialogue-levels.js?v=1"></script>

   المستويات: A1 مبتدئ · A2 ما قبل المتوسط · B1 متوسط · B2 فوق المتوسط · C1 متقدم · C2 إتقان
   ================================================================ */
(function () {
  var MAP = {"street-b2-airport": "B1", "street-b2-bank": "B1", "street-b2-restaurant-complaint": "B1", "street-c1-raise": "B2", "street-c1-videocall": "B2", "street-c2-handover": "B2", "street-c2-mechanic": "C1", "street-s4-b2-interview": "B1", "street-s5-c1-meeting": "B2", "street-s6-c2-football": "B2"};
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
