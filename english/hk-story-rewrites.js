/* ============================================================
   حكايات · hk-story-rewrites.js · v1
   إعادة كتابة جُمل في قصص كانت مفرداتها أقل من 5 كلمات (كلهم B1 وطالع).
   القاعدة اللي بنشتغل عليها (قرار محمد 24/12): كلمة الدرس لازم تكون على مستوى
   القصة أو أعلى، ومش من أشهر 2000 كلمة إنجليزي.

   الملف ده بيبدّل جملة بجملة (إنجليزي + الترجمة العربية مع بعض، عشان الترجمة
   تفضل مطابقة)، وبيضيف معنى عربي للكلمة الجديدة في `gloss` بتاع القصة عشان
   محرّك اختيار المفردات (hk-story-vocab.js) يقدر يختارها.

   بيشتغل قبل hk-story-vocab.js (سكربت عادي مش defer).
   بيقرا/بيكتب: window.STORIES بس (في الذاكرة، مفيش تخزين).
   ============================================================ */
(function () {
  "use strict";
  if (window.HKStoryRewrites && window.HKStoryRewrites.v >= 1) { return; }

  var P = {
    /* ---------- The Exam She Failed (B1) ---------- */
    "exam": {
      s: [
        ["She had studied for months, and she felt terrible.",
         "She had studied for months, and the disappointment was heavy.",
         "كانت قد درست لأشهر، وكانت خيبة الأمل ثقيلة."],
        ["She decided to change the way she studied.",
         "She decided to change her revision plan.",
         "قررت أن تغيّر خطة المراجعة."],
        ["She wrote for two hours and left the hall before the others.",
         "She wrote for two hours and left the hall before the other candidates.",
         "كتبت لمدة ساعتين وخرجت من القاعة قبل بقية المتقدمين."],
        ["She had passed with a high mark.",
         "She had passed with a high mark, and the certificate came a month later.",
         "كانت قد نجحت بدرجة عالية، ووصلت الشهادة بعد شهر."]
      ],
      g: { "memorised": "حفظ", "disappointment": "خيبة أمل", "revision": "مراجعة", "candidates": "متقدمون", "certificate": "شهادة" }
    },

    /* ---------- The Night Shift (B1) ---------- */
    "nightshift": {
      s: [
        ["Sherif had worked in the same factory for six years, and he knew every machine on the floor.",
         "Sherif had worked in the same factory for six years, and he knew every piece of machinery on the floor.",
         "كان شريف قد عمل في نفس المصنع ست سنوات، وكان يعرف كل قطعة من الآلات في الصالة."],
        ["The night shift meant fewer workers, less help, and nobody to ask when something went wrong.",
         "The night shift meant fewer workers, less help, and nobody to ask when there was a breakdown.",
         "كانت الوردية الليلية تعني عمالاً أقل، ومساعدة أقل، ولا أحد تسأله عند حدوث عطل."],
        ["He pulled it out, cleaned the wheels, and the machine started again after a few seconds.",
         "He pulled it out, cleaned the wheels, and after a quick inspection the machine started again.",
         "أخرجه ونظّف العجلات، وبعد فحص سريع عملت الآلة مرة أخرى."],
        ["That night, Sherif wrote a short list of checks for every hour of the shift.",
         "That night, Sherif wrote a short maintenance list for every hour of the shift.",
         "تلك الليلة كتب شريف قائمة صيانة قصيرة لكل ساعة من الوردية."],
        ["The manager gave him a new job, teaching the other workers how to check the machines.",
         "The manager gave him a new job, teaching the other workers how to check the machines, and paid him for two hours of overtime every week.",
         "أعطاه المدير عملاً جديداً: أن يعلّم العمال الآخرين كيف يفحصون الآلات، ودفع له أجر ساعتين إضافيتين كل أسبوع."]
      ],
      g: { "machinery": "آلات", "breakdown": "عطل", "inspection": "فحص", "maintenance": "صيانة", "overtime": "عمل إضافي" }
    },

    /* ---------- The First Year (B1) ---------- */
    "smallbusiness": {
      s: [
        ["He began to write every job and every price in a notebook, so he could see where the money went.",
         "He began to write every job and every price in a ledger, so he could see where the money went.",
         "بدأ يكتب كل عمل وكل سعر في دفتر حسابات، حتى يرى أين تذهب النقود."],
        ["He decided to sell used bicycles as well, which meant buying broken ones and making them safe again.",
         "He decided to sell used bicycles as well, which meant buying broken ones from a supplier and making them safe again.",
         "قرر أن يبيع دراجات مستعملة أيضاً، وكان هذا يعني شراء التالفة من مورّد وإعادة تأمينها."],
        ["The notebook is now a computer file, which shows every bicycle, every price and every customer.",
         "The ledger is now a computer file, which shows every bicycle, every price, every customer and every invoice.",
         "دفتر الحسابات الآن ملف على الحاسوب، يُظهر كل دراجة وكل سعر وكل عميل وكل فاتورة."],
        ["Mostafa explained the plan, and his father, who never trusted new ideas, offered to help with the rent.",
         "Mostafa explained the plan, and his father, who never trusted new ideas, offered a partnership: he would pay the rent for six months.",
         "شرح مصطفى الخطة، فعرض أبوه — الذي لم يثق يوماً بالأفكار الجديدة — شراكة: أن يدفع الإيجار ستة أشهر."],
        ["He still does not earn a lot of money, but he pays his own rent and saves something every month.",
         "He still does not earn a lot of money, but he keeps the overheads low, pays his own rent and saves something every month.",
         "ما زال لا يكسب كثيراً، لكنه يُبقي المصاريف الثابتة منخفضة، ويدفع إيجاره، ويوفّر شيئاً كل شهر."]
      ],
      g: { "ledger": "دفتر حسابات", "overheads": "مصاريف ثابتة", "supplier": "مورّد", "partnership": "شراكة", "invoice": "فاتورة" }
    },

    /* ---------- A Difficult Decision (B1) ---------- */
    "offer": {
      s: [
        ["They offer him a job with three times his salary and a flat near the sea.",
         "They offer him a job with three times his salary, a flat near the sea, and ask him to relocate in September.",
         "يعرضون عليه عملاً براتب ثلاثة أضعاف راتبه، وشقة قريبة من البحر، ويطلبون منه أن ينتقل للعمل هناك في سبتمبر."],
        ["The shop does not make much money, but the people of the street know him.",
         "The shop does not make much money, but the whole neighbourhood knows him.",
         "المتجر لا يكسب كثيراً، لكن الحي كله يعرفه."],
        ["Tamer smiles and decides. He writes a short letter, thanks the company, and says no.",
         "Tamer smiles and decides. He writes a short letter, thanks the company, and refuses the promotion.",
         "يبتسم تامر ويقرر. يكتب رسالة قصيرة، يشكر الشركة، ويرفض الترقية."],
        ["His wife helps him, and his daughter draws a new sign with her own hands.",
         "His wife helps him, his daughter draws a new sign with her own hands, and the loyalty of the street keeps the shop alive.",
         "تساعده زوجته، وترسم ابنته لافتة جديدة بيدها، ووفاء أهل الشارع يُبقي المتجر حياً."],
        ["\"I want the money,\" he says. \"But I do not want to be a stranger in my own life.\"",
         "\"I want the money,\" he says. \"But I do not want to lose the stability of this street.\"",
         "«أريد المال»، يقول. «لكني لا أريد أن أفقد استقرار هذا الشارع.»"]
      ],
      g: { "relocate": "ينتقل", "neighbourhood": "حي", "promotion": "ترقية", "loyalty": "وفاء", "stability": "استقرار" }
    },

    /* ---------- The Ransom of Red Chief (B1) ---------- */
    "voa-ransom-red-chief": {
      s: [
        ["So we decided to take the only child of a rich man named Ebenezer Dorset.",
         "So we decided to kidnap the only child of a rich man named Ebenezer Dorset.",
         "فقررنا أن نختطف الابن الوحيد لرجل غني اسمه إبنيزر دورست."],
        ["The boy was ten years old, with red hair and a loud voice.",
         "The boy was ten years old, with red hair, a loud voice and a talent for mischief.",
         "كان الولد في العاشرة، أحمر الشعر، عالي الصوت، وله موهبة في الشغب."],
        ["I wrote a letter to the father and asked for two thousand dollars.",
         "I wrote a letter to the father and asked for a ransom of two thousand dollars.",
         "كتبت رسالة إلى الأب وطلبت فدية ألفي دولار."],
        ["By the second day, Bill could not sleep, because the boy never stopped talking.",
         "By the second day, Bill could not sleep, because the boy never stopped talking and was too stubborn to be quiet.",
         "بحلول اليوم الثاني لم يستطع بيل النوم، لأن الولد لم يتوقف عن الكلام وكان عنيداً أكثر من أن يسكت."],
        ["We needed the money for a land deal in Illinois, and we had only six hundred.",
         "We needed the money for a land deal in Illinois, and we had only six hundred, so we were ready to make a bargain with anyone.",
         "كنا نحتاج المال لصفقة أرض في إلينوي، ولم يكن معنا إلا ستمئة، فكنا مستعدين لعقد صفقة مع أي أحد."]
      ],
      g: { "ransom": "فدية", "kidnap": "يختطف", "mischief": "شغب", "stubborn": "عنيد", "bargain": "صفقة" }
    },

    /* ---------- A Bag of Clothes (B1) ---------- */
    "diary6": {
      s: [
        ["At school the playground is freezing, and the wind comes through every window in the building.",
         "At school the corridor is freezing, and the wind comes through every window in the building.",
         "في المدرسة يكون الممر متجمداً من البرد، والريح تدخل من كل نافذة في المبنى."],
        ["I walk around the classroom and look at the coats on the chairs, one by one.",
         "I walk around the classroom and look at the coats on the chairs, one by one, searching for one identical to mine.",
         "أدور في الفصل وأنظر إلى المعاطف على الكراسي واحداً واحداً، باحثاً عن معطف مطابق لمعطفي."],
        ["He says it is his coat, and he says it with a completely straight face.",
         "He says it is his coat, and he says it with a completely straight face, which I find suspicious.",
         "يقول إنه معطفه، ويقولها بوجه مستقيم تماماً، وهذا يبدو لي مريباً."],
        ["On Thursday the lost-and-found box gives me a hat, a glove and a very old sock.",
         "On Thursday I rummage in the lost-and-found box and find a hat, a glove and a very old sock.",
         "يوم الخميس أبحث في صندوق المفقودات وأجد قبعة وقفازاً وجورباً قديماً جداً."],
        ["Karim says I look like a bag of clothes again, and this time I do not answer.",
         "Karim says I look like a bag of clothes again, and this time I do not insult him back.",
         "يقول كريم إنني أشبه كيس ملابس مرة أخرى، وهذه المرة لا أرد عليه بالإهانة."]
      ],
      g: { "rummage": "يقلّب", "identical": "مطابق", "suspicious": "مريب", "corridor": "ممر", "insult": "يُهين" }
    }
  };

  function apply() {
    var S = window.STORIES || [];
    var ids = Object.keys(P), done = 0, missed = [];
    for (var k = 0; k < ids.length; k++) {
      var id = ids[k];
      var st = null;
      for (var i = 0; i < S.length; i++) { if (S[i] && S[i].id === id) { st = S[i]; break; } }
      if (!st) { missed.push(id); continue; }
      var map = {};
      var list = P[id].s || [];
      for (var j = 0; j < list.length; j++) { map[String(list[j][0]).trim()] = list[j]; }
      var hit = 0;
      (st.chapters || []).forEach(function (c) {
        (c.sentences || []).forEach(function (x) {
          var m = map[String(x.en || "").trim()];
          if (!m) { return; }
          x.en = m[1];
          if (m[2]) { x.ar = m[2]; }
          hit++;
        });
      });
      st.gloss = st.gloss || {};
      var g = P[id].g || {};
      Object.keys(g).forEach(function (w) { if (!st.gloss[w]) { st.gloss[w] = g[w]; } });
      if (hit) { done++; } else { missed.push(id + "(0)"); }
    }
    try { window.__hkRewrites = { stories: done, missed: missed }; } catch (e) {}
  }

  window.HKStoryRewrites = { v: 1, apply: apply, count: Object.keys(P).length };
  apply();
})();
