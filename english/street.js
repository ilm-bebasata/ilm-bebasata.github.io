/* =====================================================================
   حكايات من الشارع — Street English pack for حكايات (علم ببساطة)
   ---------------------------------------------------------------------
   Natural spoken English: contractions, phrasal verbs, idioms, short
   replies. 26 dialogues:
     * series     : 6 episodes, one per level A1 -> C2, same character (Salem)
     * situations : 20 everyday scenes spread over A1 -> C2
   Each dialogue = a STORIES-compatible object (id / level / chapters /
   sentences{en,ar,note,sp} / key / gloss / tip), so it drops into the
   existing reader with no app changes. ES5 only, no libraries, no
   network, no external assets. Every speaker is male.

   Integration (one line, after stories-b2.js, before app.v5.js):
     <script src="street.js?v=1"></script>
   ===================================================================== */
var STREET_SECTIONS=[
 {"id":"series","nameAr":"حكايات من الشارع","descAr":"سالم في موقف جديد في كل مستوى، من A1 لـ C2"},
 {"id":"situations","nameAr":"مواقف","descAr":"مواقف يومية حقيقية موزعة على الست مستويات"}
];
var STREET=[
 {
  "id": "street-s1-a1-coffee",
  "level": "A1",
  "levelAr": "مبتدئ",
  "minutes": 2,
  "art": "cake",
  "kind": "dialogue",
  "title": "Salem Orders Coffee",
  "titleAr": "سالم يطلب قهوة لأول مرة",
  "speakers": [
   "Salem",
   "Barista"
  ],
  "tip": "أول مرة تطلب لوحدك: الجمل قصيرة. أهم تلاتة: Can I get / How much / Here you go.",
  "chapters": [
   {
    "title": "عند الكاشير",
    "sentences": [
     {
      "sp": "Barista",
      "en": "Hi! What can I get you?",
      "ar": "مرحباً! ماذا أقدّم لك؟",
      "note": "What can I get you؟ معناها «تطلب إيه؟»، مش سؤال عن اللي هتجيبه."
     },
     {
      "sp": "Salem",
      "en": "Hi. One coffee, please.",
      "ar": "مرحباً. قهوة واحدة، من فضلك.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Small or big?",
      "ar": "صغيرة أم كبيرة؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Big, please. How much?",
      "ar": "كبيرة، من فضلك. بكم؟",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Thirty.",
      "ar": "ثلاثون.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Okay. Here you are.",
      "ar": "حسناً. تفضّل.",
      "note": "Here you are = اتفضل، بتتقال وإحنا بندي حاجة."
     }
    ]
   },
   {
    "title": "بعد الطلب",
    "sentences": [
     {
      "sp": "Barista",
      "en": "Thanks. Milk and sugar?",
      "ar": "شكراً. حليب وسكر؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Milk, no sugar.",
      "ar": "حليب، بلا سكر.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Take a seat. Two minutes.",
      "ar": "اجلس. دقيقتان.",
      "note": "Take a seat = اقعد، ألطف من Sit down."
     },
     {
      "sp": "Salem",
      "en": "Okay. I'll wait here.",
      "ar": "حسناً. سأنتظر هنا.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Here you go. Careful, it's hot.",
      "ar": "تفضّل. احترس، إنها ساخنة.",
      "note": "Here you go = اتفضل. Careful = خد بالك."
     },
     {
      "sp": "Salem",
      "en": "Thanks a lot. Have a good day. See you.",
      "ar": "شكراً جزيلاً. طاب يومك. إلى اللقاء.",
      "note": "See you = سلام، وداع بسيط."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "What can I get you?",
    "ar": "تطلب إيه؟"
   },
   {
    "w": "Here you go",
    "ar": "اتفضل"
   },
   {
    "w": "Take a seat",
    "ar": "اقعد"
   },
   {
    "w": "See you",
    "ar": "سلام"
   },
   {
    "w": "Thanks a lot",
    "ar": "شكرًا جزيلاً"
   },
   {
    "w": "Milk and sugar",
    "ar": "لبن وسكر"
   },
   {
    "w": "Have a good day",
    "ar": "يومك سعيد"
   },
   {
    "w": "small",
    "ar": "صغير"
   },
   {
    "w": "big",
    "ar": "كبير"
   },
   {
    "w": "milk",
    "ar": "لبن"
   },
   {
    "w": "sugar",
    "ar": "سكر"
   },
   {
    "w": "hot",
    "ar": "سخن"
   }
  ],
  "gloss": {
   "What can I get you?": "تطلب إيه؟",
   "Here you go": "اتفضل",
   "Take a seat": "اقعد",
   "See you": "سلام",
   "thanks a lot": "شكرًا جزيلاً",
   "milk and sugar": "لبن وسكر",
   "have a good day": "يومك سعيد",
   "small": "صغير",
   "big": "كبير",
   "milk": "لبن",
   "sugar": "سكر",
   "hot": "سخن"
  },
  "section": "series",
  "sectionAr": "حكايات من الشارع",
  "order": 1
 },
 {
  "id": "street-s2-a2-taxi",
  "level": "A2",
  "levelAr": "ما قبل المتوسط",
  "minutes": 2,
  "art": "bus",
  "kind": "dialogue",
  "title": "Salem Takes a Taxi",
  "titleAr": "سالم في التاكسي",
  "speakers": [
   "Salem",
   "Driver"
  ],
  "tip": "لاحظ إن السواق مش بيقول جمل كاملة: hop in، where to، sixty، give or take. الكلام المقطوع ده هو الإنجليزي الحقيقي.",
  "chapters": [
   {
    "title": "في التاكسي",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Are you free?",
      "ar": "هل أنت متفرّغ؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Yeah, hop in. Where to?",
      "ar": "نعم، اركب. إلى أين؟",
      "note": "hop in = اركب بسرعة، بنقولها للتاكسي والعربية."
     },
     {
      "sp": "Salem",
      "en": "Tahrir Square, near the metro.",
      "ar": "التحرير، قرب المترو.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Right. Twenty minutes with this traffic.",
      "ar": "حسناً. عشرون دقيقة مع هذا الزحام.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Can you take the bridge? I'm in a hurry.",
      "ar": "هل يمكنك أن تسلك الجسر؟ أنا مستعجل.",
      "note": "in a hurry = مستعجل، مش «في سرعة»."
     },
     {
      "sp": "Driver",
      "en": "The bridge is jammed. I'll go the back way.",
      "ar": "الجسر مزدحم. سأسلك الطريق الخلفي.",
      "note": "jammed = واقف زحمة خالص. the back way = الطريق الجانبي."
     }
    ]
   },
   {
    "title": "على العداد",
    "sentences": [
     {
      "sp": "Salem",
      "en": "How much will that cost me?",
      "ar": "كم سيكلّفني ذلك؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Sixty, give or take.",
      "ar": "ستون، تقريباً.",
      "note": "give or take = تقريبًا، بزيادة أو نقص شوية."
     },
     {
      "sp": "Salem",
      "en": "Fine. Drop me at the corner.",
      "ar": "حسناً. أنزلني عند الزاوية.",
      "note": "Drop me = نزلني."
     },
     {
      "sp": "Driver",
      "en": "Here we are. Sixty-five on the meter.",
      "ar": "وصلنا. خمسة وستون على العدّاد.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Keep the change.",
      "ar": "احتفظ بالباقي.",
      "note": "Keep the change = سيب الباقي ليك."
     },
     {
      "sp": "Driver",
      "en": "Cheers. Mind the step.",
      "ar": "شكراً. احترس من الدرجة.",
      "note": "Mind the step = خد بالك من الدرجة، تحذير ودود."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "hop in",
    "ar": "اركب"
   },
   {
    "w": "in a hurry",
    "ar": "مستعجل"
   },
   {
    "w": "give or take",
    "ar": "تقريبًا"
   },
   {
    "w": "keep the change",
    "ar": "خلي الباقي"
   },
   {
    "w": "mind the step",
    "ar": "خد بالك من الدرجة"
   },
   {
    "w": "Where to?",
    "ar": "رايح فين؟"
   },
   {
    "w": "drop me at",
    "ar": "نزّلني عند"
   },
   {
    "w": "go the back way",
    "ar": "يمشي من طريق ورا"
   },
   {
    "w": "traffic",
    "ar": "زحمة"
   },
   {
    "w": "bridge",
    "ar": "كوبري"
   },
   {
    "w": "corner",
    "ar": "ناصية"
   },
   {
    "w": "meter",
    "ar": "عداد"
   }
  ],
  "gloss": {
   "hop in": "اركب",
   "in a hurry": "مستعجل",
   "give or take": "تقريبًا",
   "keep the change": "خلي الباقي",
   "mind the step": "خد بالك من الدرجة",
   "where to": "رايح فين؟",
   "drop me at": "نزّلني عند",
   "go the back way": "يمشي من طريق ورا",
   "traffic": "زحمة",
   "bridge": "كوبري",
   "corner": "ناصية",
   "meter": "عداد"
  },
  "section": "series",
  "sectionAr": "حكايات من الشارع",
  "order": 2
 },
 {
  "id": "street-s3-b1-landlord",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 3,
  "art": "keys",
  "kind": "dialogue",
  "title": "Salem and the Landlord",
  "titleAr": "سالم وصاحب الشقة",
  "speakers": [
   "Salem",
   "Fikry"
  ],
  "tip": "لاحظ إزاي سالم بيفضل مؤدب وهو غضبان: I'm not trying to fall out with you. الإنجليزي بيهدي الجملة بدل ما يعلي الصوت.",
  "chapters": [
   {
    "title": "على السلم",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Fikry, the boiler's been out for nine days. I've had cold showers all week.",
      "ar": "يا فكري، السخّان معطّل منذ تسعة أيام. استحممت بماء بارد طوال الأسبوع.",
      "note": "out = باظ ووقف عن الشغل، مش «برة»."
     },
     {
      "sp": "Fikry",
      "en": "I've been meaning to sort it. The plumber's been snowed under.",
      "ar": "كنت أنوي إصلاحه. السبّاك غارق في العمل.",
      "note": "been meaning to = كنت ناوي. snowed under = غرقان في شغل."
     },
     {
      "sp": "Salem",
      "en": "That's what you said last Tuesday. Meanwhile I'm paying full rent.",
      "ar": "هذا ما قلته الثلاثاء الماضي. وفي الوقت نفسه أدفع الإيجار كاملاً.",
      "note": ""
     },
     {
      "sp": "Fikry",
      "en": "It'll get fixed. These things take time.",
      "ar": "سيُصلَح. هذه الأمور تستغرق وقتاً.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Nine days isn't time, it's taking the mickey.",
      "ar": "تسعة أيام ليست وقتاً، هذا استهزاء.",
      "note": "taking the mickey = بيستهبل عليك، عامية بريطانية."
     },
     {
      "sp": "Fikry",
      "en": "There's no need for that.",
      "ar": "لا داعي لهذا الكلام.",
      "note": ""
     }
    ]
   },
   {
    "title": "بعد شوية",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Look, I'm not trying to fall out with you.",
      "ar": "انظر، أنا لا أريد أن أتخاصم معك.",
      "note": "fall out with = أتخانق أو أزعل من حد."
     },
     {
      "sp": "Fikry",
      "en": "Then let's keep it civil. I'll call him again today.",
      "ar": "إذن لنبقَ مؤدبين. سأتصل به اليوم مرة أخرى.",
      "note": "keep it civil = خلينا مؤدبين."
     },
     {
      "sp": "Salem",
      "en": "I'd rather have a date than a promise. Can he come Thursday?",
      "ar": "أريد موعداً لا وعداً. هل يستطيع المجيء الخميس؟",
      "note": "I'd rather have X than Y = أفضل X على Y."
     },
     {
      "sp": "Fikry",
      "en": "I'll pin him down for Thursday. If he doesn't show, I'll knock something off the rent.",
      "ar": "سألزمه بالخميس. وإن لم يحضر، سأخصم من الإيجار.",
      "note": "pin him down = ألزمه بميعاد. knock something off = أخصم جزء."
     },
     {
      "sp": "Salem",
      "en": "Now we're talking. Get it in writing, yeah?",
      "ar": "الآن نتكلم بجدية. اكتبها في ورقة، اتفقنا؟",
      "note": "Now we're talking = كده بنتكلم. in writing = مكتوب."
     },
     {
      "sp": "Fikry",
      "en": "Fair enough. I'll text you tonight.",
      "ar": "كلام معقول. سأرسل لك رسالة الليلة.",
      "note": "Fair enough = تمام، كلام معقول."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "snowed under",
    "ar": "غرقان في شغل"
   },
   {
    "w": "taking the mickey",
    "ar": "استهبال"
   },
   {
    "w": "fall out with",
    "ar": "اتخانق مع"
   },
   {
    "w": "knock something off",
    "ar": "أخصم حاجة"
   },
   {
    "w": "fair enough",
    "ar": "كلام معقول"
   },
   {
    "w": "pin him down",
    "ar": "يظبط معاه ميعاد نهائي"
   },
   {
    "w": "get it in writing",
    "ar": "خدها مكتوبة"
   },
   {
    "w": "keep it civil",
    "ar": "خلينا مؤدبين"
   },
   {
    "w": "rent",
    "ar": "إيجار"
   },
   {
    "w": "boiler",
    "ar": "سخان"
   },
   {
    "w": "plumber",
    "ar": "سباك"
   },
   {
    "w": "cold",
    "ar": "بارد"
   }
  ],
  "gloss": {
   "snowed under": "غرقان في شغل",
   "taking the mickey": "استهبال",
   "fall out with": "اتخانق مع",
   "knock something off": "أخصم حاجة",
   "fair enough": "كلام معقول",
   "pin him down": "يظبط معاه ميعاد نهائي",
   "get it in writing": "خدها مكتوبة",
   "keep it civil": "خلينا مؤدبين",
   "rent": "إيجار",
   "boiler": "سخان",
   "plumber": "سباك",
   "cold": "بارد"
  },
  "section": "series",
  "sectionAr": "حكايات من الشارع",
  "order": 3
 },
 {
  "id": "street-s4-b2-interview",
  "level": "B2",
  "levelAr": "فوق المتوسط",
  "minutes": 3,
  "art": "office",
  "kind": "dialogue",
  "title": "Salem's Job Interview",
  "titleAr": "سالم في انترفيو شغل",
  "speakers": [
   "Salem",
   "Mark"
  ],
  "tip": "في المقابلة الإنجليزي بيبقى مؤدب ومباشر في نفس الوقت: Tell me about... / I'd like to add... / We'll be in touch.",
  "chapters": [
   {
    "title": "أول المقابلة",
    "sentences": [
     {
      "sp": "Mark",
      "en": "Thanks for coming in. Did you find us okay?",
      "ar": "شكراً لحضورك. هل وصلت بسهولة؟",
      "note": "Did you find us okay؟ = وصلت بسهولة؟، مجاملة قبل المقابلة."
     },
     {
      "sp": "Salem",
      "en": "Yes, no trouble at all. The directions were clear.",
      "ar": "نعم، بلا أي مشكلة. كانت الإرشادات واضحة.",
      "note": "no trouble at all = من غير أي مشكلة."
     },
     {
      "sp": "Mark",
      "en": "Good. Tell me a bit about what you're doing now.",
      "ar": "جيد. حدّثني قليلاً عمّا تفعله الآن.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "I'm in charge of a small support team. I've been there three years.",
      "ar": "أنا مسؤول عن فريق دعم صغير. أمضيت ثلاث سنوات هناك.",
      "note": ""
     },
     {
      "sp": "Mark",
      "en": "And why are you looking to move on?",
      "ar": "ولماذا تريد الانتقال؟",
      "note": "move on = تتحرك لمكان تاني، يعني تسيب الشغل."
     },
     {
      "sp": "Salem",
      "en": "I've taken it about as far as I can there. I need a bigger challenge.",
      "ar": "بلغت أقصى ما يمكنني هناك. أحتاج تحدياً أكبر.",
      "note": "gone as far as I can = وصلت لآخر مدى ممكن."
     }
    ]
   },
   {
    "title": "أسئلة الشغل",
    "sentences": [
     {
      "sp": "Mark",
      "en": "That's fair. What would you bring to this role?",
      "ar": "هذا منطقي. ماذا ستضيف إلى هذه الوظيفة؟",
      "note": "bring to the role = تضيف إيه، سؤال مقابلات ثابت."
     },
     {
      "sp": "Salem",
      "en": "Hands-on experience, and I don't shy away from hard calls.",
      "ar": "خبرة عملية، ولا أتهرّب من القرارات الصعبة.",
      "note": "hands-on = عملية بالممارسة. shy away from = أهرب من. hard calls = قرارات صعبة."
     },
     {
      "sp": "Mark",
      "en": "Can you give me an example?",
      "ar": "هل تعطيني مثالاً؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Last year we were short-staffed, so I covered two roles for a month.",
      "ar": "العام الماضي كنّا ناقصين عدداً، فغطّيت وظيفتين لمدة شهر.",
      "note": "short-staffed = ناقصين عمالة."
     },
     {
      "sp": "Mark",
      "en": "That's not nothing. We'll be in touch by Friday.",
      "ar": "هذا ليس بالأمر الهيّن. سنتواصل معك قبل الجمعة.",
      "note": "That's not nothing = ده مش حاجة صغيرة، إعجاب. in touch = على تواصل."
     },
     {
      "sp": "Salem",
      "en": "Thanks for your time. I'll keep an eye on my inbox.",
      "ar": "شكراً على وقتك. سأتابع بريدي.",
      "note": "keep an eye on = أتابع وأبص على."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "move on",
    "ar": "تتحرك من مكانك"
   },
   {
    "w": "in charge of",
    "ar": "مسؤول عن"
   },
   {
    "w": "shy away from",
    "ar": "أهرب من"
   },
   {
    "w": "short-staffed",
    "ar": "ناقصين ناس"
   },
   {
    "w": "in touch",
    "ar": "على تواصل"
   },
   {
    "w": "hands-on experience",
    "ar": "خبرة عملية بالإيد"
   },
   {
    "w": "keep an eye on",
    "ar": "يبص على / يتابع"
   },
   {
    "w": "thanks for your time",
    "ar": "شكرًا على وقتك"
   },
   {
    "w": "challenge",
    "ar": "تحدي"
   },
   {
    "w": "role",
    "ar": "دور / وظيفة"
   },
   {
    "w": "example",
    "ar": "مثال"
   },
   {
    "w": "team",
    "ar": "فريق"
   }
  ],
  "gloss": {
   "move on": "تتحرك من مكانك",
   "in charge of": "مسؤول عن",
   "shy away from": "أهرب من",
   "short-staffed": "ناقصين ناس",
   "in touch": "على تواصل",
   "hands-on experience": "خبرة عملية بالإيد",
   "keep an eye on": "يبص على / يتابع",
   "thanks for your time": "شكرًا على وقتك",
   "challenge": "تحدي",
   "role": "دور / وظيفة",
   "example": "مثال",
   "team": "فريق"
  },
  "section": "series",
  "sectionAr": "حكايات من الشارع",
  "order": 4
 },
 {
  "id": "street-s5-c1-meeting",
  "level": "C1",
  "levelAr": "متقدم",
  "minutes": 3,
  "art": "decision",
  "kind": "dialogue",
  "title": "Salem in the Meeting",
  "titleAr": "سالم في الاجتماع",
  "speakers": [
   "Sherif",
   "Salem"
  ],
  "tip": "أهم حاجة في C1: الناس مش بتقول «إنت غلط»، بتقول I'd flag that أو we might want to revisit. النقد مغلف، وإنت لازم تفك الغلاف.",
  "chapters": [
   {
    "title": "أول الاجتماع",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "Salem, before we move on, I'd flag the timeline if I were you.",
      "ar": "سالم، قبل أن نكمل، كنت سأنبّهك إلى الجدول الزمني.",
      "note": "I'd flag it = كنت هحذرك، نقد ملطف مش مباشر."
     },
     {
      "sp": "Salem",
      "en": "Flag it how?",
      "ar": "تنبّهني كيف؟",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "With the greatest respect, the numbers don't quite stack up.",
      "ar": "بكل احترام، الأرقام لا تتّسق تماماً.",
      "note": "With the greatest respect = بكل احترام، وغالبًا معناها «أنا مش معاك خالص»."
     },
     {
      "sp": "Salem",
      "en": "They stack up if you read the footnote.",
      "ar": "تتّسق إن قرأت الحاشية.",
      "note": "stack up = تظبط وتبقى منطقية."
     },
     {
      "sp": "Sherif",
      "en": "I did. That's precisely why I raised it.",
      "ar": "قرأتها. وهذا بالضبط سبب إثارتي للموضوع.",
      "note": "raised it = فتحت الموضوع وطرحته."
     },
     {
      "sp": "Salem",
      "en": "So what are you saying?",
      "ar": "إذن ماذا تقول؟",
      "note": ""
     }
    ]
   },
   {
    "title": "بعد النقاش",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "I'm saying we might want to revisit the assumptions. Nothing more.",
      "ar": "أقول إننا قد نرغب في مراجعة الافتراضات. لا أكثر.",
      "note": "might want to = ممكن نحب، تلطيف للطلب. revisit = نراجع."
     },
     {
      "sp": "Salem",
      "en": "That's a polite way of saying it's wrong.",
      "ar": "هذه طريقة مؤدبة للقول إنها خاطئة.",
      "note": "a polite way of saying = طريقة مؤدبة تقول بها."
     },
     {
      "sp": "Sherif",
      "en": "Let's just say I've seen it go wrong before.",
      "ar": "لنقل إنني رأيتها تفشل من قبل.",
      "note": "Let's just say = خلينا نقول، تهرب لطيف من الجواب المباشر."
     },
     {
      "sp": "Salem",
      "en": "Fair. Can we park the timeline and come back to it Friday?",
      "ar": "منصف. هل نؤجّل الجدول ونعود إليه الجمعة؟",
      "note": "park something = تأجله مؤقتًا."
     },
     {
      "sp": "Sherif",
      "en": "That works for me. But let's not bury our heads in the sand.",
      "ar": "هذا يناسبني. لكن لا ندفن رؤوسنا في الرمل.",
      "note": "bury our heads in the sand = نتجاهل المشكلة."
     },
     {
      "sp": "Salem",
      "en": "Agreed. I'll take another look tonight.",
      "ar": "متفقون. سأراجعه الليلة.",
      "note": "take a look = أبص وأراجع."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "I'd flag the timeline",
    "ar": "كنت هنبهك للموضوع ده"
   },
   {
    "w": "with the greatest respect",
    "ar": "بكل احترام (وأنا مش معاك)"
   },
   {
    "w": "stack up",
    "ar": "تظبط ومنطقية"
   },
   {
    "w": "revisit",
    "ar": "نراجع"
   },
   {
    "w": "park the timeline",
    "ar": "نأجل الموضوع ده"
   },
   {
    "w": "heads in the sand",
    "ar": "نتجاهل المشكلة"
   },
   {
    "w": "come back to it",
    "ar": "نرجع له بعدين"
   },
   {
    "w": "a polite way of saying",
    "ar": "طريقة مؤدبة تقول بيها"
   },
   {
    "w": "take another look",
    "ar": "يبص عليه تاني"
   },
   {
    "w": "numbers",
    "ar": "أرقام"
   },
   {
    "w": "footnote",
    "ar": "حاشية / ملاحظة تحت"
   },
   {
    "w": "assumptions",
    "ar": "افتراضات"
   }
  ],
  "gloss": {
   "I'd flag it": "كنت هنبهك",
   "with the greatest respect": "بكل احترام (وأنا مش معاك)",
   "stack up": "تظبط ومنطقية",
   "revisit": "نراجع",
   "park it": "أجله مؤقتًا",
   "heads in the sand": "نتجاهل المشكلة",
   "come back to it": "نرجع له بعدين",
   "a polite way of saying": "طريقة مؤدبة تقول بيها",
   "take another look": "يبص عليه تاني",
   "numbers": "أرقام",
   "footnote": "حاشية / ملاحظة تحت",
   "assumptions": "افتراضات"
  },
  "section": "series",
  "sectionAr": "حكايات من الشارع",
  "order": 5
 },
 {
  "id": "street-s6-c2-football",
  "level": "C2",
  "levelAr": "إتقان",
  "minutes": 3,
  "art": "seat",
  "kind": "dialogue",
  "title": "Salem and the Match",
  "titleAr": "سالم والماتش",
  "speakers": [
   "Salem",
   "Hassan"
  ],
  "tip": "C2 هنا مش كلمات صعبة، ده إيقاع: سخرية، مقاطعة، ردود في كلمتين. No way was that a penalty / Come off it / Dream on.",
  "chapters": [
   {
    "title": "على القهوة",
    "sentences": [
     {
      "sp": "Salem",
      "en": "No way was that a penalty. The ref was conned.",
      "ar": "لم تكن ركلة جزاء أبداً. لقد خُدع الحكم.",
      "note": "No way was that = عمرها ما كانت، تقديم النفي للتأكيد. conned = اتنصب عليه."
     },
     {
      "sp": "Hassan",
      "en": "Come off it. He went down like he'd been shot.",
      "ar": "كُفّ عن هذا. سقط كأنه أُصيب برصاصة.",
      "note": "Come off it = بلاش، مش معقول. went down = وقع."
     },
     {
      "sp": "Salem",
      "en": "He was clipped. You can't blame him for making the most of it.",
      "ar": "لقد لُمِس. لا تلُمه على استغلالها.",
      "note": "clipped = اتلمس خفيف. making the most of it = استغلها."
     },
     {
      "sp": "Hassan",
      "en": "Making the most of it? He was rolling about for five minutes. And the game's gone soft.",
      "ar": "استغلالها؟ كان يتقلّب على الأرض خمس دقائق. واللعبة أصبحت ليّنة.",
      "note": "rolling about = بيتقلب على الأرض. gone soft = بقت لينة وسهلة، بنقولها عن حاجة بقت أقل جدية."
     }
    ]
   },
   {
    "title": "بعد الماتش",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Soft? You're just bitter because you lost.",
      "ar": "ليّنة؟ أنت فقط سيّئ المزاج لأنك خسرت.",
      "note": "bitter = متضايق ومتجنن من الخسارة."
     },
     {
      "sp": "Hassan",
      "en": "I'm not bitter, I'm realistic. We were robbed.",
      "ar": "لست سيّئ المزاج، أنا واقعي. لقد سُرِقنا.",
      "note": "We were robbed = اتسرق مننا الماتش، تعبير شائع."
     },
     {
      "sp": "Salem",
      "en": "Robbed? You had one shot on target. One.",
      "ar": "سُرِقتم؟ كان لديك تسديدة واحدة على المرمى. واحدة.",
      "note": ""
     },
     {
      "sp": "Hassan",
      "en": "And your lot were hanging on at the end.",
      "ar": "وفريقك كان يتشبّث في النهاية.",
      "note": "your lot = فريقك وناسك. hanging on = متمسك بصعوبة."
     },
     {
      "sp": "Salem",
      "en": "Hanging on? We were cruising.",
      "ar": "يتشبّث؟ كنّا نمضي بارتياح.",
      "note": "cruising = ماشي براحة ومن غير مجهود."
     },
     {
      "sp": "Hassan",
      "en": "Whatever. Next week we'll stuff you at home.",
      "ar": "لا يهم. الأسبوع القادم سنُغرقكم في ملعبكم.",
      "note": "stuff you = نغرقكم بالأهداف. at home = على ملعبكم."
     },
     {
      "sp": "Salem",
      "en": "Dream on.",
      "ar": "احلم.",
      "note": "Dream on = احلم، رد ساخر على تهديد."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "come off it",
    "ar": "بلاش كلام"
   },
   {
    "w": "making the most of it",
    "ar": "استغلالها"
   },
   {
    "w": "gone soft",
    "ar": "بقت لينة"
   },
   {
    "w": "we were robbed",
    "ar": "اتسرقنا"
   },
   {
    "w": "cruising",
    "ar": "ماشي براحة"
   },
   {
    "w": "dream on",
    "ar": "احلم"
   },
   {
    "w": "hanging on",
    "ar": "ماسك في النتيجة"
   },
   {
    "w": "one shot on target",
    "ar": "تسديدة واحدة على المرمى"
   },
   {
    "w": "rolling about",
    "ar": "بيتقلب على الأرض"
   },
   {
    "w": "penalty",
    "ar": "ضربة جزاء"
   },
   {
    "w": "ref",
    "ar": "الحكم"
   },
   {
    "w": "bitter",
    "ar": "مضايق / مفيش نفس"
   }
  ],
  "gloss": {
   "come off it": "بلاش كلام",
   "making the most of it": "استغلالها",
   "gone soft": "بقت لينة",
   "we were robbed": "اتسرقنا",
   "cruising": "ماشي براحة",
   "dream on": "احلم",
   "hanging on": "ماسك في النتيجة",
   "one shot on target": "تسديدة واحدة على المرمى",
   "rolling about": "بيتقلب على الأرض",
   "penalty": "ضربة جزاء",
   "ref": "الحكم",
   "bitter": "مضايق / مفيش نفس"
  },
  "section": "series",
  "sectionAr": "حكايات من الشارع",
  "order": 6
 },
 {
  "id": "street-a1-kiosk",
  "level": "A1",
  "levelAr": "مبتدئ",
  "minutes": 2,
  "art": "shopfront",
  "kind": "dialogue",
  "title": "At the Kiosk",
  "titleAr": "عند الكشك",
  "speakers": [
   "Omar",
   "Sameh"
  ],
  "tip": "أول حاجة تتعلمها: اطلب بالمختصر. One water, please / How much / Here you go. مفيش جمل طويلة.",
  "chapters": [
   {
    "title": "الكشك",
    "sentences": [
     {
      "sp": "Omar",
      "en": "Hi. How much is this water?",
      "ar": "مرحباً. بكم هذه المياه؟",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Five.",
      "ar": "خمسة.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "And the chips?",
      "ar": "والرقائق؟",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Ten.",
      "ar": "عشرة.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "Okay. One water and a bag of chips.",
      "ar": "حسناً. مياه وكيس رقائق.",
      "note": ""
     }
    ]
   },
   {
    "title": "الدفع",
    "sentences": [
     {
      "sp": "Sameh",
      "en": "Fifteen.",
      "ar": "خمسة عشر.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "Here you go.",
      "ar": "تفضّل.",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Thanks. Anything else?",
      "ar": "شكراً. أي شيء آخر؟",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "No, thanks. Bye.",
      "ar": "لا، شكراً. مع السلامة.",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Bye. Take care.",
      "ar": "مع السلامة. اعتنِ بنفسك.",
      "note": "Take care = خد بالك من نفسك، وداع ودود."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "How much",
    "ar": "بكام"
   },
   {
    "w": "Here you go",
    "ar": "اتفضل"
   },
   {
    "w": "Take care",
    "ar": "خد بالك من نفسك"
   },
   {
    "w": "Anything else?",
    "ar": "حاجة تانية؟"
   },
   {
    "w": "a bag of",
    "ar": "كيس / بكت"
   },
   {
    "w": "no, thanks",
    "ar": "لأ، شكرًا"
   },
   {
    "w": "water",
    "ar": "مية"
   },
   {
    "w": "chips",
    "ar": "شيبسي"
   },
   {
    "w": "fifteen",
    "ar": "خمستاشر"
   },
   {
    "w": "bye",
    "ar": "سلام"
   }
  ],
  "gloss": {
   "How much": "بكام",
   "Here you go": "اتفضل",
   "Take care": "خد بالك من نفسك",
   "anything else": "حاجة تانية؟",
   "a bag of": "كيس / بكت",
   "no, thanks": "لأ، شكرًا",
   "water": "مية",
   "chips": "شيبسي",
   "fifteen": "خمستاشر",
   "bye": "سلام"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 1
 },
 {
  "id": "street-a1-bus",
  "level": "A1",
  "levelAr": "مبتدئ",
  "minutes": 2,
  "art": "bus",
  "kind": "dialogue",
  "title": "One Ticket, Please",
  "titleAr": "تذكرة واحدة لو سمحت",
  "speakers": [
   "Tarek",
   "Driver"
  ],
  "tip": "لما تشتري حاجة: One ticket, please، وبعدها Where to؟ و Here's your ticket. جمل قصيرة وخلاص.",
  "chapters": [
   {
    "title": "على الباب",
    "sentences": [
     {
      "sp": "Tarek",
      "en": "Excuse me. One ticket, please.",
      "ar": "من فضلك. تذكرة واحدة.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Where to?",
      "ar": "إلى أين؟",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "The university.",
      "ar": "الجامعة.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Five.",
      "ar": "خمسة.",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "Sorry, I don't have small money.",
      "ar": "عذراً، ليس معي نقود صغيرة.",
      "note": "small money = فلوس صغيرة/فكة."
     }
    ]
   },
   {
    "title": "على الباص",
    "sentences": [
     {
      "sp": "Driver",
      "en": "That's okay. I can change a twenty.",
      "ar": "لا بأس. أستطيع تفكيك ورقة عشرين.",
      "note": "change = أفك وأدي باقي."
     },
     {
      "sp": "Tarek",
      "en": "Great. Here you go.",
      "ar": "عظيم. تفضّل.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Here's your ticket. Sit at the front.",
      "ar": "هذه تذكرتك. اجلس في المقدمة.",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "Thanks. How many stops?",
      "ar": "شكراً. كم محطة؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Four. I'll tell you.",
      "ar": "أربع. سأخبرك.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "small money",
    "ar": "فكة"
   },
   {
    "w": "Where to?",
    "ar": "رايح فين؟"
   },
   {
    "w": "How many stops",
    "ar": "كام محطة"
   },
   {
    "w": "Excuse me",
    "ar": "لو سمحت / آسف"
   },
   {
    "w": "One ticket, please",
    "ar": "تذكرة واحدة لو سمحت"
   },
   {
    "w": "at the front",
    "ar": "قدام"
   },
   {
    "w": "ticket",
    "ar": "تذكرة"
   },
   {
    "w": "change",
    "ar": "يفكّ / يرجّع الباقي"
   },
   {
    "w": "sorry",
    "ar": "آسف"
   },
   {
    "w": "university",
    "ar": "الجامعة"
   },
   {
    "w": "tell",
    "ar": "يقول / يبلّغ"
   },
   {
    "w": "great",
    "ar": "عظيم"
   }
  ],
  "gloss": {
   "small money": "فكة",
   "Where to?": "رايح فين؟",
   "How many stops": "كام محطة",
   "excuse me": "لو سمحت / آسف",
   "one ticket, please": "تذكرة واحدة لو سمحت",
   "at the front": "قدام",
   "ticket": "تذكرة",
   "change": "يفكّ / يرجّع الباقي",
   "sorry": "آسف",
   "university": "الجامعة",
   "tell": "يقول / يبلّغ",
   "great": "عظيم"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 2
 },
 {
  "id": "street-a1-metro",
  "level": "A1",
  "levelAr": "مبتدئ",
  "minutes": 2,
  "art": "station",
  "kind": "dialogue",
  "title": "Where's the Metro?",
  "titleAr": "فين المترو؟",
  "speakers": [
   "Bassem",
   "Nader"
  ],
  "tip": "أسأل على مكان بجملة واحدة: Where's the metro? وبعدها This way? و Is it far? مش محتاج جمل طويلة.",
  "chapters": [
   {
    "title": "في الشارع",
    "sentences": [
     {
      "sp": "Bassem",
      "en": "Excuse me. Where's the metro?",
      "ar": "من فضلك. أين المترو؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Go left. Two minutes.",
      "ar": "اذهب يساراً. دقيقتان.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Left? This way?",
      "ar": "يساراً؟ من هنا؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Yes. Next to the bank.",
      "ar": "نعم. بجانب البنك.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Is it far?",
      "ar": "هل هو بعيد؟",
      "note": ""
     }
    ]
   },
   {
    "title": "آخر الكلام",
    "sentences": [
     {
      "sp": "Nader",
      "en": "No, it's close.",
      "ar": "لا، إنه قريب.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Is it open now?",
      "ar": "هل هو مفتوح الآن؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Yes, it's open.",
      "ar": "نعم، إنه مفتوح.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Great. Thanks a lot.",
      "ar": "عظيم. شكراً جزيلاً.",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "You're welcome.",
      "ar": "على الرحب والسعة.",
      "note": "You're welcome = العفو، رد على الشكر."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "Where's",
    "ar": "فين"
   },
   {
    "w": "This way",
    "ar": "من هنا"
   },
   {
    "w": "You're welcome",
    "ar": "العفو"
   },
   {
    "w": "Is it far?",
    "ar": "هي بعيدة؟"
   },
   {
    "w": "next to",
    "ar": "جنب"
   },
   {
    "w": "go left",
    "ar": "خد شمال"
   },
   {
    "w": "metro",
    "ar": "مترو"
   },
   {
    "w": "bank",
    "ar": "بنك"
   },
   {
    "w": "far",
    "ar": "بعيد"
   },
   {
    "w": "open",
    "ar": "مفتوح / بيفتح"
   }
  ],
  "gloss": {
   "Where's": "فين",
   "This way": "من هنا",
   "You're welcome": "العفو",
   "is it far": "هي بعيدة؟",
   "next to": "جنب",
   "go left": "خد شمال",
   "metro": "مترو",
   "bank": "بنك",
   "far": "بعيد",
   "open": "مفتوح / بيفتح"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 3
 },
 {
  "id": "street-a2-restaurant",
  "level": "A2",
  "levelAr": "ما قبل المتوسط",
  "minutes": 2,
  "art": "cake",
  "kind": "dialogue",
  "title": "At the Restaurant",
  "titleAr": "في المطعم",
  "speakers": [
   "Karim",
   "Ashraf"
  ],
  "tip": "في المطعم تلات جمل تظبط أي أوردر: I'll have / on the side / Coming up.",
  "chapters": [
   {
    "title": "على الترابيزة",
    "sentences": [
     {
      "sp": "Karim",
      "en": "Can we get a table for two?",
      "ar": "هل يمكننا الحصول على طاولة لشخصين؟",
      "note": "Can we get = ممكن ناخد، بنقولها في المطاعم."
     },
     {
      "sp": "Ashraf",
      "en": "Sure. This way.",
      "ar": "بالتأكيد. من هنا.",
      "note": ""
     },
     {
      "sp": "Karim",
      "en": "Thanks. What's good today?",
      "ar": "شكراً. ما الطيّب لديكم اليوم؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "The grilled chicken's popular.",
      "ar": "الدجاج المشوي مطلوب.",
      "note": "popular = مطلوبة وناس كتير بتطلبها."
     },
     {
      "sp": "Karim",
      "en": "I'll have that, with a salad on the side.",
      "ar": "سآخذ ذلك، مع سلطة على الجانب.",
      "note": "I'll have = هاخد، في المطعم. on the side = جنب الأكل."
     },
     {
      "sp": "Ashraf",
      "en": "Anything to drink?",
      "ar": "أي شيء للشرب؟",
      "note": ""
     }
    ]
   },
   {
    "title": "الأوردر",
    "sentences": [
     {
      "sp": "Karim",
      "en": "Just water, please.",
      "ar": "ماء فقط، من فضلك.",
      "note": "Just = بس، بنستخدمها كتير في الطلبات."
     },
     {
      "sp": "Ashraf",
      "en": "Coming up.",
      "ar": "حاضر.",
      "note": "Coming up = جاي حالًا، رد الجرسون."
     },
     {
      "sp": "Karim",
      "en": "Sorry, no onions.",
      "ar": "عذراً، بلا بصل.",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "No problem. I'll tell the kitchen.",
      "ar": "لا مشكلة. سأخبر المطبخ.",
      "note": ""
     },
     {
      "sp": "Karim",
      "en": "And could we get the bill after?",
      "ar": "وهل يمكننا الحصول على الفاتورة بعد ذلك؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "Of course.",
      "ar": "بالطبع.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "I'll have",
    "ar": "هاخد"
   },
   {
    "w": "on the side",
    "ar": "جنبه"
   },
   {
    "w": "coming up",
    "ar": "جاي حالًا"
   },
   {
    "w": "the bill",
    "ar": "الفاتورة"
   },
   {
    "w": "a table for two",
    "ar": "ترابيزة لاتنين"
   },
   {
    "w": "Anything to drink?",
    "ar": "حاجة تشربها؟"
   },
   {
    "w": "No problem",
    "ar": "ولا يهمك"
   },
   {
    "w": "grilled",
    "ar": "مشوي"
   },
   {
    "w": "chicken",
    "ar": "فراخ"
   },
   {
    "w": "salad",
    "ar": "سلطة"
   },
   {
    "w": "popular",
    "ar": "مشهور / مطلوب"
   },
   {
    "w": "kitchen",
    "ar": "مطبخ"
   }
  ],
  "gloss": {
   "I'll have": "هاخد",
   "on the side": "جنبه",
   "coming up": "جاي حالًا",
   "the bill": "الفاتورة",
   "a table for two": "ترابيزة لاتنين",
   "anything to drink": "حاجة تشربها؟",
   "no problem": "ولا يهمك",
   "grilled": "مشوي",
   "chicken": "فراخ",
   "salad": "سلطة",
   "popular": "مشهور / مطلوب",
   "kitchen": "مطبخ"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 4
 },
 {
  "id": "street-a2-pharmacy",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 2,
  "art": "shopfront",
  "kind": "dialogue",
  "title": "At the Pharmacy",
  "titleAr": "في الصيدلية",
  "speakers": [
   "Hany",
   "Pharmacist"
  ],
  "tip": "لما تسأل عن دوا: Have you got anything for...؟ وبعدها Do they make you sleepy? أسئلة قصيرة ومباشرة.",
  "chapters": [
   {
    "title": "عند الشباك",
    "sentences": [
     {
      "sp": "Hany",
      "en": "Hi. Have you got anything for a sore throat?",
      "ar": "مرحباً. هل لديك شيء لالتهاب الحلق؟",
      "note": "Have you got = عندك، بنقولها كتير بدل Do you have."
     },
     {
      "sp": "Pharmacist",
      "en": "Sure. Just a sore throat, or a cough as well?",
      "ar": "بالتأكيد. التهاب حلق فقط، أم سعال أيضاً؟",
      "note": ""
     },
     {
      "sp": "Hany",
      "en": "Mostly the throat. It hurts when I swallow.",
      "ar": "الحلق غالباً. يؤلمني عند البلع.",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "These lozenges work well. One every three hours.",
      "ar": "هذه الأقراص فعّالة. واحدة كل ثلاث ساعات.",
      "note": "work well هنا = بتجيب نتيجة، مش «بتشتغل»."
     },
     {
      "sp": "Hany",
      "en": "Do they make you sleepy?",
      "ar": "هل تسبب النعاس؟",
      "note": "make you sleepy = بتنعس، بتخليك تنام."
     },
     {
      "sp": "Pharmacist",
      "en": "No. But don't take more than six a day.",
      "ar": "لا. لكن لا تأخذ أكثر من ست يومياً.",
      "note": ""
     }
    ]
   },
   {
    "title": "قبل ما تمشي",
    "sentences": [
     {
      "sp": "Hany",
      "en": "And something for a headache?",
      "ar": "وشيء للصداع؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Try these. They're easy on the stomach.",
      "ar": "جرّب هذه. لا تزعج المعدة.",
      "note": "easy on the stomach = مش بيوجعوا المعدة."
     },
     {
      "sp": "Hany",
      "en": "How much altogether?",
      "ar": "كم الإجمالي؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Ninety-five.",
      "ar": "خمسة وتسعون.",
      "note": ""
     },
     {
      "sp": "Hany",
      "en": "Fine. Could I have a receipt?",
      "ar": "حسناً. هل يمكنني الحصول على فاتورة؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Here you go. Feel better soon.",
      "ar": "تفضّل. شفاءً عاجلاً.",
      "note": "Feel better soon = ألف سلامة، بتتقال لمريض."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "have you got",
    "ar": "عندك"
   },
   {
    "w": "work well",
    "ar": "بتجيب نتيجة"
   },
   {
    "w": "easy on the stomach",
    "ar": "مش بيوجع المعدة"
   },
   {
    "w": "feel better",
    "ar": "ألف سلامة"
   },
   {
    "w": "sore throat",
    "ar": "زور تعبان"
   },
   {
    "w": "make you sleepy",
    "ar": "ينعّسك"
   },
   {
    "w": "How much altogether?",
    "ar": "كام الكل؟"
   },
   {
    "w": "lozenges",
    "ar": "أقراص استحلاب"
   },
   {
    "w": "cough",
    "ar": "كحة"
   },
   {
    "w": "swallow",
    "ar": "يبلع"
   },
   {
    "w": "headache",
    "ar": "صداع"
   },
   {
    "w": "receipt",
    "ar": "إيصال"
   }
  ],
  "gloss": {
   "have you got": "عندك",
   "work well": "بتجيب نتيجة",
   "easy on the stomach": "مش بيوجع المعدة",
   "feel better": "ألف سلامة",
   "sore throat": "زور تعبان",
   "make you sleepy": "ينعّسك",
   "how much altogether": "كام الكل؟",
   "lozenges": "أقراص استحلاب",
   "cough": "كحة",
   "swallow": "يبلع",
   "headache": "صداع",
   "receipt": "إيصال"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 5
 },
 {
  "id": "street-a2-shop-return",
  "level": "A2",
  "levelAr": "ما قبل المتوسط",
  "minutes": 2,
  "art": "wallet",
  "kind": "dialogue",
  "title": "Returning a Shirt",
  "titleAr": "ترجّع قميص",
  "speakers": [
   "Bassem",
   "Assistant"
  ],
  "tip": "لما ترجّع حاجة: the wrong size / swap it for / in stock. الجمل قصيرة بس فيها الكلمات المهمة.",
  "chapters": [
   {
    "title": "عند الكاشير",
    "sentences": [
     {
      "sp": "Bassem",
      "en": "Hi. I bought this shirt yesterday, but it's the wrong size.",
      "ar": "مرحباً. اشتريت هذا القميص أمس، لكن المقاس خاطئ.",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "Have you got the receipt?",
      "ar": "هل معك الفاتورة؟",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Yes, here. Can I swap it for a bigger one?",
      "ar": "نعم، ها هي. هل يمكنني استبداله بآخر أكبر؟",
      "note": "swap it for = أبدله بـ."
     },
     {
      "sp": "Assistant",
      "en": "Let me check if we've got it in stock.",
      "ar": "دعني أتحقق من توفره في المخزن.",
      "note": "in stock = موجود في المخزن."
     },
     {
      "sp": "Bassem",
      "en": "Sure, take your time.",
      "ar": "بالتأكيد، خذ وقتك.",
      "note": "take your time = خد راحتك، مش «خد وقتك» بالحرف."
     },
     {
      "sp": "Assistant",
      "en": "We've only got it in blue. Is that any good?",
      "ar": "لدينا منه الأزرق فقط. هل يناسبك؟",
      "note": "Is that any good = ينفع؟، سؤال ودود عن الرأي."
     }
    ]
   },
   {
    "title": "بعد التبديل",
    "sentences": [
     {
      "sp": "Bassem",
      "en": "Blue's fine. Same price?",
      "ar": "الأزرق مناسب. نفس السعر؟",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "Same price. I'll ring it up for you.",
      "ar": "نفس السعر. سأسجله لك.",
      "note": "ring it up = أسجله على الكاشير."
     },
     {
      "sp": "Bassem",
      "en": "What if it doesn't fit either?",
      "ar": "وإن لم يناسب أيضاً؟",
      "note": "doesn't fit = مقياسش، مش على المقاس."
     },
     {
      "sp": "Assistant",
      "en": "Bring it back within fourteen days, no questions asked.",
      "ar": "أعده خلال أربعة عشر يوماً، دون أي أسئلة.",
      "note": "no questions asked = من غير ما حد يسألك حاجة."
     },
     {
      "sp": "Bassem",
      "en": "That's fair. Cheers.",
      "ar": "هذا منصف. شكراً.",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "No problem. Have a good one.",
      "ar": "لا مشكلة. طاب يومك.",
      "note": "Have a good one = يومك سعيد، تحية وداع ودودة."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "swap it for",
    "ar": "أبدله بـ"
   },
   {
    "w": "in stock",
    "ar": "موجود"
   },
   {
    "w": "take your time",
    "ar": "خد راحتك"
   },
   {
    "w": "ring it up",
    "ar": "سجله على الكاشير"
   },
   {
    "w": "have a good one",
    "ar": "يوم سعيد"
   },
   {
    "w": "the wrong size",
    "ar": "مقاس غلط"
   },
   {
    "w": "no questions asked",
    "ar": "من غير أسئلة"
   },
   {
    "w": "bring it back",
    "ar": "رجّعه"
   },
   {
    "w": "receipt",
    "ar": "إيصال"
   },
   {
    "w": "price",
    "ar": "سعر"
   },
   {
    "w": "fit",
    "ar": "يطلع على المقاس"
   },
   {
    "w": "blue",
    "ar": "أزرق"
   }
  ],
  "gloss": {
   "swap it for": "أبدله بـ",
   "in stock": "موجود",
   "take your time": "خد راحتك",
   "ring it up": "سجله على الكاشير",
   "have a good one": "يوم سعيد",
   "the wrong size": "مقاس غلط",
   "no questions asked": "من غير أسئلة",
   "bring it back": "رجّعه",
   "receipt": "إيصال",
   "price": "سعر",
   "fit": "يطلع على المقاس",
   "blue": "أزرق"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 6
 },
 {
  "id": "street-a2-sim",
  "level": "A2",
  "levelAr": "ما قبل المتوسط",
  "minutes": 2,
  "art": "phonetable",
  "kind": "dialogue",
  "title": "A New SIM Card",
  "titleAr": "خط جديد",
  "speakers": [
   "Mostafa",
   "Rami"
  ],
  "tip": "لما تشتري خدمة: What do you recommend? / How much a month? / Can you set it up? أسئلة قصيرة تخلص الشغل.",
  "chapters": [
   {
    "title": "في المحل",
    "sentences": [
     {
      "sp": "Mostafa",
      "en": "Hi. I need a new SIM card.",
      "ar": "مرحباً. أحتاج شريحة جديدة.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Sure. Which network?",
      "ar": "بالتأكيد. أي شبكة؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "What do you recommend?",
      "ar": "بماذا تنصح؟",
      "note": "What do you recommend = تنصح بإيه، بنسأل البايع."
     },
     {
      "sp": "Rami",
      "en": "This one's good. Cheap data.",
      "ar": "هذه جيدة. إنترنت رخيص.",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "How much a month?",
      "ar": "بكم شهرياً؟",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "A hundred. Unlimited calls.",
      "ar": "مئة. مكالمات غير محدودة.",
      "note": ""
     }
    ]
   },
   {
    "title": "التشغيل",
    "sentences": [
     {
      "sp": "Mostafa",
      "en": "Does it work abroad?",
      "ar": "هل تعمل في الخارج؟",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Only with a top-up.",
      "ar": "فقط مع شحن الرصيد.",
      "note": "top-up = شحن رصيد."
     },
     {
      "sp": "Mostafa",
      "en": "Okay, I'll take it. Can you set it up for me?",
      "ar": "حسناً، سآخذها. هل يمكنك تشغيلها لي؟",
      "note": "set it up = تشغله وتظبطه."
     },
     {
      "sp": "Rami",
      "en": "Give me five minutes. Bring your ID.",
      "ar": "أعطني خمس دقائق. أحضر بطاقتك.",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Here it is.",
      "ar": "ها هي.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "All done. Try it now.",
      "ar": "تم كل شيء. جرّبها الآن.",
      "note": "All done = خلص كله."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "recommend",
    "ar": "تنصح"
   },
   {
    "w": "data",
    "ar": "نت/باقة"
   },
   {
    "w": "top-up",
    "ar": "شحن"
   },
   {
    "w": "set it up",
    "ar": "شغله"
   },
   {
    "w": "all done",
    "ar": "خلص"
   },
   {
    "w": "SIM card",
    "ar": "شريحة"
   },
   {
    "w": "How much a month?",
    "ar": "بكام في الشهر؟"
   },
   {
    "w": "Give me five minutes",
    "ar": "اديني خمس دقايق"
   },
   {
    "w": "network",
    "ar": "شبكة"
   },
   {
    "w": "unlimited",
    "ar": "غير محدود"
   },
   {
    "w": "cheap",
    "ar": "رخيص"
   },
   {
    "w": "calls",
    "ar": "مكالمات"
   }
  ],
  "gloss": {
   "recommend": "تنصح",
   "data": "نت/باقة",
   "top-up": "شحن",
   "set it up": "شغله",
   "all done": "خلص",
   "sim card": "شريحة",
   "how much a month": "بكام في الشهر؟",
   "give me five minutes": "اديني خمس دقايق",
   "network": "شبكة",
   "unlimited": "غير محدود",
   "cheap": "رخيص",
   "calls": "مكالمات"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 7
 },
 {
  "id": "street-b1-neighbour",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 3,
  "art": "garden",
  "kind": "dialogue",
  "title": "Small Talk with the Neighbour",
  "titleAr": "كلام مع الجار",
  "speakers": [
   "Adel",
   "Nabil"
  ],
  "tip": "لاحظ إن الكلام مش عن حاجة مهمة: Fingers crossed / Can't complain / See you around. ده اللي بيفتح العلاقات.",
  "chapters": [
   {
    "title": "على السطوح",
    "sentences": [
     {
      "sp": "Adel",
      "en": "Morning, Nabil. You're up early.",
      "ar": "صباح الخير يا نبيل. أنت مستيقظ مبكراً.",
      "note": ""
     },
     {
      "sp": "Nabil",
      "en": "Tell me about it. The water's been off since six.",
      "ar": "لا تسأل. الماء مقطوع منذ السادسة.",
      "note": "Tell me about it = ما تقوليش، أنا عارف وعانيت نفس الحاجة، مش طلب حكاية."
     },
     {
      "sp": "Adel",
      "en": "Same here. I've been filling buckets all morning.",
      "ar": "وأنا كذلك. كنت أملأ الدلاء طوال الصباح.",
      "note": ""
     },
     {
      "sp": "Nabil",
      "en": "They said it'd be back by nine.",
      "ar": "قالوا إنه سيعود بحلول التاسعة.",
      "note": ""
     },
     {
      "sp": "Adel",
      "en": "Fingers crossed. Anyway, how's the new job going?",
      "ar": "لنرجُ ذلك. على أي حال، كيف يسير العمل الجديد؟",
      "note": "Fingers crossed = ادعي/يا رب، بنقولها لما نتمنى حاجة."
     },
     {
      "sp": "Nabil",
      "en": "Can't complain. Long hours, but the pay's decent.",
      "ar": "لا شكوى. ساعات طويلة، لكن الأجر جيد.",
      "note": "Can't complain = الحمد لله، مفيش حاجة أشتكي منها."
     }
    ]
   },
   {
    "title": "قبل ما ينزل",
    "sentences": [
     {
      "sp": "Adel",
      "en": "That's the main thing. Are you settling in okay?",
      "ar": "هذا هو الأهم. هل تتأقلم؟",
      "note": "settling in = بتتعود على المكان الجديد."
     },
     {
      "sp": "Nabil",
      "en": "Getting there. The first week was a bit of a shock.",
      "ar": "في الطريق. الأسبوع الأول كان صدمة بعض الشيء.",
      "note": "Getting there = بنوصل بالتدريج. a bit of a shock = مفاجأة وحشة شوية."
     },
     {
      "sp": "Adel",
      "en": "I bet. If you ever need a hand, give me a shout.",
      "ar": "أصدّقك. إن احتجت مساعدة يوماً، نادِني.",
      "note": "need a hand = تحتاج مساعدة. give me a shout = كلمني، مش «زعق لي»."
     },
     {
      "sp": "Nabil",
      "en": "Cheers. I might take you up on that.",
      "ar": "شكراً. قد أستفيد من ذلك.",
      "note": "take you up on that = آخدك على كلامك وأستغل العرض."
     },
     {
      "sp": "Adel",
      "en": "Right, I'd better get going. The water won't wait.",
      "ar": "حسناً، من الأفضل أن أذهب. الماء لن ينتظر.",
      "note": "I'd better = الأحسن ليّا. get going = أمشي وأتحرك."
     },
     {
      "sp": "Nabil",
      "en": "See you around.",
      "ar": "أراك لاحقاً.",
      "note": "See you around = تحية وداع، مش موعد محدد."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "tell me about it",
    "ar": "ما تقوليش، عارف"
   },
   {
    "w": "fingers crossed",
    "ar": "يا رب"
   },
   {
    "w": "can't complain",
    "ar": "الحمد لله"
   },
   {
    "w": "settling in",
    "ar": "بيتعود"
   },
   {
    "w": "give me a shout",
    "ar": "كلمني"
   },
   {
    "w": "take you up on that",
    "ar": "آخدك بالكلمة"
   },
   {
    "w": "a bit of a shock",
    "ar": "صدمة شوية"
   },
   {
    "w": "See you around",
    "ar": "أشوفك بعدين"
   },
   {
    "w": "I'd better get going",
    "ar": "الأحسن أمشي"
   },
   {
    "w": "hours",
    "ar": "ساعات الشغل"
   },
   {
    "w": "pay",
    "ar": "المرتب"
   },
   {
    "w": "job",
    "ar": "شغل"
   }
  ],
  "gloss": {
   "tell me about it": "ما تقوليش، عارف",
   "fingers crossed": "يا رب",
   "can't complain": "الحمد لله",
   "settling in": "بيتعود",
   "give me a shout": "كلمني",
   "take you up on that": "آخدك بالكلمة",
   "a bit of a shock": "صدمة شوية",
   "see you around": "أشوفك بعدين",
   "i'd better get going": "الأحسن أمشي",
   "hours": "ساعات الشغل",
   "pay": "المرتب",
   "job": "شغل"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 8
 },
 {
  "id": "street-b1-gym",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 3,
  "art": "classroom",
  "kind": "dialogue",
  "title": "First Day at the Gym",
  "titleAr": "أول يوم في الجيم",
  "speakers": [
   "Tamer",
   "Fady"
  ],
  "tip": "المدرب بيقول take it easy و pace yourself. يعني ما تشدش من أول يوم، وده أهم سطر في الحلقة.",
  "chapters": [
   {
    "title": "عند الاستقبال",
    "sentences": [
     {
      "sp": "Tamer",
      "en": "Hi, I'm here for my first session. I signed up online.",
      "ar": "مرحباً، أنا هنا لحصتي الأولى. سجّلت عبر الإنترنت.",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Welcome. Have you trained before?",
      "ar": "أهلاً بك. هل تدربت من قبل؟",
      "note": ""
     },
     {
      "sp": "Tamer",
      "en": "On and off. I haven't been to a gym in years.",
      "ar": "على فترات متقطعة. لم أدخل صالة رياضية منذ سنوات.",
      "note": "On and off = على فترات متقطعة، مش بانتظام."
     },
     {
      "sp": "Fady",
      "en": "Then we'll take it easy today.",
      "ar": "إذن سنخفف اليوم.",
      "note": "take it easy = خفف، ما تشدش على نفسك."
     },
     {
      "sp": "Tamer",
      "en": "Honestly, I don't want to look like a beginner.",
      "ar": "بصراحة، لا أريد أن أبدو مبتدئاً.",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Everyone starts somewhere. Warm up first.",
      "ar": "كلنا بدأنا من مكان. سخّن أولاً.",
      "note": "Everyone starts somewhere = كلنا بدأنا من الصفر، بنقولها للتشجيع."
     }
    ]
   },
   {
    "title": "في التمرين",
    "sentences": [
     {
      "sp": "Tamer",
      "en": "What should I start with?",
      "ar": "بماذا أبدأ؟",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Ten minutes on the bike, then we'll work on your form.",
      "ar": "عشر دقائق على الدراجة، ثم سنعمل على أدائك.",
      "note": "form = طريقة حركة جسمك في التمرين، مش «فورمة»."
     },
     {
      "sp": "Tamer",
      "en": "My legs will give out after five minutes.",
      "ar": "ستتوقف ساقاي بعد خمس دقائق.",
      "note": "give out = توقف من التعب."
     },
     {
      "sp": "Fady",
      "en": "They won't. Pace yourself.",
      "ar": "لن تتوقف. وزّع مجهودك.",
      "note": "Pace yourself = وزّع قوتك، ما تجريش من أول مرة."
     },
     {
      "sp": "Tamer",
      "en": "Deal. What's the plan for the week?",
      "ar": "اتفقنا. ما خطة الأسبوع؟",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Three sessions, no more. Rest days matter as much as training.",
      "ar": "ثلاث حصص، لا أكثر. أيام الراحة مهمة كالتمرين تماماً.",
      "note": "matter as much as = مهمة زي."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "on and off",
    "ar": "على فترات"
   },
   {
    "w": "take it easy",
    "ar": "خفف"
   },
   {
    "w": "form",
    "ar": "أداء وحركة صح"
   },
   {
    "w": "give out",
    "ar": "توقف من التعب"
   },
   {
    "w": "pace yourself",
    "ar": "وزّع مجهودك"
   },
   {
    "w": "sign up",
    "ar": "يسجّل"
   },
   {
    "w": "warm up",
    "ar": "تسخين"
   },
   {
    "w": "rest day",
    "ar": "يوم راحة"
   },
   {
    "w": "session",
    "ar": "حصة تمرين"
   },
   {
    "w": "beginner",
    "ar": "مبتدئ"
   },
   {
    "w": "gym",
    "ar": "جيم"
   },
   {
    "w": "training",
    "ar": "تمرين"
   }
  ],
  "gloss": {
   "on and off": "على فترات",
   "take it easy": "خفف",
   "form": "أداء وحركة صح",
   "give out": "توقف من التعب",
   "pace yourself": "وزّع مجهودك",
   "signed up": "يسجّل",
   "warm up": "تسخين",
   "rest days": "يوم راحة",
   "session": "حصة تمرين",
   "beginner": "مبتدئ",
   "gym": "جيم",
   "training": "تمرين"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 9
 },
 {
  "id": "street-b1-hotel",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 3,
  "art": "door",
  "kind": "dialogue",
  "title": "Hotel Check-in",
  "titleAr": "تشيك إن في فندق",
  "speakers": [
   "Marwan",
   "Samir"
  ],
  "tip": "في الفندق: a booking under... / pull it up / late checkout / subject to availability. كلام خدمة محترم ومختصر.",
  "chapters": [
   {
    "title": "على الاستقبال",
    "sentences": [
     {
      "sp": "Marwan",
      "en": "Good evening. I've got a booking under Marwan Adel.",
      "ar": "مساء الخير. لدي حجز باسم مروان عادل.",
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Let me pull it up. Two nights, right?",
      "ar": "دعني أتحقق منه. ليلتان، صحيح؟",
      "note": "pull it up = أطلعه على الشاشة، مش «أشدّه»."
     },
     {
      "sp": "Marwan",
      "en": "Three, actually. I extended it last week.",
      "ar": "ثلاث في الحقيقة. مدّدته الأسبوع الماضي.",
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Ah, you're right. Sorry about that. Room 412, breakfast till ten.",
      "ar": "آه، معك حق. عذراً. الغرفة ٤١٢، الفطور حتى العاشرة.",
      "note": ""
     },
     {
      "sp": "Marwan",
      "en": "Is breakfast included?",
      "ar": "هل الفطور مشمول؟",
      "note": "included = داخل في السعر."
     },
     {
      "sp": "Samir",
      "en": "It is. And the gym's on the top floor.",
      "ar": "نعم. والصالة الرياضية في الطابق الأخير.",
      "note": ""
     }
    ]
   },
   {
    "title": "قبل ما يطلع",
    "sentences": [
     {
      "sp": "Marwan",
      "en": "Perfect. Could I get a late checkout on Sunday?",
      "ar": "ممتاز. هل يمكنني مغادرة متأخرة يوم الأحد؟",
      "note": "late checkout = تسليم الأوضة متأخر."
     },
     {
      "sp": "Samir",
      "en": "We can do two o'clock, subject to availability.",
      "ar": "يمكننا حتى الثانية، حسب توفّر الغرف.",
      "note": "subject to availability = حسب التوفر، مش مضمون."
     },
     {
      "sp": "Marwan",
      "en": "That works. Is there a deposit?",
      "ar": "هذا يناسبني. هل هناك تأمين؟",
      "note": "That works = ده ينفع. deposit = تأمين."
     },
     {
      "sp": "Samir",
      "en": "Just a card on file. You won't be charged unless something's damaged.",
      "ar": "بطاقة مسجّلة فقط. لن تُحاسَب إلا إذا تضرر شيء.",
      "note": "on file = محفوظ عندنا في النظام."
     },
     {
      "sp": "Marwan",
      "en": "Fair enough. Here's my card.",
      "ar": "منصف. هذه بطاقتي.",
      "note": "Fair enough = تمام، كلام معقول."
     },
     {
      "sp": "Samir",
      "en": "Thank you. Enjoy your stay.",
      "ar": "شكراً. طاب إقامتك.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "a booking under",
    "ar": "حجز باسم"
   },
   {
    "w": "pull it up",
    "ar": "أطلعه على الشاشة"
   },
   {
    "w": "late checkout",
    "ar": "خروج متأخر"
   },
   {
    "w": "subject to availability",
    "ar": "حسب التوفر"
   },
   {
    "w": "on file",
    "ar": "مسجل عندنا"
   },
   {
    "w": "Enjoy your stay",
    "ar": "استمتع بإقامتك"
   },
   {
    "w": "be charged",
    "ar": "يتحسب عليك"
   },
   {
    "w": "on the top floor",
    "ar": "في آخر دور"
   },
   {
    "w": "deposit",
    "ar": "تأمين"
   },
   {
    "w": "room",
    "ar": "أوضة"
   },
   {
    "w": "nights",
    "ar": "ليالي"
   },
   {
    "w": "breakfast",
    "ar": "فطار"
   }
  ],
  "gloss": {
   "a booking under": "حجز باسم",
   "pull it up": "أطلعه على الشاشة",
   "late checkout": "خروج متأخر",
   "subject to availability": "حسب التوفر",
   "on file": "مسجل عندنا",
   "enjoy your stay": "استمتع بإقامتك",
   "be charged": "يتحسب عليك",
   "on the top floor": "في آخر دور",
   "deposit": "تأمين",
   "room": "أوضة",
   "nights": "ليالي",
   "breakfast": "فطار"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 10
 },
 {
  "id": "street-b1-market",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 3,
  "art": "market",
  "kind": "dialogue",
  "title": "Bargaining in the Market",
  "titleAr": "فصال في السوق",
  "speakers": [
   "Khaled",
   "Gamal"
  ],
  "tip": "الفصال في الإنجليزي مش كلام وحش، ده لعبة: a bit steep / throw in / it's a deal. كل واحد بيضحك وهو بيفاصل.",
  "chapters": [
   {
    "title": "عند البرتقان",
    "sentences": [
     {
      "sp": "Khaled",
      "en": "How much are these oranges?",
      "ar": "بكم هذا البرتقال؟",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "Twenty a kilo. Best in the market.",
      "ar": "عشرون للكيلو. أفضل ما في السوق.",
      "note": ""
     },
     {
      "sp": "Khaled",
      "en": "Twenty? That's a bit steep, isn't it?",
      "ar": "عشرون؟ هذا غالٍ بعض الشيء، أليس كذلك؟",
      "note": "steep = غالي أكتر من اللازم، مش «منحدر»."
     },
     {
      "sp": "Gamal",
      "en": "It's the season's price. Everything's gone up.",
      "ar": "هذا سعر الموسم. كل شيء ارتفع.",
      "note": "gone up = غليت."
     },
     {
      "sp": "Khaled",
      "en": "I'll take three kilos if you do fifteen.",
      "ar": "سآخذ ثلاثة كيلو إن جعلتها بخمسة عشر.",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "I'd be cutting my own throat at fifteen. Eighteen, and I'll throw in a lemon.",
      "ar": "بهذا أقطع رزقي بيدي. ثمانية عشر، وأضيف لك ليمونة.",
      "note": "cut your own throat = تضر نفسك بنفسك. throw in = أزود ببلاش."
     }
    ]
   },
   {
    "title": "الاتفاق",
    "sentences": [
     {
      "sp": "Khaled",
      "en": "Make it sixteen and it's a deal.",
      "ar": "اجعلها ستة عشر ونكون اتفقنا.",
      "note": "Make it = خليها، في الفصال. it's a deal = اتفاق."
     },
     {
      "sp": "Gamal",
      "en": "You're a hard man. Fine, sixteen, but cash.",
      "ar": "أنت رجل صعب في المساومة. حسناً، ستة عشر، لكن نقداً.",
      "note": "hard man = راجل بيفاصل جامد."
     },
     {
      "sp": "Khaled",
      "en": "Cash it is. Give me the good ones, not the ones at the bottom.",
      "ar": "نقداً. أعطني الجيد، لا الذي في القاع.",
      "note": "the ones at the bottom = اللي تحت، يعني البضاعة القديمة."
     },
     {
      "sp": "Gamal",
      "en": "Don't worry, I'll pick them out myself.",
      "ar": "لا تقلق، سأنتقيهم بنفسي.",
      "note": "pick out = أختار وأفرز."
     },
     {
      "sp": "Khaled",
      "en": "And the lemon?",
      "ar": "والليمونة؟",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "You don't miss a thing, do you?",
      "ar": "لا يفوتك شيء، أليس كذلك؟",
      "note": "You don't miss a thing = ما بيفوتكش حاجة."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "a bit steep",
    "ar": "غالي شوية"
   },
   {
    "w": "throw in",
    "ar": "يزود ببلاش"
   },
   {
    "w": "it's a deal",
    "ar": "اتفاق"
   },
   {
    "w": "pick them out",
    "ar": "أختار"
   },
   {
    "w": "don't miss a thing",
    "ar": "ما بيفوتكش حاجة"
   },
   {
    "w": "go up",
    "ar": "يغلى"
   },
   {
    "w": "cut my own throat",
    "ar": "أضر نفسي بإيدي"
   },
   {
    "w": "How much are these?",
    "ar": "دول بكام؟"
   },
   {
    "w": "kilo",
    "ar": "كيلو"
   },
   {
    "w": "lemon",
    "ar": "ليمونة"
   },
   {
    "w": "cash",
    "ar": "كاش"
   },
   {
    "w": "oranges",
    "ar": "برتقان"
   }
  ],
  "gloss": {
   "a bit steep": "غالي شوية",
   "throw in": "يزود ببلاش",
   "it's a deal": "اتفاق",
   "pick out": "أختار",
   "don't miss a thing": "ما بيفوتكش حاجة",
   "gone up": "يغلى",
   "cutting my own throat": "أضر نفسي بإيدي",
   "how much are these": "دول بكام؟",
   "kilo": "كيلو",
   "lemon": "ليمونة",
   "cash": "كاش",
   "oranges": "برتقان"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 11
 },
 {
  "id": "street-b1-delivery",
  "level": "B1",
  "levelAr": "متوسط",
  "minutes": 3,
  "art": "door",
  "kind": "dialogue",
  "title": "The Delivery",
  "titleAr": "الطرد",
  "speakers": [
   "Rami",
   "Ziad"
  ],
  "tip": "لاحظ الجمل القصيرة على التليفون: I can't hang about / I'm on my way down / It's no bother. ده إيقاع الشغل الحقيقي.",
  "chapters": [
   {
    "title": "على التليفون",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Hi, I've got a parcel for you. I'm downstairs.",
      "ar": "مرحباً، لديّ طرد لك. أنا في الأسفل.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Oh, I wasn't expecting anything today. Who's it from?",
      "ar": "لم أكن أنتظر شيئاً اليوم. ممن هو؟",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "It says online store. I need a signature, though.",
      "ar": "مكتوب متجر إلكتروني. لكنني أحتاج توقيعاً.",
      "note": "though في آخر الجملة = بس، بتخفف الكلام."
     },
     {
      "sp": "Rami",
      "en": "Give me two minutes, I'll come down.",
      "ar": "أعطني دقيقتين وأنزل.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "I can't hang about, mate. I've got fifteen more drops.",
      "ar": "لا أستطيع الانتظار يا صاحبي. لديّ خمسة عشر توصيلاً آخر.",
      "note": "hang about = أستنى من غير هدف. drops = توصيلات."
     },
     {
      "sp": "Rami",
      "en": "Then leave it with the doorman, please.",
      "ar": "إذن اتركه مع البوّاب، من فضلك.",
      "note": ""
     }
    ]
   },
   {
    "title": "عند البوابة",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "I'm not allowed to. It has to be signed for.",
      "ar": "غير مسموح لي. لا بد أن يوقّع عليه أحد.",
      "note": "signed for = يتوقّع عليه اللي استلمه."
     },
     {
      "sp": "Rami",
      "en": "Right. I'm on my way down now.",
      "ar": "حسناً. أنا نازل الآن.",
      "note": "on my way = في السكة وجاي."
     },
     {
      "sp": "Ziad",
      "en": "No rush. I'll wait by the gate.",
      "ar": "لا عجلة. سأنتظر عند البوابة.",
      "note": "No rush = مفيش استعجال."
     },
     {
      "sp": "Rami",
      "en": "Sorry to keep you waiting.",
      "ar": "عذراً لإبقائك منتظراً.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "It's no bother. Sign here, please.",
      "ar": "لا إزعاج. وقّع هنا، من فضلك.",
      "note": "It's no bother = مفيش إزعاج، عادي."
     },
     {
      "sp": "Rami",
      "en": "Here you go. Thanks for waiting.",
      "ar": "تفضّل. شكراً على الانتظار.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "hang about",
    "ar": "أستنى"
   },
   {
    "w": "drops",
    "ar": "توصيلات"
   },
   {
    "w": "signed for",
    "ar": "يتوقّع عليه"
   },
   {
    "w": "on my way",
    "ar": "في السكة"
   },
   {
    "w": "no rush",
    "ar": "مفيش استعجال"
   },
   {
    "w": "no bother",
    "ar": "مفيش إزعاج"
   },
   {
    "w": "Sorry to keep you waiting",
    "ar": "آسف على الانتظار"
   },
   {
    "w": "I'm not allowed to",
    "ar": "مش مسموح لي"
   },
   {
    "w": "thanks for waiting",
    "ar": "شكرًا على استناني"
   },
   {
    "w": "parcel",
    "ar": "طرد / باكو"
   },
   {
    "w": "signature",
    "ar": "توقيع"
   },
   {
    "w": "doorman",
    "ar": "بواب"
   }
  ],
  "gloss": {
   "hang about": "أستنى",
   "drops": "توصيلات",
   "signed for": "يتوقّع عليه",
   "on my way": "في السكة",
   "no rush": "مفيش استعجال",
   "no bother": "مفيش إزعاج",
   "sorry to keep you waiting": "آسف على الانتظار",
   "i'm not allowed to": "مش مسموح لي",
   "thanks for waiting": "شكرًا على استناني",
   "parcel": "طرد / باكو",
   "signature": "توقيع",
   "doorman": "بواب"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 12
 },
 {
  "id": "street-b2-airport",
  "level": "B2",
  "levelAr": "فوق المتوسط",
  "minutes": 3,
  "art": "lastbus",
  "kind": "dialogue",
  "title": "Airport Check-in",
  "titleAr": "تشيك إن في المطار",
  "speakers": [
   "Nader",
   "Peter"
  ],
  "tip": "في المطار كل جملة فيها كلمة خدمة: if there's one going / two kilos over / all the way through / plenty. لاحظ الاختصار.",
  "chapters": [
   {
    "title": "على الكاونتر",
    "sentences": [
     {
      "sp": "Nader",
      "en": "Hi, I'm checking in for the six-forty to Rome.",
      "ar": "مرحباً، أسجّل الوصول لرحلة السادسة وأربعين إلى روما.",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Passport, please. Any bags to check in?",
      "ar": "جواز السفر، من فضلك. هل لديك حقائب لتسجيلها؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Just the one. And I'd like an aisle seat if there's one going.",
      "ar": "واحدة فقط. وأريد مقعداً على الممر إن توفّر.",
      "note": "if there's one going = لو في واحد متاح، تعبير بريطاني."
     },
     {
      "sp": "Peter",
      "en": "I'll see what I can do. Your bag's two kilos over.",
      "ar": "سأرى ما أستطيع. حقيبتك تزيد كيلوين.",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Oh, really? Can I move something into my hand luggage?",
      "ar": "حقاً؟ هل يمكنني نقل شيء إلى حقيبة اليد؟",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Go ahead. There's a table behind you.",
      "ar": "تفضّل. هناك طاولة خلفك.",
      "note": "Go ahead = اتفضل واعمل، إذن ودود."
     }
    ]
   },
   {
    "title": "بعد الوزن",
    "sentences": [
     {
      "sp": "Nader",
      "en": "Right, that's sorted. Could you weigh it again?",
      "ar": "حسناً، انتهيت. هل يمكنك وزنها مرة أخرى؟",
      "note": "sorted = اتحلت وخلصت، عامية بريطانية."
     },
     {
      "sp": "Peter",
      "en": "Spot on now. Would you like it checked all the way through?",
      "ar": "مضبوطة الآن. هل تريد تسجيلها حتى الوجهة النهائية؟",
      "note": "Spot on = بالمظبوط. all the way through = لحد آخر الرحلة."
     },
     {
      "sp": "Nader",
      "en": "Yes, please. I've got a connection in Athens.",
      "ar": "نعم، من فضلك. لديّ ترانزيت في أثينا.",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Then it'll go straight through. The gate closes twenty minutes before departure.",
      "ar": "إذن ستمرّ مباشرة. تُغلق البوابة عشرين دقيقة قبل الإقلاع.",
      "note": "go straight through = يكمل على طول من غير ما تستلمها."
     },
     {
      "sp": "Nader",
      "en": "How long have I got?",
      "ar": "كم بقي لي من وقت؟",
      "note": "How long have I got = عندي وقت قد إيه."
     },
     {
      "sp": "Peter",
      "en": "Plenty. Boarding starts at six.",
      "ar": "وقت كافٍ. يبدأ الصعود في السادسة.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "if there's one going",
    "ar": "لو في واحد متاح"
   },
   {
    "w": "go ahead",
    "ar": "اتفضل"
   },
   {
    "w": "sorted",
    "ar": "اتحلت"
   },
   {
    "w": "spot on",
    "ar": "بالمظبوط"
   },
   {
    "w": "all the way through",
    "ar": "لحد آخر الرحلة"
   },
   {
    "w": "plenty",
    "ar": "كتير"
   },
   {
    "w": "check in",
    "ar": "يعمل إجراءات السفر"
   },
   {
    "w": "two kilos over",
    "ar": "زيادة كيلوين"
   },
   {
    "w": "How long have I got?",
    "ar": "فاضل لي وقت قد إيه؟"
   },
   {
    "w": "aisle",
    "ar": "الممر"
   },
   {
    "w": "departure",
    "ar": "مغادرة / قيام الرحلة"
   },
   {
    "w": "connection",
    "ar": "ترانزيت / رحلة وصل"
   }
  ],
  "gloss": {
   "if there's one going": "لو في واحد متاح",
   "go ahead": "اتفضل",
   "sorted": "اتحلت",
   "spot on": "بالمظبوط",
   "all the way through": "لحد آخر الرحلة",
   "plenty": "كتير",
   "checking in": "يعمل إجراءات السفر",
   "two kilos over": "زيادة كيلوين",
   "how long have i got": "فاضل لي وقت قد إيه؟",
   "aisle": "الممر",
   "departure": "مغادرة / قيام الرحلة",
   "connection": "ترانزيت / رحلة وصل"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 13
 },
 {
  "id": "street-b2-bank",
  "level": "B2",
  "levelAr": "فوق المتوسط",
  "minutes": 3,
  "art": "phonetable",
  "kind": "dialogue",
  "title": "Calling the Bank",
  "titleAr": "مكالمة البنك",
  "speakers": [
   "Mostafa",
   "Daniel"
  ],
  "tip": "في مكالمة رسمية الإنجليزي بيبقى أهدى وأطول شوية: Sorry to hear that / I'll look into it / within the hour.",
  "chapters": [
   {
    "title": "أول المكالمة",
    "sentences": [
     {
      "sp": "Daniel",
      "en": "Good afternoon, City Bank. How can I help?",
      "ar": "مساء الخير، بنك سيتي. كيف أساعدك؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Hi. My card was declined twice this morning, and I can't figure out why.",
      "ar": "مرحباً. رُفضت بطاقتي مرتين هذا الصباح، ولا أفهم السبب.",
      "note": "declined = اترفض. figure out = أفهم وأعرف السبب."
     },
     {
      "sp": "Daniel",
      "en": "Sorry to hear that. Can I take your account number?",
      "ar": "آسف لسماع ذلك. هل تعطيني رقم حسابك؟",
      "note": "Sorry to hear that = معلش على اللي حصل، تعاطف."
     },
     {
      "sp": "Mostafa",
      "en": "Hang on, it's on the app.",
      "ar": "انتظر، إنه على التطبيق.",
      "note": "Hang on = استنى لحظة."
     },
     {
      "sp": "Daniel",
      "en": "Take your time.",
      "ar": "خذ وقتك.",
      "note": "Take your time = خد راحتك، مش «خد وقتك» بالحرف."
     },
     {
      "sp": "Mostafa",
      "en": "Four-seven-two.",
      "ar": "أربعة سبعة اثنان.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "Thanks. I can see a block on it. Looks like a security flag.",
      "ar": "شكراً. أرى عليه حظراً. يبدو أنه إجراء أمني.",
      "note": "flag = علامة أو إنذار في النظام."
     }
    ]
   },
   {
    "title": "حل المشكلة",
    "sentences": [
     {
      "sp": "Mostafa",
      "en": "A flag? I've been using the same card for years.",
      "ar": "إجراء أمني؟ أستخدم البطاقة نفسها منذ سنوات.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "It was probably triggered by the payment to that travel site.",
      "ar": "غالباً فعّله الدفع لموقع السفر ذلك.",
      "note": "triggered = اتفعّل واتسبب فيه."
     },
     {
      "sp": "Mostafa",
      "en": "So what do I do now? I'm meant to fly on Thursday.",
      "ar": "فماذا أفعل الآن؟ من المفترض أن أسافر الخميس.",
      "note": "I'm meant to = المفروض إني."
     },
     {
      "sp": "Daniel",
      "en": "I'll lift the block now. It should go through within the hour.",
      "ar": "سأرفع الحظر الآن. يجب أن يمرّ خلال ساعة.",
      "note": "lift the block = أشيل الحظر. go through = يعدي ويتم."
     },
     {
      "sp": "Mostafa",
      "en": "Great. If it doesn't, I'll call back.",
      "ar": "عظيم. وإن لم ينجح، سأعاود الاتصال.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "declined",
    "ar": "اترفض"
   },
   {
    "w": "figure out",
    "ar": "أفهم السبب"
   },
   {
    "w": "hang on",
    "ar": "استنى"
   },
   {
    "w": "flag",
    "ar": "إنذار"
   },
   {
    "w": "go through",
    "ar": "يعدي"
   },
   {
    "w": "within the hour",
    "ar": "في خلال ساعة"
   },
   {
    "w": "sorry to hear that",
    "ar": "متأسف أسمع كده"
   },
   {
    "w": "lift the block",
    "ar": "يشيل الحظر"
   },
   {
    "w": "call back",
    "ar": "يتصل تاني"
   },
   {
    "w": "account",
    "ar": "حساب"
   },
   {
    "w": "security",
    "ar": "أمان / حماية"
   },
   {
    "w": "payment",
    "ar": "دفعة"
   }
  ],
  "gloss": {
   "declined": "اترفض",
   "figure out": "أفهم السبب",
   "hang on": "استنى",
   "flag": "إنذار",
   "go through": "يعدي",
   "within the hour": "في خلال ساعة",
   "sorry to hear that": "متأسف أسمع كده",
   "lift the block": "يشيل الحظر",
   "call back": "يتصل تاني",
   "account": "حساب",
   "security": "أمان / حماية",
   "payment": "دفعة"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 14
 },
 {
  "id": "street-b2-restaurant-complaint",
  "level": "B2",
  "levelAr": "فوق المتوسط",
  "minutes": 3,
  "art": "cake",
  "kind": "dialogue",
  "title": "Complaining in a Restaurant",
  "titleAr": "شكوى في مطعم",
  "speakers": [
   "Wael",
   "Sayed"
  ],
  "tip": "الشكوى المحترمة فيها تلطيف: to be honest / I'd rather not / that's on us. من غير تلطيف بتتحول لخناقة.",
  "chapters": [
   {
    "title": "على الترابيزة",
    "sentences": [
     {
      "sp": "Wael",
      "en": "Excuse me. I think there's been a mix-up with my order.",
      "ar": "من فضلك. أعتقد حدث خطأ في طلبي.",
      "note": "mix-up = لبس أو غلط في الطلب."
     },
     {
      "sp": "Sayed",
      "en": "Sorry about that. What did you order?",
      "ar": "آسف لذلك. ماذا طلبت؟",
      "note": ""
     },
     {
      "sp": "Wael",
      "en": "The grilled chicken, but this is fish.",
      "ar": "الدجاج المشوي، لكن هذا سمك.",
      "note": ""
     },
     {
      "sp": "Sayed",
      "en": "You're right. I'll sort it out right away.",
      "ar": "معك حق. سأصلح الأمر فوراً.",
      "note": "sort it out = أظبط الموضوع وأحله."
     },
     {
      "sp": "Wael",
      "en": "Thanks. We've been waiting half an hour, to be honest.",
      "ar": "شكراً. بصراحة ننتظر منذ نصف ساعة.",
      "note": "to be honest = بصراحة، بنقولها قبل كلام صريح."
     },
     {
      "sp": "Sayed",
      "en": "That's on us. The chicken will be out in ten minutes.",
      "ar": "الخطأ علينا. سيخرج الدجاج في عشر دقائق.",
      "note": "That's on us = الغلط علينا وعلى حسابنا."
     }
    ]
   },
   {
    "title": "بعد الاعتذار",
    "sentences": [
     {
      "sp": "Wael",
      "en": "I'd rather not wait another ten.",
      "ar": "أفضّل ألا أنتظر عشراً أخرى.",
      "note": "I'd rather not = أفضل ما، رفض مؤدب."
     },
     {
      "sp": "Sayed",
      "en": "I understand. Something while you wait? On the house.",
      "ar": "أفهمك. شيء ريثما تنتظر؟ على حساب المطعم.",
      "note": "On the house = على حساب المطعم، ببلاش."
     },
     {
      "sp": "Wael",
      "en": "A soup would go down well.",
      "ar": "حساء سيكون لطيفاً.",
      "note": "go down well = تنزل حلوة، تعبير بريطاني."
     },
     {
      "sp": "Sayed",
      "en": "Coming right up. And I'll take the fish off the bill.",
      "ar": "حاضر. وسأحذف السمك من الفاتورة.",
      "note": "take it off the bill = أشيله من الحساب."
     },
     {
      "sp": "Wael",
      "en": "That's fair. Thanks for sorting it out.",
      "ar": "هذا منصف. شكراً لإصلاح الأمر.",
      "note": ""
     },
     {
      "sp": "Sayed",
      "en": "It's the least I can do.",
      "ar": "هذا أقل ما أفعله.",
      "note": "It's the least I can do = ده أقل واجب، رد مؤدب على الشكر."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "mix-up",
    "ar": "لبس في الطلب"
   },
   {
    "w": "sort it out",
    "ar": "أظبطها"
   },
   {
    "w": "that's on us",
    "ar": "الغلط علينا"
   },
   {
    "w": "on the house",
    "ar": "على حساب المطعم"
   },
   {
    "w": "off the bill",
    "ar": "من الحساب"
   },
   {
    "w": "to be honest",
    "ar": "بصراحة"
   },
   {
    "w": "I'd rather not",
    "ar": "أفضّل لأ"
   },
   {
    "w": "it's the least I can do",
    "ar": "أقل حاجة أقدر أعملها"
   },
   {
    "w": "soup",
    "ar": "شوربة"
   },
   {
    "w": "fish",
    "ar": "سمك"
   },
   {
    "w": "chicken",
    "ar": "فراخ"
   }
  ],
  "gloss": {
   "mix-up": "لبس في الطلب",
   "sort it out": "أظبطها",
   "that's on us": "الغلط علينا",
   "on the house": "على حساب المطعم",
   "off the bill": "من الحساب",
   "to be honest": "بصراحة",
   "i'd rather not": "أفضّل لأ",
   "it's the least i can do": "أقل حاجة أقدر أعملها",
   "soup": "شوربة",
   "fish": "سمك",
   "chicken": "فراخ"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 15
 },
 {
  "id": "street-b2-doctor",
  "level": "B2",
  "levelAr": "فوق المتوسط",
  "minutes": 3,
  "art": "office",
  "kind": "dialogue",
  "title": "At the Doctor",
  "titleAr": "عند الدكتور",
  "speakers": [
   "Amr",
   "Hassan"
  ],
  "tip": "لاحظ إن الدكتور مش بيقول «إنت تعبان ليه»، بيقول What brings you in today؟ وده أسلوب طبيب محترم.",
  "chapters": [
   {
    "title": "في العيادة",
    "sentences": [
     {
      "sp": "Hassan",
      "en": "Come in, have a seat. What brings you in today?",
      "ar": "تفضّل، اجلس. ما الذي جاء بك اليوم؟",
      "note": "What brings you in = إيه اللي جابك، سؤال طبيب ودود."
     },
     {
      "sp": "Amr",
      "en": "I've had this pain in my side for about a week. It comes and goes.",
      "ar": "أشعر بهذا الألم في جنبي منذ نحو أسبوع. يأتي ويذهب.",
      "note": "comes and goes = بيجي ويروح، مش مستمر."
     },
     {
      "sp": "Hassan",
      "en": "Any other symptoms? Fever, nausea?",
      "ar": "أي أعراض أخرى؟ حرارة، غثيان؟",
      "note": ""
     },
     {
      "sp": "Amr",
      "en": "A bit of nausea after eating, but nothing major.",
      "ar": "غثيان خفيف بعد الأكل، لكن لا شيء كبير.",
      "note": "nothing major = مش حاجة كبيرة أو خطيرة."
     },
     {
      "sp": "Hassan",
      "en": "I'd like to run a couple of tests, just to rule things out.",
      "ar": "أريد إجراء تحليلين، فقط لاستبعاد الاحتمالات.",
      "note": "rule things out = نستبعد الاحتمالات."
     },
     {
      "sp": "Amr",
      "en": "Do I need to fast before the blood test?",
      "ar": "هل عليّ الصيام قبل تحليل الدم؟",
      "note": "fast = أصوم عن الأكل."
     }
    ]
   },
   {
    "title": "قبل ما يمشي",
    "sentences": [
     {
      "sp": "Hassan",
      "en": "Yes, from midnight. And cut down on coffee for a few days.",
      "ar": "نعم، من منتصف الليل. وقلّل القهوة بضعة أيام.",
      "note": "cut down on = أقلل من."
     },
     {
      "sp": "Amr",
      "en": "That'll be the hard part.",
      "ar": "سيكون ذلك الجزء الصعب.",
      "note": ""
     },
     {
      "sp": "Hassan",
      "en": "You'll live.",
      "ar": "ستعيش.",
      "note": "You'll live = مش هتموت من كده، هزار خفيف بيطمن."
     },
     {
      "sp": "Amr",
      "en": "When will the results be back?",
      "ar": "متى تظهر النتائج؟",
      "note": "be back = ترجع وتطلع."
     },
     {
      "sp": "Hassan",
      "en": "Within two days. If it gets worse, don't wait, come straight in.",
      "ar": "خلال يومين. إن ساء الأمر، لا تنتظر، تعال فوراً.",
      "note": "come straight in = تعالى على طول من غير ميعاد."
     },
     {
      "sp": "Amr",
      "en": "Fair enough. Thanks, doctor.",
      "ar": "منصف. شكراً يا دكتور.",
      "note": "Fair enough = تمام، كلام معقول."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "comes and goes",
    "ar": "بيجي ويروح"
   },
   {
    "w": "nothing major",
    "ar": "مش حاجة كبيرة"
   },
   {
    "w": "rule things out",
    "ar": "يستبعد"
   },
   {
    "w": "cut down on",
    "ar": "يقلل من"
   },
   {
    "w": "fair enough",
    "ar": "تمام"
   },
   {
    "w": "What brings you in today?",
    "ar": "إيه اللي جابك النهاردة؟"
   },
   {
    "w": "blood test",
    "ar": "تحليل دم"
   },
   {
    "w": "come straight in",
    "ar": "تعالى على طول"
   },
   {
    "w": "symptoms",
    "ar": "أعراض"
   },
   {
    "w": "fever",
    "ar": "سخونية"
   },
   {
    "w": "nausea",
    "ar": "لوعان / غثيان"
   },
   {
    "w": "pain",
    "ar": "وجع"
   }
  ],
  "gloss": {
   "comes and goes": "بيجي ويروح",
   "nothing major": "مش حاجة كبيرة",
   "rule out": "يستبعد",
   "cut down on": "يقلل من",
   "fair enough": "تمام",
   "what brings you in today": "إيه اللي جابك النهاردة؟",
   "blood test": "تحليل دم",
   "come straight in": "تعالى على طول",
   "symptoms": "أعراض",
   "fever": "سخونية",
   "nausea": "لوعان / غثيان",
   "pain": "وجع"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 16
 },
 {
  "id": "street-c1-videocall",
  "level": "C1",
  "levelAr": "متقدم",
  "minutes": 3,
  "art": "window",
  "kind": "dialogue",
  "title": "Video Call with a Friend Abroad",
  "titleAr": "فيديو كول مع صاحبك برة",
  "speakers": [
   "Ziad",
   "Tamer"
  ],
  "tip": "في C1 السخرية بتبقى ود: gone native / rosy / not all it's cracked up to be. الكلام مش حرفي، فخد بالك من النبرة.",
  "chapters": [
   {
    "title": "أول المكالمة",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Tamer! You're a sight for sore eyes. How long's it been?",
      "ar": "يا تامر! لقد اشتقت إليك. كم مضى؟",
      "note": "a sight for sore eyes = منظر يفرح القلب، بتتقال للي وحشنا."
     },
     {
      "sp": "Tamer",
      "en": "Two years, give or take. You haven't changed a bit.",
      "ar": "سنتان، تقريباً. لم تتغيّر قيد أنملة.",
      "note": "give or take = تقريبًا. not a bit = ولا شوية."
     },
     {
      "sp": "Ziad",
      "en": "You have. That accent's gone native.",
      "ar": "أنت تغيّرت. لكنتك صارت كأنها هناك.",
      "note": "gone native = اندمج وبقى زيهم، سخرية خفيفة."
     },
     {
      "sp": "Tamer",
      "en": "Ha! Everyone says that. Honestly, I still dream in Arabic.",
      "ar": "ها! الجميع يقول ذلك. بصراحة ما زلت أحلم بالعربية.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "Do you miss home, or is it all rosy over there?",
      "ar": "هل تشتاق للوطن، أم كل شيء هناك وردي؟",
      "note": "rosy = وردي وحلو من غير مشاكل، سخرية خفيفة."
     },
     {
      "sp": "Tamer",
      "en": "It's not all it's cracked up to be, if I'm honest.",
      "ar": "ليس كما يُقال عنه، بصراحة.",
      "note": "not all it's cracked up to be = مش زي ما بيتقال عنه."
     }
    ]
   },
   {
    "title": "الكلام الجد",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Go on, spill. What's the catch?",
      "ar": "هيا، احكِ. ما الخفاء؟",
      "note": "spill = احكي وفضفض. What's the catch? = إيه المشكلة المخبية؟"
     },
     {
      "sp": "Tamer",
      "en": "The money's good, but the hours are brutal. I'm run off my feet.",
      "ar": "المال جيد، لكن الساعات قاسية. لا ألحق بنفسي.",
      "note": "brutal = قاسية. run off my feet = مش لاحق، مشغول جدًا."
     },
     {
      "sp": "Ziad",
      "en": "That's the price of it, I suppose. Are you coming back at all?",
      "ar": "هذا ثمنها، على ما أظن. هل ستعود أصلاً؟",
      "note": "that's the price of it = ده تمنها."
     },
     {
      "sp": "Tamer",
      "en": "In the summer, God willing. I've got it pencilled in.",
      "ar": "في الصيف إن شاء الله. وضعتها في الحساب.",
      "note": "pencilled in = محددها مبدئيًا، ممكن تتغير."
     },
     {
      "sp": "Ziad",
      "en": "Then we're doing a proper sit-down. My treat.",
      "ar": "إذن سنلتقي لقعدة محترمة. على حسابي.",
      "note": "a sit-down = قعدة ولمة. My treat = على حسابي."
     },
     {
      "sp": "Tamer",
      "en": "You're on. Don't let me down.",
      "ar": "اتفقنا. لا تخيّب أملي.",
      "note": "You're on = اتفقنا. let me down = تخيب أملي."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "a sight for sore eyes",
    "ar": "وحشتني"
   },
   {
    "w": "gone native",
    "ar": "بقى زيهم"
   },
   {
    "w": "rosy",
    "ar": "وردي"
   },
   {
    "w": "cracked up to be",
    "ar": "زي ما بيتقال"
   },
   {
    "w": "spill",
    "ar": "احكي"
   },
   {
    "w": "run off my feet",
    "ar": "مش لاقي وقت"
   },
   {
    "w": "my treat",
    "ar": "على حسابي"
   },
   {
    "w": "change a bit",
    "ar": "يتغير خالص"
   },
   {
    "w": "pencilled in",
    "ar": "متحدد مبدئيًا"
   },
   {
    "w": "don't let me down",
    "ar": "متخيبش أملي"
   },
   {
    "w": "accent",
    "ar": "لكنة"
   },
   {
    "w": "miss",
    "ar": "يشتاق"
   }
  ],
  "gloss": {
   "a sight for sore eyes": "وحشتني",
   "gone native": "بقى زيهم",
   "rosy": "وردي",
   "cracked up to be": "زي ما بيتقال",
   "spill": "احكي",
   "run off my feet": "مش لاقي وقت",
   "my treat": "على حسابي",
   "changed a bit": "يتغير خالص",
   "pencilled in": "متحدد مبدئيًا",
   "don't let me down": "متخيبش أملي",
   "accent": "لكنة",
   "miss": "يشتاق"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 17
 },
 {
  "id": "street-c1-raise",
  "level": "C1",
  "levelAr": "متقدم",
  "minutes": 3,
  "art": "office",
  "kind": "dialogue",
  "title": "Asking for a Raise",
  "titleAr": "تطلب زيادة",
  "speakers": [
   "Ehab",
   "Bassem"
  ],
  "tip": "الطلب المحترم مش بيقول «عايز زيادة»: I'm not asking for the moon / in line with the market / off the record. لاحظ التلطيف.",
  "chapters": [
   {
    "title": "في المكتب",
    "sentences": [
     {
      "sp": "Ehab",
      "en": "Thanks for making time. I wanted to talk about my package.",
      "ar": "شكراً لتخصيص وقت. أردت الحديث عن راتبي ومزاياي.",
      "note": "package = المرتب والمزايا مع بعض."
     },
     {
      "sp": "Bassem",
      "en": "Go on.",
      "ar": "تفضّل.",
      "note": ""
     },
     {
      "sp": "Ehab",
      "en": "I'll get straight to the point. I'm doing two jobs and I'm paid for one.",
      "ar": "سأدخل في الموضوع مباشرة. أعمل وظيفتين وأُدفع لواحدة.",
      "note": "get straight to the point = أدخل في الموضوع على طول."
     },
     {
      "sp": "Bassem",
      "en": "That's a fair point, but budgets are tight this quarter.",
      "ar": "هذه نقطة منصفة، لكن الميزانية ضيقة هذا الربع.",
      "note": "budgets are tight = الميزانية مضغوطة."
     },
     {
      "sp": "Ehab",
      "en": "I appreciate that. I'm not asking for the moon, just to be in line with the market.",
      "ar": "أقدّر ذلك. لا أطلب المستحيل، فقط أن أكون بحسب السوق.",
      "note": "asking for the moon = بطلب المستحيل. in line with the market = زي السوق."
     },
     {
      "sp": "Bassem",
      "en": "What figure did you have in mind?",
      "ar": "ما الرقم الذي في ذهنك؟",
      "note": ""
     }
    ]
   },
   {
    "title": "الرقم",
    "sentences": [
     {
      "sp": "Ehab",
      "en": "Fifteen percent, and I'd like it in writing before the next review.",
      "ar": "خمسة عشر بالمئة، وأريدها مكتوبة قبل التقييم القادم.",
      "note": "in writing = مكتوب. review = تقييم."
     },
     {
      "sp": "Bassem",
      "en": "That's a big ask in the current climate.",
      "ar": "هذا طلب كبير في الظروف الحالية.",
      "note": "a big ask = طلب كبير. the current climate = الظروف الحالية."
     },
     {
      "sp": "Ehab",
      "en": "It is. But replacing me would cost more than that.",
      "ar": "نعم. لكن استبدالي سيكلّف أكثر من ذلك.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "You're not wrong. Let me put it to the board and see where we land.",
      "ar": "معك حق. دعني أعرضها على الإدارة ونرى أين نصل.",
      "note": "put it to the board = أعرضها على الإدارة. where we land = نوصل لإيه."
     },
     {
      "sp": "Ehab",
      "en": "I'd rather have an answer by Friday than a promise.",
      "ar": "أريد جواباً بحلول الجمعة لا وعداً.",
      "note": "I'd rather have X than Y = أفضل X على Y."
     },
     {
      "sp": "Bassem",
      "en": "You'll have one. And off the record, you've got a strong case.",
      "ar": "ستحصل عليه. وبيننا، موقفك قوي.",
      "note": "off the record = بينّا وبينك ومش رسمي. a strong case = موقف قوي."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "package",
    "ar": "المرتب والمزايا"
   },
   {
    "w": "straight to the point",
    "ar": "على طول في الموضوع"
   },
   {
    "w": "asking for the moon",
    "ar": "بطلب المستحيل"
   },
   {
    "w": "in writing",
    "ar": "مكتوب"
   },
   {
    "w": "a big ask",
    "ar": "طلب كبير"
   },
   {
    "w": "off the record",
    "ar": "بينّا وبينك"
   },
   {
    "w": "in line with the market",
    "ar": "على نفس مستوى السوق"
   },
   {
    "w": "make time",
    "ar": "يفضي وقت"
   },
   {
    "w": "a strong case",
    "ar": "حجة قوية"
   },
   {
    "w": "budgets",
    "ar": "ميزانيات"
   },
   {
    "w": "quarter",
    "ar": "ربع سنة"
   },
   {
    "w": "figure",
    "ar": "رقم"
   }
  ],
  "gloss": {
   "package": "المرتب والمزايا",
   "straight to the point": "على طول في الموضوع",
   "asking for the moon": "بطلب المستحيل",
   "in writing": "مكتوب",
   "a big ask": "طلب كبير",
   "off the record": "بينّا وبينك",
   "in line with the market": "على نفس مستوى السوق",
   "making time": "يفضي وقت",
   "a strong case": "حجة قوية",
   "budgets": "ميزانيات",
   "quarter": "ربع سنة",
   "figure": "رقم"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 18
 },
 {
  "id": "street-c2-handover",
  "level": "C2",
  "levelAr": "إتقان",
  "minutes": 3,
  "art": "bookshop",
  "kind": "dialogue",
  "title": "The Handover",
  "titleAr": "تسليم الشغل",
  "speakers": [
   "Hossam",
   "Emad"
  ],
  "tip": "C2 هنا سخرية سودا: well-oiled machine / held together with tape / keep your CV warm. كلها معانيها عكس كلامها.",
  "chapters": [
   {
    "title": "في المكتب",
    "sentences": [
     {
      "sp": "Emad",
      "en": "So what am I actually walking into?",
      "ar": "إذن إلى ماذا أدخل فعلاً؟",
      "note": "walking into = داخل على، هستلم إيه."
     },
     {
      "sp": "Hossam",
      "en": "Officially? A well-oiled machine.",
      "ar": "رسمياً؟ آلة تعمل بسلاسة.",
      "note": "well-oiled machine = حاجة شغالة بسلاسة، وهنا ساخر."
     },
     {
      "sp": "Emad",
      "en": "And unofficially?",
      "ar": "وغير رسمياً؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "It's held together with tape and good intentions.",
      "ar": "متماسكة بشريط لاصق وحسن نوايا.",
      "note": "held together with tape = ماسكة نفسها بالعافية."
     },
     {
      "sp": "Emad",
      "en": "Great. And the boss?",
      "ar": "عظيم. والمدير؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "He's a big fan of quick wins that nobody's costed.",
      "ar": "معجب كبير بالمكاسب السريعة التي لم يحسب أحد كلفتها.",
      "note": "a big fan of = بيحب جدًا، سخرية. quick wins = مكاسب سريعة. costed = محسوبة."
     }
    ]
   },
   {
    "title": "نصيحة الوداع",
    "sentences": [
     {
      "sp": "Emad",
      "en": "So I should nod and get on with it.",
      "ar": "إذن أومئ وأكمل عملي.",
      "note": "nod and get on with it = وافق وكمل من غير نقاش."
     },
     {
      "sp": "Hossam",
      "en": "Nod, smile, and keep your CV warm.",
      "ar": "أومئ، ابتسم، وأبقِ سيرتك حاضرة.",
      "note": "keep your CV warm = خليك جاهز تسيب الشغل، سخرية."
     },
     {
      "sp": "Emad",
      "en": "That bad?",
      "ar": "إلى هذا الحد؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "Let's say I'm not leaving for the weather.",
      "ar": "لنقل إنني لا أرحل بسبب الطقس.",
      "note": "I'm not leaving for the weather = مش ماشي بسبب حاجة تافهة، تهكم."
     },
     {
      "sp": "Emad",
      "en": "Noted. Anything else I should know?",
      "ar": "فهمت. شيء آخر يجب أن أعرفه؟",
      "note": "Noted = خدت بالي وسجلت."
     },
     {
      "sp": "Hossam",
      "en": "Read every email twice. He says one thing and means another.",
      "ar": "اقرأ كل بريد مرتين. يقول شيئاً ويعني آخر.",
      "note": "says one thing and means another = بيقول حاجة ويقصد عكسها."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "well-oiled machine",
    "ar": "ماكينة شغالة بسلاسة"
   },
   {
    "w": "held together with tape",
    "ar": "ماسكة بالعافية"
   },
   {
    "w": "quick wins",
    "ar": "مكاسب سريعة"
   },
   {
    "w": "keep your CV warm",
    "ar": "خليك جاهز تسيب"
   },
   {
    "w": "noted",
    "ar": "خدت بالي"
   },
   {
    "w": "a big fan of",
    "ar": "معجب بـ / بيحب"
   },
   {
    "w": "get on with it",
    "ar": "يكمل شغله"
   },
   {
    "w": "say one thing and mean another",
    "ar": "يقول حاجة ويقصد حاجة"
   },
   {
    "w": "officially",
    "ar": "رسميًا"
   },
   {
    "w": "boss",
    "ar": "المدير"
   },
   {
    "w": "intentions",
    "ar": "نوايا"
   }
  ],
  "gloss": {
   "well-oiled machine": "ماكينة شغالة بسلاسة",
   "held together with tape": "ماسكة بالعافية",
   "quick wins": "مكاسب سريعة",
   "keep your CV warm": "خليك جاهز تسيب",
   "noted": "خدت بالي",
   "a big fan of": "معجب بـ / بيحب",
   "get on with it": "يكمل شغله",
   "says one thing and means another": "يقول حاجة ويقصد حاجة",
   "officially": "رسميًا",
   "boss": "المدير",
   "intentions": "نوايا"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 19
 },
 {
  "id": "street-c2-mechanic",
  "level": "C2",
  "levelAr": "إتقان",
  "minutes": 3,
  "art": "train",
  "kind": "dialogue",
  "title": "The Mechanic's Bill",
  "titleAr": "فاتورة الميكانيكي",
  "speakers": [
   "Sherif",
   "Abdo"
  ],
  "tip": "C2 مش كلمات صعبة، ده إيقاع وسخرية: funny, that / doesn't add up / call it even. كل جملة قصيرة ومسمومة شوية.",
  "chapters": [
   {
    "title": "في الورشة",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "So the bill's double what you quoted me.",
      "ar": "الفاتورة ضعف ما قدّرته لي.",
      "note": "quoted me = قلتلي السعر قبل الشغل."
     },
     {
      "sp": "Abdo",
      "en": "Parts went up. Nothing I can do about that.",
      "ar": "قطع الغيار ارتفعت. لا يد لي في ذلك.",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "Funny, that. The parts went up the same day the job got done.",
      "ar": "غريب هذا. ارتفعت القطع في اليوم نفسه الذي انتهى فيه العمل.",
      "note": "Funny, that = غريبة، ساخر."
     },
     {
      "sp": "Abdo",
      "en": "You calling me a liar?",
      "ar": "هل تقول إنني كاذب؟",
      "note": "calling me a liar = بتتهمني بالكذب."
     },
     {
      "sp": "Sherif",
      "en": "I'm saying the invoice doesn't add up.",
      "ar": "أقول إن الفاتورة لا تتّسق.",
      "note": "doesn't add up = مش منطقية ومش مظبوطة."
     },
     {
      "sp": "Abdo",
      "en": "Look, I did the work. You saw the old pump.",
      "ar": "انظر، أنا أنجزت العمل. رأيت المضخة القديمة.",
      "note": ""
     }
    ]
   },
   {
    "title": "الفصال",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "I saw a box. I didn't see what came out of it.",
      "ar": "رأيت صندوقاً. لم أرَ ما خرج منه.",
      "note": ""
     },
     {
      "sp": "Abdo",
      "en": "So what do you want me to do?",
      "ar": "فماذا تريدني أن أفعل؟",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "Knock off the labour, and we'll call it even.",
      "ar": "احذف أجرة العمل، ونكون خالصين.",
      "note": "knock off = أشيل وأخصم. call it even = نعتبرها خلصت بالتساوي."
     },
     {
      "sp": "Abdo",
      "en": "I can't do that. I've got a business to run.",
      "ar": "لا أستطيع. لديّ ورشة أديرها.",
      "note": "a business to run = عندي شغل وورشة أديرها."
     },
     {
      "sp": "Sherif",
      "en": "And I've got a car that'll be back here next month if you're lucky.",
      "ar": "ولديّ سيارة ستعود إلى هنا الشهر القادم إن حالفك الحظ.",
      "note": "if you're lucky = لو حظك حلو، تهديد ملطف ساخر."
     },
     {
      "sp": "Abdo",
      "en": "Fine. Labour's off. But don't come crying to me when it goes again.",
      "ar": "حسناً. أجرة العمل محذوفة. لكن لا تأتِ تشكو لي إن تعطّلت مرة أخرى.",
      "note": "don't come crying to me = ما تجيش تزعقلي وتشكيله، ساخر."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "quoted me",
    "ar": "قلتلي السعر"
   },
   {
    "w": "funny, that",
    "ar": "غريبة، ساخر"
   },
   {
    "w": "doesn't add up",
    "ar": "مش مظبوطة"
   },
   {
    "w": "knock off",
    "ar": "أخصم"
   },
   {
    "w": "call it even",
    "ar": "نبقى خالصين"
   },
   {
    "w": "come crying",
    "ar": "تعيّط وتشكي"
   },
   {
    "w": "a business to run",
    "ar": "شغل لازم يمشي"
   },
   {
    "w": "call me a liar",
    "ar": "تقول عليّا كداب"
   },
   {
    "w": "if you're lucky",
    "ar": "لو حظك حلو"
   },
   {
    "w": "parts",
    "ar": "قطع غيار"
   },
   {
    "w": "invoice",
    "ar": "فاتورة"
   },
   {
    "w": "labour",
    "ar": "مصنعية"
   }
  ],
  "gloss": {
   "quoted me": "قلتلي السعر",
   "funny, that": "غريبة، ساخر",
   "doesn't add up": "مش مظبوطة",
   "knock off": "أخصم",
   "call it even": "نبقى خالصين",
   "come crying": "تعيّط وتشكي",
   "a business to run": "شغل لازم يمشي",
   "calling me a liar": "تقول عليّا كداب",
   "if you're lucky": "لو حظك حلو",
   "parts": "قطع غيار",
   "invoice": "فاتورة",
   "labour": "مصنعية"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 20
 }
]

/* ---- دمج الباكدج في التطبيق الحالي (لو STORIES موجود) ---- */
;(function () {
  var i;
  if (typeof STORIES !== "undefined") {
    for (i = 0; i < STREET.length; i++) { STORIES.push(STREET[i]); }
  }
  if (typeof LEVELS === "undefined") { return; }
  var extraLevels = [{code:"A1",name:"مبتدئ",desc:"جمل قصيرة وكلمات أساسية"},
    {code:"A2",name:"ما قبل المتوسط",desc:"جمل أطول وحوارات بسيطة"},
    {code:"B1",name:"متوسط",desc:"قصة أطول وجمل مركبة"},
    {code:"B2",name:"فوق المتوسط",desc:"قصص أطول بلغة طبيعية"},
    {code:"C1",name:"متقدم",desc:"لغة أدبية وتعبيرات"},
    {code:"C2",name:"إتقان",desc:"نصوص أصلية كاملة"}];
  for (i = 0; i < extraLevels.length; i++) {
    var found = false, j;
    for (j = 0; j < LEVELS.length; j++) {
      if (LEVELS[j].code === extraLevels[i].code) { found = true; break; }
    }
    if (!found) { LEVELS.push(extraLevels[i]); }
  }
})();
