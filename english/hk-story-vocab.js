/* ================================================================
   حكايات · إعادة اختيار كلمات القصة قبل القراءة (v1)
   المشكلة: قايمة «كلمات الدرس» كانت بتختار كلمات سهلة (small, family, day)
   وسايببة أصعب كلمات القصة. الملف ده بيعيد الاختيار بنفس منطق الاستيراد:
   مستوى الكلمة من VOCAB (Cambridge EVP) → الأصعب الأول، مع استبعاد
   الكلمات السهلة عن مستوى القصة والكلمات اللي ليها معنى أصلاً في القصة.
   مايلمسش أي كلمة مالهاش معنى عربي متأكد منه، ولو الناتج قليل بيرجع للأصل.
   ================================================================ */
(function () {
  var ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var LV = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  var STOP = {};
  ("a an the and or but if so to of in on at by for with from as is are was were be been being am do does did " +
   "have has had i you he she it we they me him her us them my your his its our their this that these those there here " +
   "not no yes very just then than when what which who whom whose how why where all any some more most other into over " +
   "under about after before again also because while would could should can will shall may might must one two three " +
   "said say says go going went come came get got make made take took know knew think thought see saw look looked " +
   "day days time now out up down off like well back still even much many").split(/\s+/).forEach(function (w) { if (w) STOP[w] = 1; });

  var lvMap = null, arMap = null;
  function build() {
    if (lvMap) return;
    lvMap = {}; arMap = {};
    var V = window.VOCAB || {};
    ORDER.forEach(function (lv) {
      (V[lv] || []).forEach(function (p) {
        if (!p || !p[0]) return;
        var w = String(p[0]).toLowerCase().trim();
        if (!w) return;
        if (!lvMap[w]) { lvMap[w] = LV[lv]; }
        if (!arMap[w] && p[1]) arMap[w] = String(p[1]).trim();
      });
    });
  }
  function levelOf(w) {
    /* أدنى مستوى في البنك للكلمة أو لجذرها — «minutes» متسجلة C2 في البنك
       لكن «minute» A1، فالمعنى الحقيقي للمستخدم إنها سهلة. */
    var best = lvMap[w] || 0;
    var f = [];
    if (/ies$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) f.push(w.slice(0, -2));
    if (/s$/.test(w)) f.push(w.slice(0, -1));
    if (/ied$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { f.push(w.slice(0, -2)); f.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { f.push(w.slice(0, -3)); f.push(w.slice(0, -3) + "e"); }
    if (/er$/.test(w)) f.push(w.slice(0, -2));
    if (/est$/.test(w)) f.push(w.slice(0, -3));
    for (var i = 0; i < f.length; i++) {
      var l = lvMap[f[i]];
      if (l && (!best || l < best)) best = l;
    }
    return best;
  }
  /* ---------- عربي فصحى، كلمة واحدة مختصرة (قرار محمد ٢٣/١٢) ---------- */
  var MSA = {
    "يبقى":"يصبح","بقى":"أصبح","بقت":"أصبحت","بقوا":"أصبحوا","يبقوا":"يصبحون",
    "ينط":"يقفز","بتنط":"تقفز","ينطط":"يقفز","نط":"قفز",
    "تاني":"مرة أخرى","دايمًا":"دائماً","دائما":"دائماً","علطول":"فوراً","علطول.":"فوراً",
    "غضبان":"غاضب","دراع":"ذراع","ضهر":"ظهر","مبلول":"مبلل","صاحي":"مستيقظ",
    "سبت":"سلّة","سلة":"سلّة","طرقة":"ممر","بقوة":"بإحكام",
    "فاضي":"فارغ","فاضية":"فارغة","حاجة":"شيء","حاجات":"أشياء","مش":"ليس",
    "لسه":"ما زال","بعدين":"لاحقاً","دلوقتي":"الآن","كده":"هكذا","كدا":"هكذا",
    "عشان":"لأجل","زي":"مثل","برضه":"أيضاً","خلاص":"انتهى","معلش":"لا بأس",
    "عايز":"يريد","عاوز":"يريد","بيحب":"يحب","بيقول":"يقول","بياخد":"يأخذ",
    "بيكتب":"يكتب","بيمشي":"يسير","بيشتري":"يشتري","بيبيع":"يبيع","بيروح":"يذهب",
    "يجري":"يركض","بيجري":"يركض","يستنى":"ينتظر","مستني":"ينتظر","يصحى":"يستيقظ",
    "يفضل":"يبقى","يحط":"يضع","بيحط":"يضع","يشيل":"يرفع","بيشيل":"يرفع",
    "يوصل":"يصل","بيوصل":"يصل","يرجع":"يعود","بيرجع":"يعود","يقفل":"يغلق",
    "يفتح":"يفتح","يسيب":"يترك","بيسيب":"يترك","يلم":"يجمع","يلاقي":"يجد",
    "بيلاقي":"يجد","يعرف":"يعرف","يفكر":"يفكر","يحس":"يشعر","بيحس":"يشعر",
    "كبير":"كبير","صغير":"صغير","وحش":"سيئ","حلو":"جميل","شكله":"مظهره",
    "بسرعة":"سريعاً","براحة":"بهدوء","بالراحة":"بهدوء","كتير":"كثيراً",
    "شوية":"قليلاً","أوي":"جداً","قوي":"جداً","كمان":"أيضاً","بس":"لكن",
    "قماشة":"قماش","بلكونة":"شرفة","جعان":"جائع","عيش":"خبز","عجلة":"دراجة","رفيع":"نحيل",
    "خناقة":"شجار","كوباية":"كوب","قطر":"قطار","لبن":"حليب","خدامة":"خادمة","جواهر":"مجوهرات",
    "قفل":"مشبك","يساوم":"يساوم","بقال":"بقال","موظف":"موظف","انتصار":"انتصار",
    "مسافر":"مسافر","رصيف":"رصيف","سقف":"سقف","رف":"رف","سلّة":"سلّة","مستيقظ":"مستيقظ",
    "مبلل":"مبلل","شرفة":"شرفة","ليس قادر":"عاجز","مرارة":"مرارة","ألماس":"ألماس",
    "فرنك":"فرنك","يسحب":"يسحب","يقفز":"يقفز","يلمس":"يلمس","يبتسم":"يبتسم","يشتري":"يشتري",
    "يكتب":"يكتب","يصحى":"يستيقظ","يحط":"يضع","يشيل":"يرفع","يوصل":"يصل","يقفل":"يغلق",
    "يسيب":"يترك","يلاقي":"يجد","يعرف":"يعرف","يحس":"يشعر","حلو":"جميل","وحش":"سيئ",
    "بسرعة":"بسرعة","كتير":"كثيراً","شوية":"قليلاً","كمان":"أيضاً","مفيش":"لا يوجد",
    "زي ما":"كما","علشان":"لأجل","مفيش":"لا يوجد","فيه":"يوجد","فيها":"فيها",
    "عايش":"حي",
    "من ساعتها":"منذ",
    "تلاتين":"ثلاثون",
    "مصاريف":"نفقات",
    "يخبّي":"يخفي",
    "حسّت":"شعرت",
    "لقيت":"وجدت",
    "ولا واحد":"لا أحدهما",
    "يومئ براسه":"يومئ برأسه",
    "خالص":"تماماً",
    "كل واحد":"الجميع",
    "سلفة":"قرض",
    "حرف":"حافة",
    "كاونتر":"طاولة",
    "بالظبط":"بالضبط",
    "خبط":"طرق",
    "مسك":"أمسك",
    "ساقع":"بارد","هادية":"هادئة","الشباك":"النافذة","مثل ده":"مثل هذا",
    /* ---- دفعة ٣١/١٢: كل المعاني العامية اللي كانت بتظهر في «كلمات الدرس» ----
       (محمد طلب فصحى للقاموس، ٢٣/١٢). المفتاح = النص اللي جاي من معنى القصة
       أو من بنك الكلمات، والقيمة = الفصحى. */
    "فلوس":"مال",
    "شنطة":"حقيبة",
    "كورة":"كرة",
    "شط":"شاطئ",
    "طوبة":"لبنة",
    "زرار":"زر",
    "كيكة":"كعكة",
    "أتوبيس":"حافلة",
    "دكة":"مقعد",
    "فرامل":"مكابح",
    "طير":"طيور",
    "مقفول":"مغلق",
    "بالطو":"معطف",
    "حاجة":"شيء",
    "حاجات":"أشياء",
    "عشان":"لأجل",
    "علشان":"لأجل",
    "زي":"مثل",
    "برضه":"أيضاً",
    "خلاص":"انتهى",
    "معلش":"لا بأس",
    "عايز":"يريد",
    "عاوز":"يريد",
    "بيحب":"يحب",
    "بيقول":"يقول",
    "بياخد":"يأخذ",
    "بيكتب":"يكتب",
    "بيمشي":"يسير",
    "بيشتري":"يشتري",
    "بيبيع":"يبيع",
    "بيروح":"يذهب",
    "بيجري":"يركض",
    "مستني":"ينتظر",
    "بيصحى":"يستيقظ",
    "بيحط":"يضع",
    "بيشيل":"يرفع",
    "بيوصل":"يصل",
    "بيرجع":"يعود",
    "بيسيب":"يترك",
    "بيلاقي":"يجد",
    "بيحس":"يشعر",
    "وحش":"سيئ",
    "حلو":"جميل",
    "شكله":"مظهره",
    "براحة":"بهدوء",
    "بالراحة":"بهدوء",
    "كتير":"كثيراً",
    "شوية":"قليلاً",
    "أوي":"جداً",
    "كمان":"أيضاً",
    "بس":"لكن",
    "دلوقتي":"الآن",
    "كده":"هكذا",
    "كدا":"هكذا",
    "بعدين":"لاحقاً",
    "لسه":"ما زال",
    "مش":"ليس",
    "مفيش":"لا يوجد",
    "فيه":"يوجد",
    "عيش":"خبز",
    "عجلة":"دراجة",
    "قماشة":"قماش",
    "بلكونة":"شرفة",
    "جعان":"جائع",
    "رفيع":"نحيل",
    "خناقة":"شجار",
    "كوباية":"كوب",
    "لبن":"حليب",
    "خدامة":"خادمة",
    "جواهر":"مجوهرات",
    "مبلول":"مبلل",
    "غضبان":"غاضب",
    "دراع":"ذراع",
    "ضهر":"ظهر",
    "صاحي":"مستيقظ",
    "سبت":"سلّة",
    "طرقة":"ممر",
    "فاضي":"فارغ",
    "فاضية":"فارغة",
    "دايمًا":"دائماً",
    "دايما":"دائماً",
    "علطول":"فوراً",
    "مليان":"ممتلئ",
    "وسخ":"قذر",
    "خرم":"ثقب",
    "حيطة":"جدار",
    "شباك":"نافذة",
    "أوضة":"غرفة",
    "جنينة":"حديقة",
    "نجيلة":"عشب",
    "تعلب":"ثعلب",
    "سنان":"أسنان",
    "إيدين":"يدان",
    "رجلين":"قدمان",
    "عصاية":"عصا",
    "ريحة":"رائحة",
    "جو":"طقس",
    "شتا":"شتاء",
    "امبارح":"أمس",
    "النهاردة":"اليوم",
    "مسا":"مساء",
    "صبح":"صباح",
    "تامن":"ثامن",
    "تمانين":"ثمانون",
    "ستاشر":"ستة عشر",
    "تالت":"ثالث",
    "نص":"نصف",
    "دقايق":"دقائق",
    "دوا":"دواء",
    "الدوا":"الدواء",
    "جايزة":"جائزة",
    "ماسورة":"أنبوب",
    "ترباس":"مزلاج",
    "برتقان":"برتقال",
    "حلة":"قدر",
    "تلاجة":"ثلاجة",
    "طازة":"طازج",
    "تعبان":"متعب",
    "عيان":"مريض",
    "جزمة":"حذاء",
    "كوفية":"وشاح",
    "بياع":"بائع",
    "بوليس":"شرطي",
    "ست":"امرأة",
    "راجل":"رجل",
    "شغل":"عمل",
    "كارتونة":"صندوق",
    "سواق":"سائق",
    "تليفون":"هاتف",
    "دكتور":"طبيب",
    "مراية":"مرآة",
    "غلطة":"خطأ",
    "لمبة":"مصباح",
    "لستة":"قائمة",
    "فايل":"ملف",
    "إيميل":"بريد إلكتروني",
    "ماتش":"مباراة",
    "بوستر":"ملصق",
    "نوتة":"دفتر",
    "الطربيزة":"الطاولة",
    "عتالية":"حمالون",
    "دكاكين":"متاجر",
    "راس":"رأس",
    "الكوبري":"الجسر",
    "يعيط":"يبكي",
    "اتزحلقت":"انزلق",
    "اتلوى":"التوى",
    "اتزنق":"انحشر",
    "متبوّظ":"تالف",
    "خوّف":"خائف",
    "قاعد":"جالس",
    "يزق":"يدفع",
    "ياخد":"يأخذ",
    "يدي":"يعطي",
    "يجيب":"يجلب",
    "تروح":"يذهب",
    "بتيجي":"يأتي",
    "بتمطر":"تمطر",
    "بيلمع":"لامع",
    "بتمحي":"يمحو",
    "بيتحصد":"يُحصد",
    "بيتظبط":"يُحدَّد",
    "بيوافق":"يومئ",
    "بيعتذر":"يعتذر",
    "بتدور":"يبحث",
    "يعدّي":"يمر",
    "يقعد":"يجلس",
    "يحكي":"يخبر",
    "مساحين":"مساحون",
    "هادي":"هادئ",
    "ضلمة":"ظلام",
    "حوالين":"حول",
    "لوحده":"وحده",
    "خايف":"خائف",
    "نايم":"نائم",
    "من غير":"بدون",
    "اللي بعده":"التالي",
    "مثل ده":"مثل هذا",
    "أي حد":"أي شخص",
    "كل الناس":"الجميع",
    "محدش":"لا أحد",
    "عربية":"سيارة",
    "مركب":"قارب",
    "عربية نقل":"شاحنة صغيرة",
    "كله":"بالكامل"
  };
  function msa(ar) {
    var t = String(ar || "").trim();
    if (!t) return "";
    t = t.split("/")[0].trim();                 /* كلمة واحدة: أول معنى */
    t = t.replace(/\([^)]*\)/g, "").trim();      /* من غير شرح بين قوسين */
    if (MSA[t]) return MSA[t];
    var parts = t.split(/\s+/);
    if (parts.length > 1) {
      var out = parts.map(function (x) { return MSA[x] || x; });
      t = out.join(" ");
    }
    return t;
  }
  /* lemma في أهم ٢٠٠٠ كلمة إنجليزي = أساسية، تتشال (fell→fall · became→become) */
  function lemmaBasic(w) {
    var r = buildRank();
    var forms = [w];
    if (IRREG[w]) forms.push(IRREG[w]);
    if (/ies$/.test(w)) forms.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) forms.push(w.slice(0, -2));
    if (/s$/.test(w)) forms.push(w.slice(0, -1));
    if (/ied$/.test(w)) forms.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) {
      var e1 = w.slice(0, -2); forms.push(e1); forms.push(w.slice(0, -1));
      if (/([bcdfgklmnprstvz])\1$/.test(e1)) forms.push(e1.slice(0, -1));   /* admitted→admit */
      forms.push(e1 + "e");
    }
    if (/ing$/.test(w)) {
      var g1 = w.slice(0, -3); forms.push(g1); forms.push(g1 + "e");
      if (/([bcdfgklmnprstvz])\1$/.test(g1)) forms.push(g1.slice(0, -1));   /* running→run */
    }
    if (/er$/.test(w)) { forms.push(w.slice(0, -2)); forms.push(w.slice(0, -1)); }
    if (/es$/.test(w)) { forms.push(w.slice(0, -1)); forms.push(w.slice(0, -2)); }
    if (/est$/.test(w)) forms.push(w.slice(0, -3));
    if (/ly$/.test(w)) forms.push(w.slice(0, -2));
    for (var i = 0; i < forms.length; i++) {
      var k = forms[i];
      if (BASIC[k]) return true;
      if (r[k] && r[k] <= 2000) return true;
    }
    return false;
  }

  /* مستوى الكلمة: بنك EVP الأول، ولو مش موجود نقدّره من ترددها في NGSL */
  function impliedLevel(w) {
    var bl = levelOf(w);
    if (bl) return bl;
    var r = rankOf(w);
    if (!r) return 6;                 /* برّه NGSL = الأصعب */
    if (r <= 500) return 1;
    if (r <= 1000) return 2;
    if (r <= 2000) return 3;
    if (r <= 3000) return 4;
    if (r <= 4000) return 5;
    return 6;
  }

  function arabicOf(w, gloss) {
    var bank = (window.HK_MSA || {});
    /* معنى القصة نفسها أولاً: لو الكاتب كتب معنى مختلف للسياق ده، هو الصح هنا
       (مثال: plate = بلاطة معدن في قصة الكلب، وطبق في أي قصة تانية).
       بعد كده القاموس المرجعي، والقاموس العام آخر حل. */
    if (gloss && gloss[w]) return msa(gloss[w]);
    try { if (!bank[w] && window.HK_AR_BASE && HK_AR_BASE[w]) { return HK_AR_BASE[w]; } } catch (e) {}
    if (bank[w]) return bank[w];                     /* قاموس الفصحى */
    var base = [w];
    if (/ies$/.test(w)) base.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) base.push(w.slice(0, -2));
    if (/s$/.test(w)) base.push(w.slice(0, -1));
    if (/ed$/.test(w)) { base.push(w.slice(0, -2)); base.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { base.push(w.slice(0, -3)); base.push(w.slice(0, -3) + "e"); }
    for (var bi = 0; bi < base.length; bi++) { if (bank[base[bi]]) return bank[base[bi]]; }
    if (gloss && gloss[w]) return msa(gloss[w]);
    var base = w;
    var forms = [base];
    if (/ies$/.test(w)) forms.push(w.slice(0, -3) + "y");
    if (/s$/.test(w)) forms.push(w.slice(0, -1));
    if (/ed$/.test(w)) { forms.push(w.slice(0, -2)); forms.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { forms.push(w.slice(0, -3)); forms.push(w.slice(0, -3) + "e"); }
    for (var i = 0; i < forms.length; i++) {
      if (gloss && gloss[forms[i]]) return msa(gloss[forms[i]]);
      if (arMap[forms[i]]) return msa(arMap[forms[i]]);
    }
    return "";
  }
  function textOf(st) {
    var out = [];
    (st.chapters || []).forEach(function (ch) {
      (ch.sentences || []).forEach(function (s) { if (s && s.en) out.push(s.en); });
    });
    return out.join(" ");
  }
  /* صعوبة الكلمة: قايمة NGSL 1.01 (أشهر 2000 كلمة إنجليزي) هي المقياس.
     كلمة برّه القايمة = صعبة. جوه القايمة: كل ما رقمها أبعد = أصعب.
     (VOCAB مش مقياس صعوبة موثوق — فيه «minutes» في C2 و«comes» في C1.) */
  var rankMap = null;
  function buildRank() {
    if (rankMap) return rankMap;
    rankMap = {};
    try {
      var w = (window.NGSL && window.NGSL.w) || "";
      w.split(/\s+/).forEach(function (x, i) { if (x && !rankMap[x]) rankMap[x] = i + 1; });
    } catch (e) {}
    return rankMap;
  }
  /* أفعال شاذة + كلمات أساسية: مش في NGSL يعني مش معناها إنها صعبة */
  var IRREG = { gave:"give", given:"give", told:"tell", spoke:"speak", spoken:"speak", found:"find", went:"go", gone:"go",
    came:"come", took:"take", taken:"take", made:"make", said:"say", saw:"see", seen:"see", knew:"know", known:"know",
    thought:"think", brought:"bring", bought:"buy", caught:"catch", taught:"teach", felt:"feel", left:"leave",
    kept:"keep", held:"hold", stood:"stand", sat:"sit", ran:"run", ate:"eat", eaten:"eat", drank:"drink", slept:"sleep",
    wrote:"write", written:"write", read:"read", heard:"hear", lost:"lose", paid:"pay", met:"meet", sent:"send",
    spent:"spend", built:"build", began:"begin", begun:"begin", broke:"break", broken:"break", wore:"wear", won:"win",
    became:"become", fell:"fall", fallen:"fall", forgot:"forget", forgotten:"forget", understood:"understand",
    stood:"stand", hid:"hide", hidden:"hide", rose:"rise", risen:"rise", drove:"drive", driven:"drive",
    chose:"choose", chosen:"choose", flew:"fly", flown:"fly", grew:"grow", grown:"grow", knew:"know",
    threw:"throw", thrown:"throw", shook:"shake", shaken:"shake", swam:"swim", swam2:"swim", stole:"steal",
    stolen:"steal", spoke:"speak", spoken:"speak", woke:"wake", woken:"wake", wore2:"wear", torn:"tear",
    sold:"sell", told:"tell", fed:"feed", led:"lead", fought:"fight", caught:"catch", taught:"teach",
    thought:"think", brought:"bring", bought:"buy", felt:"feel", kept:"keep", held:"hold", met:"meet",
    sent:"send", lent:"lend", meant:"mean", paid:"pay", said:"say", made:"make", had:"have", did:"do",
    was:"be", were:"be", been:"be", am:"be", is:"be", are:"be", came:"come", got:"get", gotten:"get",
    gave:"give", given:"give", went:"go", gone:"go", saw:"see", seen:"see", took:"take", taken:"take" };
  var BASIC = {};
  ("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty " +
   "thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third fourth fifth " +
   "red blue green yellow black white brown grey gray pink orange purple " +
   "monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december " +
   "mum mom dad mother father sister brother son daughter baby boy girl man woman men women child children " +
   "big small long short good bad new old hot cold warm cool fast slow easy hard happy sad").split(/\s+/).forEach(function (w) { if (w) BASIC[w] = 1; });

  function rankOf(w) {
    var r = buildRank();
    if (BASIC[w]) return 1;
    if (IRREG[w] && r[IRREG[w]]) return r[IRREG[w]];
    if (r[w]) return r[w];
    var f = [];
    if (/ies$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) f.push(w.slice(0, -2));
    if (/s$/.test(w)) f.push(w.slice(0, -1));
    if (/ied$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { f.push(w.slice(0, -2)); f.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { f.push(w.slice(0, -3)); f.push(w.slice(0, -3) + "e"); }
    for (var i = 0; i < f.length; i++) if (r[f[i]]) return r[f[i]];
    return 0;
  }
  /* حد التردد متدرّج مع مستوى المستخدم (قرار محمد ٢٣/١٢) */
  /* الأرضية = حد الكلمات الشائعة اللي مش بنعرضها (مش قاعدة مستوى).
     كانت 3000/B1 و4000/C1-C2، وده كان بيمنع كلمات على مستوى القصة نفسه:
     قصة B1 مبتقدرش تعرض كلمة ترتيبها 2500 (B1) لأن الأرضية 3000. القاعدة الحقيقية
     «ممنوع كلمة أسهل من مستوى القصة» محفوظة في impliedLevel، فالأرضية بتسقط لأشهر 2000 بس. */
  var FLOOR = { A1: 2000, A2: 2000, B1: 2000, B2: 2000, C1: 2000, C2: 2000 };
  /* قرار محمد (24/12): القصص اللي مفرداتها أقل من 8 مسموح فيها بكلمة مستوى واحد
     أقل من مستوى القصة، بشرط إنها مش من أشهر 2000 كلمة إنجليزي (يعني مش كلمة
     بديهية زي go/make/good). باقي القصص زي ما هي: ممنوع أي كلمة أقل من مستواها. */
  var ONE_STEP = {
    "exam": 1, "hk-strange-gift": 1, "b2-silkstockings": 1, "c1-the-night-ferry": 1,
    "c2-the-harbour-master": 1, "diary10": 1
  };
  /* مستوى البنك (Cambridge EVP) أدق من التردد في تصنيف الصعوبة: «folder» و«salary»
     و«drawer» كلمات B1/B2 في البنك، لكن ترتيبها في NGSL جوه أشهر 2000 كلمة.
     القاعدة اللي محمد حددها إن كلمة الدرس تكون على مستوى القصة، فلو البنك نفسه
     بيقول إنها على مستواه أو أصعب، بتعدّي حتى لو ترددها عالي.
     فلتر التردد بيفضل شغال للكلمات اللي مش في البنك (مفيش لها مستوى CEFR). */
  /* جذر تقريبي: عشان القايمة ما تعرضش «result» و«results» مع بعض (كان بيحصل
     في 15 قصة، والطالب بيشوف نفس الكلمة مرتين). */
  function stem(w) {
    var x = String(w || "").toLowerCase();
    if (/ies$/.test(x)) return x.slice(0, -3) + "y";
    if (/(ses|xes|zes|ches|shes)$/.test(x)) return x.slice(0, -2);
    if (/s$/.test(x) && !/ss$/.test(x)) x = x.slice(0, -1);
    if (/ied$/.test(x)) return x.slice(0, -3) + "y";
    if (/ed$/.test(x)) { x = x.slice(0, -2); if (/([bcdfgklmnprstvz])\1$/.test(x)) x = x.slice(0, -1); return x; }
    if (/ing$/.test(x)) { x = x.slice(0, -3); if (/([bcdfgklmnprstvz])\1$/.test(x)) x = x.slice(0, -1); return x; }
    return x;
  }
  function evpOk(w, stLv) {
    var bl = levelOf(w);
    return !!(bl && stLv && bl >= stLv);
  }
  function levelOk(w, stLv, st) {
    var il = impliedLevel(w);
    if (il >= stLv) return true;
    if (!st || !ONE_STEP[st.id]) return false;
    if (il !== stLv - 1) return false;
    var r = rankOf(w);
    if (r && r <= 2000) return false;      /* كلمة شائعة = لسه ممنوعة */
    return true;
  }

  function pick(st) {
    /* تصحيحات المعاني (hk-gloss-fix) لازم تكون اتطبّقت على القصة دي قبل الاختيار:
       القصص بتتحمّل على دفعات بعد ما الملفات التانية تكون اشتغلت. */
    try { if (window.HKGlossFix && window.HKGlossFix.apply) { window.HKGlossFix.apply(); } } catch (e) {}
    var text = textOf(st);
    if (!text) return null;
    var freq = {}, lowerSeen = {}, present = {};
    (text.match(/[A-Za-z']{3,}/g) || []).forEach(function (w) {
      var k = w.toLowerCase().replace(/'s$/, "");
      if (STOP[k]) return;
      freq[k] = (freq[k] || 0) + 1;
      if (/^[a-z]/.test(w)) lowerSeen[k] = 1;
    });
    /* كل كلمات النص (بما فيها أدوات الربط) — عشان نتأكد إن كلمة الدرس موجودة فعلاً */
    var textLow = text.toLowerCase().replace(/\s+/g, " ");
    (textLow.match(/[a-z']+/g) || []).forEach(function (t) {
      present[t] = 1; present[t.replace(/'s$/, "")] = 1; present[t.replace(/'$/, "")] = 1;
    });
    function inText(w) {
      var lw = String(w || "").toLowerCase().trim();
      if (!lw) return false;
      if (lw.indexOf(" ") >= 0) return textLow.indexOf(lw.replace(/\s+/g, " ")) >= 0;
      return !!present[lw];
    }
    /* الفلترة على مستوى المستخدم مش مستوى القصة (طلب محمد) */
    var uLv = "";
    try { uLv = (typeof window.currentLevel === "function") ? window.currentLevel() : ""; } catch (e) {}
    if (!uLv) { try { uLv = localStorage.getItem("hk_level_v1") || ""; } catch (e) {} }
    if (!FLOOR[uLv]) uLv = st.level;
    /* أرضية صلبة: أي كلمة من أهم 1000 كلمة إنجليزي تتشال مهما كان مصدرها
       (حتى لو كانت من كلمات الكاتب القديمة) — قرار محمد. */
    /* قرار محمد (24/12): المنع حسب مستوى القصة مش على كل القصص.
       A1/A2: أي كلمة مستواها >= مستوى القصة مسموحة (found/felt كلمات درس عادية).
       B1 وطالع: ممنوع أي كلمة من أعلى 2000 شائع. */
    var strictFreq = (LV[st.level] || LV[uLv] || 3) >= 3;
    var floor = strictFreq ? (FLOOR[uLv] || 2000) : 0;
    /* كلمات المستخدم المحفوظة = عارفها، مبتظهرش */
    var mine = {};
    try { Object.keys((window.S && S.words) || {}).forEach(function (k) { mine[k] = 1; }); } catch (e) {}
    var gloss = st.gloss || {};
    var cands = [];
    Object.keys(freq).forEach(function (w) {
      if (!lowerSeen[w]) return;                 /* أسماء العلم */
      if (mine[w]) return;                       /* المستخدم عارفها */
      var stLv = LV[st.level] || LV[uLv];
      if (!levelOk(w, stLv, st)) return;         /* أسهل من مستوى القصة = تتشال */
      var rank = rankOf(w);
      var evp = evpOk(w, stLv);
      if (strictFreq && !evp && rank && rank <= floor) return;   /* فلتر مساعد: من أشهر كلمات الإنجليزي */
      if (strictFreq && !evp && lemmaBasic(w)) return;           /* lemma في أهم ٢٠٠٠ = أساسية */
      var ar = arabicOf(w, gloss);
      if (!ar) return;                           /* مفيش معنى متأكد = مانعرضهاش */
      var bl3lvl = levelOf(w);
      /* الترتيب: مستوى البنك الأول (الأعلى = أصعب)، وبعده التردد للكلمات اللي مش في البنك */
      var hard = bl3lvl ? (7 - bl3lvl) * 1000 : (rank ? 600 + (rank / 2000) * 100 : 900);
      var score = hard + Math.min(w.length, 12) + (freq[w] >= 2 ? 8 : 0);
      cands.push({ w: w, ar: ar, s: score });
    });
    cands.sort(function (a, b) { return b.s - a.s; });

    /* ------- سلّم التكميل (قرار محمد ٢٣/١٢): مفيش قصة أقل من ٥ كلمات -------
       (١) كلمات أعلى من مستوى المستخدم  (٢) كلمات على مستواه  (٣) أندر كلمات النص.
       ممنوع التكميل بكلمات تحت مستواه. */
    var midCands = [], rareCands = [], rareAll = [], rareOk = [];
    Object.keys(freq).forEach(function (w) {
      if (!lowerSeen[w]) return;
      if (mine[w]) return;
      if (STOP[w] || (strictFreq && BASIC[w])) return;
      var ar2 = arabicOf(w, gloss);
      if (!ar2) return;
      var rk0 = rankOf(w);
      var il0 = impliedLevel(w);
      /* قرار محمد (24/12): ممنوع أي كلمة من أعلى 2000 شائع تكون كلمة درس.
         «سلة الأمان» كانت بتتخطى الحارس، فكانت بتدخّل found/felt/became/told
         ككلمات درس في قصص B1/C1. */
      var evp0 = evpOk(w, LV[st.level] || LV[uLv]);
      var common0 = strictFreq && !evp0 && !!(BASIC[w] || lemmaBasic(w) || (rk0 && rk0 <= floor));
      if (!common0) {
        rareAll.push({ w: w, ar: ar2, s: rk0 ? rk0 : 5000 });
        if (il0 >= (LV[st.level] || LV[uLv])) rareOk.push({ w: w, ar: ar2, s: rk0 ? rk0 : 5000 });
      }
      if (strictFreq && !evp0 && lemmaBasic(w)) return;     /* أهم ٢٠٠٠ كلمة إنجليزي = أساسية، متعرضش */
      if (strictFreq && !evp0 && rk0 && rk0 <= floor) return;
      var il = impliedLevel(w);
      if (il === (LV[st.level] || LV[uLv])) { midCands.push({ w: w, ar: ar2, s: 0 }); }
      if (!levelOk(w, LV[st.level] || LV[uLv], st)) return;   /* أسهل من مستوى القصة = ممنوع */
      var rk = rankOf(w);
      rareCands.push({ w: w, ar: ar2, s: rk ? rk : 5000 });   /* برّه NGSL = أندر */
    });
    midCands.sort(function (a, b) { return b.w.length - a.w.length; });
    rareAll.sort(function (a, b) { return b.s - a.s; });
    rareOk.sort(function (a, b) { return b.s - a.s; });
    rareOk.sort(function (a, b) { return b.s - a.s; });
    rareCands.sort(function (a, b) { return b.s - a.s; });
    /* الأمان أولًا: كلمات القايمة القديمة اللي لسه صعبة بتفضل زي ما هي
       (كاتبها إنسان)، وبنشيل السهل بس، وبعدين نكمّل من المحسوب.
       لو مفيش بديل كفاية، بنرجّع القديم كله — مانخسرش حاجة. */
    var oldKeys = (st.key || []).map(function (k) { return k && k.w; }).filter(Boolean);
    var gloss = st.gloss || {};
    var kept = [];
    oldKeys.forEach(function (w) {
      if (mine[w]) return;                         /* عارفها = نشيلها */
      if (!inText(w)) return;                      /* كلمة مش في نص القصة = تتشال (كانت بتفضل من القايمة القديمة) */
      var stLv2 = LV[st.level] || LV[uLv];
      if (!levelOk(w, stLv2, st)) return;          /* أسهل من مستوى القصة = تتشال */
      var r = rankOf(w);
      var evp2 = evpOk(w, stLv2);
      if (strictFreq && !evp2 && r && r <= floor) return;     /* التردد المساعد */
      if (strictFreq && !evp2 && lemmaBasic(w)) return;       /* lemma في أهم ٢٠٠٠ = أساسية */
      if (strictFreq && BASIC[w]) return;
      kept.push({ w: w, ar: arabicOf(w, gloss) || "" });
    });
    kept = kept.filter(function (k) { return k.ar; });
    /* نفس الجذر مرتين (sandbank + sandbanks) = كلمة واحدة في نظر الطالب */
    var kseen = {};
    kept = kept.filter(function (k) {
      var sk = stem(k.w);
      if (kseen[sk]) return false;
      kseen[sk] = 1; return true;
    });
    var have = {};
    kept.forEach(function (k) { have[k.w] = 1; have["#" + stem(k.w)] = 1; });
    var out = kept.slice();
    function addTier(arr, limit) {
      for (var i = 0; i < arr.length && out.length < limit; i++) {
        var c = arr[i];
        if (have[c.w] || have["#" + stem(c.w)]) continue;
        out.push({ w: c.w, ar: c.ar }); have[c.w] = 1; have["#" + stem(c.w)] = 1;
      }
    }
    addTier(cands, 10);      /* (١) أصعب من مستواه — لحد ١٠ */
    addTier(midCands, 8);    /* (٢) على مستواه — لحد ٨ */
    addTier(rareCands, 8);   /* (٣) أندر كلمات النص (بعد استبعاد الأساسي) — لحد ٨ */
    addTier(rareOk, 8);      /* (٤) كمّل لحد ٨ بكلمات على مستوى القصة أو أصعب */
    /* (٥) سلة الحد الأدنى: لو لسه أقل من ٥ كلمات (الحد اللي محمد حدده)، بنسمح
       بكلمة على مستوى القصة حتى لو من الشائعة — قصة بكلمتين مكسورة، والحد الأدنى
       أهم من نقاء القايمة. مش بنستخدمها غير لما ننزل تحت ٥. */
    if (out.length < 5) {
      var fb = [];
      Object.keys(freq).forEach(function (w) {
        if (!lowerSeen[w] || mine[w] || have[w]) return;
        if (impliedLevel(w) < (LV[st.level] || LV[uLv])) return;
        var evp3 = evpOk(w, LV[st.level] || LV[uLv]);
        if (strictFreq && !evp3 && (BASIC[w] || lemmaBasic(w))) return;   /* ممنوع الشائع */
        var rk3 = rankOf(w);
        if (strictFreq && !evp3 && rk3 && rk3 <= 2000) return;             /* ممنوع أعلى 2000 */
        var ar3 = arabicOf(w, gloss);
        if (ar3) fb.push({ w: w, ar: ar3, s: w.length });
      });
      fb.sort(function (a, b) { return b.s - a.s; });
      for (var fi = 0; fi < fb.length && out.length < 5; fi++) {
        if (have[fb[fi].w] || have["#" + stem(fb[fi].w)]) continue;
        out.push({ w: fb[fi].w, ar: fb[fi].ar }); have[fb[fi].w] = 1; have["#" + stem(fb[fi].w)] = 1;
      }
    }
    /* (٦) سلة أخيرة قبل ما نفضّي القايمة: أندر كلمات النص اللي ليها معنى عربي،
       بمستوى القصة ناقص درجة واحدة، ومن غير فلتر الشائع.
       سببها: 16 قصة كانت بتخرج بقايمة فاضية وقت التشغيل (exam = 0 كلمة)،
       وقايمة فاضية أسوأ من كلمة على مستوى أقل بدرجة. */
    if (out.length < 3) {
      var last = [];
      var stLv3 = (LV[st.level] || LV[uLv] || 3);
      Object.keys(freq).forEach(function (w) {
        if (!lowerSeen[w] || mine[w] || have[w]) return;
        if (STOP[w]) return;
        if (impliedLevel(w) < stLv3 - 1) return;
        var ar4 = arabicOf(w, gloss);
        if (!ar4) return;
        var rk4 = rankOf(w);
        last.push({ w: w, ar: ar4, s: rk4 ? rk4 : 5000 });
      });
      last.sort(function (a, b) { return b.s - a.s; });
      for (var li = 0; li < last.length && out.length < 3; li++) {
        if (have[last[li].w] || have["#" + stem(last[li].w)]) continue;
        out.push({ w: last[li].w, ar: last[li].ar }); have[last[li].w] = 1; have["#" + stem(last[li].w)] = 1;
      }
    }
    /* قرار محمد: ممنوع التكميل بكلمة أسهل من مستوى القصة.
       لو القصة مفيهاش غير ٣-٤ كلمات فوق الأرضية، نعرضهم — أربعة صعبة أنفع من عشرة نصهم سهل. */
    if (!out.length) return null;               /* نص مفيهوش ولا كلمة قابلة للعرض */
    return out.slice(0, 10);
  }
  function run() {
    build();
    var list = window.STORIES || [];
    var changed = 0;
    list.forEach(function (st) {
      if (!st || st.imported || st.hasText === 0) return;      /* نص لسه ما نزلش: ما نلمسوش */
      var picked = pick(st);
      if (!picked || !picked.length) {
        /* مفيش كلمة عدّت القواعد (مفيش كلمة فوق مستوى القصة ومش من الشائع) —
           القايمة القديمة كانت بتفضل فيها كلمات زي man/good/day. بنفضّيها
           والقصة بتاخد شارة «مفردات ناقصة» وتدخل قايمة إعادة الكتابة. */
        /* لو مفيش ولا كلمة عدّت، منسيبش القايمة فاضية: نحتفظ بالقايمة المكتوبة
           بإيد إنسان (لو موجودة) ونعلّم القصة «مفردات ناقصة» لحد ما تتعاد كتابتها. */
        var keepOld = (st.key || []).filter(function (k) { return k && k.w && k.ar; }).slice(0, 5);
        if (keepOld.length) { st.key = keepOld; if (st.lesson && st.lesson.key) st.lesson.key = keepOld.slice(); }
        else { st.key = []; if (st.lesson && st.lesson.key) st.lesson.key = []; }
        return;
      }
      var old = (st.key || []).map(function (k) { return k && k.w; }).join("|");
      var neu = picked.map(function (p) { return p.w; }).join("|");
      if (old === neu) return;
      st.key = picked.map(function (p) { return { w: p.w, ar: p.ar }; });
      if (st.lesson && st.lesson.key) st.lesson.key = st.key.slice();
      /* المعاني الجديدة تتضاف للقاموس المحلي عشان الدوس على الكلمة يلاقيها */
      st.gloss = st.gloss || {};
      picked.forEach(function (p) { if (!st.gloss[p.w]) st.gloss[p.w] = p.ar; });
      changed++;
    });
    /* حارس البناء: أي قصة أقل من ٥ كلمات بتتسجل — مفيش قصة فاضية */
    var shortList = [], short8 = [], thin5 = [];
    list.forEach(function (st) {
      if (!st || st.imported || st.hasText === 0) return;
      var n = (st.key || []).filter(function (k) { return k && k.w; }).length;
      st.vocabCount = n;
      st.vocabThin = (n < 5);
      if (n < 5) { shortList.push(st.id + ' (' + n + ')'); thin5.push(st.id + ' (' + st.level + ' · ' + n + ')'); }
      if (n < 8 && !st.isBook && !st.book && st.kind !== "dialogue") short8.push(st.id + ' (' + n + ')');
    });
    try { window.__hkStoryVocab = { changed: changed, total: list.length, version: 3, short: shortList.length, shortList: shortList.slice(0, 40), short8: short8.length, short8List: short8.slice(0, 60), thin5: thin5.length, thin5List: thin5 }; } catch (e) {}
    if (shortList.length) { try { console.warn('HK_VOCAB_GUARD (للمتابعة، مش رفض): ' + shortList.length + ' stories with <5 words', shortList); } catch (e) {} }
  }
  /* النص بينزل بعد الرسم: نعيد الحساب ونعيد الرسم عشان الشارة متطلعش غلط */
  function rerun() {
    try { run(); } catch (e) {}
    try { if (typeof window.renderPath === "function") { window.renderPath(); } } catch (e) {}
    try { if (typeof window.renderHome === "function") { window.renderHome(); } } catch (e) {}
    try { if (typeof window.renderLevels === "function") { window.renderLevels(); } } catch (e) {}
  }
  try { window.HKVocabRun = run; } catch (e) {}
  try { document.addEventListener("hk-stories-loaded", function () { setTimeout(rerun, 30); }); } catch (e) {}

  try { window.__hkPick = pick; window.__hkLevelOf = levelOf; window.__hkLV = LV; window.__hkRank = rankOf; window.__hkImplied = impliedLevel; } catch (e) {}
  /* أداة قياس: بتقول لكل قصة ليه عدد كلماتها قليل — الكلمات اللي بتعدّي فلتر
     المستوى والتردد بس ناقصها معنى عربي (دول اللي بنقدر نزوّدهم بمعنى مؤكد). */
  window.__hkDiag = function (id) {
    var st = (window.STORIES || []).filter(function (s) { return s.id === id; })[0];
    if (!st) return null;
    var text = textOf(st), freq = {}, lowerSeen = {};
    (text.match(/[A-Za-z']{3,}/g) || []).forEach(function (w) {
      var k = w.toLowerCase().replace(/'s$/, "");
      if (STOP[k]) return;
      freq[k] = (freq[k] || 0) + 1;
      if (/^[a-z]/.test(w)) lowerSeen[k] = 1;
    });
    var lv = LV[st.level] || 6, floor = FLOOR[st.level] || 1500;
    var needAr = [], blocked = [], seen = {};
    Object.keys(freq).forEach(function (w) {
      if (!lowerSeen[w] || seen[w]) return;
      seen[w] = 1;
      if (impliedLevel(w) < lv) { blocked.push(w); return; }
      var r = rankOf(w);
      var strictD = (LV[st.level] || 3) >= 3;
      if (strictD && ((r && r <= 2000) || lemmaBasic(w) || BASIC[w])) { blocked.push(w); return; }
      if (!arabicOf(w, st.gloss || {})) needAr.push(w);
    });
    needAr.sort(function (a, b) { return b.length - a.length; });
    return { id: id, level: st.level, keyNow: (st.key || []).length, needAr: needAr, blockedN: blocked.length };
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
