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
    "title": "الفصل الأول · قهوة لو سمحت",
    "sentences": [
     {
      "en": "Salem is tired and wants coffee.",
      "ar": "سالم تعبان وعايز قهوة.",
      "p": 1
     },
     {
      "en": "He goes into a small cafe near the station.",
      "ar": "دخل قهوة صغيرة جنب المحطة."
     },
     {
      "en": "The cafe is warm.",
      "ar": "القهوة دافية."
     },
     {
      "en": "A waiter comes to his table.",
      "ar": "جرسون جه لترابيزته."
     },
     {
      "en": "“Hello! What do you want?” the waiter asks.",
      "ar": "«أهلاً! تحب إيه؟» الجرسون سأل.",
      "sp": "Waiter"
     },
     {
      "en": "“A coffee, please,” Salem says.",
      "ar": "«قهوة لو سمحت»، سالم قال.",
      "sp": "Salem"
     },
     {
      "en": "“With milk or with no milk?”",
      "ar": "«بلبن ولا من غير لبن؟»",
      "sp": "Waiter"
     },
     {
      "en": "“With milk, and a little sugar, please.”",
      "ar": "«بلبن، وشوية سكر صغيرين لو سمحت.»",
      "sp": "Salem"
     }
    ],
    "predict": {
     "q": "القهوة هتيجي بسرعة ولا هتتأخر؟",
     "options": [
      "It comes soon.",
      "Salem waits an hour.",
      "There is no coffee."
     ],
     "answer": 0
    }
   },
   {
    "title": "الفصل الثاني · أول رشفة",
    "sentences": [
     {
      "en": "Soon the coffee is on the table.",
      "ar": "بعد شوية القهوة بقت على الترابيزة.",
      "p": 1
     },
     {
      "en": "The coffee is hot, and Salem drinks it.",
      "ar": "القهوة سخنة، وسالم شربها."
     },
     {
      "en": "Now he feels better, and he looks out of the window.",
      "ar": "دلوقتي حس إنه أحسن، وبص من الشباك."
     },
     {
      "en": "“How much is it?” Salem asks the waiter.",
      "ar": "«بكام دي؟» سالم سأل الجرسون.",
      "sp": "Salem"
     },
     {
      "en": "“Twenty money, please,” the waiter says.",
      "ar": "«عشرين جنيه لو سمحت»، الجرسون قال.",
      "sp": "Waiter"
     },
     {
      "en": "Salem pays and wants this cafe again.",
      "ar": "سالم دفع وعايز ييجي القهوة دي تاني."
     },
     {
      "en": "“Thank you. The coffee is very good.”",
      "ar": "«شكرًا. القهوة حلوة أوي.»",
      "sp": "Salem"
     }
    ],
    "predict": null
   }
  ],
  "key": [
   {
    "w": "coffee",
    "ar": "قهوة"
   },
   {
    "w": "cafe",
    "ar": "قهوة / كافيه"
   },
   {
    "w": "milk",
    "ar": "لبن"
   },
   {
    "w": "waiter",
    "ar": "جرسون"
   },
   {
    "w": "want",
    "ar": "عايز"
   },
   {
    "w": "please",
    "ar": "لو سمحت"
   }
  ],
  "gloss": {
   "and": "و",
   "comes": "بتيجي",
   "on": "على",
   "to": "لـ / إلى",
   "the": "أداة تعريف (الـ)",
   "table": "ترابيزة",
   "sugar": "سكر",
   "this": "ده",
   "he": "هو",
   "or": "أو",
   "want": "عايز",
   "into": "جوّه / إلى",
   "tired": "تعبان",
   "hot": "سخن",
   "coffee": "قهوة",
   "waiter": "جرسون",
   "thank": "يشكر",
   "out": "برا",
   "money": "فلوس",
   "near": "قريب",
   "good": "كويس",
   "much": "كثير (لغير المعدود)",
   "of": "من / بتاع",
   "very": "جدا",
   "with": "مع",
   "please": "لو سمحت",
   "a": "أداة نكرة (واحد)",
   "what": "إيه",
   "looks": "بتدور / بتبص",
   "do": "يعمل",
   "now": "دلوقتي",
   "little": "صغير / شوية",
   "it": "هو / هي (لغير العاقل)",
   "no": "لا",
   "twenty": "عشرين",
   "his": "بتاعه",
   "again": "تاني",
   "how": "إزاي",
   "you": "أنت",
   "hello": "أهلاً",
   "goes": "تروح",
   "station": "محطة",
   "warm": "دافي",
   "window": "شباك",
   "small": "صغير",
   "soon": "قريب",
   "milk": "لبن",
   "better": "أحسن",
   "cafe": "قهوة / كافيه"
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
      "note": ""
     },
     {
      "sp": "Driver",
      "en": "Right. Twenty minutes with this traffic.",
      "ar": "تمام. عشرين دقيقة بالزحمة دي.",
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
      "note": ""
     },
     {
      "sp": "Fikry",
      "en": "It'll get fixed. These things take time.",
      "ar": "هيتصلح. الحاجات دي بتاخد وقت.",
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
  "tip": "في المقابلة B2 الكلام مؤدب لكنه دقيق: frankly / whereas / presumably / eventually. بيع نفسك بأمثلة، مش بشعارات: hands-on experience / hard calls / short-staffed.",
  "chapters": [
   {
    "title": "أول المقابلة",
    "sentences": [
     {
      "sp": "Mark",
      "en": "Thanks for coming in. Did you find us okay, or was the traffic as bad as it looked?",
      "ar": "شكرًا إنك جيت. لقيت المكان بسهولة، ولا الزحمة كانت وحشة زي ما بانت؟",
      "note": "Did you find us okay؟ = لقيت المكان بسهولة؟، مجاملة قبل المقابلة."
     },
     {
      "sp": "Salem",
      "en": "Yes, no trouble at all. The directions were clear, although the last street was apparently closed.",
      "ar": "أيوه، ولا أي مشكلة. الطريق كان واضح، مع إن آخر شارع كان مقفول على ما يبدو.",
      "note": "no trouble at all = ولا أي مشكلة. وapparently = على ما يبدو."
     },
     {
      "sp": "Mark",
      "en": "Good. Tell me a bit about what you're doing now, and where the responsibility actually sits.",
      "ar": "كويس. احكيلي شوية عن اللي بتعمله دلوقتي، والمسؤولية فعليًا عند مين.",
      "note": "responsibility = مسؤولية."
     },
     {
      "sp": "Salem",
      "en": "I'm in charge of a small support team. I've been there three years, and eventually the work became routine.",
      "ar": "أنا مسؤول عن فريق دعم صغير. بقالي تلات سنين هناك، وفي النهاية الشغل بقى روتيني.",
      "note": "eventually = في النهاية / مع الوقت."
     },
     {
      "sp": "Mark",
      "en": "And why are you looking to move on, rather than waiting for a promotion where you are?",
      "ar": "وليه عايز تنقل، بدل ما تستنى ترقية عندك؟",
      "note": "move on = تنتقل لمكان تاني، يعني تسيب الشغل. وpromotion = ترقية."
     },
     {
      "sp": "Salem",
      "en": "Frankly, I've taken it about as far as I can there. I need a bigger challenge, whereas here the role keeps growing.",
      "ar": "بصراحة، وصلت لآخر اللي أقدر أوصله هناك. محتاج تحدي أكبر، في حين إن الوظيفة هنا بتكبر باستمرار.",
      "note": "taken it as far as I can = وصلت لآخر اللي أقدر أوصله هناك. وwhereas = في حين أن."
     }
    ]
   },
   {
    "title": "أسئلة الشغل",
    "sentences": [
     {
      "sp": "Mark",
      "en": "That's fair. What would you bring to this role that we presumably don't already have?",
      "ar": "ده كلام معقول. هتضيف إيه للوظيفة دي إحنا على الأرجح ما عندناش؟",
      "note": "bring to the role = هتضيف إيه، سؤال مقابلات ثابت. وpresumably = على الأرجح."
     },
     {
      "sp": "Salem",
      "en": "Hands-on experience, and I don't shy away from hard calls when the pressure is on.",
      "ar": "خبرة عملية، ومش بهرب من القرارات الصعبة لما الضغط يزيد.",
      "note": "hands-on = عملية بالممارسة. وshy away from = بهرب من. وhard calls = قرارات صعبة. وpressure = ضغط."
     },
     {
      "sp": "Mark",
      "en": "Can you give me an example, preferably one where it didn't go entirely to plan?",
      "ar": "تقدر تديني مثال، ويفضل واحد ما مشيش كله حسب الخطة؟",
      "note": "preferably = ويفضل. وentirely = بالكامل."
     },
     {
      "sp": "Salem",
      "en": "Last year we were short-staffed, so I covered two roles for a month and trained two colleagues meanwhile.",
      "ar": "السنة اللي فاتت كنا ناقصين ناس، فغطيت وظيفتين لمدة شهر ودربت زميلين في نفس الوقت.",
      "note": "short-staffed = ناقصين ناس."
     },
     {
      "sp": "Mark",
      "en": "That's not nothing. We'll be in touch by Friday, once we've compared the shortlist properly.",
      "ar": "ده مش قليل. هنتواصل معاك قبل الجمعة، بعد ما نقارن القائمة المختصرة كويس.",
      "note": "That's not nothing = ده مش قليل، إعجاب. وin touch = على تواصل."
     },
     {
      "sp": "Salem",
      "en": "Thanks for your time. I'll keep an eye on my inbox, and I'm available at short notice if needed.",
      "ar": "شكرًا على وقتك. هتابع الإيميل، وأنا متاح على طول لو احتجتوني.",
      "note": "keep an eye on = أتابع وأبص على. وat short notice = في وقت قصير / فورًا عند الحاجة."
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
    "w": "team",
    "ar": "فريق"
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
   },
   {
    "w": "frankly",
    "ar": "بصراحة"
   },
   {
    "w": "whereas",
    "ar": "بينما / في حين أن"
   },
   {
    "w": "presumably",
    "ar": "على الأرجح"
   },
   {
    "w": "eventually",
    "ar": "في النهاية"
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
   "team": "فريق",
   "shortlist": "القائمة المختصرة",
   "inbox": "صندوق البريد",
   "frankly": "بصراحة",
   "whereas": "بينما / في حين أن",
   "presumably": "على الأرجح",
   "eventually": "في النهاية",
   "apparently": "على ما يبدو",
   "responsibility": "مسؤولية",
   "promotion": "ترقية / ترويج",
   "pressure": "ضغط",
   "preferably": "يُفضّل",
   "entirely": "بالكامل"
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
  "tip": "أهم شيء في C1: الناس لا تقول «أنت مخطئ»، بل تقول I'd flag that أو we might want to revisit. ولاحظ سجل التفاوض: assumptions / criteria / sustainable / acknowledge / uncertainty. النقد مغلّف، وعليك فكّ الغلاف.",
  "chapters": [
   {
    "title": "أول الاجتماع",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "Salem, before we move on, I'd like to flag the timeline, because the assumptions underneath it are doing a lot of work.",
      "ar": "سالم، قبل ما نكمل، عايز أنبّه على الجدول الزمني، لأن الافتراضات اللي تحته شايلة شغل كتير.",
      "note": "flag it = أنبّه عليه، نقد مبطّن مش مباشر. وassumptions = افتراضات."
     },
     {
      "sp": "Salem",
      "en": "Flag it how? If the criteria have changed, I'd rather acknowledge that now than discover it on Friday.",
      "ar": "تنبّه إزاي؟ لو المعايير اتغيرت، أفضل أعترف بده دلوقتي بدل ما أكتشفه يوم الجمعة.",
      "note": "criteria = معايير. وacknowledge = أعترف بـ."
     },
     {
      "sp": "Sherif",
      "en": "With the greatest respect, the numbers don't quite stack up, and the outcome depends on a pace that isn't sustainable.",
      "ar": "بكل احترام، الأرقام مش ماشية تمام، والنتيجة معتمدة على إيقاع مش قابل للاستمرار.",
      "note": "With the greatest respect = بكل احترام، وغالبًا معناها «أنا مختلف معاك خالص». وsustainable = قابل للاستمرار. وoutcome = نتيجة."
     },
     {
      "sp": "Salem",
      "en": "They do if you read the footnote. The uncertainty is there for anyone to check.",
      "ar": "ماشية لو قريت الحاشية. عدم اليقين موجود هناك لأي حد يفحصه.",
      "note": "stack up = تظبط وتبقى منطقية. وuncertainty = عدم يقين. وevaluate = يقيّم."
     },
     {
      "sp": "Sherif",
      "en": "I did. That's precisely why I raised it. A footnote isn't an argument.",
      "ar": "قريتها. وده بالضبط سبب إني فتحت الموضوع. الحاشية مش حجة.",
      "note": "raised it = فتحت الموضوع وطرحته. وprinciple = مبدأ. وnegotiation = تفاوض."
     },
     {
      "sp": "Salem",
      "en": "So what are you saying, exactly? That we drop the whole plan?",
      "ar": "يعني بتقول إيه، بالضبط؟ إننا نسيب الخطة كلها؟",
      "note": "perspective = منظور. وdismiss = نرفض / نصرف النظر. وhesitation = تردد."
     }
    ]
   },
   {
    "title": "بعد النقاش",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "I'm saying we might want to revisit the assumptions. Nothing more. The problem is in the sequence, not the total.",
      "ar": "بقول إننا ممكن نحتاج نراجع الافتراضات. مش أكتر. المشكلة في التسلسل، مش في المجموع.",
      "note": "might want to = ممكن نحتاج، تلطيف للطلب. وrevisit = نراجع. وsignificance = أهمية."
     },
     {
      "sp": "Salem",
      "en": "That's a polite way of saying it's wrong, which is a clever way of saying it.",
      "ar": "دي طريقة مؤدبة تقول بيها إنها غلط، وهي طريقة ذكية تقول بيها كده.",
      "note": "a polite way of saying = طريقة مؤدبة تقول بيها. وpersuasive = مقنع."
     },
     {
      "sp": "Sherif",
      "en": "Let's just say I've seen it go wrong before, in a similar project, with a reluctant team.",
      "ar": "خلينا نقول إني شفتها بتبوظ قبل كده، في مشروع مشابه، مع فريق متردد.",
      "note": "Let's just say = خلينا نقول، تهرّب لطيف من الجواب المباشر. وcomparable = قابل للمقارنة. وreluctant = متردد. وobsolete = منتهي / قديم."
     },
     {
      "sp": "Salem",
      "en": "Fair. Can we park the timeline and come back to it Friday, once we check the figures?",
      "ar": "معقول. نأجّل الجدول ونرجع له الجمعة، بعد ما نفحص الأرقام؟",
      "note": "park something = تأجّله مؤقتًا. وverify = نتحقق."
     },
     {
      "sp": "Sherif",
      "en": "That works for me. But let's not bury our heads in the sand and call the change a strategy.",
      "ar": "ينفع معايا. بس ما ندفنش راسنا في الرمل ونسمي التغيير استراتيجية.",
      "note": "bury our heads in the sand = نتجاهل المشكلة. وamendment = تعديل."
     },
     {
      "sp": "Salem",
      "en": "Agreed. I'll take another look tonight, and acknowledge whatever the numbers say.",
      "ar": "متفقين. هراجعه تاني بالليل، وهعترف بأي حاجة الأرقام بتقولها.",
      "note": "take a look = أبص وأراجع. وacknowledge = أعترف بـ."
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
   },
   {
    "w": "criteria",
    "ar": "معايير"
   },
   {
    "w": "sustainable",
    "ar": "مستدام / قابل للاستمرار"
   },
   {
    "w": "acknowledge",
    "ar": "يعترف بـ"
   }
  ],
  "gloss": {
   "I'd flag it": "كنت سأنبّه إليه",
   "with the greatest respect": "بكل احترام (وأنا أخالفك)",
   "stack up": "تتّسق",
   "revisit": "يراجع من جديد",
   "park it": "أجّله مؤقتاً",
   "heads in the sand": "نتجاهل المشكلة",
   "come back to it": "نعود إليه لاحقاً",
   "a polite way of saying": "طريقة مؤدبة للقول",
   "take another look": "ينظر إليه مرة أخرى",
   "numbers": "أرقام",
   "footnote": "حاشية",
   "assumptions": "افتراضات",
   "timeline": "جدول زمني",
   "stack": "يتّسق / يظبط",
   "criteria": "معايير",
   "sustainable": "مستدام / قابل للاستمرار",
   "acknowledge": "يعترف بـ",
   "outcome": "نتيجة",
   "uncertainty": "عدم يقين",
   "sequence": "تسلسل",
   "reluctant": "متردد"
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
  "tip": "C2 هنا سخرية ومقاطعة وردود قصيرة، مع كلمات دقيقة زي cynical وdubious وreckless. No way was that a penalty / Come off it / Dream on.",
  "chapters": [
   {
    "title": "على القهوة",
    "sentences": [
     {
      "sp": "Salem",
      "en": "No way was that a penalty — the ref was conned by an utterly cynical dive.",
      "ar": "مستحيل تكون ركلة جزاء — الحكم اتخدع بتمثيلية سقوط ساخرة تمامًا.",
      "note": "‏No way was that = مستحيل تكون. وcynical dive = سقوط تمثيلي مقصود لخداع الحكم."
     },
     {
      "sp": "Hassan",
      "en": "Come off it, he went down like he'd been shot, albeit with rather dramatic timing.",
      "ar": "بلاش كلام، وقع كأنه اتضرب برصاصة، ولو بتوقيت مسرحي شوية.",
      "note": "‏Come off it = بلاش كلام. وalbeit = وإن كان."
     },
     {
      "sp": "Salem",
      "en": "He was clipped, however marginally, so you can't blame him for making the most of it.",
      "ar": "كان فيه لمسة، ولو هامشية، فما تلومهوش إنه استغلها.",
      "note": "‏clipped = اتلمس لمسة خفيفة. وmarginally = بشكل هامشي بسيط."
     },
     {
      "sp": "Hassan",
      "en": "Making the most of it? He was rolling about for five minutes, and frankly the game's gone soft and faintly ridiculous.",
      "ar": "استغلها؟ قعد يتقلب على الأرض خمس دقايق، وبصراحة الكورة بقت ناعمة وسخيفة شوية.",
      "note": "‏rolling about = بيتقلب على الأرض. وgone soft = بقت ناعمة سهلة."
     }
    ]
   },
   {
    "title": "بعد الماتش",
    "sentences": [
     {
      "sp": "Salem",
      "en": "Soft? You're just bitter because you lost, and the grudge is showing.",
      "ar": "ناعمة؟ إنت بس متنرفز عشان خسرت، والضغينة باينة.",
      "note": "‏bitter = متنرفز من الخسارة. وgrudge = ضغينة."
     },
     {
      "sp": "Hassan",
      "en": "I'm not bitter, I'm realistic — we were robbed, plain and simple, by a dubious decision.",
      "ar": "أنا مش متنرفز، أنا واقعي — اتسرقنا، ببساطة ووضوح، بقرار مشكوك فيه.",
      "note": "‏We were robbed = اتسرق مننا الماتش. وdubious = مشكوك فيه."
     },
     {
      "sp": "Salem",
      "en": "Robbed? You had one shot on target, just one, and the statistics are hardly ambiguous.",
      "ar": "اتسرقتوا؟ كان عندك تسديدة واحدة على المرمى، واحدة بس، والإحصائيات مش غامضة خالص.",
      "note": "‏one shot on target = تسديدة واحدة على المرمى. وambiguous = غامض."
     },
     {
      "sp": "Hassan",
      "en": "And your lot were hanging on at the end, desperate and increasingly reckless in defence.",
      "ar": "وفريقك كان بيتشبّت في الآخر، يائس ومتهور أكتر وأكتر في الدفاع.",
      "note": "‏your lot = فريقك. وhanging on = متمسك بصعوبة. وreckless = متهور."
     },
     {
      "sp": "Salem",
      "en": "Hanging on? We were cruising, albeit with the occasional moment of panic.",
      "ar": "بيتشبّت؟ إحنا كنا ماشيين مرتاحين، ولو مع لحظة ذعر كل فترة.",
      "note": "‏cruising = ماشيين مرتاحين. وoccasional = من حين لآخر."
     },
     {
      "sp": "Hassan",
      "en": "Whatever, next week we'll stuff you at home, and I intend to enjoy every second of it.",
      "ar": "مهما كان، الأسبوع الجاي هنغرقكم على ملعبكم، وناوي أستمتع بكل ثانية فيه.",
      "note": "‏stuff you = نغرقكم بالأهداف. وat home = على ملعبكم."
     },
     {
      "sp": "Salem",
      "en": "Dream on — that optimism is touching, if completely misplaced.",
      "ar": "احلم — التفاؤل ده مؤثر، وإن كان في غير محله تمامًا.",
      "note": "‏Dream on = احلم، رد ساخر. وoptimism = تفاؤل. وmisplaced = في غير محله."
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
   },
   {
    "w": "cynical",
    "ar": "ساخر شكّاك"
   },
   {
    "w": "dubious",
    "ar": "مشكوك فيه"
   },
   {
    "w": "reckless",
    "ar": "متهور"
   },
   {
    "w": "optimism",
    "ar": "تفاؤل"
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
   "bitter": "مُرّ من الخسارة",
   "cynical": "شكّاك ساخر",
   "albeit": "وإن كان / ولو",
   "marginally": "بشكل هامشي",
   "grudge": "ضغينة",
   "dubious": "مشكوك فيه",
   "ambiguous": "غامض",
   "reckless": "متهور",
   "optimism": "تفاؤل",
   "misplaced": "في غير محله",
   "utterly": "تمامًا",
   "occasional": "من حين لآخر",
   "conned": "اتخدع",
   "desperate": "يائس",
   "dramatic": "درامي / كبير",
   "faintly": "خافت / يغيب عن الوعي",
   "frankly": "بصراحة",
   "increasingly": "بشكل متزايد",
   "panic": "ذعر",
   "ridiculous": "سخيف",
   "statistics": "إحصاءات",
   "target": "هدف"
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
    "title": "الفصل الأول · عند الكشك",
    "sentences": [
     {
      "en": "Layla walks home after school in the afternoon.",
      "ar": "ليلى ماشية لبيتها بعد المدرسة العصر.",
      "p": 1
     },
     {
      "en": "Her bag is on her back near the kiosk.",
      "ar": "شنطتها على ضهرها وهي جنب الكشك."
     },
     {
      "en": "The kiosk has newspapers, chocolate, and cold water.",
      "ar": "الكشك فيه جرايد وشوكولاتة ومية ساقعة."
     },
     {
      "en": "An old man works at the kiosk every day.",
      "ar": "راجل كبير بيشتغل في الكشك كل يوم."
     },
     {
      "en": "“Hello, Layla!” the man says.",
      "ar": "«أهلاً يا ليلى!» الراجل قال.",
      "sp": "Man"
     },
     {
      "en": "“A newspaper and a chocolate, please.”",
      "ar": "«جريدة وشوكولاتة لو سمحت.»",
      "sp": "Layla"
     },
     {
      "en": "“And water too, please.”",
      "ar": "«ومية كمان لو سمحت.»",
      "sp": "Layla"
     },
     {
      "en": "The man puts it all in a bag.",
      "ar": "الراجل حط كل حاجة في شنطة."
     }
    ],
    "predict": {
     "q": "ليلى معاها فلوس كفاية؟",
     "options": [
      "No, her money is not enough.",
      "Yes, she has a lot.",
      "She pays with a card."
     ],
     "answer": 0
    }
   },
   {
    "title": "الفصل الثاني · فلوس ناقصة",
    "sentences": [
     {
      "en": "Layla opens her bag and looks for her money.",
      "ar": "ليلى فتحت شنطتها ودوّرت على فلوسها.",
      "p": 1
     },
     {
      "en": "She has some money, but the chocolate is expensive.",
      "ar": "معاها شوية فلوس، بس الشوكولاتة غالية."
     },
     {
      "en": "“Sorry,” she says. “No chocolate today.”",
      "ar": "«آسفة»، قالت. «مفيش شوكولاتة النهاردة.»",
      "sp": "Layla"
     },
     {
      "en": "The old man looks at her.",
      "ar": "الراجل الكبير بص عليها."
     },
     {
      "en": "“Take the chocolate,” he says.",
      "ar": "«خدي الشوكولاتة»، قال.",
      "sp": "Man"
     },
     {
      "en": "“You pay me tomorrow, ok?”",
      "ar": "«تدفعيلي بكرة، ماشي؟»",
      "sp": "Man"
     },
     {
      "en": "Layla gives him her money, and he gives her change.",
      "ar": "ليلى ادته فلوسها، وهو ادها الباقي."
     },
     {
      "en": "“Thank you! I pay you tomorrow.”",
      "ar": "«شكرًا! هدفع لك بكرة.»",
      "sp": "Layla"
     },
     {
      "en": "Tomorrow she pays the old man.",
      "ar": "بكرة هتدفع للراجل الكبير.",
      "p": 1
     }
    ],
    "predict": null
   }
  ],
  "key": [
   {
    "w": "kiosk",
    "ar": "كشك"
   },
   {
    "w": "chocolate",
    "ar": "شوكولاتة"
   },
   {
    "w": "money",
    "ar": "فلوس"
   },
   {
    "w": "tomorrow",
    "ar": "بكرة"
   },
   {
    "w": "old",
    "ar": "كبير في السن"
   },
   {
    "w": "bag",
    "ar": "شنطة"
   }
  ],
  "gloss": {
   "on": "على",
   "after": "بعد",
   "afternoon": "بعد الظهر",
   "and": "و",
   "for": "لمدة / عشان",
   "the": "أداة تعريف (الـ)",
   "pay": "يدفع",
   "change": "يغيّر",
   "she": "هي",
   "chocolate": "شوكولاتة",
   "at": "في / على",
   "he": "هو",
   "some": "شوية",
   "him": "ـه / ليه",
   "man": "راجل",
   "tomorrow": "بكرة",
   "ok": "تمام / ماشي",
   "thank": "يشكر",
   "every": "كل",
   "money": "فلوس",
   "near": "قريب",
   "too": "كمان / زيادة",
   "today": "النهاردة",
   "please": "لو سمحت",
   "but": "بس / لكن",
   "a": "أداة نكرة (واحد)",
   "expensive": "غالي",
   "looks": "بتدور / بتبص",
   "in": "في / جوه",
   "old": "كبير في السن",
   "take": "ياخد",
   "it": "هو / هي (لغير العاقل)",
   "home": "بيت",
   "her": "بتاعها",
   "has": "عنده",
   "an": "أداة نكرة (قبل صوت متحرك)",
   "no": "لا",
   "me": "ـني",
   "i": "أنا",
   "cold": "بارد / برد",
   "water": "مية",
   "you": "أنت",
   "hello": "أهلاً",
   "day": "يوم",
   "all": "كل",
   "sorry": "آسف",
   "newspaper": "جريدة",
   "back": "ضهر / يرجع",
   "school": "مدرسة",
   "bag": "شنطة",
   "kiosk": "كشك"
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
    "title": "الفصل الأول · اجري يا عمر",
    "sentences": [
     {
      "en": "Omar is late, and the bus is at the station.",
      "ar": "عمر متأخر، والأتوبيس واقف في المحطة.",
      "p": 1
     },
     {
      "en": "He runs with his bag in his hand.",
      "ar": "بيجري وشنطته في إيده."
     },
     {
      "en": "“Wait, please! Wait!” he says.",
      "ar": "«استنى لو سمحت! استنى!» قال.",
      "sp": "Omar"
     },
     {
      "en": "The driver sees him and opens the door.",
      "ar": "السواق شافه وفتح الباب."
     },
     {
      "en": "Omar gets on the bus.",
      "ar": "عمر ركب الأتوبيس."
     },
     {
      "en": "“One ticket, please,” he says.",
      "ar": "«تذكرة واحدة لو سمحت»، قال.",
      "sp": "Omar"
     },
     {
      "en": "“To where?” the driver asks.",
      "ar": "«على فين؟» السواق سأل.",
      "sp": "Driver"
     },
     {
      "en": "“To the university, please.”",
      "ar": "«للجامعة لو سمحت.»",
      "sp": "Omar"
     }
    ],
    "predict": {
     "q": "عمر هيلاقي مكان يقعد فيه؟",
     "options": [
      "Yes, near an old woman.",
      "No, he stands all the way.",
      "He sits with the driver."
     ],
     "answer": 0
    }
   },
   {
    "title": "الفصل الثاني · مكان لست كبيرة",
    "sentences": [
     {
      "en": "Omar pays for the ticket with his money.",
      "ar": "عمر دفع تمن التذكرة بفلوسه.",
      "p": 1
     },
     {
      "en": "The driver gives him the ticket and his change.",
      "ar": "السواق اداله التذكرة والباقي."
     },
     {
      "en": "Omar looks for a place to sit on the bus.",
      "ar": "عمر دوّر على مكان يقعد فيه في الأتوبيس."
     },
     {
      "en": "There is one place, near the window.",
      "ar": "فيه مكان واحد، جنب الشباك."
     },
     {
      "en": "At the next station, an old woman gets on.",
      "ar": "في المحطة اللي بعدها، ست كبيرة ركبت."
     },
     {
      "en": "“Sit here, please,” Omar says to the woman.",
      "ar": "«اقعدي هنا لو سمحت»، عمر قال للست.",
      "sp": "Omar"
     },
     {
      "en": "The woman sits down near the window.",
      "ar": "الست قعدت جنب الشباك."
     },
     {
      "en": "“Thank you, dear. You are kind.”",
      "ar": "«شكرًا يا ابني. إنت طيب.»",
      "sp": "Woman"
     },
     {
      "en": "At the university station, Omar is happy.",
      "ar": "عند محطة الجامعة، عمر كان مبسوط.",
      "p": 1
     }
    ],
    "predict": null
   }
  ],
  "key": [
   {
    "w": "ticket",
    "ar": "تذكرة"
   },
   {
    "w": "bus",
    "ar": "أتوبيس"
   },
   {
    "w": "driver",
    "ar": "سواق"
   },
   {
    "w": "station",
    "ar": "محطة"
   },
   {
    "w": "woman",
    "ar": "ست"
   },
   {
    "w": "sit",
    "ar": "يقعد"
   }
  ],
  "gloss": {
   "happy": "مبسوط",
   "and": "و",
   "on": "على",
   "for": "لمدة / عشان",
   "to": "لـ / إلى",
   "the": "أداة تعريف (الـ)",
   "change": "يغيّر",
   "at": "في / على",
   "he": "هو",
   "kind": "طيب / نوع",
   "him": "ـه / ليه",
   "thank": "يشكر",
   "money": "فلوس",
   "near": "قريب",
   "woman": "ست",
   "driver": "سواق",
   "with": "مع",
   "one": "واحد",
   "please": "لو سمحت",
   "door": "باب",
   "a": "أداة نكرة (واحد)",
   "looks": "بتدور / بتبص",
   "in": "في / جوه",
   "wait": "يستنى",
   "old": "قديم / كبير",
   "dear": "عزيزي",
   "here": "هنا",
   "are": "بيكونوا",
   "there": "هناك",
   "down": "تحت",
   "an": "أداة نكرة (قبل صوت متحرك)",
   "place": "مكان",
   "university": "جامعة",
   "ticket": "تذكرة",
   "next": "اللي بعده",
   "his": "بتاعه",
   "where": "فين",
   "you": "أنت",
   "hand": "إيد",
   "sit": "يقعد",
   "late": "متأخر",
   "station": "محطة",
   "window": "شباك",
   "bus": "أتوبيس",
   "bag": "شنطة"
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
    "title": "الفصل الأول · المترو فين؟",
    "sentences": [
     {
      "en": "Youssef is new in the city, and he is lost.",
      "ar": "يوسف جديد في المدينة، وتايه.",
      "p": 1
     },
     {
      "en": "He wants the metro, but he cannot find the station.",
      "ar": "هو عايز المترو، بس مش لاقي المحطة."
     },
     {
      "en": "The street is big, and there are many people.",
      "ar": "الشارع كبير، وفيه ناس كتير."
     },
     {
      "en": "He stops a woman near a bank.",
      "ar": "وقّف ست جنب بنك."
     },
     {
      "en": "“Excuse me,” Youssef says.",
      "ar": "«لو سمحتي»، يوسف قال.",
      "sp": "Youssef"
     },
     {
      "en": "“Where's the metro station, please?”",
      "ar": "«محطة المترو فين لو سمحتي؟»",
      "sp": "Youssef"
     },
     {
      "en": "The woman shows him the street.",
      "ar": "الست وريته الشارع."
     },
     {
      "en": "“Walk to the cinema first,” she says.",
      "ar": "«امشي لحد السينما الأول»، قالت.",
      "sp": "Woman"
     }
    ],
    "predict": {
     "q": "المحطة قريبة من السينما ولا بعيدة؟",
     "options": [
      "It is near the cinema.",
      "It is in another city.",
      "It is behind the school."
     ],
     "answer": 0
    }
   },
   {
    "title": "الفصل الثاني · ورا السينما",
    "sentences": [
     {
      "en": "“The station is near the cinema,” she says.",
      "ar": "«المحطة جنب السينما»، قالت.",
      "sp": "Woman",
      "p": 1
     },
     {
      "en": "“It is near the big tree.”",
      "ar": "«هي جنب الشجرة الكبيرة.»",
      "sp": "Woman"
     },
     {
      "en": "“Thank you very much,” Youssef says.",
      "ar": "«شكرًا أوي»، يوسف قال.",
      "sp": "Youssef"
     },
     {
      "en": "He walks down the street to the cinema.",
      "ar": "مشي في الشارع لحد السينما.",
      "p": 1
     },
     {
      "en": "Near the cinema, he sees the station.",
      "ar": "جنب السينما، شاف المحطة."
     },
     {
      "en": "Inside, he buys a ticket for the metro.",
      "ar": "جوه، اشترى تذكرة للمترو."
     },
     {
      "en": "It comes soon, and Youssef gets on.",
      "ar": "جه بسرعة، ويوسف ركب."
     },
     {
      "en": "Now he knows the station, and he is happy.",
      "ar": "دلوقتي هو عارف المحطة، ومبسوط.",
      "p": 1
     },
     {
      "en": "He walks home and wants to help people too.",
      "ar": "مشي لبيته وعايز يساعد الناس كمان."
     }
    ],
    "predict": null
   }
  ],
  "key": [
   {
    "w": "metro",
    "ar": "مترو"
   },
   {
    "w": "station",
    "ar": "محطة"
   },
   {
    "w": "street",
    "ar": "شارع"
   },
   {
    "w": "walk",
    "ar": "يمشي"
   },
   {
    "w": "near",
    "ar": "قريب / جنب"
   },
   {
    "w": "cinema",
    "ar": "سينما"
   }
  ],
  "gloss": {
   "happy": "مبسوط",
   "and": "و",
   "big": "كبير",
   "for": "لمدة / عشان",
   "comes": "بتيجي",
   "to": "لـ / إلى",
   "the": "أداة تعريف (الـ)",
   "on": "على",
   "people": "ناس",
   "she": "هي",
   "inside": "جوه",
   "he": "هو",
   "city": "مدينة",
   "lost": "ضيّع",
   "street": "شارع",
   "first": "أول",
   "him": "ـه / ليه",
   "thank": "يشكر",
   "cannot": "مش قادر",
   "near": "قريب / جنب",
   "woman": "ست",
   "too": "كمان / زيادة",
   "help": "يساعد",
   "much": "كثير (لغير المعدود)",
   "very": "جدا",
   "find": "يلاقي",
   "walk": "يمشي",
   "please": "لو سمحت",
   "but": "بس / لكن",
   "a": "أداة نكرة (واحد)",
   "in": "في / جوه",
   "there": "هناك",
   "now": "دلوقتي",
   "it": "هو / هي (لغير العاقل)",
   "me": "ـني",
   "many": "كثير (للمعدود)",
   "down": "تحت",
   "home": "بيت",
   "bank": "بنك",
   "ticket": "تذكرة",
   "tree": "شجرة",
   "you": "أنت",
   "new": "جديد",
   "station": "محطة",
   "cinema": "سينما",
   "soon": "قريب",
   "are": "بيكونوا",
   "excuse": "يعذر / عذر",
   "metro": "مترو"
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
      "ar": "ونقدر ناخد الحساب بعد كده؟",
      "note": ""
     },
     {
      "sp": "Ashraf",
      "en": "Of course.",
      "ar": "أكيد.",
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
      "ar": "جرب دي. مريحة على المعدة.",
      "note": "‏easy on the stomach = مريحة على المعدة."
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
      "ar": "تمام. أقدر أاخد فاتورة؟",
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
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Sure. Which network?",
      "ar": "تمام. أنهي شبكة؟",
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
      "ar": "بتشتغل برّه البلد؟",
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
      "note": ""
     },
     {
      "sp": "Samir",
      "en": "Ah, you're right. Sorry about that. Room 412, breakfast till ten.",
      "ar": "آه، معاك حق. معلش. أوضة 412، الفطار لحد العشرة.",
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
      "note": ""
     },
     {
      "sp": "Rami",
      "en": "Oh, I wasn't expecting anything today. Who's it from?",
      "ar": "أوه، مكنتش مستني حاجة النهاردة. من مين؟",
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
  "tip": "في المطار التفاوض مهذب لكنه حاسم: apparently / frankly / whereas / presumably. ولاحظ التعبيرات الأصلية: if there's one going / two kilos over / all the way through / plenty.",
  "chapters": [
   {
    "title": "على الكاونتر",
    "sentences": [
     {
      "sp": "Nader",
      "en": "Morning. I'm checking in for the six-forty to Rome, and apparently my connection in Athens is tighter than I thought.",
      "ar": "صباح الخير. بعمل تشيك إن لرحلة الستة وأربعين لروما، وعلى ما يبدو الترانزيت في أثينا أضيق مما كنت فاكر.",
      "note": "apparently = على ما يبدو، بتخفف الكلام وبتديك مساحة تتراجع."
     },
     {
      "sp": "Peter",
      "en": "Passport, please. Any bags to check in, or is that everything you're taking on board?",
      "ar": "الباسبور، لو سمحت. في شنط تتشيك إن، ولا ده كل اللي هتطلع بيه الطيارة؟",
      "note": ""
     },
     {
      "sp": "Nader",
      "en": "Just the one. And I'd like an aisle seat if there's one going, preferably not right beside the toilets.",
      "ar": "واحدة بس. وعايز مقعد على الممر لو في، ويفضل مش جنب الحمامات على طول.",
      "note": "if there's one going = لو في واحد متاح، تعبير بريطاني. وpreferably = ويفضل."
     },
     {
      "sp": "Peter",
      "en": "I'll see what I can do. Frankly, though, your bag's two kilos over, so something has to give.",
      "ar": "هشوف أقدر أعمل إيه. بصراحة بقى، شنطتك زيادة كيلوين، فلازم حاجة تتحرك.",
      "note": "frankly = بصراحة، بداية كلام صريح. وsomething has to give = لازم حاجة تتنازل."
     },
     {
      "sp": "Nader",
      "en": "Oh, really? Whereas at home it was spot on. Can I move something into my hand luggage instead?",
      "ar": "بجد؟ مع إنها في البيت كانت مظبوطة تمامًا. أقدر أنقل حاجة لشنطة الإيد بدل كده؟",
      "note": "whereas = بينما / مع إن، للمقارنة والاعتراض المهذب."
     },
     {
      "sp": "Peter",
      "en": "Go ahead. There's a table behind you, although policy says I shouldn't really let you repack here.",
      "ar": "اتفضل. في طرابيزة وراك، مع إن سياسة الشركة بتقول إني مش المفروض أسيبك تعيد التوضيب هنا.",
      "note": "Go ahead = اتفضل اعمل، إذن ودود. وpolicy = سياسة الشركة."
     },
     {
      "sp": "Nader",
      "en": "Much appreciated. I'd rather not pay an additional fee for what is, presumably, mostly books.",
      "ar": "ممنون جدًا. أفضل ما أدفعش رسوم إضافية على حاجة هي، على الأرجح، كتب في معظمها.",
      "note": "additional = إضافي. وpresumably = على الأرجح."
     }
    ]
   },
   {
    "title": "بعد الوزن",
    "sentences": [
     {
      "sp": "Nader",
      "en": "Right, that's sorted. Could you weigh it again, just to be on the safe side?",
      "ar": "تمام، خلصت. تقدر توزنها تاني، احتياطي بس؟",
      "note": "sorted = خلصت، عامية بريطاني. وon the safe side = احتياطيًا."
     },
     {
      "sp": "Peter",
      "en": "Spot on now. Would you like it checked all the way through, or collected in Athens?",
      "ar": "مظبوطة دلوقتي. تحب تتشيك إن لحد آخر المشوار، ولا تستلمها في أثينا؟",
      "note": "Spot on = مظبوط تمامًا. وall the way through = لحد آخر المشوار."
     },
     {
      "sp": "Nader",
      "en": "All the way through, please. I've got a connection in Athens, and evidently the schedule has already slipped.",
      "ar": "لحد آخر المشوار، لو سمحت. عندي ترانزيت في أثينا، ومن الواضح إن الجدول اتأخر أصلًا.",
      "note": "evidently = من الواضح. وschedule = جدول المواعيد."
     },
     {
      "sp": "Peter",
      "en": "Then it'll go straight through. The gate closes twenty minutes before departure, which is inconvenient, I know.",
      "ar": "يبقى هتعدي على طول. البوابة بتقفل عشرين دقيقة قبل الإقلاع، وده مزعج، أنا عارف.",
      "note": "go straight through = تكمل على طول من غير ما تستلمها. وinconvenient = مزعج / غير مناسب."
     },
     {
      "sp": "Nader",
      "en": "How long have I got, realistically, once I've cleared security at the far terminal?",
      "ar": "باقيلي وقت قد إيه، واقعيًا، بعد ما أعدي الأمن في الصالة البعيدة؟",
      "note": "How long have I got = باقيلي وقت قد إيه. وterminal = صالة / مبنى المطار."
     },
     {
      "sp": "Peter",
      "en": "Plenty, provided you don't stop for coffee. Boarding starts at six, and your aisle seat is confirmed.",
      "ar": "كتير، بشرط ما تقفش للقهوة. الصعود بيبدأ الساعة ستة، ومقعدك على الممر مؤكد.",
      "note": "provided = بشرط أن. وconfirmed = مؤكد."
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
   },
   {
    "w": "apparently",
    "ar": "على ما يبدو"
   },
   {
    "w": "frankly",
    "ar": "بصراحة"
   },
   {
    "w": "policy",
    "ar": "سياسة / قاعدة الشركة"
   },
   {
    "w": "inconvenient",
    "ar": "غير مناسب / مزعج"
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
   "aisle": "ممر",
   "departure": "الإقلاع",
   "connection": "رحلة مواصلة",
   "appreciated": "ممنون / مقدَّر",
   "repack": "يعيد توضيب الشنطة",
   "apparently": "على ما يبدو",
   "frankly": "بصراحة",
   "policy": "سياسة / قاعدة الشركة",
   "inconvenient": "غير مناسب / مزعج",
   "preferably": "يُفضّل",
   "additional": "إضافي",
   "presumably": "على الأرجح",
   "evidently": "من الواضح",
   "schedule": "جدول مواعيد",
   "realistically": "بواقعية",
   "terminal": "محطة / طرفية"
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
  "tip": "في مكالمة البنك السجل رسمي ومتحفظ: apparently / presumably / frankly / assure. لاحظ: declined / lift the block / within the hour / call back.",
  "chapters": [
   {
    "title": "أول المكالمة",
    "sentences": [
     {
      "sp": "Daniel",
      "en": "Good afternoon, City Bank. How can I help, and is this about a card or an account?",
      "ar": "مساء الخير، بنك سيتي. أساعدك إزاي، وهل الموضوع عن بطاقة ولا حساب؟",
      "note": ""
     },
     {
      "sp": "Mostafa",
      "en": "Hi. My card was declined twice this morning, and I can't figure out why, frankly.",
      "ar": "أهلاً. بطاقتي اترفضت مرتين الصبح، ومش فاهم ليه، بصراحة.",
      "note": "declined = اترفضت. وfigure out = أفهم وأعرف السبب. وfrankly = بصراحة."
     },
     {
      "sp": "Daniel",
      "en": "Sorry to hear that. Can I take your account number, so I can see exactly what happened?",
      "ar": "معلش على ده. ممكن رقم حسابك، عشان أشوف بالظبط اللي حصل؟",
      "note": "Sorry to hear that = معلش على اللي حصل، تعاطف."
     },
     {
      "sp": "Mostafa",
      "en": "Hang on, it's on the app. Apparently I need a code before it will even show me.",
      "ar": "استنى، هو على التطبيق. على ما يبدو محتاج كود قبل ما يوريني أصلًا.",
      "note": "Hang on = استنى لحظة. وapparently = على ما يبدو."
     },
     {
      "sp": "Daniel",
      "en": "Take your time. Meanwhile, I can assure you no payment has left the account today.",
      "ar": "خد وقتك. في نفس الوقت، أقدر أؤكد لك إن مفيش أي دفعة خرجت من الحساب النهارده.",
      "note": "Take your time = خد وقتك، مش ترجمتها الحرفية. وassure = أؤكد وأطمئن."
     },
     {
      "sp": "Mostafa",
      "en": "Four-seven-two. It declined at a pharmacy first, then again at the station.",
      "ar": "أربعة سبعة اتنين. اترفضت في صيدلية الأول، وبعدين تاني في المحطة.",
      "note": ""
     },
     {
      "sp": "Daniel",
      "en": "Thanks. I can see a block on it. Looks like a security flag, presumably triggered automatically.",
      "ar": "شكرًا. شايف عليها حظر. شكلها علامة أمان، على الأرجح اتفعّلت تلقائيًا.",
      "note": "flag = علامة أو إنذار في النظام. وpresumably = على الأرجح."
     }
    ]
   },
   {
    "title": "حل المشكلة",
    "sentences": [
     {
      "sp": "Mostafa",
      "en": "A flag? I've been using the same card for years, whereas this has never happened before.",
      "ar": "علامة أمان؟ أنا بستخدم نفس البطاقة من سنين، في حين إن ده عمره ما حصل قبل كده.",
      "note": "whereas = في حين أن، للمقارنة."
     },
     {
      "sp": "Daniel",
      "en": "It was probably triggered by the payment to that travel site, which evidently looked suspicious.",
      "ar": "غالبًا اتفعّلت بسبب الدفع لموقع السفر ده، اللي من الواضح بان مريب.",
      "note": "triggered = اتفعّل واتسبب فيه. وevidently = من الواضح. وsuspicious = مريب."
     },
     {
      "sp": "Mostafa",
      "en": "So what do I do now? I'm meant to fly on Thursday, and the hotel wants payment tonight.",
      "ar": "أعمل إيه دلوقتي؟ أنا مسافر الخميس، والفندق عايز الدفع الليلة.",
      "note": "I'm meant to = المفروض إني."
     },
     {
      "sp": "Daniel",
      "en": "I'll lift the block now. It should go through within the hour, provided the site accepts it.",
      "ar": "هرفع الحظر دلوقتي. المفروض تعدي في خلال ساعة، بشرط الموقع يقبلها.",
      "note": "lift the block = أرفع الحظر. وgo through = يعدي ويتم. وprovided = بشرط أن."
     },
     {
      "sp": "Mostafa",
      "en": "Great. If it doesn't, I'll call back, although I'd rather not spend another evening on hold.",
      "ar": "تمام. ولو ما عدّتش، هكلمكم تاني، مع إني أفضل ما أقضيش مسا تاني على الانتظار.",
      "note": "on hold = على الانتظار في المكالمة."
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
   },
   {
    "w": "apparently",
    "ar": "على ما يبدو"
   },
   {
    "w": "presumably",
    "ar": "على الأرجح"
   },
   {
    "w": "frankly",
    "ar": "بصراحة"
   },
   {
    "w": "assure",
    "ar": "يؤكد / يطمئن"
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
   "payment": "دفعة",
   "triggered": "اتفعّل / تسبّب فيه",
   "app": "تطبيق",
   "apparently": "على ما يبدو",
   "presumably": "على الأرجح",
   "frankly": "بصراحة",
   "assure": "يؤكد / يطمئن",
   "code": "كود / شفرة",
   "automatically": "تلقائيًا",
   "whereas": "بينما",
   "evidently": "من الواضح",
   "suspicious": "مريب"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 14
 },
 {
  "id": "street-b2-restaurant-complaint",
  "level": "B2",
  "levelAr": "فوق المتوسط",
  "minutes": 4,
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
      "en": "Excuse me, but apparently there's been a mix-up with my order, and this is not what I asked for.",
      "ar": "لو سمحت، بس واضح إن في غلط في طلبي، وده مش اللي طلبته.",
      "note": "‏mix-up = غلط أو لبس في الطلب. وapparently = على ما يبدو."
     },
     {
      "sp": "Sayed",
      "en": "I'm terribly sorry about that — what exactly did you order?",
      "ar": "أنا آسف جدًا على ده — طلبت إيه بالظبط؟",
      "note": ""
     },
     {
      "sp": "Wael",
      "en": "The grilled chicken, whereas this is evidently fish, which I specifically cannot eat.",
      "ar": "الفراخ المشوية، في حين إن ده سمك بوضوح، وأنا تحديدًا ما أقدرش آكله.",
      "note": "‏whereas = في حين أن. وevidently = بوضوح."
     },
     {
      "sp": "Sayed",
      "en": "You're quite right, and I'll sort it out right away rather than keep you waiting any longer.",
      "ar": "معاك حق تمامًا، وهظبطها على طول بدل ما أخليك تستنى أكتر.",
      "note": "‏sort it out = أصلح الأمر وأحله."
     },
     {
      "sp": "Wael",
      "en": "Thanks, although we've already been waiting half an hour, to be honest, and the delay is becoming inconvenient.",
      "ar": "شكرًا، مع إننا بصراحة مستنيين نص ساعة، والتأخير بقى مزعج.",
      "note": "‏to be honest = بصراحة. وinconvenient = مزعج وغير مناسب."
     },
     {
      "sp": "Sayed",
      "en": "That's on us entirely, and the chicken will be out in ten minutes at the very latest.",
      "ar": "الغلط علينا تمامًا، والفراخ هتطلع في عشر دقايق بالكتير.",
      "note": "‏That's on us = الغلط علينا. وentirely = تمامًا."
     }
    ]
   },
   {
    "title": "بعد الاعتذار",
    "sentences": [
     {
      "sp": "Wael",
      "en": "I'd rather not wait another ten, unless you can suggest an appropriate alternative.",
      "ar": "أنا أفضل ما أستناش عشر دقايق كمان، إلا لو تقترح بديل مناسب.",
      "note": "‏I'd rather not = أفضل ما، رفض مؤدب. وalternative = بديل."
     },
     {
      "sp": "Sayed",
      "en": "I understand completely, so how about something while you wait, on the house, to compensate for the delay?",
      "ar": "فاهمك تمامًا، فإيه رأيك في حاجة على ما تستنى، على حساب المطعم، تعويضًا عن التأخير؟",
      "note": "‏On the house = على حساب المطعم. وcompensate = يعوّض."
     },
     {
      "sp": "Wael",
      "en": "A soup would go down well, provided it arrives considerably faster than the chicken did.",
      "ar": "شوربة تبقى حلوة، بشرط توصل أسرع بكتير من الفراخ.",
      "note": "‏go down well = تبقى مستساغة. وprovided = بشرط أن."
     },
     {
      "sp": "Sayed",
      "en": "Coming right up, and I'll take the fish off the bill, since the mistake was entirely ours.",
      "ar": "حاضر، وهشيل السمك من الفاتورة، لأن الغلط كان بتاعنا تمامًا.",
      "note": "‏take it off the bill = أشيله من الفاتورة."
     },
     {
      "sp": "Wael",
      "en": "That's fair and frankly more than I expected, so thanks for sorting it out so promptly.",
      "ar": "ده عدل وبصراحة أكتر مما توقعت، فشكرًا إنك ظبطتها بسرعة كده.",
      "note": "‏frankly = بصراحة. وpromptly = فورًا وبسرعة."
     },
     {
      "sp": "Sayed",
      "en": "It's the least I can do, and I assure you the kitchen has been told in no uncertain terms.",
      "ar": "ده أقل واجب، وأؤكد لك إن المطبخ اتقاله الكلام بوضوح تام.",
      "note": "‏It's the least I can do = ده أقل واجب. وassure = يؤكد."
     }
    ]
   }
  ],
  "key": [
   {
    "w": "right",
    "ar": "صح / يمين"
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
   },
   {
    "w": "apparently",
    "ar": "على ما يبدو"
   },
   {
    "w": "inconvenient",
    "ar": "مزعج"
   },
   {
    "w": "alternative",
    "ar": "بديل"
   },
   {
    "w": "frankly",
    "ar": "بصراحة"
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
   "chicken": "دجاج",
   "apparently": "على ما يبدو",
   "whereas": "في حين أن",
   "evidently": "بوضوح",
   "inconvenient": "مزعج وغير مناسب",
   "entirely": "تمامًا",
   "appropriate": "مناسب",
   "alternative": "بديل",
   "compensate": "يعوّض",
   "frankly": "بصراحة",
   "promptly": "فورًا",
   "assure": "يؤكد",
   "uncertain": "غير مؤكد",
   "considerably": "بشكل كبير",
   "specifically": "تحديدًا"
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
  "minutes": 4,
  "art": "window",
  "kind": "dialogue",
  "title": "Video Call with a Friend Abroad",
  "titleAr": "مكالمة فيديو مع صديق في الخارج",
  "speakers": [
   "Ziad",
   "Tamer"
  ],
  "tip": "في C1 تكون السخرية ودودة: gone native / rosy / not all it's cracked up to be، والسجل الدقيق حواليها: acknowledge / perspective / sustainable / inevitable. الكلام غير حرفي، فانتبه إلى النبرة.",
  "chapters": [
   {
    "title": "أول المكالمة",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Tamer! You're a sight for sore eyes. How long's it been? I acknowledge, I have missed this.",
      "ar": "يا تامر! وحشتني. بقالنا قد إيه؟ لازم أعترف، وحشني ده.",
      "note": "a sight for sore eyes = منظر يفرح القلب، بتتقال لمن وحشنا. وacknowledge = أعترف."
     },
     {
      "sp": "Tamer",
      "en": "Two years, give or take. You haven't changed a bit, despite all the uncertainty around us.",
      "ar": "سنتين، تقريبًا. إنت ما اتغيرتش ولا حاجة، رغم كل عدم اليقين اللي حوالينا.",
      "note": "give or take = تقريبًا. وuncertainty = عدم يقين."
     },
     {
      "sp": "Ziad",
      "en": "You have. That accent's gone native; the change is distinct, and I keep smiling.",
      "ar": "إنت اتغيرت. اللهجة بقت هناك، والتغيير واضح، وفضلت مبتسم.",
      "note": "gone native = اندمج وبقى كأنه منهم، سخرية خفيفة. وdistinct = واضح ومميز."
     },
     {
      "sp": "Tamer",
      "en": "Ha! Everyone says that. Honestly, I still dream in Arabic, and argue in Arabic too.",
      "ar": "ها! كله بيقول كده. بصراحة، لسه بحلم بالعربي، ولسه بتخانق مع نفسي بالعربي كمان.",
      "note": ""
     },
     {
      "sp": "Ziad",
      "en": "Do you miss home, or is it all rosy there? Give me your real perspective, not the polite version.",
      "ar": "بتوحشك البلد، ولا كل حاجة هناك وردي؟ إديني وجهة نظرك الحقيقية، مش النسخة المؤدبة.",
      "note": "rosy = وردي وحلو من غير مشاكل، سخرية خفيفة. وperspective = وجهة نظر."
     },
     {
      "sp": "Tamer",
      "en": "It's not all it's cracked up to be. It looks fine outside, but the hours are brutal.",
      "ar": "مش زي ما بيقولوا. شكله كويس من برّه، بس الساعات قاسية.",
      "note": "not all it's cracked up to be = مش زي ما بيقولوا عنه. وbrutal = قاسية."
     }
    ]
   },
   {
    "title": "الكلام الجد",
    "sentences": [
     {
      "sp": "Ziad",
      "en": "Go on, spill. What's the catch? And don't change the subject with a joke.",
      "ar": "يلا، احكي. المشكلة فين؟ وما تغيّرش الموضوع بنكتة.",
      "note": "spill = احكي واتكلم. وWhat's the catch؟ = المشكلة المخفية فين؟"
     },
     {
      "sp": "Tamer",
      "en": "The money's good, but I'm run off my feet, and this pace is not sustainable.",
      "ar": "الفلوس حلوة، بس مش لاحق على نفسي، والإيقاع ده مش قابل للاستمرار.",
      "note": "run off my feet = مش لاحق، مشغول جدًا. وsustainable = قابل للاستمرار."
     },
     {
      "sp": "Ziad",
      "en": "That's the price of it, I suppose. Coming back at all, or is hesitation the honest answer?",
      "ar": "ده تمنها على ما أظن. ناوي ترجع أصلًا، ولا التردد هو الإجابة الصادقة هنا؟",
      "note": "that's the price of it = ده تمنها. وhesitation = تردد."
     },
     {
      "sp": "Tamer",
      "en": "In the summer, God willing. I've got it pencilled in, though I'm reluctant to promise more.",
      "ar": "في الصيف إن شاء الله. حاططها في الحساب، رغم إني متردد أوعد بأكتر.",
      "note": "pencilled in = محددة مبدئيًا، ممكن تتغير. وreluctant = متردد / مش راغب."
     },
     {
      "sp": "Ziad",
      "en": "Then a proper sit-down. My treat. In principle, it's decided, whatever the significance to your schedule.",
      "ar": "يبقى هنقعد قعدة محترمة. على حسابي. هي، من حيث المبدأ، محسومة، مهما كانت أهميتها لجدولك.",
      "note": "a sit-down = قعدة ولقاء. وMy treat = على حسابي. وprinciple = مبدأ. وsignificance = أهمية."
     },
     {
      "sp": "Tamer",
      "en": "You're on. Don't let me down. Some things are inevitable, and seeing you is one.",
      "ar": "اتفقنا. ما تخيّبش أملي. حاجات معينة حتمية ببساطة، وإني أشوفك تاني واحدة منها.",
      "note": "You're on = اتفقنا. وlet me down = تخيّب أملي. وinevitable = حتمي."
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
   },
   {
    "w": "acknowledge",
    "ar": "يعترف"
   },
   {
    "w": "perspective",
    "ar": "وجهة نظر"
   },
   {
    "w": "sustainable",
    "ar": "قابل للاستمرار"
   },
   {
    "w": "inevitable",
    "ar": "حتمي"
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
   "a sight for sore eyes": "منظر يفرّح القلب",
   "tamer": "تامر (اسم)",
   "acknowledge": "يعترف",
   "uncertainty": "عدم يقين",
   "native": "من أهل المكان",
   "distinct": "واضح ومميز",
   "ha": "ها (ضحكة)",
   "perspective": "وجهة نظر",
   "version": "نسخة",
   "cracked": "كما يُقال عنه (في التعبير)",
   "brutal": "قاسٍ",
   "pace": "إيقاع",
   "sustainable": "قابل للاستمرار",
   "hesitation": "تردد",
   "reluctant": "متردد / مش راغب",
   "treat": "يعامل / يعزم",
   "principle": "مبدأ",
   "significance": "أهمية",
   "schedule": "جدول",
   "inevitable": "حتمي"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 17
 },
 {
  "id": "street-c1-raise",
  "level": "C1",
  "levelAr": "متقدم",
  "minutes": 4,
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
      "en": "Thanks for making time, because I wanted to discuss my package and specifically whether it remains comparable with the market.",
      "ar": "شكرًا إنك خصصت وقت، لأني عايز أناقش راتبي والمزايا، وتحديدًا إذا كان لسه مقارنًا بالسوق.",
      "note": "‏package = الراتب والمزايا. وcomparable = قابل للمقارنة ومماثل."
     },
     {
      "sp": "Bassem",
      "en": "Go on, and please be entirely honest about what you have in mind.",
      "ar": "اتفضل، وكن صادق تمامًا بخصوص اللي في دماغك.",
      "note": ""
     },
     {
      "sp": "Ehab",
      "en": "I'll get straight to the point: I'm effectively doing two jobs, yet I'm paid for one, which is hardly sustainable.",
      "ar": "هخش في الموضوع على طول: أنا فعليًا بعمل شغل وظيفتين، ومع ذلك باخد راتب واحدة، وده مش قابل للاستمرار.",
      "note": "‏get straight to the point = أدخل في الموضوع. وsustainable = قابل للاستمرار."
     },
     {
      "sp": "Bassem",
      "en": "That's a fair point, but budgets are exceptionally tight this quarter, and every increase requires justification.",
      "ar": "دي نقطة عادلة، بس الميزانية مضغوطة بشكل استثنائي الربع ده، وكل زيادة محتاجة تبرير.",
      "note": "‏budgets are tight = الميزانية مضغوطة. وjustification = تبرير."
     },
     {
      "sp": "Ehab",
      "en": "I appreciate that, and I'm not asking for the moon, merely an adjustment in line with the market and with comparable roles elsewhere.",
      "ar": "مقدّر ده، وأنا مش بطلب المستحيل، مجرد تعديل بحسب السوق وبما يماثل وظائف مشابهة في أماكن تانية.",
      "note": "‏asking for the moon = بطلب المستحيل. وin line with the market = بحسب السوق."
     },
     {
      "sp": "Bassem",
      "en": "What figure did you have in mind, and on what criteria are you basing it?",
      "ar": "في دماغك رقم إيه، وعلى أي معايير بتبنيه؟",
      "note": "‏criteria = معايير."
     }
    ]
   },
   {
    "title": "الرقم",
    "sentences": [
     {
      "sp": "Ehab",
      "en": "Fifteen percent, which I can justify with the volume of work, and I'd like it confirmed in writing before the next review.",
      "ar": "خمستاشر في المية، وأقدر أبررها بحجم الشغل، وعايزها مؤكدة كتابةً قبل التقييم الجاي.",
      "note": "‏in writing = مكتوب. وjustify = يبرر."
     },
     {
      "sp": "Bassem",
      "en": "That's a big ask in the current climate, however persuasive the evidence may be.",
      "ar": "ده طلب كبير في الظروف الحالية، مهما كانت الأدلة مقنعة.",
      "note": "‏a big ask = طلب كبير. وpersuasive = مقنع."
     },
     {
      "sp": "Ehab",
      "en": "It is, but replacing me would cost considerably more, and continuity would inevitably suffer in the meantime.",
      "ar": "أيوه، بس بديلي هيكلف أكتر بكتير، والاستمرارية هتتأثر حتمًا في الوقت ده.",
      "note": "‏inevitably = حتمًا. وcontinuity = استمرارية."
     },
     {
      "sp": "Bassem",
      "en": "You're not wrong, so let me put it to the board and evaluate where we can realistically land.",
      "ar": "معاك حق، فخليني أعرضها على المجلس وأقيّم نوصل لفين بشكل واقعي.",
      "note": "‏put it to the board = أعرضها على الإدارة. وevaluate = يقيّم."
     },
     {
      "sp": "Ehab",
      "en": "I'd rather have a definite answer by Friday than a vague promise, however reassuring it sounds.",
      "ar": "أنا أفضل جواب محدد يوم الجمعة عن وعد غامض، مهما كان مطمئن في صوته.",
      "note": "‏I'd rather have X than Y = أفضل X عن Y. وvague = غامض."
     },
     {
      "sp": "Bassem",
      "en": "You'll have one, and off the record, you have made a strong case that I am reluctant to dismiss.",
      "ar": "هتاخد جواب، وبينّا، إنت عملت حجة قوية أنا متردد أرفضها.",
      "note": "‏off the record = بينا وبينك. وreluctant = متردد. وdismiss = يرفض ويستبعد."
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
    "w": "point",
    "ar": "نقطة"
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
   },
   {
    "w": "comparable",
    "ar": "مماثل"
   },
   {
    "w": "sustainable",
    "ar": "قابل للاستمرار"
   },
   {
    "w": "criteria",
    "ar": "معايير"
   },
   {
    "w": "reluctant",
    "ar": "متردد"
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
   "figure": "رقم",
   "comparable": "مماثل وقابل للمقارنة",
   "specifically": "تحديدًا",
   "sustainable": "قابل للاستمرار",
   "justification": "تبرير",
   "criteria": "معايير",
   "persuasive": "مقنع",
   "inevitably": "حتمًا",
   "continuity": "استمرارية",
   "evaluate": "يقيّم",
   "realistically": "بشكل واقعي",
   "vague": "غامض",
   "reassuring": "مطمئن",
   "reluctant": "متردد",
   "dismiss": "يرفض ويستبعد",
   "adjustment": "يعدّل",
   "appreciate": "يقدّر",
   "considerably": "بشكل كبير",
   "current": "تيار",
   "effectively": "فعّال",
   "elsewhere": "في مكان تاني",
   "entirely": "بالكامل",
   "evidence": "دليل",
   "exceptionally": "استثنائي",
   "justify": "يبرر",
   "meantime": "في الوقت ده",
   "merely": "مجرد"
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
  "tip": "C2 هنا سخرية سوداء: well-oiled machine / held together with tape / keep your CV warm. ولاحظ السجل الدقيق تحت السخرية: ambiguity / scrutiny / precedent / omission. معانيها كلها عكس كلامها.",
  "chapters": [
   {
    "title": "في المكتب",
    "sentences": [
     {
      "sp": "Emad",
      "en": "So what am I actually walking into? Give me the version that survives scrutiny, not the brochure.",
      "ar": "طيب أنا داخل على إيه بالظبط؟ إديني النسخة اللي تصمد قدام التدقيق، مش الكتيّب.",
      "note": "walking into = داخل على، اللي هستلمه. وscrutiny = تدقيق شديد."
     },
     {
      "sp": "Hossam",
      "en": "Officially? A well-oiled machine. Unofficially, held together by ambiguity and habit.",
      "ar": "رسميًا؟ ماكينة مظبوطة. غير رسميًا، متماسك بالغموض والعادة.",
      "note": "well-oiled machine = حاجة شغالة بسلاسة، وهنا ساخر. وambiguity = غموض."
     },
     {
      "sp": "Emad",
      "en": "And unofficially, in plain, honest language? I'd rather concede the point now than discover it under pressure.",
      "ar": "وغير رسميًا، بلغة واضحة وصادقة؟ أفضل أعترف بالنقطة دلوقتي بدل ما أكتشفها تحت الضغط.",
      "note": "concede = أعترف / أتنازل عن نقطة. وhonest = صادق."
     },
     {
      "sp": "Hossam",
      "en": "It's held together with tape and good intentions, neither of which is a precedent worth repeating.",
      "ar": "متماسكة بشريط لاصق ونوايا حسنة، ولا واحد فيهم سابقة تستحق التكرار.",
      "note": "held together with tape = متماسكة بصعوبة. وprecedent = سابقة."
     },
     {
      "sp": "Emad",
      "en": "Great. And the boss? Is his optimism real, or a performance for visitors?",
      "ar": "عظيم. والمدير؟ تفاؤله حقيقي، ولا تمثيل للزوار؟",
      "note": "optimism = تفاؤل. وperformance = تمثيل / أداء."
     },
     {
      "sp": "Hossam",
      "en": "He's a big fan of quick wins that nobody's costed, a dubious strategy built entirely on omission.",
      "ar": "بيحب أوي المكاسب السريعة اللي محدش حسب تكلفتها، استراتيجية مريبة مبنية بالكامل على الإغفال.",
      "note": "a big fan of = بيحب جدًا، سخرية. وquick wins = مكاسب سريعة. وdubious = مريب. وomission = إغفال."
     }
    ]
   },
   {
    "title": "نصيحة الوداع",
    "sentences": [
     {
      "sp": "Emad",
      "en": "So I should nod and get on with it, and treat every impossible deadline as real.",
      "ar": "يبقى أهز راسي وأكمل شغلي، وأعامل كل موعد مستحيل كحقيقي.",
      "note": "nod and get on with it = وافق وكمّل من غير نقاش. وdeadline = موعد نهائي."
     },
     {
      "sp": "Hossam",
      "en": "Nod, smile, and keep your CV warm. Patience here is mostly silence.",
      "ar": "اهز راسك، ابتسم، وخلي الـCV بتاعك سخن. الصبر هنا في الغالب صمت.",
      "note": "keep your CV warm = خلي نفسك جاهز تسيب الشغل، سخرية. وpatience = صبر."
     },
     {
      "sp": "Emad",
      "en": "That bad? Or is this farewell a warning I should factor into the handover?",
      "ar": "للدرجة دي؟ ولا الوداع ده تحذير المفروض أحسبه في التسليم؟",
      "note": "farewell = وداع. وfactor in = يحسب / ياخد في الاعتبار. وhandover = تسليم العمل."
     },
     {
      "sp": "Hossam",
      "en": "Let's say I'm not leaving for the weather, and my calm, such as it is, is entirely false.",
      "ar": "خلينا نقول إني مش ماشي عشان الجو، وهدوئي، على قد ما هو، زائف بالكامل.",
      "note": "I'm not leaving for the weather = مش ماشي عشان حاجة تافهة، تهكم."
     },
     {
      "sp": "Emad",
      "en": "Noted. Anything else I should know before the office swallows the evidence?",
      "ar": "فهمت. حاجة تانية أعرفها قبل ما المكتب يبلع الدليل؟",
      "note": "Noted = فهمت وسجلت. وevidence = دليل."
     },
     {
      "sp": "Hossam",
      "en": "Read every email twice. He says one thing and means another; the contradiction is the only consistent policy.",
      "ar": "اقرا كل إيميل مرتين. بيقول حاجة ويقصد حاجة تانية؛ التناقض هو السياسة الثابتة الوحيدة.",
      "note": "says one thing and means another = بيقول حاجة ويقصد العكس. وcontradiction = تناقض. وconsistent = متسق."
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
    "w": "honest",
    "ar": "صادق"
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
   },
   {
    "w": "ambiguity",
    "ar": "غموض"
   },
   {
    "w": "scrutiny",
    "ar": "تدقيق شديد"
   },
   {
    "w": "precedent",
    "ar": "سابقة"
   },
   {
    "w": "omission",
    "ar": "إغفال / حذف"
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
   "intentions": "نوايا",
   "tape": "شريط لاصق",
   "nod": "يومئ برأسه",
   "unofficially": "غير رسميًا",
   "ambiguity": "غموض",
   "scrutiny": "تدقيق شديد",
   "precedent": "سابقة",
   "omission": "إغفال / حذف",
   "concede": "يعترف",
   "optimism": "تفاؤل",
   "dubious": "مريب",
   "contradiction": "تناقض",
   "consistent": "متسق",
   "version": "نسخة",
   "survives": "يصمد",
   "pressure": "ضغط",
   "neither": "ولا واحد من الاتنين",
   "strategy": "استراتيجية",
   "entirely": "بالكامل",
   "treat": "يعامل / يعزم",
   "deadline": "موعد نهائي",
   "farewell": "وداع",
   "factor": "يحسب / ياخد في الاعتبار",
   "handover": "تسليم العمل",
   "swallows": "يبلع",
   "evidence": "دليل",
   "policy": "سياسة"
  },
  "section": "situations",
  "sectionAr": "مواقف",
  "order": 19
 },
 {
  "id": "street-c2-mechanic",
  "level": "C2",
  "levelAr": "إتقان",
  "minutes": 4,
  "art": "train",
  "kind": "dialogue",
  "title": "The Mechanic's Bill",
  "titleAr": "فاتورة الميكانيكي",
  "speakers": [
   "Sherif",
   "Abdo"
  ],
  "tip": "C2 هنا إيقاع وسخرية وكلمة دقيقة في مكانها: funny, that / doesn't add up / call it even، مع dubious وarbitrary وconcession.",
  "chapters": [
   {
    "title": "في الورشة",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "So the bill's double what you quoted me, which makes the arithmetic look frankly dubious.",
      "ar": "الفاتورة ضعف اللي قلتلي عليه، وده بيخلي الحساب شكله مشكوك فيه بصراحة.",
      "note": "‏quoted me = قدّر لي السعر قبل الشغل. وdubious = مشكوك فيه."
     },
     {
      "sp": "Abdo",
      "en": "Parts went up overnight, and no amount of scrutiny will shift that.",
      "ar": "قطع الغيار غليت بين يوم وليلة، ومفيش تدقيق هيغيّر ده.",
      "note": "‏scrutiny = تدقيق وتمحيص."
     },
     {
      "sp": "Sherif",
      "en": "Funny, that — the parts went up the very day the job got done, a coincidence so convenient it would make a saint cynical.",
      "ar": "غريبة دي — القطع غليت نفس اليوم اللي خلص فيه الشغل، صدفة مريحة لدرجة تخلي قديس يشك.",
      "note": "‏Funny, that = غريبة دي، ساخر. وcynical = شكّاك ساخر."
     },
     {
      "sp": "Abdo",
      "en": "You calling me a liar, or is that merely your idea of negotiation?",
      "ar": "بتقول عليّا كداب، ولا دي فكرتك عن التفاوض؟",
      "note": "‏calling me a liar = بتتهمني بالكذب. وmerely = مجرد."
     },
     {
      "sp": "Sherif",
      "en": "I'm saying the invoice doesn't add up, and the labour charge is arbitrary at best.",
      "ar": "بقول إن الفاتورة مش مظبوطة، وأجرة الإيد اعتباطية في أحسن الأحوال.",
      "note": "‏doesn't add up = مش منطقية. وarbitrary = اعتباطي بلا قاعدة."
     },
     {
      "sp": "Abdo",
      "en": "Look, I did the work meticulously, and you saw the old pump, albeit in a box.",
      "ar": "بص، أنا عملت الشغل بدقة شديدة، وإنت شفت الطرمبة القديمة، ولو في كرتونة.",
      "note": "‏meticulously = بدقة متناهية. وalbeit = وإن كان / ولو."
     }
    ]
   },
   {
    "title": "الفصال",
    "sentences": [
     {
      "sp": "Sherif",
      "en": "I saw a box, but I didn't see what came out of it, and that ambiguity is precisely the problem.",
      "ar": "شفت كرتونة، بس مشفتش اللي طلع منها، والغموض ده هو المشكلة بالظبط.",
      "note": "‏ambiguity = غموض يحتمل أكتر من معنى."
     },
     {
      "sp": "Abdo",
      "en": "So what do you want me to do — concede the whole bill and absorb the loss myself?",
      "ar": "عايزني أعمل إيه يعني — أتنازل عن الفاتورة كلها وأتحمل الخسارة لوحدي؟",
      "note": "‏concede = يتنازل ويقرّ. وabsorb the loss = يتحمل الخسارة."
     },
     {
      "sp": "Sherif",
      "en": "Knock off the labour, and we'll call it even, without a grudge on either side.",
      "ar": "شيل أجرة الإيد، ونبقى خالصين، من غير زعل من أي ناحية.",
      "note": "‏knock off = أشيل وأخصم. وcall it even = نعتبرها خلصت بالتساوي. وgrudge = ضغينة."
     },
     {
      "sp": "Abdo",
      "en": "I can't do that, because I've got a business to run and a landlord with no mercy whatsoever.",
      "ar": "ما ينفعش، لأن عندي ورشة بشغّلها وصاحب مكان ما عندوش رحمة خالص.",
      "note": "‏a business to run = عندي ورشة بشغّلها. وwhatsoever = إطلاقًا."
     },
     {
      "sp": "Sherif",
      "en": "And I've got a car that'll be back here next month if you're lucky, which makes your stance remarkably short-sighted.",
      "ar": "وأنا عندي عربية هترجع هنا الشهر الجاي لو حظك حلو، وده بيخلي موقفك قصير النظر بشكل ملحوظ.",
      "note": "‏if you're lucky = لو حظك حلو، تهديد ملطّف ساخر. وstance = موقف."
     },
     {
      "sp": "Abdo",
      "en": "Fine, labour's off, but don't come crying to me when it goes again — that concession is final.",
      "ar": "ماشي، أجرة الإيد اتشالت، بس ما تيجيش تعيّط لي لو باظت تاني — التنازل ده نهائي.",
      "note": "‏don't come crying to me = ما تيجيش تعيّط لي، ساخر. وconcession = تنازل."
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
    "w": "quoted",
    "ar": "قال سعر"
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
   },
   {
    "w": "dubious",
    "ar": "مشكوك فيه"
   },
   {
    "w": "arbitrary",
    "ar": "اعتباطي"
   },
   {
    "w": "concede",
    "ar": "يتنازل"
   },
   {
    "w": "concession",
    "ar": "تنازل"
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
   "labour": "أجرة العمل",
   "dubious": "مشكوك فيه",
   "scrutiny": "تدقيق وتمحيص",
   "cynical": "شكّاك ساخر",
   "arbitrary": "اعتباطي بلا قاعدة",
   "meticulously": "بدقة متناهية",
   "albeit": "وإن كان / ولو",
   "ambiguity": "غموض",
   "concede": "يتنازل ويقرّ",
   "grudge": "ضغينة",
   "stance": "موقف",
   "concession": "تنازل",
   "whatsoever": "إطلاقًا",
   "merely": "مجرد",
   "negotiation": "تفاوض",
   "remarkably": "بشكل ملحوظ",
   "absorb": "يمتص",
   "arithmetic": "حساب",
   "coincidence": "مصادفة",
   "frankly": "بصراحة",
   "landlord": "صاحب العقار",
   "liar": "كذّاب",
   "loss": "خسارة / ضياع",
   "mercy": "رحمة",
   "precisely": "دقيق",
   "quoted": "يقتبس",
   "saint": "قديس",
   "shift": "وردية"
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
