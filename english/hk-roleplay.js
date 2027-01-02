/* حكايات · لعب أدوار (Phase 3) — حوارات STREET الحقيقية + 6 سيناريوهات أصلية متفرعة
   فقاعات شخصيات، اختيار الرد من 3، تعليق لطيف من حكّاوي، نطق بسرعة المستوى
   عبر HKVoice، وتدريب نطق بالتعرف على الصوت لو متاح. ES5، أوفلاين، من غير حساب.
   الربط: بعد hk-dialogues.js و hk-voice.js — <script src="hk-roleplay.js?v=1"></script> */
(function () {
  'use strict';
  if (window.HKRoleplay) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { var i, j, t; a = a.slice(); for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var RATES = { A1: 0.78, A2: 0.85, B1: 0.92, B2: 1.0, C1: 1.05, C2: 1.1 };
  function rateFor(level) {
    try {
      var ov = parseFloat(localStorage.getItem('hkRateOverride') || '');
      if (ov > 0) return Math.min(1.5, Math.max(0.5, ov));
      if (window.HKVoice && HKVoice.LEVEL_RATE && HKVoice.LEVEL_RATE[level]) {
        return Math.min(1.5, Math.max(0.5, HKVoice.LEVEL_RATE[level]));
      }
    } catch (e) {}
    return RATES[level] || 0.9;
  }
  function stopAudio() {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    try { var as = document.querySelectorAll('audio'); for (var i = 0; i < as.length; i++) as[i].pause(); } catch (e) {}
    try { if (typeof window.stopPlay === 'function') window.stopPlay(); } catch (e) {}
  }
  function speak(text, level, pitch) {
    if (!window.speechSynthesis || !text) return;
    stopAudio();
    var accent = 'en-US'; try { accent = localStorage.getItem('hkAccent') || 'en-US'; } catch (e) {}
    var u = new SpeechSynthesisUtterance(String(text).replace(/[“”«»]/g, ''));
    u.lang = accent; u.rate = rateFor(level); u.pitch = pitch || 1;
    try { if (window.HKVoice && HKVoice.best) u.voice = HKVoice.best(accent); } catch (e) {}
    speechSynthesis.speak(u);
  }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  function norm(w) { return String(w || '').toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  function matchScore(target, said) {
    var t = norm(target).split(' ').filter(Boolean), s = norm(said).split(' ').filter(Boolean), hit = 0, i;
    var pool = s.slice();
    for (i = 0; i < t.length; i++) { var k = pool.indexOf(t[i]); if (k > -1) { hit++; pool.splice(k, 1); } }
    return t.length ? Math.round(hit / t.length * 100) : 0;
  }

  /* ---------- 6 سيناريوهات أصلية متفرعة ---------- */
  /* كل عقدة: who=الشخصية، options فيها fb لطيف و next (رقم عقدة أو -1 للنهاية) */
  var SCENES = [
    { id: 'rp-cafe', level: 'A1', title: 'At the Café', titleAr: 'في الكافيه', who: 'Waiter', whoAr: 'الجرسون', emoji: '☕', nodes: [
      { say: 'Hello! What would you like?', ar: 'أهلاً! تحب تطلب إيه؟', opts: [
        { t: 'A coffee, please.', ar: 'قهوة لو سمحت.', fb: 'تمام! طلب بسيط وواضح 👏', next: 1 },
        { t: 'I am coffee.', ar: 'أنا قهوة.', fb: 'قربت! بنقول A coffee, please لما نطلب حاجة.', next: 1 },
        { t: 'Where is the bus?', ar: 'الأتوبيس فين؟', fb: 'دي جملة صح، بس مش هنا — إحنا بنطلب مشروب.', next: 1 } ] },
      { say: 'With milk or without milk?', ar: 'بلبن ولا من غير لبن؟', opts: [
        { t: 'With milk, please.', ar: 'بلبن لو سمحت.', fb: 'ممتاز! With milk يعني بلبن.', next: 2 },
        { t: 'Yes, I am milk.', ar: 'أيوه أنا لبن.', fb: 'ههه، بنقول With milk, please.', next: 2 },
        { t: 'No, thank you. I am fine.', ar: 'لا شكرًا، أنا تمام.', fb: 'مهذبة جدًا — بس كده مش هتاخد القهوة!', next: 2 } ] },
      { say: 'Here you are. That is two dollars.', ar: 'اتفضل. الحساب دولارين.', opts: [
        { t: 'Here you go. Thank you!', ar: 'اتفضل. شكرًا!', fb: 'رائع! Here you go بنقولها وإحنا بندّي حد حاجة.', next: -1 },
        { t: 'Goodbye, coffee.', ar: 'مع السلامة يا قهوة.', fb: 'الألطف: Here you go. Thank you!', next: -1 },
        { t: 'I have a cat.', ar: 'عندي قطة.', fb: 'جملة حلوة، بس الجرسون مستني الفلوس 😄', next: -1 } ] } ] },
    { id: 'rp-return', level: 'A2', title: 'Returning a Shirt', titleAr: 'إرجاع قميص للمحل', who: 'Shop assistant', whoAr: 'البائع', emoji: '👕', nodes: [
      { say: 'Good morning. Can I help you?', ar: 'صباح الخير. أقدر أساعدك؟', opts: [
        { t: 'Yes, I would like to return this shirt.', ar: 'أيوه، عايز أرجّع القميص ده.', fb: 'واضحة ومهذبة — would like ألطف من want.', next: 1 },
        { t: 'Give me my money now!', ar: 'اديني فلوسي دلوقتي!', fb: 'مفهومة، بس حادة شوية. جرّب I would like to return…', next: 1 },
        { t: 'I bought a shirt yesterday.', ar: 'اشتريت قميص امبارح.', fb: 'بداية كويسة، بس قول عايز إيه: I would like to return it.', next: 1 } ] },
      { say: 'Of course. Is there a problem with it?', ar: 'طبعًا. فيه مشكلة؟', opts: [
        { t: 'It is too small for me.', ar: 'صغير عليّا.', fb: 'تمام! too small يعني أصغر من اللازم.', next: 2 },
        { t: 'It is more small.', ar: 'هو أصغر أكتر.', fb: 'بنقول too small أو smaller، مش more small.', next: 2 },
        { t: 'I do not like shirts.', ar: 'مش بحب القمصان.', fb: 'ممكن، بس السبب الأوضح: It is too small.', next: 2 } ] },
      { say: 'No problem. Would you like a bigger one or your money back?', ar: 'مفيش مشكلة. تحب مقاس أكبر ولا فلوسك؟', opts: [
        { t: 'A bigger one, please. Size large.', ar: 'مقاس أكبر لو سمحت. لارج.', fb: 'ممتاز! bigger one بديل طبيعي.', next: -1 },
        { t: 'My money back, please.', ar: 'فلوسي لو سمحت.', fb: 'اختيار واضح ومهذب 👏', next: -1 },
        { t: 'Yes.', ar: 'أيوه.', fb: 'أيوه على إيه؟ 😄 اختار: bigger one أو money back.', next: -1 } ] } ] },
    { id: 'rp-doctor', level: 'A2', title: 'At the Doctor', titleAr: 'عند الدكتور', who: 'Doctor', whoAr: 'الدكتور', emoji: '🩺', nodes: [
      { say: 'Hello. What is the problem today?', ar: 'أهلاً. إيه المشكلة النهاردة؟', opts: [
        { t: 'I have a headache and a fever.', ar: 'عندي صداع وسخونية.', fb: 'واضحة جدًا — I have a + العَرَض.', next: 1 },
        { t: 'I am headache.', ar: 'أنا صداع.', fb: 'بنقول I have a headache، مش I am.', next: 1 },
        { t: 'My head is happy.', ar: 'راسي مبسوطة.', fb: 'يا ريت! الصح: I have a headache.', next: 1 } ] },
      { say: 'How long have you felt like this?', ar: 'من إمتى وإنت حاسس كده؟', opts: [
        { t: 'Since yesterday evening.', ar: 'من امبارح بالليل.', fb: 'ممتاز! since + نقطة بداية.', next: 2 },
        { t: 'For yesterday.', ar: 'لمدة امبارح.', fb: 'بنقول since yesterday أو for one day.', next: 2 },
        { t: 'Tomorrow.', ar: 'بكرة.', fb: 'ده مستقبل — إحنا بنتكلم عن اللي فات.', next: 2 } ] },
      { say: 'Rest today and drink a lot of water. Come back if you feel worse.', ar: 'ارتاح النهاردة واشرب مية كتير. ارجع لو حسيت بأسوأ.', opts: [
        { t: 'Thank you, doctor. I will.', ar: 'شكرًا يا دكتور. هعمل كده.', fb: 'رد طبيعي ومهذب 👏', next: -1 },
        { t: 'I will run ten kilometres.', ar: 'هجري عشرة كيلو.', fb: 'لا لا! الدكتور قال rest — راحة.', next: -1 },
        { t: 'Where is the pharmacy?', ar: 'الصيدلية فين؟', fb: 'سؤال مفيد فعلًا — بس اشكر الدكتور الأول.', next: -1 } ] } ] },
    { id: 'rp-interview', level: 'B1', title: 'Job Interview', titleAr: 'مقابلة شغل', who: 'Interviewer', whoAr: 'المُقابِل', emoji: '💼', nodes: [
      { say: 'Tell me a little about yourself.', ar: 'كلمني شوية عن نفسك.', opts: [
        { t: 'I have worked in customer service for three years, and I enjoy helping people.', ar: 'اشتغلت في خدمة العملاء 3 سنين وبحب أساعد الناس.', fb: 'قوية! present perfect + سبب إيجابي.', next: 1 },
        { t: 'I am a person. I live in a house.', ar: 'أنا إنسان. ساكن في بيت.', fb: 'صح لغويًا، بس المقابلة عايزة خبرتك: I have worked…', next: 1 },
        { t: 'My hobby is sleeping.', ar: 'هوايتي النوم.', fb: 'صريحة زيادة 😄 ركّز على الشغل والمهارات.', next: 1 } ] },
      { say: 'Why do you want to work with us?', ar: 'ليه عايز تشتغل معانا؟', opts: [
        { t: 'Because your team is known for good training, and I want to grow.', ar: 'لأن فريقكم معروف بالتدريب الكويس وعايز أطوّر نفسي.', fb: 'إجابة ناضجة: سبب عن الشركة + هدفك.', next: 2 },
        { t: 'Because I need money.', ar: 'عشان محتاج فلوس.', fb: 'صادقة، بس الأقوى تربطها بالشركة ونموّك.', next: 2 },
        { t: 'I do not know.', ar: 'مش عارف.', fb: 'حضّر سبب واحد على الأقل قبل أي مقابلة.', next: 2 } ] },
      { say: 'Do you have any questions for me?', ar: 'عندك أي أسئلة ليا؟', opts: [
        { t: 'Yes — what does a typical week look like in this role?', ar: 'أيوه — الأسبوع العادي في الوظيفة دي شكله إيه؟', fb: 'سؤال ذكي بيبين اهتمام حقيقي 👏', next: -1 },
        { t: 'No. When is lunch?', ar: 'لا. الغدا إمتى؟', fb: 'اسأل عن الشغل الأول، الغدا هييجي.', next: -1 },
        { t: 'Did I get the job?', ar: 'أخدت الشغل؟', fb: 'بدري شوية 😄 اسأل عن طبيعة الدور.', next: -1 } ] } ] },
    { id: 'rp-travel', level: 'B1', title: 'A Travel Problem', titleAr: 'مشكلة في السفر', who: 'Hotel receptionist', whoAr: 'موظف الاستقبال', emoji: '🧳', nodes: [
      { say: 'Good evening. How can I help?', ar: 'مساء الخير. أقدر أساعد إزاي؟', opts: [
        { t: 'I have a reservation, but my name is not on your list.', ar: 'عندي حجز، بس اسمي مش في القايمة.', fb: 'واضحة وهادية — أحسن بداية لحل مشكلة.', next: 1 },
        { t: 'This hotel is terrible!', ar: 'الفندق ده فظيع!', fb: 'الغضب بيصعّب الحل. اشرح المشكلة بهدوء.', next: 1 },
        { t: 'I lost my bag at the airport.', ar: 'ضيعت شنطتي في المطار.', fb: 'مشكلة تانية — ركّز على الحجز هنا.', next: 1 } ] },
      { say: 'I am sorry about that. Do you have your booking number?', ar: 'آسف على كده. معاك رقم الحجز؟', opts: [
        { t: 'Yes, it is on my phone. Here it is.', ar: 'أيوه، على موبايلي. اتفضل.', fb: 'ممتاز! Here it is لما تورّي حد حاجة.', next: 2 },
        { t: 'No, but I am very tired.', ar: 'لا، بس أنا تعبان جدًا.', fb: 'مفهوم، بس رقم الحجز هو اللي هيحلها.', next: 2 },
        { t: 'What is a booking number?', ar: 'إيه رقم الحجز ده؟', fb: 'هو الرقم اللي وصلك في إيميل التأكيد.', next: 2 } ] },
      { say: 'Found it! Your room is on the third floor. Sorry again for the wait.', ar: 'لقيته! أوضتك في الدور التالت. آسف تاني على الانتظار.', opts: [
        { t: 'No problem at all. Thank you for your help.', ar: 'مفيش مشكلة خالص. شكرًا على مساعدتك.', fb: 'خاتمة لطيفة ومهذبة 👏', next: -1 },
        { t: 'Finally!', ar: 'أخيرًا!', fb: 'مفهومة بعد تعب، بس No problem at all ألطف.', next: -1 },
        { t: 'I want a free room now.', ar: 'عايز أوضة مجانية دلوقتي.', fb: 'طلب كبير — المشكلة اتحلت خلاص.', next: -1 } ] } ] },
    { id: 'rp-opinion', level: 'B2', title: 'Sharing an Opinion', titleAr: 'نقاش رأي', who: 'Mona', whoAr: 'منى (صديقة)', emoji: '💬', nodes: [
      { say: 'Do you think working from home is better than going to an office?', ar: 'تفتكر الشغل من البيت أحسن من المكتب؟', opts: [
        { t: 'It depends. It saves time, but I miss working with people.', ar: 'على حسب. بيوفّر وقت، بس بفتقد الشغل مع الناس.', fb: 'رأي متوازن — It depends بداية B2 جميلة.', next: 1 },
        { t: 'Yes. Home good. Office bad.', ar: 'أيوه. البيت كويس. المكتب وحش.', fb: 'الرأي واضح، بس ادّيه سبب: because it saves time.', next: 1 },
        { t: 'I have a home and an office.', ar: 'عندي بيت ومكتب.', fb: 'دي معلومة، مش رأي. جرّب It depends…', next: 1 } ] },
      { say: 'That is a fair point. What about meetings online?', ar: 'نقطة عادلة. وبالنسبة للاجتماعات أونلاين؟', opts: [
        { t: 'They are convenient, although they can feel less personal.', ar: 'مريحة، رغم إنها ممكن تبقى أقل قربًا.', fb: 'although ربطت فكرتين متعاكستين بسلاسة 👏', next: 2 },
        { t: 'Meetings online are meetings.', ar: 'الاجتماعات أونلاين اجتماعات.', fb: 'حقيقة لا تُنكر 😄 بس قول رأيك فيها.', next: 2 },
        { t: 'I never have meetings.', ar: 'عمري ما عندي اجتماعات.', fb: 'ممكن، بس شارك رأي عام: They are convenient…', next: 2 } ] },
      { say: 'So, if you could choose, what would you do?', ar: 'لو تقدر تختار، هتعمل إيه؟', opts: [
        { t: 'I would work from home three days a week and go in for the rest.', ar: 'هشتغل من البيت 3 أيام وأروح المكتب الباقي.', fb: 'حل وسط عملي — و would مستخدمة صح.', next: -1 },
        { t: 'I will choose yesterday.', ar: 'هختار امبارح.', fb: 'الاختيار في المستقبل: I would choose…', next: -1 },
        { t: 'Choosing is hard. Bye!', ar: 'الاختيار صعب. سلام!', fb: 'هربت من النقاش 😄 جرّب I would…', next: -1 } ] } ] }
  ];

  /* ---------- تحويل حوارات STREET الحقيقية ---------- */
  function streetScenes() {
    var out = [];
    try {
      var list = (typeof STREET !== 'undefined' && STREET) || window.STREET || [];
      for (var i = 0; i < list.length; i++) {
        var s = list[i], turns = [], speakers = [];
        (s.chapters || []).forEach(function (ch) {
          (ch.sentences || []).forEach(function (sn) {
            if (sn && sn.sp && sn.en) {
              turns.push({ sp: sn.sp, en: String(sn.en).replace(/^[“”«»\s]+|[“”«»\s]+$/g, ''), ar: sn.ar || '' });
              if (speakers.indexOf(sn.sp) < 0) speakers.push(sn.sp);
            }
          });
        });
        if (turns.length >= 4 && speakers.length >= 2) {
          out.push({ id: 'st-' + s.id, level: s.level || 'A1', title: s.title || s.id, titleAr: s.titleAr || '', emoji: '🎭', street: turns, speakers: speakers });
        }
      }
    } catch (e) {}
    return out;
  }

  /* ---------- الواجهة ---------- */
  var CSS = '#hkRP{position:fixed;inset:0;z-index:1300;background:rgba(24,32,38,.72);display:flex;align-items:flex-end;justify-content:center;padding:0}' +
    '#hkRP .card{background:#FFF8EF;color:#22303A;width:100%;max-width:560px;max-height:94vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px}' +
    '@media(min-width:640px){#hkRP{align-items:center;padding:16px}#hkRP .card{border-radius:24px}}' +
    '#hkRP h3{margin:0 0 4px;font-size:20px}#hkRP .sub{color:#5A6B73;font-size:13.5px;line-height:1.8;margin-bottom:12px}' +
    '#hkRP .scene{display:flex;gap:10px;align-items:center;width:100%;text-align:right;background:#fff;border:2px solid #F3E2CC;border-bottom-width:4px;border-radius:16px;padding:12px;margin:8px 0;cursor:pointer;font:inherit;color:#22303A}' +
    '#hkRP .scene b{font-size:15.5px}#hkRP .scene small{color:#5A6B73;display:block;margin-top:2px}' +
    '#hkRP .lv{background:#0B7C7C;color:#fff;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:900;white-space:nowrap}' +
    '#hkRP .lv.org{background:#F77F36;color:#22303A}' +
    '#hkRP .bub{overflow-wrap:break-word;max-width:85%;padding:11px 14px;border-radius:18px;margin:8px 0;line-height:1.7;font-size:16px}' +
    '#hkRP .bub.them{background:#fff;border:2px solid #F3E2CC;border-bottom-right-radius:6px;margin-right:auto}' +
    '#hkRP .bub.me{background:#0B7C7C;color:#fff;border-bottom-left-radius:6px;margin-left:auto}' +
    '#hkRP .bub .who{font-size:12px;font-weight:900;color:#F77F36;display:block;margin-bottom:2px}' +
    '#hkRP .bub.me .who{color:#FFE3CF}#hkRP .bub .ar{font-size:13px;opacity:.75;display:block;margin-top:3px}' +
    '#hkRP .bub button{background:none;border:0;cursor:pointer;font-size:16px;padding:0 4px}' +
    '#hkRP .opt{display:block;width:100%;text-align:left;direction:ltr;background:#fff;border:2px solid #F3E2CC;border-bottom-width:4px;border-radius:14px;padding:12px 14px;margin:8px 0;cursor:pointer;font:inherit;font-weight:700;color:#22303A}' +
    '#hkRP .opt small{display:block;direction:rtl;text-align:right;color:#5A6B73;font-weight:400;margin-top:3px}' +
    '#hkRP .opt:hover{border-color:#0FA3A3}' +
    '#hkRP .fb{background:#EAF7F5;border:2px solid #0FA3A3;border-radius:14px;padding:11px 14px;margin:10px 0;line-height:1.8}' +
    '#hkRP .btn{background:#F77F36;color:#22303A;border:0;border-bottom:4px solid #D95F1E;border-radius:12px;padding:11px 18px;font-weight:900;cursor:pointer;margin:6px 2px;font:inherit}' +
    '#hkRP .btn.teal{background:#0FA3A3;border-bottom-color:#0B7C7C}#hkRP .btn.ghost{background:#fff;color:#22303A;border:2px solid #F3E2CC;border-bottom-width:4px}' +
    '#hkRP .x{float:left;background:#fff;border:2px solid #F3E2CC;border-radius:999px;width:44px;height:44px;cursor:pointer;font-size:16px}' +
    '#hkRP .note{color:#5A6B73;font-size:13px;line-height:1.8}' +
    'body.hk-night #hkRP .card{background:#1D2A31;color:#FFF8EF}body.hk-night #hkRP .scene,body.hk-night #hkRP .opt,body.hk-night #hkRP .bub.them{background:#24363F;color:#FFF8EF;border-color:#33474F}' +
    '@media(prefers-reduced-motion:reduce){#hkRP *{transition:none!important;animation:none!important}}';
  var styleEl = null;
  function ensureCSS() { if (!styleEl) { styleEl = document.createElement('style'); styleEl.textContent = CSS; document.head.appendChild(styleEl); } }
  var root = null, state = null;
  function close() { stopAudio(); if (window.HKA11Y && root) HKA11Y.release(root); if (root) { root.remove(); root = null; } state = null; }
  function shell(title, sub) {
    ensureCSS(); close();
    root = document.createElement('div'); root.id = 'hkRP'; root.dir = 'rtl';
    root.innerHTML = '<div class="card" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><button class="x" aria-label="إغلاق">✕</button><h3>🦊 ' + esc(title) + '</h3><div class="sub">' + sub + '</div><div class="body"></div></div>';
    document.body.appendChild(root);
    if (window.HKA11Y) HKA11Y.trap(root, { close: close }); /* Phase8 a11y */
    root.querySelector('.x').onclick = close;
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    return root.querySelector('.body');
  }
  function bubble(who, en, ar, mine, level) {
    var d = document.createElement('div');
    d.className = 'bub ' + (mine ? 'me' : 'them'); d.dir = 'ltr'; d.style.textAlign = 'left';
    d.innerHTML = '<span class="who" dir="rtl" style="text-align:right">' + esc(who) + '</span>' + esc(en) +
      ' <button type="button" aria-label="اسمع">🔊</button>' + (ar ? '<span class="ar" dir="rtl" style="text-align:right">' + esc(ar) + '</span>' : '');
    d.querySelector('button').onclick = function () { speak(en, level, mine ? 1.05 : 0.95); };
    return d;
  }
  function practiceBtn(target, level, host) {
    var b = document.createElement('button'); b.className = 'btn teal'; b.type = 'button'; b.textContent = '🎤 اتدرّب على نطق ردّك';
    var out = document.createElement('div'); out.className = 'note';
    b.onclick = function () {
      if (!SR) { out.textContent = 'المتصفح ده مش بيدعم التعرف على الصوت — اقرا الرد بصوت عالي مرتين، وده تدريب حقيقي برضه 💪'; return; }
      stopAudio();
      var rec; try { rec = new SR(); } catch (e) { out.textContent = 'التعرف على الصوت مش متاح دلوقتي — اقرا بصوت عالي وكمّل.'; return; }
      rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
      out.textContent = '🎧 سامعك… قول: ' + target;
      rec.onresult = function (ev) {
        var said = ev.results[0][0].transcript, sc = matchScore(target, said);
        out.innerHTML = 'سمعتك بتقول: <b dir="ltr">' + esc(said) + '</b><br>' +
          (sc >= 80 ? 'نطق واضح جدًا، يا بطل! 🌟 (' + sc + '%)' : sc >= 50 ? 'قريب جدًا! اسمعها مرة كمان وجرّب (' + sc + '%)' : 'محاولة شجاعة! اسمع النموذج وكرر وراه بالراحة (' + sc + '%)');
      };
      rec.onerror = function () { out.textContent = 'مسمعتش كويس — قرّب من المايك وجرّب تاني، أو اقرا بصوت عالي وكمّل.'; };
      try { rec.start(); } catch (e) { out.textContent = 'المايك مش متاح — اقرا الرد بصوت عالي وكمّل.'; }
    };
    host.appendChild(b); host.appendChild(out);
  }

  function playScene(scene) {
    var body = shell(scene.titleAr || scene.title, 'إنت البطل هنا 🎭 اسمع الشخصية واختار ردّك. مفيش قلوب ولا خسارة — كل محاولة بتعلّمك.');
    var chat = document.createElement('div'); body.appendChild(chat);
    var zone = document.createElement('div'); body.appendChild(zone);
    var back = document.createElement('button'); back.className = 'btn ghost'; back.textContent = '↩ كل المشاهد'; back.onclick = open; body.appendChild(back);
    if (scene.nodes) runNodes(scene, 0, chat, zone);
    else runStreet(scene, chat, zone);
  }
  function finish(zone, scene) {
    zone.innerHTML = '<div class="fb">🦊 خلصت المشهد! كل مرة تتكلم فيها بصوتك، الإنجليزي بيقرب منك أكتر. جرّب مشهد تاني أو العب نفس المشهد واختار ردود مختلفة.</div>';
    var again = document.createElement('button'); again.className = 'btn'; again.textContent = '🔁 العب تاني'; again.onclick = function () { playScene(scene); };
    zone.appendChild(again);
  }
  function runNodes(scene, idx, chat, zone) {
    if (idx < 0 || idx >= scene.nodes.length) { finish(zone, scene); return; }
    var node = scene.nodes[idx];
    chat.appendChild(bubble(scene.whoAr + ' · ' + scene.who, node.say, node.ar, false, scene.level));
    speak(node.say, scene.level, 0.95);
    zone.innerHTML = '<div class="note">دورك! اختار الرد المناسب 👇</div>';
    shuffle(node.opts).forEach(function (o) {
      var b = document.createElement('button'); b.className = 'opt'; b.type = 'button';
      b.innerHTML = esc(o.t) + '<small>' + esc(o.ar) + '</small>';
      b.onclick = function () {
        if (b.disabled) return;
        zone.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
        chat.appendChild(bubble('إنت', o.t, o.ar, true, scene.level));
        speak(o.t, scene.level, 1.05);
        zone.innerHTML = '<div class="fb">🦊 ' + esc(o.fb) + '</div>';
        practiceBtn(o.t, scene.level, zone);
        var nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = o.next < 0 ? '🏁 النهاية' : 'كمّل ▶';
        nx.onclick = function () { if (nx.disabled) return; nx.disabled = true; runNodes(scene, o.next, chat, zone); };
        zone.appendChild(nx);
        chat.lastChild.scrollIntoView({ block: 'nearest' });
      };
      zone.appendChild(b);
    });
  }
  function runStreet(scene, chat, zone) {
    /* المستخدم يلعب تاني شخصية، والأولى هي الطرف التاني */
    var me = scene.speakers[1], them = scene.speakers[0], i = 0;
    var myLines = scene.street.filter(function (t) { return t.sp === me; }).map(function (t) { return t.en; });
    function step() {
      while (i < scene.street.length && scene.street[i].sp !== me) {
        var t = scene.street[i++];
        chat.appendChild(bubble(t.sp, t.en, t.ar, false, scene.level));
      }
      if (i >= scene.street.length) { finish(zone, scene); return; }
      var turn = scene.street[i];
      var seenLine = {}, uniqLines = myLines.filter(function (l) {
        if (l === turn.en || seenLine[l]) return false; seenLine[l] = 1; return true;
      });
      var others = shuffle(uniqLines).slice(0, 2);
      var generic = ['I do not know.', 'Thank you very much.', 'Where is it?', 'Yes, of course.'];
      while (others.length < 2) { var g = generic[others.length]; if (g !== turn.en && others.indexOf(g) < 0) others.push(g); else break; }
      zone.innerHTML = '<div class="note">دورك يا ' + esc(me) + '! أنهي رد يكمل الحوار؟ 👇</div>';
      shuffle([turn.en].concat(others)).forEach(function (opt) {
        var b = document.createElement('button'); b.className = 'opt'; b.type = 'button'; b.textContent = opt;
        b.onclick = function () {
          if (opt === turn.en) {
            chat.appendChild(bubble('إنت · ' + me, turn.en, turn.ar, true, scene.level));
            speak(turn.en, scene.level, 1.05); i++;
            zone.innerHTML = '<div class="fb">🦊 بالظبط! ده الرد اللي بيكمل الحوار 👏</div>';
            practiceBtn(turn.en, scene.level, zone);
            var nx = document.createElement('button'); nx.className = 'btn'; nx.textContent = 'كمّل ▶'; nx.onclick = step;
            zone.appendChild(nx);
          } else {
            zone.querySelector('.note').textContent = '🦊 قربت! الرد ده مش بيكمل اللي اتقال — اسمع آخر جملة تاني وجرّب. مفيش خسارة هنا.';
            b.style.opacity = '.45'; b.disabled = true;
          }
        };
        zone.appendChild(b);
      });
    }
    step();
  }

  function open() {
    var body = shell('مثّل محادثة — اتكلم إنت', 'مشاهد قصيرة من الحياة: اسمع، اختار ردّك، واتدرّب على نطقه. السرعة على حسب مستواك، ومفيش قلوب ولا ضغط 🦊');
    var all = SCENES.concat(streetScenes());
    var order = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4, C2: 5 };
    all.sort(function (a, b) { return (order[a.level] == null ? 9 : order[a.level]) - (order[b.level] == null ? 9 : order[b.level]); });
    all.forEach(function (s) {
      var b = document.createElement('button'); b.className = 'scene'; b.type = 'button';
      b.innerHTML = '<span style="font-size:24px">' + (s.emoji || '🎭') + '</span><span style="flex:1"><b dir="ltr">' + esc(s.title) + '</b><small>' + esc(s.titleAr) + (s.street ? ' · من محادثات الشارع' : ' · مشهد متفرع') + '</small></span><span class="lv' + (s.street ? '' : ' org') + '">' + esc(s.level) + '</span>';
      b.onclick = function () { playScene(s); };
      body.appendChild(b);
    });
  }

  /* زر داخل شاشة المحادثات لو موجودة (محروس، من غير كسر) */
  function inject() {
    try {
      var host = document.getElementById('s-talk');
      if (!host || document.getElementById('hkRPBtn')) return;
      ensureCSS();
      var b = document.createElement('button');
      b.id = 'hkRPBtn'; b.type = 'button';
      b.style.cssText = 'display:block;width:calc(100% - 32px);margin:12px 16px;background:#F77F36;color:#22303A;border:0;border-bottom:4px solid #D95F1E;border-radius:16px;padding:14px;font-weight:900;font-size:16px;cursor:pointer;font-family:inherit';
      b.textContent = '🎭 لعب الأدوار — اتكلم إنت في المشهد';
      b.onclick = open;
      host.insertBefore(b, host.children[1] || null);
    } catch (e) {}
  }
  var tries = 0, iv = setInterval(function () { inject(); if (++tries > 30) clearInterval(iv); }, 700);
  inject();
  window.HKRoleplay = { open: open, close: close, scenes: SCENES };
})();
