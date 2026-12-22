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
      "ar": "أهلاً! أطلب إيه؟",
      "note": "What can I get you؟ معناها «تطلب إيه؟»، مش سؤال عن اللي هتجيبه."
     },
     {
      "sp": "Salem",
      "en": "Hi. One coffee, please.",
      "ar": "أهلاً. قهوة واحدة لو سمحت.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Small or big?",
      "ar": "صغير ولا كبير؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Big, please. How much?",
      "ar": "كبير لو سمحت. بكام؟",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Thirty.",
      "ar": "تلاتين.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Okay. Here you are.",
      "ar": "ماشي. اتفضل.",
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
      "ar": "شكرًا. لبن وسكر؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Milk, no sugar.",
      "ar": "لبن، من غير سكر.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Take a seat. Two minutes.",
      "ar": "اقعد. دقيقتين.",
      "note": "Take a seat = اقعد، ألطف من Sit down."
     },
     {
      "sp": "Salem",
      "en": "Okay. I'll wait here.",
      "ar": "ماشي. هستنى هنا.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Here you go. Careful, it's hot.",
      "ar": "اتفضل. خد بالك، سخن.",
      "note": "Here you go = اتفضل. Careful = خد بالك."
     },
     {
      "sp": "Salem",
      "en": "Thanks a lot. Have a good day. See you.",
      "ar": "شكرًا جزيلاً. يومك سعيد. أشوفك.",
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
      "ar": "فاضي؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Yeah, hop in. Where to?",
      "ar": "آه، اتفضل اركب. رايح فين؟",
      "note": "hop in = اركب بسرعة، بنقولها للتاكسي والعربية."
     },
     {
      "sp": "Salem",
      "en": "Tahrir Square, near the metro.",
      "ar": "التحرير، جنب المترو.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Right. Twenty minutes with this traffic.",
      "ar": "طيب. عشرين دقيقة بالزحمة دي.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Can you take the bridge? I'm in a hurry.",
      "ar": "ممكن تاخد الكوبري؟ أنا مستعجل.",
      "note": "in a hurry = مستعجل، مش «في سرعة»."
     },
     {
      "sp": "Driver",
      "en": "The bridge is jammed. I'll go the back way.",
      "ar": "الكوبري واقف. هاخد الطريق الجانبي.",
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
      "ar": "هيكلفني كام؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Sixty, give or take.",
      "ar": "ستين، زي كده.",
      "note": "give or take = تقريبًا، بزيادة أو نقص شوية."
     },
     {
      "sp": "Salem",
      "en": "Fine. Drop me at the corner.",
      "ar": "ماشي. نزلني على الناصية.",
      "note": "Drop me = نزلني."
     },
     {
      "sp": "Driver",
      "en": "Here we are. Sixty-five on the meter.",
      "ar": "وصلنا. خمسة وستين على العداد.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Keep the change.",
      "ar": "خلي الباقي.",
      "note": "Keep the change = سيب الباقي ليك."
     },
     {
      "sp": "Driver",
      "en": "Cheers. Mind the step.",
      "ar": "تسلم. خد بالك من الدرجة.",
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
      "ar": "يا فكري، البويلر باظ من تسع أيام. أخدت دش بارد طول الأسبوع.",
      "note": "out = باظ ووقف عن الشغل، مش «برة»."
     },
     {
      "sp": "Fikry",
      "en": "I've been meaning to sort it. The plumber's been snowed under.",
      "ar": "كنت ناوي أظبطها. السباك عنده شغل فوق طاقته.",
      "note": "been meaning to = كنت ناوي. snowed under = غرقان في شغل."
     },
     {
      "sp": "Salem",
      "en": "That's what you said last Tuesday. Meanwhile I'm paying full rent.",
      "ar": "ده اللي قلته التلات اللي فات. وأنا بدفع الإيجار كامل في نفس الوقت.",
      "note": ""
     },
     {
      "sp": "Fikry",
      "en": "It'll get fixed. These things take time.",
      "ar": "هتتصلح. الحاجات دي بتاخد وقت.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Nine days isn't time, it's taking the mickey.",
      "ar": "تسع أيام مش وقت، ده استهبال.",
      "note": "taking the mickey = بيستهبل عليك، عامية بريطانية."
     },
     {
      "sp": "Fikry",
      "en": "There's no need for that.",
      "ar": "مفيش داعي للكلام ده.",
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
      "ar": "بص، أنا مش عايز أتخانق معاك.",
      "note": "fall out with = أتخانق أو أزعل من حد."
     },
     {
      "sp": "Fikry",
      "en": "Then let's keep it civil. I'll call him again today.",
      "ar": "يبقى خلينا محترمين. هكلمه تاني النهاردة.",
      "note": "keep it civil = خلينا مؤدبين."
     },
     {
      "sp": "Salem",
      "en": "I'd rather have a date than a promise. Can he come Thursday?",
      "ar": "أنا عايز ميعاد مش وعد. يقدر يجي الخميس؟",
      "note": "I'd rather have X than Y = أفضل X على Y."
     },
     {
      "sp": "Fikry",
      "en": "I'll pin him down for Thursday. If he doesn't show, I'll knock something off the rent.",
      "ar": "هجبره يحدد الخميس. ولو مجاش، هخصم من الإيجار.",
      "note": "pin him down = ألزمه بميعاد. knock something off = أخصم جزء."
     },
     {
      "sp": "Salem",
      "en": "Now we're talking. Get it in writing, yeah?",
      "ar": "كده بنتكلم. اكتبها في ورقة، ماشي؟",
      "note": "Now we're talking = كده بنتكلم. in writing = مكتوب."
     },
     {
      "sp": "Fikry",
      "en": "Fair enough. I'll text you tonight.",
      "ar": "كلام معقول. هبعتلك رسالة بالليل.",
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
      "ar": "شكرًا إنك جيت. وصلت بسهولة؟",
      "note": "Did you find us okay؟ = وصلت بسهولة؟، مجاملة قبل المقابلة."
     },
     {
      "sp": "Salem",
      "en": "Yes, no trouble at all. The directions were clear.",
      "ar": "أيوه، من غير أي مشكلة. الاتجاهات كانت واضحة.",
      "note": "no trouble at all = من غير أي مشكلة."
     },
     {
      "sp": "Mark",
      "en": "Good. Tell me a bit about what you're doing now.",
      "ar": "كويس. احكيلي شوية بتعمل إيه دلوقتي.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "I'm in charge of a small support team. I've been there three years.",
      "ar": "أنا مسؤول عن فريق دعم صغير. بقالي تلات سنين هناك.",
      "note": ""
     },
     {
      "sp": "Mark",
      "en": "And why are you looking to move on?",
      "ar": "وليه عايز تتحرك من مكانك؟",
      "note": "move on = تتحرك لمكان تاني، يعني تسيب الشغل."
     },
     {
      "sp": "Salem",
      "en": "I've taken it about as far as I can there. I need a bigger challenge.",
      "ar": "وصلت لآخر حد ممكن هناك. محتاج تحدي أكبر.",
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
      "ar": "كلام معقول. هتضيف إيه للوظيفة دي؟",
      "note": "bring to the role = تضيف إيه، سؤال مقابلات ثابت."
     },
     {
      "sp": "Salem",
      "en": "Hands-on experience, and I don't shy away from hard calls.",
      "ar": "خبرة عملية، ومش بتهرب من القرارات الصعبة.",
      "note": "hands-on = عملية بالممارسة. shy away from = أهرب من. hard calls = قرارات صعبة."
     },
     {
      "sp": "Mark",
      "en": "Can you give me an example?",
      "ar": "تقدر تديني مثال؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Last year we were short-staffed, so I covered two roles for a month.",
      "ar": "السنة اللي فاتت كنا ناقصين ناس، فغطيت دورين لمدة شهر.",
      "note": "short-staffed = ناقصين عمالة."
     },
     {
      "sp": "Mark",
      "en": "That's not nothing. We'll be in touch by Friday.",
      "ar": "ده مش حاجة صغيرة. هنكلمك قبل الجمعة.",
      "note": "That's not nothing = ده مش حاجة صغيرة، إعجاب. in touch = على تواصل."
     },
     {
      "sp": "Salem",
      "en": "Thanks for your time. I'll keep an eye on my inbox.",
      "ar": "شكرًا على وقتك. هتابع الإيميل.",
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
      "ar": "سالم، قبل ما نكمل، أنا كنت هنبهك على الجدول الزمني.",
      "note": "I'd flag it = كنت هحذرك، نقد ملطف مش مباشر."
     },
     {
      "sp": "Salem",
      "en": "Flag it how?",
      "ar": "تنبهني إزاي؟",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "With the greatest respect, the numbers don't quite stack up.",
      "ar": "بكل احترام، الأرقام مش ماشية.",
      "note": "With the greatest respect = بكل احترام، وغالبًا معناها «أنا مش معاك خالص»."
     },
     {
      "sp": "Salem",
      "en": "They stack up if you read the footnote.",
      "ar": "ماشية لو قريت الحاشية.",
      "note": "stack up = تظبط وتبقى منطقية."
     },
     {
      "sp": "Sherif",
      "en": "I did. That's precisely why I raised it.",
      "ar": "قريتها. وده بالظبط سبب إني فتحت الموضوع.",
      "note": "raised it = فتحت الموضوع وطرحته."
     },
     {
      "sp": "Salem",
      "en": "So what are you saying?",
      "ar": "يعني بتقول إيه؟",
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
      "ar": "بقول إننا ممكن نحب نراجع الافتراضات. مش أكتر.",
      "note": "might want to = ممكن نحب، تلطيف للطلب. revisit = نراجع."
     },
     {
      "sp": "Salem",
      "en": "That's a polite way of saying it's wrong.",
      "ar": "دي طريقة مؤدبة تقول إنها غلط.",
      "note": "a polite way of saying = طريقة مؤدبة تقول بها."
     },
     {
      "sp": "Sherif",
      "en": "Let's just say I've seen it go wrong before.",
      "ar": "خلينا نقول إني شفتها بتبوظ قبل كده.",
      "note": "Let's just say = خلينا نقول، تهرب لطيف من الجواب المباشر."
     },
     {
      "sp": "Salem",
      "en": "Fair. Can we park the timeline and come back to it Friday?",
      "ar": "تمام. نقدر نأجل الجدول ونرجع له الجمعة؟",
      "note": "park something = تأجله مؤقتًا."
     },
     {
      "sp": "Sherif",
      "en": "That works for me. But let's not bury our heads in the sand.",
      "ar": "ده ينفع معايا. بس ما ندفنش راسنا في الرمل.",
      "note": "bury our heads in the sand = نتجاهل المشكلة."
     },
     {
      "sp": "Salem",
      "en": "Agreed. I'll take another look tonight.",
      "ar": "متفقين. هبص عليه تاني بالليل.",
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
      "ar": "عمرها ما كانت ضربة جزاء. الحكم اتنصب عليه.",
      "note": "No way was that = عمرها ما كانت، تقديم النفي للتأكيد. conned = اتنصب عليه."
     },
     {
      "sp": "Hassan",
      "en": "Come off it. He went down like he'd been shot.",
      "ar": "بلاش كلام. وقع كأنه اتضرب برصاصة.",
      "note": "Come off it = بلاش، مش معقول. went down = وقع."
     },
     {
      "sp": "Salem",
      "en": "He was clipped. You can't blame him for making the most of it.",
      "ar": "اتلمس. ما تلومهوش إنه استغلها.",
      "note": "clipped = اتلمس خفيف. making the most of it = استغلها."
     },
     {
      "sp": "Hassan",
      "en": "Making the most of it? He was rolling about for five minutes. And the game's gone soft.",
      "ar": "استغلها؟ كان بيتقلب على الأرض خمس دقايق. واللعبة بقت لينة أوي.",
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
      "ar": "لينة؟ إنت بس متضايق إنك خسرت.",
      "note": "bitter = متضايق ومتجنن من الخسارة."
     },
     {
      "sp": "Hassan",
      "en": "I'm not bitter, I'm realistic. We were robbed.",
      "ar": "أنا مش متضايق، أنا واقعي. اتسرقنا.",
      "note": "We were robbed = اتسرق مننا الماتش، تعبير شائع."
     },
     {
      "sp": "Salem",
      "en": "Robbed? You had one shot on target. One.",
      "ar": "اتسرقتوا؟ إنت جبت كورة واحدة على المرمى. واحدة.",
      "note": ""
     },
     {
      "sp": "Hassan",
      "en": "And your lot were hanging on at the end.",
      "ar": "وفريقك كان بيتشبث في الآخر.",
      "note": "your lot = فريقك وناسك. hanging on = متمسك بصعوبة."
     },
     {
      "sp": "Salem",
      "en": "Hanging on? We were cruising.",
      "ar": "بيتشبث؟ إحنا كنا ماشيين براحتنا.",
      "note": "cruising = ماشي براحة ومن غير مجهود."
     },
     {
      "sp": "Hassan",
      "en": "Whatever. Next week we'll stuff you at home.",
      "ar": "خلاص. الأسبوع الجاي هنغرقكم في ملعبكم.",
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
      "ar": "أهلاً. المية دي بكام؟",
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
      "ar": "والشيبسي؟",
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
      "ar": "ماشي. مية وكيس شيبسي.",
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
      "ar": "خمستاشر.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "Here you go.",
      "ar": "اتفضل.",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Thanks. Anything else?",
      "ar": "شكرًا. حاجة تانية؟",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "No, thanks. Bye.",
      "ar": "لأ شكرًا. سلام.",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Bye. Take care.",
      "ar": "سلام. خد بالك من نفسك.",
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
      "ar": "لو سمحت. تذكرة واحدة.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Where to?",
      "ar": "رايح فين؟",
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
      "ar": "معلش، معاييش فكة.",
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
      "ar": "مفيش مشكلة. أقدر أفك عشرين.",
      "note": "change = أفك وأدي باقي."
     },
     {
      "sp": "Tarek",
      "en": "Great. Here you go.",
      "ar": "تمام. اتفضل.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Here's your ticket. Sit at the front.",
      "ar": "اتفضل التذكرة. اقعد قدام.",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "Thanks. How many stops?",
      "ar": "شكرًا. كام محطة؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Four. I'll tell you.",
      "ar": "أربعة. هقولك.",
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
      "ar": "لو سمحت. فين المترو؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Go left. Two minutes.",
      "ar": "خد شمال. دقيقتين.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Left? This way?",
      "ar": "شمال؟ من هنا؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Yes. Next to the bank.",
      "ar": "أيوه. جنب البنك.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Is it far?",
      "ar": "بعيد؟",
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
      "ar": "لأ، قريب.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Is it open now?",
      "ar": "مفتوح دلوقتي؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Yes, it's open.",
      "ar": "أيوه، مفتوح.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Great. Thanks a lot.",
      "ar": "تمام. شكرًا جدًا.",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "You're welcome.",
      "ar": "العفو.",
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
      "ar": "ممكن ترابيزة لاتنين؟",
      "note": "Can we get = ممكن ناخد، بنقولها في المطاعم."
     },
     {
      "sp": "Ashraf",
      "en": "Sure. This way.",
      "ar": "أكيد. من هنا.",
      "note": ""
     },
     {
      "sp": "Karim",
      "en": "Thanks. What's good today?",
      "ar": "شكرًا. إيه الحلو النهاردة؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "The grilled chicken's popular.",
      "ar": "الفراخ المشوية مطلوبة.",
      "note": "popular = مطلوبة وناس كتير بتطلبها."
     },
     {
      "sp": "Karim",
      "en": "I'll have that, with a salad on the side.",
      "ar": "هاخد ده، وسلطة جنبه.",
      "note": "I'll have = هاخد، في المطعم. on the side = جنب الأكل."
     },
     {
      "sp": "Ashraf",
      "en": "Anything to drink?",
      "ar": "في حاجة تشربها؟",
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
      "ar": "مية بس لو سمحت.",
      "note": "Just = بس، بنستخدمها كتير في الطلبات."
     },
     {
      "sp": "Ashraf",
      "en": "Coming up.",
      "ar": "حالًا.",
      "note": "Coming up = جاي حالًا، رد الجرسون."
     },
     {
      "sp": "Karim",
      "en": "Sorry, no onions.",
      "ar": "معلش، من غير بصل.",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "No problem. I'll tell the kitchen.",
      "ar": "مفيش مشكلة. هقول للمطبخ.",
      "note": ""
     },
     {
      "sp": "Karim",
      "en": "And could we get the bill after?",
      "ar": "وممكن الفاتورة بعد كده؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "Of course.",
      "ar": "طبعًا.",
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
      "ar": "أهلاً. عندك حاجة لالتهاب الزور؟",
      "note": "Have you got = عندك، بنقولها كتير بدل Do you have."
     },
     {
      "sp": "Pharmacist",
      "en": "Sure. Just a sore throat, or a cough as well?",
      "ar": "أكيد. الزور بس ولا كحة كمان؟",
      "note": ""
     },
     {
      "sp": "Hany",
      "en": "Mostly the throat. It hurts when I swallow.",
      "ar": "الزور أكتر. بيوجعني لما أبلع.",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "These lozenges work well. One every three hours.",
      "ar": "الأقراص دي بتجيب نتيجة. واحدة كل تلات ساعات.",
      "note": "work well هنا = بتجيب نتيجة، مش «بتشتغل»."
     },
     {
      "sp": "Hany",
      "en": "Do they make you sleepy?",
      "ar": "بتنعّس؟",
      "note": "make you sleepy = بتنعس، بتخليك تنام."
     },
     {
      "sp": "Pharmacist",
      "en": "No. But don't take more than six a day.",
      "ar": "لأ. بس ما تاخدش أكتر من ستة في اليوم.",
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
      "ar": "وحاجة للصداع؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Try these. They're easy on the stomach.",
      "ar": "جرب دول. مش بيزعجوا المعدة.",
      "note": "easy on the stomach = مش بيوجعوا المعدة."
     },
     {
      "sp": "Hany",
      "en": "How much altogether?",
      "ar": "الإجمالي كام؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Ninety-five.",
      "ar": "خمسة وتسعين.",
      "note": ""
     },
     {
      "sp": "Hany",
      "en": "Fine. Could I have a receipt?",
      "ar": "تمام. ممكن فاتورة؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Here you go. Feel better soon.",
      "ar": "اتفضل. ألف سلامة.",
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
      "ar": "أهلاً. اشتريت القميص ده امبارح، بس المقاس غلط.",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "Have you got the receipt?",
      "ar": "معاك الفاتورة؟",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Yes, here. Can I swap it for a bigger one?",
      "ar": "أيوه، اهي. ممكن أبدله بواحد أكبر؟",
      "note": "swap it for = أبدله بـ."
     },
     {
      "sp": "Assistant",
      "en": "Let me check if we've got it in stock.",
      "ar": "خليني أشوف لو موجود عندنا.",
      "note": "in stock = موجود في المخزن."
     },
     {
      "sp": "Bassem",
      "en": "Sure, take your time.",
      "ar": "ماشي، خد راحتك.",
      "note": "take your time = خد راحتك، مش «خد وقتك» بالحرف."
     },
     {
      "sp": "Assistant",
      "en": "We've only got it in blue. Is that any good?",
      "ar": "موجود أزرق بس. ينفع؟",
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
      "ar": "أزرق تمام. نفس السعر؟",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "Same price. I'll ring it up for you.",
      "ar": "نفس السعر. هسجله على الكاشير.",
      "note": "ring it up = أسجله على الكاشير."
     },
     {
      "sp": "Bassem",
      "en": "What if it doesn't fit either?",
      "ar": "ولو مقياسش برضه؟",
      "note": "doesn't fit = مقياسش، مش على المقاس."
     },
     {
      "sp": "Assistant",
      "en": "Bring it back within fourteen days, no questions asked.",
      "ar": "رجّعه في خلال أربعتاشر يوم، من غير أي كلام.",
      "note": "no questions asked = من غير ما حد يسألك حاجة."
     },
     {
      "sp": "Bassem",
      "en": "That's fair. Cheers.",
      "ar": "ده كلام معقول. تسلم.",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "No problem. Have a good one.",
      "ar": "ولا يهمك. يوم سعيد.",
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
      "ar": "أهلاً. محتاج خط جديد.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Sure. Which network?",
      "ar": "أكيد. شبكة إيه؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "What do you recommend?",
      "ar": "تنصح بإيه؟",
      "note": "What do you recommend = تنصح بإيه، بنسأل البايع."
     },
     {
      "sp": "Rami",
      "en": "This one's good. Cheap data.",
      "ar": "ده كويس. نت رخيص.",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "How much a month?",
      "ar": "بكام في الشهر؟",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "A hundred. Unlimited calls.",
      "ar": "مية. مكالمات مفتوحة.",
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
      "ar": "بيشتغل برة البلد؟",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Only with a top-up.",
      "ar": "بس لو عملت شحن.",
      "note": "top-up = شحن رصيد."
     },
     {
      "sp": "Mostafa",
      "en": "Okay, I'll take it. Can you set it up for me?",
      "ar": "ماشي، هاخده. تقدر تشغله لي؟",
      "note": "set it up = تشغله وتظبطه."
     },
     {
      "sp": "Rami",
      "en": "Give me five minutes. Bring your ID.",
      "ar": "اديني خمس دقايق. هات البطاقة.",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Here it is.",
      "ar": "اهي.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "All done. Try it now.",
      "ar": "خلص. جربه دلوقتي.",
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
      "ar": "صباح الخير يا نبيل. إنت صاحي بدري النهاردة.",
      "note": ""
     },
     {
      "sp": "Nabil",
      "en": "Tell me about it. The water's been off since six.",
      "ar": "ما تقوليش. المية مقطوعة من ستة.",
      "note": "Tell me about it = ما تقوليش، أنا عارف وعانيت نفس الحاجة، مش طلب حكاية."
     },
     {
      "sp": "Adel",
      "en": "Same here. I've been filling buckets all morning.",
      "ar": "وأنا كمان. من الصبح بعبي جردل ورا جردل.",
      "note": ""
     },
     {
      "sp": "Nabil",
      "en": "They said it'd be back by nine.",
      "ar": "قالوا هترجع الساعة تسعة.",
      "note": ""
     },
     {
      "sp": "Adel",
      "en": "Fingers crossed. Anyway, how's the new job going?",
      "ar": "يا رب. المهم، الشغل الجديد عامل إيه؟",
      "note": "Fingers crossed = ادعي/يا رب، بنقولها لما نتمنى حاجة."
     },
     {
      "sp": "Nabil",
      "en": "Can't complain. Long hours, but the pay's decent.",
      "ar": "ما فيش شكوى. ساعات طويلة، بس المرتب كويس.",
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
      "ar": "دي أهم حاجة. بتتأقلم تمام؟",
      "note": "settling in = بتتعود على المكان الجديد."
     },
     {
      "sp": "Nabil",
      "en": "Getting there. The first week was a bit of a shock.",
      "ar": "ماشي في السكة. أول أسبوع كان صدمة شوية.",
      "note": "Getting there = بنوصل بالتدريج. a bit of a shock = مفاجأة وحشة شوية."
     },
     {
      "sp": "Adel",
      "en": "I bet. If you ever need a hand, give me a shout.",
      "ar": "أكيد. لو احتجت مساعدة في أي وقت، كلمني.",
      "note": "need a hand = تحتاج مساعدة. give me a shout = كلمني، مش «زعق لي»."
     },
     {
      "sp": "Nabil",
      "en": "Cheers. I might take you up on that.",
      "ar": "تسلم. ممكن آخدك بالكلمة.",
      "note": "take you up on that = آخدك على كلامك وأستغل العرض."
     },
     {
      "sp": "Adel",
      "en": "Right, I'd better get going. The water won't wait.",
      "ar": "طيب، الأحسن أمشي. المية مش هتستنى.",
      "note": "I'd better = الأحسن ليّا. get going = أمشي وأتحرك."
     },
     {
      "sp": "Nabil",
      "en": "See you around.",
      "ar": "أشوفك في حتة.",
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
      "ar": "أهلاً، أنا جاي أول حصة. سجلت أونلاين.",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Welcome. Have you trained before?",
      "ar": "أهلاً بيك. اتدربت قبل كده؟",
      "note": ""
     },
     {
      "sp": "Tamer",
      "en": "On and off. I haven't been to a gym in years.",
      "ar": "على فترات. مروحتش جيم من سنين.",
      "note": "On and off = على فترات متقطعة، مش بانتظام."
     },
     {
      "sp": "Fady",
      "en": "Then we'll take it easy today.",
      "ar": "يبقى هنخفف النهاردة.",
      "note": "take it easy = خفف، ما تشدش على نفسك."
     },
     {
      "sp": "Tamer",
      "en": "Honestly, I don't want to look like a beginner.",
      "ar": "بصراحة مش عايز أبان مبتدئ.",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Everyone starts somewhere. Warm up first.",
      "ar": "كلنا بدأنا من حتة. سخّن الأول.",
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
      "ar": "أبدأ بإيه؟",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Ten minutes on the bike, then we'll work on your form.",
      "ar": "عشر دقايق على العجلة، وبعدين نشتغل على أدائك.",
      "note": "form = طريقة حركة جسمك في التمرين، مش «فورمة»."
     },
     {
      "sp": "Tamer",
      "en": "My legs will give out after five minutes.",
      "ar": "رجليا هتوقف بعد خمس دقايق.",
      "note": "give out = توقف من التعب."
     },
     {
      "sp": "Fady",
      "en": "They won't. Pace yourself.",
      "ar": "لأ مش هتوقف. وزّع مجهودك.",
      "note": "Pace yourself = وزّع قوتك، ما تجريش من أول مرة."
     },
     {
      "sp": "Tamer",
      "en": "Deal. What's the plan for the week?",
      "ar": "اتفقنا. خطة الأسبوع إيه؟",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Three sessions, no more. Rest days matter as much as training.",
      "ar": "تلات حصص، مش أكتر. الراحة مهمة زي التمرين بالظبط.",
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
      "ar": "مساء الخير. عندي حجز باسم مروان عادل.",
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Let me pull it up. Two nights, right?",
      "ar": "خليني أشوفه. ليلتين صح؟",
      "note": "pull it up = أطلعه على الشاشة، مش «أشدّه»."
     },
     {
      "sp": "Marwan",
      "en": "Three, actually. I extended it last week.",
      "ar": "تلاتة، أنا مددته الأسبوع اللي فات.",
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Ah, you're right. Sorry about that. Room 412, breakfast till ten.",
      "ar": "آه، معاك حق. معلش. أوضة ٤١٢، الفطار لحد عشرة.",
      "note": ""
     },
     {
      "sp": "Marwan",
      "en": "Is breakfast included?",
      "ar": "الفطار داخل في السعر؟",
      "note": "included = داخل في السعر."
     },
     {
      "sp": "Samir",
      "en": "It is. And the gym's on the top floor.",
      "ar": "أيوه. والجيم في الدور الأخير.",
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
      "ar": "تمام. ممكن خروج متأخر يوم الحد؟",
      "note": "late checkout = تسليم الأوضة متأخر."
     },
     {
      "sp": "Samir",
      "en": "We can do two o'clock, subject to availability.",
      "ar": "نقدر نخليها الساعة اتنين، حسب لو الأوضة فاضية.",
      "note": "subject to availability = حسب التوفر، مش مضمون."
     },
     {
      "sp": "Marwan",
      "en": "That works. Is there a deposit?",
      "ar": "ده ينفع. في تأمين؟",
      "note": "That works = ده ينفع. deposit = تأمين."
     },
     {
      "sp": "Samir",
      "en": "Just a card on file. You won't be charged unless something's damaged.",
      "ar": "كارت مسجل بس. مش هتتحاسب إلا لو حاجة اتكسرت.",
      "note": "on file = محفوظ عندنا في النظام."
     },
     {
      "sp": "Marwan",
      "en": "Fair enough. Here's my card.",
      "ar": "كلام معقول. اتفضل الكارت.",
      "note": "Fair enough = تمام، كلام معقول."
     },
     {
      "sp": "Samir",
      "en": "Thank you. Enjoy your stay.",
      "ar": "شكرًا. استمتع بإقامتك.",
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
      "ar": "البرتقان ده بكام؟",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "Twenty a kilo. Best in the market.",
      "ar": "عشرين الكيلو. أحسن حاجة في السوق.",
      "note": ""
     },
     {
      "sp": "Khaled",
      "en": "Twenty? That's a bit steep, isn't it?",
      "ar": "عشرين؟ ده غالي شوية، مش كده؟",
      "note": "steep = غالي أكتر من اللازم، مش «منحدر»."
     },
     {
      "sp": "Gamal",
      "en": "It's the season's price. Everything's gone up.",
      "ar": "ده سعر الموسم. كل حاجة غليت.",
      "note": "gone up = غليت."
     },
     {
      "sp": "Khaled",
      "en": "I'll take three kilos if you do fifteen.",
      "ar": "هاخد تلاتة كيلو لو عملتها بخمستاشر.",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "I'd be cutting my own throat at fifteen. Eighteen, and I'll throw in a lemon.",
      "ar": "أنا كده بقطع رزقي بنفسي بخمستاشر. تمنتاشر، وأديك لمونة زيادة.",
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
      "ar": "خليها ستاشر وخلاص اتفاق.",
      "note": "Make it = خليها، في الفصال. it's a deal = اتفاق."
     },
     {
      "sp": "Gamal",
      "en": "You're a hard man. Fine, sixteen, but cash.",
      "ar": "إنت راجل جامد في الفصال. طيب، ستاشر، بس كاش.",
      "note": "hard man = راجل بيفاصل جامد."
     },
     {
      "sp": "Khaled",
      "en": "Cash it is. Give me the good ones, not the ones at the bottom.",
      "ar": "كاش. اديني الحلو، مش اللي في القاع.",
      "note": "the ones at the bottom = اللي تحت، يعني البضاعة القديمة."
     },
     {
      "sp": "Gamal",
      "en": "Don't worry, I'll pick them out myself.",
      "ar": "ما تقلقش، هختارهم بنفسي.",
      "note": "pick out = أختار وأفرز."
     },
     {
      "sp": "Khaled",
      "en": "And the lemon?",
      "ar": "واللمونة؟",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "You don't miss a thing, do you?",
      "ar": "إنت ما بيفوتكش حاجة، صح؟",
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
      "ar": "أهلاً، معايا طرد ليك. أنا تحت.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Oh, I wasn't expecting anything today. Who's it from?",
      "ar": "أنا مش كنت مستني حاجة النهاردة. من مين؟",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "It says online store. I need a signature, though.",
      "ar": "مكتوب متجر أونلاين. بس محتاج توقيع.",
      "note": "though في آخر الجملة = بس، بتخفف الكلام."
     },
     {
      "sp": "Rami",
      "en": "Give me two minutes, I'll come down.",
      "ar": "اديني دقيقتين وأنزل.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "I can't hang about, mate. I've got fifteen more drops.",
      "ar": "مش هقدر أستنى يا صاحبي. معايا خمستاشر توصيلة كمان.",
      "note": "hang about = أستنى من غير هدف. drops = توصيلات."
     },
     {
      "sp": "Rami",
      "en": "Then leave it with the doorman, please.",
      "ar": "يبقى سيبه مع البواب لو سمحت.",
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
      "ar": "مش مسموح لي. لازم حد يوقّع عليه.",
      "note": "signed for = يتوقّع عليه اللي استلمه."
     },
     {
      "sp": "Rami",
      "en": "Right. I'm on my way down now.",
      "ar": "طيب. أنا نازل دلوقتي.",
      "note": "on my way = في السكة وجاي."
     },
     {
      "sp": "Ziad",
      "en": "No rush. I'll wait by the gate.",
      "ar": "خد وقتك. هستنى عند البوابة.",
      "note": "No rush = مفيش استعجال."
     },
     {
      "sp": "Rami",
      "en": "Sorry to keep you waiting.",
      "ar": "معلش خليتك تستنى.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "It's no bother. Sign here, please.",
      "ar": "ولا يهمك. وقّع هنا لو سمحت.",
      "note": "It's no bother = مفيش إزعاج، عادي."
     },
     {
      "sp": "Rami",
      "en": "Here you go. Thanks for waiting.",
      "ar": "اتفضل. شكرًا على الانتظار.",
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
      "ar": "أهلاً، بعمل تشيك إن لرحلة ستة وأربعين رايحة روما.",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Passport, please. Any bags to check in?",
      "ar": "الجواز لو سمحت. في شنط هتتشيك؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Just the one. And I'd like an aisle seat if there's one going.",
      "ar": "واحدة بس. وعايز كرسي على الممر لو في واحد فاضي.",
      "note": "if there's one going = لو في واحد متاح، تعبير بريطاني."
     },
     {
      "sp": "Peter",
      "en": "I'll see what I can do. Your bag's two kilos over.",
      "ar": "هشوف أقدر أعمل إيه. شنطتك زيادة كيلوين.",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Oh, really? Can I move something into my hand luggage?",
      "ar": "بجد؟ ممكن أنقل حاجة للشنطة اليد؟",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Go ahead. There's a table behind you.",
      "ar": "اتفضل. في ترابيزة وراك.",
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
      "ar": "تمام، ظبطتها. ممكن توزنها تاني؟",
      "note": "sorted = اتحلت وخلصت، عامية بريطانية."
     },
     {
      "sp": "Peter",
      "en": "Spot on now. Would you like it checked all the way through?",
      "ar": "مظبوطة دلوقتي. تحب تتشيك لآخر محطة؟",
      "note": "Spot on = بالمظبوط. all the way through = لحد آخر الرحلة."
     },
     {
      "sp": "Nader",
      "en": "Yes, please. I've got a connection in Athens.",
      "ar": "أيوه لو سمحت. عندي ترانزيت في أثينا.",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Then it'll go straight through. The gate closes twenty minutes before departure.",
      "ar": "يبقى هيروح على طول. البوابة بتقفل عشرين دقيقة قبل الإقلاع.",
      "note": "go straight through = يكمل على طول من غير ما تستلمها."
     },
     {
      "sp": "Nader",
      "en": "How long have I got?",
      "ar": "عندي وقت قد إيه؟",
      "note": "How long have I got = عندي وقت قد إيه."
     },
     {
      "sp": "Peter",
      "en": "Plenty. Boarding starts at six.",
      "ar": "وقت كتير. الركوب يبدأ ستة.",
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
      "ar": "مساء الخير، بنك سيتي. أساعدك إزاي؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Hi. My card was declined twice this morning, and I can't figure out why.",
      "ar": "أهلاً. الكارت اترفض مرتين الصبح، ومش فاهم ليه.",
      "note": "declined = اترفض. figure out = أفهم وأعرف السبب."
     },
     {
      "sp": "Daniel",
      "en": "Sorry to hear that. Can I take your account number?",
      "ar": "معلش على ده. ممكن رقم الحساب؟",
      "note": "Sorry to hear that = معلش على اللي حصل، تعاطف."
     },
     {
      "sp": "Mostafa",
      "en": "Hang on, it's on the app.",
      "ar": "استنى، موجود على التطبيق.",
      "note": "Hang on = استنى لحظة."
     },
     {
      "sp": "Daniel",
      "en": "Take your time.",
      "ar": "خد راحتك.",
      "note": "Take your time = خد راحتك، مش «خد وقتك» بالحرف."
     },
     {
      "sp": "Mostafa",
      "en": "Four-seven-two.",
      "ar": "أربعة سبعة اتنين.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "Thanks. I can see a block on it. Looks like a security flag.",
      "ar": "شكرًا. شايف عليه بلوك. يبان إنه إنذار أمان.",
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
      "ar": "إنذار؟ أنا بستخدم نفس الكارت من سنين.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "It was probably triggered by the payment to that travel site.",
      "ar": "غالبًا اتفعّل بسبب الدفع لموقع السفر ده.",
      "note": "triggered = اتفعّل واتسبب فيه."
     },
     {
      "sp": "Mostafa",
      "en": "So what do I do now? I'm meant to fly on Thursday.",
      "ar": "أعمل إيه دلوقتي؟ أنا المفروض مسافر الخميس.",
      "note": "I'm meant to = المفروض إني."
     },
     {
      "sp": "Daniel",
      "en": "I'll lift the block now. It should go through within the hour.",
      "ar": "هشيل البلوك دلوقتي. المفروض يعدي في خلال ساعة.",
      "note": "lift the block = أشيل الحظر. go through = يعدي ويتم."
     },
     {
      "sp": "Mostafa",
      "en": "Great. If it doesn't, I'll call back.",
      "ar": "تمام. ولو مشتغلش، هرجع أكلمكم.",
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
      "ar": "لو سمحت. أعتقد حصل لبس في طلبي.",
      "note": "mix-up = لبس أو غلط في الطلب."
     },
     {
      "sp": "Sayed",
      "en": "Sorry about that. What did you order?",
      "ar": "معلش. طلبت إيه؟",
      "note": ""
     },
     {
      "sp": "Wael",
      "en": "The grilled chicken, but this is fish.",
      "ar": "الفراخ المشوية، بس ده سمك.",
      "note": ""
     },
     {
      "sp": "Sayed",
      "en": "You're right. I'll sort it out right away.",
      "ar": "معاك حق. هظبطها حالًا.",
      "note": "sort it out = أظبط الموضوع وأحله."
     },
     {
      "sp": "Wael",
      "en": "Thanks. We've been waiting half an hour, to be honest.",
      "ar": "شكرًا. بصراحة إحنا مستنيين نص ساعة.",
      "note": "to be honest = بصراحة، بنقولها قبل كلام صريح."
     },
     {
      "sp": "Sayed",
      "en": "That's on us. The chicken will be out in ten minutes.",
      "ar": "الغلط علينا. الفراخ هتطلع في عشر دقايق.",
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
      "ar": "أفضل ما أستنى عشر كمان.",
      "note": "I'd rather not = أفضل ما، رفض مؤدب."
     },
     {
      "sp": "Sayed",
      "en": "I understand. Something while you wait? On the house.",
      "ar": "فاهمك. حاجة وإنت مستني؟ على حساب المطعم.",
      "note": "On the house = على حساب المطعم، ببلاش."
     },
     {
      "sp": "Wael",
      "en": "A soup would go down well.",
      "ar": "شوربة تبقى حلوة.",
      "note": "go down well = تنزل حلوة، تعبير بريطاني."
     },
     {
      "sp": "Sayed",
      "en": "Coming right up. And I'll take the fish off the bill.",
      "ar": "حالًا. وهشيل السمك من الفاتورة.",
      "note": "take it off the bill = أشيله من الحساب."
     },
     {
      "sp": "Wael",
      "en": "That's fair. Thanks for sorting it out.",
      "ar": "ده كلام معقول. شكرًا إنك ظبطتها.",
      "note": ""
     },
     {
      "sp": "Sayed",
      "en": "It's the least I can do.",
      "ar": "ده أقل حاجة أعملها.",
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
      "ar": "اتفضل، اقعد. إيه اللي جابك النهاردة؟",
      "note": "What brings you in = إيه اللي جابك، سؤال طبيب ودود."
     },
     {
      "sp": "Amr",
      "en": "I've had this pain in my side for about a week. It comes and goes.",
      "ar": "عندي وجع في جنبي من حوالي أسبوع. بيجي ويروح.",
      "note": "comes and goes = بيجي ويروح، مش مستمر."
     },
     {
      "sp": "Hassan",
      "en": "Any other symptoms? Fever, nausea?",
      "ar": "في أعراض تانية؟ سخونية، غثيان؟",
      "note": ""
     },
     {
      "sp": "Amr",
      "en": "A bit of nausea after eating, but nothing major.",
      "ar": "غثيان خفيف بعد الأكل، بس مش حاجة كبيرة.",
      "note": "nothing major = مش حاجة كبيرة أو خطيرة."
     },
     {
      "sp": "Hassan",
      "en": "I'd like to run a couple of tests, just to rule things out.",
      "ar": "عايز أعمل كام تحليل، بس عشان نستبعد حاجات.",
      "note": "rule things out = نستبعد الاحتمالات."
     },
     {
      "sp": "Amr",
      "en": "Do I need to fast before the blood test?",
      "ar": "لازم أصوم قبل تحليل الدم؟",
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
      "ar": "أيوه، من نص الليل. وقلل القهوة كام يوم.",
      "note": "cut down on = أقلل من."
     },
     {
      "sp": "Amr",
      "en": "That'll be the hard part.",
      "ar": "دي هتبقى أصعب حاجة.",
      "note": ""
     },
     {
      "sp": "Hassan",
      "en": "You'll live.",
      "ar": "هتعيش.",
      "note": "You'll live = مش هتموت من كده، هزار خفيف بيطمن."
     },
     {
      "sp": "Amr",
      "en": "When will the results be back?",
      "ar": "النتايج هتطلع إمتى؟",
      "note": "be back = ترجع وتطلع."
     },
     {
      "sp": "Hassan",
      "en": "Within two days. If it gets worse, don't wait, come straight in.",
      "ar": "في خلال يومين. لو زاد، ما تستناش، تعالى على طول.",
      "note": "come straight in = تعالى على طول من غير ميعاد."
     },
     {
      "sp": "Amr",
      "en": "Fair enough. Thanks, doctor.",
      "ar": "تمام. شكرًا يا دكتور.",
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
      "ar": "يا تامر! وحشتني. بقالنا قد إيه؟",
      "note": "a sight for sore eyes = منظر يفرح القلب، بتتقال للي وحشنا."
     },
     {
      "sp": "Tamer",
      "en": "Two years, give or take. You haven't changed a bit.",
      "ar": "سنتين، زي كده. ما اتغيرتش خالص.",
      "note": "give or take = تقريبًا. not a bit = ولا شوية."
     },
     {
      "sp": "Ziad",
      "en": "You have. That accent's gone native.",
      "ar": "إنت اتغيرت. لهجتك بقت زي بتوع هناك.",
      "note": "gone native = اندمج وبقى زيهم، سخرية خفيفة."
     },
     {
      "sp": "Tamer",
      "en": "Ha! Everyone says that. Honestly, I still dream in Arabic.",
      "ar": "هه! كل الناس بتقول كده. بصراحة لسه بحلم بالعربي.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "Do you miss home, or is it all rosy over there?",
      "ar": "بتوحشك البلد، ولا كل حاجة هناك وردية؟",
      "note": "rosy = وردي وحلو من غير مشاكل، سخرية خفيفة."
     },
     {
      "sp": "Tamer",
      "en": "It's not all it's cracked up to be, if I'm honest.",
      "ar": "مش حلو زي ما الناس فاكراه، بصراحة.",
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
      "ar": "يلا، احكي. إيه الحكاية المخبية؟",
      "note": "spill = احكي وفضفض. What's the catch? = إيه المشكلة المخبية؟"
     },
     {
      "sp": "Tamer",
      "en": "The money's good, but the hours are brutal. I'm run off my feet.",
      "ar": "الفلوس كويسة، بس الساعات قاسية. مش لاحق على نفسي.",
      "note": "brutal = قاسية. run off my feet = مش لاحق، مشغول جدًا."
     },
     {
      "sp": "Ziad",
      "en": "That's the price of it, I suppose. Are you coming back at all?",
      "ar": "ده تمنها على ما أظن. هترجع خالص؟",
      "note": "that's the price of it = ده تمنها."
     },
     {
      "sp": "Tamer",
      "en": "In the summer, God willing. I've got it pencilled in.",
      "ar": "في الصيف إن شاء الله. حاططها في الحساب.",
      "note": "pencilled in = محددها مبدئيًا، ممكن تتغير."
     },
     {
      "sp": "Ziad",
      "en": "Then we're doing a proper sit-down. My treat.",
      "ar": "يبقى هنتقابل قعدة محترمة. على حسابي.",
      "note": "a sit-down = قعدة ولمة. My treat = على حسابي."
     },
     {
      "sp": "Tamer",
      "en": "You're on. Don't let me down.",
      "ar": "اتفقنا. ما تخيبش أملي.",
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
      "ar": "شكرًا إنك لقيت وقت. عايز أتكلم عن مرتبي ومزاياي.",
      "note": "package = المرتب والمزايا مع بعض."
     },
     {
      "sp": "Bassem",
      "en": "Go on.",
      "ar": "اتفضل.",
      "note": ""
     },
     {
      "sp": "Ehab",
      "en": "I'll get straight to the point. I'm doing two jobs and I'm paid for one.",
      "ar": "هخش في الموضوع على طول. بعمل شغلتين وباخد مرتب واحدة.",
      "note": "get straight to the point = أدخل في الموضوع على طول."
     },
     {
      "sp": "Bassem",
      "en": "That's a fair point, but budgets are tight this quarter.",
      "ar": "دي نقطة عادلة، بس الميزانية مضغوطة الربع ده.",
      "note": "budgets are tight = الميزانية مضغوطة."
     },
     {
      "sp": "Ehab",
      "en": "I appreciate that. I'm not asking for the moon, just to be in line with the market.",
      "ar": "فاهم ده. أنا مش بطلب المستحيل، بس أكون زي السوق.",
      "note": "asking for the moon = بطلب المستحيل. in line with the market = زي السوق."
     },
     {
      "sp": "Bassem",
      "en": "What figure did you have in mind?",
      "ar": "في رقم في دماغك؟",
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
      "ar": "خمستاشر في المية، وعايزها مكتوبة قبل التقييم الجاي.",
      "note": "in writing = مكتوب. review = تقييم."
     },
     {
      "sp": "Bassem",
      "en": "That's a big ask in the current climate.",
      "ar": "ده طلب كبير في الظروف الحالية.",
      "note": "a big ask = طلب كبير. the current climate = الظروف الحالية."
     },
     {
      "sp": "Ehab",
      "en": "It is. But replacing me would cost more than that.",
      "ar": "أيوه. بس بديلي هيكلف أكتر من كده.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "You're not wrong. Let me put it to the board and see where we land.",
      "ar": "معاك حق. خليني أعرضها على الإدارة ونشوف نوصل لإيه.",
      "note": "put it to the board = أعرضها على الإدارة. where we land = نوصل لإيه."
     },
     {
      "sp": "Ehab",
      "en": "I'd rather have an answer by Friday than a promise.",
      "ar": "أنا عايز جواب الجمعة مش وعد.",
      "note": "I'd rather have X than Y = أفضل X على Y."
     },
     {
      "sp": "Bassem",
      "en": "You'll have one. And off the record, you've got a strong case.",
      "ar": "هتاخد جواب. وبينّا وبينك، موقفك قوي.",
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
      "ar": "أنا داخل على إيه بالظبط؟",
      "note": "walking into = داخل على، هستلم إيه."
     },
     {
      "sp": "Hossam",
      "en": "Officially? A well-oiled machine.",
      "ar": "رسميًا؟ ماكينة مزيّتة وشغالة.",
      "note": "well-oiled machine = حاجة شغالة بسلاسة، وهنا ساخر."
     },
     {
      "sp": "Emad",
      "en": "And unofficially?",
      "ar": "وبينّا وبينك؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "It's held together with tape and good intentions.",
      "ar": "متمسكة بشريط لاصق ونوايا طيبة.",
      "note": "held together with tape = ماسكة نفسها بالعافية."
     },
     {
      "sp": "Emad",
      "en": "Great. And the boss?",
      "ar": "جامد. والمدير؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "He's a big fan of quick wins that nobody's costed.",
      "ar": "بيحب أوي المكاسب السريعة اللي محدش حسب تكلفتها.",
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
      "ar": "يعني أوافق وأكمل شغلي.",
      "note": "nod and get on with it = وافق وكمل من غير نقاش."
     },
     {
      "sp": "Hossam",
      "en": "Nod, smile, and keep your CV warm.",
      "ar": "وافق، ابتسم، وخلي السي في بتاعك سخن.",
      "note": "keep your CV warm = خليك جاهز تسيب الشغل، سخرية."
     },
     {
      "sp": "Emad",
      "en": "That bad?",
      "ar": "لدرجة دي؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "Let's say I'm not leaving for the weather.",
      "ar": "خلينا نقول إني مش ماشي عشان الجو.",
      "note": "I'm not leaving for the weather = مش ماشي بسبب حاجة تافهة، تهكم."
     },
     {
      "sp": "Emad",
      "en": "Noted. Anything else I should know?",
      "ar": "فهمت. في حاجة تانية أعرفها؟",
      "note": "Noted = خدت بالي وسجلت."
     },
     {
      "sp": "Hossam",
      "en": "Read every email twice. He says one thing and means another.",
      "ar": "اقرا كل إيميل مرتين. بيقول حاجة ويقصد حاجة تانية.",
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
      "ar": "الفاتورة ضعف اللي قلتلي عليه.",
      "note": "quoted me = قلتلي السعر قبل الشغل."
     },
     {
      "sp": "Abdo",
      "en": "Parts went up. Nothing I can do about that.",
      "ar": "قطع الغيار غليت. مش بيدي حاجة في ده.",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "Funny, that. The parts went up the same day the job got done.",
      "ar": "غريبة. القطع غليت نفس يوم ما خلصت الشغل.",
      "note": "Funny, that = غريبة، ساخر."
     },
     {
      "sp": "Abdo",
      "en": "You calling me a liar?",
      "ar": "بتقولي كداب؟",
      "note": "calling me a liar = بتتهمني بالكذب."
     },
     {
      "sp": "Sherif",
      "en": "I'm saying the invoice doesn't add up.",
      "ar": "بقول إن الفاتورة مش مظبوطة.",
      "note": "doesn't add up = مش منطقية ومش مظبوطة."
     },
     {
      "sp": "Abdo",
      "en": "Look, I did the work. You saw the old pump.",
      "ar": "بص، أنا عملت الشغل. شفت الطرمبة القديمة.",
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
      "ar": "شفت كرتونة. مشفتش اللي طلع منها.",
      "note": ""
     },
     {
      "sp": "Abdo",
      "en": "So what do you want me to do?",
      "ar": "عايزني أعمل إيه؟",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "Knock off the labour, and we'll call it even.",
      "ar": "شيل المصنعية، وخلاص نبقى خالصين.",
      "note": "knock off = أشيل وأخصم. call it even = نعتبرها خلصت بالتساوي."
     },
     {
      "sp": "Abdo",
      "en": "I can't do that. I've got a business to run.",
      "ar": "مش هقدر. عندي ورشة بشغلها.",
      "note": "a business to run = عندي شغل وورشة أديرها."
     },
     {
      "sp": "Sherif",
      "en": "And I've got a car that'll be back here next month if you're lucky.",
      "ar": "وأنا عندي عربية هترجع هنا الشهر الجاي لو حظك حلو.",
      "note": "if you're lucky = لو حظك حلو، تهديد ملطف ساخر."
     },
     {
      "sp": "Abdo",
      "en": "Fine. Labour's off. But don't come crying to me when it goes again.",
      "ar": "طيب. المصنعية مشيلة. بس ما تجيش تعيّطلي لما تبوظ تاني.",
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
if(typeof STORIES!=="undefined"){
  for(var _si=0;_si<STREET.length;_si++){ STORIES.push(STREET[_si]); }
}
if(typeof LEVELS!=="undefined"){
  var _streetLv=[{code:"A1",name:"مبتدئ",desc:"جمل قصيرة وكلمات أساسية"},
    {code:"A2",name:"ما قبل المتوسط",desc:"جمل أطول وحوارات بسيطة"},
    {code:"B1",name:"متوسط",desc:"قصة أطول وجمل مركبة"},
    {code:"B2",name:"فوق المتوسط",desc:"قصص أطول بلغة طبيعية"},
    {code:"C1",name:"متقدم",desc:"لغة أدبية وتعبيرات"},
    {code:"C2",name:"إتقان",desc:"نصوص أصلية كاملة"}];
  for(var _li=0;_li<_streetLv.length;_li++){
    var _found=false;
    for(var _lj=0;_lj<LEVELS.length;_lj++){ if(LEVELS[_lj].code===_streetLv[_li].code){_found=true;break;} }
    if(!_found) LEVELS.push(_streetLv[_li]);
  }
}


/* v62: load batch-1 story packs (VOA + original + classics) */
document.write('<script src="stories-voa-batch1-7224f484.js?v=1"><\/script>');
document.write('<script src="stories-original-batch1-f8861317.js?v=1"><\/script>');
document.write('<script src="stories-classics-batch1-2ad3c165.js?v=1"><\/script>');
