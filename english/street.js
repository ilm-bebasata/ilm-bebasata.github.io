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
  "tip": "أول مرة تطلب وحدك: الجمل قصيرة. أهم ثلاث: Can I get / How much / Here you go.",
  "chapters": [
   {
    "title": "عند الكاشير",
    "sentences": [
     {
      "sp": "Barista",
      "en": "Hi! What can I get you?",
      "ar": "أهلاً! أطلّب لك إيه؟",
      "note": "‏What can I get you؟ معناها «أطلّب لك إيه؟»، مش سؤال عن اللي شايله معاك."
     },
     {
      "sp": "Salem",
      "en": "Hi. One coffee, please.",
      "ar": "أهلاً. قهوة واحدة، لو سمحت.",
      "note": "أهلاً. قهوة واحدة، لو سمحت.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Small or big?",
      "ar": "صغيرة ولا كبيرة؟",
      "note": "صغيرة ولا كبيرة؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Big, please. How much?",
      "ar": "كبيرة، لو سمحت. بكام؟",
      "note": "كبيرة، لو سمحت. بكام؟",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Thirty.",
      "ar": "تلاتين.",
      "note": "تلاتين.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Okay. Here you are.",
      "ar": "تمام. اتفضل.",
      "note": "‏Here you are = اتفضل، بتتقال لما تدي حد حاجة."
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
      "note": "شكرًا. لبن وسكر؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Milk, no sugar.",
      "ar": "لبن، من غير سكر.",
      "note": "لبن، من غير سكر.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Take a seat. Two minutes.",
      "ar": "اقعد. دقيقتين.",
      "note": "‏Take a seat = اقعد، ألطف من Sit down."
     },
     {
      "sp": "Salem",
      "en": "Okay. I'll wait here.",
      "ar": "تمام. هستنى هنا.",
      "note": "تمام. هستنى هنا.",
      "note": ""
     },
     {
      "sp": "Barista",
      "en": "Here you go. Careful, it's hot.",
      "ar": "اتفضل. خلي بالك، سخنة.",
      "note": "‏Here you go = اتفضل. وCareful = خلي بالك."
     },
     {
      "sp": "Salem",
      "en": "Thanks a lot. Have a good day. See you.",
      "ar": "شكرًا جدًا. نهارك سعيد. أشوفك.",
      "note": "‏See you = أشوفك، وداع بسيط."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "What can I get you?",
    "ar": "ماذا أقدّم لك؟"
   },
   {
    "w": "Here you go",
    "ar": "تفضّل"
   },
   {
    "w": "Take a seat",
    "ar": "اجلس"
   },
   {
    "w": "See you",
    "ar": "إلى اللقاء"
   },
   {
    "w": "Thanks a lot",
    "ar": "شكراً جزيلاً"
   },
   {
    "w": "Milk and sugar",
    "ar": "حليب وسكر"
   },
   {
    "w": "Have a good day",
    "ar": "طاب يومك"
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
    "ar": "حليب"
   },
   {
    "w": "sugar",
    "ar": "سكر"
   },
   {
    "w": "hot",
    "ar": "ساخن"
   }
  ],
  "gloss": {
   "What can I get you?": "ماذا أقدّم لك؟",
   "Here you go": "تفضّل",
   "Take a seat": "اجلس",
   "See you": "إلى اللقاء",
   "thanks a lot": "شكراً جزيلاً",
   "milk and sugar": "حليب وسكر",
   "have a good day": "طاب يومك",
   "small": "صغير",
   "big": "كبير",
   "milk": "حليب",
   "sugar": "سكر",
   "hot": "ساخن"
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
  "titleAr": "سالم في سيارة الأجرة",
  "speakers": [
   "Salem",
   "Driver"
  ],
  "tip": "لاحظ أن السائق لا يقول جملاً كاملة: hop in، where to، sixty، give or take. هذا الكلام المقطوع هو الإنجليزي الحقيقي.",
  "chapters": [
   {
    "title": "في التاكسي",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Are you free?",
      "ar": "إنت فاضي؟",
      "note": "إنت فاضي؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Yeah, hop in. Where to?",
      "ar": "أيوه، اركب. رايح فين؟",
      "note": "‏hop in = اركب بسرعة، بتتقال للتاكسي والعربية."
     },
     {
      "sp": "Salem",
      "en": "Tahrir Square, near the metro.",
      "ar": "التحرير، جنب المترو.",
      "note": "التحرير، جنب المترو.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Right. Twenty minutes with this traffic.",
      "ar": "تمام. عشرين دقيقة بالزحمة دي.",
      "note": "تمام. عشرين دقيقة بالزحمة دي.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Can you take the bridge? I'm in a hurry.",
      "ar": "تقدر تاخد الكوبري؟ أنا مستعجل.",
      "note": "‏in a hurry = مستعجل، مش «في سرعة»."
     },
     {
      "sp": "Driver",
      "en": "The bridge is jammed. I'll go the back way.",
      "ar": "الكوبري زحمة. هاخد الطريق الوراني.",
      "note": "‏jammed = واقف من الزحمة. وthe back way = الطريق الوراني."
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
      "note": "هيكلفني كام؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Sixty, give or take.",
      "ar": "ستين، تقريبًا.",
      "note": "‏give or take = تقريبًا، زيادة أو نقص شوية."
     },
     {
      "sp": "Salem",
      "en": "Fine. Drop me at the corner.",
      "ar": "تمام. نزّلني عند الناصية.",
      "note": "‏Drop me = نزّلني."
     },
     {
      "sp": "Driver",
      "en": "Here we are. Sixty-five on the meter.",
      "ar": "وصلنا. خمسة وستين على العداد.",
      "note": "وصلنا. خمسة وستين على العداد.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Keep the change.",
      "ar": "خلي الباقي معاك.",
      "note": "‏Keep the change = خلي الباقي معاك."
     },
     {
      "sp": "Driver",
      "en": "Cheers. Mind the step.",
      "ar": "تسلم. خد بالك من الدرجة.",
      "note": "‏Mind the step = خلي بالك من الدرجة، تحذير ودود."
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
    "ar": "تقريباً"
   },
   {
    "w": "keep the change",
    "ar": "احتفظ بالباقي"
   },
   {
    "w": "mind the step",
    "ar": "احترس من الدرجة"
   },
   {
    "w": "Where to?",
    "ar": "إلى أين؟"
   },
   {
    "w": "drop me at",
    "ar": "أنزلني عند"
   },
   {
    "w": "go the back way",
    "ar": "يسلك الطريق الخلفي"
   },
   {
    "w": "traffic",
    "ar": "زحام"
   },
   {
    "w": "bridge",
    "ar": "جسر"
   },
   {
    "w": "corner",
    "ar": "زاوية"
   },
   {
    "w": "meter",
    "ar": "عدّاد"
   }
  ],
  "gloss": {
   "hop in": "اركب",
   "in a hurry": "مستعجل",
   "give or take": "تقريباً",
   "keep the change": "احتفظ بالباقي",
   "mind the step": "احترس من الدرجة",
   "where to": "إلى أين؟",
   "drop me at": "أنزلني عند",
   "go the back way": "يسلك الطريق الخلفي",
   "traffic": "زحام",
   "bridge": "جسر",
   "corner": "زاوية",
   "meter": "عدّاد"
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
  "tip": "لاحظ كيف يبقى سالم مؤدباً وهو غاضب: I'm not trying to fall out with you. الإنجليزية تخفّض نبرة الجملة بدل رفع الصوت.",
  "chapters": [
   {
    "title": "على السلم",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Fikry, the boiler's been out for nine days. I've had cold showers all week.",
      "ar": "يا فكري، السخان بقاله تسع أيام مش شغال. استحميت بمية ساقعة الأسبوع كله.",
      "note": "‏out = باظ ووقف عن الشغل، مش «برّه»."
     },
     {
      "sp": "Fikry",
      "en": "I've been meaning to sort it. The plumber's been snowed under.",
      "ar": "كنت ناوي أظبطه. السباك غرقان في شغل.",
      "note": "‏been meaning to = كنت ناوي. وsnowed under = غرقان في الشغل."
     },
     {
      "sp": "Salem",
      "en": "That's what you said last Tuesday. Meanwhile I'm paying full rent.",
      "ar": "ده اللي قلته التلات اللي فات. وفي نفس الوقت بدفع الإيجار كامل.",
      "note": "ده اللي قلته التلات اللي فات. وفي نفس الوقت بدفع الإيجار كامل.",
      "note": ""
     },
     {
      "sp": "Fikry",
      "en": "It'll get fixed. These things take time.",
      "ar": "هيتصلح. الحاجات دي بتاخد وقت.",
      "note": "هيتصلح. الحاجات دي بتاخد وقت.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Nine days isn't time, it's taking the mickey.",
      "ar": "تسع أيام مش وقت، ده استهبال.",
      "note": "‏taking the mickey = بيستهبل عليك، عامية بريطاني."
     },
     {
      "sp": "Fikry",
      "en": "There's no need for that.",
      "ar": "مفيش داعي للكلام ده.",
      "note": "مفيش داعي للكلام ده.",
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
      "note": "‏fall out with = أتخانق أو أزعل من حد."
     },
     {
      "sp": "Fikry",
      "en": "Then let's keep it civil. I'll call him again today.",
      "ar": "يبقى خلينا محترمين. هكلمه تاني النهاردة.",
      "note": "‏keep it civil = خلينا محترمين."
     },
     {
      "sp": "Salem",
      "en": "I'd rather have a date than a promise. Can he come Thursday?",
      "ar": "أنا عايز ميعاد مش وعد. يقدر يجي الخميس?",
      "note": "‏I'd rather have X than Y = أفضل X عن Y."
     },
     {
      "sp": "Fikry",
      "en": "I'll pin him down for Thursday. If he doesn't show, I'll knock something off the rent.",
      "ar": "هجبره على الخميس. ولو مجاش، هخصم من الإيجار.",
      "note": "‏pin him down = ألزمه بميعاد. وknock something off = أخصم حاجة."
     },
     {
      "sp": "Salem",
      "en": "Now we're talking. Get it in writing, yeah?",
      "ar": "كده بنتكلم. اكتبها في ورقة، تمام؟",
      "note": "‏Now we're talking = كده بنتكلم بجد. وin writing = مكتوب."
     },
     {
      "sp": "Fikry",
      "en": "Fair enough. I'll text you tonight.",
      "ar": "كلام معقول. هبعتلك رسالة الليلة.",
      "note": "‏Fair enough = كلام معقول."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "snowed under",
    "ar": "غارق في العمل"
   },
   {
    "w": "taking the mickey",
    "ar": "استهزاء"
   },
   {
    "w": "fall out with",
    "ar": "يتخاصم مع"
   },
   {
    "w": "knock something off",
    "ar": "أخصم شيئاً"
   },
   {
    "w": "fair enough",
    "ar": "كلام منصف"
   },
   {
    "w": "pin him down",
    "ar": "يلزمه بموعد نهائي"
   },
   {
    "w": "get it in writing",
    "ar": "خُذها مكتوبة"
   },
   {
    "w": "keep it civil",
    "ar": "لنبقَ مؤدبين"
   },
   {
    "w": "rent",
    "ar": "إيجار"
   },
   {
    "w": "boiler",
    "ar": "سخّان"
   },
   {
    "w": "plumber",
    "ar": "سبّاك"
   },
   {
    "w": "cold",
    "ar": "بارد"
   }
  ],
  "gloss": {
   "snowed under": "غارق في العمل",
   "taking the mickey": "استهزاء",
   "fall out with": "يتخاصم مع",
   "knock something off": "أخصم شيئاً",
   "fair enough": "كلام منصف",
   "pin him down": "يلزمه بموعد نهائي",
   "get it in writing": "خُذها مكتوبة",
   "keep it civil": "لنبقَ مؤدبين",
   "rent": "إيجار",
   "boiler": "سخّان",
   "plumber": "سبّاك",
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
  "titleAr": "سالم في مقابلة عمل",
  "speakers": [
   "Salem",
   "Mark"
  ],
  "tip": "في المقابلة تكون الإنجليزية مؤدبة ومباشرة في الوقت نفسه: Tell me about... / I'd like to add... / We'll be in touch.",
  "chapters": [
   {
    "title": "أول المقابلة",
    "sentences": [
     {
      "sp": "Mark",
      "en": "Thanks for coming in. Did you find us okay?",
      "ar": "شكرًا إنك جيت. لقيت المكان بسهولة؟",
      "note": "‏Did you find us okay؟ = لقيت المكان بسهولة؟، مجاملة قبل المقابلة."
     },
     {
      "sp": "Salem",
      "en": "Yes, no trouble at all. The directions were clear.",
      "ar": "أيوه، ولا أي مشكلة. الطريق كان واضح.",
      "note": "‏no trouble at all = ولا أي مشكلة."
     },
     {
      "sp": "Mark",
      "en": "Good. Tell me a bit about what you're doing now.",
      "ar": "كويس. احكيلي شوية عن اللي بتعمله دلوقتي.",
      "note": "كويس. احكيلي شوية عن اللي بتعمله دلوقتي.",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "I'm in charge of a small support team. I've been there three years.",
      "ar": "أنا مسؤول عن فريق دعم صغير. بقالي تلات سنين هناك.",
      "note": "أنا مسؤول عن فريق دعم صغير. بقالي تلات سنين هناك.",
      "note": ""
     },
     {
      "sp": "Mark",
      "en": "And why are you looking to move on?",
      "ar": "وليه عايز تنقل؟",
      "note": "‏move on = تنتقل لمكان تاني، يعني تسيب الشغل."
     },
     {
      "sp": "Salem",
      "en": "I've taken it about as far as I can there. I need a bigger challenge.",
      "ar": "وصلت لآخر اللي أقدر أوصله هناك. محتاج تحدي أكبر.",
      "note": "‏taken it as far as I can = وصلت لآخر اللي أقدر أوصله هناك."
     }
    ]
   },
   {
    "title": "أسئلة الشغل",
    "sentences": [
     {
      "sp": "Mark",
      "en": "That's fair. What would you bring to this role?",
      "ar": "ده كلام معقول. هتضيف إيه للوظيفة دي؟",
      "note": "‏bring to the role = هتضيف إيه، سؤال مقابلات ثابت."
     },
     {
      "sp": "Salem",
      "en": "Hands-on experience, and I don't shy away from hard calls.",
      "ar": "خبرة عملية، ومش بهرب من القرارات الصعبة.",
      "note": "‏hands-on = عملية بالممارسة. وshy away from = بهرب من. وhard calls = قرارات صعبة."
     },
     {
      "sp": "Mark",
      "en": "Can you give me an example?",
      "ar": "تقدر تديني مثال؟",
      "note": "تقدر تديني مثال؟",
      "note": ""
     },
     {
      "sp": "Salem",
      "en": "Last year we were short-staffed, so I covered two roles for a month.",
      "ar": "السنة اللي فاتت كنا ناقصين ناس، فغطيت وظيفتين لمدة شهر.",
      "note": "‏short-staffed = ناقصين ناس."
     },
     {
      "sp": "Mark",
      "en": "That's not nothing. We'll be in touch by Friday.",
      "ar": "ده مش قليل. هنتواصل معاك قبل الجمعة.",
      "note": "‏That's not nothing = ده مش قليل، إعجاب. وin touch = على تواصل."
     },
     {
      "sp": "Salem",
      "en": "Thanks for your time. I'll keep an eye on my inbox.",
      "ar": "شكرًا على وقتك. هتابع الإيميل.",
      "note": "‏keep an eye on = أتابع وأبص على."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "move on",
    "ar": "الانتقال من مكانه"
   },
   {
    "w": "in charge of",
    "ar": "مسؤول عن"
   },
   {
    "w": "shy away from",
    "ar": "يتهرّب من"
   },
   {
    "w": "short-staffed",
    "ar": "ناقصو عدد"
   },
   {
    "w": "in touch",
    "ar": "على تواصل"
   },
   {
    "w": "hands-on experience",
    "ar": "خبرة عملية"
   },
   {
    "w": "keep an eye on",
    "ar": "يتابع"
   },
   {
    "w": "thanks for your time",
    "ar": "شكراً على وقتك"
   },
   {
    "w": "challenge",
    "ar": "تحدٍّ"
   },
   {
    "w": "role",
    "ar": "وظيفة"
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
   "move on": "الانتقال من مكانه",
   "in charge of": "مسؤول عن",
   "shy away from": "يتهرّب من",
   "short-staffed": "ناقصو عدد",
   "in touch": "على تواصل",
   "hands-on experience": "خبرة عملية",
   "keep an eye on": "يتابع",
   "thanks for your time": "شكراً على وقتك",
   "challenge": "تحدٍّ",
   "role": "وظيفة",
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
  "tip": "أهم شيء في C1: الناس لا تقول «أنت مخطئ»، بل تقول I'd flag that أو we might want to revisit. النقد مغلّف، وعليك فكّ الغلاف.",
  "chapters": [
   {
    "title": "أول الاجتماع",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "Salem, before we move on, I'd like to flag the timeline.",
      "ar": "سالم، قبل ما نكمل، عايز أنبّه على الجدول الزمني.",
      "note": "‏flag it = أنبّه عليه، نقد مبطّن مش مباشر."
     },
     {
      "sp": "Salem",
      "en": "Flag it how?",
      "ar": "تنبّه إزاي؟",
      "note": "تنبّه إزاي؟",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "With the greatest respect, the numbers don't quite stack up.",
      "ar": "بكل احترام، الأرقام مش ماشية تمام.",
      "note": "‏With the greatest respect = بكل احترام، وغالبًا معناها «أنا مختلف معاك خالص»."
     },
     {
      "sp": "Salem",
      "en": "They stack up if you read the footnote.",
      "ar": "ماشية لو قريت الحاشية.",
      "note": "‏stack up = تظبط وتبقى منطقية."
     },
     {
      "sp": "Sherif",
      "en": "I did. That's precisely why I raised it.",
      "ar": "قريتها. وده بالظبط سبب إني فتحت الموضوع.",
      "note": "‏raised it = فتحت الموضوع وطرحته."
     },
     {
      "sp": "Salem",
      "en": "So what are you saying?",
      "ar": "يعني بتقول إيه؟",
      "note": "يعني بتقول إيه؟",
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
      "ar": "بقول إننا ممكن نحتاج نراجع الافتراضات. مش أكتر.",
      "note": "‏might want to = ممكن نحتاج، تلطيف للطلب. وrevisit = نراجع."
     },
     {
      "sp": "Salem",
      "en": "That's a polite way of saying it's wrong.",
      "ar": "دي طريقة مؤدبة تقول بيها إنها غلط.",
      "note": "‏a polite way of saying = طريقة مؤدبة تقول بيها."
     },
     {
      "sp": "Sherif",
      "en": "Let's just say I've seen it go wrong before.",
      "ar": "خلينا نقول إني شفتها بتبوظ قبل كده.",
      "note": "‏Let's just say = خلينا نقول، تهرّب لطيف من الجواب المباشر."
     },
     {
      "sp": "Salem",
      "en": "Fair. Can we park the timeline and come back to it Friday?",
      "ar": "معقول. نأجّل الجدول ونرجع له الجمعة؟",
      "note": "‏park something = تأجّله مؤقتًا."
     },
     {
      "sp": "Sherif",
      "en": "That works for me. But let's not bury our heads in the sand.",
      "ar": "ينفع معايا. بس ما ندفنش راسنا في الرمل.",
      "note": "‏bury our heads in the sand = نتجاهل المشكلة."
     },
     {
      "sp": "Salem",
      "en": "Agreed. I'll take another look tonight.",
      "ar": "متفقين. هراجعه تاني بالليل.",
      "note": "‏take a look = أبص وأراجع."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "flag the timeline",
    "ar": "أنبّه إلى الجدول الزمني"
   },
   {
    "w": "with the greatest respect",
    "ar": "بكل احترام (وأنا أخالفك)"
   },
   {
    "w": "stack up",
    "ar": "تتّسق"
   },
   {
    "w": "revisit",
    "ar": "يراجع"
   },
   {
    "w": "park the timeline",
    "ar": "يؤجّل الجدول"
   },
   {
    "w": "heads in the sand",
    "ar": "نتجاهل المشكلة"
   },
   {
    "w": "come back to it",
    "ar": "نعود إليه لاحقاً"
   },
   {
    "w": "a polite way of saying",
    "ar": "طريقة مؤدبة للقول"
   },
   {
    "w": "take another look",
    "ar": "ينظر إليه مرة أخرى"
   },
   {
    "w": "numbers",
    "ar": "أرقام"
   },
   {
    "w": "footnote",
    "ar": "حاشية"
   },
   {
    "w": "assumptions",
    "ar": "افتراضات"
   }
  ],
  "gloss": {
   "I'd flag it": "كنت سأنبّه إليه",
   "with the greatest respect": "بكل احترام (وأنا أخالفك)",
   "stack up": "تتّسق",
   "revisit": "يراجع",
   "park it": "أجّله مؤقتاً",
   "heads in the sand": "نتجاهل المشكلة",
   "come back to it": "نعود إليه لاحقاً",
   "a polite way of saying": "طريقة مؤدبة للقول",
   "take another look": "ينظر إليه مرة أخرى",
   "numbers": "أرقام",
   "footnote": "حاشية",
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
  "titleAr": "سالم والمباراة",
  "speakers": [
   "Salem",
   "Hassan"
  ],
  "tip": "C2 هنا ليست كلمات صعبة، بل إيقاع: سخرية ومقاطعة وردود في كلمتين. No way was that a penalty / Come off it / Dream on.",
  "chapters": [
   {
    "title": "على القهوة",
    "sentences": [
     {
      "sp": "Salem",
      "en": "No way was that a penalty. The ref was conned.",
      "ar": "مستحيل تكون ركلة جزاء. الحكم اتخدع.",
      "note": "‏No way was that = مستحيل تكون، تقديم النفي للتأكيد. وconned = اتخدع."
     },
     {
      "sp": "Hassan",
      "en": "Come off it. He went down like he'd been shot.",
      "ar": "بلاش كلام. وقع كأنه اتضرب برصاصة.",
      "note": "‏Come off it = بلاش كلام، مش معقول. وwent down = وقع."
     },
     {
      "sp": "Salem",
      "en": "He was clipped. You can't blame him for making the most of it.",
      "ar": "كان فيه لمسة. ما تلومهوش إنه استغلها.",
      "note": "‏clipped = اتلمس لمسة خفيفة. وmaking the most of it = استغلها."
     },
     {
      "sp": "Hassan",
      "en": "Making the most of it? He was rolling about for five minutes. And the game's gone soft.",
      "ar": "استغلها؟ قعد يتقلب على الأرض خمس دقايق. والكورة بقت ناعمة.",
      "note": "‏rolling about = بيتقلب على الأرض. وgone soft = بقت ناعمة سهلة، بتتقال عن حاجة فقدت جدّيتها."
     }
    ]
   },
   {
    "title": "بعد الماتش",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Soft? You're just bitter because you lost.",
      "ar": "ناعمة؟ إنت بس متنرفز عشان خسرت.",
      "note": "‏bitter = متنرفز من الخسارة."
     },
     {
      "sp": "Hassan",
      "en": "I'm not bitter, I'm realistic. We were robbed.",
      "ar": "أنا مش متنرفز، أنا واقعي. اتسرقنا.",
      "note": "‏We were robbed = اتسرق مننا الماتش، تعبير شايع."
     },
     {
      "sp": "Salem",
      "en": "Robbed? You had one shot on target. One.",
      "ar": "اتسرقتوا؟ كان عندك تسديدة واحدة على المرمى. واحدة.",
      "note": "اتسرقتوا؟ كان عندك تسديدة واحدة على المرمى. واحدة.",
      "note": ""
     },
     {
      "sp": "Hassan",
      "en": "And your lot were hanging on at the end.",
      "ar": "وفريقك كان بيتشبّت في الآخر.",
      "note": "‏your lot = فريقك وناسك. وhanging on = متمسك بصعوبة."
     },
     {
      "sp": "Salem",
      "en": "Hanging on? We were cruising.",
      "ar": "بيتشبّت؟ إحنا كنا ماشيين مرتاحين.",
      "note": "‏cruising = ماشيين مرتاحين ومن غير مجهود."
     },
     {
      "sp": "Hassan",
      "en": "Whatever. Next week we'll stuff you at home.",
      "ar": "مهما كان. الأسبوع الجاي هنغرقكم على ملعبكم.",
      "note": "‏stuff you = نغرقكم بالأهداف. وat home = على ملعبكم."
     },
     {
      "sp": "Salem",
      "en": "Dream on.",
      "ar": "احلم.",
      "note": "‏Dream on = احلم، رد ساخر على تهديد."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "come off it",
    "ar": "كُفّ عن هذا"
   },
   {
    "w": "making the most of it",
    "ar": "استغلالها"
   },
   {
    "w": "gone soft",
    "ar": "أصبحت ليّنة"
   },
   {
    "w": "we were robbed",
    "ar": "لقد سُرِقنا"
   },
   {
    "w": "cruising",
    "ar": "نمضي بارتياح"
   },
   {
    "w": "dream on",
    "ar": "احلم"
   },
   {
    "w": "hanging on",
    "ar": "يتشبّث"
   },
   {
    "w": "one shot on target",
    "ar": "تسديدة واحدة على المرمى"
   },
   {
    "w": "rolling about",
    "ar": "يتقلّب على الأرض"
   },
   {
    "w": "penalty",
    "ar": "ركلة جزاء"
   },
   {
    "w": "ref",
    "ar": "الحكم"
   },
   {
    "w": "bitter",
    "ar": "مُرّ من الخسارة"
   }
  ],
  "gloss": {
   "come off it": "كُفّ عن هذا",
   "making the most of it": "استغلالها",
   "gone soft": "أصبحت ليّنة",
   "we were robbed": "لقد سُرِقنا",
   "cruising": "نمضي بارتياح",
   "dream on": "احلم",
   "hanging on": "يتشبّث",
   "one shot on target": "تسديدة واحدة على المرمى",
   "rolling about": "يتقلّب على الأرض",
   "penalty": "ركلة جزاء",
   "ref": "الحكم",
   "bitter": "مُرّ من الخسارة"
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
  "tip": "أول ما تتعلمه: اطلب بالمختصر. One water, please / How much / Here you go. بلا جمل طويلة.",
  "chapters": [
   {
    "title": "الكشك",
    "sentences": [
     {
      "sp": "Omar",
      "en": "Hi. How much is this water?",
      "ar": "أهلاً. المية دي بكام؟",
      "note": "أهلاً. المية دي بكام؟",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Five.",
      "ar": "خمسة.",
      "note": "خمسة.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "And the chips?",
      "ar": "والشيبسي؟",
      "note": "والشيبسي؟",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Ten.",
      "ar": "عشرة.",
      "note": "عشرة.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "Okay. One water and a bag of chips.",
      "ar": "تمام. مية وكيس شيبسي.",
      "note": "تمام. مية وكيس شيبسي.",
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
      "note": "خمستاشر.",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "Here you go.",
      "ar": "اتفضل.",
      "note": "اتفضل.",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Thanks. Anything else?",
      "ar": "شكرًا. حاجة تانية؟",
      "note": "شكرًا. حاجة تانية؟",
      "note": ""
     },
     {
      "sp": "Omar",
      "en": "No, thanks. Bye.",
      "ar": "لأ، شكرًا. سلام.",
      "note": "لأ، شكرًا. سلام.",
      "note": ""
     },
     {
      "sp": "Sameh",
      "en": "Bye. Take care.",
      "ar": "سلام. خلي بالك من نفسك.",
      "note": "‏Take care = خلي بالك من نفسك، وداع ودود."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "How much",
    "ar": "بكم"
   },
   {
    "w": "Here you go",
    "ar": "تفضّل"
   },
   {
    "w": "Take care",
    "ar": "اعتنِ بنفسك"
   },
   {
    "w": "Anything else?",
    "ar": "أي شيء آخر؟"
   },
   {
    "w": "a bag of",
    "ar": "كيس من"
   },
   {
    "w": "no, thanks",
    "ar": "لا، شكراً"
   },
   {
    "w": "water",
    "ar": "مياه"
   },
   {
    "w": "chips",
    "ar": "رقائق"
   },
   {
    "w": "fifteen",
    "ar": "خمسة عشر"
   },
   {
    "w": "bye",
    "ar": "مع السلامة"
   }
  ],
  "gloss": {
   "How much": "بكم",
   "Here you go": "تفضّل",
   "Take care": "اعتنِ بنفسك",
   "anything else": "أي شيء آخر؟",
   "a bag of": "كيس من",
   "no, thanks": "لا، شكراً",
   "water": "مياه",
   "chips": "رقائق",
   "fifteen": "خمسة عشر",
   "bye": "مع السلامة"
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
  "titleAr": "تذكرة واحدة، من فضلك",
  "speakers": [
   "Tarek",
   "Driver"
  ],
  "tip": "حين تشتري شيئاً: One ticket, please، ثم Where to؟ وHere's your ticket. جمل قصيرة وانتهى.",
  "chapters": [
   {
    "title": "على الباب",
    "sentences": [
     {
      "sp": "Tarek",
      "en": "Excuse me. One ticket, please.",
      "ar": "لو سمحت. تذكرة واحدة.",
      "note": "لو سمحت. تذكرة واحدة.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Where to?",
      "ar": "رايح فين؟",
      "note": "رايح فين؟",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "The university.",
      "ar": "الجامعة.",
      "note": "الجامعة.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Five.",
      "ar": "خمسة.",
      "note": "خمسة.",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "Sorry, I've only got a twenty.",
      "ar": "معلش، معايا ورقة عشرين بس.",
      "note": "‏I've only got a twenty = معايا ورقة عشرين بس، مفيش فكة."
     }
    ]
   },
   {
    "title": "على الباص",
    "sentences": [
     {
      "sp": "Driver",
      "en": "That's okay. I can change that.",
      "ar": "مفيش مشكلة. أقدر أفكها.",
      "note": "‏change = أفك وأدي الباقي."
     },
     {
      "sp": "Tarek",
      "en": "Great. Here you go.",
      "ar": "تمام. اتفضل.",
      "note": "تمام. اتفضل.",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Here's your ticket. Sit at the front.",
      "ar": "دي تذكرتك. اقعد قدام.",
      "note": "دي تذكرتك. اقعد قدام.",
      "note": ""
     },
     {
      "sp": "Tarek",
      "en": "Thanks. How many stops?",
      "ar": "شكرًا. كام محطة؟",
      "note": "شكرًا. كام محطة؟",
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Four. I'll tell you.",
      "ar": "أربعة. هقولك.",
      "note": "أربعة. هقولك.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "I've only got a twenty",
    "ar": "معي ورقة عشرين فقط"
   },
   {
    "w": "Where to?",
    "ar": "إلى أين؟"
   },
   {
    "w": "How many stops",
    "ar": "كم محطة"
   },
   {
    "w": "Excuse me",
    "ar": "عن إذنك"
   },
   {
    "w": "One ticket, please",
    "ar": "تذكرة واحدة، من فضلك"
   },
   {
    "w": "at the front",
    "ar": "في المقدمة"
   },
   {
    "w": "ticket",
    "ar": "تذكرة"
   },
   {
    "w": "change",
    "ar": "يفكّ"
   },
   {
    "w": "sorry",
    "ar": "عذراً"
   },
   {
    "w": "university",
    "ar": "الجامعة"
   },
   {
    "w": "tell",
    "ar": "يخبر"
   },
   {
    "w": "great",
    "ar": "عظيم"
   }
  ],
  "gloss": {
   "Where to?": "إلى أين؟",
   "How many stops": "كم محطة",
   "excuse me": "عن إذنك",
   "one ticket, please": "تذكرة واحدة، من فضلك",
   "at the front": "في المقدمة",
   "ticket": "تذكرة",
   "change": "يفكّ",
   "sorry": "عذراً",
   "university": "الجامعة",
   "tell": "يخبر",
   "great": "عظيم",
   "i've only got a twenty": "معي ورقة عشرين فقط"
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
  "titleAr": "أين المترو؟",
  "speakers": [
   "Bassem",
   "Nader"
  ],
  "tip": "اسأل عن مكان بجملة واحدة: Where's the metro? ثم This way? وIs it far? لا تحتاج جملاً طويلة.",
  "chapters": [
   {
    "title": "في الشارع",
    "sentences": [
     {
      "sp": "Bassem",
      "en": "Excuse me. Where's the metro?",
      "ar": "لو سمحت. المترو فين؟",
      "note": "لو سمحت. المترو فين؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Go left. Two minutes.",
      "ar": "خد شمال. دقيقتين.",
      "note": "خد شمال. دقيقتين.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Left? This way?",
      "ar": "شمال؟ من هنا؟",
      "note": "شمال؟ من هنا؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Yes. Next to the bank.",
      "ar": "أيوه. جنب البنك.",
      "note": "أيوه. جنب البنك.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Is it far?",
      "ar": "هو بعيد؟",
      "note": "هو بعيد؟",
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
      "note": "لأ، قريب.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Is it open now?",
      "ar": "هو فاتح دلوقتي؟",
      "note": "هو فاتح دلوقتي؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Yes, it's open.",
      "ar": "أيوه، فاتح.",
      "note": "أيوه، فاتح.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Great. Thanks a lot.",
      "ar": "تمام. شكرًا جدًا.",
      "note": "تمام. شكرًا جدًا.",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "You're welcome.",
      "ar": "العفو.",
      "note": "‏You're welcome = العفو، رد على الشكر."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "Where's",
    "ar": "أين"
   },
   {
    "w": "This way",
    "ar": "من هنا"
   },
   {
    "w": "You're welcome",
    "ar": "على الرحب والسعة"
   },
   {
    "w": "Is it far?",
    "ar": "هل هو بعيد؟"
   },
   {
    "w": "next to",
    "ar": "بجانب"
   },
   {
    "w": "go left",
    "ar": "اذهب يساراً"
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
    "ar": "مفتوح"
   }
  ],
  "gloss": {
   "Where's": "أين",
   "This way": "من هنا",
   "You're welcome": "على الرحب والسعة",
   "is it far": "هل هو بعيد؟",
   "next to": "بجانب",
   "go left": "اذهب يساراً",
   "metro": "مترو",
   "bank": "بنك",
   "far": "بعيد",
   "open": "مفتوح"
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
  "tip": "في المطعم ثلاث جمل تضبط أي طلب: I'll have / on the side / Coming up.",
  "chapters": [
   {
    "title": "على الترابيزة",
    "sentences": [
     {
      "sp": "Karim",
      "en": "Can we get a table for two?",
      "ar": "ممكن طرابيزة لاتنين؟",
      "note": "‏Can we get = ممكن ناخد، بتتقال في المطاعم."
     },
     {
      "sp": "Ashraf",
      "en": "Sure. This way.",
      "ar": "أكيد. اتفضلوا من هنا.",
      "note": "أكيد. اتفضلوا من هنا.",
      "note": ""
     },
     {
      "sp": "Karim",
      "en": "Thanks. What's good today?",
      "ar": "شكرًا. إيه الحلو النهاردة؟",
      "note": "شكرًا. إيه الحلو النهاردة؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "The grilled chicken's popular.",
      "ar": "الفراخ المشوية مطلوبة.",
      "note": "‏popular = مطلوبة وبيطلبها ناس كتير."
     },
     {
      "sp": "Karim",
      "en": "I'll have that, with a salad on the side.",
      "ar": "هاخد ده، وسلطة على الجنب.",
      "note": "‏I'll have = هاخد، في المطعم. وon the side = على الجنب."
     },
     {
      "sp": "Ashraf",
      "en": "Anything to drink?",
      "ar": "حاجة تشربها؟",
      "note": "حاجة تشربها؟",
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
      "ar": "مية بس، لو سمحت.",
      "note": "‏Just = بس، بنستخدمها كتير في الطلبات."
     },
     {
      "sp": "Ashraf",
      "en": "Coming up.",
      "ar": "حاضر.",
      "note": "‏Coming up = حاضر، ردّ الجرسون."
     },
     {
      "sp": "Karim",
      "en": "Sorry, no onions.",
      "ar": "معلش، من غير بصل.",
      "note": "معلش، من غير بصل.",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "No problem. I'll tell the kitchen.",
      "ar": "مفيش مشكلة. هقول للمطبخ.",
      "note": "مفيش مشكلة. هقول للمطبخ.",
      "note": ""
     },
     {
      "sp": "Karim",
      "en": "And could we get the bill after?",
      "ar": "ونقدر ناخد الحساب بعد كده؟",
      "note": "ونقدر ناخد الحساب بعد كده؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "Of course.",
      "ar": "أكيد.",
      "note": "أكيد.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "I'll have",
    "ar": "سآخذ"
   },
   {
    "w": "on the side",
    "ar": "على الجانب"
   },
   {
    "w": "coming up",
    "ar": "حاضر"
   },
   {
    "w": "the bill",
    "ar": "الفاتورة"
   },
   {
    "w": "a table for two",
    "ar": "طاولة لشخصين"
   },
   {
    "w": "Anything to drink?",
    "ar": "أي شيء للشرب؟"
   },
   {
    "w": "No problem",
    "ar": "لا مشكلة"
   },
   {
    "w": "grilled",
    "ar": "مشوي"
   },
   {
    "w": "chicken",
    "ar": "دجاج"
   },
   {
    "w": "salad",
    "ar": "سلطة"
   },
   {
    "w": "popular",
    "ar": "مطلوب"
   },
   {
    "w": "kitchen",
    "ar": "المطبخ"
   }
  ],
  "gloss": {
   "I'll have": "سآخذ",
   "on the side": "على الجانب",
   "coming up": "حاضر",
   "the bill": "الفاتورة",
   "a table for two": "طاولة لشخصين",
   "anything to drink": "أي شيء للشرب؟",
   "no problem": "لا مشكلة",
   "grilled": "مشوي",
   "chicken": "دجاج",
   "salad": "سلطة",
   "popular": "مطلوب",
   "kitchen": "المطبخ"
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
  "tip": "حين تسأل عن دواء: Have you got anything for...؟ ثم Do they make you sleepy? أسئلة قصيرة ومباشرة.",
  "chapters": [
   {
    "title": "عند الشباك",
    "sentences": [
     {
      "sp": "Hany",
      "en": "Hi. Have you got anything for a sore throat?",
      "ar": "أهلاً. عندك حاجة للزور؟",
      "note": "‏Have you got = عندك، بتتقال كتير بدل Do you have."
     },
     {
      "sp": "Pharmacist",
      "en": "Sure. Just a sore throat, or a cough as well?",
      "ar": "أكيد. زور بس، ولا كحة كمان؟",
      "note": "أكيد. زور بس، ولا كحة كمان؟",
      "note": ""
     },
     {
      "sp": "Hany",
      "en": "Mostly the throat. It hurts when I swallow.",
      "ar": "الزور أكتر. بيوجعني لما أبلع.",
      "note": "الزور أكتر. بيوجعني لما أبلع.",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "These lozenges work well. One every three hours.",
      "ar": "الأقراص دي حلوة. واحدة كل تلات ساعات.",
      "note": "‏work well هنا = فعّالة، مش «بتشتغل»."
     },
     {
      "sp": "Hany",
      "en": "Do they make you sleepy?",
      "ar": "بتعمل نعاس؟",
      "note": "‏make you sleepy = بتعمل نعاس، بتخليك تنام."
     },
     {
      "sp": "Pharmacist",
      "en": "No. But don't take more than six a day.",
      "ar": "لأ. بس ما تاخدش أكتر من ستة في اليوم.",
      "note": "لأ. بس ما تاخدش أكتر من ستة في اليوم.",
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
      "note": "وحاجة للصداع؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Try these. They're easy on the stomach.",
      "ar": "جرب دي. مريحة على المعدة.",
      "note": "‏easy on the stomach = مريحة على المعدة."
     },
     {
      "sp": "Hany",
      "en": "How much altogether?",
      "ar": "الإجمالي كام؟",
      "note": "الإجمالي كام؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Ninety-five.",
      "ar": "خمسة وتسعين.",
      "note": "خمسة وتسعين.",
      "note": ""
     },
     {
      "sp": "Hany",
      "en": "Fine. Could I have a receipt?",
      "ar": "تمام. أقدر أاخد فاتورة؟",
      "note": "تمام. أقدر أاخد فاتورة؟",
      "note": ""
     },
     {
      "sp": "Pharmacist",
      "en": "Here you go. Feel better soon.",
      "ar": "اتفضل. سلامتك.",
      "note": "‏Feel better soon = سلامتك، بتتقال للمريض."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "have you got",
    "ar": "هل لديك"
   },
   {
    "w": "work well",
    "ar": "فعّالة"
   },
   {
    "w": "easy on the stomach",
    "ar": "لا تزعج المعدة"
   },
   {
    "w": "feel better",
    "ar": "شفاءً عاجلاً"
   },
   {
    "w": "sore throat",
    "ar": "التهاب الحلق"
   },
   {
    "w": "make you sleepy",
    "ar": "تسبب النعاس"
   },
   {
    "w": "How much altogether?",
    "ar": "كم الإجمالي؟"
   },
   {
    "w": "lozenges",
    "ar": "أقراص استحلاب"
   },
   {
    "w": "cough",
    "ar": "سعال"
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
    "ar": "فاتورة"
   }
  ],
  "gloss": {
   "have you got": "هل لديك",
   "work well": "فعّالة",
   "easy on the stomach": "لا تزعج المعدة",
   "feel better": "شفاءً عاجلاً",
   "sore throat": "التهاب الحلق",
   "make you sleepy": "تسبب النعاس",
   "how much altogether": "كم الإجمالي؟",
   "lozenges": "أقراص استحلاب",
   "cough": "سعال",
   "swallow": "يبلع",
   "headache": "صداع",
   "receipt": "فاتورة"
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
  "titleAr": "إرجاع قميص",
  "speakers": [
   "Bassem",
   "Assistant"
  ],
  "tip": "حين ترجع شيئاً: the wrong size / swap it for / in stock. الجمل قصيرة لكن فيها الكلمات المهمة.",
  "chapters": [
   {
    "title": "عند الكاشير",
    "sentences": [
     {
      "sp": "Bassem",
      "en": "Hi. I bought this shirt yesterday, but it's the wrong size.",
      "ar": "أهلاً. اشتريت القميص ده امبارح، بس المقاس غلط.",
      "note": "أهلاً. اشتريت القميص ده امبارح، بس المقاس غلط.",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "Have you got the receipt?",
      "ar": "معاك الفاتورة؟",
      "note": "معاك الفاتورة؟",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "Yes, here. Can I swap it for a bigger one?",
      "ar": "أيوه، اهي. أقدر أبدله بواحد أكبر؟",
      "note": "‏swap it for = أبدله بـ."
     },
     {
      "sp": "Assistant",
      "en": "Let me check if we've got it in stock.",
      "ar": "خليني أشوف لو موجود في المخزن.",
      "note": "‏in stock = موجود في المخزن."
     },
     {
      "sp": "Bassem",
      "en": "Sure, take your time.",
      "ar": "تمام، خد وقتك.",
      "note": "‏take your time = خد وقتك، مش ترجمتها الحرفية."
     },
     {
      "sp": "Assistant",
      "en": "We've only got it in blue. Is that any good?",
      "ar": "عندنا منه أزرق بس. ينفع معاك؟",
      "note": "‏Is that any good = ينفع؟، سؤال ودود عن الرأي."
     }
    ]
   },
   {
    "title": "بعد التبديل",
    "sentences": [
     {
      "sp": "Bassem",
      "en": "Blue's fine. Same price?",
      "ar": "الأزرق تمام. نفس السعر؟",
      "note": "الأزرق تمام. نفس السعر؟",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "Same price. I'll ring it up for you.",
      "ar": "نفس السعر. هسجله لك.",
      "note": "‏ring it up = أسجّله على الكاشير."
     },
     {
      "sp": "Bassem",
      "en": "What if it doesn't fit either?",
      "ar": "ولو ما نفعش ده كمان؟",
      "note": "‏doesn't fit = المقاس مش مناسب."
     },
     {
      "sp": "Assistant",
      "en": "Bring it back within fourteen days, no questions asked.",
      "ar": "رجّعه في خلال أربعتاشر يوم، من غير أي أسئلة.",
      "note": "‏no questions asked = من غير ما حد يسألك حاجة."
     },
     {
      "sp": "Bassem",
      "en": "That's fair. Cheers.",
      "ar": "ده عدل. تسلم.",
      "note": "ده عدل. تسلم.",
      "note": ""
     },
     {
      "sp": "Assistant",
      "en": "No problem. Have a good one.",
      "ar": "مفيش مشكلة. نهارك سعيد.",
      "note": "‏Have a good one = نهارك سعيد، تحية وداع ودودة."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "swap it for",
    "ar": "أستبدله بـ"
   },
   {
    "w": "in stock",
    "ar": "متوفر"
   },
   {
    "w": "take your time",
    "ar": "خذ وقتك"
   },
   {
    "w": "ring it up",
    "ar": "يسجّله"
   },
   {
    "w": "have a good one",
    "ar": "طاب يومك"
   },
   {
    "w": "the wrong size",
    "ar": "مقاس خاطئ"
   },
   {
    "w": "no questions asked",
    "ar": "دون أسئلة"
   },
   {
    "w": "bring it back",
    "ar": "أعده"
   },
   {
    "w": "receipt",
    "ar": "فاتورة"
   },
   {
    "w": "price",
    "ar": "سعر"
   },
   {
    "w": "fit",
    "ar": "يناسب المقاس"
   },
   {
    "w": "blue",
    "ar": "أزرق"
   }
  ],
  "gloss": {
   "swap it for": "أستبدله بـ",
   "in stock": "متوفر",
   "take your time": "خذ وقتك",
   "ring it up": "يسجّله",
   "have a good one": "طاب يومك",
   "the wrong size": "مقاس خاطئ",
   "no questions asked": "دون أسئلة",
   "bring it back": "أعده",
   "receipt": "فاتورة",
   "price": "سعر",
   "fit": "يناسب المقاس",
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
  "titleAr": "شريحة جديدة",
  "speakers": [
   "Mostafa",
   "Rami"
  ],
  "tip": "حين تشتري خدمة: What do you recommend? / How much a month? / Can you set it up? أسئلة قصيرة تُنجز العمل.",
  "chapters": [
   {
    "title": "في المحل",
    "sentences": [
     {
      "sp": "Mostafa",
      "en": "Hi. I need a new SIM card.",
      "ar": "أهلاً. عايز شريحة جديدة.",
      "note": "أهلاً. عايز شريحة جديدة.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Sure. Which network?",
      "ar": "تمام. أنهي شبكة؟",
      "note": "تمام. أنهي شبكة؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "What do you recommend?",
      "ar": "تنصحني بإيه؟",
      "note": "‏What do you recommend = تنصحني بإيه، بنسأل البائع."
     },
     {
      "sp": "Rami",
      "en": "This one's good. Cheap data.",
      "ar": "دي حلوة. إنترنت رخيص.",
      "note": "دي حلوة. إنترنت رخيص.",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "How much a month?",
      "ar": "بكام في الشهر؟",
      "note": "بكام في الشهر؟",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "A hundred. Unlimited calls.",
      "ar": "مية. مكالمات مفتوحة.",
      "note": "مية. مكالمات مفتوحة.",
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
      "ar": "بتشتغل برّه البلد؟",
      "note": "بتشتغل برّه البلد؟",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Only with a top-up.",
      "ar": "بس لو شحنت رصيد.",
      "note": "‏top-up = شحن الرصيد."
     },
     {
      "sp": "Mostafa",
      "en": "Okay, I'll take it. Can you set it up for me?",
      "ar": "تمام، هاخدها. تقدر تشغّلها لي؟",
      "note": "‏set it up = تشغّلها وتظبطها."
     },
     {
      "sp": "Rami",
      "en": "Give me five minutes. Bring your ID.",
      "ar": "اديني خمس دقايق. هات البطاقة.",
      "note": "اديني خمس دقايق. هات البطاقة.",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Here it is.",
      "ar": "اهي.",
      "note": "اهي.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "All done. Try it now.",
      "ar": "خلصت. جربها دلوقتي.",
      "note": "‏All done = خلصت."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "recommend",
    "ar": "ينصح"
   },
   {
    "w": "data",
    "ar": "إنترنت"
   },
   {
    "w": "top-up",
    "ar": "شحن الرصيد"
   },
   {
    "w": "set it up",
    "ar": "يشغّلها"
   },
   {
    "w": "all done",
    "ar": "تم كل شيء"
   },
   {
    "w": "SIM card",
    "ar": "شريحة"
   },
   {
    "w": "How much a month?",
    "ar": "بكم شهرياً؟"
   },
   {
    "w": "Give me five minutes",
    "ar": "أعطني خمس دقائق"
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
   "recommend": "ينصح",
   "data": "إنترنت",
   "top-up": "شحن الرصيد",
   "set it up": "يشغّلها",
   "all done": "تم كل شيء",
   "sim card": "شريحة",
   "how much a month": "بكم شهرياً؟",
   "give me five minutes": "أعطني خمس دقائق",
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
  "titleAr": "حديث مع الجار",
  "speakers": [
   "Adel",
   "Nabil"
  ],
  "tip": "لاحظ أن الكلام ليس عن شيء مهم: Fingers crossed / Can't complain / See you around. هذا ما يفتح العلاقات.",
  "chapters": [
   {
    "title": "على السطوح",
    "sentences": [
     {
      "sp": "Adel",
      "en": "Morning, Nabil. You're up early.",
      "ar": "صباح الخير يا نبيل. إنت صحيت بدري.",
      "note": "صباح الخير يا نبيل. إنت صحيت بدري.",
      "note": ""
     },
     {
      "sp": "Nabil",
      "en": "Tell me about it. The water's been off since six.",
      "ar": "ما تسألش. المية مقطوعة من ستة.",
      "note": "‏Tell me about it = ما تسألش، أنا عارف وعانيت نفس الحاجة، مش طلب حكاية."
     },
     {
      "sp": "Adel",
      "en": "Same here. I've been filling buckets all morning.",
      "ar": "وأنا كمان. بعبي جراكن من الصبح.",
      "note": "وأنا كمان. بعبي جراكن من الصبح.",
      "note": ""
     },
     {
      "sp": "Nabil",
      "en": "They said it'd be back by nine.",
      "ar": "قالوا هترجع الساعة تسعة.",
      "note": "قالوا هترجع الساعة تسعة.",
      "note": ""
     },
     {
      "sp": "Adel",
      "en": "Fingers crossed. Anyway, how's the new job going?",
      "ar": "يارب. المهم، الشغل الجديد ماشي إزاي؟",
      "note": "‏Fingers crossed = يارب، بتتقال لما نتمنى حاجة."
     },
     {
      "sp": "Nabil",
      "en": "Can't complain. Long hours, but the pay's decent.",
      "ar": "مش بشتكي. ساعات طويلة، بس القبض كويس.",
      "note": "‏Can't complain = مش بشتكي، مفيش حاجة أشكي منها."
     }
    ]
   },
   {
    "title": "قبل ما ينزل",
    "sentences": [
     {
      "sp": "Adel",
      "en": "That's the main thing. Are you settling in okay?",
      "ar": "دي الحاجة المهمة. بتتأقلم تمام؟",
      "note": "‏settling in = بتتأقلم على المكان الجديد."
     },
     {
      "sp": "Nabil",
      "en": "Getting there. The first week was a bit of a shock.",
      "ar": "على الطريق. أول أسبوع كان صدمة شوية.",
      "note": "‏Getting there = بنتقدم بالتدريج. وa bit of a shock = صدمة شوية."
     },
     {
      "sp": "Adel",
      "en": "I bet. If you ever need a hand, give me a shout.",
      "ar": "أكيد. لو احتجت إيد، نادّي عليا.",
      "note": "‏need a hand = تحتاج مساعدة. وgive me a shout = نادّي عليا، مش «اصرخ لي»."
     },
     {
      "sp": "Nabil",
      "en": "Cheers. I might take you up on that.",
      "ar": "تسلم. ممكن آخدك بالكلمة.",
      "note": "‏take you up on that = آخدك بكلامك وأستفيد من العرض."
     },
     {
      "sp": "Adel",
      "en": "Right, I'd better get going. The water won't wait.",
      "ar": "طيب، الأحسن أمشي. المية مش هتستنى.",
      "note": "‏I'd better = الأحسن لي. وget going = أمشي وأتحرك."
     },
     {
      "sp": "Nabil",
      "en": "See you around.",
      "ar": "أشوفك.",
      "note": "‏See you around = أشوفك، وداع من غير ميعاد محدد."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "tell me about it",
    "ar": "لا تسأل، أعرف"
   },
   {
    "w": "fingers crossed",
    "ar": "نتمنى ذلك"
   },
   {
    "w": "can't complain",
    "ar": "لا شكوى"
   },
   {
    "w": "settling in",
    "ar": "يتأقلم"
   },
   {
    "w": "give me a shout",
    "ar": "نادِني"
   },
   {
    "w": "take you up on that",
    "ar": "أستفيد من ذلك"
   },
   {
    "w": "a bit of a shock",
    "ar": "صدمة بعض الشيء"
   },
   {
    "w": "See you around",
    "ar": "أراك لاحقاً"
   },
   {
    "w": "I'd better get going",
    "ar": "من الأفضل أن أذهب"
   },
   {
    "w": "hours",
    "ar": "ساعات العمل"
   },
   {
    "w": "pay",
    "ar": "الأجر"
   },
   {
    "w": "job",
    "ar": "عمل"
   }
  ],
  "gloss": {
   "tell me about it": "لا تسأل، أعرف",
   "can't complain": "لا شكوى",
   "settling in": "يتأقلم",
   "give me a shout": "نادِني",
   "take you up on that": "أستفيد من ذلك",
   "a bit of a shock": "صدمة بعض الشيء",
   "see you around": "أراك لاحقاً",
   "i'd better get going": "من الأفضل أن أذهب",
   "hours": "ساعات العمل",
   "pay": "الأجر",
   "job": "عمل",
   "fingers crossed": "نتمنى ذلك"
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
  "titleAr": "أول يوم في الصالة الرياضية",
  "speakers": [
   "Tamer",
   "Fady"
  ],
  "tip": "المدرّب يقول take it easy وpace yourself. أي لا تُجهِد نفسك من أول يوم، وهذا أهم سطر في الحلقة.",
  "chapters": [
   {
    "title": "عند الاستقبال",
    "sentences": [
     {
      "sp": "Tamer",
      "en": "Hi, I'm here for my first session. I signed up online.",
      "ar": "أهلاً، أنا هنا لأول حصة. سجلت أونلاين.",
      "note": "أهلاً، أنا هنا لأول حصة. سجلت أونلاين.",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Welcome. Have you trained before?",
      "ar": "أهلاً بيك. اتدربت قبل كده؟",
      "note": "أهلاً بيك. اتدربت قبل كده؟",
      "note": ""
     },
     {
      "sp": "Tamer",
      "en": "On and off. I haven't been to a gym in years.",
      "ar": "على فترات. مادخلتش جيم من سنين.",
      "note": "‏On and off = على فترات، مش بانتظام."
     },
     {
      "sp": "Fady",
      "en": "Then we'll take it easy today.",
      "ar": "يبقى هنخفف النهاردة.",
      "note": "‏take it easy = خفّف، ما تجهدش نفسك."
     },
     {
      "sp": "Tamer",
      "en": "Honestly, I don't want to look like a beginner.",
      "ar": "بصراحة، مش عايز أبان مبتدئ.",
      "note": "بصراحة، مش عايز أبان مبتدئ.",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Everyone starts somewhere. Warm up first.",
      "ar": "كلنا بدأنا من حتة. سخّن الأول.",
      "note": "‏Everyone starts somewhere = كلنا بدأنا من الصفر، بتتقال للتشجيع."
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
      "note": "أبدأ بإيه؟",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Ten minutes on the bike, then we'll work on your form.",
      "ar": "عشر دقايق على العجلة، وبعدين نشتغل على أدائك.",
      "note": "‏form = طريقة حركة جسمك في التمرين، مش «فورمة»."
     },
     {
      "sp": "Tamer",
      "en": "My legs will give out after five minutes.",
      "ar": "رجليا هتقف بعد خمس دقايق.",
      "note": "‏give out = تقف من التعب."
     },
     {
      "sp": "Fady",
      "en": "They won't. Pace yourself.",
      "ar": "مش هتقف. وزّع مجهودك.",
      "note": "‏Pace yourself = وزّع قوتك، ما تجريش من أول مرة."
     },
     {
      "sp": "Tamer",
      "en": "Deal. What's the plan for the week?",
      "ar": "اتفقنا. خطة الأسبوع إيه؟",
      "note": "اتفقنا. خطة الأسبوع إيه؟",
      "note": ""
     },
     {
      "sp": "Fady",
      "en": "Three sessions, no more. Rest days matter as much as training.",
      "ar": "تلات حصص، مش أكتر. أيام الراحة مهمة زي التمرين.",
      "note": "‏matter as much as = مهمة زي."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "on and off",
    "ar": "على فترات متقطعة"
   },
   {
    "w": "take it easy",
    "ar": "خفّف"
   },
   {
    "w": "form",
    "ar": "أداء سليم"
   },
   {
    "w": "give out",
    "ar": "تتوقف من التعب"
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
    "ar": "حصة"
   },
   {
    "w": "beginner",
    "ar": "مبتدئ"
   },
   {
    "w": "gym",
    "ar": "صالة رياضية"
   },
   {
    "w": "training",
    "ar": "تمرين"
   }
  ],
  "gloss": {
   "on and off": "على فترات متقطعة",
   "take it easy": "خفّف",
   "form": "أداء سليم",
   "give out": "تتوقف من التعب",
   "pace yourself": "وزّع مجهودك",
   "signed up": "سجّل",
   "warm up": "تسخين",
   "rest days": "أيام راحة",
   "session": "حصة",
   "beginner": "مبتدئ",
   "gym": "صالة رياضية",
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
  "titleAr": "تسجيل الوصول في فندق",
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
      "note": "مساء الخير. عندي حجز باسم مروان عادل.",
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Let me pull it up. Two nights, right?",
      "ar": "خليني أشوفه. ليلتين، صح؟",
      "note": "‏pull it up = أطلّعه على الشاشة، مش «أشدّه»."
     },
     {
      "sp": "Marwan",
      "en": "Three, actually. I extended it last week.",
      "ar": "تلاتة الحقيقة. مددته الأسبوع اللي فات.",
      "note": "تلاتة الحقيقة. مددته الأسبوع اللي فات.",
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Ah, you're right. Sorry about that. Room 412, breakfast till ten.",
      "ar": "آه، معاك حق. معلش. أوضة 412، الفطار لحد العشرة.",
      "note": "آه، معاك حق. معلش. أوضة 412، الفطار لحد العشرة.",
      "note": ""
     },
     {
      "sp": "Marwan",
      "en": "Is breakfast included?",
      "ar": "الفطار شامل؟",
      "note": "‏included = شامل في السعر."
     },
     {
      "sp": "Samir",
      "en": "It is. And the gym's on the top floor.",
      "ar": "شامل. والجيم في الدور الأخير.",
      "note": "شامل. والجيم في الدور الأخير.",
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
      "ar": "تمام. أقدر أعمل تشيك أوت متأخر يوم الحد؟",
      "note": "‏late checkout = تسليم الأوضة متأخر."
     },
     {
      "sp": "Samir",
      "en": "We can do two o'clock, subject to availability.",
      "ar": "نقدر لحد الساعة اتنين، حسب المتاح.",
      "note": "‏subject to availability = حسب المتاح، مش مضمون."
     },
     {
      "sp": "Marwan",
      "en": "That works. Is there a deposit?",
      "ar": "ده ينفع. في تأمين؟",
      "note": "‏That works = ده ينفع. وdeposit = تأمين."
     },
     {
      "sp": "Samir",
      "en": "Just a card on file. You won't be charged unless something's damaged.",
      "ar": "بطاقة مسجلة بس. مش هتتحاسب إلا لو حاجة اتضررت.",
      "note": "‏on file = محفوظ عندنا في النظام."
     },
     {
      "sp": "Marwan",
      "en": "Fair enough. Here's my card.",
      "ar": "كلام معقول. دي بطاقتي.",
      "note": "‏Fair enough = كلام معقول."
     },
     {
      "sp": "Samir",
      "en": "Thank you. Enjoy your stay.",
      "ar": "شكرًا. إقامة سعيدة.",
      "note": "شكرًا. إقامة سعيدة.",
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
    "ar": "أعرضه على الشاشة"
   },
   {
    "w": "late checkout",
    "ar": "مغادرة متأخرة"
   },
   {
    "w": "subject to availability",
    "ar": "حسب التوفّر"
   },
   {
    "w": "on file",
    "ar": "مسجّل"
   },
   {
    "w": "Enjoy your stay",
    "ar": "طاب إقامتك"
   },
   {
    "w": "be charged",
    "ar": "تُحاسَب"
   },
   {
    "w": "on the top floor",
    "ar": "في الطابق الأخير"
   },
   {
    "w": "deposit",
    "ar": "تأمين"
   },
   {
    "w": "room",
    "ar": "غرفة"
   },
   {
    "w": "nights",
    "ar": "ليالٍ"
   },
   {
    "w": "breakfast",
    "ar": "فطور"
   }
  ],
  "gloss": {
   "a booking under": "حجز باسم",
   "pull it up": "أعرضه على الشاشة",
   "late checkout": "مغادرة متأخرة",
   "subject to availability": "حسب التوفّر",
   "on file": "مسجّل",
   "enjoy your stay": "طاب إقامتك",
   "be charged": "تُحاسَب",
   "on the top floor": "في الطابق الأخير",
   "deposit": "تأمين",
   "room": "غرفة",
   "nights": "ليالٍ",
   "breakfast": "فطور"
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
  "titleAr": "مساومة في السوق",
  "speakers": [
   "Khaled",
   "Gamal"
  ],
  "tip": "المساومة في الإنجليزية ليست كلاماً سيئاً، بل لعبة: a bit steep / throw in / it's a deal. كلٌّ يضحك وهو يساوم.",
  "chapters": [
   {
    "title": "عند البرتقان",
    "sentences": [
     {
      "sp": "Khaled",
      "en": "How much are these oranges?",
      "ar": "البرتقان ده بكام؟",
      "note": "البرتقان ده بكام؟",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "Twenty a kilo. Best in the market.",
      "ar": "عشرين الكيلو. أحسن حاجة في السوق.",
      "note": "عشرين الكيلو. أحسن حاجة في السوق.",
      "note": ""
     },
     {
      "sp": "Khaled",
      "en": "Twenty? That's a bit steep, isn't it?",
      "ar": "عشرين؟ ده غالي شوية، مش كده؟",
      "note": "‏steep = غالي أكتر من اللازم، مش «منحدر»."
     },
     {
      "sp": "Gamal",
      "en": "It's the season's price. Everything's gone up.",
      "ar": "ده سعر الموسم. كل حاجة غليت.",
      "note": "‏gone up = سعره غلي."
     },
     {
      "sp": "Khaled",
      "en": "I'll take three kilos if you do fifteen.",
      "ar": "هاخد تلاتة كيلو لو عملتها بخمستاشر.",
      "note": "هاخد تلاتة كيلو لو عملتها بخمستاشر.",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "I'd be cutting my own throat at fifteen. Eighteen, and I'll throw in a lemon.",
      "ar": "ده يبقى بقطع رزقي بإيدي. تمنتاشر، وأديك ليمونة.",
      "note": "‏cut your own throat = تضر نفسك بإيدك. وthrow in = أضيف مجانًا."
     }
    ]
   },
   {
    "title": "الاتفاق",
    "sentences": [
     {
      "sp": "Khaled",
      "en": "Make it sixteen and it's a deal.",
      "ar": "خليها ستاشر ونبقى اتفقنا.",
      "note": "‏Make it = خليها، في المساومة. وit's a deal = اتفقنا."
     },
     {
      "sp": "Gamal",
      "en": "You're a hard man. Fine, sixteen, but cash.",
      "ar": "إنت راجل صعب. ماشي، ستاشر، بس كاش.",
      "note": "‏hard man = راجل صعب في المساومة."
     },
     {
      "sp": "Khaled",
      "en": "Cash it is. Give me the good ones, not the ones at the bottom.",
      "ar": "كاش. اديني الحلو، مش اللي في القاع.",
      "note": "‏the ones at the bottom = اللي في القاع، يعني البضاعة القديمة."
     },
     {
      "sp": "Gamal",
      "en": "Don't worry, I'll pick them out myself.",
      "ar": "ما تقلقش، هختارهم بنفسي.",
      "note": "‏pick out = أنتقي وأفرز."
     },
     {
      "sp": "Khaled",
      "en": "And the lemon?",
      "ar": "والليمونة؟",
      "note": "والليمونة؟",
      "note": ""
     },
     {
      "sp": "Gamal",
      "en": "You don't miss a thing, do you?",
      "ar": "مفيش حاجة تفوتك، صح؟",
      "note": "‏You don't miss a thing = مفيش حاجة تفوتك."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "a bit steep",
    "ar": "غالٍ بعض الشيء"
   },
   {
    "w": "throw in",
    "ar": "يضيف مجاناً"
   },
   {
    "w": "it's a deal",
    "ar": "اتفقنا"
   },
   {
    "w": "pick them out",
    "ar": "أنتقيهم"
   },
   {
    "w": "don't miss a thing",
    "ar": "لا يفوتك شيء"
   },
   {
    "w": "go up",
    "ar": "يرتفع"
   },
   {
    "w": "cut my own throat",
    "ar": "أضرّ بنفسي"
   },
   {
    "w": "How much are these?",
    "ar": "بكم هذه؟"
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
    "ar": "نقداً"
   },
   {
    "w": "oranges",
    "ar": "برتقال"
   }
  ],
  "gloss": {
   "a bit steep": "غالٍ بعض الشيء",
   "throw in": "يضيف مجاناً",
   "it's a deal": "اتفقنا",
   "pick out": "ينتقي",
   "don't miss a thing": "لا يفوتك شيء",
   "gone up": "ارتفع",
   "cutting my own throat": "أضرّ بنفسي",
   "how much are these": "بكم هذه؟",
   "kilo": "كيلو",
   "lemon": "ليمونة",
   "cash": "نقداً",
   "oranges": "برتقال"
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
  "tip": "لاحظ الجمل القصيرة على الهاتف: I can't hang about / I'm on my way down / It's no bother. هذا إيقاع العمل الحقيقي.",
  "chapters": [
   {
    "title": "على التليفون",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Hi, I've got a parcel for you. I'm downstairs.",
      "ar": "أهلاً، عندي طرد ليك. أنا تحت.",
      "note": "أهلاً، عندي طرد ليك. أنا تحت.",
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Oh, I wasn't expecting anything today. Who's it from?",
      "ar": "أوه، مكنتش مستني حاجة النهاردة. من مين؟",
      "note": "أوه، مكنتش مستني حاجة النهاردة. من مين؟",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "It says online store. I need a signature, though.",
      "ar": "مكتوب متجر أونلاين. بس أنا محتاج توقيع.",
      "note": "‏though في آخر الجملة = بس، بتلطّف الكلام."
     },
     {
      "sp": "Rami",
      "en": "Give me two minutes, I'll come down.",
      "ar": "اديني دقيقتين وأنزل.",
      "note": "اديني دقيقتين وأنزل.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "I can't hang about, mate. I've got fifteen more drops.",
      "ar": "مش قادر أستنى يا صاحبي. عندي خمستاشر توصيل كمان.",
      "note": "‏hang about = أستنى من غير هدف. وdrops = توصيلات."
     },
     {
      "sp": "Rami",
      "en": "Then leave it with the doorman, please.",
      "ar": "يبقى سيبه مع البواب، لو سمحت.",
      "note": "يبقى سيبه مع البواب، لو سمحت.",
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
      "ar": "مش مسموح لي. لازم حد يوقّع.",
      "note": "‏signed for = اللي استلم يوقّع عليه."
     },
     {
      "sp": "Rami",
      "en": "Right. I'm on my way down now.",
      "ar": "تمام. أنا نازل دلوقتي.",
      "note": "‏on my way = في الطريق وجاي."
     },
     {
      "sp": "Ziad",
      "en": "No rush. I'll wait by the gate.",
      "ar": "مفيش عجلة. هستنى عند البوابة.",
      "note": "‏No rush = مفيش عجلة."
     },
     {
      "sp": "Rami",
      "en": "Sorry to keep you waiting.",
      "ar": "معلش على الانتظار.",
      "note": "معلش على الانتظار.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "It's no bother. Sign here, please.",
      "ar": "ولا يهمك. وقّع هنا، لو سمحت.",
      "note": "‏It's no bother = ولا يهمك، عادي."
     },
     {
      "sp": "Rami",
      "en": "Here you go. Thanks for waiting.",
      "ar": "اتفضل. شكرًا على الانتظار.",
      "note": "اتفضل. شكرًا على الانتظار.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "hang about",
    "ar": "أنتظر"
   },
   {
    "w": "drops",
    "ar": "توصيلات"
   },
   {
    "w": "signed for",
    "ar": "يُوقَّع عليه"
   },
   {
    "w": "on my way",
    "ar": "في الطريق"
   },
   {
    "w": "no rush",
    "ar": "لا عجلة"
   },
   {
    "w": "no bother",
    "ar": "لا إزعاج"
   },
   {
    "w": "Sorry to keep you waiting",
    "ar": "عذراً لإبقائك منتظراً"
   },
   {
    "w": "I'm not allowed to",
    "ar": "غير مسموح لي"
   },
   {
    "w": "thanks for waiting",
    "ar": "شكراً على الانتظار"
   },
   {
    "w": "parcel",
    "ar": "طرد"
   },
   {
    "w": "signature",
    "ar": "توقيع"
   },
   {
    "w": "doorman",
    "ar": "بوّاب"
   }
  ],
  "gloss": {
   "hang about": "أنتظر",
   "drops": "توصيلات",
   "signed for": "يُوقَّع عليه",
   "on my way": "في الطريق",
   "no rush": "لا عجلة",
   "no bother": "لا إزعاج",
   "sorry to keep you waiting": "عذراً لإبقائك منتظراً",
   "i'm not allowed to": "غير مسموح لي",
   "thanks for waiting": "شكراً على الانتظار",
   "parcel": "طرد",
   "signature": "توقيع",
   "doorman": "بوّاب"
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
  "titleAr": "تسجيل الوصول في المطار",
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
      "ar": "أهلاً، بعمل تشيك إن لرحلة الستة وأربعين لروما.",
      "note": "أهلاً، بعمل تشيك إن لرحلة الستة وأربعين لروما.",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Passport, please. Any bags to check in?",
      "ar": "الباسبور، لو سمحت. في شنط تتشيك إن؟",
      "note": "الباسبور، لو سمحت. في شنط تتشيك إن؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Just the one. And I'd like an aisle seat if there's one going.",
      "ar": "واحدة بس. وعايز مقعد على الممر لو في.",
      "note": "‏if there's one going = لو في واحد متاح، تعبير بريطاني."
     },
     {
      "sp": "Peter",
      "en": "I'll see what I can do. Your bag's two kilos over.",
      "ar": "هشوف أقدر أعمل إيه. شنطتك زيادة كيلوين.",
      "note": "هشوف أقدر أعمل إيه. شنطتك زيادة كيلوين.",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Oh, really? Can I move something into my hand luggage?",
      "ar": "بجد؟ أقدر أنقل حاجة لشنطة الإيد؟",
      "note": "بجد؟ أقدر أنقل حاجة لشنطة الإيد؟",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Go ahead. There's a table behind you.",
      "ar": "اتفضل. في طرابيزة وراك.",
      "note": "‏Go ahead = اتفضل اعمل، إذن ودود."
     }
    ]
   },
   {
    "title": "بعد الوزن",
    "sentences": [
     {
      "sp": "Nader",
      "en": "Right, that's sorted. Could you weigh it again?",
      "ar": "تمام، خلصت. تقدر توزنها تاني؟",
      "note": "‏sorted = خلصت، عامية بريطاني."
     },
     {
      "sp": "Peter",
      "en": "Spot on now. Would you like it checked all the way through?",
      "ar": "مظبوطة دلوقتي. تحب تتشيك إن لحد آخر المشوار؟",
      "note": "‏Spot on = مظبوط تمامًا. وall the way through = لحد آخر المشوار."
     },
     {
      "sp": "Nader",
      "en": "Yes, please. I've got a connection in Athens.",
      "ar": "أيوه، لو سمحت. عندي ترانزيت في أثينا.",
      "note": "أيوه، لو سمحت. عندي ترانزيت في أثينا.",
      "note": ""
     },
     {
      "sp": "Peter",
      "en": "Then it'll go straight through. The gate closes twenty minutes before departure.",
      "ar": "يبقى هتعدي على طول. البوابة بتقفل عشرين دقيقة قبل الإقلاع.",
      "note": "‏go straight through = تكمل على طول من غير ما تستلمها."
     },
     {
      "sp": "Nader",
      "en": "How long have I got?",
      "ar": "باقيلي وقت قد إيه؟",
      "note": "‏How long have I got = باقيلي وقت قد إيه."
     },
     {
      "sp": "Peter",
      "en": "Plenty. Boarding starts at six.",
      "ar": "كتير. الصعود بيبدأ الساعة ستة.",
      "note": "كتير. الصعود بيبدأ الساعة ستة.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "if there's one going",
    "ar": "إن توفّر واحد"
   },
   {
    "w": "go ahead",
    "ar": "تفضّل"
   },
   {
    "w": "sorted",
    "ar": "انتهى الأمر"
   },
   {
    "w": "spot on",
    "ar": "مضبوط تماماً"
   },
   {
    "w": "all the way through",
    "ar": "حتى الوجهة النهائية"
   },
   {
    "w": "plenty",
    "ar": "وقت كافٍ"
   },
   {
    "w": "check in",
    "ar": "يسجّل الوصول"
   },
   {
    "w": "two kilos over",
    "ar": "زيادة كيلوين"
   },
   {
    "w": "How long have I got?",
    "ar": "كم بقي لي من وقت؟"
   },
   {
    "w": "aisle",
    "ar": "الممر"
   },
   {
    "w": "departure",
    "ar": "الإقلاع"
   },
   {
    "w": "connection",
    "ar": "رحلة مواصلة"
   }
  ],
  "gloss": {
   "if there's one going": "إن توفّر واحد",
   "go ahead": "تفضّل",
   "sorted": "انتهى الأمر",
   "spot on": "مضبوط تماماً",
   "all the way through": "حتى الوجهة النهائية",
   "plenty": "وقت كافٍ",
   "checking in": "تسجيل الوصول",
   "two kilos over": "زيادة كيلوين",
   "how long have i got": "كم بقي لي من وقت؟",
   "aisle": "الممر",
   "departure": "الإقلاع",
   "connection": "رحلة مواصلة"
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
  "tip": "في المكالمة الرسمية تكون الإنجليزية أهدأ وأطول قليلاً: Sorry to hear that / I'll look into it / within the hour.",
  "chapters": [
   {
    "title": "أول المكالمة",
    "sentences": [
     {
      "sp": "Daniel",
      "en": "Good afternoon, City Bank. How can I help?",
      "ar": "مساء الخير، بنك سيتي. أساعدك إزاي؟",
      "note": "مساء الخير، بنك سيتي. أساعدك إزاي؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Hi. My card was declined twice this morning, and I can't figure out why.",
      "ar": "أهلاً. بطاقتي اترفضت مرتين الصبح، ومش فاهم ليه.",
      "note": "‏declined = اترفضت. وfigure out = أفهم وأعرف السبب."
     },
     {
      "sp": "Daniel",
      "en": "Sorry to hear that. Can I take your account number?",
      "ar": "معلش على ده. ممكن رقم حسابك؟",
      "note": "‏Sorry to hear that = معلش على اللي حصل، تعاطف."
     },
     {
      "sp": "Mostafa",
      "en": "Hang on, it's on the app.",
      "ar": "استنى، هو على التطبيق.",
      "note": "‏Hang on = استنى لحظة."
     },
     {
      "sp": "Daniel",
      "en": "Take your time.",
      "ar": "خد وقتك.",
      "note": "‏Take your time = خد وقتك، مش ترجمتها الحرفية."
     },
     {
      "sp": "Mostafa",
      "en": "Four-seven-two.",
      "ar": "أربعة سبعة اتنين.",
      "note": "أربعة سبعة اتنين.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "Thanks. I can see a block on it. Looks like a security flag.",
      "ar": "شكرًا. شايف عليها حظر. شكلها علامة أمان.",
      "note": "‏flag = علامة أو إنذار في النظام."
     }
    ]
   },
   {
    "title": "حل المشكلة",
    "sentences": [
     {
      "sp": "Mostafa",
      "en": "A flag? I've been using the same card for years.",
      "ar": "علامة أمان؟ أنا بستخدم نفس البطاقة من سنين.",
      "note": "علامة أمان؟ أنا بستخدم نفس البطاقة من سنين.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "It was probably triggered by the payment to that travel site.",
      "ar": "غالبًا اتفعّلت بسبب الدفع لموقع السفر ده.",
      "note": "‏triggered = اتفعّل واتسبب فيه."
     },
     {
      "sp": "Mostafa",
      "en": "So what do I do now? I'm meant to fly on Thursday.",
      "ar": "أعمل إيه دلوقتي؟ أنا مسافر الخميس.",
      "note": "‏I'm meant to = المفروض إني."
     },
     {
      "sp": "Daniel",
      "en": "I'll lift the block now. It should go through within the hour.",
      "ar": "هرفع الحظر دلوقتي. المفروض تعدي في خلال ساعة.",
      "note": "‏lift the block = أرفع الحظر. وgo through = يعدي ويتم."
     },
     {
      "sp": "Mostafa",
      "en": "Great. If it doesn't, I'll call back.",
      "ar": "تمام. ولو ما عدّتش، هكلمكم تاني.",
      "note": "تمام. ولو ما عدّتش، هكلمكم تاني.",
      "note": ""
     }
    ]
   }
  ],
  "key": [
   {
    "w": "declined",
    "ar": "رُفضت"
   },
   {
    "w": "figure out",
    "ar": "أفهم"
   },
   {
    "w": "hang on",
    "ar": "انتظر"
   },
   {
    "w": "flag",
    "ar": "إجراء أمني"
   },
   {
    "w": "go through",
    "ar": "يمرّ"
   },
   {
    "w": "within the hour",
    "ar": "خلال ساعة"
   },
   {
    "w": "sorry to hear that",
    "ar": "آسف لسماع ذلك"
   },
   {
    "w": "lift the block",
    "ar": "يرفع الحظر"
   },
   {
    "w": "call back",
    "ar": "يعاود الاتصال"
   },
   {
    "w": "account",
    "ar": "حساب"
   },
   {
    "w": "security",
    "ar": "أمان"
   },
   {
    "w": "payment",
    "ar": "دفعة"
   }
  ],
  "gloss": {
   "declined": "رُفضت",
   "figure out": "أفهم",
   "hang on": "انتظر",
   "flag": "إجراء أمني",
   "go through": "يمرّ",
   "within the hour": "خلال ساعة",
   "sorry to hear that": "آسف لسماع ذلك",
   "lift the block": "يرفع الحظر",
   "call back": "يعاود الاتصال",
   "account": "حساب",
   "security": "أمان",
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
  "tip": "الشكوى المحترمة فيها تلطيف: to be honest / I'd rather not / that's on us. بلا تلطيف تتحول إلى خصام.",
  "chapters": [
   {
    "title": "على الترابيزة",
    "sentences": [
     {
      "sp": "Wael",
      "en": "Excuse me. I think there's been a mix-up with my order.",
      "ar": "لو سمحت. أظن في غلط في طلبي.",
      "note": "‏mix-up = غلط أو لبس في الطلب."
     },
     {
      "sp": "Sayed",
      "en": "Sorry about that. What did you order?",
      "ar": "معلش على ده. طلبت إيه؟",
      "note": "معلش على ده. طلبت إيه؟",
      "note": ""
     },
     {
      "sp": "Wael",
      "en": "The grilled chicken, but this is fish.",
      "ar": "الفراخ المشوية، بس ده سمك.",
      "note": "الفراخ المشوية، بس ده سمك.",
      "note": ""
     },
     {
      "sp": "Sayed",
      "en": "You're right. I'll sort it out right away.",
      "ar": "معاك حق. هظبطها على طول.",
      "note": "‏sort it out = أصلح الأمر وأحله."
     },
     {
      "sp": "Wael",
      "en": "Thanks. We've been waiting half an hour, to be honest.",
      "ar": "شكرًا. بصراحة إحنا مستنيين نص ساعة.",
      "note": "‏to be honest = بصراحة، بتتقال قبل كلام صريح."
     },
     {
      "sp": "Sayed",
      "en": "That's on us. The chicken will be out in ten minutes.",
      "ar": "الغلط علينا. الفراخ هتطلع في عشر دقايق.",
      "note": "‏That's on us = الغلط علينا وعلى حسابنا."
     }
    ]
   },
   {
    "title": "بعد الاعتذار",
    "sentences": [
     {
      "sp": "Wael",
      "en": "I'd rather not wait another ten.",
      "ar": "أنا مش عايز أستنى عشر دقايق كمان.",
      "note": "‏I'd rather not = أفضل ما، رفض مؤدب."
     },
     {
      "sp": "Sayed",
      "en": "I understand. Something while you wait? On the house.",
      "ar": "فاهمك. حاجة تستناها؟ على حساب المطعم.",
      "note": "‏On the house = على حساب المطعم، ببلاش."
     },
     {
      "sp": "Wael",
      "en": "A soup would go down well.",
      "ar": "شوربة تبقى حلوة.",
      "note": "‏go down well = تبقى مستساغة، تعبير بريطاني."
     },
     {
      "sp": "Sayed",
      "en": "Coming right up. And I'll take the fish off the bill.",
      "ar": "حاضر. وهشيل السمك من الفاتورة.",
      "note": "‏take it off the bill = أشيله من الفاتورة."
     },
     {
      "sp": "Wael",
      "en": "That's fair. Thanks for sorting it out.",
      "ar": "ده عدل. شكرًا إنك ظبطتها.",
      "note": "ده عدل. شكرًا إنك ظبطتها.",
      "note": ""
     },
     {
      "sp": "Sayed",
      "en": "It's the least I can do.",
      "ar": "ده أقل واجب.",
      "note": "‏It's the least I can do = ده أقل واجب، رد مؤدب على الشكر."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "mix-up",
    "ar": "خطأ في الطلب"
   },
   {
    "w": "sort it out",
    "ar": "يصلح الأمر"
   },
   {
    "w": "that's on us",
    "ar": "الخطأ علينا"
   },
   {
    "w": "on the house",
    "ar": "على حساب المطعم"
   },
   {
    "w": "off the bill",
    "ar": "من الفاتورة"
   },
   {
    "w": "to be honest",
    "ar": "بصراحة"
   },
   {
    "w": "I'd rather not",
    "ar": "أفضّل ألا"
   },
   {
    "w": "it's the least I can do",
    "ar": "هذا أقل ما أفعله"
   },
   {
    "w": "soup",
    "ar": "حساء"
   },
   {
    "w": "fish",
    "ar": "سمك"
   },
   {
    "w": "chicken",
    "ar": "دجاج"
   }
  ],
  "gloss": {
   "mix-up": "خطأ في الطلب",
   "sort it out": "يصلح الأمر",
   "that's on us": "الخطأ علينا",
   "on the house": "على حساب المطعم",
   "off the bill": "من الفاتورة",
   "to be honest": "بصراحة",
   "i'd rather not": "أفضّل ألا",
   "it's the least i can do": "هذا أقل ما أفعله",
   "soup": "حساء",
   "fish": "سمك",
   "chicken": "دجاج"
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
  "titleAr": "عند الطبيب",
  "speakers": [
   "Amr",
   "Hassan"
  ],
  "tip": "لاحظ أن الطبيب لا يقول «لماذا أنت متعب»، بل يقول What brings you in today؟ وهذا أسلوب طبيب محترم.",
  "chapters": [
   {
    "title": "في العيادة",
    "sentences": [
     {
      "sp": "Hassan",
      "en": "Come in, have a seat. What brings you in today?",
      "ar": "اتفضل، اقعد. جاي النهاردة ليه؟",
      "note": "‏What brings you in = جاي ليه، سؤال دكتور ودود."
     },
     {
      "sp": "Amr",
      "en": "I've had this pain in my side for about a week. It comes and goes.",
      "ar": "عندي وجع في جنبي بقاله حوالي أسبوع. بييجي ويروح.",
      "note": "‏comes and goes = بييجي ويروح، مش مستمر."
     },
     {
      "sp": "Hassan",
      "en": "Any other symptoms? Fever, nausea?",
      "ar": "في أعراض تانية؟ سخونية، غثيان؟",
      "note": "في أعراض تانية؟ سخونية، غثيان؟",
      "note": ""
     },
     {
      "sp": "Amr",
      "en": "A bit of nausea after eating, but nothing major.",
      "ar": "غثيان خفيف بعد الأكل، بس مش حاجة كبيرة.",
      "note": "‏nothing major = مش حاجة كبيرة أو خطيرة."
     },
     {
      "sp": "Hassan",
      "en": "I'd like to run a couple of tests, just to rule things out.",
      "ar": "عايز أعمل تحليلين، بس عشان نستبعد الاحتمالات.",
      "note": "‏rule things out = نستبعد الاحتمالات."
     },
     {
      "sp": "Amr",
      "en": "Do I need to fast before the blood test?",
      "ar": "لازم أصوم قبل تحليل الدم؟",
      "note": "‏fast = أصوم عن الأكل."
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
      "note": "‏cut down on = أقلل من."
     },
     {
      "sp": "Amr",
      "en": "That'll be the hard part.",
      "ar": "ده هيبقى الجزء الصعب.",
      "note": "ده هيبقى الجزء الصعب.",
      "note": ""
     },
     {
      "sp": "Hassan",
      "en": "You'll live.",
      "ar": "هتعيش.",
      "note": "‏You'll live = مش هتموت من كده، هزار خفيف يطمن."
     },
     {
      "sp": "Amr",
      "en": "When will the results be back?",
      "ar": "النتايج بتطلع إمتى؟",
      "note": "‏be back = ترجع وتطلع."
     },
     {
      "sp": "Hassan",
      "en": "Within two days. If it gets worse, don't wait, come straight in.",
      "ar": "في خلال يومين. ولو الموضوع ساء، ما تستناش، تعالى على طول.",
      "note": "‏come straight in = تعالى على طول من غير ميعاد."
     },
     {
      "sp": "Amr",
      "en": "Fair enough. Thanks, doctor.",
      "ar": "تمام. شكرًا يا دكتور.",
      "note": "‏Fair enough = كلام معقول."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "comes and goes",
    "ar": "يأتي ويذهب"
   },
   {
    "w": "nothing major",
    "ar": "لا شيء كبير"
   },
   {
    "w": "rule things out",
    "ar": "يستبعد الاحتمالات"
   },
   {
    "w": "cut down on",
    "ar": "يقلّل من"
   },
   {
    "w": "fair enough",
    "ar": "كلام منصف"
   },
   {
    "w": "What brings you in today?",
    "ar": "ما الذي جاء بك اليوم؟"
   },
   {
    "w": "blood test",
    "ar": "تحليل دم"
   },
   {
    "w": "come straight in",
    "ar": "تعال فوراً"
   },
   {
    "w": "symptoms",
    "ar": "أعراض"
   },
   {
    "w": "fever",
    "ar": "حرارة"
   },
   {
    "w": "nausea",
    "ar": "غثيان"
   },
   {
    "w": "pain",
    "ar": "ألم"
   }
  ],
  "gloss": {
   "comes and goes": "يأتي ويذهب",
   "nothing major": "لا شيء كبير",
   "rule out": "يستبعد",
   "cut down on": "يقلّل من",
   "fair enough": "كلام منصف",
   "what brings you in today": "ما الذي جاء بك اليوم؟",
   "blood test": "تحليل دم",
   "come straight in": "تعال فوراً",
   "symptoms": "أعراض",
   "fever": "حرارة",
   "nausea": "غثيان",
   "pain": "ألم"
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
  "titleAr": "مكالمة فيديو مع صديق في الخارج",
  "speakers": [
   "Ziad",
   "Tamer"
  ],
  "tip": "في C1 تكون السخرية ودودة: gone native / rosy / not all it's cracked up to be. الكلام غير حرفي، فانتبه إلى النبرة.",
  "chapters": [
   {
    "title": "أول المكالمة",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Tamer! You're a sight for sore eyes. How long's it been?",
      "ar": "يا تامر! وحشتني. بقالنا قد إيه؟",
      "note": "‏a sight for sore eyes = منظر يفرح القلب، بتتقال لمن وحشنا."
     },
     {
      "sp": "Tamer",
      "en": "Two years, give or take. You haven't changed a bit.",
      "ar": "سنتين، تقريبًا. إنت ما اتغيرتش ولا حاجة.",
      "note": "‏give or take = تقريبًا. وnot a bit = ولا شوية."
     },
     {
      "sp": "Ziad",
      "en": "You have. That accent's gone native.",
      "ar": "إنت اتغيرت. اللهجة بقت هناك.",
      "note": "‏gone native = اندمج وبقى كأنه منهم، سخرية خفيفة."
     },
     {
      "sp": "Tamer",
      "en": "Ha! Everyone says that. Honestly, I still dream in Arabic.",
      "ar": "ها! كله بيقول كده. بصراحة، لسه بحلم بالعربي.",
      "note": "ها! كله بيقول كده. بصراحة، لسه بحلم بالعربي.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "Do you miss home, or is it all rosy over there?",
      "ar": "بتوحشك البلد، ولا كل حاجة هناك وردي؟",
      "note": "‏rosy = وردي وحلو من غير مشاكل، سخرية خفيفة."
     },
     {
      "sp": "Tamer",
      "en": "It's not all it's cracked up to be, if I'm honest.",
      "ar": "مش زي ما بيقولوا، بصراحة.",
      "note": "‏not all it's cracked up to be = مش زي ما بيقولوا عنه."
     }
    ]
   },
   {
    "title": "الكلام الجد",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Go on, spill. What's the catch?",
      "ar": "يلا، احكي. المشكلة فين؟",
      "note": "‏spill = احكي واتكلم. وWhat's the catch؟ = المشكلة المخفية فين؟"
     },
     {
      "sp": "Tamer",
      "en": "The money's good, but the hours are brutal. I'm run off my feet.",
      "ar": "الفلوس حلوة، بس الساعات قاسية. مش لاحق على نفسي.",
      "note": "‏brutal = قاسية. وrun off my feet = مش لاحق، مشغول جدًا."
     },
     {
      "sp": "Ziad",
      "en": "That's the price of it, I suppose. Are you coming back at all?",
      "ar": "ده تمنها على ما أظن. ناوي ترجع أصلاً؟",
      "note": "‏that's the price of it = ده تمنها."
     },
     {
      "sp": "Tamer",
      "en": "In the summer, God willing. I've got it pencilled in.",
      "ar": "في الصيف إن شاء الله. حاططها في الحساب.",
      "note": "‏pencilled in = محددة مبدئيًا، ممكن تتغير."
     },
     {
      "sp": "Ziad",
      "en": "Then we're doing a proper sit-down. My treat.",
      "ar": "يبقى هنقعد قعدة محترمة. على حسابي.",
      "note": "‏a sit-down = قعدة ولقاء. وMy treat = على حسابي."
     },
     {
      "sp": "Tamer",
      "en": "You're on. Don't let me down.",
      "ar": "اتفقنا. ما تخيّبش أملي.",
      "note": "‏You're on = اتفقنا. وlet me down = تخيّب أملي."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "a sight for sore eyes",
    "ar": "منظر يفرّح القلب"
   },
   {
    "w": "gone native",
    "ar": "صار كأنه منهم"
   },
   {
    "w": "rosy",
    "ar": "وردي"
   },
   {
    "w": "cracked up to be",
    "ar": "كما يُقال عنه"
   },
   {
    "w": "spill",
    "ar": "احكِ"
   },
   {
    "w": "run off my feet",
    "ar": "لا ألحق بنفسي"
   },
   {
    "w": "my treat",
    "ar": "على حسابي"
   },
   {
    "w": "haven't changed a bit",
    "ar": "لم تتغيّر قيد أنملة"
   },
   {
    "w": "pencilled in",
    "ar": "محدّد مبدئياً"
   },
   {
    "w": "don't let me down",
    "ar": "لا تخيّب أملي"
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
   "gone native": "صار كأنه منهم",
   "rosy": "وردي",
   "cracked up to be": "كما يُقال عنه",
   "spill": "احكِ",
   "run off my feet": "لا ألحق بنفسي",
   "my treat": "على حسابي",
   "changed a bit": "يتغيّر كثيراً",
   "pencilled in": "محدّد مبدئياً",
   "don't let me down": "لا تخيّب أملي",
   "accent": "لكنة",
   "miss": "يشتاق",
   "a sight for sore eyes": "منظر يفرّح القلب"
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
  "titleAr": "طلب زيادة في الراتب",
  "speakers": [
   "Ehab",
   "Bassem"
  ],
  "tip": "الطلب المحترم لا يقول «أريد زيادة»: I'm not asking for the moon / in line with the market / off the record. لاحظ التلطيف.",
  "chapters": [
   {
    "title": "في المكتب",
    "sentences": [
     {
      "sp": "Ehab",
      "en": "Thanks for making time. I wanted to talk about my package.",
      "ar": "شكرًا إنك خصصت وقت. عايز أتكلم عن راتبي والمزايا.",
      "note": "‏package = الراتب والمزايا مع بعض."
     },
     {
      "sp": "Bassem",
      "en": "Go on.",
      "ar": "اتفضل.",
      "note": "اتفضل.",
      "note": ""
     },
     {
      "sp": "Ehab",
      "en": "I'll get straight to the point. I'm doing two jobs and I'm paid for one.",
      "ar": "هخش في الموضوع على طول. أنا بعمل شغل وظيفتين وباخد راتب واحدة.",
      "note": "‏get straight to the point = أدخل في الموضوع على طول."
     },
     {
      "sp": "Bassem",
      "en": "That's a fair point, but budgets are tight this quarter.",
      "ar": "دي نقطة عادلة، بس الميزانية ضيقة الربع ده.",
      "note": "‏budgets are tight = الميزانية مضغوطة."
     },
     {
      "sp": "Ehab",
      "en": "I appreciate that. I'm not asking for the moon, just to be in line with the market.",
      "ar": "مقدّر ده. أنا مش بطلب المستحيل، بس أكون زي السوق.",
      "note": "‏asking for the moon = بطلب المستحيل. وin line with the market = زي السوق."
     },
     {
      "sp": "Bassem",
      "en": "What figure did you have in mind?",
      "ar": "في دماغك رقم إيه؟",
      "note": "في دماغك رقم إيه؟",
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
      "note": "‏in writing = مكتوب. وreview = تقييم."
     },
     {
      "sp": "Bassem",
      "en": "That's a big ask in the current climate.",
      "ar": "ده طلب كبير في الظروف الحالية.",
      "note": "‏a big ask = طلب كبير. وthe current climate = الظروف الحالية."
     },
     {
      "sp": "Ehab",
      "en": "It is. But replacing me would cost more than that.",
      "ar": "أيوه. بس بديلي هيكلف أكتر من كده.",
      "note": "أيوه. بس بديلي هيكلف أكتر من كده.",
      "note": ""
     },
     {
      "sp": "Bassem",
      "en": "You're not wrong. Let me put it to the board and see where we land.",
      "ar": "معاك حق. خليني أعرضها على المجلس ونشوف نوصل لفين.",
      "note": "‏put it to the board = أعرضها على الإدارة. وwhere we land = نوصل لفين."
     },
     {
      "sp": "Ehab",
      "en": "I'd rather have an answer by Friday than a promise.",
      "ar": "أنا عايز جواب الجمعة، مش وعد.",
      "note": "‏I'd rather have X than Y = أفضل X عن Y."
     },
     {
      "sp": "Bassem",
      "en": "You'll have one. And off the record, you've got a strong case.",
      "ar": "هتاخد جواب. وبينّا، موقفك قوي.",
      "note": "‏off the record = بينا وبينك وغير رسمي. وa strong case = موقف قوي."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "package",
    "ar": "الراتب والمزايا"
   },
   {
    "w": "straight to the point",
    "ar": "مباشرة إلى الموضوع"
   },
   {
    "w": "asking for the moon",
    "ar": "أطلب المستحيل"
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
    "ar": "بيننا"
   },
   {
    "w": "in line with the market",
    "ar": "بحسب السوق"
   },
   {
    "w": "make time",
    "ar": "يفضي وقتاً"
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
   "package": "الراتب والمزايا",
   "straight to the point": "مباشرة إلى الموضوع",
   "asking for the moon": "أطلب المستحيل",
   "in writing": "مكتوب",
   "a big ask": "طلب كبير",
   "off the record": "بيننا",
   "in line with the market": "بحسب السوق",
   "making time": "إفضاء وقت",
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
  "titleAr": "تسليم العمل",
  "speakers": [
   "Hossam",
   "Emad"
  ],
  "tip": "C2 هنا سخرية سوداء: well-oiled machine / held together with tape / keep your CV warm. معانيها كلها عكس كلامها.",
  "chapters": [
   {
    "title": "في المكتب",
    "sentences": [
     {
      "sp": "Emad",
      "en": "So what am I actually walking into?",
      "ar": "طيب أنا داخل على إيه بالظبط؟",
      "note": "‏walking into = داخل على، اللي هستلمه."
     },
     {
      "sp": "Hossam",
      "en": "Officially? A well-oiled machine.",
      "ar": "رسميًا؟ ماكينة مظبوطة.",
      "note": "‏well-oiled machine = حاجة شغالة بسلاسة، وهنا ساخر."
     },
     {
      "sp": "Emad",
      "en": "And unofficially?",
      "ar": "وغير رسميًا؟",
      "note": "وغير رسميًا؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "It's held together with tape and good intentions.",
      "ar": "متماسكة بشريط لاصق ونوايا حسنة.",
      "note": "‏held together with tape = متماسكة بصعوبة."
     },
     {
      "sp": "Emad",
      "en": "Great. And the boss?",
      "ar": "عظيم. والمدير؟",
      "note": "عظيم. والمدير؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "He's a big fan of quick wins that nobody's costed.",
      "ar": "بيحب أوي المكاسب السريعة اللي محدش حسب تكلفتها.",
      "note": "‏a big fan of = بيحب جدًا، سخرية. وquick wins = مكاسب سريعة. وcosted = محسوبة."
     }
    ]
   },
   {
    "title": "نصيحة الوداع",
    "sentences": [
     {
      "sp": "Emad",
      "en": "So I should nod and get on with it.",
      "ar": "يبقى أهز راسي وأكمل شغلي.",
      "note": "‏nod and get on with it = وافق وكمّل من غير نقاش."
     },
     {
      "sp": "Hossam",
      "en": "Nod, smile, and keep your CV warm.",
      "ar": "اهز راسك، ابتسم، وخلي الـCV بتاعك سخن.",
      "note": "‏keep your CV warm = خلي نفسك جاهز تسيب الشغل، سخرية."
     },
     {
      "sp": "Emad",
      "en": "That bad?",
      "ar": "للدّرجة دي؟",
      "note": "للدّرجة دي؟",
      "note": ""
     },
     {
      "sp": "Hossam",
      "en": "Let's say I'm not leaving for the weather.",
      "ar": "خلينا نقول إني مش ماشي عشان الجو.",
      "note": "‏I'm not leaving for the weather = مش ماشي عشان حاجة تافهة، تهكم."
     },
     {
      "sp": "Emad",
      "en": "Noted. Anything else I should know?",
      "ar": "فهمت. حاجة تانية أعرفها؟",
      "note": "‏Noted = فهمت وسجلت."
     },
     {
      "sp": "Hossam",
      "en": "Read every email twice. He says one thing and means another.",
      "ar": "اقرا كل إيميل مرتين. بيقول حاجة ويقصد حاجة تانية.",
      "note": "‏says one thing and means another = بيقول حاجة ويقصد العكس."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "well-oiled machine",
    "ar": "آلة تعمل بسلاسة"
   },
   {
    "w": "held together with tape",
    "ar": "متماسكة بشريط لاصق"
   },
   {
    "w": "quick wins",
    "ar": "مكاسب سريعة"
   },
   {
    "w": "keep your CV warm",
    "ar": "أبقِ سيرتك حاضرة"
   },
   {
    "w": "noted",
    "ar": "فهمت"
   },
   {
    "w": "a big fan of",
    "ar": "معجب بـ"
   },
   {
    "w": "get on with it",
    "ar": "يكمل عمله"
   },
   {
    "w": "say one thing and mean another",
    "ar": "يقول شيئاً ويعني آخر"
   },
   {
    "w": "officially",
    "ar": "رسمياً"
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
   "well-oiled machine": "آلة تعمل بسلاسة",
   "held together with tape": "متماسكة بشريط لاصق",
   "quick wins": "مكاسب سريعة",
   "keep your CV warm": "أبقِ سيرتك حاضرة",
   "noted": "فهمت",
   "a big fan of": "معجب بـ",
   "get on with it": "يكمل عمله",
   "says one thing and means another": "يقول شيئاً ويعني آخر",
   "officially": "رسمياً",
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
  "tip": "C2 ليست كلمات صعبة، بل إيقاع وسخرية: funny, that / doesn't add up / call it even. كل جملة قصيرة ومسمومة قليلاً.",
  "chapters": [
   {
    "title": "في الورشة",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "So the bill's double what you quoted me.",
      "ar": "الفاتورة ضعف اللي قلتلي عليه.",
      "note": "‏quoted me = قدّر لي السعر قبل الشغل."
     },
     {
      "sp": "Abdo",
      "en": "Parts went up. Nothing I can do about that.",
      "ar": "قطع الغيار غليت. مش بإيدي حاجة.",
      "note": "قطع الغيار غليت. مش بإيدي حاجة.",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "Funny, that. The parts went up the same day the job got done.",
      "ar": "غريبة دي. القطع غليت نفس اليوم اللي خلص فيه الشغل.",
      "note": "‏Funny, that = غريبة دي، ساخر."
     },
     {
      "sp": "Abdo",
      "en": "You calling me a liar?",
      "ar": "بتقول عليّا كداب؟",
      "note": "‏calling me a liar = بتتهمني بالكذب."
     },
     {
      "sp": "Sherif",
      "en": "I'm saying the invoice doesn't add up.",
      "ar": "بقول إن الفاتورة مش مظبوطة.",
      "note": "‏doesn't add up = مش منطقية ومش مظبوطة."
     },
     {
      "sp": "Abdo",
      "en": "Look, I did the work. You saw the old pump.",
      "ar": "بص، أنا عملت الشغل. شفت الطرمبة القديمة.",
      "note": "بص، أنا عملت الشغل. شفت الطرمبة القديمة.",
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
      "note": "شفت كرتونة. مشفتش اللي طلع منها.",
      "note": ""
     },
     {
      "sp": "Abdo",
      "en": "So what do you want me to do?",
      "ar": "عايزني أعمل إيه يعني؟",
      "note": "عايزني أعمل إيه يعني؟",
      "note": ""
     },
     {
      "sp": "Sherif",
      "en": "Knock off the labour, and we'll call it even.",
      "ar": "شيل أجرة الإيد، ونبقى خالصين.",
      "note": "‏knock off = أشيل وأخصم. وcall it even = نعتبرها خلصت بالتساوي."
     },
     {
      "sp": "Abdo",
      "en": "I can't do that. I've got a business to run.",
      "ar": "ما ينفعش. عندي ورشة بشغّلها.",
      "note": "‏a business to run = عندي ورشة بشغّلها."
     },
     {
      "sp": "Sherif",
      "en": "And I've got a car that'll be back here next month if you're lucky.",
      "ar": "وأنا عندي عربية هترجع هنا الشهر الجاي لو حظك حلو.",
      "note": "‏if you're lucky = لو حظك حلو، تهديد ملطّف ساخر."
     },
     {
      "sp": "Abdo",
      "en": "Fine. Labour's off. But don't come crying to me when it goes again.",
      "ar": "ماشي. أجرة الإيد اتشالت. بس ما تيجيش تعيّط لي لو باظت تاني.",
      "note": "‏don't come crying to me = ما تيجيش تعيّط لي، ساخر."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "quoted me",
    "ar": "قدّر لي السعر"
   },
   {
    "w": "funny, that",
    "ar": "غريب هذا"
   },
   {
    "w": "doesn't add up",
    "ar": "لا تتّسق"
   },
   {
    "w": "knock off",
    "ar": "احذف"
   },
   {
    "w": "call it even",
    "ar": "نكون خالصين"
   },
   {
    "w": "come crying",
    "ar": "تأتي شاكياً"
   },
   {
    "w": "a business to run",
    "ar": "عمل أديره"
   },
   {
    "w": "call me a liar",
    "ar": "تقول إنني كاذب"
   },
   {
    "w": "if you're lucky",
    "ar": "إن حالفك الحظ"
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
    "ar": "أجرة العمل"
   }
  ],
  "gloss": {
   "quoted me": "قدّر لي السعر",
   "funny, that": "غريب هذا",
   "doesn't add up": "لا تتّسق",
   "knock off": "احذف",
   "call it even": "نكون خالصين",
   "come crying": "تأتي شاكياً",
   "a business to run": "عمل أديره",
   "calling me a liar": "تقول إنني كاذب",
   "if you're lucky": "إن حالفك الحظ",
   "parts": "قطع غيار",
   "invoice": "فاتورة",
   "labour": "أجرة العمل"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 20
 }
]
/* ---- دمج الباكدج في التطبيق الحالي (لو STORIES موجود) ---- */
;(function () {
  var i, j, at;
  if (typeof STORIES !== "undefined") {
    /* القصص بتتحط في stories-meta.js كبيانات مختصرة قبل ما الملف ده يتحمّل.
       زمان كنا بنعمل push على طول، فكل حوار من الـ26 كان بيبقى له مدخلين
       بنفس الـid (262 مدخل لـ236 قصة) والأعداد في الهيدر تطلع غلط.
       دلوقتي بنستبدل المدخل المختصر في مكانه، فالعدد الحقيقي = عدد الـids. */
    for (i = 0; i < STREET.length; i++) {
      at = -1;
      for (j = 0; j < STORIES.length; j++) {
        if (STORIES[j] && STORIES[j].id === STREET[i].id) { at = j; }
      }
      if (at > -1) { STORIES[at] = STREET[i]; } else { STORIES.push(STREET[i]); }
    }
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
