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
    beat:   { v: "يهزم", n: "ضربة" },
    will:   { n: "إرادة / وصية", v: "هـ (سوف)" },
    can:    { v: "يقدر", n: "علبة" },
    own:    { a: "بتاعه / الخاص", v: "يملك" },
    second: { a: "تاني", n: "ثانية (وقت)", v: "يأيّد", d: "ثانيًا / في المركز التاني"},
    leaf:   { n: "ورقة شجر", n2: "إجازة" },
    leaves: { n: "ورق شجر", v: "يغادر / يترك", n2: "إجازات" },
    lot:    { n: "كمية / كتير", n2: "ساحة" },
    single: { a: "واحد / فردي", n: "فردي (أغنية)" },
    back:   { n: "ضهر", v: "يرجع", a: "خلفي", d: "يرجع / لورا" },
    draw:   { v: "يرسم / يسحب", n: "تعادل" },
    sound:  { n: "صوت", v: "يبدو / يبان", a: "سليم" },
    train:  { n: "قطر", v: "يتدرّب / يدرّب" },
    stop:   { v: "يقف / يوقف", n: "محطة / توقف" },
    cut:    { v: "يقطع", n: "قطع / جرح" },
    name:   { n: "اسم", v: "يسمّي" },
    water:  { n: "مية", v: "يسقي" },
    work:   { n: "شغل", v: "يشتغل" },
    look:   { v: "يبص / يشوف", n: "نظرة" },
    question: { n: "سؤال", v: "يسأل" },
    report: { n: "تقرير", v: "يبلّغ / يشتكي" },
    address:{ n: "عنوان", v: "يخاطب / يوجّه كلام" },
    file:   { n: "ملف", v: "يحفظ في ملف" },
    need:   { v: "يحتاج", n: "حاجة / احتياج" },
    help:   { v: "يساعد", n: "مساعدة" },
    well:   { d: "كويس / تمام", n: "بير ميه", a: "بخير / سليم", v: "يتدفّق / ينبع"},
    over:   { p: "فوق / على", a: "خلص / انتهى" },
    still:  { d: "لسه / ما زال", a: "ساكن / بدون حركة", v: "يهدّي / يسكّن"},

    off:    { d: "مقفول / بعيد", v: "يمشي / يقفل" },
    even:   { d: "حتى", a: "متساوي" },
    flat:   { n: "شقة", a: "مفلطح / مسطّح" },
    worth:  { a: "يستحق", n: "قيمة" },
    fish:   { n: "سمك", v: "يصطاد سمك" },
    wind:   { n: "ريح", v: "يلف" },
    register: { n: "سجل", v: "يسجّل" },
    cry:    { v: "يعيّط / يصرخ", n: "صرخة / عياط" },
    copy:   { n: "نسخة", v: "ينسخ" },
    warm:   { a: "دافي", v: "يسخّن" },
    empty:  { a: "فاضي", v: "يفضي" },
    evening: { n: "مسا / ليل", v: "يسوّي / يعادل"},
    quiet:  { a: "هادي / ساكت", v: "يسكّت", n: "سكون / هدوء", d: "بهدوء"},
    slow:   { a: "بطيء", v: "يبطّأ" },
    fast:   { a: "سريع", v: "يصوم", d: "بسرعة" },
    near:   { a: "قريب", v: "يقرب من", p: "جنب / قريب من", d: "قريب / على وشك"},
    long:   { a: "طويل", v: "يشتاق / يتلهف", d: "لمدة طويلة / طويلًا"},
    front:  { n: "قدام / واجهة", a: "أمامي", v: "يواجه"},
    sentence: { n: "جملة", v: "يحكم على" },
    house:  { n: "بيت", v: "يسكن / يضم" },
    number: { n: "رقم", v: "يرقّم", a: "أكثر عددًا"},
    station: { n: "محطة", v: "يحط / ينشر" },
    phone:  { n: "تليفون", v: "يتصل / يكلّم" },
    floor:  { n: "أرضية / دور", v: "يدهش" },
    coat:   { n: "بالطو / طبقة", v: "يغطّي" },
    market: { n: "سوق", v: "يسوّق" },
    silence: { n: "سكوت", v: "يسكّت" },
    sleep:  { n: "نوم", v: "ينام" },
    price:  { n: "سعر", v: "يسعّر" },
    chair:  { n: "كرسي", v: "يرأس (اجتماع)" },
    move:   { v: "يتحرك / ينقل", n: "حركة / نقلة" },
    building: { n: "مبنى", v: "يبني" },
    company: { n: "شركة / صحبة" },
    corner: { n: "ناصية / ركن", v: "يحاصر" },
    class:  { n: "فصل / طبقة", v: "يصنّف" },
    full:   { a: "مليان / كامل", v: "يملا" },
    past:   { n: "الماضي", a: "اللي فات", p: "بعد / فوق" },
    times:  { n: "مرات / أضعاف", v: "يوقّت / يقيس الوقت" },
    time:   { n: "وقت", v: "يوقّت / يقيس الوقت" },
    little: { a: "صغير", d: "شوية", n: "القليل"},
    good:   { a: "كويس", n: "الخير", d: "كويس / تمام"},
    board:  { n: "لوح / مجلس", v: "يركب" },
    owner:  { n: "صاحب / مالك" }, worker: { n: "عامل" }, teacher: { n: "مدرّس" },
    driver: { n: "سواق" }, singer: { n: "مغنّي" }, writer: { n: "كاتب" },
    reader: { n: "قارئ" }, player: { n: "لاعب" }, buyer: { n: "مشتري" },
    seller: { n: "بائع" }, farmer: { n: "فلاح" }, builder: { n: "بنّاء" },
    keeper: { n: "حارس / أمين" }, helper: { n: "مساعد" },
    side:   { n: "جنب / جانب", v: "ينحاز" },
    photograph: { n: "صورة", v: "يصوّر" },
    bridge: { n: "جسر", v: "يعبّر / يربط" },
    sun:    { n: "شمس", v: "يتشمّس" },
    thin:   { a: "رفيع / نحيف", v: "يخفّف" },
    wet:    { a: "مبلول", v: "يبلّل" },
    buy:    { v: "يشتري", n: "شراء" },
    air:    { n: "هوا", v: "يبث / يهوّي" },
    calm:   { a: "هادي", v: "يهدّي", n: "هدوء / سكون" },
    black:  { a: "أسود", v: "يسوّد" },
    best:   { a: "الأحسن", v: "يتفوق على" },
    green:  { a: "أخضر", n: "خضرة" },
    repair: { v: "يصلّح", n: "تصليح" },
    reason: { n: "سبب", v: "يستنتج" },
    bottle: { n: "إزازة", v: "يعبّي" },
    chain:  { n: "جنزير / سلسلة", v: "يسلسل" },
    crowd:  { n: "زحمة", v: "يتزاحم" },
    march:  { v: "يسير في مسيرة", n: "مسيرة" },
    witness: { n: "شاهد", v: "يشهد" },
    feel:   { v: "يحس", n: "إحساس" },
    farm:   { n: "مزرعة", v: "يزرع" },
    medicine: { n: "دوا / طب" },
    think:  { v: "يفكر", n: "تفكير" },
    wheel:  { n: "عجلة", v: "يدفع / يلف" },
    complete: { a: "كامل", v: "يكمّل" },
    salt:   { n: "ملح", v: "يملّح" },
    love:   { v: "يحب", n: "حب" },
    result: { n: "نتيجة", v: "ينتج" },
    middle: { n: "وسط", a: "أوسط" },
    bet:    { v: "يراهن", n: "رهان" },
    sell:   { v: "يبيع", n: "بيع" },
    roof:   { n: "سطح", v: "يغطّي بسقف" },
    hollow: { a: "مجوّف", n: "تجويف" },
    clean:  { a: "نضيف", v: "ينضف" },
    condition: { n: "حالة / شرط", v: "يكيّف" },
    mistake: { n: "غلطة", v: "يغلط" },
    public: { a: "عام", n: "الناس" },
    shift:  { n: "وردية", v: "يزحزح / يغيّر" },
    thanks: { v: "يشكر", n: "شكر" },
    swallow: { v: "يبلع", n: "عصفور سنونو" },
    map:    { n: "خريطة", v: "يرسم خريطة" },
    dust:   { n: "تراب / غبار", v: "ينفض التراب" },
    pity:   { n: "شفقة", v: "يرثي" },
    smile:  { v: "يبتسم", n: "ابتسامة" },
    date:   { n: "تاريخ", n2: "بلح", v: "يؤرّخ" },
    milk:   { n: "لبن", v: "يحلب" },
    snow:   { n: "تلج", v: "بيتلّج" },
    stone:  { n: "حجر", v: "يرجم" },
    notice: { v: "يلاحظ", n: "إشعار" },
    joke:   { n: "نكتة", v: "يهزر" },
    mirror: { n: "مراية", v: "يعكس" },
    visit:  { v: "يزور", n: "زيارة" },
    clear:  { a: "واضح", v: "يوضّح" },
    ready:  { a: "جاهز", v: "يجهّز" },
    band:   { n: "شريطة / فرقة", v: "يتوحّد" },
    captain: { n: "كابتن / قائد", v: "يقود" },
    party:  { n: "حفلة / حزب" },
    sense:  { n: "حس / معنى", v: "يحس" },
    reach:  { v: "يوصل لـ", n: "مدى / متناول" },
    blind:  { a: "أعمى", v: "يعمي" },
    arrest: { v: "يقبض على", n: "قبض / توقيف" },
    horse:  { n: "حصان" },
    counter: { n: "كاونتر / عداد", v: "يعارض" },
    cop:    { n: "شرطي", v: "يقبض على" },
    proof:  { n: "دليل", a: "مقاوم" },
    quality: { n: "جودة / صفة" },
    sample: { n: "عينة", v: "يجرّب" },
    castle: { n: "قلعة" },
    standard: { n: "معيار", a: "قياسي" },
    care:   { v: "يهتم", n: "اهتمام / رعاية" },
    mine:   { n: "بتاعي", v: "يعدّن" },
    cart:   { n: "عربية / كارو", v: "يشيل في عربية" },
    jar:    { n: "برطمان" },
    knock:  { v: "يخبط", n: "خبطة" },
    dry:    { a: "ناشف", v: "ينشّف" },
    stamp:  { n: "طابع", v: "يختم / يدوس" },
    low:    { a: "واطي", v: "يخوّر" },
    message: { n: "رسالة", v: "يبعت رسالة" },
    program: { n: "برنامج", v: "يبرمج" },
    account: { n: "حساب", v: "يفسّر" },
    build:  { v: "يبني", n: "بناء" },
    shout:  { v: "يصرخ", n: "صرخة" },
    save:   { v: "يوفّر / ينقذ", n: "توفير" },
    knife:  { n: "سكينة" },
    gold:   { n: "دهب", a: "دهبي" },
    neck:   { n: "رقبة" },
    hurry:  { n: "عجلة", v: "يستعجل" },
    patient: { a: "صبور", n: "مريض" },
    sky:    { n: "سما" },
    purpose: { n: "هدف / غرض" },
    widow:  { n: "أرملة" },
    surface: { n: "سطح", v: "يطلع للسطح" },
    nice:   { a: "لطيف" },
    rope:   { n: "حبل", v: "يربط بحبل" },
    lunch:  { n: "غدا", v: "يتغدى" },
    awake:  { a: "صاحي", v: "يصحّي" },
    detail: { n: "تفصيلة", v: "يفصّل" },
    fruit:  { n: "فاكهة" },
    trouble: { n: "مشكلة", v: "يزعّج" },
    waste:  { v: "يضيع / يهدر", n: "هدر" },
    telephone: { n: "تليفون", v: "يتصل" },
    meter:  { n: "عدّاد / متر" },
    habit:  { n: "عادة" },
    edge:   { n: "حرف / حافة" },
    candle: { n: "شمعة" },
    sheet:  { n: "ملاءة / ورقة" },
    burden: { n: "حمل", v: "يثقل" },
    pearl:  { n: "لؤلؤة" },
    current: { n: "تيار", a: "حالي" },
    log:    { n: "دفتر تسجيل", v: "يسجّل" },
    plank:  { n: "لوح خشب" },
    chance: { n: "فرصة" },
    smell:  { n: "ريحة", v: "يشم" },
    fix:    { v: "يصلح", n: "إصلاح" },
    steps:  { n: "خطوات / درج" },
    drink:  { v: "يشرب", n: "مشروب" },
    sand:   { n: "رمل" },
    beach:  { n: "شط" },
    win:    { v: "يكسب", n: "فوز" },
    narrow: { a: "ضيق", v: "يضيّق" },
    cash:   { n: "كاش / نقدي", v: "يصرف" },
    dress:  { n: "فستان", v: "يلبس" },
    ease:   { n: "سهولة", v: "يهدّي / يخفّف" },
    pride:  { n: "فخر", v: "يفخر" },
    distress: { n: "ضيق / كرب", v: "يضايق" },
    plain:  { a: "بسيط / سادة", n: "سهل" },
    gesture: { n: "إيماءة / حركة", v: "يشاور" },
    package: { n: "باكو / طرد", v: "يحزم" },
    self:   { n: "النفس / الذات" },
    valuable: { a: "قيّم / غالي" },
    reward: { n: "مكافأة", v: "يكافئ" },
    suspect: { v: "يشك في", n: "مشتبه فيه" },
    sight:  { n: "منظر / بصر" },
    dawn:   { n: "فجر", v: "يضوّي" },
    respect: { v: "يحترم", n: "احترام" },
    nest:   { n: "عش", v: "يعشّش" },
    ambition: { n: "طموح" },
    choice: { n: "اختيار" },
    review: { n: "مراجعة", v: "يراجع" },
    instinct: { n: "غريزة / حس" },
    comfort: { n: "راحة / عزاء", v: "يواسي" },
    tax:    { n: "ضريبة", v: "يفرض ضريبة" },
    corn:   { n: "درة" },
    mechanic: { n: "ميكانيكي" },
    flour:  { n: "دقيق" },
    finger: { n: "صابع", v: "يلمس" },
    neighbor: { n: "جار" },
    welcome: { v: "يرحّب", a: "مرحّب به" },
    level:  { n: "مستوى", a: "مستوي", v: "يسوّي" },
    cool:   { a: "ساقع / هادي", v: "يبريد" },
    interview: { n: "مقابلة", v: "يقابل" },
    ending: { n: "نهاية" },
    force:  { n: "قوة", v: "يجبر" },
    hop:    { v: "يقفز", n: "نطة" },
    swap:   { v: "يتبادل", n: "مقايضة" },
    uniform: { n: "زي رسمي", a: "موحّد" },
    sail:   { n: "شراع", v: "يبحر" },
    trail:  { n: "مسار / درب", v: "يتتبّع" },
    wolf:   { n: "ذئب" },
    stomach: { n: "معدة" },
    spare:  { a: "احتياطي", v: "يوفّر" },
    pace:   { n: "سرعة المشي", v: "يمشي بخطوات" },
    deposit: { n: "تأمين / وديعة", v: "يودع" },
    jacket: { n: "جاكيت" },
    steady: { a: "ثابت", v: "يثبّت" },
    pretend: { v: "يتظاهر" },
    purse:  { n: "شنطة فلوس" },
    label:  { n: "ملصق", v: "يلصق ملصق" },
    risk:   { n: "خطر", v: "يجازف" },
    damage: { n: "خراب / ضرر", v: "يتلف" },
    flag:   { n: "علم", v: "يعلّم" },
    triumph: { n: "انتصار", v: "ينتصر" },
    esteem: { n: "احترام", v: "يحترم" },
    feeling: { n: "إحساس" },
    distance: { n: "مسافة" },
    deep:   { a: "عميق", d: "بعمق" },
    gentle: { a: "لطيف / هادي" },
    delay:  { n: "تأخير", v: "يأخّر" },
    experiment: { n: "تجربة", v: "يجرّب" },
    relatives: { n: "أقارب" },
    ruin:   { v: "يدمّر", n: "خرابة" },
    collar: { n: "طوق / ياقة" },
    lecture: { n: "محاضرة", v: "يحاضر" },
    shame:  { n: "خجل", v: "يخجّل" },
    discharge: { v: "يصرف / يفرّغ", n: "تفريغ" },
    grant:  { v: "يمنح", n: "منحة" },
    demand: { v: "يطالب", n: "طلب" },
    index:  { n: "فهرس", v: "يفهرس" },
    branch: { n: "فرع / غصن", v: "يتفرّع" },
    thread: { n: "خيط", v: "يلف الخيط" },
    needle: { n: "إبرة", v: "يخيّط" },
    baby:   { n: "طفل صغير", v: "يدلّع" },
    journey: { n: "رحلة", v: "يسافر" },
    shell:  { n: "صدفة / قشرة", v: "يقشّر" },
    soil:   { n: "تراب / تربة", v: "يلوّث" },
    star:   { n: "نجم", v: "يبقى نجم" },
    lift:   { v: "يرفع", n: "أسانسير" },
    term:   { n: "مصطلح / ترم", v: "يسمّي" },
    brief:  { a: "مختصر", v: "يوجز" },
    service: { n: "خدمة", v: "يخدم" },
    bargain: { n: "صفقة", v: "يفاصل" },
    war:    { n: "حرب", v: "يحارب" },
    earth:  { n: "أرض / كوكب الأرض" },
    general: { a: "عام", n: "جنرال" },
    cough:  { v: "يكح", n: "كحة" },
    smoke:  { n: "دخان", v: "يدخّن" },
    ride:   { v: "يركب / يسوق", n: "مشوار" },
    brain:  { n: "مخ" },
    forest: { n: "غابة" },
    age:    { n: "سن / عمر", v: "يعتّق" },
    control: { v: "يتحكم", n: "تحكم" },
    center: { n: "مركز", v: "يوسّط" },
    increase: { v: "يزيد", n: "زيادة" },
    join:   { v: "ينضم", n: "وصل / مفصل" },
    employ: { v: "يوظّف", n: "تشغيل" },
    act:    { v: "يتصرف / يمثل", n: "فعل / قانون" },
    melt:   { v: "يذوب", n: "ذوبان" },
    compliment: { n: "مجاملة", v: "يجامل" },
    button: { n: "زرار", v: "يزرّر" },
    fits:   { v: "يناسب", n: "نوبة" },
    opposite: { a: "عكس", n: "قصاد" },
    pin:    { n: "دبوس", v: "يثبّت بدبوس" },
    parcel: { n: "طرد", v: "يغلّف" },
    shoulder: { n: "كتف", v: "يتحمل" },
    blame:  { v: "يلوم", n: "لوم" },
    soup:   { n: "شوربة" },
    coal:   { n: "فحم" },
    shelter: { n: "مأوى", v: "يحمي" },
    wire:   { n: "سلك", v: "يوصل بسلك" },
    cloud:  { n: "سحابة", v: "يغيّم" },
    sunset: { n: "غروب" },
    sunrise: { n: "شروق" },
    calendar: { n: "تقويم" },
    leather: { n: "جلد" },
    thick:  { a: "كتيف / سميك", d: "بكثافة" },
    dirty:  { a: "وسخ", v: "يوسّخ" },
    crazy:  { a: "مجنون" },
    stupid: { a: "غبي" },
    normal: { a: "عادي" },
    natural: { a: "طبيعي" },
    dear:   { a: "عزيزي", n: "غالي" },
    chief:  { a: "رئيسي", n: "زعيم" },
    steep:  { a: "شديد الانحدار" },
    truck:  { n: "شاحنة" },
    garage: { n: "جراج" },
    chicken: { n: "فرخة / دجاج" },
    shrimp: { n: "جمبري" },
    cheers: { n: "هتاف / في صحتك" },
    interested: { a: "مهتم" },
    disappointed: { a: "متضايق / مخيَّب" },
    ancient: { a: "قديم جدًا" },
    petty:  { a: "تافه / صغير" },
    till:   { n: "درج النقدية", p: "لحد" },
    watch:  { n: "ساعة يد", v: "يراقب / يتفرج" },
    light:  { n: "نور", a: "خفيف / فاتح", v: "يولّع" },
    right:  { a: "صح", n: "حق / يمين", d: "على اليمين", v: "يصحّح"},
    left:   { n: "شمال", v: "ساب / مشي", a: "فاضل / متبقي", d: "على الشمال / شمالًا"},
    spring: { n: "ربيع / نابض", v: "ينط", n2: "نبع" },
    fair:   { a: "عدل / عادل", n: "معرض" },
    fall:   { v: "يقع / ينخفض", n: "الخريف" },
    fly:    { v: "يطير", n: "ذبابة" },
    park:   { n: "حديقة", v: "يركن" },
    mean:   { v: "يعني", a: "وحش / بخيل", n: "المتوسط" },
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
    key:    { n: "مفتاح", a: "أساسي", v: "يدخّل بالكيبورد"},
    land:   { n: "أرض", v: "يهبط" },
    last:   { a: "آخر / اللي فات", v: "يكمل / يدوم", d: "آخر مرة / في الآخر"},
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
    bound:  { a: "متجه إلى", v: "يربط / يقفز", n: "حدود" },
    stable: { n: "إسطبل", a: "مستقر / ثابت" },
    court:  { n: "ملعب / محكمة", v: "يتودد" },
    firm:   { a: "ثابت / جامد", n: "شركة" },
    bow:    { n: "فيونكة / ربطة", v: "ينحني", n2: "مقدمة القارب" },
    live:   { v: "يعيش", a: "مباشر / حيّ" },
    grave:  { a: "جاد / متجهّم", n: "قبر" },
    pupil:  { n: "تلميذ / بؤبؤ" },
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
    safe:   { a: "آمن", n: "خزنة", d: "a" },
    scale:  { n: "ميزان / حجم" },
    season: { n: "موسم / فصل" },
    seat:   { n: "كرسي / مكان", v: "يقعد حد" },
    set:    { v: "يحط / يظبط", n: "مجموعة", a: "ثابت / محدّد" },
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
    state:  { n: "حالة / ولاية", v: "يذكر / يصرّح" },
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
    table:  { n: "ترابيزة / جدول", v: "يقدّم / يؤجّل"},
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
    paper:  { n: "ورق / جورنال", v: "يغلّف بورق / ينشر بحث"},
    pool:   { n: "حمام سباحة / بركة", v: "يجمع (فلوس)" },
    bark:   { n: "نباح / لحاء الشجر", v: "ينبح" },
    seal:   { n: "فقمة / ختم", v: "يختم / يقفل" },
    bear:   { n: "دب", v: "يستحمل / يتحمل" },
    shed:   { n: "سقيفة / مخزن", v: "يسقط / يبكي" },
    lean:   { n: "العجاف (لحم)", v: "يتسند / يميل", a: "نحيف / عجاف" },
    minute: { n: "دقيقة", a: "صغير جدًا / دقيق" },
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
    will:   { v: "هـ (مستقبل)", n: "إرادة / وصية" },
    churn: { n: "مخضة اللبن", v: "يخض / يقلب" },
    cuff: { n: "أساور الكم", v: "يبكّل / يلكم خفيف" },
    rack: { n: "رف / شماعة", v: "يعذّب / يرهق" },
    weave: { v: "يحوك / ينسج", n: "حبكة القماش" },
    mitt: { n: "قفاز بدون صوابع" },
    scoop: { n: "مغرفة", v: "يغرف / يسبق بالخبر" }
    ,dressing: { n: "صوص السلطة / تضميد", v: "يلبس" }
  };


  /* ---------- ١ب) كلمات القصص اللي مش في أي قاموس ---------- */
  var EXTRA = {
    "ash": "رماد", "paste": "معجون / يلصق", "mice": "فئران",
    "pasted": "يلصق", "pastes": "يلصق", "pasting": "يلصق", "ashes": "رماد",
    "businessman": "رجل أعمال", "businesswoman": "سيدة أعمال", "club": "نادي", "stadium": "استاد",
    "steak": "ستيك / شريحة لحم", "rob": "يسرق", "stall": "كشك", "stir": "يقلّب / يحرّك",
    "strawberry": "فراولة", "stressful": "مقلق / متعب نفسيًا", "stripe": "خط / شريط",
    "studio": "استوديو", "stylish": "أنيق", "host": "مضيف / يستضيف", "import": "يستورد / واردات",
    "liberty": "حرية", "stab": "يطعن", "stain": "بقعة / يبقّع", "statistics": "إحصائيات",
    "steadily": "بثبات", "steam": "بخار", "steel": "فولاذ / صلب", "steer": "يوجّه / يقود",
    "steering": "توجيه / عجلة القيادة", "stepfather": "زوج الأم", "stimulate": "يحفّز",
    "stool": "كرسي بدون ظهر", "storey": "دور / طابق", "stormy": "عاصف",
    "straightforward": "بسيط / مباشر", "strain": "إجهاد / يجهد", "strengthen": "يقوّي",
    "stunning": "مذهل", "theme": "موضوع / فكرة رئيسية", "triangle": "مثلث", "virtual": "افتراضي",
    "zip": "سحّاب / يغلق بسحّاب", "liberation": "تحرير", "stability": "استقرار",
    "staircase": "سلّم / درج", "stamina": "تحمّل / قوة", "starve": "يتضور جوعًا",
    "statistic": "رقم إحصائي", "statistical": "إحصائي", "stereotype": "صورة نمطية",
    "strategic": "استراتيجي", "striker": "مهاجم", "strip": "شريط / يخلع",
    "clumsiness": "عدم رشاقة", "outstay": "يبقى أكتر من اللازم", "premium": "علاوة / مميز",
    "stagger": "يترنح", "stake": "حصة / عمود", "stance": "موقف / وقفة", "standpoint": "وجهة نظر",
    "stardom": "نجومية / شهرة", "starvation": "جوع شديد", "stereotypical": "نمطي",
    "stimulus": "محفّز", "stitch": "غرزة / يحيك", "strap": "حزام / يربط",
    "strategically": "باستراتيجية", "strenuous": "شاق", "strive": "يجتهد",
    "structural": "إنشائي / هيكلي", "stumble": "يتعثر", "stunned": "مصدوم", "stupidity": "غباء",
    "flavor": "نكهة", "humor": "مرح / فكاهة", "jewelry": "مجوهرات", "offense": "إساءة / جريمة",
    "catalog": "كتالوج / فهرس", "fulfill": "ينفّذ / يحقّق", "enroll": "يسجّل",
    "browser": "متصفح", "script": "نص / سيناريو",
    "dependable": "يُعتمد عليه", "litotes": "تعبير تهكمي", "covid": "كوفيد",
    "yep": "أيوة", "nope": "لأ", "uh": "إمم", "um": "إمم", "huh": "هاه؟",
    "c'mon": "يلا", "ma'am": "سيدة (احترام)", "cuz": "لأن (عامية)", "y'all": "أنتم (عامية)",
    "im": "أنا", "ive": "أنا عندي", "youre": "أنت", "theyre": "هم",
    "isnt": "مش / ليس", "arent": "مش", "wasnt": "ما كانش", "werent": "ما كانوش",
    "wouldnt": "ما كانش هـ", "couldnt": "ما قدرش", "shouldnt": "ماينفعش",
    "havent": "لسه ما", "hasnt": "لسه ما", "aint": "مش",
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
    did: "do", done: "do", had: "have", was: "be", were: "be", been: "be", is: "be", are: "be",
    rode: "ride", ridden: "ride", drew: "draw", drawn: "draw", blew: "blow", blown: "blow",
    fled: "flee", shot: "shoot", swore: "swear", sworn: "swear", tore: "tear", torn: "tear",
    froze: "freeze", frozen: "freeze", hung: "hang", dug: "dig", stuck: "stick", struck: "strike",
    swept: "sweep", wept: "weep", crept: "creep", knelt: "kneel", bent: "bend", dealt: "deal",
    dreamt: "dream", sought: "seek", shone: "shine", sank: "sink", sunk: "sink", rang: "ring",
    rung: "ring", sprang: "spring", clung: "cling", flung: "fling", stung: "sting", swung: "swing",
    wove: "weave", woven: "weave", learnt: "learn", burnt: "burn", spilt: "spill", bled: "bleed",
    sped: "speed", fled2: "flee"
  };

  /* ---------- ٣) جذور الكلمة ---------- */
  var NO_LEMMA = { hardly: 1, once: 1, tough: 1, only: 1, early: 1, likely: 1, lonely: 1, lovely: 1, friendly: 1, silly: 1, ugly: 1, easy: 1, busy: 1, drawer: 1, dressing: 1, speaker: 1, player: 1, teacher: 1, worker: 1, builder: 1, farmer: 1, singer: 1, dancer: 1, writer: 1, reader: 1, runner: 1, swimmer: 1, driver: 1, rider: 1, waiter: 1, container: 1, corner: 1, finger: 1, cover: 1, letter: 1, member: 1, order: 1, offer: 1, owner: 1, power: 1, tower: 1, flower: 1, shower: 1 };
  /* كلمات بتخلص بـ ing أو ed ومش أفعال (spring · thing · ring · shed · red) */
  var NOT_ING = { spring: 1, springs: 1, thing: 1, things: 1, ring: 1, rings: 1, bring: 1, brings: 1, sing: 1, sings: 1, king: 1, kings: 1, wing: 1, wings: 1, string: 1, strings: 1, swing: 1, morning: 1, evenings: 1, evening: 1, during: 1, ceiling: 1, nothing: 1, something: 1, everything: 1, anything: 1, building: 1, wedding: 1, meeting: 1, ending: 1, feeling: 1, meaning: 1 };
  var NOT_ED = { bed: 1, beds: 1, red: 1, shed: 1, sheds: 1, need: 1, needs: 1, feed: 1, feeds: 1, seed: 1, seeds: 1, speed: 1, hundred: 1, sacred: 1, wicked: 1, naked: 1, hatred: 1, hundred2: 0 };
  function isVerbForm(w) { return (/ed$/.test(w) && !NOT_ED[w]) || (/ing$/.test(w) && !NOT_ING[w]); }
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

  /* ---------- ٣أ٠) استكمال الأنواع الناقصة (اسم/فعل/صفة/حال/حرف جر) ----------
     الكلمة اللي نوعها ناقص = قاعدة الاختيار مش هتلاقي حاجة تختارها. */
  (function () {
    var MORE = {
      table:  { v: "يقدّم / يؤجّل" }, front: { v: "يواجه" }, full: { d: "تمامًا" },
      little: { n: "القليل" }, voice: { v: "يعبّر عن" }, company: { v: "يرافق" },
      bank:   { v: "يعتمد على" }, bill: { v: "يحاسب / يطالب بفاتورة" },
      ground: { v: "يؤسّس" }, wet: { n: "بلل" }, black: { n: "الأسود (لون)" },
      even:   { v: "يسوّي" }, part: { d: "جزئيًا" }, gift: { v: "يهدي" },
      salt:   { a: "مالح" }, middle: { v: "يوسّط" }, hollow: { v: "يجوّف" },
      clean:  { d: "تمامًا" }, subject: { v: "يخضع / يعرّض" }, cut: { a: "مقطوع" },
      slow:   { d: "ببطء" }, side: { a: "جانبي" }, party: { v: "يحتفل" },
      blind:  { n: "ستارة" }, jar: { v: "يهزّ / يرجّ" }, low: { d: "بإنخفاض" },
      knife:  { v: "يطعن بسكينة" }, left: { d: "على الشمال" }, last: { d: "أخيرًا" },
      long:   { d: "طويلًا / منذ وقت طويل" }, right: { d: "على اليمين / تمامًا" },
      quiet:  { d: "بهدوء" }, calm: { d: "بهدوء" }, warm: { d: "بدفء" },
      thin:   { d: "بشكل رفيع" }, best: { d: "أحسن" }, deep: { d: "بعمق" },
      high:   { d: "عالياً" }, wide: { d: "بشكل واسع" }, hard: { d: "بجهد" }
    };
    for (var k in MORE) {
      if (!Object.prototype.hasOwnProperty.call(MORE, k)) { continue; }
      if (!SENSES[k]) { SENSES[k] = MORE[k]; continue; }
      for (var kk in MORE[k]) { if (SENSES[k][kk] === undefined) { SENSES[k][kk] = MORE[k][kk]; } }
    }
  })();

  /* ---------- ٣أ) تصحيحات مباشرة قبل أي طبقة تانية ----------
     مداخل كانت مترجمة غلط في طبقات تانية (كلاي (اسم) · se = حد ذاتها). */
  var FIX = {
    clay: "طين / صلصال", skiff: "قارب صغير", tassel: "شرابة", marcher: "متظاهر",
    winkle: "حلزون بحري", bray: "نهيق", wax: "شمع", steam: "بخار",
    ghost: "شبح", quilt: "لحاف / بطانية مبطنة", geese: "إوز (جمع أوزة)", goose: "أوزة",
    ledge: "حرف / حافة بارزة", ledges: "حروف / حواف بارزة",
    pasted: "يلصق", pastes: "يلصق", pasting: "يلصق", ashes: "رماد", evening: "مسا / ليل",
    taken: "متاخد / مأخوذ", known: "معروف", given: "معطى / متّدى", finished: "خلص / منتهي",
    covered: "متغطي", removed: "متشال", broken2: "مكسور", mom: "ماما", halfway: "في منتصف الطريق",
    firefly: "اليراعة (حشرة)", "i'm": "أنا", "i'll": "هـ / سوف", children: "أطفال", said: "قال",
    seed: "بذرة", seeds: "بذور", seedling: "شتلة",
    beer: "بيرة", user: "مستخدم", wing: "جناح", deer: "غزال", weed: "حشيشة / عشب ضار", upper: "أعلى",
    /* مواد وخامات وطبيعة (كانت فاضية خالص) */
    dough: "عجين", ivory: "عاج", moss: "طحالب", mosses: "طحالب", yeast: "خميرة",
    hay: "قش ناشف / دريس", dew: "ندى", ember: "جمرة", embers: "جمر", soot: "هباب",
    lumber: "خشب مقطوع", twig: "غصن صغير", twigs: "أغصان صغيرة", petal: "ورقة زهرة", petals: "ورق زهر",
    thorn: "شوكة", thorns: "شوك", fern: "سرخس", reed: "قصب / بوص", reeds: "قصب",
    pebble: "حصاة", pebbles: "حصى", boulder: "صخرة كبيرة", gravel: "زلط",
    marble: "رخام / كلة زجاج", granite: "جرانيت",
    /* خياطة وأدوات */
    twine: "خيط مجدول", lace: "دانتيل", buckle: "إبزيم / يحزم", hem: "حاشية (الهدوم)",
    seam: "خط الخياطة", thimble: "كشتبان", wrench: "مفتاح صواميل", axe: "فأس",
    chisel: "إزميل", shovel: "مجرفة / كرك", rake: "مدمة / شوكة تجميع",
    /* بيت وأغراض */
    crate: "صندوق خشب", pouch: "كيس صغير / جيب", mattress: "مرتبة", sponge: "سفنجة", mop: "ممسحة",
    /* عجل وزراعة وقوارب */
    axle: "محور العجلة", rein: "لجام", reins: "لجام", plough: "محراث", plow: "محراث",
    sled: "زحلاقة", raft: "طوف", canoe: "قارب صغير (كانو)", buoy: "عوامة",
    mast: "صاري", paddle: "مجداف / يجدف",
    /* دفعة ٢: أسماء محسوسة شائعة كانت فاضية */
    acorn: "بلوطة (ثمرة البلوط)", almond: "لوز", antler: "قرن غزال", beetle: "خنفساء",
    blossom: "زهر / يزهر", cane: "عصا / قصب", claw: "مخلب", cobweb: "بيت العنكبوت",
    cork: "فلين / سدادة", cradle: "مهد", dagger: "خنجر", dam: "سد", ditch: "خندق",
    dove: "يمامة", eel: "أنقليس (ثعبان البحر)", elm: "شجرة الدردار", eyelash: "رمش",
    fir: "شجرة التنوب", flap: "يرفرف / رفرفة", flask: "قارورة / زمزمية", fleece: "صوف الخروف",
    flint: "حجر الزناد", flock: "قطيع / سرب", foam: "رغوة", furnace: "فرن / أتون",
    ginger: "زنجبيل", gourd: "قرعة", grease: "شحم / دهن", harp: "قيثارة", hawk: "صقر",
    hazel: "بندق / عسلي (لون)", hen: "دجاجة", hoof: "حافر", jelly: "جيلي / هلام",
    lark: "قنبرة (طير)", latch: "ترباس الباب", lime: "ليمون أخضر / جير",
    lizard: "حردون (ضب)", lobster: "كركند (لوبستر)", lotus: "لوتس", mane: "عرف (شعر الفرس)",
    meadow: "مرج", mole: "خلد / شامة", moth: "عثّة", oat: "شوفان", ore: "خام (معدن)",
    otter: "قضاعة (ثعلب الماء)", ox: "ثور", pail: "دلو", pantry: "مخزن أكل",
    peck: "ينقر", peg: "وتد", pestle: "مدقة (الهاون)", pewter: "قصدير (سبيكة)",
    pigeon: "حمامة", plum: "برقوق", pod: "قرن (بذور)", prawn: "جمبري", quail: "سمانة",
    quill: "ريشة كتابة", rag: "خرقة", ram: "كبش", raven: "غراب", reef: "شعبة مرجانية",
    rick: "كومة قش", robe: "رداء / عباءة", rod: "قضيب", sap: "عصارة النبات",
    slate: "حجر أردوازي / لوح", smith: "حداد", snail: "حلزون", sparrow: "عصفور",
    spike: "مسمار مدبب / سن", spool: "بكرة خيط", sprout: "برعم / يبرعم", spruce: "شجرة التنوب",
    squirrel: "سنجاب", stag: "أيل (ذكر الغزال)", stalk: "ساق / يتعقب", starch: "نشا",
    swine: "خنزير", tar: "قطران", toad: "ضفدع بري", tongs: "ملقاط / كماشة",
    trough: "حوض / معلف", tub: "حوض / بانيو", turnip: "لفت", violet: "بنفسجي / بنفسجة",
    walnut: "جوز", weasel: "ابن عرس", whip: "سوط / يسوط", wig: "باروكة",
    willow: "شجرة الصفصاف", yarn: "خيط غزل / حكاية", yolk: "صفار البيض",
    dressing: "صوص السلطة / تتبيلة / تضميد", drawer: "درج", piled: "متكوّم / متراكم", pile: "كومة / يكوّم", piles: "أكوام",
    slowly: "ببطء", stadium: "استاد / ملعب", ghosts: "أشباح (جمع شبح)",
    quickly: "بسرعة",
    badly: "وحش / بشكل سيّئ",
    softly: "بهدوء",
    loudly: "بصوت عالي",
    quietly: "بهدوء",
    happily: "بسعادة",
    easily: "بسهولة",
    carefully: "بحذر",
    finally: "في الآخر",
    suddenly: "فجأة",
    probably: "يمكن / غالبًا",
    usually: "عادةً",
    rarely: "نادرًا",
    hardly: "بالكاد / بصعوبة",
    nearly: "تقريبًا",
    really: "بجد",
    sadly: "بحزن",
    angrily: "بغضب",
    politely: "بأدب",
    kindly: "بلطف",
    bravely: "بشجاعة",
    honestly: "بصراحة",
    luckily: "لحسن الحظ",
    unfortunately: "للأسف",
    actually: "في الحقيقة",
    exactly: "بالظبط",
    immediately: "فورًا",
    recently: "مؤخرًا",
    silently: "بصمت",
    gently: "بلطف",
    strongly: "بقوة",
    clearly: "بوضوح",
    completely: "تمامًا",
    directly: "مباشرة",
    properly: "بشكل صحيح",
    seriously: "بجدية",
    simply: "ببساطة",
    slightly: "شوية",
    surely: "بالتأكيد",
    truly: "بصدق",
    widely: "على نطاق واسع",
    is: "يكون / هو", am: "أكون", are: "يكونوا", was: "كان", were: "كانوا", be: "يكون", been: "كان", being: "كائن / يكون",
    bathtub: "بانيو / حوض استحمام",
    closet: "دولاب",
    driveway: "مدخل العربية",
    porch: "شرفة أمامية",
    gatehouse: "بيت البواب",
    screwdriver: "مفك",
    pliers: "زرادية",
    sandpaper: "ورق صنفرة",
    wheelbarrow: "عربة يد",
    crowbar: "عتلة",
    trowel: "مسطرين / مجرفة صغيرة",
    pickaxe: "فأس معول",
    sickle: "منجل",
    scythe: "محشة",
    anvil: "سندان",
    forge: "ورشة حدادة / كور",
    bellows: "منفاخ",
    pincer: "كماشة",
    handlebar: "مقود الدراجة",
    reel: "بكرة",
    pulley: "بكرة حبل",
    crank: "ذراع تدوير",
    cog: "ترس",
    spindle: "مغزل",
    noodle: "نودلز / مكرونة",
    tart: "تارتة",
    cider: "عصير تفاح",
    porridge: "شوفان مطبوخ",
    waffle: "وافل",
    stew: "طبيخ / يخنة",
    broth: "مرق",
    gravy: "صوص اللحمة",
    cinnamon: "قرفة",
    nutmeg: "جوزة الطيب",
    apricot: "مشمش",
    watermelon: "بطيخ",
    raspberry: "توت العليق",
    blueberry: "بلوبيري",
    blackberry: "توت أسود",
    pomegranate: "رمان",
    kiwi: "كيوي",
    avocado: "أفوكادو",
    cauliflower: "قرنبيط",
    beetroot: "بنجر",
    radish: "فجل",
    lentil: "عدس",
    chickpea: "حمص",
    barley: "شعير",
    hazelnut: "بندق",
    cashew: "كاجو",
    pistachio: "فستق",
    crow: "زاغ / غراب",
    canary: "كناري",
    peacock: "طاووس",
    stork: "لقلق",
    ostrich: "نعامة",
    hare: "أرنب بري",
    ape: "قرد كبير",
    gorilla: "غوريلا",
    antelope: "ظبي",
    mule: "بغل",
    koala: "كوالا",
    panda: "باندا",
    turtle: "سلحفاة بحرية",
    octopus: "أخطبوط",
    squid: "حبار / كاليماري",
    mussel: "بلح البحر",
    slug: "بزاقة",
    grasshopper: "جراد",
    dragonfly: "يعسوب",
    scorpion: "عقرب",
    hedgehog: "قنفذ",
    beaver: "قندس",
    badger: "غرير",
    birch: "شجرة البتولا",
    maple: "شجرة القيقب",
    shrub: "شجيرة",
    daisy: "أقحوان",
    jasmine: "ياسمين",
    sunflower: "عباد الشمس",
    orchid: "أوركيد",
    bud: "برعم",
    glacier: "نهر جليدي",
    mitten: "قفاز بدون صوابع",
    eraser: "أستيكة / ممحاة",
    satchel: "شنطة مدرسية",
    sidewalk: "رصيف",
    motorcycle: "موتوسيكل",
    airplane: "طيارة",
    merchant: "تاجر",
    shepherd: "راعي غنم",
    blacksmith: "حداد",
    weaver: "نسّاج",
    watchmaker: "صانع ساعات",
    shoemaker: "إسكافي",
    teapot: "براد شاي",
    ladle: "مغرفة",
    whisk: "مضرب بيض",
    grater: "مبشرة",
    colander: "مصفاة",
    sieve: "غربال",
    microwave: "ميكروويف",
    napkin: "منديل سفرة",
    chopstick: "عود أكل",
    tablespoon: "ملعقة كبيرة",
    cot: "سرير أطفال",
    chandelier: "نجفة",
    hearth: "موقد / كانون",
    radiator: "شبكة تدفئة",
    doormat: "دواسة الباب",
    sideboard: "بوفيه",
    hammock: "شبكة تعليق",
    parasol: "شمسية",
    headphone: "هيدفون",
    charger: "شاحن",
    socket: "بريزة",
    antenna: "إريال / هوائي",
    router: "راوتر",
    projector: "بروجيكتور",
    syrup: "شراب",
    stethoscope: "سماعة طبيب",
    bruise: "كدمة",
    hoop: "طوق / حلقة",
    campfire: "نار المخيم",
    compass: "بوصلة",
    binoculars: "منظار",
    palette: "لوحة ألوان",
    easel: "حامل لوحة",
    skyscraper: "ناطحة سحاب",
    curb: "حافة الرصيف",
    gutter: "مزراب",
    manhole: "بلاعة",
    billboard: "لوحة إعلانات",
    junction: "ملتقى طرق",
    underpass: "نفق مشاة",
    overpass: "كوبري علوي",
    alley: "حارة / زقاق",
    shrine: "ضريح / مزار",
    altar: "مذبح",
    monk: "راهب",
    nun: "راهبة",
    larder: "مخزن مؤونة",
    greenhouse: "صوبة زراعية",
    sty: "زريبة خنازير",
    coop: "قن دجاج",
    kennel: "بيت كلب",
    aviary: "قفص طيور",
    beehive: "خلية نحل",
    burrow: "جحر",
    bedsheet: "شرشف سرير",
    pillar: "عمود",
    scaffold: "سقالة",
    doorknob: "اكرة الباب",
    keyhole: "خرم المفتاح",
    padlock: "قفل",
    mesh: "شبكة سلك",
    dustpan: "لقاطة زبالة",
    detergent: "منظف",
    sapling: "شتلة صغيرة",
    stump: "جذع شجرة",
    firewood: "حطب",
    kindling: "حطب إشعال",
    charcoal: "فحم",
    puddle: "بركة مية",
    weir: "سد صغير",
    aqueduct: "قناة مياه",
    nozzle: "فوهة / بخاخ",
    sprinkler: "مرشة",
    rudder: "دفة",
    keel: "قاع السفينة",
    hatch: "فتحة السفينة",
    throttle: "دواسة البنزين",
    gearbox: "فتيس",
    bonnet: "كبوت العربية",
    wiper: "مساحة زجاج",
    headlight: "كشاف العربية",
    rucksack: "شنطة ظهر",
    shawl: "شال",
    gown: "فستان سهرة / روب",
    visor: "حاجب / واقية",
    brooch: "بروش",
    pendant: "دلاية",
    countertop: "سطح المطبخ",
    faucet: "حنفية",
    whiteboard: "سبورة بيضاء",
    stapler: "دباسة",
    midwife: "قابلة",
    cashier: "كاشير",
    cobbler: "إسكافي",
    mason: "بنّاء حجر",
    glazier: "زجاج",
    welder: "لحّام",
    chick: "كتكوت",
    foal: "مهر",
    cub: "شبل",
    pup: "جرو",
    duckling: "كتكوت بطة",
    gosling: "صغير الوزة",
    piglet: "خنزير صغير",
    fang: "ناب",
    whisker: "شنب القط",
    gill: "خيشوم",
    tusk: "ناب الفيل",
    hump: "سنام",
    bran: "نخالة",
    chaff: "قشور الحبوب",
    silage: "علف مخمر",
    wick: "فتيل",
    blizzard: "عاصفة ثلجية",
    avalanche: "انهيار ثلجي",
    landslide: "انهيار أرضي",
    oasis: "واحة",
    dune: "كثيب رملي",
    cactus: "صبار",
    swamp: "مستنقع",
    marsh: "أهوار",
    atoll: "جزيرة مرجانية",
    marina: "مرسى يخوت",
    wharf: "رصيف ميناء",
    jetty: "رصيف حجري",
    windmill: "طاحونة هواء",
    watermill: "طاحونة مياه",
    sawmill: "منشار خشب",
    kiln: "فرن / قمينة",
    winch: "ونش",
    handcart: "عربة يد",
    sledge: "زحافة",
    harrow: "مسلفة",
    pitchfork: "شوكة تعبئة",
    vineyard: "كرم عنب",
    hayloft: "دور التبن",
    silo: "صومعة",
    pillowcase: "كيس مخدة",
    placemat: "فرش سفرة",
    tablecloth: "غطاء سفرة",
    dishcloth: "قماشة مواعين",
    scrubber: "فرشاة تنظيف",
    hamper: "سلة غسيل",
    bleach: "كلور",
    scourer: "سفنجة سلك",
    clothespin: "مشبك غسيل",
    clothesline: "حبل غسيل",
    bobbin: "بكرة خيط",
    grinder: "مفرمة",
    juicer: "عصارة",
    squeezer: "عصارة",
    corkscrew: "برمة",
    skimmer: "كاشطة",
    funnel: "قمع",
    slicer: "قطاعة",
    platter: "طبق تقديم",
    carafe: "دورق",
    thermos: "ترمس",
    lunchbox: "صندوق أكل",
    canister: "علبة محكمة",
    hob: "شعلة البوتاجاز",
    vacuum: "مكنسة كهرباء",
    candlestick: "شمعدان",
    banister: "درابزين",
    veranda: "فيراندة",
    patio: "فناء",
    pane: "لوح زجاج",
    grate: "مشبك",
    crib: "سرير بيبي",
    nightstand: "كومودينو",
    baguette: "خبز فرنساوي",
    croissant: "كرواسون",
    margarine: "سمن نباتي",
    smoothie: "عصير مخفوق",
    cocoa: "كاكاو",
    brandy: "براندي",
    soda: "صودا",
    cube: "مكعب",
    ketchup: "كاتشب",
    mayonnaise: "مايونيز",
    spaghetti: "سباجيتي",
    macaroni: "مكرونة",
    dumpling: "عجينة محشية",
    crepe: "كريب",
    salami: "سلامي",
    mince: "لحمة مفرومة",
    patty: "قرص برجر",
    muffin: "مافن",
    brownie: "براوني",
    toffee: "توفي",
    marmalade: "مربى برتقان",
    cranberry: "توت بري",
    papaya: "بابايا",
    grapefruit: "جريب فروت",
    tangerine: "يوسفي",
    kale: "كرنب أجعد",
    leek: "كراث",
    celery: "كرفس",
    marrow: "كوسة / نخاع",
    aubergine: "باذنجان",
    maize: "ذرة",
    rye: "حبوب الجاودار",
    truffle: "كمأة",
    chestnut: "كستناء",
    robin: "أبو الحناء",
    magpie: "عقعق",
    jay: "قيق أزرق",
    falcon: "صقر",
    budgie: "ببغاء صغير",
    pelican: "بجع",
    emu: "إيمو",
    chipmunk: "سنجاب مخطط",
    jackal: "ابن آوى",
    cheetah: "فهد",
    panther: "نمر أسود",
    hippo: "فرس النهر",
    rhino: "وحيد القرن",
    chimpanzee: "شمبانزي",
    baboon: "بابون",
    doe: "ظبية",
    gazelle: "غزال",
    llama: "لاما",
    alpaca: "ألبكة",
    wombat: "وومبت",
    sloth: "كسلان",
    cobra: "كوبرا",
    python: "ثعبان كبير",
    viper: "أفعى سامة",
    gecko: "برص",
    iguana: "إغوانا",
    chameleon: "حرباء",
    newt: "سمندل",
    salamander: "سمندل",
    alligator: "تمساح أمريكي",
    walrus: "فيل البحر",
    jellyfish: "قنديل بحر",
    starfish: "نجمة بحر",
    clam: "محار",
    leech: "علقة",
    tarantula: "رتيلاء",
    hornet: "دبور",
    bumblebee: "نحلة طنانة",
    ladybird: "دعسوقة",
    gnat: "بعوض صغير",
    midge: "بعوضة صغيرة",
    locust: "جراد",
    damselfly: "رعاشة",
    centipede: "أم أربعة وأربعين",
    millipede: "دودة ألف رجل",
    porcupine: "نيص",
    stoat: "قاقم",
    ferret: "ابن مقرض",
    skunk: "ظربان",
    raccoon: "راكون",
    cedar: "شجرة الأرز",
    beech: "شجرة الزان",
    poplar: "شجرة الحور",
    cypress: "شجرة السرو",
    bamboo: "بامبو",
    lavender: "لافندر",
    poppy: "خشخاش",
    carnation: "قرنفل",
    dandelion: "هندباء",
    buttercup: "حوذان",
    snowdrop: "زهرة الثلج",
    bluebell: "زهرة الجرس",
    pip: "بذرة تفاح",
    pollen: "حبوب اللقاح",
    nectar: "رحيق",
    grove: "غابة صغيرة",
    thicket: "دغل",
    pasture: "مرعى",
    ridge: "حرف الجبل",
    gorge: "ممر ضيق",
    canyon: "وادي عميق",
    limestone: "حجر جيري",
    sandstone: "حجر رملي",
    crater: "فوهة بركان",
    peninsula: "شبه جزيرة",
    brook: "جدول",
    drizzle: "رذاذ",
    gale: "عاصفة",
    hurricane: "إعصار",
    cyclone: "إعصار",
    comet: "مذنب",
    blaze: "حريقة",
    scalp: "فروة الراس",
    eyelid: "جفن",
    iris: "قزحية العين",
    lobe: "شحمة الأذن",
    armpit: "باطن الإبط",
    fingernail: "ضفر",
    belly: "كرش",
    buttock: "ردف",
    shin: "قصبة الرجل",
    toenail: "ضفر الرجل",
    pore: "مسام",
    artery: "شريان",
    bladder: "مثانة",
    intestine: "مصران",
    gland: "غدة",
    tshirt: "تيشيرت",
    hoodie: "هودي",
    overcoat: "بالطو",
    leggings: "ليجنز",
    lapel: "بيبة الجاكيت",
    bowtie: "بابيون",
    beanie: "طاقية",
    beret: "بيريه",
    tiara: "تاج صغير",
    swimsuit: "مايوه",
    nightdress: "قميص نوم",
    bra: "سنتيانة",
    knickers: "كلوت",
    suede: "شمواه",
    kerb: "رصيف",
    bungalow: "بيت دور واحد",
    fort: "حصن",
    dome: "قبة",
    spire: "برج الكنيسة",
    kayak: "كاياك",
    sleigh: "زحافة",
    glider: "طيارة شراعية",
    pram: "عربة بيبي",
    pushchair: "عربة بيبي",
    crutch: "عكاز",
    capsule: "كبسولة",
    syringe: "سرنجة",
    photocopier: "ماكينة تصوير",
    smartphone: "سمارت فون",
    earphone: "سماعة أذن",
    umpire: "حكم",
    viola: "فيولا",
    clarinet: "كلارينيت",
    oboe: "أوبوا",
    bassoon: "باصون",
    saxophone: "ساكسفون",
    trombone: "ترومبون",
    tuba: "توبا",
    cymbal: "صنج",
    tambourine: "دف",
    xylophone: "زايلوفون",
    chime: "أجراس",
    chord: "كورد",
    lyric: "كلمات أغنية",
    ploughshare: "سكة المحراث",
    scarecrow: "فزاعة",
    zinc: "زنك",
    glaze: "طبقة لامعة",
    mallet: "مطرقة خشب",
    joist: "عارضة خشب",
    mortar: "مونة / ملاط",
    plumb: "ميزان بلامب",
    fiance: "خاطب",
    hairbrush: "فرشاة شعر",
    shaver: "ماكينة حلاقة",
    flannel: "قماش فانلة",
    bathrobe: "روب حمام",
    spatula: "سباتشولا",
    masher: "هراسة",
    carton: "كرتونة",
    sellotape: "شريط لاصق",
    voucher: "قسيمة",
    coupon: "كوبون",
    stepladder: "سلم متحرك",
    primer: "بوية تأسيس",
    varnish: "ورنيش",
    sealant: "مادة سد",
    lawnmower: "ماكينة جز",
    strimmer: "ماكينة تقليم",
    compost: "سماد عضوي",
    trellis: "تعريشة",
    bridle: "لجام",
    stirrup: "ركاب",
    girth: "حزام السرج",
    horseshoe: "حداية",
    waders: "جزمة صيد",
    stud: "سن / مسمار",
    highchair: "كرسي أكل بيبي",
    playpen: "قفص لعب بيبي",
    teddy: "تيدي",
    floss: "خيط أسنان",
    mouthwash: "غسول فم",
    lotion: "لوشن",
    suncream: "صن سكرين",
    makeup: "مكياج",
    lipstick: "أحمر شفايف",
    hairspray: "مثبت شعر",
    windowpane: "لوح زجاج شباك",
    sill: "حافة الشباك",
    downpipe: "ماسورة مطر",
    drainpipe: "ماسورة صرف",
    picket: "سياج خشب",
    pergola: "عريشة",
    arbour: "عريشة",
    armour: "درع",
    spiderweb: "بيت عنكبوت",
    anthill: "قرية نمل",
    honeycomb: "شمع عسل",
    birdnest: "عش طير",
    warren: "جحر أرانب",
    sett: "جحر غرير",
    lair: "وكر",
    perch: "مجثم",
    roost: "مرقد طيور",
    cocoon: "شرنقة",
    chrysalis: "عذراء الفراشة",
    larva: "يرقة",
    tadpole: "أبو ذنيبة",
    spawn: "بيض السمك",
    lint: "وبر",
    fluff: "زغب",
    crumb: "كسرة",
    smudge: "لطخة",
    dent: "خبطة",
    newel: "عمود الدرابزين",
    riser: "قائمة السلمة",
    footstool: "مسند رجل",
    pouffe: "بوف",
    ottoman: "عثمانية",
    bunk: "سرير بطابقين",
    sundial: "مزولة",
    hourglass: "ساعة رملية",
    stopwatch: "ساعة إيقاف",
    metronome: "ميزان إيقاع",
    frisbee: "فرسبي",
    rollerblade: "رولربليد",
    tricycle: "دراجة تلاتة",
    keyring: "حلقة مفاتيح",
    lanyard: "شريط تعليق",
    briefcase: "شنطة شغل",
    duffel: "شنطة سفر",
    holdall: "شنطة سفر",
    thermostat: "ترموستات",
    humidifier: "مرطب هواء",
    dehumidifier: "مزيل رطوبة",
    purifier: "منقي",
    treadmill: "مشاية كهرباء",
    dumbbell: "دمبل",
    barbell: "بار حديد",
    punchbag: "كيس ملاكمة",
    gouge: "إزميل مجوف",
    rasp: "مبرد خشن",
    hacksaw: "منشار حديد",
    jigsaw: "منشار أركت",
    chainsaw: "منشار كهرباء",
    tacks: "مسامير صغيرة",
    staples: "دبابيس",
    rivets: "براشيم",
    slabs: "بلاطات",
    kerbstone: "حجر رصيف",
    cobble: "حجر بلاط",
    chippings: "كسر حجارة",
    trawler: "سفينة صيد",
    tug: "سفينة قطر",
    liner: "سفينة ركاب",
    freighter: "سفينة شحن",
    minibus: "ميني باص",
    pickup: "بيك أب",
    goggles: "نظارة واقية",
    earplugs: "سدادات أذن",
    vial: "قارورة صغيرة",
    splint: "جبيرة",
    sling: "حمامة / رباط",
    urn: "جرة",
    milestone: "علامة كيلومتر",
    postbox: "صندوق بريد",
    streetlamp: "عمود نور",
    seesaw: "أرجوحة توازن",
    sandpit: "صندوق رمل",
    obelisk: "مسلة",
    archway: "بوابة مقوسة",
    gateway: "بوابة",
    moat: "خندق القلعة",
    drawbridge: "كوبري متحرك",
    turret: "برج صغير",
    battlement: "سور القلعة",
    dungeon: "زنزانة",
    millstone: "حجر الطاحونة",
    foghorn: "بوق ضباب",
    standpipe: "حنفية حريق",
    allotment: "أرض زراعية",
    cattery: "بيت قطط",
    byre: "زريبة بقر",
    granary: "صومعة غلال",
    pinecone: "كوز صنوبر",
    conker: "كستنا",
    lichen: "طحلب",
    algae: "طحالب",
    seaweed: "عشب بحر",
    kelp: "عشب بحر كبير",
    anemone: "شقائق النعمان",
    plumstone: "نوى البرقوق",
    kernel: "لب",
    husk: "قشرة",
    rind: "قشرة",
    decanter: "دورق",
    tumbler: "كوب",
    goblet: "كأس",
    griddle: "صاج",
    wok: "طاسة صيني",
    skillet: "طاسة",
    ramekin: "طبق فرن صغير",
    sardine: "سردين",
    mackerel: "ماكريل",
    trout: "تروتة",
    carp: "سمك كارب",
    marten: "دلق",
    starling: "زرزور",
    martin: "خطاف",
    finch: "شرشور",
    linnet: "تفاحي",
    wren: "صعو",
    tit: "قرقف",
    weevil: "سوسة",
    aphid: "من",
    mite: "عثة صغيرة",
    flea: "برغوث",
    louse: "قملة",
    caterpillar: "يرقة",
    grub: "دودة",
    maggot: "يرقة ذبابة",
    crayfish: "كركند نهري",
    manatee: "خروف البحر",
    impala: "إمبالا",
    wildebeest: "نو",
    buffalo: "جاموس",
    bison: "بيسون",
    yak: "ياك",
    puma: "بوما",
    lynx: "وشق",
    bobcat: "قط بري",
    jaguar: "جاكوار",
    lemur: "ليمور",
    armadillo: "مدرع",
    anteater: "آكل النمل",
    plankton: "عوالق",
    barnacle: "برنقيل",
    limpet: "حلزون صخري",
    scallop: "إسكالوب",
    succulent: "نبات عصاري",
    aloe: "صبار",
    thistle: "شوك",
    bramble: "عليق",
    briar: "شوك",
    gorse: "وزال",
    heather: "خلنج",
    bracken: "سرخس جبلي",
    daffodil: "نرجس",
    hyacinth: "ياقوتية",
    crocus: "زعفران بري",
    peony: "بيوني",
    aster: "نجمية",
    zinnia: "زينيا",
    marigold: "أقحوان",
    pansy: "بنفسج",
    petunia: "بتونيا",
    fuchsia: "فوكسيا",
    geranium: "إبرة الراعي",
    bulrush: "بوص",
    toadstool: "عيش الغراب السام",
    fungus: "فطر",
    seedbed: "مشتل",
    flowerbed: "حوض زهور",
    dibber: "خازوق زرع",
    manure: "سماد بلدي",
    peat: "بيت موس",
    birdbath: "حوض طيور",
    cloche: "غطاء زرع",
    scarifier: "منشط تربة",
    aerator: "مهوي تربة",
    secateurs: "مقص تقليم",
    shears: "مقص كبير",
    loppers: "مقص فروع",
    pruner: "مقص تشذيب",
    barrow: "عربة يد",
    connector: "وصلة",
    gazebo: "جازيبو",
    sunshade: "مظلة شمس",
    deckchair: "كرسي شاطئ",
    lounger: "كرسي استرخاء",
    skewer: "سيخ",
    briquette: "قالب فحم",
    keepnet: "شبكة سمك",
    lifeboat: "قارب نجاة",
    lifebuoy: "طوق نجاة",
    lifejacket: "سترة نجاة",
    flare: "شعلة إشارة",
    sextant: "آلة سدس",
    logbook: "دفتر سجل",
    helm: "دفة السفينة",
    hull: "هيكل السفينة",
    galley: "مطبخ السفينة",
    derrick: "ونش",
    pallet: "تختة تحميل",
    forklift: "رافعة شوكية",
    conveyor: "سير ناقل",
    chute: "مزلقان",
    pipeline: "خط أنابيب",
    gauge: "مقياس",
    turbine: "توربينة",
    dynamo: "مولد",
    piston: "مكبس",
    cylinder: "أسطوانة",
    crankshaft: "عمود كرنك",
    camshaft: "عمود كامات",
    flue: "مدخنة",
    fuse: "فيوز",
    tripod: "حامل تلاتة",
    aerial: "إريال",
    receiver: "رسيفر",
    frosting: "كريمة تغطية الكيك (آيسنج)"
  };
  function isPlaceholder(v) { return /^اسم علم( \(|$)/.test(String(v || "").trim()); }
  function nameOf(v) {
    var m = /^(.+?)\s*\((اسم|فعل|صفة|حال|ظرف|جمع)\)$/.exec(String(v || ""));
    if (!m) { return v; }
    return "اسم علم (" + m[1] + ")";
  }

  /* ---------- ٣ب) بعد is/was: اسم المفعول/الفاعل مش المصدر ----------
     was closed = كان مقفول (مش «يقفل»)، is standing = واقف. */
  var PART = {
    closed: "مقفول", open: "مفتوح", opened: "مفتوح", standing: "واقف", sitting: "قاعد",
    going: "رايح", coming: "جاي", removed: "متشال", finished: "منتهي", covered: "متغطي",
    moved: "متحرك", used: "مستخدم", signed: "موقّع", smiling: "مبتسم", wearing: "لابس",
    waiting: "منتظر", tired: "تعبان", published: "منشور", cancelled: "ملغي", canceled: "ملغي",
    broken: "مكسور", hidden: "مخفي", written: "مكتوب", gone: "مشيو / خلص", lost: "ضايع",
    known: "معروف", given: "معطى / متّدى", taken: "متاخد", found: "موجود / اتلقى", made: "معمول",
    married: "متجوز", dressed: "لابس", surprised: "متفاجئ", worried: "قلقان", pleased: "مبسوط", piled: "متكوّم", stacked: "متكوّم", heaped: "متكوّم"
  };


  /* ---------- ٣ج) الأفعال المركبة: الفعل + حرف الجر بيغيّر المعنى تمامًا ----------
     pick up ≠ يقطف · put off ≠ يحط · look after ≠ يبص. بنبص على الكلمة اللي بعدها. */
  var PHRASAL = {
    "pick up": "يلتقط / يرفع",
    "pick out": "يختار",
    "put off": "يأجّل",
    "put on": "يلبس",
    "put away": "يرتّب / يحفظ",
    "put down": "يحطّ",
    "put up": "ينصب / يستضيف",
    "take off": "يقلع / يخلع",
    "take out": "يستخرج / يخرج",
    "take over": "يتولّى",
    "take back": "يرجّع",
    "look after": "يعتني بـ",
    "look for": "يدوّر على",
    "look at": "يبص على",
    "look up": "يدوّر على (في قاموس)",
    "look out": "خد بالك",
    "look into": "يحقّق في",
    "get up": "يصحى / يقوم",
    "get on": "يركب",
    "get off": "ينزل من",
    "get back": "يرجع",
    "get out": "يخرج",
    "get over": "يتخطّى",
    "get along": "يتفاهم",
    "get in": "يدخل",
    "get through": "يعدّي / يخلّص",
    "turn on": "يشغّل",
    "turn off": "يطفي",
    "turn up": "يرفع الصوت / يوصل",
    "turn down": "يوطّي الصوت / يرفض",
    "turn out": "يطلع في الآخر",
    "turn into": "يتحوّل لـ",
    "give up": "يبطّل / يستسلم",
    "give back": "يرجّع",
    "give in": "يستسلم",
    "give out": "يوزّع",
    "find out": "يكتشف",
    "go on": "يكمّل",
    "go out": "يخرج",
    "go back": "يرجع",
    "go away": "يمشي",
    "go over": "يراجع",
    "go through": "يعدّي في",
    "come back": "يرجع",
    "come in": "يدخل",
    "come out": "يخرج",
    "come over": "يجي",
    "come up": "يظهر / يطلع",
    "run out": "يخلص",
    "run away": "يهرب",
    "run into": "يقابل بالصدفة",
    "break down": "يتعطّل",
    "break up": "ينفصل",
    "break in": "يقتحم",
    "carry on": "يكمّل",
    "carry out": "ينفّذ",
    "set up": "يجهّز / ينشئ",
    "set off": "يبدأ المشوار",
    "wake up": "يصحى",
    "throw away": "يرمي",
    "throw up": "يستفرغ",
    "try on": "يقيس (هدوم)",
    "try out": "يجرّب",
    "work out": "يتمرّن / يحلّ",
    "grow up": "يكبر",
    "hurry up": "يستعجل",
    "cheer up": "يفرح",
    "clean up": "ينضّف",
    "shut up": "يسكت",
    "sit down": "يقعد",
    "stand up": "يقف",
    "lie down": "يتمدّد",
    "slow down": "يهدّي",
    "calm down": "يهدّي",
    "write down": "يكتب",
    "hand in": "يسلّم",
    "hand out": "يوزّع",
    "fill in": "يملا",
    "fill out": "يملا",
    "check in": "يعمل تشيك إن",
    "check out": "يمشي من الفندق",
    "hold on": "يستنى",
    "hold up": "يعطّل",
    "show up": "يظهر",
    "end up": "ينتهي بـ",
    "figure out": "يفهم",
    "point out": "يوضّح",
    "call back": "يرجّع المكالمة",
    "call off": "يلغي",
    "cut off": "يقطع",
    "drop off": "ينزّل / يوصّل",
    "pay back": "يرجّع فلوس",
    "save up": "يجمّع فلوس",
    "take part": "يشارك",
    "take place": "يحصل",
    "keep on": "يكمّل",
    "move on": "يكمّل",
    "put up with": "يتحمّل",
    "get rid": "يتخلّص",
    "make up": "يألّف / يتصالح",
    "make out": "يفهم بصعوبة",
    "mix up": "يلخبط",
    "found out": "يكتشف", "found up": "يكتشف",
    "came back": "يرجع", "went on": "يكمّل", "went back": "يرجع",
    "got out": "يخرج", "took out": "يستخرج", "picked up": "يلتقط / يرفع",
    "gave back": "يرجّع", "kept on": "يكمّل", "ran out": "يخلص", "woke up": "يصحى",
    "pick on": "يتنمّر على"
  };
  function phrasalOf(w, nw) {
    if (!w || !nw) { return ""; }
    var k = w + " " + nw;
    if (PHRASAL[k]) { return PHRASAL[k]; }
    return "";
  }

  /* ---------- ٤) نوع الكلمة من الجملة ---------- */
  var DET = { a: 1, an: 1, the: 1, my: 1, your: 1, his: 1, her: 1, its: 1, our: 1, their: 1, this: 1, that: 1, these: 1, those: 1, some: 1, any: 1, every: 1, each: 1, no: 1, another: 1, one: 1, two: 1, three: 1, "a's": 1, whose: 1, which: 1, what: 1 };
  var SUBJ = { i: 1, you: 1, we: 1, they: 1, he: 1, she: 1, it: 1, who: 1, that: 1 };
  var AUX = { to: 1, will: 1, would: 1, can: 1, could: 1, should: 1, must: 1, may: 1, might: 1, do: 1, does: 1, did: 1, not: 1, "don't": 1, "doesn't": 1, "didn't": 1, "won't": 1, "can't": 1, "couldn't": 1, "shouldn't": 1, have: 1, has: 1, had: 1, am: 1, is: 1, are: 1, was: 1, were: 1, be: 1, been: 1, please: 1, then: 1, and: 1, so: 1, but: 1, if: 1, when: 1, because: 1 };
  var BE = { am: 1, is: 1, are: 1, was: 1, were: 1, be: 1, been: 1, "isn't": 1, "wasn't": 1, "aren't": 1, "weren't": 1 };
  var DEG = { very: 1, so: 1, too: 1, quite: 1, really: 1, more: 1, most: 1, less: 1, extremely: 1, pretty: 1, almost: 1, nearly: 1 };
  var ADV = { still: 1, already: 1, just: 1, always: 1, often: 1, never: 1, usually: 1, sometimes: 1, also: 1, almost: 1, nearly: 1 };

  function prevWord(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var i = s.indexOf(" " + w + " ");
    if (i < 0) { return ""; }
    var before = s.slice(0, i).trim().split(/\s+/);
    return before[before.length - 1] || "";
  }

  function prevWord2(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var i = s.indexOf(" " + w + " ");
    if (i < 0) { return ""; }
    var before = s.slice(0, i).trim().split(/\s+/);
    return before[before.length - 2] || "";
  }

  function nextWord(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    var i = s.indexOf(" " + w + " ");
    if (i < 0) { return ""; }
    var after = s.slice(i + w.length + 2).trim().split(/\s+/);
    return after[0] || "";
  }

  /* ---------- ٤ب) السياق هو اللي يكسب: تقييم لكل معنى ----------
     القاعدة القديمة كانت بتاخد المعنى الأشهر لو مفيش قرينة بنيوية واضحة.
     الجديد: بنقيّم كل معنى (اسم/فعل/صفة) بنقط من الكلمة اللي قبل واللي بعد،
     واللي ياخد أعلى نقط بفارق واضح هو اللي يكسب. الأشهر يبقى آخر خيار بس. */
  var PREP = { in: 1, on: 1, at: 1, of: 1, for: 1, with: 1, from: 1, by: 1, into: 1, over: 1, under: 1, above: 1, below: 1, between: 1, behind: 1, before: 1, after: 1, during: 1, without: 1, about: 1, against: 1, across: 1, along: 1, around: 1, through: 1, near: 1, off: 1, onto: 1, upon: 1, toward: 1, towards: 1, inside: 1, outside: 1, than: 1, per: 1 };
  var PRON = { i: 1, you: 1, we: 1, they: 1, he: 1, she: 1, it: 1, who: 1, him: 1, them: 1, us: 1, me: 1, someone: 1, somebody: 1, anyone: 1, everyone: 1, nobody: 1, something: 1, nothing: 1, everything: 1, anything: 1 };
  var MODAL = { to: 1, will: 1, would: 1, can: 1, could: 1, should: 1, must: 1, may: 1, might: 1, do: 1, does: 1, did: 1, not: 1, "don't": 1, "doesn't": 1, "didn't": 1, "won't": 1, "can't": 1, cannot: 1, "couldn't": 1, "shouldn't": 1, "isn't": 1, "wasn't": 1, "aren't": 1, "weren't": 1, please: 1, never: 1, always: 1, often: 1, just: 1, still: 1, already: 1, also: 1, usually: 1, sometimes: 1 };
  var MOTION = { go: 1, goes: 1, went: 1, gone: 1, turn: 1, turns: 1, turned: 1, walk: 1, walks: 1, walked: 1, move: 1, moves: 1, moved: 1, head: 1, heads: 1, headed: 1, drive: 1, drove: 1, come: 1, came: 1, look: 1, looks: 1, looked: 1, step: 1, steps: 1, stepped: 1, point: 1, points: 1, pointed: 1, face: 1, faces: 1, faced: 1 };
  var NUMW = { one: 1, two: 1, three: 1, four: 1, five: 1, six: 1, seven: 1, eight: 1, nine: 1, ten: 1, eleven: 1, twelve: 1, thirteen: 1, fourteen: 1, fifteen: 1, sixteen: 1, seventeen: 1, eighteen: 1, nineteen: 1, twenty: 1, thirty: 1, forty: 1, fifty: 1, sixty: 1, seventy: 1, eighty: 1, ninety: 1, hundred: 1, thousand: 1, million: 1, first: 1, second: 1, third: 1, few: 1, several: 1, many: 1 };

  /* نوع الكلمة اللي جنبها: بنعتمد على أول حرف في HK_POS (الأكثر شيوعاً أولاً) */
  function cls(w) {
    if (!w) { return ""; }
    if (DET[w] || NUMW[w]) { return "t"; }
    if (PREP[w]) { return "p"; }
    if (PRON[w]) { return "r"; }
    if (BE[w]) { return "b"; }
    if (DEG[w]) { return "d"; }
    if (MODAL[w]) { return "v"; }
    var c = "";
    try { c = String((window.HK_POS || {})[w] || "").charAt(0); } catch (e) { c = ""; }
    if (c === "n" || c === "v" || c === "a" || c === "d" || c === "p" || c === "r" || c === "t" || c === "m") { return c; }
    return "";
  }

  function posHasN(w) {
    var p2 = "";
    try { p2 = String((window.HK_POS || {})[w] || ""); } catch (e) { p2 = ""; }
    return p2.indexOf("n") >= 0;
  }

  function sensesOf(w) {
    if (SENSES[w]) { return SENSES[w]; }
    var bs = bases(w);
    for (var i = 0; i < bs.length; i++) { if (SENSES[bs[i]]) { return SENSES[bs[i]]; } }
    return null;
  }

  /* نقط لكل معنى من الكلمة اللي قبل واللي بعد. فاضي = مفيش قرينة كفاية */
  function ctxPos(w, sentence) {
    var S = sensesOf(w);
    if (!S) { return ""; }
    var pw = prevWord(w, sentence);
    var nw = nextWord(w, sentence);
    var sc = { n: 0, v: 0, a: 0 };
    function add(k, v) { if (S[k]) { sc[k] += v; } }
    var pc = cls(pw);
    var nc = cls(nw);

    /* الكلمة اللي قبل */
    if (pc === "t") { add("n", 3); }
    else if (pc === "p") { add("n", 4); }
    else if (pc === "r") { add("v", 3); }
    else if (MODAL[pw]) { add("v", 3); }
    else if (pc === "b") { add("a", 3); add("v", 1); }
    else if (pc === "d") { add("a", 3); }
    else if (pc === "a") { add("n", 2); }
    else if (pc === "n") { add("v", 2); }
    else if (pc === "v") { add("a", 1); add("n", 1); }
    if (MOTION[pw] && /^(right|left|north|south|east|west|straight|forward|back|up|down|inside|outside)$/.test(w)) { add("n", 2); }
    /* a gold ring · the old house: أداة + صفة + الكلمة = اسم */
    var p2w = prevWord2(w, sentence);
    if (p2w && DET[p2w] && pc !== "t") { add("n", 5); }

    /* الكلمة اللي بعد */
    if (nw) {
      if (nc === "t") { if (pc === "n" && !DET[pw]) { add("n", 3); } else { add("v", 2); } }
      else if (nc === "p") { if (pc === "t" || pc === "p" || pc === "a") { add("n", 2); } else { add("v", 2); } }
      else if (nc === "n") { add("a", 2); }
      else if (nc === "v") { add("n", 2); }
    }

    /* أداة + الكلمة + اسم = صفة (a fair deal · a kind teacher) */
    if (pc === "t" && S.a && nw && !PREP[nw] && !BE[nw] && !DET[nw] && !MODAL[nw] && !NUMW[nw] && posHasN(nw)) { add("a", 3); }
    if (pc === "t" && S.a && NUMW[nw] && posHasN(nextWord(nw, sentence))) { add("a", 3); }

    /* a fair deal · a light room: بعد a/an والكلمة قبل اسم = صفة */
    if ((pw === "a" || pw === "an") && S.a && nw && nc !== "p" && nc !== "b" && nc !== "d" && nc !== "" && (posHasN(nw) || nc === "v" || nc === "a")) { add("a", 4); }

    /* شكل الكلمة نفسها */
    if (isVerbForm(w) && S.v) { add("v", 3); }
    if (/ed$/.test(w) && !NOT_ED[w] && S.v) { add("v", 2); }
    if (/ing$/.test(w) && !NOT_ING[w] && S.v && pc !== "t") { add("v", 1); }
    if (!pw && S.v && inSentence(w, sentence)) { add("v", 1); }   /* أمر في أول الجملة */

    var best = "", bs2 = -1, second = -1;
    var ks = ["n", "v", "a"];
    for (var i = 0; i < ks.length; i++) {
      var k = ks[i];
      if (!S[k]) { continue; }
      if (sc[k] > bs2) { second = bs2; bs2 = sc[k]; best = k; }
      else if (sc[k] > second) { second = sc[k]; }
    }
    if (best && bs2 >= 3 && bs2 - second >= 1) { return best; }
    return "";
  }

  /* الكلمة موجودة فعلًا في الجملة؟ (لو مش موجودة منعاملها كأول الجملة) */
  function inSentence(w, sentence) {
    var s = " " + String(sentence || "").toLowerCase().replace(/[^a-z' ]+/g, " ").replace(/\s+/g, " ") + " ";
    return s.indexOf(" " + w + " ") >= 0;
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
    if (BE[prev2] && ADV[prev]) { return "be"; }   /* the winter is still cold */
    if (DEG[prev] && !DET[prev2]) { return "a"; }
    if (AUX[prev] || SUBJ[prev] || (SUBJ[prev2] && AUX[prev])) { return "v"; }
    if (DET[prev]) {
      if (prev === "that" && !next && SENSES[w] && SENSES[w].v) { return "v"; }
      var cpd = ctxPos(w, sentence); if (cpd) { return cpd; } return "n";
    }
    var pc2 = "";
    try { pc2 = String((window.HK_POS || {})[prev] || ""); } catch (e) { pc2 = ""; }
    if (DET[prev2] && !next && pc2.charAt(0) === "a") { return "n"; }   /* a red rose. (مش the water rose) */
    if (IRREG[w]) { return "v"; }                 /* the sun rose over … */
    if (isVerbForm(w)) { return "v"; }
    if (/ly$/.test(prev)) { return "a"; }
    /* حرف جر بعد الكلمة مش دليل اسم (Prices fall in winter) — الأداة قبلها هي الدليل */
    return ctxPos(w, sentence);
  }

  function senseOf(w, sentence, probe) {
    var S = SENSES[w];
    if (!S) { return ""; }
    var ctxw = probe || w;
    /* لو الكلمة نفسها مش في الجملة (المضغوطة مضارع/جذر) ندوّر على صيغة موجودة فعلًا */
    if (sentence && !inSentence(ctxw, sentence)) {
      var b2 = bases(ctxw);
      for (var bi = 1; bi < b2.length; bi++) { if (inSentence(b2[bi], sentence)) { ctxw = b2[bi]; break; } }
      if (!inSentence(ctxw, sentence)) {
        var infl = [ctxw + "ed", ctxw + "d", ctxw + "s", ctxw + "ing", ctxw + "es"];
        for (var ii = 0; ii < infl.length; ii++) { if (inSentence(infl[ii], sentence)) { ctxw = infl[ii]; break; } }
      }
    }
    /* ride في جملة فيها rode: ندور على الصيغة الشاذة اللي في الجملة */
    if (sentence && !inSentence(ctxw, sentence)) {
      for (var ir in IRREG) { if (IRREG[ir] === w || IRREG[ir] === ctxw) { if (inSentence(ir, sentence)) { ctxw = ir; break; } } }
    }
    var p = posInSentence(ctxw, sentence);
    /* فعل مركّب؟ (pick up · put off · look after) */
    try {
      var ph = phrasalOf(w, nextWord(ctxw, sentence));
      if (ph && S.v) { return ph; }
    } catch (e) {}
    /* did not even look: even هنا حال (حتى) مش فعل (يسوّي) */
    if (w === "even" && S.d && ctxw === w) {
      var pe = prevWord(ctxw, sentence);
      if (/^(is|was|are|were|be|been|seems|seemed|looks|looked|felt)$/.test(pe)) { return "متساوي"; }
      return "حتى";
    }
    /* What does this word mean? — بعد does / did / do = فعل */
    if (S.v && /\b(does|did|do|doesn't|didn't|don't)\b/i.test(String(sentence || "").split(w)[0] || "")) {
      var tail = String(sentence || "").split(new RegExp("\\b" + w + "\\b"))[0] || "";
      if (/\b(does|did|do|doesn't|didn't|don't)\b\s*(this|that|the|your|his|her|these|those)?\s*(\w+\s*){0,3}$/i.test(tail)) { return S.v; }
    }
    /* نبع ميه: spring = نبع لو الجملة فيها كلام عن ميه أو بئر */
    if (w === "spring" && S.n2 && /\b(water|river|well|stream|drink|springs|flowing|flows)\b/i.test(String(sentence || ""))) { return S.n2; }
    var pw = prevWord(ctxw, sentence);
    /* بعد فعل + الاتجاه (back home · go back · come back) = «يرجع» مش «ضهر» */
    if (S.d && pw) {
      var pvp = "";
      try { pvp = String((window.HK_POS || {})[pw] || ""); } catch (e1) { pvp = ""; }
      var isV = pvp.charAt(0) === "v" || /ed$/.test(pw) || /^(is|was|are|were|be|been)$/.test(pw);
      if (isV) {
        var nbk = nextWord(ctxw, sentence);
        if (!nbk || /^(home|there|here|soon|again|now|then|later|to|into|at|for|with|from|up|down|in|out|off|away)$/.test(nbk)) { return S.d; }
      }
    }
    /* the + كلمة بحرف كبير (زي عنوان «The Country of the Blind») = صفة،
       مش اسم. الكلمة في العناوين بتتكتب بحرف كبير والمستخدم بيشوفها الأول. */
    if (S.a && /^(the|a|an)$/.test(pw) && ctxw && ctxw.charAt(0)) {
      var capw = ctxw.charAt(0).toUpperCase() + ctxw.slice(1);
      var isCap = false;
      try { isCap = new RegExp("\\b" + capw + "\\b").test(String(sentence || "")); } catch (e0) { isCap = false; }
      var nxc = nextWord(ctxw, sentence);
      if (isCap && (!nxc || !posHasN(nxc))) { return S.a; }
    }
    var pv = "";
    try { pv = String((window.HK_POS || {})[pw] || ""); } catch (e) { pv = ""; }
    var prevIsVerb = pv.charAt(0) === "v" || !!IRREG[pw] || /ed$/.test(pw) ||
      /^(is|was|are|were|be|been|look|looks|looked|seem|seems|seemed|feel|feels|felt|go|goes|went|sound|sounds|sounded|taste|tastes|tasted)$/.test(pw);
    /* well: بعد BE = بخير · بعد أداة = بير · غير كده = كويس */
    if (w === "well" && S.n) {
      if (/^(is|was|are|were|be|been|feel|feels|felt)$/.test(pw)) { return "بخير / سليم"; }
      if (/^(a|an|the|this|that|old|deep|new|dry|water)$/.test(pw)) { return "بير ميه"; }
      return "كويس / تمام";
    }
    /* at last = أخيرًا */
    if (w === "last" && /at last/i.test(String(sentence || ""))) { return "أخيرًا"; }
    /* back بعد فعل حركة = رجوع */
    if (w === "back" && S.d && /^(come|came|go|goes|went|give|gave|get|got|bring|brought|put|walk|walked|run|ran|turn|turned|look|looked)$/.test(pw)) { return "رجوع / تاني"; }
    /* went fine · looked calm: بعد فعل = صفة (بس لما مفيش قرينة أوضح) */
    if (!p && S.a && prevIsVerb) {
      var nwv = nextWord(ctxw, sentence);
      if (!(S.p && nwv && (DET[nwv] || posHasN(nwv)))) { return S.a; }
    }
    /* last year / last night: قبل اسم وقت = صفة */
    if (!p && S.a && /^(year|years|month|week|day|night|summer|winter|spring|autumn|time|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$/.test(nextWord(ctxw, sentence))) { return S.a; }
    /* nothing left / no charge left: بعد اسم وآخر الجملة = صفة */
    if (!p && S.a && !nextWord(ctxw, sentence) && pv.indexOf("n") >= 0 && !/^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|a|an|the|few|several|many|some|any|every|each|another|no)$/.test(pw)) { return S.a; }
    /* a kind teacher: أداة + الكلمة + اسم = صفة */
    /* Fine. — الكلمة أول جملة بحرف كبير ومفيش بعدها اسم = صفة */
    if (w === "fine" && !pw) { return S.a; }
    if (!pw && S.a && /^(enough|too|very|so)$/.test(nextWord(ctxw, sentence))) { return S.a; }
    /* kind: noun بس في «a kind of» */
    if (w === "kind" && nextWord(ctxw, sentence) !== "of") { return S.a || S.n; }
    /* أمر في أول الجملة: Draw the curtains / Sound the alarm = فعل */
    if (!pw && S.v && inSentence(ctxw, sentence)) { return S.v; }
    /* note: ورقة نقدية */
    if (w === "note" && /\b(worth|pounds?|dollars?|euros?|banknote)\b/i.test(String(sentence || ""))) { return "ورقة نقدية"; }
    /* بعد فاعل وقبل صفة: the plan sounds good = فعل */
    if (!p && S.v) {
      var na = nextWord(ctxw, sentence);
      if (cls(na) === "a") { return S.v; }
    }
    /* a figure of 20 / per cent = رقم */
    if (w === "figure" && /(percent|per cent|\d|figures|sales|price)/i.test(String(sentence || ""))) { return "رقم"; }
    /* state: كلام عن بلد/حكومة = الدولة */
    if (w === "state" && S.n) {
      if (/\b(country|countries|government|nation|states|border|president|army|law|built|owns|pays|said)\b/i.test(String(sentence || ""))) { return "الدولة"; }
      var nst = nextWord(ctxw, sentence);
      if (cls(nst) === "v") { return "الدولة"; }
    }
    /* lean: بعد don't / cannot = فعل · قبل اسم = صفة */
    if (w === "lean" && S.v) {
      if (/^(don't|doesn't|didn't|not|cannot|can|to|will|must|should)$/.test(pw)) { return S.v; }
      var nl = nextWord(ctxw, sentence);
      if (/^(on|against|over|towards|toward|back|forward|in|into)$/.test(nl)) { return S.v; }
      var lc = "";
      lc = cls(nl);
      if (S.a && /^(meat|body|years|face|muscle|build|frame)$/.test(nl)) { return S.a; }
      if (S.a && lc === "n") { return S.a; }
    }
    /* bear: بعد the وقبل فعل ماضي = الدب · بعد فاعل = يستحمل */
    if (w === "bear" && S.n) {
      if (/^(cannot|can|can't|could|must|will|would|should|may|might|to|not)$/.test(pw)) { return S.v; }
      var nb = nextWord(ctxw, sentence);
      if (DET[pw] || /ed$/.test(nb) || /^(slept|ate|ran|walked|stood|sat|lay|came|went)$/.test(nb)) { return S.n; }
      if (cls(nb) === "v") { return S.n; }
    }
    /* minute: بعد was/is = صفة (صغير جدًا) */
    if (w === "minute" && S.a && /^(is|was|are|were|be|been|very|so|too)$/.test(pw)) { return S.a; }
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
    /* near miss */
    if (w === "miss" && /near miss/i.test(String(sentence || ""))) { return "حادثة كادت تقع"; }
    /* bound: for/to = متجه · غير كده = مجلّد / مربوط */
    if (w === "bound" && S.a) {
      if (/ed$/.test(ctxw)) { return S.v || S.a; }
      var nbd = nextWord(ctxw, sentence);
      if (/^(for|to|towards|toward)$/.test(nbd)) { return "متجه إلى"; }
      return "مجلّد / مربوط";
    }
    /* cost: قبل less/more = فعل */
    if (w === "cost" && S.v && /^(less|more|much|than|about|around)$/.test(nextWord(ctxw, sentence))) { return S.v; }
    /* court: بلاط ملكي */
    if (w === "court" && /(\bking\b|\bqueen\b|royal|palace|man of the court|lords?)/i.test(String(sentence || ""))) { return "بلاط"; }
    /* bank: نهر/ميه = ضفة · فلوس = بنك */
    if (w === "bank" && S.n) {
      if (/\b(river|water|lake|sea|boat|swim|swam|sat|fishing|stream|banks?)\b/i.test(String(sentence || "")) && /\b(bank|banks)\b/i.test(String(sentence || ""))) { if (/\b(river|water|lake|sea|boat|swim|swam|sat|fishing|stream)\b/i.test(String(sentence || ""))) { return "ضفة"; } }
      return "بنك";
    }
    /* right: بعد فعل حركة = يمين */
    if (w === "right" && S.n && MOTION[pw]) { return "يمين"; }
    /* bow: شعر = فيونكة · قارب = مقدمة القارب */
    if (w === "bow" && S.n) {
      if (/ed$/.test(ctxw)) { return S.v || S.n; }
      if (/\b(hair|head|ribbon|neck|shoes?|gift|present)\b/i.test(String(sentence || ""))) { return "فيونكة / ربطة"; }
      if (S.n2 && /\b(boat|ship|deck|sail|row|canoe)\b/i.test(String(sentence || ""))) { return S.n2; }
      return "فيونكة / ربطة";
    }
    /* live: تلفزيون/ماتش = مباشر */
    if (w === "live" && S.a && /\b(tv|television|match|game|broadcast|show|stream|streaming|air|radio|news)\b/i.test(String(sentence || ""))) { return "مباشر"; }
    /* long for = يشتاق */
    if (w === "long" && S.v && /^(for|to see|to hear)$/.test(nextWord(ctxw, sentence) + (nextWord(ctxw, sentence) ? "" : ""))) { return "يشتاق / يتلهف"; }
    /* till: قبل وقت = لحد · بعد أداة = درج النقدية */
    if (w === "till" && S.p) { return /^(a|an|the|this|that)$/.test(pw) ? "درج النقدية" : "لحد / حتى"; }
    /* mine: بعد أداة = منجم · غير كده = بتاعي */
    if (w === "mine" && S.n) { return /^(a|an|the|this|that|old|coal|gold)$/.test(pw) ? "منجم" : "بتاعي (ملكي)"; }
    /* mean بعد أداة = المتوسط */
    if (w === "mean" && S.n && /^(a|an|the|this|that)$/.test(pw)) { return "المتوسط"; }
    /* still: بعد BE + صفة/فعل = لسه · بعد BE وآخر الجملة = ساكن */
    if (w === "still" && S.d) {
      var nst2 = nextWord(ctxw, sentence);
      if (/^(is|was|are|were|be|been|am)$/.test(pw)) {
        if (!nst2) { return "ساكن / بدون حركة"; }
        return "لسه / ما زال";
      }
      return "لسه / ما زال";
    }
    /* over: قبل اسم/أداة = فوق · بعد BE = خلص */
    if (w === "over" && S.p) {
      var nov = nextWord(ctxw, sentence);
      if (DET[nov] || posHasN(nov)) { return "فوق / على"; }
      if (/^(is|was|are|were|be|been)$/.test(pw)) { return "خلص / انتهى"; }
      return "فوق / على";
    }
    /* leaves: بعد فاعل = يغادر · كلام عن شجر = ورق شجر */
    if (w === "leaves" && S.v && /^(i|you|he|she|it|we|they|who|nobody|someone)$/.test(pw)) { return "يغادر / يترك"; }
    /* even: بعد BE = متساوي · غير كده = حتى */
    if (w === "even" && S.d) { return /^(is|was|are|were|be|been)$/.test(pw) ? "متساوي" : "حتى"; }
    /* over بعد BE = خلص */
    if (w === "over" && /^(is|was|are|were|be|been)$/.test(pw)) { return "خلص / انتهى"; }
    /* will: بعد فاعل = سوف · قبل اسم = إرادة */
    if (w === "will" && S.v && /^(i|you|he|she|it|we|they|who|that|this)$/.test(pw)) { return "هـ (سوف)"; }
    /* leaves: شجر = ورق شجر · عمل = إجازة */
    if ((w === "leaf" || w === "leaves") && S.n) {
      if (/\b(tree|trees|green|fall|fell|autumn|branch|branches|ground)\b/i.test(String(sentence || ""))) { return "ورق شجر"; }
      if (/\b(holiday|holidays|work|days off)\b/i.test(String(sentence || ""))) { return "إجازة"; }
      return S.n;
    }
    /* lot: parking lot = ساحة */
    if (w === "lot" && /parking lot/i.test(String(sentence || ""))) { return "ساحة انتظار"; }
    /* second قبل اسم = تاني */
    if (w === "second" && S.a && posHasN(nextWord(ctxw, sentence))) { return "تاني"; }
    /* beat: قلب/طبل = يدق · ماتش = يهزم */
    if (w === "beat" && S.v) {
      if (/\b(heart|drum|drums|pulse|wings?|fast|loud|beating)\b/i.test(String(sentence || ""))) { return "يدق"; }
    }
    /* pupil: كلام عن عين = بؤبؤ · غير كده = تلميذ */
    if (w === "pupil" && S.n) {
      if (/\b(eye|eyes|wide|dark|light|fear|see|look|stare|dilat\w*)\b/i.test(String(sentence || ""))) { return "بؤبؤ"; }
      return "تلميذ";
    }
    /* court: تنس/كرة = ملعب · قاضي/قانون = محكمة */
    if (w === "court" && S.n) {
      if (/(tennis|basketball|volleyball|ball|played|playing|game|match|net)/i.test(String(sentence || ""))) { return "ملعب"; }
      if (/(judge|law|lawyer|trial|case|crime|police|guilty|witness|prosecution|jury|appeal|ruling|permission|legal|sentenc)/i.test(String(sentence || ""))) { return "محكمة"; }
      return "ملعب / محكمة";
    }
    /* post: جواب/رسالة = يرسل · صورة/خبر على النت = ينشر */
    if (w === "post" && S.v) {
      if (/(letter|mail|parcel|package|card|gift|envelope)/i.test(String(sentence || ""))) { return "يرسل"; }
    }
    /* field of medicine = مجال · field of wheat = حقل */
    if (w === "field" && S.n) {
      if (/(wheat|corn|rice|grass|crop|cows|sheep|flowers|trees|farm)/i.test(String(sentence || ""))) { return "حقل"; }
      return "مجال";
    }
    /* بعد الكلمة حرف جر أو ظرف ومفيش اسم بعدها = فعل (Prices fall in winter) */
    if (!p && S.v && /^(in|of|to|at|on|for|with|from|by|into|over|under|up|down|again|out|off|back|away)$/.test(nextWord(ctxw, sentence))) { return S.v; }
    /* match: a football match = اسم · the colours match = فعل */
    if (w === "match" && S.v) {
      var nm = nextWord(ctxw, sentence);
      if (DET[pw] || /^(football|final|first|last|big|small|next|second|third|cup|boxing|tennis|return)$/.test(pw)) { return S.n; }
      if (!nm || /^(the|a|an|with|to|in|at|for)$/.test(nm) === false || !nm) { return S.v; }
      return S.v;
    }
    /* left بعد فعل حركة = اتجاه */
    if (w === "left" && /^(go|goes|went|turn|turns|turned|look|looks|looked|walk|walks|walked|move|moves|moved)$/.test(pw)) { return S.n || S.a || ""; }
    /* left في آخر جملة/قبل and بعد اسم = فاضل */
    if (w === "left" && S.a) {
      var nl = nextWord(ctxw, sentence);
      if ((!nl || nl === "and" || nl === "but" || nl === "or") && !DET[pw] && !/^(he|she|it|they|we|i|you)$/.test(pw)) { return S.a; }
    }
    /* the last minute: أداة + الكلمة + اسم بعدها = صفة (مش لما الكلمة في آخر الجملة) */
    if (p === "n" && !S.n && S.a) { return S.a; }   /* the last two pages · a quiet place */
    /* kind eyes / kind teacher: الكلمة قبل اسم = صفة */
    if (!p && S.a) {
      var nx2 = nextWord(ctxw, sentence);
      if (nx2 && cls(nx2) === "n") { return S.a; }
    }
    if (S.a && p === "n") {
      var nx = nextWord(ctxw, sentence);
      if (nx && cls(nx) === "n" && cls(pw) !== "p") { p = "a"; }
    }
    if (p === "be") { return (S.a || S.v || S.n || ""); }
    if (p === "v" && S.v) { return S.v; }
    if (p === "a" && S.a) { return S.a; }
    if (p === "n" && S.n) { return S.n; }
    /* فعل شاذ (rose / fell / broke) بعد فاعل = فعل، مش اسم */
    if (!p && IRREG[ctxw] && S.v) { return S.v; }
    /* حال (d): بعد فعل = حال · حرف جر (p): قبل اسم/أداة = حرف جر */
    var nws = nextWord(ctxw, sentence);
    if (S.p && nws && (DET[nws] || posHasN(nws)) && !/^(is|was|are|were|be|been)$/.test(pw)) { return S.p; }
    if (S.d && !S.n && !S.v && !S.a) { return S.d; }
    if (S.d && nws && cls(nws) === "a") { return S.d; }
    /* صيغة فعل (played / playing) = فعل، مش اسم الكلمة */
    if (isVerbForm(ctxw) && S.v) { return S.v; }
    /* مفيش قرينة خالص: المعنى الافتراضي المسجّل، وبعده الاسم/الفعل/الصفة */
    if (S.d && S[S.d]) { return S[S.d]; }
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

    /* (٠أ) تصحيحات مسجّلة بالاسم — بتغلب أي طبقة تانية */
    if (FIX[w]) { return FIX[w]; }

    /* (٠ب) فعل مركّب: pick up · put off · take off · look after · give up …
       لازم قبل أي قاموس، وإلا القاموس بيرجّع معنى الفعل لوحده. */
    try {
      var ph0 = phrasalOf(w, nextWord(w, sentence));
      if (ph0) { return ph0; }
      for (var pb = 0; pb < bs.length; pb++) {
        var ph1 = phrasalOf(bs[pb], nextWord(w, sentence));
        if (ph1) { return ph1; }
      }
    } catch (e) {}

    /* (٠) بعد is/was: اسم المفعول أو الفاعل (was closed = مقفول) */
    if (/^(is|was|are|were|be|been|am|isn't|wasn't)$/.test(prevWord(w, sentence))) {
      if (PART[w]) { return PART[w]; }
      for (var pi2 = 0; pi2 < bs.length; pi2++) { if (PART[bs[pi2]]) { return PART[bs[pi2]]; } }
    }

    /* (أ) الكلمات المشتركة اللي ليها أكتر من معنى: الجملة هي اللي تحدد */
    var sen = senseOf(w, sentence);
    if (sen) { return sen; }
    /* نفس الكلمة في صيغة تانية (sounds → sound · figures → figure) */
    for (var si = 0; si < bs.length; si++) {
      if (bs[si].length < 3) { continue; }
      if (bs[si] !== w && SENSES[bs[si]]) { var sen2 = senseOf(bs[si], sentence, w); if (sen2) { return sen2; } }
    }

    /* still بعد is/was = ساكن (مش "لسه") */
    if (w === "still" && /^(is|was|are|were|be|been|am)$/.test(prevWord(w, sentence))) { return "ساكن / بدون حركة"; }

    /* (ب) معنى القصة نفسها */
    if (gloss[w]) { return gloss[w]; }

    /* (ج) قاموس كل القصص */
    if (all[w] && !isPlaceholder(all[w])) { return nameOf(all[w]); }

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
      if (k === w || k.length < 3) { continue; }
      if (gloss[k]) { return gloss[k]; }
      if (all[k] && !isPlaceholder(all[k])) { return nameOf(all[k]); }
      for (var b2 = 0; b2 < banks.length; b2++) {
        if (banks[b2] && banks[b2][k]) { return banks[b2][k]; }
      }
      if (FIX[k]) { return FIX[k]; }
      if (EXTRA[k]) { return EXTRA[k]; }
      try { if (window.HK_WORD_EXTRA2 && window.HK_WORD_EXTRA2[k]) { return window.HK_WORD_EXTRA2[k]; } } catch (e) {}
    }
    if (all[w] && isPlaceholder(all[w])) { return "اسم علم (اسم شخص أو مكان)"; }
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
