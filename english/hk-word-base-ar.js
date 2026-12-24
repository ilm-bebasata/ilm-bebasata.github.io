/* ============ معاني الكلمات الشائعة + أصنافها المغلقة ============
   الكلمات اللي المستخدم بيلمسها كل سطر (in · the · her · says · look) كان شيت الكلمة
   بيقول عليها «المعنى مش متسجل». هنا معانيها المؤكدة (فصحى) + نوعها من جدول نحوي ثابت
   (مفيش تخمين). القاعدة: أي كلمة مش موجودة هنا ومالهاش معنى في القصة = متفتحش ليها شيت. */
(function () {
  var B = {
    /* أدوات وحروف */
    "the": "الـ (أداة تعريف)", "a": "أداة تنكير", "an": "أداة تنكير",
    "in": "في", "on": "على", "at": "عند/في", "to": "إلى", "from": "من", "with": "مع",
    "without": "بدون", "by": "بواسطة/بـ", "for": "لـ/من أجل", "of": "من (إضافة)",
    "about": "عن/حول", "after": "بعد", "before": "قبل", "under": "تحت", "over": "فوق",
    "between": "بين", "into": "إلى داخل", "through": "عبر", "during": "خلال",
    "against": "ضد", "among": "بين", "around": "حول", "behind": "خلف", "beside": "بجانب",
    "near": "قريب من", "across": "عبر", "along": "على طول", "toward": "نحو", "towards": "نحو",
    "up": "أعلى", "down": "أسفل", "out": "خارج", "off": "بعيداً/مغلق", "away": "بعيداً",
    "again": "مرة أخرى", "also": "أيضاً", "always": "دائماً", "never": "أبداً",
    "often": "غالباً", "sometimes": "أحياناً", "usually": "عادةً", "still": "ما زال",
    "already": "بالفعل", "yet": "بعد", "soon": "قريباً", "now": "الآن", "then": "ثم/حينها",
    "there": "هناك", "here": "هنا", "when": "عندما", "while": "بينما", "because": "لأن",
    "if": "إذا", "though": "رغم أن", "although": "رغم أن", "unless": "إلا إذا",
    "until": "حتى", "so": "لذلك", "but": "لكن", "and": "و", "or": "أو",
    "not": "ليس", "no": "لا", "yes": "نعم",
    /* ضمائر */
    "i": "أنا", "you": "أنت", "he": "هو", "she": "هي", "it": "هو/هي (لغير العاقل)",
    "we": "نحن", "they": "هم", "me": "ـني/إياي", "him": "ـه/إياه", "her": "ـها/إياها",
    "us": "ـنا/إيانا", "them": "ـهم/إياهم", "my": "ـي (ملكي)", "your": "ـك (ملكك)",
    "his": "ـه (ملكه)", "its": "ـه (ملكه لغير العاقل)", "our": "ـنا (ملكنا)",
    "their": "ـهم (ملكهم)", "mine": "ملكي", "yours": "ملكك", "hers": "ملكها",
    "this": "هذا", "that": "ذلك", "these": "هذه", "those": "أولئك",
    "who": "من", "what": "ماذا", "which": "أي", "where": "أين", "why": "لماذا", "how": "كيف",
    "someone": "شخص ما", "somebody": "شخص ما", "anyone": "أي شخص", "everyone": "كل شخص",
    "nobody": "لا أحد", "something": "شيء ما", "anything": "أي شيء", "everything": "كل شيء",
    "nothing": "لا شيء", "everywhere": "في كل مكان", "somewhere": "في مكان ما",
    /* كلمات شائعة */
    "all": "كل", "some": "بعض", "any": "أي", "many": "كثير", "much": "كثير",
    "few": "قليل", "more": "أكثر", "most": "معظم", "other": "آخر", "another": "آخر",
    "each": "كل واحد", "every": "كل", "both": "كلاهما", "own": "خاص", "same": "نفس",
    "such": "مثل", "very": "جداً", "too": "أيضاً/أكثر من اللازم", "only": "فقط",
    "just": "فقط/الآن", "even": "حتى", "well": "جيداً", "back": "إلى الخلف/يعود",
    "one": "واحد", "two": "اثنان", "three": "ثلاثة", "first": "الأول", "last": "الأخير",
    "next": "التالي", "new": "جديد", "old": "قديم", "good": "جيد", "bad": "سيئ",
    "big": "كبير", "small": "صغير", "long": "طويل", "short": "قصير", "high": "عالٍ",
    "low": "منخفض", "right": "صحيح/يمين", "left": "يسار/ترك", "hard": "صعب/بقوة",
    "easy": "سهل", "full": "ممتلئ", "empty": "فارغ", "quiet": "هادئ", "loud": "عالٍ (صوت)",
    /* أفعال مساعدة */
    "be": "يكون", "is": "يكون (هو)", "are": "يكونون", "was": "كان", "were": "كانوا",
    "been": "كان (التصريف الثالث)", "being": "كائن/يكون", "am": "أكون",
    "have": "يملك", "has": "يملك", "had": "ملك/كان قد", "do": "يفعل", "does": "يفعل",
    "did": "فعل", "will": "سوف", "would": "كان سـ", "can": "يستطيع", "could": "كان يستطيع",
    "should": "ينبغي", "may": "قد/يجوز", "might": "قد", "must": "يجب", "shall": "سوف (التزام)",
    /* أفعال شائعة */
    "say": "يقول", "says": "يقول", "said": "قال", "go": "يذهب", "goes": "يذهب",
    "went": "ذهب", "gone": "ذهب (التصريف الثالث)", "come": "يأتي", "came": "جاء",
    "get": "يحصل على", "got": "حصل على", "make": "يصنع", "made": "صنع", "take": "يأخذ",
    "took": "أخذ", "taken": "أُخِذ", "give": "يعطي", "gave": "أعطى", "given": "أُعطِي",
    "know": "يعرف", "knew": "عرف", "known": "معروف", "think": "يعتقد", "thought": "اعتقد",
    "see": "يرى", "saw": "رأى", "seen": "مرئي", "look": "ينظر", "looked": "نظر",
    "want": "يريد", "wanted": "أراد", "need": "يحتاج", "needed": "احتاج",
    "use": "يستخدم", "used": "استخدم", "find": "يجد", "found": "وجد", "tell": "يخبر",
    "told": "أخبر", "ask": "يسأل", "asked": "سأل", "work": "يعمل", "worked": "عمل",
    "seem": "يبدو", "seemed": "بدا", "feel": "يشعر", "felt": "شعر", "try": "يحاول",
    "tried": "حاول", "leave": "يترك", "left": "ترك", "call": "ينادي", "called": "نادى",
    "keep": "يحفظ/يستمر", "kept": "حفظ", "let": "يدع", "put": "يضع", "mean": "يعني",
    "meant": "عنى", "begin": "يبدأ", "began": "بدأ", "run": "يجري", "ran": "جرى",
    "hear": "يسمع", "heard": "سمع", "pay": "يدفع", "paid": "دفع", "meet": "يقابل",
    "met": "قابل", "sit": "يجلس", "sat": "جلس", "stand": "يقف", "stood": "وقف",
    "speak": "يتكلم", "spoke": "تكلم", "read": "يقرأ", "write": "يكتب", "wrote": "كتب",
    "open": "يفتح", "opened": "فتح", "close": "يغلق", "closed": "أغلق", "help": "يساعد",
    "helped": "ساعد", "show": "يُظهر", "showed": "أظهر", "move": "يتحرك", "moved": "تحرك",
    "turn": "يستدير", "turned": "استدار", "start": "يبدأ", "started": "بدأ",
    "stop": "يتوقف", "stopped": "توقف", "wait": "ينتظر", "waited": "انتظر",
    "walk": "يمشي", "walked": "مشى", "carry": "يحمل", "carried": "حمل", "bring": "يجلب",
    "brought": "جلب", "buy": "يشتري", "bought": "اشترى", "sell": "يبيع", "sold": "باع",
    "send": "يرسل", "sent": "أرسل", "sit": "يجلس", "sleep": "ينام", "slept": "نام",
    "eat": "يأكل", "ate": "أكل", "drink": "يشرب", "drank": "شرب", "live": "يعيش",
    "lived": "عاش", "die": "يموت", "died": "مات", "kill": "يقتل", "win": "يفوز",
    "won": "فاز", "lose": "يخسر", "lost": "خسر", "keep": "يحفظ", "hold": "يمسك",
    "held": "أمسك", "learn": "يتعلم", "learned": "تعلم", "teach": "يعلّم",
    "taught": "علّم", "study": "يدرس", "studied": "درس", "play": "يلعب", "played": "لعب",
    "watch": "يشاهد", "watched": "شاهد", "listen": "يستمع", "listened": "استمع",
    "remember": "يتذكر", "forget": "ينسى", "forgot": "نسي", "understand": "يفهم",
    "understood": "فهم", "believe": "يعتقد", "decide": "يقرر", "decided": "قرر",
    "happen": "يحدث", "happened": "حدث", "change": "يغيّر", "changed": "غيّر",
    "follow": "يتبع", "followed": "اتبع", "reach": "يصل إلى", "reached": "وصل إلى",
    "return": "يعود", "returned": "عاد", "answer": "يجيب", "answered": "أجاب",
    "agree": "يوافق", "agreed": "وافق", "allow": "يسمح", "allowed": "سمح",
    "offer": "يعرض", "offered": "عرض", "expect": "يتوقع", "expected": "توقع",
    "remember": "يتذكر", "hurry": "يُسرع", "hurried": "أسرع", "lift": "يرفع",
    "lifted": "رفع", "push": "يدفع", "pushed": "دفع", "pull": "يسحب", "pulled": "سحب",
    /* أسماء شائعة */
    "time": "وقت", "day": "يوم", "night": "ليل", "morning": "صباح", "evening": "مساء",
    "week": "أسبوع", "month": "شهر", "year": "سنة", "hour": "ساعة", "minute": "دقيقة",
    "home": "بيت/وطن", "house": "بيت", "door": "باب", "window": "شباك", "road": "طريق",
    "street": "شارع", "water": "ماء", "food": "طعام", "money": "مال", "hand": "يد",
    "head": "رأس", "eye": "عين", "eyes": "عيون", "face": "وجه", "heart": "قلب",
    "man": "رجل", "woman": "امرأة", "boy": "ولد", "girl": "بنت", "child": "طفل",
    "children": "أطفال", "people": "ناس", "friend": "صديق", "family": "أسرة",
    "mother": "أم", "father": "أب", "brother": "أخ", "sister": "أخت", "son": "ابن",
    "daughter": "ابنة", "school": "مدرسة", "city": "مدينة", "village": "قرية",
    "word": "كلمة", "name": "اسم", "thing": "شيء", "place": "مكان", "life": "حياة",
    "world": "عالم", "story": "قصة", "book": "كتاب", "letter": "خطاب/حرف",
    "table": "طاولة", "chair": "كرسي", "room": "غرفة", "light": "ضوء", "sun": "شمس",
    "sky": "سماء", "sea": "بحر", "river": "نهر", "tree": "شجرة", "flower": "زهرة",
    "bread": "خبز", "milk": "لبن", "tea": "شاي", "coffee": "قهوة", "meat": "لحم",
    "rice": "أرز", "car": "سيارة", "boat": "مركب", "train": "قطار", "bus": "أتوبيس",
    "work": "عمل", "job": "وظيفة", "shop": "دكان", "market": "سوق", "street": "شارع",
    "voice": "صوت", "sound": "صوت", "question": "سؤال", "answer": "إجابة", "idea": "فكرة",
    "problem": "مشكلة", "reason": "سبب", "way": "طريقة/طريق", "part": "جزء", "end": "نهاية",
    "side": "جانب", "kind": "نوع/لطيف", "number": "رقم", "group": "مجموعة", "order": "أمر/طلب",
    "case": "حالة/قضية", "point": "نقطة", "line": "خط", "page": "صفحة", "paper": "ورق",
    "pen": "قلم", "key": "مفتاح", "box": "صندوق", "bag": "شنطة", "cup": "كوب",
    "wall": "حائط", "floor": "أرضية", "ground": "أرض", "field": "حقل", "fire": "نار",
    "air": "هواء", "rain": "مطر", "snow": "ثلج", "wind": "ريح", "cloud": "سحابة",
    "cold": "برد", "warm": "دافئ", "hot": "حار"
  };
  /* أصناف مغلقة — من جدول نحوي ثابت، مفيش تخمين */
  var POS = {};
  ("in on at to from with without by for of about after before under over between into through during against among around behind beside near across along toward towards up down out off away " +
   "the a an this that these those my your his her its our their some any no every each all both another other such what which whose")
    .split(/\s+/).forEach(function (w) { if (w) POS[w] = "حرف جر/أداة"; });
  ("i you he she it we they me him her us them who whom someone somebody anyone everyone nobody something anything everything nothing myself yourself himself herself itself ourselves themselves")
    .split(/\s+/).forEach(function (w) { if (w) POS[w] = "ضمير"; });
  ("and or but if because when while though although unless until so than whether as").split(/\s+/)
    .forEach(function (w) { if (w) POS[w] = "حرف عطف/ربط"; });
  ("is are was were be been being am have has had do does did will would can could should may might must shall").split(/\s+/)
    .forEach(function (w) { if (w) POS[w] = "فعل مساعد"; });
  ("not no yes very too also just only even still already yet again always never often sometimes usually here there now then soon well back away").split(/\s+/)
    .forEach(function (w) { if (w && !POS[w]) POS[w] = "ظرف/أداة"; });
  /* «her» ضمير و«in» حرف جر — قبل كده كانوا بيطلعوا صفة من تخمين اللاحقة */
  window.HK_AR_BASE = B;
  window.HK_POS_CLOSED = POS;
})();
