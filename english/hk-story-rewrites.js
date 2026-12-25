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
    },

    /* ---------- The Interview (B1) ---------- */
    "interview": {
      s: [
        ["Dina has an interview at nine o'clock for a job she really wants.",
         "Dina has an interview at nine o'clock for a vacancy she really wants.",
         "لدى دينا مقابلة في التاسعة على وظيفة شاغرة تريدها فعلاً."],
        ["She stands in the lift with eleven other people, holding her papers too tightly.",
         "She stands in the lift with eleven other candidates, holding her resume too tightly.",
         "تقف في المصعد مع أحد عشر متقدماً آخر، وتضغط على سيرتها الذاتية بقوة."],
        ["Her hands are cold, and she has said her answer to the first question twenty times.",
         "Her hands are cold from nervousness, and she has said her answer to the first question twenty times.",
         "يداها باردتان من التوتر، وقد قالت إجابتها على السؤال الأول عشرين مرة."],
        ["The office is small and bright, and three people sit behind a long table.",
         "The office is small and bright, and three people sit behind a long table to ask about her qualifications.",
         "المكتب صغير ومضيء، وثلاثة أشخاص يجلسون خلف طاولة طويلة ليسألوا عن مؤهلاتها."],
        ["On Sunday, Dina arrives twenty minutes early and waits outside.",
         "On Sunday, Dina is punctual and arrives twenty minutes early.",
         "يوم الأحد تصل دينا في الموعد تماماً، قبل عشرين دقيقة."]
      ],
      g: { "vacancy": "وظيفة شاغرة", "candidates": "متقدمون", "resume": "سيرة ذاتية", "nervousness": "توتر", "qualifications": "مؤهلات", "punctual": "دقيق في الموعد" }
    },

    /* ---------- The Lost Wallet (B1) ---------- */
    "wallet": {
      s: [
        ["On his way to work, Tarek finds a brown wallet under the seat of the bus.",
         "On his way to work, Tarek finds a brown wallet on the pavement near the bus stop.",
         "في طريقه إلى العمل يجد طارق محفظة بنية على الرصيف قرب موقف الأتوبيس."],
        ["But he knows it is wrong, so he looks for a name or an address.",
         "But his honesty is stronger than his need, so he looks for a name or an address.",
         "لكن أمانته أقوى من حاجته، فيبحث عن اسم أو عنوان."],
        ["After work, Tarek takes the metro to the address on the card.",
         "After work, Tarek stands in a long queue for the metro, then rides to the address on the card.",
         "بعد العمل يقف طارق في طابور طويل للمترو، ثم يذهب إلى العنوان المكتوب على الكارت."],
        ["Tarek looks at the little girl and pushes the money back.",
         "Tarek looks at the little girl and pushes the money back with gratitude.",
         "ينظر طارق إلى الطفلة ويردّ النقود بامتنان."],
        ["He drives the same bus line every day, and he knows every street.",
         "He drives the same bus line every day, and he knows every street in the neighbourhood.",
         "يقود نفس خط الأتوبيس كل يوم، ويعرف كل شارع في الحي."]
      ],
      g: { "pavement": "رصيف", "honesty": "أمانة", "queue": "طابور", "gratitude": "امتنان", "neighbourhood": "حي" }
    },

    /* ---------- The Shopkeeper's Promise (B1) ---------- */
    "shopkeeper": {
      s: [
        ["The shopkeeper felt bad. He had written the order on a small paper and lost it.",
         "The shopkeeper felt bad. He had written the order on a small paper instead of in his inventory, and lost it.",
         "شعر صاحب المكتبة بالأسف. كان قد كتب الطلب على ورقة صغيرة بدل أن يسجّله في جرد المتجر، فضاع."],
        ["\"I am sorry,\" he said. \"I will order another copy. It will come in ten days.\"",
         "\"I apologise,\" he said. \"I will order another copy. It will come in ten days.\"",
         "«أعتذر»، قال. «سأطلب نسخة أخرى. ستصل في عشرة أيام.»"],
        ["On the tenth day, the shopkeeper saw her and came outside.",
         "On the tenth day, the shopkeeper saw her waiting in the queue outside and came out.",
         "في اليوم العاشر رآها صاحب المكتبة واقفة في الطابور بالخارج فخرج إليها."],
        ["When she came, he gave it to her and said, \"Half price. It is not new.\"",
         "There was no haggling that day: he gave it to her and said, \"Half price. It is not new.\"",
         "لم تكن هناك أي مساومة ذلك اليوم: أعطاها الكتاب وقال: «نصف السعر. إنه ليس جديداً.»"],
        ["She works there now, and she writes every order in a notebook, not on a small paper.",
         "She works there now, she writes every order in a notebook, not on a small paper, and every invoice is kept for a year.",
         "تعمل هناك الآن، وتكتب كل طلب في دفتر لا على ورقة صغيرة، وكل فاتورة تُحفظ لسنة."]
      ],
      g: { "inventory": "جرد", "apologise": "يعتذر", "queue": "طابور", "haggling": "مساومة", "invoice": "فاتورة" }
    },

    /* ---------- The Family Recipe (B1) ---------- */
    "familyrecipe": {
      s: [
        ["The first recipe needed seven things, and two of them were not in the market near his house.",
         "The first recipe needed seven ingredients, and two of them were not in the market near his house.",
         "كانت الوصفة الأولى تحتاج سبعة مكوّنات، واثنان منها لم يكونا في السوق القريب من بيته."],
        ["They cooked together on Friday, and the neighbour showed him how to wait and how to taste.",
         "They cooked together on Friday: the neighbour showed him how to knead the dough, how to let the sauce simmer, and how to wait.",
         "طبخا معاً يوم الجمعة: أراه الجار كيف يعجن العجين، وكيف يترك الصلصة تنضج على نار هادئة، وكيف ينتظر."],
        ["His brother says that the house smells like the old restaurant, and that is the best thing he can say.",
         "His brother says that the aroma in the house is like the old restaurant, and that is the best thing he can say.",
         "يقول أخوه إن الرائحة في البيت مثل المطعم القديم، وهذا أفضل ما يمكن أن يقوله."],
        ["Hany says the notebook is not only food; it is the story of a man who worked with his hands.",
         "Hany says the notebook is not only food; it is an heirloom, the story of a man who worked with his hands.",
         "يقول هاني إن الدفتر ليس طعاماً فقط؛ إنه إرث، قصة رجل عمل بيديه."]
      ],
      g: { "ingredients": "مكوّنات", "knead": "يعجن", "dough": "عجين", "simmer": "ينضج على نار هادئة", "aroma": "رائحة", "heirloom": "إرث" }
    },

    /* ---------- Forty Two Kilometres (B1) ---------- */
    "marathon": {
      s: [
        ["He began with short runs in the morning, and on the first day he stopped after eight minutes.",
         "He began with short runs in the morning, and on the first day he stopped after eight minutes, with no stamina at all.",
         "بدأ بجريات قصيرة في الصباح، وفي اليوم الأول توقف بعد ثماني دقائق، بلا أي قدرة على التحمل."],
        ["He learned to drink water, to sleep early, and to eat rice and chicken instead of bread and oil.",
         "He learned about hydration, about sleep, and about food: rice and chicken instead of bread and oil.",
         "تعلّم عن شرب الماء الكافي، وعن النوم، وعن الطعام: أرز ودجاج بدل الخبز والزيت."],
        ["At thirty kilometres, his legs felt heavy, and he wanted to stop and sit on the ground.",
         "At thirty kilometres, his legs felt heavy, and a blister on his heel made every step hurt.",
         "عند الثلاثين كيلومتراً صارت ساقاه ثقيلتين، وكانت فقاعة على كعبه تجعل كل خطوة مؤلمة."],
        ["Kamal kept running, slowly, one street after another, without looking at the people.",
         "Kamal kept his slow pace, one street after another, without looking at the people.",
         "واصل كمال إيقاعه البطيء، شارعاً بعد شارع، دون أن ينظر إلى الناس."],
        ["He says now that the race was not about the medal, which he keeps in a drawer.",
         "He says now that the race was about endurance, not the medal, which he keeps in a drawer.",
         "يقول الآن إن السباق كان عن الجَلَد لا عن الميدالية، التي يحفظها في درج."]
      ],
      g: { "stamina": "قدرة على التحمل", "hydration": "شرب الماء الكافي", "blister": "فقاعة", "pace": "إيقاع", "endurance": "جَلَد" }
    },

    /* ---------- The Reserve List (B1) ---------- */
    "diary5": {
      s: [
        ["Monday. Mr. Fahmy writes a notice on the board: the school team needs two new defenders.",
         "Monday. Mr. Fahmy writes a notice on the board: the school team needs two new defenders, and anyone who misses training will get detention.",
         "الاثنين. يكتب الأستاذ فهمي إعلاناً على السبورة: فريق المدرسة يحتاج مدافعين جديدين، وأي أحد يتغيب عن التدريب سيُحجز بعد المدرسة."],
        ["We use two bags as a goal, and Omar kicks the ball into a wall three times.",
         "We use two bags as a goal, and Omar, who is clumsy, kicks the ball into a wall three times.",
         "نستخدم حقيبتين كمرمى، ويركل عمر — الذي هو أخرق — الكرة في الحائط ثلاث مرات."],
        ["By Thursday my nose is red, but I can stop the ball with my knee.",
         "By Thursday my nose is red and my legs are shivering, but I can stop the ball with my knee.",
         "بحلول الخميس أنفي أحمر وساقاي ترتجفان، لكنني أستطيع إيقاف الكرة بركبتي."],
        ["I say the reserve list, and he laughs for a full minute without stopping.",
         "I say the reserve list, and he laughs for a full minute. I do not insult him; I just wait.",
         "أقول قائمة الاحتياط، فيضحك دقيقة كاملة. لا أهينه؛ أنتظر فقط."],
        ["But on Sunday evening he brings me his old football boots and says nothing.",
         "But on Sunday evening he brings me his old football boots and does not apologise with words.",
         "لكنه مساء الأحد يُحضر لي حذاءه القديم ولا يعتذر بكلمات."]
      ],
      g: { "detention": "حجز بعد المدرسة", "clumsy": "أخرق", "shivering": "يرتجف", "insult": "يُهين", "apologise": "يعتذر" }
    },

    /* ---------- The Cop and the Anthem (B1) ---------- */
    "voa-cop-and-anthem": {
      s: [
        ["Soapy sat on a bench in Madison Square and moved around restlessly.",
         "Soapy sat on a bench in Madison Square and watched a cop on patrol.",
         "جلس سوبي على مقعد في ميدان ماديسون وراقب شرطياً في دورية."],
        ["He walked to a shop with a bright window and broke the glass with a stone.",
         "He walked to a shop with a bright window and broke the glass with a stone, in open defiance.",
         "مشى إلى متجر بنافذة مضيئة وكسر الزجاج بحجر، في تحدٍّ صريح."],
        ["The cop looked at the broken window and then looked at Soapy.",
         "The cop looked at the broken window, then at Soapy, and showed unusual restraint.",
         "نظر الشرطي إلى الزجاج المكسور، ثم إلى سوبي، وأظهر ضبطاً للنفس غير معتاد."],
        ["Two men threw him out of the door and back into the cold street.",
         "Two men threw him out of the door and back into the cold street, where he stood shivering.",
         "ألقى به رجلان من الباب إلى الشارع البارد، فوقف يرتجف."],
        ["The music was beautiful, and it made him remember his young life.",
         "The anthem was beautiful, and it made him remember his young life.",
         "كان النشيد جميلاً، وجعله يتذكر شبابه."]
      ],
      g: { "patrol": "دورية", "defiance": "تحدٍّ", "restraint": "ضبط للنفس", "shivering": "يرتجف", "anthem": "نشيد" }
    },

    /* ---------- After Twenty Years (B1) ---------- */
    "voa-after-twenty-years": {
      s: [
        ["The cop walked along the street at about ten o'clock on a cold, damp night.",
         "The cop walked along the street at about ten o'clock on a cold, damp night, in the twilight.",
         "سار الشرطي في الشارع نحو العاشرة في ليلة باردة رطبة، في ضوء الغسق."],
        ["Then he saw a man standing near the door of a dark shop.",
         "Then he saw a man standing near the door of a vacant shop.",
         "ثم رأى رجلاً واقفاً قرب باب متجر خالٍ."],
        ["We agreed to meet here again at the same time after twenty years.",
         "We agreed on a reunion here at the same time after twenty years.",
         "اتفقنا على لقاء هنا في نفس الوقت بعد عشرين سنة."],
        ["They walked together, and the tall man said he had changed a lot.",
         "They walked together, and the tall man clasped his hand and said he had changed a lot.",
         "سارا معاً، وصافحه الرجل الطويل بيده وقال إنه تغيّر كثيراً."],
        ["When I lit my match, I saw the face of a man wanted in Chicago.",
         "When I lit my match in the dim light, I saw the face of a man wanted in Chicago.",
         "حين أشعلت عود الثقاب في الضوء الخافت، رأيت وجه رجل مطلوب في شيكاغو."]
      ],
      g: { "twilight": "غسق", "vacant": "خالٍ", "reunion": "لقاء", "clasp": "يصافح", "dim": "خافت" }
    },

    /* ---------- The Night Ferry (C1) ---------- */
    "c1-the-night-ferry": {
      s: [
        ["In August the company announced that the eleven o'clock sailing would stop in October.",
         "In August the company issued a terse notice: the eleven o'clock sailing would stop in October.",
         "في أغسطس أصدرت الشركة إعلاناً مقتضباً: رحلة الساعة الحادية عشرة ستتوقف في أكتوبر."],
        ["The reason was written in one line: the route did not cover its cost.",
         "The reason was written in one line, with no elaboration: the route did not cover its cost.",
         "كُتب السبب في سطر واحد، بلا أي تفصيل: الخط لا يغطي تكلفته."],
        ["The manager said that nine passengers were still not enough, and Tarek asked what number would be.",
         "The manager called the notebook anecdotal, said that nine passengers were still not enough, and Tarek asked what number would be.",
         "وصف المدير الدفتر بأنه حكايات فردية غير موثقة، وقال إن تسعة مسافرين ما زالوا غير كافيين، فسأله طارق: أي رقم يكفي؟"],
        ["The council met in October and asked the company for the passenger figures it had used.",
         "The council met in October and asked the company to substantiate the passenger figures it had used.",
         "اجتمع المجلس في أكتوبر وطلب من الشركة أن تدعم بالأدلة أرقام المسافرين التي استخدمتها."],
        ["Tarek kept the notebook, and he still writes the number every night, even now that the route is safe.",
         "Tarek kept the notebook, and he still writes the number every night, even now that the decision has vindicated him.",
         "احتفظ طارق بالدفتر، وما زال يكتب الرقم كل ليلة، حتى بعد أن برّأه القرار."]
      ],
      g: { "terse": "مقتضب", "elaboration": "تفصيل", "anecdotal": "حكايات فردية غير موثقة", "substantiate": "يدعم بالأدلة", "vindicated": "برّأه وأثبت صوابه" }
    },

    /* ---------- The Harbour Master (C2) ---------- */
    "c2-the-harbour-master": {
      s: [
        ["Two metres eighty is not a suggestion; it is the height at which the harbour wall stops protecting the small boats.",
         "Two metres is not a suggestion; it is the height at which the harbour wall stops protecting the small boats, and it is inviolable.",
         "المتران ليسا اقتراحاً؛ إنه الارتفاع الذي يتوقف عنده حائط الميناء عن حماية القوارب الصغيرة، وهو غير قابل للخرق."],
        ["The company telephoned the ministry, and the ministry telephoned Anwar.",
         "The company telephoned the ministry, and the ministry telephoned Anwar, expecting him to acquiesce.",
         "هاتفت الشركة الوزارة، وهاتفت الوزارة أنور، متوقعةً أن يذعن."],
        ["The ministry asked whether the rule could be applied with discretion, and Anwar asked who would sign the discretion.",
         "The ministry asked whether the rule could be applied with discretion, and Anwar replied that a limit applied arbitrarily is not a limit, and asked who would sign.",
         "سألت الوزارة إن كان يمكن تطبيق القاعدة بتقدير شخصي، فأجاب أنور أن حداً يُطبَّق باعتباطية ليس حداً، وسأل: مَن سيوقّع؟"],
        ["Anwar asked what the eleven days were worth against one sinking, and the representative said that this was emotional.",
         "Anwar asked what the eleven days were worth against one sinking, and the representative dismissed the comparison as spurious.",
         "سأل أنور: كم تساوي الأيام الأحد عشر مقابل غرق واحد؟ فرفض الممثل المقارنة ووصفها بالزائفة."],
        ["Anwar was not thanked, and he did not expect to be.",
         "Anwar was not thanked, and he did not expect to be; the decision was his prerogative, not a favour.",
         "لم يُشكَر أنور، ولم يكن يتوقع ذلك؛ فالقرار كان من صلاحياته، لا مِنّةً منه."]
      ],
      g: { "inviolable": "غير قابل للخرق", "acquiesce": "يذعن", "arbitrarily": "باعتباطية", "spurious": "زائف", "prerogative": "صلاحية" }
    },

    /* ---------- The Tell-Tale Heart (B1) ---------- */
    "cl-tell-tale-heart-b1": {
      s: [
        ["For seven nights I opened his door very slowly and looked at him.",
         "For seven nights I turned the handle and opened his door very slowly, with the stealth of a man who had nothing to lose.",
         "سبع ليالٍ كنت أدير المقبض وأفتح بابه ببطء شديد، بخفية رجل لا شيء يخسره."],
        ["On the eighth night my hand slipped on the door, and he woke up.",
         "On the eighth night my hand slipped on the door, and the small noise sent a tremor through the room.",
         "في الليلة الثامنة زلّت يدي على الباب، فأحدث الصوت الصغير رجفة في الغرفة."],
        ["I pulled the heavy bed over him and held it down.",
         "I pulled the heavy bed over him and held it down until the last stifled sound stopped.",
         "سحبت السرير الثقيل فوقه وضغطته حتى توقف آخر صوت مكتوم."],
        ["I lifted the wooden floor and hid the body under it.",
         "I lifted the planks of the wooden floor and hid the body in the space beneath.",
         "رفعت ألواح الأرضية الخشبية وأخفيت الجسد في الفراغ تحتها."],
        ["I could not bear it any longer.",
         "I could not bear it any longer; my agitation had nowhere left to go.",
         "لم أعد أحتمل؛ لم يبقَ لاضطرابي مكان يذهب إليه."]
      ],
      g: { "stealth": "خفية", "tremor": "رجفة", "stifled": "مكتوم", "planks": "ألواح", "agitation": "اضطراب" }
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
