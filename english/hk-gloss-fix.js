/* ============================================================
   حكايات · hk-gloss-fix.js · v1
   معاني عربي للكلمات اللي محرّك المفردات كان بيسيبها بدون معنى
   (55 قصة). الكلمة اللي مش متأكد من معناها ما اتحطّتش خالص — قرار محمد:
   الكلمة تتشال أحسن ما تظهر بمعنى غلط.

   بيشتغل قبل hk-story-vocab.js (سكربت عادي مش defer).
   بيقرا/بيكتب: window.STORIES بس (في الذاكرة).
   ============================================================ */
(function () {
  "use strict";
  if (window.HKGlossFix && window.HKGlossFix.v >= 1) { return; }

  /* قصة → كلمة → معنى. الكلمة بتتحط بس لو القصة فيها الكلمة فعلاً
     ومكانش لها معنى قبل كده. */
  var G = {
    "b2-silkstockings": {"oppressive": "قاهر/خانق", "pittance": "أجر زهيد"},
    "c1-magi": {"tortoise": "سلحفاة", "esteem": "تقدير"},
    "c1-string": {"harness": "حزام/لجام الخيل"},
    "c1-gooseberries": {"esteem": "تقدير"},
    "c1-veto": {"esteem": "تقدير"},
    "c1-committee": {"appendices": "ملاحق"},
    "c1-translator": {"translator": "مترجم"},
    "c1-the-well": {"softened": "لانَ/خفّ", "drilling": "حفر", "rig": "جهاز حفر"},
    "c1-the-second-copy": {"schoolteacher": "مدرّس", "unmarked": "بلا علامات"},
    "c1-the-late-shift": {"unmarked": "بلا علامات", "tampered": "عُبث به", "weaving": "نسيج"},
    "c1-the-two-ledgers": {"repaid": "سُدِّد/أُعيد", "chalk": "طباشير"},
    "c1-the-night-ferry": {"fishermen": "صيادون"},
    "c1-the-quiet-room": {"cylinders": "أسطوانات", "tiled": "مبلَّط"},
    "c1-the-second-harvest": {"rebuilt": "أُعيد بناؤه"},
    "c2n-the-dead": {"caretaker": "بوّاب/قائم على المكان"},
    "c2-the-second-winter": {"wrapped": "ملفوف", "legible": "مقروء/واضح", "figs": "تين"},
    "c2-the-interpreter": {"eleventh": "الحادي عشر"},
    "c2-the-surveyor": {"irrigation": "ريّ", "fig": "تين"},
    "c2-the-second-language": {"unkindly": "بجفاء"},
    "c2-the-cut-page": {"preamble": "ديباجة/مقدمة", "archive": "أرشيف", "parish": "رعيّة", "erased": "مُحي/ممسوح"},
    "c2-the-variation": {"auditor": "مُدقّق حسابات"},
    "c2-the-gazetteer": {"administratively": "إدارياً", "dissolution": "حلّ/انتهاء", "arguable": "قابل للجدال"},
    "c2-the-sample": {"formality": "إجراء شكلي", "logged": "مُسجَّل", "reopen": "يُعاد فتحه"},
    "c2-the-night-audit": {"stub": "جُذاذة (بقية ورقة)"},
    "c2-the-old-machine": {"hundredths": "أجزاء من المئة", "unevenly": "بشكل غير متساوٍ"},
    "c2-the-harbour-master": {"twelfth": "الثاني عشر"},
    "c2-the-tax-notice": {"reluctantly": "على غير رغبة/بتردد", "archive": "أرشيف", "bound": "مُجلَّد"},
    "c2-the-night-water": {"commentary": "تعليق", "rewritten": "مُعاد كتابته"},
    "street-s2-a2-taxi": {"jammed": "متكدّس/واقف"},
    "street-s4-b2-interview": {"inbox": "صندوق الوارد"},
    "street-s5-c1-meeting": {"timeline": "جدول زمني", "stack": "كومة"},
    "street-s6-c2-football": {"clipped": "مقصوص", "conned": "مُخدوع/نُصب عليه", "robbed": "مُسلوب منه"},
    "street-b2-bank": {"app": "تطبيق"},
    "street-c1-videocall": {"pencilled": "مكتوب بالقلم الرصاص"},
    "street-c2-handover": {"unofficially": "بشكل غير رسمي"},
    "voa-moon-lander": {"center": "مركز"},
    "voa-jumping-frog": {"luckiest": "الأكثر حظاً", "higher": "أعلى"},
    "voa-whales-eat": {"largest": "الأكبر"},
    "voa-memory-exercise": {"impairment": "ضعف/خلل", "cognitive": "إدراكي/معرفي", "aerobic": "هوائي (تمارين)"},
    "voa-ransom-red-chief": {"candy": "حلوى"},
    "hk-hard-exam": {"skipped": "تخطّى"},
    "hk-strange-gift": {"eighteenth": "الثامن عشر"},
    "cl-after-twenty-years-b1": {"finest": "الأجود/الأفضل", "unlit": "غير مُضاء"},
    "cl-jumping-frog-a2": {"happiest": "الأسعد", "higher": "أعلى"},
    "cl-jumping-frog-b1": {"luckiest": "الأكثر حظاً"},
    "diary7": {"awkwardly": "بحرج"},
    "cupfinal": {"equaliser": "هدف التعادل"},
    "bk-a1-wallet": {"finishes": "ينهي", "biggest": "الأكبر", "touches": "لمسات"},
    "bk-a2-lastbus-wallet": {"brushes": "فُرَش/فرشاة", "nodded": "أومأ برأسه", "cried": "بكى"},
    "bk-b1-envelope-from-alexandria": {"travelling": "مسافر/يسافر", "disobeyed": "عصى", "dropped": "أسقط", "orderly": "منظّم", "quieter": "أهدأ", "wider": "أوسع", "nodded": "أومأ برأسه", "cried": "بكى"},
  };

  function apply() {
    var S = window.STORIES || [], added = 0, stories = 0;
    for (var k = 0; k < S.length; k++) {
      var st = S[k];
      if (!st || !st.id || !G[st.id]) { continue; }
      var text = "";
      (st.chapters || []).forEach(function (c) {
        (c.sentences || []).forEach(function (x) { text += " " + (x.en || ""); });
      });
      if (!text) { continue; }
      var map = G[st.id], n = 0;
      st.gloss = st.gloss || {};
      Object.keys(map).forEach(function (w) {
        if (st.gloss[w]) { return; }
        if (!new RegExp("\\b" + w.replace(/[^A-Za-z]/g, "") + "\\b", "i").test(text)) { return; }
        st.gloss[w] = map[w]; n++;
      });
      if (n) { added += n; stories++; }
    }
    try { window.__hkGlossFix = { words: added, stories: stories, table: Object.keys(G).length }; } catch (e) {}
  }

  window.HKGlossFix = { v: 1, apply: apply, count: Object.keys(G).length };
  apply();
})();
