/* ============================================================================
   حكايات · hk-rule-color.js · v1
   لون مميز للقاعدة (طلب محمد، 30 ديسمبر): صندوق «القاعدة» في مقدمة الدرس
   وكمان الشرح اللي بيطلع بعد الإجابة في التمارين والكويز — بنفس اللون
   الذهبي/الآمبر، عشان الطالب يربط الشرح بالقاعدة. مفيش أي لون تاني بيتغير.
   ES5 · ستايل بس · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  "use strict";
  if (document.getElementById("hkRuleCSS")) { return; }
  var CSS = [
    /* 1) صندوق القاعدة في المقدمة */
    '#introBody .card.gram{background:linear-gradient(180deg,rgba(255,183,77,.14),rgba(255,183,77,.05))!important;' +
      'border:1px solid rgba(255,183,77,.45)!important;border-radius:16px!important;padding:14px!important;margin:0 0 10px!important}',
    '#introBody .card.gram::before{content:"📐 القاعدة";display:inline-block;' +
      'font:800 11.5px/1 Cairo,system-ui,sans-serif;color:#FFC46B;background:rgba(255,183,77,.16);' +
      'border:1px solid rgba(255,183,77,.45);border-radius:999px;padding:4px 10px;margin:0 0 8px}',
    '#introBody .card.gram .gt,#introBody .card.gram .gb{direction:rtl!important;unicode-bidi:isolate!important;text-align:right!important}',
    '#introBody .card.gram .gt{color:#FFD79A!important;font-weight:900!important}',
    '#introBody .card.gram .gb{color:#F6E7CE!important}',
    '#introBody .card.gram .hkg-ar{display:inline;direction:rtl;unicode-bidi:isolate}',
    /* المصطلح الإنجليزي شيب صغير atomic جوه السطر العربي: الترتيب بيفضل زي ما هو
       ومفيش تفكيك للجملة لسطور مقطوعة */
    '#introBody .card.gram .hkg-en{display:inline-block;direction:ltr;unicode-bidi:isolate;text-align:left;' +
      'font:800 12.5px/1.45 Nunito,Cairo,system-ui,sans-serif;color:#FFE3B0;background:rgba(255,183,77,.12);' +
      'border:1px solid rgba(255,183,77,.35);border-radius:8px;padding:1px 7px;margin:0 2px;vertical-align:middle}',
    /* 2) الشرح بعد الإجابة في التمارين والكويز — نفس اللون */
    '#fb.on{background:rgba(255,183,77,.13)!important;border:1px solid rgba(255,183,77,.45)!important;' +
      'border-inline-start:4px solid #FFB74D!important;color:#FFE9C9!important;border-radius:14px!important}',
    '#fb.on.good,#fb.on.bad{color:#FFE9C9!important}'
  ].join("\n");
  var st = document.createElement("style");
  st.id = "hkRuleCSS";
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);
})();
