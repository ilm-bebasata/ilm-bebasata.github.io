/* ============================================================================
   حكايات · hk-streak.js · v3 — ملف ميت (قرار محمد، ٢٣ ديسمبر: مفيش عدّاد أيام)
   الشريط والكارت والشيب بتوع السلسلة اتشالوا خلاص من الرئيسية، والملف ده
   بقى واجهة فاضية بس: بيعرضش أي حاجة وبيعملش أي عدّ.
   سايبناه موجود عشان أي كود قديم بينادي HKSTREAK.mark() مايقعش.
   ========================================================================== */
(function () {
  "use strict";
  if (window.HKSTREAK && window.HKSTREAK.v === 3) { return; }
  var noop = function () {};
  window.HKSTREAK = { v: 3, mark: noop, paint: noop, n: function () { return 0; },
    longest: function () { return 0; }, days: function () { return []; }, off: true };
  /* لو أي نسخة قديمة من الـHTML لسه بتحمّل الملف، نمسح أي شريط/كارت اترسم قبل كده */
  try {
    ["hkstStrip", "hkstChip", "hkstCard"].forEach(function (id) {
      var e = document.getElementById(id); if (e && e.parentNode) { e.parentNode.removeChild(e); }
    });
  } catch (e) {}
})();
