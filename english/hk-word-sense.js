/* ============================================================================
   حكايات · hk-word-sense.js · v1 (build 218)
   معنى الكلمة من الجملة، ومفيش كلمة من غير معنى.
   ----------------------------------------------------------------------------
   اللي كان بيحصل:
     • book في «We book the tickets» كان بيطلع «كتاب» — القاموس بياخد أول معنى
       ومش بيبص على الجملة.
     • rose مالهاش معنى خالص، والشيت مكانش بيفتح أصلًا.
   اللي بيعمله الملف ده:
     ١) قاموس معاني متعددة (اسم / فعل / صفة) لكلمات القصص المشتركة، وبنختار
        المعنى من موقع الكلمة في الجملة.
     ٢) سلسلة جذور أطول (tickets → ticket · rose → rise · hassan's → hassan).
     ٣) قاموس كل القصص (HK_ALL_GLOSS) كطبقة تالتة قبل القواميس العامة.
     ٤) لو لسه مفيش معنى: الشيت بيفتح برضه وبنجيب المعنى من قاموس مجاني،
        ولو النت وقع بنكتب «معنى الكلمة مش متسجل» بدل ما الكلمة تفضل ميتة.
   ES5 · ملف مستقل · من غير مكتبات.
   ========================================================================== */
(function () {
  "use strict";
  if (window.__hkwSense) { return; }
  window.__hkwSense = 1;

  /* ---------- ١) الكلمات اللي ليها أكتر من معنى ---------- */
  var SENSES = {
    book:   { n: "كتاب", v: "يحجز" },
    rose:   { n: "وردة", v: "ارتفع / طلع" },
    ring:   { n: "خاتم", v: "يرن / يتصل" },
    watch:  { n: "ساعة يد", v: "يراقب / يتفرج" },
    light:  { n: "نور", a: "خفيف / فاتح", v: "يولّع" },
    right:  { a: "صح", n: "حق / يمين" },
    left:   { n: "شمال", v: "ساب / مشي", a: "فاضل / متبقي" },
    spring: { n: "ربيع / نابض", v: "ينط", n2: "نبع" },
    fair:   { a: "عدل / عادل", n: "معرض" },
    fall:   { v: "يقع / ينخفض", n: "الخريف" },
    fly:    { v: "يطير", n: "ذبابة" },
    park:   { n: "حديقة", v: "يركن" },
    mean:   { v: "يعني", a: "وحش / بخيل" },
    fine:   { a: "كويس / تمام", n: "غرامة" },
    kind:   { n: "نوع", a: "طيب" },
    mind:   { n: "عقل / بال", v: "يهتم / يمانع" },
    bat:    { n: "مضرب / خفاش" },
    run:    { v: "يجري / يدير", n: "جري" },
    play:   { v: "يلعب", n: "مسرحية" },
    turn:   { v: "يلف / يبقى", n: "دور" },
    rest:   { n: "الباقي / راحة", v: "يرتاح" },
    wave:   { n: "موجة", v: "يلوّح" },
    match:  { n: "ماتش / مباراة", v: "يتطابق" },
    sign:   { n: "علامة / لافتة", v: "يمضي / يشاور" },
    miss:   { v: "يفوّت / يوحشني", n: "آنسة" },
    case:   { n: "حالة / شنطة" },
    point:  { n: "نقطة / فكرة", v: "يشاور" },
    leave:  { v: "يسيب / يمشي", n: "إجازة" },
    lie:    { v: "يكدب / يستلقي", n: "كذبة" },
    saw:    { v: "شاف", n: "منشار" },
    trip:   { n: "رحلة", v: "يتعثر" },
    race:   { n: "سباق / جنس", v: "يتسابق" },
    bank:   { n: "بنك / ضفة" },
    break:  { v: "يكسر", n: "استراحة" },
    change: { v: "يغيّر", n: "تغيير / فكة" },
    charge: { v: "يشحن / يحاسب", n: "شحن / تهمة" },
    check:  { v: "يتأكد / يراجع", n: "فاتورة" },
    close:  { v: "يقفل", a: "قريب" },
    cook:   { v: "يطبخ", n: "طباخ" },
    cost:   { v: "يكلّف", n: "تكلفة" },
    cover:  { v: "يغطي", n: "غطا" },
    cross:  { v: "يعدّي", a: "متضايق" },
    drop:   { v: "يوقع / ينزل", n: "نقطة" },
    face:   { n: "وش", v: "يواجه" },
    fire:   { n: "نار", v: "يطلق / يفصل" },
    form:   { n: "استمارة / شكل", v: "يكوّن" },
    hand:   { n: "إيد", v: "يسلّم" },
    head:   { n: "راس / رئيس", v: "يتجه" },
    hit:    { v: "يضرب", n: "ضربة" },
    hold:   { v: "يمسك / يستنى", n: "مسكة" },
    key:    { n: "مفتاح", a: "أساسي" },
    land:   { n: "أرض", v: "يهبط" },
    last:   { a: "آخر / اللي فات", v: "يكمل / يدوم" },
    lead:   { v: "يقود", n: "رصاص" },
    line:   { n: "سطر / طابور", v: "يصف" },
    mark:   { n: "علامة / درجة", v: "يعلّم" },
    matter: { n: "موضوع", v: "يهم" },
    note:   { n: "ملاحظة / ورقة", v: "يلاحظ" },
    order:  { n: "طلب / ترتيب", v: "يطلب / يأمر" },
    part:   { n: "جزء", v: "يفترق" },
    pass:   { v: "يعدّي / ينجح", n: "تصريح" },
    pay:    { v: "يدفع", n: "راتب" },
    pick:   { v: "يختار / يقطف", n: "اختيار" },
    piece:  { n: "قطعة" },
    place:  { n: "مكان", v: "يحط" },
    plan:   { n: "خطة", v: "يخطط" },
    plant:  { n: "نبتة / مصنع", v: "يزرع" },
    post:   { n: "بريد / منصب", v: "ينشر" },
    pound:  { n: "جنيه / رطل", v: "يدق" },
    present: { n: "هدية / الحاضر", a: "موجود", v: "يقدّم" },
    press:  { v: "يدوس / يضغط", n: "صحافة" },
    print:  { v: "يطبع", n: "طبعة" },
    pull:   { v: "يشد", n: "شدة" },
    push:   { v: "يزق", n: "دفعة" },
    raise:  { v: "يرفع / يربّي", n: "زيادة" },
    rate:   { n: "معدل / سعر", v: "يقيّم" },
    record: { n: "سجل / أسطوانة", v: "يسجل" },
    return: { v: "يرجع", n: "عودة" },
    rock:   { n: "صخرة", v: "يهز" },
    roll:   { v: "يلف / يتدحرج", n: "رغيف / لفافة" },
    row:    { n: "صف / مشاجرة", v: "يجدّف" },
    rule:   { n: "قاعدة", v: "يحكم" },
    rush:   { v: "يستعجل", n: "زحمة" },
    safe:   { a: "آمن", n: "خزنة" },
    scale:  { n: "ميزان / حجم" },
    season: { n: "موسم / فصل" },
    seat:   { n: "كرسي / مكان", v: "يقعد حد" },
    set:    { v: "يحط / يظبط", n: "مجموعة" },
    shake:  { v: "يهز / يرتجف", n: "ميلك شيك" },
    shape:  { n: "شكل", v: "يشكّل" },
    share:  { v: "يشارك", n: "سهم / نصيب" },
    ship:   { n: "سفينة", v: "يشحن" },
    shop:   { n: "محل", v: "يتسوق" },
    shot:   { n: "طلقة / صورة" },
    show:   { v: "يوّرّي", n: "عرض" },
    sink:   { n: "حوض", v: "يغرق" },
    slip:   { v: "يتزحلق / يفلت", n: "ورقة صغيرة" },
    sound:  { n: "صوت", v: "يبدو / يبان" },
    spot:   { n: "مكان / نقطة", v: "يلاحظ" },
    stage:  { n: "مسرح / مرحلة" },
    stand:  { v: "يقف", n: "كشك" },
    start:  { v: "يبدأ", n: "بداية" },
    state:  { n: "حالة / ولاية", v: "يقول" },
    stay:   { v: "يفضل / يقعد", n: "إقامة" },
    step:   { n: "خطوة / درجة", v: "يخطي" },
    stick:  { n: "عصاية", v: "يلزق" },
    store:  { n: "محل / مخزن", v: "يخزن" },
    storm:  { n: "عاصفة" },
    story:  { n: "قصة / دور" },
    strike: { v: "يضرب / يعمل إضراب", n: "إضراب" },
    study:  { v: "يدرس", n: "دراسة / مكتب" },
    subject: { n: "موضوع / مادة", a: "متعلق بـ" },
    suit:   { n: "بدلة", v: "يناسب" },
    supply: { v: "يوفّر", n: "إمدادات" },
    support: { v: "يسند / يدعم", n: "دعم" },
    swing:  { v: "يتحرك / يتأرجح", n: "مرجيحة" },
    switch: { v: "يغيّر / يبدّل", n: "مفتاح" },
    table:  { n: "ترابيزة / جدول" },
    talk:   { v: "يتكلم", n: "كلام / محاضرة" },
    tap:    { v: "يدق / يلمس", n: "صنبور" },
    taste:  { n: "طعم", v: "يدوق" },
    tear:   { v: "يمزّق", n: "دمعة" },
    tell:   { v: "يقول / يحكي" },
    test:   { n: "اختبار", v: "يختبر" },
    tie:    { v: "يربط", n: "كرافة" },
    tip:    { n: "بقشيش / طرف", v: "يقلب" },
    top:    { n: "قمة", a: "أعلى" },
    touch:  { v: "يلمس", n: "لمسة" },
    train:  { n: "قطر", v: "يتدرب" },
    treat:  { v: "يعامل / يعزم", n: "حاجة حلوة" },
    trust:  { v: "يثق", n: "ثقة" },
    try:    { v: "يحاول / يجرب", n: "محاولة" },
    type:   { n: "نوع", v: "يكتب على الكيبورد" },
    value:  { n: "قيمة", v: "يقدّر" },
    view:   { n: "منظر / رأي", v: "يشوف" },
    voice:  { n: "صوت" },
    walk:   { v: "يمشي", n: "مشية" },
    wash:   { v: "يغسل", n: "غسيل" },
    wear:   { v: "يلبس", n: "لبس" },
    weigh:  { v: "يوزن" },
    wind:   { n: "ريح", v: "يلف" },
    wish:   { v: "يتمنى", n: "أمنية" },
    wonder: { v: "يتساءل", n: "عجب" },
    work:   { v: "يشتغل", n: "شغل" },
    wound:  { n: "جرح", v: "يجرح" },
    plate:  { n: "طبق" },
    bill:   { n: "فاتورة / منقار" },
    board:  { n: "لوح / مجلس", v: "يركب" },
    box:    { n: "صندوق", v: "يعمل بوكس" },
    brush:  { n: "فرشة", v: "يفرش" },
    call:   { v: "ينادي / يتصل", n: "مكالمة" },
    coach:  { n: "مدرب / عربية" },
    cold:   { a: "بارد", n: "برد / زكام" },
    deal:   { n: "صفقة", v: "يتعامل" },
    figure: { n: "شخص / هيئة", v: "يفهم" },
    field:  { n: "مجال / حقل" },
    draw:   { v: "يرسم / يسحب", n: "تعادل" },
    serve:  { v: "يقدّم / يخدم", n: "يقدّم" },
    tough:  { a: "صعب / قاسي" },
    hardly: { a: "بالكاد" },
    once:   { a: "مرة / في يوم من الأيام" },
    fit:    { v: "يناسب", a: "لائق" },
    gift:   { n: "هدية / موهبة" },
    glass:  { n: "كوباية / إزاز" },
    ground: { n: "أرض", a: "مطحون" },
    guard:  { n: "حارس", v: "يحرص" },
    iron:   { n: "حديد / مكواة", v: "يكوي" },
    jam:    { n: "مربى / زحمة" },
    load:   { n: "حمل", v: "يحمّل" },
    lock:   { n: "قفل", v: "يقفل" },
    mark2:  { n: "علامة" },
    nail:   { n: "مسمار / ضفر", v: "يدق مسمار" },
    object: { n: "شيء", v: "يعترض" },
    pack:   { v: "يحزم", n: "علبة / مجموعة" },
    pain:   { n: "وجع" },
    paper:  { n: "ورق / جورنال" },
    pool:   { n: "حمام سباحة / بركة", v: "يجمع (فلوس)" },
    bark:   { n: "نباح / لحاء الشجر", v: "ينبح" },
    seal:   { n: "فقمة / ختم", v: "يختم / يقفل" },
    sole:   { n: "نعل", a: "وحيد / الوحيد" },
    practice: { n: "تمرين", v: "يتمرن" },
    prize:  { n: "جايزة" },
    promise: { v: "يوعد", n: "وعد" },
    rain:   { n: "مطر", v: "تمطر" },
    range:  { n: "مدى / سلسلة" },
    ring2:  { n: "خاتم" },
    root:   { n: "جذر" },
    shop2:  { n: "محل" },
    staff:  { n: "طاقم / عصاية" },
    stock:  { n: "مخزون / سهم" },
    train2: { n: "قطر" },
    wound2: { n: "جرح" },
    treat2: { v: "يعامل" },
    will:   { v: "هـ (مستقبل)", n: "إرادة / وصية" }
  };


  /* ---------- ١ب) كلمات القصص اللي مش في أي قاموس ---------- */
  var EXTRA = {
    "rung": "درجة السلم", "original": "أصلي / أصلي مش صورة", "signal": "إشارة",
    "client": "عميل", "association": "جمعية", "passenger": "راكب", "bit": "قطعة / شوية",
    "metre": "متر", "meter": "عداد / متر", "exchange": "تبادل / يستبدل", "tax": "ضريبة",
    "text": "نص", "death": "موت", "storage": "مخزن / تخزين", "drawn": "مرسوم / مسحوب",
    "twelfth": "الثاني عشر", "twenty-five": "خمسة وعشرين", "twenty-six": "ستة وعشرين",
    "twenty-eighth": "الثامن والعشرين", "april": "أبريل", "july": "يوليو", "hi": "أهلاً",
    "yeah": "أيوه", "okay": "تمام", "ok": "تمام", "boss": "رئيس العمل", "packet": "كيس صغير",
    "packets": "أكياس صغيرة", "tissues": "مناديل", "tissue": "مناديل ورق", "flour": "دقيق",
    "needle": "إبرة", "tailor": "خياط", "prince": "أمير", "librarian": "أمين المكتبة",
    "headphones": "سماعات", "hop": "ينط / ينقز", "tahrir": "التحرير (ميدان)",
    "eastern": "شرقي", "cafe": "مقهى", "driver": "سواق", "player": "لاعب",
    "lifts": "يرفع / مصاعد", "parks": "حدائق / يركن", "locks": "أقفال / يقفل",
    "i've": "أنا (اختصار I have)", "i'd": "كنت هـ (اختصار I would / I had)",
    "i'm": "أنا (اختصار I am)", "it's": "هو/هي (اختصار it is)", "that's": "ده (اختصار that is)",
    "don't": "لا (اختصار do not)", "doesn't": "لا (اختصار does not)", "didn't": "ما (اختصار did not)",
    "can't": "مش قادر (اختصار cannot)", "won't": "مش هـ (اختصار will not)",
    "you're": "إنت (اختصار you are)", "here's": "هنا (اختصار here is)", "where's": "فين (اختصار where is)",
    "let's": "خلينا (اختصار let us)", "we're": "إحنا (اختصار we are)", "they're": "هم (اختصار they are)",
    "spraying": "بيرشّ / يرش", "spray": "يرش / رشة", "population": "عدد السكان", "editor": "محرر",
    "cheers": "في صحتك / هتاف", "cupboard": "دولاب", "app": "تطبيق", "thirty-one": "واحد وتلاتين",
    "softened": "بقى أنعم / لطّف", "soften": "يلطّف / ينعّم", "camera": "كاميرا", "ear": "ودن",
    "fishermen": "صيادين", "fisherman": "صياد", "hilal": "هلال", "grandfather": "جد",
    "grandmother": "جدة", "neighbour": "جار", "neighbor": "جار", "whistle": "يصفر / صفارة",
    "shelf": "رف", "shelves": "رفوف", "candle": "شمعة", "candles": "شمع", "rope": "حبل",
    "basket": "سلة", "towel": "فوطة", "pillow": "مخدة", "blanket": "بطانية", "ladder": "سلم"
  };

  /* ---------- ٢) أفعال شاذة ---------- */
  var IRREG = {
    rose: "rise", risen: "rise", sang: "sing", sung: "sing", drank: "drink", drunk: "drink",
    ate: "eat", eaten: "eat", gave: "give", given: "give", took: "take", taken: "take",
    wrote: "write", written: "write", spoke: "speak", spoken: "speak", broke: "break",
    broken: "break", chose: "choose", chosen: "choose", drove: "drive", driven: "drive",
    flew: "fly", flown: "fly", grew: "grow", grown: "grow", knew: "know", known: "know",
    threw: "throw", thrown: "throw", wore: "wear", worn: "wear", woke: "wake", woken: "wake",
    stole: "steal", stolen: "steal", hid: "hide", hidden: "hide", bit: "bite", bitten: "bite",
    fell: "fall", fallen: "fall", forgot: "forget", forgotten: "forget", began: "begin",
    begun: "begin", swam: "swim", swum: "swim", shook: "shake", shaken: "shake",
    went: "go", gone: "go", came: "come", saw: "see", seen: "see", made: "make",
    said: "say", told: "tell", thought: "think", brought: "bring", bought: "buy",
    caught: "catch", taught: "teach", felt: "feel", left: "leave", kept: "keep",
    held: "hold", stood: "stand", sat: "sit", ran: "run", slept: "sleep", heard: "hear",
    lost: "lose", paid: "pay", met: "meet", sent: "send", spent: "spend", built: "build",
    won: "win", became: "become", understood: "understand", sold: "sell", fed: "feed",
    led: "lead", fought: "fight", lent: "lend", meant: "mean", got: "get", gotten: "get",
    did: "do", done: "do", had: "have", was: "be", were: "be", been: "be", is: "be", are: "be"
  };

  /* ---------- ٣) جذور الكلمة ---------- */
  var NO_LEMMA = { hardly: 1, once: 1, tough: 1, only: 1, early: 1, likely: 1, lonely: 1, lovely: 1, friendly: 1, silly: 1, ugly: 1, easy: 1, busy: 1 };
  function bases(w) {
    var out = [w];
    if (NO_LEMMA[w]) { return out; }
    if (IRREG[w]) { out.push(IRREG[w]); }
    if (/[a-z]'s$/.test(w)) { out.push(w.replace(/'s$/, "")); }
    if (/ies$/.test(w)) { out.push(w.slice(0, -3) + "y"); }
    if (/ied$/.test(w)) { out.push(w.slice(0, -3) + "y"); }
    if (/es$/.test(w)) { out.push(w.slice(0, -2)); }
    if (/s$/.test(w)) { out.push(w.slice(0, -1)); }
    if (/ed$/.test(w)) { out.push(w.slice(0, -2)); out.push(w.slice(0, -1)); out.push(w.slice(0, -2) + "e"); }
    if (/ing$/.test(w)) { out.push(w.slice(0, -3)); out.push(w.slice(0, -3) + "e"); }
    if (/er$/.test(w)) { out.push(w.slice(0, -2)); }
    if (/est$/.test(w)) { out.push(w.slice(0, -3)); }
    if (/ly$/.test(w)) { out.push(w.slice(0, -2)); }
    if (/([bcdfgklmnprstvz])\1(ed|ing|er|est)$/.test(w)) { out.push(w.replace(/([bcdfgklmnprstvz])\1(ed|ing|er|est)$/, "$1")); }
    return out;
  }

  /* ---------- ٤) نوع الكلمة من الجملة ---------- */
  var DET = { a: 1, an: 1, the: 1, my: 1, your: 1, his: 1, her: 1, its: 1, our: 1, their: 1, this: 1, that: 1, these: 1, those: 1, some: 1, any: 1, every: 1, each: 1, no: 1, another: 1, one: 1, two: 1, three: 1, "a's": 1 };
  var SUBJ = { i: 1, you: 1, we: 1, they: 1, he: 1, she: 1, it: 1, who: 1, that: 1 };
  var AUX = { to: 1, will: 1, would: 1, can: 1, could: 1, should: 1, must: 1, may: 1, might: 1, do: 1, does: 1, did: 1, not: 1, "don't": 1, "doesn't": 1, "didn't": 1, "won't": 1, "can't": 1, "couldn't": 1, "shouldn't": 1, have: 1, has: 1, had: 1, am: 1, is: 1, are: 1, was: 1, were: 1, be: 1, been: 1, please: 1, then: 1, and: 1, so: 1, but: 1, if: 1, when: 1, because: 1 };
  var BE = { am: 1, is: 1, are: 1, was: 1, were: 1, be: 1, been: 1, "isn't": 1, "wasn't": 1, "aren't": 1, "weren't": 1 };
  var DEG = { very: 1, so: 1, too: 1, quite: 1, really: 1, more: 1, most: 1, less: 1, extremely: 1, pretty: 1, almost: 1, nearly: 1 };

  function prevWord(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var i = s.indexOf(" " + w + " ");
    if (i < 0) { return ""; }
    var before = s.slice(0, i).trim().split(/\s+/);
    return before[before.length - 1] || "";
  }

  function nextWord(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var i = s.indexOf(" " + w + " ");
    if (i < 0) { return ""; }
    var after = s.slice(i + w.length + 2).trim().split(/\s+/);
    return after[0] || "";
  }

  function posInSentence(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var i = s.indexOf(" " + w + " ");
    if (i < 0) { return ""; }
    var before = s.slice(0, i).trim().split(/\s+/);
    var after = s.slice(i + w.length + 2).trim().split(/\s+/);
    var prev = before[before.length - 1] || "";
    var prev2 = before[before.length - 2] || "";
    var next = after[0] || "";
    if (BE[prev]) { return "be"; }
    if (DEG[prev] && !DET[prev2]) { return "a"; }
    if (AUX[prev] || SUBJ[prev] || (SUBJ[prev2] && AUX[prev])) { return "v"; }
    if (DET[prev]) { return "n"; }
    var pc2 = "";
    try { pc2 = String((window.HK_POS || {})[prev] || ""); } catch (e) { pc2 = ""; }
    if (DET[prev2] && !next && pc2.charAt(0) === "a") { return "n"; }   /* a red rose. (مش the water rose) */
    if (IRREG[w]) { return "v"; }                 /* the sun rose over … */
    if (/ed$|ing$/.test(w)) { return "v"; }
    if (/ly$/.test(prev)) { return "a"; }
    /* حرف جر بعد الكلمة مش دليل اسم (Prices fall in winter) — الأداة قبلها هي الدليل */
    return "";
  }

  function senseOf(w, sentence) {
    var S = SENSES[w];
    if (!S) { return ""; }
    var p = posInSentence(w, sentence);
    /* What does this word mean? — بعد does / did / do = فعل */
    if (S.v && /\b(does|did|do|doesn't|didn't|don't)\b/i.test(String(sentence || "").split(w)[0] || "")) {
      var tail = String(sentence || "").split(new RegExp("\\b" + w + "\\b"))[0] || "";
      if (/\b(does|did|do|doesn't|didn't|don't)\b\s*(this|that|the|your|his|her|these|those)?\s*(\w+\s*){0,3}$/i.test(tail)) { return S.v; }
    }
    /* نبع ميه: spring = نبع لو الجملة فيها كلام عن ميه أو بئر */
    if (w === "spring" && S.n2 && /(water|river|well|stream|drink|springs|flow)/i.test(String(sentence || ""))) { return S.n2; }
    var pw = prevWord(w, sentence);
    var pv = "";
    try { pv = String((window.HK_POS || {})[pw] || ""); } catch (e) { pv = ""; }
    var prevIsVerb = pv.indexOf("v") >= 0 || !!IRREG[pw] || /ed$/.test(pw) ||
      /^(is|was|are|were|be|been|look|looks|looked|seem|seems|seemed|feel|feels|felt|go|goes|went|sound|sounds|sounded|taste|tastes|tasted)$/.test(pw);
    /* went fine · looked calm: بعد فعل = صفة (بس لما مفيش قرينة أوضح) */
    if (!p && S.a && prevIsVerb) { return S.a; }
    /* last year / last night: قبل اسم وقت = صفة */
    if (!p && S.a && /^(year|years|month|week|day|night|summer|winter|spring|autumn|time|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/.test(nextWord(w, sentence))) { return S.a; }
    /* nothing left / no charge left: بعد اسم وآخر الجملة = صفة */
    if (!p && S.a && !nextWord(w, sentence) && !DET[pw]) { return S.a; }
    /* a kind teacher: أداة + الكلمة + اسم = صفة */
    /* Fine. — الكلمة أول جملة بحرف كبير ومفيش بعدها اسم = صفة */
    if (w === "fine" && !pw) { return S.a; }
    /* kind: noun بس في «a kind of» */
    if (w === "kind" && nextWord(w, sentence) !== "of") { return S.a || S.n; }
    /* أمر في أول الجملة: Draw the curtains / Sound the alarm = فعل */
    if (!pw && S.v) { return S.v; }
    /* بعد فاعل وقبل صفة: the plan sounds good = فعل */
    if (!p && S.v) {
      var na = nextWord(w, sentence);
      var ac = "";
      try { ac = String((window.HK_POS || {})[na] || ""); } catch (e) { ac = ""; }
      if (na && ac.indexOf("a") >= 0 && ac.indexOf("n") < 0) { return S.v; }
    }
    /* a figure of 20 / per cent = رقم */
    if (w === "figure" && /(percent|per cent|\d|figures|sales|price)/i.test(String(sentence || ""))) { return "رقم"; }
    /* seal: فقمة في سياق البحر · ختم غير كده */
    if (w === "seal" && S.n) {
      if (/\b(sea|swim|swam|swimming|boat|ocean|water|beach|fish|ice)\b/i.test(String(sentence || ""))) { return "فقمة"; }
      return "ختم";
    }
    /* sole: نعل البوت · وحيد في غير كده */
    if (w === "sole" && S.n) {
      if (/\b(shoe|shoes|boot|boots|foot|feet|sandal|socks?)\b/i.test(String(sentence || ""))) { return "نعل"; }
      return "وحيد / الوحيد";
    }
    /* charge: شحن للموبايل · تهمة في المحكمة */
    if (w === "charge") {
      if (/(phone|battery|charger|power|electric)/i.test(String(sentence || ""))) { return "شحن"; }
      if (/(court|judge|police|crime|murder|accuse)/i.test(String(sentence || ""))) { return "تهمة"; }
    }
    /* field of medicine = مجال · field of wheat = حقل */
    if (w === "field" && S.n) {
      if (/(wheat|corn|rice|grass|crop|cows|sheep|flowers|trees|farm)/i.test(String(sentence || ""))) { return "حقل"; }
      return "مجال";
    }
    /* بعد الكلمة حرف جر أو ظرف ومفيش اسم بعدها = فعل (Prices fall in winter) */
    if (!p && S.v && /^(in|of|to|at|on|for|with|from|by|into|over|under|up|down|again|out|off|back|away)$/.test(nextWord(w, sentence))) { return S.v; }
    /* match: a football match = اسم · the colours match = فعل */
    if (w === "match" && S.v) {
      var nm = nextWord(w, sentence);
      if (DET[pw] || /^(football|final|first|last|big|small|next|second|third|cup|boxing|tennis|return)$/.test(pw)) { return S.n; }
      if (!nm || /^(the|a|an|with|to|in|at|for)$/.test(nm) === false || !nm) { return S.v; }
      return S.v;
    }
    /* left بعد فعل حركة = اتجاه */
    if (w === "left" && /^(go|goes|went|turn|turns|turned|look|looks|looked|walk|walks|walked|move|moves|moved)$/.test(pw)) { return S.n || S.a || ""; }
    /* left في آخر جملة/قبل and بعد اسم = فاضل */
    if (w === "left" && S.a) {
      var nl = nextWord(w, sentence);
      if ((!nl || nl === "and" || nl === "but" || nl === "or") && !DET[pw] && !/^(he|she|it|they|we|i|you)$/.test(pw)) { return S.a; }
    }
    /* the last minute: أداة + الكلمة + اسم بعدها = صفة (مش لما الكلمة في آخر الجملة) */
    if (p === "n" && !S.n && S.a) {
      var nx3 = nextWord(w, sentence);
      var nc3 = "";
      try { nc3 = String((window.HK_POS || {})[nx3] || ""); } catch (e) { nc3 = ""; }
      if (nx3 && nc3.indexOf("n") >= 0) { return S.a; }
      p = "";
    }
    /* kind eyes / kind teacher: الكلمة قبل اسم = صفة */
    if (!p && S.a) {
      var nx2 = nextWord(w, sentence);
      if (nx2) {
        var nc2 = "";
        try { nc2 = String((window.HK_POS || {})[nx2] || ""); } catch (e) { nc2 = ""; }
        if (nc2.indexOf("n") >= 0 && nc2.indexOf("v") < 0) { return S.a; }
      }
    }
    if (S.a && p === "n") {
      var nx = nextWord(w, sentence);
      if (nx) {
        var nc = "";
        try { nc = String((window.HK_POS || {})[nx] || ""); } catch (e) { nc = ""; }
        if (nc.indexOf("n") >= 0) { p = "a"; }
      }
    }
    if (p === "be") { return (S.a || S.v || S.n || ""); }
    if (p === "v" && S.v) { return S.v; }
    if (p === "a" && S.a) { return S.a; }
    if (p === "n" && S.n) { return S.n; }
    /* فعل شاذ (rose / fell / broke) بعد فاعل = فعل، مش اسم */
    if (!p && IRREG[w] && S.v) { return S.v; }
    /* مفيش قرينة واضحة: الاسم لو موجود، وإلا الفعل */
    return S.n || S.v || S.a || "";
  }

  /* ---------- ٥) قاموس مجاني: بس لو كل الطبقات فشلت ---------- */
  var CACHE_KEY = "hk_wsense_net_v1";
  function netCache() { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function netPut(w, v) { try { var c = netCache(); c[w] = v; localStorage.setItem(CACHE_KEY, JSON.stringify(c)); } catch (e) {} }
  function fetchMeaning(w) {
    var c = netCache();
    if (c[w]) { return Promise.resolve(c[w]); }
    var url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(w);
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var to = setTimeout(function () { try { if (ctrl) { ctrl.abort(); } } catch (e) {} }, 7000);
    return fetch(url, ctrl ? { signal: ctrl.signal } : {})
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(to);
        var def = "";
        try {
          var m = (j && j[0] && j[0].meanings) || [];
          for (var i = 0; i < m.length && !def; i++) {
            var d = (m[i].definitions || [])[0];
            if (d && d.definition) { def = m[i].partOfSpeech + ": " + d.definition; }
          }
        } catch (e) {}
        if (def) { netPut(w, def); }
        return def;
      })
      .catch(function () { clearTimeout(to); return ""; });
  }

  /* ---------- ٦) المعنى الكامل ---------- */
  function resolve(word, sentence) {
    var w = String(word || "").toLowerCase().replace(/[^a-z' -]/g, "").trim();
    if (!w) { return ""; }
    var R = (window.R || {});
    var story = R.story || null;
    var gloss = (story && story.gloss) || {};
    var all = window.HK_ALL_GLOSS || {};
    var bs = bases(w);

    /* (أ) الكلمات المشتركة اللي ليها أكتر من معنى: الجملة هي اللي تحدد */
    var sen = senseOf(w, sentence);
    if (sen) { return sen; }
    /* نفس الكلمة في صيغة تانية (sounds → sound · figures → figure) */
    for (var si = 0; si < bs.length; si++) {
      if (bs[si] !== w && SENSES[bs[si]]) { var sen2 = senseOf(bs[si], sentence); if (sen2) { return sen2; } }
    }

    /* (ب) معنى القصة نفسها */
    if (gloss[w]) { return gloss[w]; }

    /* (ج) قاموس كل القصص */
    if (all[w]) { return all[w]; }

    /* (د) القواميس العامة */
    var banks = [window.HK_MSA, window.HK_AR_BASE, window.HK_AR_EXTRA, window.HK_POS_CLOSED];
    for (var b = 0; b < banks.length; b++) {
      if (banks[b] && banks[b][w]) { return banks[b][w]; }
    }

    if (EXTRA[w]) { return EXTRA[w]; }
    try { if (window.HK_WORD_EXTRA2 && window.HK_WORD_EXTRA2[w]) { return window.HK_WORD_EXTRA2[w]; } } catch (e) {}

    /* (هـ) الجذر في كل الطبقات */
    for (var i = 0; i < bs.length; i++) {
      var k = bs[i];
      if (k === w) { continue; }
      if (gloss[k]) { return gloss[k]; }
      if (all[k]) { return all[k]; }
      for (var b2 = 0; b2 < banks.length; b2++) {
        if (banks[b2] && banks[b2][k]) { return banks[b2][k]; }
      }
      if (EXTRA[k]) { return EXTRA[k]; }
      try { if (window.HK_WORD_EXTRA2 && window.HK_WORD_EXTRA2[k]) { return window.HK_WORD_EXTRA2[k]; } } catch (e) {}
    }
    return "";
  }

  /* ---------- ٧) الشيت ---------- */
  function open(word, si, sentence) {
    var SH = window.SH;
    if (!SH) { return; }
    var key = String(word || "").replace(/[\u2019]/g, "'").toLowerCase();
    SH.word = word; SH.key = key; SH.ctx = sentence || "";
    var ar = resolve(word, sentence);
    if (/^[A-Z][a-z]/.test(String(word || ""))) {
      /* الاسم اللي جاي من القاموس التكميلي (ترجمة صوتية) = اسم علم */
      var x2 = null;
      try { x2 = window.HK_WORD_EXTRA2 || null; } catch (e) { x2 = null; }
      if (!ar) { ar = "اسم علم (اسم شخص أو مكان)"; }
      else if (x2 && (x2[key] === ar)) { ar = "اسم علم (" + ar + ")"; }
    }
    SH.ar = ar;
    var S = window.S || {};
    if (S.words && S.words[key] && S.words[key].ar) { SH.ar = S.words[key].ar; }
    var wEl = document.getElementById("shWord");
    var mEl = document.getElementById("shMean");
    if (wEl) { wEl.textContent = word; }
    try { if (window.paintPos) { window.paintPos(word, key); } } catch (e) {}
    var cEl = document.getElementById("shCtx");
    if (cEl) { cEl.textContent = SH.ctx; }
    if (mEl) { mEl.textContent = SH.ar || "الكلمة مش في القاموس — بندوّر على معناها"; }
    var btn = document.getElementById("shAdd");
    if (btn) {
      if (S.words && S.words[key]) { btn.textContent = "✓ محفوظة في مكتبتك — اضغط للحذف"; btn.classList.add("saved"); }
      else { btn.textContent = "＋ أضف الكلمة للمكتبة"; btn.classList.remove("saved"); }
    }
    var bg = document.getElementById("sheetBg"), sh = document.getElementById("sheet");
    if (bg) { bg.classList.add("on"); }
    if (sh) { sh.classList.add("on"); }
    try { if (window.speak) { window.speak(word, "en-US", 0.85); } } catch (e) {}

    /* لسه مفيش معنى؟ بنجيبه من النت ونكتبه في نفس المكان */
    if (!SH.ar) {
      var base = bases(key).filter(function (x) { return x !== key; })[0] || key;
      fetchMeaning(base).then(function (def) {
        if (!def) {
          if (String((wEl && wEl.textContent) || "").toLowerCase() === String(word).toLowerCase() && mEl) {
            mEl.textContent = "مفيش معنى مسجّل للكلمة دي في القاموس";
          }
          return;
        }
        if (String((wEl && wEl.textContent) || "").toLowerCase() !== String(word).toLowerCase()) { return; }
        var line = "معنى الكلمة (من القاموس): " + def;
        SH.ar = line;
        if (mEl) { mEl.textContent = line; }
      });
    }
  }

  window.openSheet = function (word, si, sentence) { open(word, si, sentence); };
  window.__hkwSenseResolve = resolve;
})();
