/* =====================================================================
   حكايات — مدرب الكلام (talker.js)  v1
   محادثة إنجليزي حقيقية على مقاس المستوى: سؤال + تلميح عربي + مثال،
   وتصحيح سطر واحد للأخطاء الواضحة، ومتابعة أسهل لو الرد قصير،
   وتنبيه بعد ٩٠ ثانية سكوت، وكارت ملخص في آخر الجلسة.
   ملف واحد · ES5 · بدون مكتبات · بدون نت · localStorage بمفاتيح hk_
   التخزين: hk_talk_v1 (آخر ٢٠ رسالة) · اللغة: hk_lang_v1
   ===================================================================== */
(function () {
  "use strict";
  if (window.HK_TALK && window.HK_TALK.__v) return;

  var V = 1;
  var K_TALK = "hk_talk_v1";
  var K_LANG = "hk_lang_v1";
  var K_LEVEL = "hk_level_v1";
  var K_APP = "ilm_hakayat_v1";
  var LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var LEVEL_AR = { A1: "مبتدئ", A2: "أساسي", B1: "متوسط", B2: "متوسط عالي", C1: "متقدم", C2: "إتقان" };
  var TURNS = 7;                 /* عدد أسئلة الجلسة */
  var MAX_MSGS = 20;             /* آخر ٢٠ رسالة */
  var NUDGE_MS = 90000;          /* ٩٠ ثانية سكوت */
  var STRUCT = { A1: "present", A2: "past", B1: "comp", B2: "perfect", C1: "cond", C2: "mix" };

  /* ---------------- نصوص الواجهة ---------------- */
  var TX = {
    ar: {
      title: "فهم المقروء",
      sub: "أسئلة فهم على قصص مستواك",
      pick: "اختار طريقة الأسئلة",
      pickSub: "أسئلة فهم من قصص مستواك — بتقرا السؤال وتكتب ردك بالإنجليزي، والمدرب يكمّل معاك.",
      session: "جلسة فهم",
      sessionSub: "٧ أسئلة · ملخص في الآخر",
      chat: "شات مفتوح",
      chatSub: "كلام مستمر من غير نهاية",
      resume: "كمّل الجلسة",
      levelDone: "خلصت قصص المستوى — الجلسة جاهزة",
      start: "ابدأ",
      close: "اقفل",
      send: "ابعت",
      ph: "اكتب ردك بالإنجليزي…",
      example: "شوف مثال",
      hideExample: "اقفل المثال",
      exampleLbl: "مثال",
      you: "إنت",
      bot: "المدرب",
      note: "الفحص هنا بالقواعد: كلمات المستوى، التركيب، وطول الجملة — مش تصحيح نحو كامل.",
      fix: "تصحيح",
      greeting: "يلا نتكلم شوية إنجليزي. هسألك ٧ أسئلة على حاجات من قصص مستواك — اكتب ردك بإنجليزي، ولو مش عارف افتح «شوف مثال».",
      greetOpen: "إحنا في شات مفتوح — اتكلم براحتك، وأنا هسأل وأكمّل معاك.",
      done: "خلصنا الجلسة",
      doneSub: "ده اللي حصل في كلامك",
      wordsUsed: "كلمات استخدمتها",
      wordsMissed: "كلمات لسه",
      struct: "التركيب",
      answers: "ردودك جنب المثال",
      again: "جلسة تانية",
      openChat: "شات مفتوح",
      finish: "خلص الجلسة",
      turn: "سؤال",
      of: "من",
      noAnswer: "لسه مفيش ردود",
      noneUsed: "مفيش كلمة من كلمات السؤال في الردود دي — جرّب تستخدمها في الجلسة الجاية.",
      noneMissed: "استخدمت كل كلمات الأسئلة ✓",
      nudge1: "خد وقتك. سؤال أسهل:",
      nudge2: "تعالى نغيّر الموضوع:",
      starter: "ابدأ كده:",
      short: "رد قصير",
      judged: "ردود اتفحصت",
      meta: "كلمات المستوى",
      structOk: "التركيب ظاهر",
      structNo: "التركيب لسه",
      saveFail: "مش قادر أحفظ على الجهاز",
      tapStart: "اكتب أول رد وهنكمّل",
      levelLabel: "المستوى",
      sessionOf: "جلسة",
      back: "رجوع",
      newSession: "جلسة جديدة",
      hintLbl: "تلميح"
    },
    en: {
      title: "Reading comprehension",
      sub: "Comprehension questions on your level's stories",
      pick: "How do you want to talk?",
      pickSub: "Comprehension questions from your level's stories. Read the question, type your answer in English, and the coach keeps going.",
      session: "Comprehension session",
      sessionSub: "7 questions · summary at the end",
      chat: "Open chat",
      chatSub: "Keep talking, no end",
      resume: "Continue session",
      levelDone: "You finished this level's stories — session ready",
      start: "Start",
      close: "Close",
      send: "Send",
      ph: "Type your answer in English…",
      example: "Show example",
      hideExample: "Hide example",
      exampleLbl: "Example",
      you: "You",
      bot: "Coach",
      note: "This check is rule-based: level words, target structure, and answer shape — not full grammar correction.",
      fix: "Fix",
      greeting: "Let's speak some English. I'll ask 7 questions from your level's stories — answer in English, and open \"Show example\" if you need a model.",
      greetOpen: "This is an open chat — talk freely, I'll ask and keep it going.",
      done: "Session finished",
      doneSub: "Here is what your English did",
      wordsUsed: "Words you used",
      wordsMissed: "Still to use",
      struct: "Structure",
      answers: "Your answers next to the model",
      again: "New session",
      openChat: "Open chat",
      finish: "Finish session",
      turn: "Question",
      of: "of",
      noAnswer: "No answers yet",
      noneUsed: "None of the question words appeared in these answers — try using them next session.",
      noneMissed: "You used every target word ✓",
      nudge1: "Take your time. Easier one:",
      nudge2: "Let's change the topic:",
      starter: "Start like this:",
      short: "Short answer",
      judged: "answers checked",
      meta: "level words",
      structOk: "structure used",
      structNo: "structure missing",
      saveFail: "Could not save on this device",
      tapStart: "Type your first answer",
      levelLabel: "Level",
      sessionOf: "Session",
      back: "Back",
      newSession: "New session",
      hintLbl: "Hint"
    }
  };
  var ST_AR = { present: "المضارع البسيط", past: "الماضي البسيط", comp: "المقارنة", perfect: "المضارع التام", cond: "الشرط", mix: "تركيب مختلط" };
  var ST_EN = { present: "Present simple", past: "Past simple", comp: "Comparatives", perfect: "Present perfect", cond: "Conditionals", mix: "Mixed" };

  function lang() { try { return localStorage.getItem(K_LANG) === "en" ? "en" : "ar"; } catch (e) { return "ar"; } }
  function t(k) { var L = lang(); return (TX[L] && TX[L][k]) || TX.ar[k] || k; }
  function stName(k) { return (lang() === "en" ? ST_EN : ST_AR)[k] || k; }
  function levelName(c) { return lang() === "en" ? c : (c + " · " + (LEVEL_AR[c] || "")); }

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  /* ================= بنك الأسئلة =================
     كل سؤال من قصص المستوى وحصيلته: q سؤال · h تلميح عربي · m مثال
     w كلمات مستهدفة · e متابعة أسهل · eh تلميحها · em مثالها
  ================================================= */
  var BANK = {};

  BANK.A1 = [
    { q: "What do you usually have for breakfast?", h: "بتفطر إيه عادةً؟", m: "I usually have bread and cheese for breakfast.", w: ["breakfast", "bread"], e: "Do you drink tea or coffee in the morning?", eh: "بتشرب إيه الصبح؟", em: "I drink tea in the morning." },
    { q: "Who do you live with?", h: "بتسكن مع مين؟", m: "I live with my family in a small flat.", w: ["family", "live"], e: "Do you live in a house or a flat?", eh: "بتسكن في بيت ولا شقة؟", em: "I live in a flat with my family." },
    { q: "What time do you get up in the morning?", h: "بتصحى الساعة كام؟", m: "I get up at seven and I go to work at eight.", w: ["morning", "work"], e: "Do you get up early or late?", eh: "بتصحى بدري ولا متأخر؟", em: "I get up early every day." },
    { q: "Do you have a cat or a dog at home?", h: "عندك قطة ولا كلب في البيت؟", m: "I have a cat. She sleeps on the balcony.", w: ["cat", "balcony", "home"], e: "What is your cat's name?", eh: "اسم القطة إيه؟", em: "Her name is Luna." },
    { q: "How do you go to work or school?", h: "بتروح الشغل أو المدرسة إزاي؟", m: "I take the bus to work every morning.", w: ["bus", "work", "school"], e: "How long is the bus ride?", eh: "مشوار الباص بياخد قد إيه؟", em: "The bus ride is thirty minutes." },
    { q: "What do you do in the evening?", h: "بتعمل إيه بالليل؟", m: "I read a book and drink tea in the evening.", w: ["book", "tea", "evening"], e: "Do you watch TV in the evening?", eh: "بتتفرج على تلفزيون بالليل؟", em: "No, I read a book." },
    { q: "Is there a shop near your house?", h: "في دكان جنب بيتك؟", m: "Yes, there is a small shop on the corner.", w: ["shop", "corner", "house"], e: "What does the shop sell?", eh: "الدكان بيبيع إيه؟", em: "It sells bread and milk." },
    { q: "Who cooks in your home?", h: "مين اللي بيطبخ في البيت؟", m: "My mother cooks, and I wash the plates.", w: ["cook", "plates", "home"], e: "What do you cook best?", eh: "أحسن حاجة بتطبخها إيه؟", em: "I cook rice and chicken." },
    { q: "What do you do on Friday?", h: "بتعمل إيه يوم الجمعة؟", m: "On Friday I visit my grandmother and we drink tea.", w: ["visit", "grandmother", "tea"], e: "Do you visit your family on Friday?", eh: "بتزور عيلتك يوم الجمعة؟", em: "Yes, I visit my family." },
    { q: "Do you like rain?", h: "بتحب المطر؟", m: "Yes, I like rain, but I don't like cold mornings.", w: ["rain", "cold", "morning"], e: "What do you do on a rainy day?", eh: "بتعمل إيه في يوم مطير؟", em: "I stay at home and read." },
    { q: "What is in your bag today?", h: "في شنطتك إيه النهاردة؟", m: "There is a book, a key and my phone in my bag.", w: ["book", "key", "bag"], e: "Do you carry a book with you?", eh: "بتشيل كتاب معاك؟", em: "Yes, I carry a book every day." },
    { q: "Where do you buy your bread?", h: "بتشتري العيش منين؟", m: "I buy bread from the baker near the market.", w: ["buy", "bread", "baker", "market"], e: "Is the baker near your house?", eh: "الخباز قريب من بيتك؟", em: "Yes, he is very near." },
    { q: "What do you drink with dinner?", h: "بتشرب إيه مع العشا؟", m: "I drink water with dinner, and sometimes tea after it.", w: ["drink", "water", "dinner"], e: "Do you drink tea after dinner?", eh: "بتشرب شاي بعد العشا؟", em: "Yes, I drink tea after dinner." },
    { q: "Do you help your family at home?", h: "بتساعد أهلك في البيت؟", m: "Yes, I clean my room and wash the plates.", w: ["help", "clean", "plates"], e: "What do you clean in your room?", eh: "بتنضف إيه في أوضتك؟", em: "I clean the floor and the window." },
    { q: "What is your favourite lesson at school?", h: "أحب مادة عندك في المدرسة؟", m: "My favourite lesson is English, because the teacher is kind.", w: ["lesson", "english", "teacher"], e: "Why do you like English?", eh: "بتحب الإنجليزي ليه؟", em: "I like English because I use it at work." },
    { q: "What do you say when you order coffee?", h: "بتقول إيه لما تطلب قهوة؟", m: "I say: a small coffee, please.", w: ["coffee", "please"], e: "Do you take sugar in your coffee?", eh: "بتحط سكر في القهوة؟", em: "Yes, one sugar, please." }
  ];

  BANK.A2 = [
    { q: "What did you do last weekend?", h: "عملت إيه الويكند اللي فات؟", m: "Last weekend I visited my cousin in the village.", w: ["weekend", "cousin", "village"], e: "Who did you visit last weekend?", eh: "زرت مين الويكند؟", em: "I visited my cousin." },
    { q: "Did you travel anywhere last year?", h: "سافرت حتة السنة اللي فاتت؟", m: "Yes, I travelled to Alexandria and stayed for three days.", w: ["travel", "stay"], e: "Where did you stay?", eh: "سكنت فين؟", em: "I stayed in a small hotel." },
    { q: "What did you eat yesterday?", h: "أكلت إيه إمبارح؟", m: "I ate rice and fish at home.", w: ["eat", "rice", "fish"], e: "Did you cook it yourself?", eh: "طبختها بنفسك؟", em: "No, my mother cooked it." },
    { q: "When did you last lose something?", h: "آخر مرة ضيّعت حاجة كانت إمتى؟", m: "I lost my phone at the station last month.", w: ["lost", "phone", "station"], e: "Did you find it again?", eh: "لقيتها تاني؟", em: "Yes, a man found it and called me." },
    { q: "How did you get to work today?", h: "روحت الشغل النهاردة إزاي؟", m: "I took the bus because my bicycle was broken.", w: ["took", "bus", "bicycle", "broken"], e: "How long did the bus take?", eh: "الباص خد وقت قد إيه؟", em: "It took forty minutes." },
    { q: "What did you buy last week?", h: "اشتريت إيه الأسبوع اللي فات؟", m: "I bought a new phone and a notebook.", w: ["bought", "notebook"], e: "Was it expensive?", eh: "كان غالي؟", em: "Yes, it was expensive." },
    { q: "Did you fix anything at home recently?", h: "صلّحت حاجة في البيت قريب؟", m: "I repaired the wheel of my old bicycle.", w: ["repair", "wheel", "bicycle"], e: "Who helped you?", eh: "مين ساعدك؟", em: "My neighbour helped me." },
    { q: "What did you watch last night?", h: "اتفرجت على إيه إمبارح بالليل؟", m: "I watched a match with my brother.", w: ["watch", "match"], e: "Who won the match?", eh: "مين كسب الماتش؟", em: "My team won two to one." },
    { q: "Who did you talk to today?", h: "كلمت مين النهاردة؟", m: "I talked to my colleague at the clinic.", w: ["talk", "colleague", "clinic"], e: "What did you talk about?", eh: "اتكلمتوا في إيه؟", em: "We talked about the new patients." },
    { q: "Was your last trip easy or difficult?", h: "آخر سفرة كانت سهلة ولا صعبة؟", m: "It was difficult because the flight was cancelled.", w: ["trip", "flight", "cancelled"], e: "What did you do then?", eh: "عملت إيه ساعتها؟", em: "I waited and took the next flight." },
    { q: "What did you save money for?", h: "بتوفّر فلوس عشان إيه؟", m: "I saved money for a new phone, and I paid the bills first.", w: ["saved", "bills", "paid"], e: "Did you buy it?", eh: "اشتريته؟", em: "Not yet. I bought it last week." },
    { q: "Did you ever miss a train or a bus?", h: "حصلك فاتك قطر ولا باص؟", m: "Yes, I missed the last bus and I walked home.", w: ["bus", "last", "walk"], e: "How far did you walk?", eh: "مشيت قد إيه؟", em: "I walked for twenty minutes." },
    { q: "What did you do when your phone did not turn on?", h: "عملت إيه لما التليفون مابقاش يفتح؟", m: "I took it to a shop and they repaired the battery.", w: ["repair", "battery", "shop"], e: "How much did the repair cost?", eh: "التصليح كلّف كام؟", em: "It cost two hundred pounds." },
    { q: "How did your last exam go?", h: "الامتحان اللي فات جرى إزاي؟", m: "It went well because I studied with a friend every night.", w: ["exam", "study"], e: "Which subject was it?", eh: "كان في أي مادة؟", em: "It was an English exam." },
    { q: "What did you cook for dinner last week?", h: "طبخت إيه للعشا الأسبوع اللي فات؟", m: "I cooked rice and chicken for six people.", w: ["cook", "dinner", "rice"], e: "Who came to dinner?", eh: "مين جه يتعشى؟", em: "My family and two friends came." },
    { q: "Where did you go on your last holiday?", h: "رحت فين في آخر أجازة؟", m: "I went to the sea and swam every morning.", w: ["go", "holiday", "morning"], e: "Did you like the hotel?", eh: "عجبك الفندق؟", em: "Yes, the hotel was quiet and clean." }
  ];

  BANK.B1 = [
    { q: "Which is better for you: a big city or a small town? Why?", h: "المدينة الكبيرة أحسن ولا البلد الصغيرة؟ وليه؟", m: "A small town is quieter and cheaper than a big city, but a city has more work.", w: ["quiet", "cheap", "city"], e: "Which one is quieter?", eh: "أنهي أهدى؟", em: "A small town is quieter than a city." },
    { q: "Is your job harder or easier than it was last year?", h: "شغلك أصعب ولا أسهل من السنة اللي فاتت؟", m: "My job is harder than before because I work longer hours.", w: ["hard", "hours"], e: "Why is it harder?", eh: "أصعب ليه؟", em: "It is harder because we have more work." },
    { q: "Who is the most organised person in your family?", h: "مين أكتر واحد منظّم في عيلتك؟", m: "My sister is the most organised person in our family.", w: ["organise"], e: "What does she organise?", eh: "بتنظّم إيه؟", em: "She organises the money and the bills." },
    { q: "Do you study better in the morning or at night?", h: "بتذاكر أحسن الصبح ولا بالليل؟", m: "I study better at night because the house is quieter.", w: ["better", "quiet"], e: "Why is the night better?", eh: "الليل أحسن ليه؟", em: "The night is quieter than the day." },
    { q: "Is travelling by train cheaper than flying?", h: "القطر أرخص من الطيارة؟", m: "The train is cheaper than the plane, but it is slower.", w: ["cheap", "slow"], e: "Which one is faster?", eh: "أنهي أسرع؟", em: "The plane is faster than the train." },
    { q: "Which is more important to you: a good salary or free time?", h: "الأهم ليك: مرتب كويس ولا وقت فاضي؟", m: "Free time is more important to me than a bigger salary.", w: ["salary", "important"], e: "Why is that?", eh: "ليه كده؟", em: "Because I am tired after long hours." },
    { q: "Are people friendlier in your village than in the city?", h: "الناس في قريتك أودّ من المدينة؟", m: "Yes, people in my village are friendlier and calmer than in the city.", w: ["people", "neighbour", "city"], e: "Why do you think so?", eh: "بتفتكر كده ليه؟", em: "Because everybody knows everybody." },
    { q: "What is the busiest day of your week?", h: "أكتر يوم مشغول في أسبوعك؟", m: "Friday is the busiest day, because the shop is full.", w: ["busy", "full"], e: "Why is it so busy?", eh: "مشغول كده ليه؟", em: "Because all the families come to the market." },
    { q: "Is your phone more useful or more annoying than your laptop?", h: "تليفونك أنفع ولا أزعج من اللابتوب؟", m: "My phone is more useful than my laptop when I travel.", w: ["useful", "computer"], e: "When do you use the laptop?", eh: "بتستخدم اللابتوب إمتى؟", em: "I use the laptop for long reports." },
    { q: "Do you feel more confident at work than a year ago?", h: "حاسس إنك واثق في شغلك أكتر من سنة فاتت؟", m: "Yes, I feel more confident now because I know the people.", w: ["confident"], e: "What changed?", eh: "إيه اللي اتغير؟", em: "I know the work better now." },
    { q: "Which season is worse for you: summer or winter?", h: "أنهي فصل أصعب عليك: الصيف ولا الشتا؟", m: "Summer is worse for me because the nights are shorter.", w: ["summer", "winter"], e: "Why is summer worse?", eh: "الصيف أصعب ليه؟", em: "It is hotter and I sleep badly." },
    { q: "Is it easier to save money now than before?", h: "التوفير دلوقتي أسهل من الأول؟", m: "It is harder now, because everything is more expensive.", w: ["hard", "expensive"], e: "What is more expensive?", eh: "إيه اللي غلا؟", em: "Food and transport are more expensive." },
    { q: "What is the best thing about your neighbourhood?", h: "أحسن حاجة في منطقتك إيه؟", m: "The best thing is the market, because it is closer than the big shops.", w: ["market", "close"], e: "What is the worst thing?", eh: "وأوحش حاجة؟", em: "The street is noisier at night." },
    { q: "Who works the longest hours in your family?", h: "مين بيشتغل أكتر ساعات في عيلتك؟", m: "My father works the longest hours, and he is always tired.", w: ["hours", "tired"], e: "Does he like his work?", eh: "بيحب شغله؟", em: "Yes, but it is harder than before." },
    { q: "Is the night train better than the morning one?", h: "قطر الليل أحسن من قطر الصبح؟", m: "The night train is slower, but it is more comfortable.", w: ["night", "train", "slow"], e: "Which one do you take?", eh: "بتروح بأنهي واحد؟", em: "I take the night train because I sleep on it." },
    { q: "Do you learn better alone or with a teacher?", h: "بتتعلم أحسن لوحدك ولا مع مدرس؟", m: "I learn better with a teacher, because she corrects my mistakes.", w: ["better", "teacher", "mistake"], e: "What mistakes do you make most?", eh: "بتغلط في إيه أكتر؟", em: "I make mistakes with past verbs." }
  ];

  BANK.B2 = [
    { q: "Have you ever had a job interview that went badly?", h: "حصلك انترفيو مشي وحش؟", m: "Yes, I have had two interviews, and my nerves made me forget my words.", w: ["interview", "nerves"], e: "What went wrong?", eh: "إيه اللي غلط؟", em: "I have arrived late and I have said nothing." },
    { q: "What is the longest you have ever waited at an airport?", h: "أطول استنى في مطار كان قد إيه؟", m: "I have waited six hours at the airport once.", w: ["waited", "airport", "hours"], e: "Why was it so long?", eh: "كان طويل كده ليه؟", em: "The flight has been cancelled." },
    { q: "Have you ever lost your purse or your money?", h: "ضيّعت شنطة فلوسك ولا فلوسك قبل كده؟", m: "I have lost my purse once, and I have found it again in the same shop.", w: ["lost", "purse", "money"], e: "Did you get it back?", eh: "رجع تاني؟", em: "Yes, a neighbour has found it." },
    { q: "Have you ever had a problem in a restaurant?", h: "حصلك مشكلة في مطعم قبل كده؟", m: "I have had a cold dish once, and they took it off the bill.", w: ["restaurant", "bill"], e: "Was the food cold?", eh: "الأكل كان بارد؟", em: "Yes, it has been cold and I have asked for another one." },
    { q: "How long have you lived in your current home?", h: "ساكن في بيتك الحالي من إمتى؟", m: "I have lived here for six years.", w: ["lived", "years"], e: "Have you changed anything in it?", eh: "غيّرت حاجة فيه؟", em: "I have painted the kitchen." },
    { q: "Have you ever been to the theatre?", h: "رحت مسرح قبل كده؟", m: "I have been to the theatre twice, and I have loved it both times.", w: ["theatre", "ticket"], e: "What did you see?", eh: "شوفت إيه؟", em: "I have seen a play about a storm at sea." },
    { q: "Have you ever run out of money before the end of the month?", h: "خلصت فلوسك قبل آخر الشهر قبل كده؟", m: "Yes, I have, and since then I have written every expense down.", w: ["money", "month"], e: "What did you do?", eh: "عملت إيه؟", em: "I have borrowed a little and I have paid it back." },
    { q: "Have you ever called a bank about a problem?", h: "كلمت بنك قبل كده في مشكلة؟", m: "I have called my bank twice because my card has been declined.", w: ["bank", "card", "declined"], e: "Did they fix it?", eh: "حلوها؟", em: "Yes, they have sent a new card." },
    { q: "What is the best dinner you have ever had?", h: "أحسن عشا أكلته في حياتك إيه؟", m: "The best dinner I have ever had was in a small restaurant near the sea.", w: ["dinner", "restaurant"], e: "Who cooked it?", eh: "مين طبخه؟", em: "A family there has cooked it for us." },
    { q: "Have you ever broken something expensive?", h: "كسرت حاجة غالية قبل كده؟", m: "I have broken a window once, and I have paid for the glass.", w: ["window", "expensive", "paid"], e: "How much did you pay?", eh: "دفعت كام؟", em: "I have paid for the repair last month." },
    { q: "Have you ever worked all night?", h: "اشتغلت ليلة كاملة قبل كده؟", m: "I have worked three nights this winter, and I have never slept well after them.", w: ["work", "night", "winter"], e: "How did you feel?", eh: "حسيت بإيه؟", em: "I have felt tired for two days." },
    { q: "Have you ever had to explain a mistake to your boss?", h: "اضطريت تشرح غلطة لمديرك قبل كده؟", m: "Yes, I have, and I have learned to check my work twice.", w: ["mistake", "explain"], e: "How did he react?", eh: "رد فعل إيه؟", em: "He has listened and we have fixed it together." },
    { q: "How has your English changed since you started reading stories?", h: "إنجليزيتك اتغيرت إزاي من لما بدأت تقرا قصص؟", m: "I have learned many words, and I have started to read faster.", w: ["words", "faster", "story"], e: "Which story has helped you most?", eh: "أنهي قصة ساعدتك أكتر؟", em: "The Last Leaf has helped me most." },
    { q: "Have you ever had a doctor say something that worried you?", h: "دكتور قالك حاجة قلقتك قبل كده؟", m: "Yes, I have, but it has not been serious, and the medicine has helped.", w: ["doctor", "medicine"], e: "What did he say?", eh: "قال إيه؟", em: "He has told me to sleep more." },
    { q: "What have you done this week that you are proud of?", h: "عملت إيه الأسبوع ده وإنت فخور بيه؟", m: "I have finished a long report and I have helped a new colleague.", w: ["finished", "work"], e: "Was it difficult?", eh: "كان صعب؟", em: "It has been difficult, but I have finished it." },
    { q: "Have you ever waited for a train in the cold?", h: "استنيت قطر في الشتا قبل كده؟", m: "I have waited for a train in the cold for two hours, and my hands were frozen.", w: ["waited", "train", "cold"], e: "What did you do?", eh: "عملت إيه؟", em: "I have bought another ticket and I have waited inside." }
  ];

  BANK.C1 = [
    { q: "If you borrowed something expensive and lost it, what would you do?", h: "لو استلفت حاجة غالية وضيّعتها، هتعمل إيه؟", m: "If I borrowed a necklace and lost it, I would tell the truth and pay the debt.", w: ["borrowed", "necklace", "truth"], e: "Would you tell the owner at once?", eh: "هتقول لصاحبها على طول؟", em: "I would tell the owner at once and offer to pay." },
    { q: "If you had three wishes, what would you wish for?", h: "لو عندك ٣ أمنيات، هتتمنى إيه؟", m: "If I had three wishes, I would wish for health and enough money for my family.", w: ["wish", "money", "work"], e: "Would you wish for money first?", eh: "هتتمنى فلوس الأول؟", em: "No, I would wish for health first." },
    { q: "If a promise you made caused a problem at work, who would be responsible?", h: "لو وعد وعدته سبّب مشكلة في الشغل، مين المسؤول؟", m: "If my promise caused the problem, I would be responsible, and I would say so first.", w: ["promise", "responsibility", "work"], e: "Would you tell your manager?", eh: "هتقول لمديرك؟", em: "I would tell him before he hears it from someone else." },
    { q: "If you could change one decision from last year, what would it be?", h: "لو تغيّر قرار واحد من السنة اللي فاتت، يكون إيه؟", m: "If I could change one decision, I would not regret it; I would just start earlier.", w: ["decision", "regret", "year"], e: "Why that one?", eh: "ليه ده؟", em: "Because I lost a year waiting for the perfect time." },
    { q: "If your neighbour's cows walked into your yard, what would you do?", h: "لو بقر جارك دخلت فنائك، هتعمل إيه؟", m: "If my neighbour's cows walked into my yard, I would close the gate and call him politely.", w: ["neighbour", "yard", "cows"], e: "Would you be angry?", eh: "هتزعل؟", em: "I would be angry, but I would still speak to him politely." },
    { q: "If you disagreed with your manager in a meeting, how would you say it?", h: "لو اختلفت مع مديرك في اجتماع، هتقولها إزاي؟", m: "In a meeting, I would disagree honestly and with respect, then ask for five minutes to check the numbers.", w: ["meeting", "honest", "respect"], e: "Would you say it in front of everyone?", eh: "هتقولها قدام الكل؟", em: "I would say it in the meeting, but quietly and with respect." },
    { q: "If you wanted a raise, how would you ask for it?", h: "لو عايز زيادة، هتطلبها إزاي؟", m: "If I wanted a raise, I would ask for a meeting and put my reasons in a short note.", w: ["raise", "note", "meeting"], e: "Would you ask in writing?", eh: "هتطلبها مكتوبة؟", em: "Yes, I would put the main points in a note first." },
    { q: "If a friend invited you to work abroad for a year, would you go?", h: "لو صاحبك عرض عليك تشتغل برة سنة، هتروح؟", m: "If a friend found me work abroad for a year, I would go, but I would come back every summer.", w: ["abroad", "friend", "work"], e: "What would you miss?", eh: "هتفتقد إيه؟", em: "I would miss my family and the food." },
    { q: "If a friend asked you to lend him money, what would you say?", h: "لو صاحبك طلب منك تسلفه فلوس، هتقول إيه؟", m: "If a friend asked me to lend him money, I would ask what it is for, and I would not create a debt between us.", w: ["lend", "money", "debt"], e: "Would you lend a small amount?", eh: "هتسلفه مبلغ صغير؟", em: "I would give a small amount and say it is not a debt." },
    { q: "If a friend from abroad visited you, where would you take him?", h: "لو صاحبك من برة زارك، هتاخده فين؟", m: "If a friend came from abroad, I would treat him to dinner and walk with him in the old market.", w: ["abroad", "treat", "market"], e: "What would you cook for him?", eh: "هتعمله أكل إيه؟", em: "I would treat him to fish and rice." },
    { q: "If a shop quoted you a price and then asked for more, what would you do?", h: "لو محل قالك سعر وبعدين طلب أكتر، هتعمل إيه؟", m: "If a shop asked for more than the price we agreed, I would ask for the bill and pay only the first price.", w: ["price", "honest", "money"], e: "Would you argue?", eh: "هتتناقش؟", em: "I would stay calm and ask for the bill." },
    { q: "If a package arrived at the wrong address, what would you do?", h: "لو طرد وصل لعنوان غلط، هتعمل إيه؟", m: "If a package came to the wrong address, I would read the note on it and call the number.", w: ["package", "note", "call"], e: "Would you open it?", eh: "هتفتحه؟", em: "No, I would not open a package that is not mine." },
    { q: "If your project was late, what would you tell your team?", h: "لو مشروعك اتأخر، هتقول لفريقك إيه؟", m: "If my project was late, I would tell the team early, show the reason, and ask for help.", w: ["project", "work", "question"], e: "Would you hide it?", eh: "هتخبيها؟", em: "No, hiding it would make the work worse." },
    { q: "If a friend abroad asked how life is, what would you say?", h: "لو صاحبك من برة سألك الحياة عاملة إيه، هتقول إيه؟", m: "I would say life is busy but fair, and I would ask him the same question.", w: ["abroad", "friend", "busy"], e: "Would you tell him the truth?", eh: "هتقول له الحقيقة؟", em: "I would tell him the truth, but with a smile." },
    { q: "If your street were too noisy in summer, what would you do?", h: "لو شارعك مليان دوشة في الصيف، هتعمل إيه؟", m: "If my street were too noisy in summer, I would close the window and look for a quiet room at the back.", w: ["quiet", "summer", "street"], e: "Would you complain?", eh: "هتشتكي؟", em: "I would speak to the neighbours first." },
    { q: "If you had to pass an exam next month, how would you learn?", h: "لو عندك امتحان الشهر الجاي، هتذاكر إزاي؟", m: "If I had an exam next month, I would learn a little every morning and start early.", w: ["exam", "morning", "book"], e: "How many hours a day?", eh: "كام ساعة في اليوم؟", em: "I would learn for one hour every morning." }
  ];

  BANK.C2 = [
    { q: "If you had to defend one decision you made this year, which would you choose?", h: "لو لازم تدافع عن قرار خدته السنة دي، تختار أنهي؟", m: "If I had to defend one decision, I would choose to change jobs, because I have learned more in six months than in three years.", w: ["decision", "choose", "year"], e: "Would you take it again?", eh: "هتاخده تاني؟", em: "I would take the same decision, but I would ask for more money." },
    { q: "Have you ever refused work because the price was too low?", h: "رفضت شغل قبل كده لأن السعر كان قليل؟", m: "I have refused one job because the price was too low, and it was the right decision.", w: ["refuse", "work", "money"], e: "Did they come back?", eh: "رجعوا لك؟", em: "They came back a month later with a better price." },
    { q: "If a mechanic quoted you a price and then doubled it, what would you do?", h: "لو الميكانيكي قالك سعر وبعدين ضاعفه، هتعمل إيه؟", m: "If a mechanic doubled the price, I would ask for the bill and refuse to pay the extra.", w: ["mechanic", "bill", "work"], e: "Would you pay anything?", eh: "هتدفع حاجة؟", em: "I would pay for the work we agreed, and nothing more." },
    { q: "Have you ever had to hand over work you cared about?", h: "سلّمت شغل كنت بتحبه لحد قبل كده؟", m: "I have handed over two projects, and both times I have written a short note first.", w: ["project", "work", "written"], e: "Was it hard?", eh: "كان صعب؟", em: "It has been hard, because the new person has changed everything." },
    { q: "If you could change one rule in football, what would it be?", h: "لو تغيّر قاعدة واحدة في الكورة، تكون إيه؟", m: "If I could change one rule, I would stop the match clock when the ball is out.", w: ["match", "football", "lost"], e: "Would that help your team?", eh: "ده هيساعد فريقك؟", em: "It would help every team that plays fair." },
    { q: "What would you have done differently in your last big project?", h: "كنت هتعمل إيه غير كده في آخر مشروع كبير؟", m: "I would have asked more questions at the start, because half the problems came from things nobody had said.", w: ["project", "question", "known"], e: "Who would you have asked?", eh: "كنت هتسأل مين؟", em: "I would have asked the client to write the numbers down." },
    { q: "Do you think justice is always fair? Why or why not?", h: "بتفتكر العدالة دايمًا عادلة؟ ليه؟", m: "I don't think justice is always fair, because the person with the better lawyer usually speaks louder.", w: ["justice", "lawyer", "judge"], e: "What would make it fairer?", eh: "إيه اللي يخليها أعدل؟", em: "If legal help were free, the courts would be fairer." },
    { q: "If you were the judge in a difficult case, what would you look for first?", h: "لو إنت القاضي في قضية صعبة، هتدور على إيه الأول؟", m: "If I were the judge, I would look for the honest details first, not the loudest voice.", w: ["judge", "lawyer", "people"], e: "Would you trust the lawyer?", eh: "هتثق في المحامي؟", em: "I would listen to both lawyers, then read the papers again." },
    { q: "What is something you have learned the hard way?", h: "إيه الحاجة اللي اتعلمتها بالعافية؟", m: "I have learned the hard way that a promise without a date is not a promise.", w: ["learned", "hard"], e: "Who taught you that?", eh: "مين علّمك كده؟", em: "A shopkeeper has taught me that, and I have never forgotten it." },
    { q: "Have you ever kept a promise that cost you money?", h: "وفيت بوعد كلّفك فلوس قبل كده؟", m: "I have kept one, and it has cost me a week's pay, but people still respect me.", w: ["money", "people", "paid"], e: "Would you do it again?", eh: "هتعملها تاني؟", em: "I would keep the same promise, because respect has paid me back." },
    { q: "If your team lost a match because of one mistake, what would you say to the player?", h: "لو فريقك خسر ماتش بسبب غلطة واحدة، هتقول للاعب إيه؟", m: "If a player lost us the match, I would say it in private and give him the next game.", w: ["match", "lost", "work"], e: "Would you drop him?", eh: "هتستبعده؟", em: "I would not drop him; I would give him the next match." },
    { q: "What would you do if a customer refused to pay for finished work?", h: "لو عميل رفض يدفع لشغل خلص، هتعمل إيه؟", m: "If a customer refused to pay, I would send the signed terms and stop the next delivery.", w: ["refuse", "bill", "work"], e: "Would you go to court?", eh: "هتروح المحكمة؟", em: "I would go to court only if the amount were big enough." },
    { q: "Have you ever changed your mind after hearing a good argument?", h: "غيّرت رأيك بعد كلام منطقي سمعته؟", m: "I have changed my mind twice this year, and both times the other person had better numbers than me.", w: ["mind", "year", "people"], e: "What changed it?", eh: "إيه اللي غيّره؟", em: "The numbers have shown me that I was wrong." },
    { q: "If you had a small farm, what would you grow in winter?", h: "لو عندك مزرعة صغيرة، هتزرع إيه في الشتا؟", m: "If I had a farm, I would grow winter vegetables and keep the gate closed.", w: ["farm", "winter", "close"], e: "Who would help you?", eh: "مين هيساعدك؟", em: "My neighbour would help me with the heavy work." },
    { q: "If you were in prison for something you did not do, what would you do?", h: "لو كنت في السجن على حاجة ما عملتهاش، هتعمل إيه؟", m: "If I were a prisoner for something I did not do, I would ask for a lawyer and write every detail down.", w: ["prisoner", "innocent", "lawyer"], e: "Would you stay calm?", eh: "هتفضل هادي؟", em: "I would stay calm and write everything, because anger has never helped anyone." },
    { q: "If you had to choose between being respected and being liked, which would you choose?", h: "لو تختار بين إن الناس تحترمك أو تحبك، تختار إيه؟", m: "If I had to choose, I would choose respect, because it lasts longer than a good mood.", w: ["choose", "people", "good"], e: "Can you have both?", eh: "ينفع الاتنين؟", em: "If you are honest and calm, you can have both." }
  ];

  /* ================= أدوات التحليل ================= */
  var IRR = {
    go: "went", have: "had", do: "did", say: "said", get: "got", make: "made",
    know: "knew", think: "thought", take: "took", see: "saw", come: "came",
    give: "gave", find: "found", tell: "told", feel: "felt", leave: "left",
    bring: "brought", buy: "bought", eat: "ate", drink: "drank", run: "ran",
    swim: "swam", write: "wrote", read: "read", speak: "spoke", break: "broke",
    sleep: "slept", wake: "woke", begin: "began", lose: "lost", pay: "paid",
    meet: "met", sit: "sat", stand: "stood", understand: "understood",
    wear: "wore", win: "won", catch: "caught", teach: "taught", fly: "flew",
    drive: "drove", build: "built", send: "sent", spend: "spent", sell: "sold",
    choose: "chose", fall: "fell", grow: "grew", hear: "heard", keep: "kept",
    hold: "held", put: "put", cut: "cut", hit: "hit", let: "let", shut: "shut",
    hurt: "hurt", cost: "cost", become: "became", spend2: "spent"
  };
  var BASE = ("go like want need work live play eat drink have do say think know come take make get give see look " +
    "feel walk read write study teach help start open close call buy bring wear watch wash try carry enjoy finish " +
    "visit travel drive cook clean sleep wake sit stand run swim sing dance smile laugh cry speak listen ask answer " +
    "remember forget understand mean show tell find keep put become begin leave meet pay sell send spend build " +
    "break choose fall fight grow hear hold lose ride ring rise shake shine shoot shut sink steal stick strike " +
    "sweep throw win write rain stop rain").split(" ");
  var ADJ_ED = { tired: 1, excited: 1, interested: 1, bored: 1, scared: 1, worried: 1, married: 1, crowded: 1, "needed": 0 };
  var AUX = { "do": 1, "does": 1, "did": 1, "don't": 1, "doesn't": 1, "didn't": 1, "will": 1, "would": 1, "can": 1, "could": 1, "should": 1, "must": 1, "may": 1, "might": 1, "to": 1, "not": 1 };
  var NOUNS_AFTER_BE = "student teacher doctor engineer nurse driver baker waiter farmer pilot dentist lawyer manager cook singer writer mechanic".split(" ");
  var NOUNS_AFTER_HAVE = "car bike bicycle phone house flat job dog cat brother sister friend computer".split(" ");
  var WRONG_PAST = {
    goed: "went", eated: "ate", buyed: "bought", runned: "ran", swimmed: "swam",
    writed: "wrote", teached: "taught", taked: "took", maked: "made", comed: "came",
    doed: "did", haved: "had", getted: "got", knowed: "knew", thinked: "thought",
    speaked: "spoke", breaked: "broke", drinked: "drank", sleeped: "slept",
    feeled: "felt", bringed: "brought", catched: "caught", flied: "flew",
    understanded: "understood", beginned: "began", losed: "lost", finded: "found",
    gived: "gave", leaved: "left", payed: "paid", meeted: "met", winned: "won",
    selled: "sold", builded: "built", sendded: "sent", spended: "spent", chosed: "chose"
  };

  function words(s) {
    return String(s == null ? "" : s).toLowerCase().replace(/\u2019/g, "'")
      .replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(function (x) { return !!x; });
  }
  function inList(a, v) { for (var i = 0; i < a.length; i++) { if (a[i] === v) return true; } return false; }

  function forms(w) {
    var out = [w], i;
    if (/y$/.test(w)) { out.push(w.slice(0, -1) + "ies", w.slice(0, -1) + "ied"); }
    if (/e$/.test(w)) { out.push(w + "d", w + "s", w.slice(0, -1) + "ing"); }
    else { out.push(w + "s", w + "ed", w + "ing"); }
    if (/[^aeiou][aeiou][^aeiouwxy]$/.test(w)) { var d = w + w.slice(-1); out.push(d + "ed", d + "ing"); }
    for (i in IRR) { if (IRR.hasOwnProperty(i)) { if (IRR[i] === w) out.push(i); if (i === w) out.push(IRR[i]); } }
    if (/ed$/.test(w)) out.push(w.slice(0, -2), w.slice(0, -1));
    if (/s$/.test(w)) out.push(w.slice(0, -1));
    if (/ing$/.test(w)) out.push(w.slice(0, -3), w.slice(0, -3) + "e");
    return out;
  }

  function hasStruct(kind, toks, nt, raw) {
    var i, t;
    if (kind === "mix") return hasStruct("perfect", toks, nt, raw) || hasStruct("cond", toks, nt, raw) || hasStruct("comp", toks, nt, raw);
    if (kind === "present") {
      for (i = 0; i < toks.length; i++) {
        t = toks[i];
        if (t === "am" || t === "is" || t === "are" || t === "do" || t === "does" || t === "don't" || t === "doesn't" || t === "isn't" || t === "aren't") return true;
        if (t === "usually" || t === "always" || t === "often" || t === "sometimes" || t === "never" || t === "every") return true;
        if ((t === "i" || t === "you" || t === "we" || t === "they" || t === "he" || t === "she" || t === "it") && toks[i + 1] && inList(BASE, toks[i + 1])) return true;
        if (t === "there" && (toks[i + 1] === "is" || toks[i + 1] === "are")) return true;
      }
      return false;
    }
    if (kind === "past") {
      for (i = 0; i < toks.length; i++) {
        t = toks[i];
        if (t === "did" || t === "didn't" || t === "was" || t === "were") return true;
        for (var b in IRR) { if (IRR.hasOwnProperty(b) && IRR[b] === t) return true; }
        if (/ed$/.test(t) && t.length > 3 && !ADJ_ED[t]) return true;
      }
      return false;
    }
    if (kind === "comp") {
      if (/(more|less|fewer)\s+\w+\s+than/.test(nt)) return true;
      if (/\b\w{3,}(er|ier)\s+than\b/.test(nt)) return true;
      if (/\b(better|worse|best|worst|more|most)\b/.test(nt)) return true;
      if (/\bas\s+\w+\s+as\b/.test(nt)) return true;
      return false;
    }
    if (kind === "perfect") {
      if (/\b(have|has|'ve|'s)\s+(been|gone|done|seen|had|made|taken|eaten|written|spoken|broken|lost|found|bought|given|known|run|come|become|felt|left|met|paid|read|said|sold|sent|shown|spent|told|thought|understood|won|worn|heard|kept|held|built|brought|caught|chosen|driven|fallen|forgotten|got|gotten|\w+ed)\b/.test(nt)) return true;
      if (/\bhave\s+you\s+ever\b/.test(nt)) return true;
      if (/\b(never|already|yet|since)\b/.test(nt) && /\b(have|has|'ve)\b/.test(nt)) return true;
      return false;
    }
    if (kind === "cond") {
      if (/\bif\b/.test(nt) && /\b(would|will|'ll|were|had|could|might|can)\b/.test(nt)) return true;
      if (/\bunless\b/.test(nt)) return true;
      if (/\bif i were you\b/.test(nt)) return true;
      return false;
    }
    return false;
  }

  function findFix(raw) {
    var low = " " + String(raw).toLowerCase().replace(/\u2019/g, "'").replace(/\s+/g, " ") + " ";
    var m, i, toks = words(raw);

    /* 1) أداة نكرة ناقصة */
    m = /\b(am|is|are|was|were)\s+(student|teacher|doctor|engineer|nurse|driver|baker|waiter|farmer|pilot|dentist|lawyer|manager|cook|singer|writer|mechanic)\b/.exec(low);
    if (m) return mkFix(raw, m[0], m[1] + " a " + m[2], "a قبل الاسم المفرد");
    m = /\b(have|has)\s+(car|bike|bicycle|phone|house|flat|job|dog|cat|brother|sister|friend|computer)\b/.exec(low);
    if (m) return mkFix(raw, m[0], m[1] + " a " + m[2], "a قبل الاسم المفرد");

    /* 2) ناقص s مع he / she / it */
    for (i = 0; i < toks.length - 1; i++) {
      if ((toks[i] === "he" || toks[i] === "she" || toks[i] === "it") && inList(BASE, toks[i + 1])) {
        if (i > 0 && AUX[toks[i - 1]]) continue;
        var v = toks[i + 1];
        var vs = /(s|sh|ch|x|o)$/.test(v) ? v + "es" : (/[^aeiou]y$/.test(v) ? v.slice(0, -1) + "ies" : v + "s");
        return mkFix(raw, toks[i] + " " + v, toks[i] + " " + vs, "s مع he / she / it");
      }
    }

    /* 3) صيغة ماضي غلط من قايمة صغيرة */
    for (i = 0; i < toks.length; i++) {
      if (WRONG_PAST.hasOwnProperty(toks[i])) {
        return mkFix(raw, toks[i], WRONG_PAST[toks[i]], "الماضي الشاذ");
      }
    }
    m = /\b(did|didn't|did not)\s+(went|ate|bought|saw|came|took|made|got|had|said|knew|thought|gave|found|told|felt|left|brought|drank|ran|swam|wrote|spoke|broke|slept|lost|paid|met|understood|wore|won|caught|taught|flew|drove|built|sent|spent|sold|chose|fell|grew|heard|kept|held)\b/.exec(low);
    if (m) {
      var base = m[2], k;
      for (k in IRR) { if (IRR.hasOwnProperty(k) && IRR[k] === m[2]) { base = k; break; } }
      return mkFix(raw, m[0], m[1] + " " + base, "بعد did الفعل يرجع أصله");
    }

    /* 4) more + مقارنة */
    m = /\bmore\s+(better|worse|easier|harder|cheaper|bigger|smaller|faster|slower)\b/.exec(low);
    if (m) return mkFix(raw, m[0], m[1], "مش more مع صيغة مقارنة");
    return null;
  }
  function mkFix(raw, bad, good, why) {
    return { bad: bad, good: good, why: why };
  }

  function judge(text, item, level) {
    var toks = words(text), set = {}, i, j, w, fs, hit;
    for (i = 0; i < toks.length; i++) set[toks[i]] = 1;
    var nt = " " + toks.join(" ") + " ";
    var used = [], missed = [];
    for (i = 0; i < item.w.length; i++) {
      w = String(item.w[i]).toLowerCase();
      hit = false;
      if (w.indexOf(" ") > -1) { if (nt.indexOf(" " + w + " ") > -1) hit = true; }
      else {
        fs = forms(w);
        for (j = 0; j < fs.length; j++) { if (set[fs[j]]) { hit = true; break; } }
      }
      if (hit) used.push(w); else missed.push(w);
    }
    var st = STRUCT[level] || "present";
    var struct = toks.length >= 3 ? hasStruct(st, toks, nt, text) : false;
    var sentences = (String(text).match(/[.!?]/g) || []).length;
    return {
      used: used, missed: missed, struct: struct,
      shape: { words: toks.length, sentences: sentences },
      fix: findFix(text)
    };
  }

  function metaLine(j, item) {
    return { u: j.used.length, t: item.w.length, st: j.struct, short: j.shape.words < 3, lvl: S.level };
  }
  function metaText(m) {
    if (!m) return "";
    var parts = [m.u + "/" + m.t + " " + t("meta")];
    if (m.short) parts.push(t("short"));
    else parts.push(stName(STRUCT[m.lvl]) + " " + (m.st ? "✓" : "—"));
    return parts.join(" · ");
  }

  /* ================= الحالة ================= */
  var S = null;
  var nudgeT = null, nudgeN = 0, nudgeMs = NUDGE_MS;

  function curLevel() {
    var v = null;
    try { v = localStorage.getItem(K_LEVEL); } catch (e) {}
    if (v && LEVELS.indexOf(v) > -1) return v;
    try { v = localStorage.getItem("hk_last_level"); } catch (e) {}
    if (v && LEVELS.indexOf(v) > -1) return v;
    return "A1";
  }
  function appRead() {
    try {
      var o = JSON.parse(localStorage.getItem(K_APP) || "{}");
      return o.read || {};
    } catch (e) { return {}; }
  }
  function levelDone(level) {
    var arr = window.STORIES || [], read = appRead(), i, total = 0, done = 0;
    for (i = 0; i < arr.length; i++) {
      if (arr[i] && arr[i].level === level) { total++; if (read[arr[i].id]) done++; }
    }
    return total > 0 && done >= total;
  }
  function fresh(level, mode) {
    var keep = (S && S.doneLevels) ? S.doneLevels : {};
    return {
      v: V, level: level || curLevel(), mode: mode || "session",
      turns: 0, msgs: [], log: [], asked: [], cur: null, stage: 0,
      done: false, doneLevels: keep, startedAt: Date.now()
    };
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(K_TALK) || "null");
      if (!o || o.v !== V || !o.msgs) return null;
      if (!o.log) o.log = [];
      if (!o.asked) o.asked = [];
      if (!o.doneLevels) o.doneLevels = {};
      return o;
    } catch (e) { return null; }
  }
  function save() {
    if (!S) return;
    if (S.msgs.length > MAX_MSGS) S.msgs = S.msgs.slice(S.msgs.length - MAX_MSGS);
    try { localStorage.setItem(K_TALK, JSON.stringify(S)); }
    catch (e) { toast(t("saveFail")); }
  }
  function push(m) { m.ts = m.ts || Date.now(); S.msgs.push(m); save(); }
  function toast(msg) {
    var el = document.getElementById("toast");
    if (el) { el.textContent = msg; el.className = "on"; clearTimeout(el._t); el._t = setTimeout(function () { el.className = ""; }, 2200); return; }
    var h = document.getElementById("hktToast");
    if (!h) { h = document.createElement("div"); h.id = "hktToast"; document.body.appendChild(h); }
    h.textContent = msg; h.className = "on";
    clearTimeout(h._t); h._t = setTimeout(function () { h.className = ""; }, 2200);
  }

  /* ================= الواجهة ================= */
  var UI = { ov: null, body: null, ta: null, view: "pick", pickLevel: null };

  function css() {
    var st = document.getElementById("hktCSS");
    if (st) return;
    st = document.createElement("style");
    st.id = "hktCSS";
    st.textContent = [
      '#hktOv{position:fixed;inset:0;z-index:520;background:var(--line-2);display:flex;align-items:flex-end;justify-content:center;font-family:"Cairo","Segoe UI",Tahoma,system-ui,sans-serif;direction:rtl}',
      '#hktOv.off{display:none}',
      '#hktPanel{width:100%;max-width:560px;height:92vh;max-height:92vh;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:20px 20px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -10px 40px var(--line-2)}',
      '@media(min-width:640px){#hktOv{align-items:center;padding:18px}#hktPanel{height:84vh;max-height:84vh;border-radius:20px}}',
      '.hkt-head{display:flex;align-items:center;gap:10px;padding:11px 12px;background:var(--surface-2);border-bottom:1px solid var(--line);flex:0 0 auto}',
      '.hkt-ht{flex:1;min-width:0;display:flex;flex-direction:column}',
      '.hkt-ht b{font-size:15px;font-weight:800;color:var(--ink)}',
      '.hkt-ht span{font-size:11.5px;font-weight:700;color:var(--ink-2);margin-top:1px}',
      '.hkt-x,.hkt-fin{flex:0 0 auto;min-width:34px;height:34px;border-radius:11px;background:var(--surface-2);border:1px solid var(--line);color:var(--ink);font:800 13px/1 "Cairo",sans-serif;display:grid;place-items:center;padding:0 9px;cursor:pointer}',
      '.hkt-x:active,.hkt-fin:active{background:var(--surface-3)}',
      '.hkt-body{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 6px;display:flex;flex-direction:column;gap:9px}',
      '.hkt-row{display:flex;justify-content:flex-start}',
      '.hkt-row.me{justify-content:flex-end}',
      '.hkt-bub{max-width:90%;border-radius:16px;padding:9px 11px;background:var(--surface-2);border:1px solid var(--line);color:var(--ink)}',
      '.hkt-bub.me{background:var(--surface-2);border-color:var(--line);color:var(--ok-l)}',
      '.hkt-bub.fix{background:var(--surface);border-color:var(--line);color:var(--gold);max-width:94%;font-size:13px;line-height:1.7}',
      '.hkt-lbl{font-size:10.5px;font-weight:800;color:var(--ink-2);margin-bottom:3px}',
      '.hkt-bub.me .hkt-lbl{color:var(--ink)}',
      '.hkt-en{margin:0;font-family:"Lora",Georgia,"Times New Roman",serif;font-size:15.5px;line-height:1.55;color:var(--ink)}',
      '.hkt-bub.me .hkt-en{color:var(--ok-l)}',
      '.hkt-en.q{font-weight:600}',
      '.hkt-leadline{margin:0 0 5px;font-size:13px;line-height:1.5;color:var(--ink)}',
      '.hkt-hint{margin:5px 0 0;font-size:12.5px;line-height:1.6;color:var(--ink)}',
      '.hkt-hint span,.hkt-hint .hkt-hlbl{color:var(--ink-2);font-weight:800}',
      '.hkt-ex{margin-top:8px;background:transparent;border:1px solid var(--line);color:var(--ok-l);border-radius:10px;padding:5px 10px;font:800 12px/1 "Cairo",sans-serif;cursor:pointer}',
      '.hkt-ex:active{background:var(--surface-2)}',
      '.hkt-model{margin-top:8px;background:var(--bg);border:1px dashed var(--line);border-radius:10px;padding:8px 10px}',
      '.hkt-model span{display:block;font-size:10.5px;font-weight:800;color:var(--ink-2);margin-bottom:3px}',
      '.hkt-model p{margin:0;font-family:"Lora",Georgia,serif;font-size:14px;line-height:1.55;color:var(--brand);text-align:left}',
      '.hkt-meta{margin-top:6px;font-size:11px;font-weight:700;color:var(--ink-2);direction:rtl;text-align:right}',
      '.hkt-fixtag{display:inline-block;background:var(--surface-2);color:var(--gold);border-radius:7px;padding:1px 6px;font-size:10.5px;font-weight:800;margin-inline-end:5px}',
      '.hkt-bad{text-decoration:line-through;text-decoration-color:var(--bad);color:var(--bad)}',
      '.hkt-good{color:var(--ok-l);font-weight:700}',
      '.hkt-why{color:var(--warm);font-size:11.5px}',
      '.hkt-pick{display:flex;flex-direction:column;gap:10px;padding:6px 2px 10px}',
      '.hkt-pick .hkt-plead{margin:0;font-size:13px;font-weight:800;color:var(--ink)}',
      '.hkt-levels{display:flex;flex-wrap:wrap;gap:7px}',
      '.hkt-lv{background:var(--surface-2);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:6px 12px;font:800 12.5px/1.4 "Cairo",sans-serif;cursor:pointer}',
      '.hkt-lv.on{background:var(--ok);border-color:var(--line);color:var(--on-brand)}',
      '.hkt-big{display:block;width:100%;text-align:right;background:var(--ok);color:var(--on-brand);border:1px solid var(--line);border-radius:14px;padding:11px 13px;font:800 14px/1.3 "Cairo",sans-serif;cursor:pointer;box-shadow:0 3px 0 var(--line)}',
      '.hkt-big span{display:block;font-size:11.5px;font-weight:700;color:var(--on-ok);margin-top:2px}',
      '.hkt-big.ghost{background:var(--surface-2);color:var(--ink);border-color:var(--line);box-shadow:none}',
      '.hkt-big.ghost span{color:var(--ink-2)}',
      '.hkt-big:active{transform:translateY(2px);box-shadow:none}',
      '.hkt-sum{background:var(--surface-2);border:1px solid var(--line);border-radius:16px;padding:12px;margin:4px 0 6px}',
      '.hkt-sum h4{margin:0 0 2px;font-size:15px;font-weight:800;color:var(--ink)}',
      '.hkt-sum .hkt-ssub{font-size:11.5px;font-weight:700;color:var(--ink-2)}',
      '.hkt-block{margin-top:12px}',
      '.hkt-block>b{display:block;font-size:12px;font-weight:800;color:var(--ink);margin-bottom:5px}',
      '.hkt-chips{display:flex;flex-wrap:wrap;gap:5px}',
      '.hkt-chip{font:700 11.5px/1.4 "Nunito","Cairo",sans-serif;border-radius:8px;padding:3px 8px;direction:ltr}',
      '.hkt-chip.u{background:var(--surface-2);color:var(--ok-l);border:1px solid var(--line)}',
      '.hkt-chip.m{background:var(--surface-2);color:var(--ink);border:1px solid var(--line)}',
      '.hkt-bar{height:8px;background:var(--surface-2);border-radius:6px;overflow:hidden;margin-top:4px}',
      '.hkt-bar i{display:block;height:100%;background:var(--ok)}',
      '.hkt-pair{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:7px 9px;margin-top:6px}',
      '.hkt-pair .q{font-size:11.5px;color:var(--ink-2);margin:0 0 4px;direction:ltr;text-align:left}',
      '.hkt-pair .mine{margin:0;font-size:13px;color:var(--ok-l);direction:ltr;text-align:left;font-family:"Lora",Georgia,serif}',
      '.hkt-pair .mod{margin:4px 0 0;font-size:12.5px;color:var(--ink);direction:ltr;text-align:left;font-family:"Lora",Georgia,serif}',
      '.hkt-pair .mod b{color:var(--ink-2);font-family:"Cairo",sans-serif;font-size:10.5px;font-weight:800}',
      '.hkt-foot{flex:0 0 auto;border-top:1px solid var(--line);background:var(--surface-2);padding:8px 12px 10px}',
      '.hkt-note{margin:0 0 7px;font-size:11px;line-height:1.55;color:var(--ink-2)}',
      '.hkt-in{display:flex;align-items:flex-end;gap:7px;background:var(--surface-2);border:1px solid var(--line);border-radius:14px;padding:7px 8px}',
      '.hkt-in textarea{flex:1;min-width:0;background:transparent;border:0;outline:none;resize:none;color:var(--ink);font:15px/1.5 "Lora",Georgia,serif;max-height:96px;padding:2px 0}',
      '.hkt-in textarea::placeholder{color:var(--ink-2);font-family:"Cairo",sans-serif;font-size:13px}',
      '.hkt-send{flex:0 0 auto;width:38px;height:38px;border-radius:50%;background:var(--ok);color:var(--on-brand);border:1px solid var(--line);font:900 16px/1 "Cairo",sans-serif;display:grid;place-items:center;cursor:pointer}',
      '.hkt-send:active{transform:scale(.95)}',
      'html.hkt-lock,html.hkt-lock body{overflow:hidden}',
      '.hkt-acts{display:flex;gap:8px;flex-wrap:wrap}',
      '.hkt-acts .hkt-big{flex:1 1 44%;width:auto;text-align:center;padding:10px}',
      '#hktPanel.hkt-lang-en .hkt-note,#hktPanel.hkt-lang-en .hkt-plead{direction:ltr;text-align:left}',
      '#hktPanel.hkt-lang-en .hkt-hint{direction:rtl;text-align:right}',
      '#hktQuick{font-weight:800;flex:1 1 auto;min-width:0;white-space:nowrap;gap:5px;padding-inline:8px}',
      '#hktQuick .hkt-tx{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}',
      '#hktQuick>span:first-child{font-size:15px;line-height:1}',
      '#hktQuick .hkt-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--ok);margin-inline-start:5px;vertical-align:middle}'
    ].join("\n");
    document.head.appendChild(st);
  }

  function buildUI() {
    css();
    var ov = document.createElement("div");
    ov.id = "hktOv"; ov.className = "off";
    ov.innerHTML =
      '<div id="hktPanel" role="dialog" aria-modal="true" aria-labelledby="hktTitle">' +
        '<div class="hkt-head">' +
          '<button class="hkt-x" id="hktClose" type="button" aria-label="' + esc(t("close")) + '">✕</button>' +
          '<div class="hkt-ht"><b id="hktTitle">' + esc(t("title")) + '</b><span id="hktSub">' + esc(t("sub")) + '</span></div>' +
          '<button class="hkt-fin" id="hktFin" type="button">' + esc(t("finish")) + '</button>' +
        '</div>' +
        '<div class="hkt-body" id="hktBody" aria-live="polite"></div>' +
        '<div class="hkt-foot" id="hktFoot"></div>' +
      '</div>';
    document.body.appendChild(ov);
    UI.ov = ov; UI.body = $("#hktBody", ov); UI.foot = $("#hktFoot", ov); UI.sub = $("#hktSub", ov);
    UI.panel = $("#hktPanel", ov);
    $("#hktClose", ov).onclick = closePanel;
    $("#hktFin", ov).onclick = function () { finish(); };
    ov.addEventListener("click", function (e) { if (e.target === ov) closePanel(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && UI.ov && !UI.ov.classList.contains("off")) closePanel(); });
    UI.body.addEventListener("click", function (e) {
      var el = e.target;
      while (el && el !== UI.body && !(el.getAttribute && (el.getAttribute("data-ex") || el.getAttribute("data-go") || el.getAttribute("data-lv")))) el = el.parentNode;
      if (!el || el === UI.body || !el.getAttribute) return;
      var ex = el.getAttribute("data-ex");
      if (ex !== null && ex !== undefined) { toggleEx(el, ex); return; }
      var lv = el.getAttribute("data-lv");
      if (lv) { UI.pickLevel = lv; renderPick(); return; }
      var go = el.getAttribute("data-go");
      if (go === "session") { startSession(UI.pickLevel || curLevel()); return; }
      if (go === "open") { startOpen(UI.pickLevel || curLevel()); return; }
      if (go === "again") { startSession(S ? S.level : curLevel()); return; }
      if (go === "close") { closePanel(); return; }
    });
  }

  function toggleEx(btn, i) {
    var box = document.getElementById("hktModel" + i);
    if (!box) return;
    var on = box.hasAttribute("hidden");
    if (on) { box.removeAttribute("hidden"); btn.textContent = t("hideExample"); }
    else { box.setAttribute("hidden", "hidden"); btn.textContent = t("example"); }
  }

  function openPanel() {
    if (!UI.ov) buildUI();
    UI.ov.classList.remove("off");
    document.documentElement.classList.add("hkt-lock");
    if (S && S.msgs && S.msgs.length && !S.done) { UI.view = "chat"; }
    render();
  }
  function closePanel() {
    if (!UI.ov) return;
    UI.ov.classList.add("off");
    document.documentElement.classList.remove("hkt-lock");
    stopNudge();
  }

  function open(mode, level) {
    S = load();
    if (mode === "session") { startSession(level || curLevel()); return; }
    if (mode === "open") { startOpen(level || curLevel()); return; }
    if (S && S.msgs.length && !S.done) { UI.view = "chat"; openPanel(); return; }
    UI.pickLevel = (S && S.level) ? S.level : curLevel();
    UI.view = "pick";
    openPanel();
  }

  function render() {
    if (!UI.body) return;
    if (UI.panel) UI.panel.className = lang() === "en" ? "hkt-lang-en" : "";
    UI.sub.textContent = (S && S.level ? levelName(S.level) : levelName(UI.pickLevel || curLevel()));
    var fin = $("#hktFin");
    if (fin) fin.style.display = (S && !S.done && S.mode === "open" && S.msgs.length) ? "" : "none";
    if (UI.view === "pick" || !S || (!S.msgs.length && !S.done)) { renderPick(); return; }
    UI.body.innerHTML = msgsHTML() + (S.done ? summaryHTML() : "");
    var want = S.done ? "acts" : "input";
    if (UI.footMode !== want) { UI.footMode = want; renderFoot(); }
    if (S.done) {
      var sum = UI.body.querySelector(".hkt-sum");
      if (sum) {
        var br = UI.body.getBoundingClientRect(), sr = sum.getBoundingClientRect();
        UI.body.scrollTop += (sr.top - br.top) - 8;
      } else toBottom();
    } else toBottom();
  }

  function renderPick() {
    if (!UI.body) return;
    UI.view = "pick";
    UI.footMode = "pick";
    var lv = UI.pickLevel || curLevel(), i, chips = "";
    for (i = 0; i < LEVELS.length; i++) {
      chips += '<button type="button" class="hkt-lv' + (LEVELS[i] === lv ? " on" : "") + '" data-lv="' + LEVELS[i] + '">' + LEVELS[i] + "</button>";
    }
    var ready = levelDone(lv) ? '<p class="hkt-note">✓ ' + esc(t("levelDone")) + "</p>" : "";
    var last = (S && S.done && S.log.length) ? '<p class="hkt-note">' + esc(t("sessionOf") + " " + S.level + " · " + S.log.length + " " + t("judged")) + "</p>" : "";
    UI.body.innerHTML =
      '<div class="hkt-pick">' +
        '<p class="hkt-plead">' + esc(t("pick")) + "</p>" +
        '<p class="hkt-note" style="margin:0">' + esc(t("pickSub")) + "</p>" +
        '<div class="hkt-levels">' + chips + "</div>" +
        ready + last +
        '<button type="button" class="hkt-big" data-go="session">' + esc(t("session")) + "<span>" + esc(t("sessionSub")) + "</span></button>" +
        '<button type="button" class="hkt-big ghost" data-go="open">' + esc(t("chat")) + "<span>" + esc(t("chatSub")) + "</span></button>" +
      "</div>";
    UI.foot.innerHTML = '<p class="hkt-note">' + esc(t("note")) + "</p>";
  }

  function msgsHTML() {
    var out = "", i;
    for (i = 0; i < S.msgs.length; i++) out += msgHTML(S.msgs[i], i);
    return out;
  }

  function msgHTML(m, i) {
    if (m.r === "u") {
      return '<div class="hkt-row me"><div class="hkt-bub me">' +
        '<div class="hkt-lbl">' + esc(t("you")) + "</div>" +
        '<p class="hkt-en" dir="ltr">' + esc(m.x) + "</p>" +
        (m.meta ? '<div class="hkt-meta">' + esc(metaText(m.meta)) + "</div>" : "") +
        "</div></div>";
    }
    if (m.k === "fix") {
      return '<div class="hkt-row"><div class="hkt-bub fix" dir="ltr">' +
        '<span class="hkt-fixtag">' + esc(t("fix")) + "</span> " +
        '<span class="hkt-bad">' + esc(m.bad) + "</span> → " +
        '<span class="hkt-good">' + esc(m.good) + "</span> " +
        '<span class="hkt-why" dir="rtl">(' + esc(m.why) + ")</span>" +
        "</div></div>";
    }
    if (m.k === "say") {
      return '<div class="hkt-row"><div class="hkt-bub"><p class="hkt-hint" style="margin:0">' + esc(m.x) + "</p></div></div>";
    }
    return '<div class="hkt-row"><div class="hkt-bub bot">' +
      '<div class="hkt-lbl">' + esc(t("bot")) + "</div>" +
      (m.lead ? '<p class="hkt-leadline" dir="ltr">' + esc(m.lead) + "</p>" : "") +
      '<p class="hkt-en q" dir="ltr">' + esc(m.q) + "</p>" +
      '<p class="hkt-hint"><bdi class="hkt-hlbl" dir="ltr">' + esc(t("hintLbl")) + ":</bdi> " + esc(m.h) + "</p>" +
      '<button type="button" class="hkt-ex" data-ex="' + i + '">' + esc(t("example")) + "</button>" +
      '<div class="hkt-model" id="hktModel' + i + '" hidden><span>' + esc(t("exampleLbl")) + "</span><p dir=\"ltr\">" + esc(m.m) + "</p></div>" +
      "</div></div>";
  }

  function summaryHTML() {
    var used = {}, missed = {}, usedN = 0, missedN = 0, i, j, k;
    var judged = 0, ok = 0;
    for (i = 0; i < S.log.length; i++) {
      var L = S.log[i];
      for (j = 0; j < L.used.length; j++) { if (!used[L.used[j]]) { used[L.used[j]] = 1; usedN++; } }
      if (L.wc >= 3) { judged++; if (L.st) ok++; }
    }
    for (i = 0; i < S.log.length; i++) {
      var L2 = S.log[i];
      for (j = 0; j < L2.missed.length; j++) { k = L2.missed[j]; if (!used[k] && !missed[k]) { missed[k] = 1; missedN++; } }
    }
    var uc = "", mc = "", pairs = "", n = 0, rest = 0;
    for (k in used) {
      if (!used.hasOwnProperty(k)) continue;
      if (n++ < 12) uc += '<span class="hkt-chip u">' + esc(k) + "</span>"; else rest++;
    }
    if (rest) uc += '<span class="hkt-chip m">+' + rest + "</span>";
    n = 0; rest = 0;
    for (k in missed) {
      if (!missed.hasOwnProperty(k)) continue;
      if (n++ < 12) mc += '<span class="hkt-chip m">' + esc(k) + "</span>"; else rest++;
    }
    if (rest) mc += '<span class="hkt-chip m">+' + rest + "</span>";
    for (i = 0; i < S.log.length; i++) {
      pairs += '<div class="hkt-pair"><p class="q" dir="ltr">' + esc(S.log[i].q) + "</p>" +
        '<p class="mine" dir="ltr">' + esc(S.log[i].text) + "</p>" +
        '<p class="mod" dir="ltr"><b dir="rtl">' + esc(t("exampleLbl")) + ":</b> " + esc(S.log[i].model) + "</p></div>";
    }
    var pct = judged ? Math.round(ok * 100 / judged) : 0;
    return '<div class="hkt-sum">' +
      "<h4>" + esc(t("done")) + "</h4>" +
      '<div class="hkt-ssub">' + esc(levelName(S.level)) + " · " + S.log.length + " " + esc(t("judged")) + "</div>" +
      '<div class="hkt-block"><b>' + esc(t("wordsUsed")) + " (" + usedN + ")</b>" + (uc ? '<div class="hkt-chips">' + uc + "</div>" : '<p class="hkt-note" style="margin:0">' + esc(t("noneUsed")) + "</p>") + "</div>" +
      '<div class="hkt-block"><b>' + esc(t("wordsMissed")) + " (" + missedN + ")</b>" + (mc ? '<div class="hkt-chips">' + mc + "</div>" : '<p class="hkt-note" style="margin:0">' + esc(t("noneMissed")) + "</p>") + "</div>" +
      '<div class="hkt-block"><b>' + esc(t("struct")) + ": " + esc(stName(STRUCT[S.level])) + " — " + ok + "/" + judged + "</b>" +
        '<div class="hkt-bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="hkt-block"><b>' + esc(t("answers")) + "</b>" + (pairs || '<p class="hkt-note">' + esc(t("noAnswer")) + "</p>") + "</div>" +
      "</div>";
  }

  function renderFoot() {
    if (S && S.done) {
      UI.footMode = "acts";
      UI.foot.innerHTML =
        '<div class="hkt-acts">' +
          '<button type="button" class="hkt-big" data-go="again">' + esc(t("again")) + "</button>" +
          '<button type="button" class="hkt-big ghost" data-go="open">' + esc(t("openChat")) + "</button>" +
          '<button type="button" class="hkt-big ghost" data-go="close">' + esc(t("close")) + "</button>" +
        "</div>";
      return;
    }
    UI.footMode = "input";
    UI.foot.innerHTML =
      '<p class="hkt-note">' + esc(t("note")) + "</p>" +
      '<div class="hkt-in">' +
        '<textarea id="hktTa" rows="1" dir="auto" placeholder="' + esc(t("ph")) + '" aria-label="' + esc(t("ph")) + '"></textarea>' +
        '<button type="button" class="hkt-send" id="hktSend" aria-label="' + esc(t("send")) + '">➤</button>' +
      "</div>";
    UI.ta = $("#hktTa", UI.foot);
    var sd = $("#hktSend", UI.foot);
    if (sd) sd.onclick = send;
    if (UI.ta) {
      UI.ta.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
      });
      UI.ta.addEventListener("input", function () {
        autoGrow(UI.ta);
        if (S && !S.done && S.cur) armNudge();
      });
    }
  }
  function autoGrow(el) {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(96, el.scrollHeight) + "px";
  }
  function toBottom() {
    if (!UI.body) return;
    UI.body.scrollTop = UI.body.scrollHeight;
  }

  /* ================= المحادثة ================= */
  function pickItem(level) {
    var bank = BANK[level] || BANK.A1, i, pool = [];
    for (i = 0; i < bank.length; i++) { if (S.asked.indexOf(level + "-" + i) < 0) pool.push(i); }
    if (!pool.length) { S.asked = []; for (i = 0; i < bank.length; i++) pool.push(i); }
    var idx = pool[Math.floor(Math.random() * pool.length)];
    S.asked.push(level + "-" + idx);
    return { id: level + "-" + idx, it: bank[idx] };
  }

  function askNext(lead) {
    var p = pickItem(S.level);
    S.cur = p.id; S.curItem = p.it; S.stage = 0; S.curQ = p.it.q;
    push({ r: "b", k: "q", lead: lead || "", q: p.it.q, h: p.it.h, m: p.it.m });
    armNudge();
  }

  function startSession(level) {
    S = fresh(level, "session");
    S.level = level || curLevel();
    UI.view = "chat";
    push({ r: "b", k: "say", x: t("greeting") });
    askNext("");
    save();
    show();
  }
  function startOpen(level) {
    S = fresh(level, "open");
    S.level = level || curLevel();
    UI.view = "chat";
    push({ r: "b", k: "say", x: t("greetOpen") });
    askNext("");
    save();
    show();
  }

  function lead(j) {
    if (j.fix) return "Okay, next one.";
    if (j.used.length) return 'Good — you used "' + j.used[0] + '".';
    if (j.shape.words >= 8) return "Nice, that is a full answer.";
    var L = ["Got it.", "Okay.", "Right.", "Good."];
    return L[Math.floor(Math.random() * L.length)];
  }

  function send() {
    if (!S || S.done) return;
    var text = UI.ta ? UI.ta.value.replace(/\s+/g, " ").trim() : "";
    if (!text) return;
    if (!S.curItem) { askNext(""); render(); return; }
    var item = S.curItem;
    UI.ta.value = ""; autoGrow(UI.ta);
    stopNudge();
    push({ r: "u", x: text });
    var j = judge(text, item, S.level);
    S.log.push({ id: S.cur, q: S.curQ || item.q, text: text, used: j.used, missed: j.missed, st: j.struct, wc: j.shape.words, model: item.m });
    S.turns++;
    S.msgs[S.msgs.length - 1].meta = metaLine(j, item);
    if (j.fix) push({ r: "b", k: "fix", bad: j.fix.bad, good: j.fix.good, why: j.fix.why });
    if (S.mode === "session" && S.turns >= TURNS) { finish(); return; }
    if (j.shape.words > 0 && j.shape.words <= 2 && S.stage === 0) {
      S.stage = 1;
      S.curQ = item.e;
      push({ r: "b", k: "q", lead: "Okay — tell me a bit more.", q: item.e, h: item.eh, m: item.em });
      save(); render(); armNudge();
      return;
    }
    askNext(lead(j));
    render();
  }

  function finish() {
    if (!S) return;
    stopNudge();
    S.done = true;
    if (S.mode === "session" && S.log.length) {
      S.doneLevels[S.level] = 1;
      S.done = true;
    }
    push({ r: "b", k: "say", x: t("done") + " · " + t("doneSub") });
    render();
    updateQuick();
  }

  function armNudge() {
    stopNudge();
    nudgeN = 0;
    if (!S || S.done || !S.curItem) return;
    nudgeT = setTimeout(fireNudge, nudgeMs);
  }
  function stopNudge() { if (nudgeT) { clearTimeout(nudgeT); nudgeT = null; } }

  function fireNudge() {
    if (!S || S.done || !S.curItem) return;
    nudgeN++;
    if (nudgeN === 1) {
      if (S.stage === 0) {
        S.curQ = S.curItem.e;
        push({ r: "b", k: "nudge", lead: t("nudge1"), q: S.curItem.e, h: S.curItem.eh, m: S.curItem.em });
      } else {
        var mw = String(S.curItem.em || "").split(" ").slice(0, 3).join(" ");
        push({ r: "b", k: "say", x: t("starter") + " " + mw + " …" });
      }
    } else if (nudgeN === 2) {
      var p = pickItem(S.level);
      S.cur = p.id; S.curItem = p.it; S.stage = 1; S.curQ = p.it.q;
      push({ r: "b", k: "nudge", lead: t("nudge2"), q: p.it.q, h: p.it.h, m: p.it.m });
    } else { return; }
    save(); render();
    if (nudgeN < 2) nudgeT = setTimeout(fireNudge, nudgeMs);
  }

  /* ================= المداخل ================= */
  function show() {
    if (!UI.ov) buildUI();
    UI.ov.classList.remove("off");
    document.documentElement.classList.add("hkt-lock");
    render();
  }

  function updateQuick() {
    var dot = document.getElementById("hktDot");
    if (!dot) return;
    var lv = curLevel();
    var ready = levelDone(lv) && !(S && S.doneLevels && S.doneLevels[lv]);
    dot.style.display = ready ? "" : "none";
  }

  function injectQuick() {
    var row = document.querySelector(".quickrow");
    if (!row) return;
    if (document.getElementById("hktQuick")) { updateQuick(); return; }
    var b = document.createElement("button");
    b.id = "hktQuick";
    b.type = "button";
    b.innerHTML = '<span aria-hidden="true">🎙</span><span class="hkt-tx">' + esc(lang() === "en" ? "Reading comprehension" : "فهم المقروء") + '</span><span class="hkt-dot" id="hktDot" style="display:none"></span>';
    b.onclick = function () { open(); };
    row.appendChild(b);
    updateQuick();
  }

  function injectChatBtn() {
    var head = document.querySelector("#hkPanel .hk-head");
    if (!head || document.getElementById("hktChatBtn")) return;
    var b = document.createElement("button");
    b.id = "hktChatBtn";
    b.type = "button";
    b.className = "hk-acct";
    b.title = lang() === "en" ? "Reading comprehension" : "فهم المقروء";
    b.setAttribute("aria-label", b.title);
    b.innerHTML = "🎙";
    b.onclick = function () { open("open"); };
    var x = document.getElementById("hkClose");
    if (x && x.parentNode === head) head.insertBefore(b, x.nextSibling);
    else head.appendChild(b);
  }

  ready(function () {
    S = load();
    injectQuick();
    injectChatBtn();
    try {
      var mo = new MutationObserver(function () { injectQuick(); injectChatBtn(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    setTimeout(function () { injectQuick(); injectChatBtn(); updateQuick(); }, 900);
  });

  window.HK_TALK = {
    __v: V,
    open: function () { open(); },
    openSession: function (l) { open("session", l); },
    openChat: function (l) { open("open", l); },
    close: closePanel,
    currentLevel: curLevel,
    levelDone: levelDone,
    setNudgeMs: function (ms) { nudgeMs = (ms && ms > 0) ? ms : NUDGE_MS; },
    state: function () { return S; }
  };
})();
