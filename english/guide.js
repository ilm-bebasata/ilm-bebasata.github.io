/* =====================================================================
   حكايات · الدليل: «إزاي تستفيد أكتر»
   guide.js · v1.0.0 · ملف واحد مستقل (ES5، من غير مكتبات، من غير شبكة)
   ---------------------------------------------------------------------
   بيعمل إيه:
   1) شاشة أول مرة بعد اختيار اللغة: الطريقة الصح في ٦ خطوات، كل خطوة
      فيها سببها واسم الزرار اللي في التطبيق بالحرف.
   2) كارت خطة اليوم (١٥–٢٠ دقيقة) + زرار «ابدأ دلوقتي» بيفتح أول خطوة.
   3) شاشة «الدليل» دائمة من الرئيسية ومن «عن التطبيق»: الطريقة + ٥ قواعد.
   4) مفتاح hk_guide_v1: بعد ما يتقرا الشاشة الأولى مش بترجع تاني.
   5) بيحترم hk_lang_v1 (عربي افتراضي، إنجليزي لو 'en').

   مفاتيح التخزين: hk_guide_v1 · hk_lang_v1 (قراءة بس)
   ثيم غامق · RTL · موبايل أولًا · ES5
   ===================================================================== */
(function () {
  "use strict";

  var VERSION = "1.0.0";
  var K_GUIDE = "hk_guide_v1";
  var K_LANG = "hk_lang_v1";

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------------- اللغة ---------------- */
  function lang() {
    var v = String(lsGet(K_LANG) || "").toLowerCase();
    if (v.indexOf("en") === 0 || v.indexOf("\"en\"") > -1 || v.indexOf(":en") > -1) return "en";
    if (v.indexOf("ar") === 0) return "ar";
    try { if (document.body.classList.contains("hk-en")) return "en"; } catch (e) {}
    return "ar";
  }
  function L() { return T[lang()] || T.ar; }
  function isEn() { return lang() === "en"; }

  /* ---------------- النصوص ---------------- */
  var T = {
    ar: {
      dir: "rtl", lang: "ar",
      brand: "حكايات · علم ببساطة",
      close: "اقفل الدليل",
      title: "إزاي تستفيد أكتر",
      sub: "التطبيق فيه قصص وصوت وكلمات ومراجعة وكتابة. الطريقة اللي تحت بتخلّي كل حاجة تشتغل مع بعض: سمع وقراءة وكلام وكتابة، مش قراءة بس.",
      ruleLbl: "القاعدة اللي بتفرق",
      rule: "لو قريت الأول وفهمت، السمع بيبقى سهل وبلا فايدة: بتفهم من دماغك مش من ودنك.",
      stepsTtl: "الطريقة في 6 خطوات",
      whyLbl: "ليه؟",
      planTtl: "خطة اليوم · 15 لـ 20 دقيقة",
      planSub: "15 لـ 20 دقيقة كل يوم أحسن من ساعتين مرة في الأسبوع.",
      planNote: "نفس الفصل مرتين في يومين مختلفين أحسن من 3 فصول جدد مرة واحدة.",
      start: "ابدأ دلوقتي",
      done: "تمام، فهمت · كمّل",
      back: "رجوع",
      guideTtl: "الدليل",
      guideSub: "الطريقة كاملة + 5 قواعد بتفرق فعلاً.",
      rulesTtl: "5 قواعد بتفرق",
      homeLink: "الدليل · إزاي تستفيد أكتر",
      toastStep: "دوس «اسمع الأول» اللي فوق النص",
      toastIntro: "خلّص «ابدأ التمارين» لحد الفصل، وبعدها دوس «اسمع الأول»",
      toastPick: "اختار مستوى وافتح قصة، وبعدها دوس «اسمع الأول»",
      startAria: "ابدأ أول خطوة",
      steps: [
        {
          t: "اسمع الفصل مرة من غير ما تبص للنص",
          d: "افتح القصة. لو ظهرت مقدمة الدرس دوس «ابدأ التمارين» لحد ما توصل للفصل. وفي شاشة القراءة دوس «اسمع الأول» اللي فوق النص، وبعدها «▶ اتكلم» وسيب الموبايل من إيدك (أو غمض عينك) لحد آخر الفصل.",
          b: ["ابدأ التمارين", "اسمع الأول", "▶ اتكلم"],
          w: "مش مطلوب تفهم كل حاجة. دي تمرين ودن: بتعوّد دماغك على الصوت قبل أي حاجة تانية."
        },
        {
          t: "افتح النص والصوت شغال مع بعض",
          d: "سيب «▶ اتكلم» شغال واقرا معاه، والكلمة اللي بتتقال بتتظلل لوحدها. دوس «الترجمة» عشان العربي يبان تحت كل جملة.",
          b: ["▶ اتكلم", "الترجمة"],
          w: "هنا بتربط شكل الكلمة بصوتها ومعناها في نفس الثانية."
        },
        {
          t: "دوس على الكلمات اللي مش عارفها بس",
          d: "دوس على الكلمة، يطلع لك معناها ونطقها. لو جديدة دوس «＋ أضف الكلمة للمكتبة». متدوسش على كل كلمة، ومتستخدمش «كلمة بكلمة» كترجمة لكل حاجة.",
          b: ["＋ أضف الكلمة للمكتبة"],
          w: "لو وقفت عند كل كلمة، القراءة تبقى ترجمة بطيئة وهتضيع معنى الجملة."
        },
        {
          t: "اقفل الترجمة واسمع تاني",
          d: "دوس «الترجمة» تقفلها، وبعدها «▶ اتكلم» تاني. المفروض تفهم 80% لـ 90% من غير عربي.",
          b: ["الترجمة", "▶ اتكلم"],
          w: "لو فهمت من غير ترجمة، الفصل ده خلص فعلاً، مش محتاج تعيده تاني."
        },
        {
          t: "دلوقتي الشادوينج: وقّف بعد كل جملة وكررها بصوتك",
          d: "دوس «سرعة 1×» لحد ما تبقى 0.8×، شغّل «▶ اتكلم»، وكل ما الجملة تخلص دوس «⏸ وقف» وكررها بنفس الإيقاع والسرعة.",
          b: ["سرعة 1×", "⏸ وقف"],
          w: "متكررهاش وإنت مش فاهمها. التكرار بيبني النطق، بس الفهم هو اللي بيثبّت."
        },
        {
          t: "جاوب أسئلة الفصل واكتب جملة من عندك",
          d: "آخر الفصل تلاقي كارت «اختبر فهمك» → دوس «ابدأ الأسئلة» (3 أسئلة). وبعدها من الرئيسية دوس «كتابة اليوم» واكتب جملة واحدة فيها كلمة جديدة، واضغط «احفظ في الجهاز».",
          b: ["اختبر فهمك", "ابدأ الأسئلة", "كتابة اليوم"],
          w: "الأسئلة بتتأكد إنك فهمت، والكتابة بتنقل الكلمة من «عارفها» لـ«بتاعتك»."
        }
      ],
      plan: [
        { m: "5", n: "سمع", d: "«اسمع الأول» + «▶ اتكلم» على فصل واحد", w: 25, c: "g" },
        { m: "8", n: "قراءة وكلمات", d: "تقرا وإنت بتسمع، وتدوس الكلمات الجديدة بس", w: 40, c: "b" },
        { m: "2", n: "مراجعة", d: "«Review» تحت · فلاش كاردز على كلماتك", w: 10, c: "y" },
        { m: "2", n: "كتابة", d: "«كتابة اليوم» · جملة واحدة", w: 10, c: "p" },
        { m: "3", n: "حر", d: "«الشات» أو «مواضيع حرة» أو أي حاجة إنجليزي بتحبها", w: 15, c: "o" }
      ],
      rules: [
        { t: "راجع كلماتك المحفوظة كل يوم", d: "من «Review» تحت. الكلمة اللي مش بترجع لها بتتنسي، مهما كانت سهلة." },
        { t: "متترجمش كلمة بكلمة", d: "المعنى بيطلع من الجملة كلها، مش من كلمة واحدة." },
        { t: "كرر نفس الفصل مرتين في يومين مختلفين قبل ما تنتقل", d: "نفس الفصل مرتين في يومين أحسن من 3 فصول جدد مرة واحدة." },
        { t: "اتكلم بصوت عالي حتى لو لوحدك", d: "الشادوينج هو اللي بيفرق بين اللي فاهم واللي بيتكلم." },
        { t: "خلص المستوى قبل ما تطلع للي بعده", d: "من شاشة «اختار مستواك». الطلوع بدري بيخلي كل حاجة تبقى صعبة." }
      ]
    },
    en: {
      dir: "ltr", lang: "en",
      brand: "Hakayat · Ilm Bebasata",
      close: "Close the guide",
      title: "How to get the most out of it",
      sub: "The app has stories, audio, words, review and writing. This method makes them work together: listening, reading, speaking and writing, not reading alone.",
      ruleLbl: "The rule that matters",
      rule: "If you read first and understood, listening becomes easy and useless: you understand with your head, not your ear.",
      stepsTtl: "The method in 6 steps",
      whyLbl: "Why?",
      planTtl: "Today's plan · 15 to 20 minutes",
      planSub: "15–20 minutes a day beats two hours once a week.",
      planNote: "The same chapter twice on two different days beats 3 new chapters at once.",
      start: "Start now",
      done: "Got it, continue",
      back: "Back",
      guideTtl: "The guide",
      guideSub: "The whole method plus 5 rules that actually matter.",
      rulesTtl: "5 rules that matter",
      homeLink: "The guide: how to get the most out of it",
      toastStep: "Tap «Listen first» above the text",
      toastIntro: "Finish «ابدأ التمارين» to reach the chapter, then tap «Listen first»",
      toastPick: "Pick a level and open a story, then tap «Listen first»",
      startAria: "Start the first step",
      steps: [
        {
          t: "Listen to the chapter once without looking at the text",
          d: "Open a story. If the lesson intro appears, tap «ابدأ التمارين» until you reach the chapter. On the reading screen tap «Listen first» above the text, then «▶ اتكلم» and put the phone down (or close your eyes) until the chapter ends.",
          b: ["ابدأ التمارين", "Listen first", "▶ اتكلم"],
          w: "You don't need to understand everything. This is ear training: get your brain used to the sound before anything else."
        },
        {
          t: "Read with the text and the audio together",
          d: "Keep «▶ اتكلم» playing and read along; the word being spoken is highlighted by itself. Tap «Translation» so the Arabic shows under every sentence.",
          b: ["▶ اتكلم", "Translation"],
          w: "This is where you link a word's shape, its sound and its meaning in the same second."
        },
        {
          t: "Tap only the words you did not know",
          d: "Tap a word to see its meaning and hear it. If it is new, tap «＋ أضف الكلمة للمكتبة». Don't tap every word, and don't use «كلمة بكلمة» to translate everything.",
          b: ["＋ أضف الكلمة للمكتبة"],
          w: "If you stop at every word, reading becomes slow translation and you lose the sentence."
        },
        {
          t: "Turn the translation off and listen again",
          d: "Tap «Translation» to switch it off, then «▶ اتكلم» again. You should understand 80–90% with no Arabic.",
          b: ["Translation", "▶ اتكلم"],
          w: "If you understand without translation, this chapter is done, no need to repeat it."
        },
        {
          t: "Now shadowing: pause after each sentence and repeat it out loud",
          d: "Tap «سرعة 1×» until it reads 0.8×, start «▶ اتكلم», and each time a sentence ends tap «⏸ وقف» and repeat it with the same rhythm and speed.",
          b: ["سرعة 1×", "⏸ وقف"],
          w: "Don't repeat what you don't understand. Repetition builds pronunciation, but understanding is what makes it stick."
        },
        {
          t: "Answer the chapter questions and write one sentence of your own",
          d: "At the end of the chapter you'll find the «Check your understanding» card → tap «Start the questions» (3 questions). Then from home tap «كتابة اليوم», write one sentence with a new word, and tap «احفظ في الجهاز».",
          b: ["Check your understanding", "Start the questions", "كتابة اليوم"],
          w: "The questions prove you understood; the writing moves the word from \"I know it\" to \"it's mine\"."
        }
      ],
      plan: [
        { m: "5", n: "Listening", d: "«Listen first» + «▶ اتكلم» on one chapter", w: 25, c: "g" },
        { m: "8", n: "Reading + words", d: "Read along with the audio, tap only the new words", w: 40, c: "b" },
        { m: "2", n: "Review", d: "«Review» in the bar below · flashcards on your words", w: 10, c: "y" },
        { m: "2", n: "Writing", d: "«كتابة اليوم» · one sentence", w: 10, c: "p" },
        { m: "3", n: "Free", d: "«الشات» or «مواضيع حرة» or any English you enjoy", w: 15, c: "o" }
      ],
      rules: [
        { t: "Review your saved words every day", d: "From «Review» in the bar below. A word you never go back to gets forgotten, however easy it was." },
        { t: "Don't translate word by word", d: "Meaning comes from the whole sentence, not from one word." },
        { t: "Repeat the same chapter twice on two different days before moving on", d: "The same chapter twice beats 3 new chapters at once." },
        { t: "Speak out loud even when you are alone", d: "Shadowing is what separates someone who understands from someone who speaks." },
        { t: "Finish a level before jumping up", d: "From the «اختار مستواك» screen. Jumping early makes everything feel hard." }
      ]
    }
  };

  /* ---------------- CSS ---------------- */
  var CSS = [
    "#hkGuide{position:fixed;inset:0;z-index:99000;background:#131F24;overflow-y:auto;-webkit-overflow-scrolling:touch;",
    "padding:calc(14px + env(safe-area-inset-top)) 0 calc(26px + env(safe-area-inset-bottom));",
    "font-family:'Cairo','Segoe UI',Tahoma,system-ui,-apple-system,sans-serif;color:#F1F7FB;line-height:1.6}",
    "body.hk-en #hkGuide{font-family:'Nunito','Cairo','Segoe UI',Tahoma,sans-serif}",
    "#hkGuide .hg-in{max-width:560px;margin:0 auto;padding:0 16px}",
    "#hkGuide .hg-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}",
    "#hkGuide .hg-brand{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:700;color:#9BB0BA}",
    "#hkGuide .hg-brand i{width:14px;height:14px;border-radius:5px;background:#FF9600;display:inline-block}",
    "#hkGuide .hg-x{position:relative;z-index:2;touch-action:manipulation;width:44px;height:44px;min-width:44px;min-height:44px;border-radius:12px;background:#1B2A31;border:1px solid #37464F;color:#F1F7FB;font-size:16px;font-weight:900;line-height:1;display:grid;place-items:center;flex:0 0 auto}",
    "#hkGuide .hg-x:active{background:#202F36}",
    "#hkGuide h1{font-size:25px;font-weight:900;margin:2px 0 8px;color:#F1F7FB;line-height:1.35}",
    "#hkGuide .hg-sub{font-size:13.5px;color:#9BB0BA;font-weight:700;margin:0 0 14px}",
    ".hg-rule{background:#1B2A31;border:1px solid #37464F;border-inline-start:4px solid #FFC800;border-radius:14px;padding:11px 13px;margin:0 0 18px}",
    ".hg-rule b{display:block;font-size:11px;font-weight:900;color:#FFC800;letter-spacing:.2px;margin-bottom:3px}",
    ".hg-rule span{font-size:13.5px;font-weight:800;color:#F1F7FB;line-height:1.7}",
    ".hg-sec{font-size:12.5px;font-weight:900;color:#9BB0BA;margin:20px 2px 10px;letter-spacing:.2px}",
    ".hg-steps{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}",
    ".hg-step{background:#1B2A31;border:1px solid #37464F;border-radius:16px;padding:13px 13px 12px;display:flex;gap:11px;align-items:flex-start}",
    ".hg-num{flex:0 0 auto;width:28px;height:28px;border-radius:9px;background:#58CC02;color:#0B1A10;font-size:14px;font-weight:900;display:grid;place-items:center;margin-top:2px}",
    ".hg-body{min-width:0;flex:1}",
    ".hg-body h3{font-size:15px;font-weight:900;color:#F1F7FB;margin:0 0 5px;line-height:1.5}",
    ".hg-body p{font-size:13.5px;font-weight:700;color:#C9D8E0;margin:0;line-height:1.8}",
    ".hg-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}",
    ".hg-b{display:inline-flex;align-items:center;gap:4px;background:#202F36;border:1px solid #37464F;border-radius:9px;padding:4px 9px;font-size:12px;font-weight:800;color:#B8F397;white-space:nowrap}",
    ".hg-b i{font-style:normal;font-size:10.5px;color:#9BB0BA;font-weight:700}",
    ".hg-why{margin-top:8px;padding-top:8px;border-top:1px dashed #37464F;font-size:12.5px;font-weight:700;color:#9BB0BA;line-height:1.75}",
    ".hg-why b{color:#FFC800;font-weight:900}",
    ".hg-plan{background:#202F36;border:1px solid #37464F;border-radius:18px;padding:14px;margin-top:18px}",
    ".hg-plan h3{font-size:15px;font-weight:900;color:#F1F7FB;margin:0 0 4px}",
    ".hg-plan .p-s{font-size:12.5px;font-weight:700;color:#9BB0BA;margin:0 0 11px}",
    ".hg-bar{display:flex;height:9px;border-radius:6px;overflow:hidden;margin-bottom:12px;background:#131F24}",
    ".hg-bar i{display:block;height:100%}",
    ".hg-bar .g{background:#58CC02}.hg-bar .b{background:#1CB0F6}.hg-bar .y{background:#FFC800}.hg-bar .p{background:#CE82FF}.hg-bar .o{background:#FF9600}",
    ".hg-plist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}",
    ".hg-plist li{display:flex;gap:9px;align-items:flex-start;font-size:13px;font-weight:700;color:#C9D8E0;line-height:1.6}",
    ".hg-m{flex:0 0 auto;min-width:38px;height:22px;border-radius:7px;background:#1B2A31;border:1px solid #37464F;color:#F1F7FB;font-size:11.5px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;padding:0 5px}",
    ".hg-plist b{color:#F1F7FB;font-weight:900}",
    ".hg-note{font-size:12px;font-weight:800;color:#FFC800;margin:11px 0 0;line-height:1.7}",
    ".hg-cta{display:block;width:100%;margin-top:18px;border:0;border-radius:15px;padding:15px;font-size:16.5px;font-weight:900;font-family:inherit;background:#58CC02;color:#0B1A10;box-shadow:0 4px 0 #58A700}",
    ".hg-cta:active{transform:translateY(3px);box-shadow:0 1px 0 #58A700}",
    ".hg-done{display:block;width:100%;margin-top:10px;border:2px solid #37464F;border-radius:15px;padding:13px;font-size:14.5px;font-weight:900;font-family:inherit;background:#1B2A31;color:#F1F7FB}",
    ".hg-done:active{background:#202F36}",
    "#s-guide{background:#131F24;min-height:100vh;padding-bottom:30px}",
    "#s-guide .gh{display:flex;align-items:center;gap:10px;padding:calc(12px + env(safe-area-inset-top)) 14px 12px;background:#202F36;border-bottom:1px solid #37464F;position:sticky;top:0;z-index:6}",
    "#s-guide .gh button{width:36px;height:36px;border-radius:12px;background:#1B2A31;border:1px solid #37464F;color:#F1F7FB;font-size:19px;font-weight:900;line-height:1;display:grid;place-items:center;flex:0 0 auto}",
    "#s-guide .gh .gttl{font-size:18px;font-weight:900;color:#F1F7FB;min-width:0}",
    "#s-guide .gh .gsub{font-size:11.5px;font-weight:700;color:#9BB0BA;margin-top:2px}",
    "#s-guide .gwrap{max-width:560px;margin:0 auto;padding:14px 14px 10px}",
    ".hg-rules{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:9px}",
    ".hg-rule2{background:#1B2A31;border:1px solid #37464F;border-radius:15px;padding:12px 13px;display:flex;gap:10px;align-items:flex-start}",
    ".hg-rule2 .rn{flex:0 0 auto;width:24px;height:24px;border-radius:8px;background:#202F36;border:1px solid #37464F;color:#58CC02;font-size:12px;font-weight:900;display:grid;place-items:center;margin-top:1px}",
    ".hg-rule2 b{display:block;font-size:14px;font-weight:900;color:#F1F7FB;line-height:1.5}",
    ".hg-rule2 span{display:block;font-size:12.5px;font-weight:700;color:#9BB0BA;margin-top:3px;line-height:1.7}",
    ".hg-pulse{animation:hgPulse 1s ease-in-out 3;border-radius:12px}",
    "@keyframes hgPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,150,0,0)}50%{box-shadow:0 0 0 4px rgba(255,150,0,.85)}}",
    "#s-levels .quietlinks .ql-guide,#s-about .quietlinks .ql-guide{align-self:flex-start;font-size:12.5px;font-weight:800;color:#B8F397;padding:2px 0}"
  ].join("");

  /* ---------------- بناء الأجزاء ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function dirOf(txt) {
    return /[\u0600-\u06FF]/.test(txt) ? "rtl" : "ltr";
  }
  function fmt(s) {
    return esc(s).replace(/«([^»]*)»/g, function (m, inner) {
      return '<bdi dir="' + dirOf(inner) + '">«' + inner + '»</bdi>';
    });
  }
  function chip(txt) {
    return '<span class="hg-b"><bdi dir="' + dirOf(txt) + '">«' + esc(txt) + '»</bdi></span>';
  }
  function num(i) {
    return String(i + 1);
  }
  function stepsHTML() {
    var l = L(), h = '<ol class="hg-steps">', i, s, b;
    for (i = 0; i < l.steps.length; i++) {
      s = l.steps[i];
      h += '<li class="hg-step"><span class="hg-num">' + num(i) + '</span><div class="hg-body">' +
        "<h3>" + fmt(s.t) + "</h3><p>" + fmt(s.d) + "</p>" +
        '<div class="hg-btns">';
      for (b = 0; b < s.b.length; b++) h += chip(s.b[b]);
      h += '</div><div class="hg-why"><b>' + esc(l.whyLbl) + "</b> " + fmt(s.w) + "</div></div></li>";
    }
    return h + "</ol>";
  }
  function planHTML() {
    var l = L(), h, i, p;
    h = '<div class="hg-plan"><h3>' + esc(l.planTtl) + '</h3><p class="p-s">' + esc(l.planSub) + "</p>" +
      '<div class="hg-bar">';
    for (i = 0; i < l.plan.length; i++) {
      p = l.plan[i];
      h += '<i class="' + p.c + '" style="width:' + p.w + '%"></i>';
    }
    h += '</div><ul class="hg-plist">';
    for (i = 0; i < l.plan.length; i++) {
      p = l.plan[i];
      h += '<li><span class="hg-m">' + esc(p.m) + " " + (isEn() ? "min" : "د") + "</span><span><b>" + esc(p.n) + "</b> · " + fmt(p.d) + "</span></li>";
    }
    h += '</ul><p class="hg-note">' + esc(l.planNote) + "</p></div>";
    return h;
  }
  function rulesHTML() {
    var l = L(), h = '<ol class="hg-rules">', i, r;
    for (i = 0; i < l.rules.length; i++) {
      r = l.rules[i];
      h += '<li class="hg-rule2"><span class="rn">' + num(i) + "</span><div><b>" + fmt(r.t) + "</b><span>" + fmt(r.d) + "</span></div></li>";
    }
    return h + "</ol>";
  }

  /* ---------------- شاشة أول مرة ---------------- */
  var overlay = null;
  function buildOverlay() {
    var l = L();
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "hkGuide";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("data-hk-keep", "1");
      document.body.appendChild(overlay);
    }
    overlay.setAttribute("dir", l.dir);
    overlay.setAttribute("lang", l.lang);
    overlay.innerHTML =
      '<div class="hg-in">' +
        '<div class="hg-top"><span class="hg-brand"><i></i> ' + esc(l.brand) + "</span>" +
        '<button type="button" class="hg-x" id="hgX" aria-label="' + esc(l.close) + '">✕</button></div>' +
        "<h1>" + esc(l.title) + "</h1>" +
        '<p class="hg-sub">' + esc(l.sub) + "</p>" +
        '<div class="hg-rule"><b>' + esc(l.ruleLbl) + "</b><span>" + fmt(l.rule) + "</span></div>" +
        '<div class="hg-sec">' + esc(l.stepsTtl) + "</div>" +
        stepsHTML() +
        planHTML() +
        '<button type="button" class="hg-cta" id="hgStart">' + esc(l.start) + "</button>" +
        '<button type="button" class="hg-done" id="hgDone">' + esc(l.done) + "</button>" +
      "</div>";
    overlay.scrollTop = 0;
    var hgx = document.getElementById("hgX");
    function closeGuide(e) { if (e && e.preventDefault) { e.preventDefault(); } markRead(); hideOverlay(); }
    hgx.onclick = closeGuide;
    if (hgx.addEventListener) { hgx.addEventListener("pointerdown", closeGuide, { passive: false }); }
    hgx.setAttribute("role", "button");
    hgx.setAttribute("tabindex", "0");
    hgx.onkeydown = function (e) { if (e && (e.key === "Enter" || e.key === " ")) { closeGuide(e); } };
    /* دوسة برة المحتوى (على الخلفية) تقفل برضه — عشان محدش يتحبس */
    overlay.onclick = function (e) { if (e && e.target === overlay) { markRead(); hideOverlay(); } };
    document.getElementById("hgDone").onclick = function () { markRead(); hideOverlay(); };
    document.getElementById("hgStart").onclick = function () { markRead(); hideOverlay(); startNow(); };
  }
  function showOverlay() {
    buildOverlay();
    overlay.style.display = "block";
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
  function hideOverlay() {
    if (overlay) overlay.style.display = "none";
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  /* ---------------- شاشة الدليل الدائمة ---------------- */
  function buildScreen() {
    var l = L();
    var sec = document.getElementById("s-guide");
    if (!sec) {
      sec = document.createElement("section");
      sec.id = "s-guide";
      sec.className = "screen";
      sec.setAttribute("data-hk-keep", "1");
      var app = document.querySelector(".app") || document.body;
      app.appendChild(sec);
    }
    sec.setAttribute("dir", l.dir);
    sec.setAttribute("lang", l.lang);
    sec.innerHTML =
      '<div class="gh"><button type="button" id="hgBack" aria-label="' + esc(l.back) + '">‹</button>' +
        '<div><div class="gttl">' + esc(l.guideTtl) + '</div><div class="gsub">' + esc(l.guideSub) + "</div></div></div>" +
      '<div class="gwrap">' +
        '<div class="hg-rule"><b>' + esc(l.ruleLbl) + "</b><span>" + fmt(l.rule) + "</span></div>" +
        '<div class="hg-sec">' + esc(l.stepsTtl) + "</div>" + stepsHTML() +
        '<div class="hg-sec">' + esc(l.rulesTtl) + "</div>" + rulesHTML() +
        planHTML() +
        '<button type="button" class="hg-cta" id="hgStart2">' + esc(l.start) + "</button>" +
      "</div>";
    document.getElementById("hgBack").onclick = function () { goSafe("s-levels"); };
    document.getElementById("hgStart2").onclick = function () { startNow(); };
    return sec;
  }
  function openGuide() {
    buildScreen();
    try {
      if (window.SCREENS && window.SCREENS.push && window.SCREENS.indexOf("s-guide") < 0) window.SCREENS.push("s-guide");
    } catch (e) {}
    goSafe("s-guide");
    var nb = document.querySelector(".nav");
    if (nb) nb.style.display = "none";
    document.body.style.paddingBottom = "0px";
  }

  /* ---------------- التنقل والبداية ---------------- */
  function goSafe(id) {
    try { if (typeof window.go === "function") { window.go(id); return; } } catch (e) {}
    var list = ["s-levels", "s-path", "s-guide"];
    for (var i = 0; i < list.length; i++) {
      var el = document.getElementById(list[i]);
      if (el) el.classList.toggle("on", list[i] === id);
    }
  }
  function toastSafe(msg) {
    try { if (typeof window.toast === "function") { window.toast(msg); return; } } catch (e) {}
  }
  function pulseListen() {
    var b = document.getElementById("listenFirst") || document.getElementById("rListen");
    if (!b) return;
    b.classList.add("hg-pulse");
    setTimeout(function () { b.classList.remove("hg-pulse"); }, 3200);
  }
  function startNow() {
    var l = L(), id = null, k;
    try {
      var S = window.S;
      if (S && S.pos) {
        for (k in S.pos) {
          if (S.pos[k] != null && !(S.read && S.read[k])) { id = k; break; }
        }
      }
    } catch (e) {}
    if (!id) {
      try {
        var all = window.STORIES || [];
        var pool = [], i;
        for (i = 0; i < all.length; i++) if (all[i].level === "A1") pool.push(all[i]);
        if (!pool.length) pool = all;
        var unread = [];
        for (i = 0; i < pool.length; i++) if (!(window.S && window.S.read && window.S.read[pool[i].id])) unread.push(pool[i]);
        id = (unread[0] || pool[0] || all[0] || {}).id || null;
      } catch (e) {}
    }
    if (id && typeof window.openStory === "function") {
      try {
        window.openStory(id);
        setTimeout(function () {
          var rd = document.getElementById("s-read");
          if (rd && rd.classList.contains("on")) { pulseListen(); toastSafe(l.toastStep); }
          else toastSafe(l.toastIntro);
        }, 500);
        setTimeout(pulseListen, 1100);
        return;
      } catch (e) {}
    }
    goSafe("s-levels");
    setTimeout(function () { toastSafe(l.toastPick); }, 300);
  }

  /* ---------------- روابط دائمة ---------------- */
  function addLinks() {
    var l = L(), targets = ["s-levels", "s-about"], i, host, btn, aboutBtn;
    for (i = 0; i < targets.length; i++) {
      host = document.querySelector("#" + targets[i] + " .quietlinks");
      if (!host || host.querySelector(".ql-guide")) continue;
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ql-about ql-guide";
      btn.textContent = l.homeLink;
      btn.onclick = function () { openGuide(); };
      aboutBtn = host.querySelector(".ql-about");
      if (aboutBtn && aboutBtn !== btn) host.insertBefore(btn, aboutBtn);
      else host.appendChild(btn);
    }
  }
  function refreshLinks() {
    var l = L(), nodes = document.querySelectorAll(".ql-guide"), i;
    for (i = 0; i < nodes.length; i++) nodes[i].textContent = l.homeLink;
  }

  /* ---------------- الحالة ---------------- */
  function markRead() { lsSet(K_GUIDE, "1"); }
  function isRead() { return lsGet(K_GUIDE) === "1"; }

  /* ---------------- التهيئة ---------------- */
  function injectCSS() {
    if (document.getElementById("hkGuideCSS")) return;
    var st = document.createElement("style");
    st.id = "hkGuideCSS";
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(st);
  }

  function boot() {
    injectCSS();
    addLinks();
    buildScreen();

    /* إعادة الرسم لو المستخدم غيّر اللغة من «عن التطبيق» */
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("[data-hklang]")) {
        setTimeout(function () {
          buildScreen();
          refreshLinks();
          if (overlay && overlay.style.display === "block") buildOverlay();
        }, 350);
      }
    }, true);

    /* الشاشة الأولى: بعد اختيار اللغة، وقبل/مع الأونبوردنغ */
    if (isRead()) return;
    var tries = 0;
    var t = setInterval(function () {
      tries++;
      /* 20 ثانية بس: الدليل بيظهر في لحظة واحدة معروفة (بعد الأونبوردنغ على طول).
         بعد كده مبيظهرش خالص، عشان مايفاجئش المستخدم وهو وسط حاجة. */
      if (tries > 50) { clearInterval(t); return; }
      if (isRead()) { clearInterval(t); return; }
      var chosen = lsGet(K_LANG) !== null;
      var pick = document.getElementById("hkLang");
      if (!chosen) return;
      if (pick && !pick.classList.contains("hide")) return;
      /* الأونبوردنغ لسه مفتوح؟ الدليل يستنى لحد ما يقفل، عشان مايبقوش فوق بعض
         وزر الإغلاق يبقى هو اللي فوق فعلًا. */
      var onb = document.getElementById("onb");
      if (onb && !onb.classList.contains("hide") && getComputedStyle(onb).display !== "none") return;
      /* فلو الترحيب الجديد (hk-onb.js) لسه شغال؟ الدليل يستنى برضه */
      var onbDone = false;
      try { var o2 = JSON.parse(lsGet("hk_onb_v1") || "null"); onbDone = !!(o2 && o2.done); } catch (e) {}
      /* الفلو الجديد لسه شغال (حتى لو العنصر مخفي وقت القصة)؟ الدليل يستنى */
      try { if (!onbDone && window.HKONB && typeof HKONB.active === "function" && HKONB.active()) return; } catch (e) {}
      var onb2 = document.getElementById("hkOnb");
      if (!onbDone && onb2 && !onb2.classList.contains("hide")) return;
      /* قائمة بيضا: الرئيسية بس. الدليل كان بيفتح فوق التمارين والقراءة وبيغطي
         الشاشة بـposition:fixed inset:0 فيمنع كل دوسة (كل التمارين كانت ميتة). */
      var cur = window.current || "";
      if (cur !== "s-path" && cur !== "s-levels") return;
      clearInterval(t);
      showOverlay();
    }, 400);
  }

  window.HKGuide = { open: openGuide, version: VERSION, isRead: isRead };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
