/* حكايات · كروت قواعد بالعربي (Phase 3) — 24 كارت أصلي، 4 لكل مستوى A1–C2
   كل كارت: «تقدر تعمل إيه» + شرح عربي بسيط + مثال + سؤال تحقق واحد بمفتاح مؤكد.
   وبيعرض كمان قواعد القصص الموجودة (GRAMMAR + lesson.grammar) لو متاحة.
   ES5، أوفلاين، من غير حساب. الربط: بعد grammar.js — <script src="hk-grammar-pro.js?v=1"></script> */
(function () {
  'use strict';
  if (window.HKGrammarPro) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LVAR = { A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط', B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان' };
  /* [المستوى، العنوان، تقدر تعمل إيه، الشرح، مثال EN، مثال AR، سؤال، خيارات، الصح، تعليق] */
  var CARDS = [
    ['A1', 'فعل be: am / is / are', 'تعرّف بنفسك وبغيرك وتوصف الناس والأماكن.',
     'I بتاخد am، و he/she/it بتاخد is، و you/we/they بتاخد are. النفي بـ not بعدها: She is not tired. والسؤال بنقدّمها: Is she tired?',
     'Sara is happy, and we are at home.', 'سارة مبسوطة، وإحنا في البيت.',
     'اختار الصح: They ___ my friends.', ['is', 'are', 'am'], 1, 'they بتاخد are دايمًا.'],
    ['A1', 'المضارع البسيط', 'تتكلم عن عاداتك وحقائق يومية.',
     'للحاجة اللي بتحصل كل يوم: I drink tea. مع he/she/it بنزود s: She drinks tea. النفي بـ do not / does not وبعدها الفعل زي ما هو.',
     'The cat comes every morning.', 'القطة بتيجي كل صباح.',
     'اختار الصح: He ___ to school by bus.', ['go', 'goes', 'going'], 1, 'مع he بنزود es: goes.'],
    ['A1', 'a / an / the', 'تطلب حاجة وتشاور على حاجة معروفة.',
     'a قبل صوت ساكن: a cat، و an قبل صوت متحرك: an apple — لأي حاجة بنذكرها أول مرة. the للحاجة المعروفة أو اللي اتكلمنا عنها: the cat on the wall.',
     'I see a cat. The cat is small.', 'شايف قطة. القطة صغيرة.',
     'اختار الصح: She eats ___ apple every day.', ['a', 'an', 'the'], 1, 'apple بتبدأ بصوت متحرك فبنقول an.'],
    ['A1', 'there is / there are', 'توصف أوضة أو شارع أو صورة.',
     'there is لحاجة واحدة: There is a book. و there are لكتير: There are two books. النفي: There is no rice — مفيش رز.',
     'There are three chairs in the room.', 'في 3 كراسي في الأوضة.',
     'اختار الصح: ___ a park near my house.', ['There is', 'There are', 'It are'], 0, 'park واحدة فبنقول There is.'],
    ['A2', 'الماضي البسيط', 'تحكي اللي حصل امبارح أو الأسبوع اللي فات.',
     'أفعال منتظمة بتاخد ed: watched, visited. وأفعال شاذة بتتغير: go→went, see→saw, buy→bought. النفي والسؤال بـ did والفعل يرجع لأصله: Did you go?',
     'We went to the market and bought bread.', 'رحنا السوق واشترينا عيش.',
     'اختار الصح: She ___ a letter yesterday.', ['write', 'wrote', 'writes'], 1, 'ماضي write هو wrote.'],
    ['A2', 'المقارنة: bigger / more', 'تقارن بين حاجتين وتختار الأفضل.',
     'صفة قصيرة + er: bigger, faster. صفة طويلة + more: more interesting. والأعلى + est / most: the biggest. و than للمقارنة: bigger than.',
     'This bag is bigger than that one.', 'الشنطة دي أكبر من دي.',
     'اختار الصح: Cairo is ___ than my town.', ['big', 'bigger', 'biggest'], 1, 'than معناها مقارنة: bigger than.'],
    ['A2', 'going to للمستقبل', 'تتكلم عن خططك لبكرة والأسبوع الجاي.',
     'am/is/are + going to + فعل: I am going to visit my friend. للخطط اللي قررتها خلاص، مش مجرد توقع.',
     'We are going to travel on Friday.', 'هنسافر يوم الجمعة.',
     'اختار الصح: She ___ to study tonight.', ['is going', 'goes yesterday', 'going'], 0, 'she بتاخد is going to.'],
    ['A2', 'can / cannot', 'تقول تقدر تعمل إيه وتطلب إذن بأدب.',
     'can + فعل زي ما هو: I can swim. النفي cannot أو can\'t. والسؤال Can you help me? طلب مهذب جدًا في الشارع والمحلات.',
     'Can you speak more slowly, please?', 'ممكن تتكلم أبطأ لو سمحت؟',
     'اختار الصح: He can ___ English well.', ['speaks', 'speak', 'speaking'], 1, 'بعد can الفعل زي ما هو: speak.'],
    ['B1', 'المضارع التام present perfect', 'تربط الماضي بالحاضر وتتكلم عن خبراتك.',
     'have/has + التصريف التالت: I have lived here since 2020. since لنقطة بداية، و for لمدة: for three years. و ever/never للخبرات: Have you ever tried it?',
     'I have never eaten sushi.', 'عمري ما أكلت سوشي.',
     'اختار الصح: They ___ here since 2019.', ['live', 'have lived', 'lived yesterday'], 1, 'since + سنة بيحب present perfect.'],
    ['B1', 'الشرط الأول first conditional', 'تتكلم عن احتمالات حقيقية في المستقبل.',
     'If + مضارع بسيط، وبعدين will + فعل: If it rains, we will stay at home. الشرط ممكن يحصل فعلًا، عشان كده will مش would.',
     'If you study, you will pass.', 'لو ذاكرت، هتنجح.',
     'اختار الصح: If she calls, I ___ her the news.', ['tell', 'will tell', 'would told'], 1, 'شرط حقيقي: will tell.'],
    ['B1', 'المبني للمجهول — بداية', 'تركز على الحاجة اللي حصلت مش مين عملها.',
     'be + التصريف التالت: The letter was sent. بنستخدمه لما الفاعل مش مهم أو مش معروف. الزمن بيبان من be: is made / was made / will be made.',
     'The bridge was built in 1990.', 'الكوبري اتبنى سنة 1990.',
     'اختار الصح: English ___ in many countries.', ['speaks', 'is spoken', 'speak'], 1, 'الإنجليزي بيتقال في بلاد كتير: is spoken.'],
    ['B1', 'used to', 'تحكي عن عادات زمان اللي اتغيرت.',
     'used to + فعل لعادة في الماضي وقفت: I used to play football every day. النفي didn\'t use to. خلي بالك: be used to + ing معناها متعوّد على.',
     'He used to live in a small village.', 'كان ساكن في قرية صغيرة زمان.',
     'اختار الصح: We ___ to school on foot, but now we take the bus.', ['used to walk', 'use to walks', 'are used walk'], 0, 'عادة قديمة وقفت: used to walk.'],
    ['B2', 'الشرط التاني second conditional', 'تتخيل مواقف مش حقيقية دلوقتي.',
     'If + ماضي بسيط، وبعدين would + فعل: If I had more time, I would learn the piano. ومع be بنقول were للكل في الأسلوب الراقي: If I were you…',
     'If I were rich, I would travel the world.', 'لو كنت غني، كنت سافرت العالم.',
     'اختار الصح: If she ___ here, she would help us.', ['is', 'were', 'will be'], 1, 'تخيّل: If she were here.'],
    ['B2', 'الكلام المنقول reported speech', 'تنقل كلام حد تاني بدقة.',
     'لما ننقل، الزمن بيرجع خطوة: "I will call" → She said she would call. و said من غير مفعول، و told + شخص: He told me that…',
     'He told me that he was tired.', 'قالي إنه كان تعبان.',
     'اختار الصح: "I am busy." → She said she ___ busy.', ['is', 'was', 'be'], 1, 'am بترجع was في النقل.'],
    ['B2', 'جمل الوصل relative clauses', 'توصف شخص أو حاجة بجملة كاملة.',
     'who للناس، which للحاجات، that للاتنين، where للأماكن: The man who lives next door… لو الوصف معلومة إضافية بنحط فاصلتين: My brother, who lives abroad, called me.',
     'The book which you gave me is great.', 'الكتاب اللي اديتهولي رائع.',
     'اختار الصح: The woman ___ called you is my teacher.', ['which', 'who', 'where'], 1, 'للناس بنقول who.'],
    ['B2', 'although / despite', 'تربط فكرتين متعاكستين بسلاسة.',
     'although + جملة كاملة: Although it rained, we went out. و despite + اسم أو ing: Despite the rain… غلطة شائعة: despite of — مفيش of.',
     'Despite the noise, she slept well.', 'رغم الدوشة، نامت كويس.',
     'اختار الصح: ___ he was tired, he finished the work.', ['Despite', 'Although', 'Because of'], 1, 'بعدها جملة كاملة فبنقول Although.'],
    ['C1', 'التقديم inversion', 'تدي جملتك قوة وأسلوب أدبي.',
     'بعد كلمات نفي أو تقييد في أول الجملة (rarely, never, not only) بنقلب الفعل المساعد قبل الفاعل: Rarely have I seen… و Never have I felt so proud.',
     'Not only did she finish early, but she also helped others.', 'مش بس خلصت بدري، دي كمان ساعدت غيرها.',
     'اختار الصح: Never ___ such a kind person.', ['I have met', 'have I met', 'I met have'], 1, 'بعد Never بنقلب: have I met.'],
    ['C1', 'جمل الشق cleft sentences', 'تبرز معلومة معينة وتخليها نجمة الجملة.',
     'It was + اللي عايز تبرزه + that: It was the noise that woke us. أو What… is: What I need is rest. مفيدة لما تصحح معلومة أو تركز على سبب.',
     'What surprised me was his calm voice.', 'اللي فاجئني كان صوته الهادي.',
     'اختار الصح: It was Sara ___ found the key.', ['which', 'who', 'whom is'], 1, 'لشخص بنقول who في الشق.'],
    ['C1', 'الشرط المختلط mixed conditionals', 'تربط شرط في الماضي بنتيجة في الحاضر.',
     'If + had + تصريف تالت، وبعدين would + فعل دلوقتي: If we had left earlier, we would not be late now. الماضي بيشرح الحاضر.',
     'If I had studied medicine, I would be a doctor now.', 'لو كنت درست طب، كنت بقيت دكتور دلوقتي.',
     'اختار الصح: If you had saved money, you ___ rich now.', ['will be', 'would be', 'are be'], 1, 'نتيجة حاضرة من شرط ماضي: would be.'],
    ['C1', 'الاحتمالية في الماضي modal perfect', 'تستنتج أو تندم على اللي فات.',
     'must have + تصريف تالت لاستنتاج شبه مؤكد: He must have forgotten. و should have للنصيحة بعد فوات الأوان، و might have لاحتمال.',
     'She should have called us earlier.', 'كان المفروض تكلمنا بدري.',
     'اختار الصح: The road is wet. It ___ rained last night.', ['must have', 'must has', 'must had'], 0, 'استنتاج عن الماضي: must have rained.'],
    ['C2', 'التحويل لاسم nominalisation', 'تكتب بأسلوب أكاديمي ورسمي مضغوط.',
     'بنحوّل الفعل أو الصفة لاسم: decide → decision، reluctant → reluctance. His reluctance to compromise… بتضغط جملة كاملة في عبارة واحدة أنيقة.',
     'The rapid growth of the city surprised everyone.', 'نمو المدينة السريع فاجأ الكل.',
     'اختار الصح: Her ___ to help saved the project.', ['willing', 'willingness', 'willingly'], 1, 'بعد Her محتاجين اسم: willingness.'],
    ['C2', 'الحذف ellipsis', 'تتكلم وتكتب باقتصاد زي الناطقين.',
     'بنحذف اللي مفهوم من السياق: "Ready?" بدل Are you ready? و "Me too" و "Sounds good". في الكتابة: The first chapter was short, the second, long.',
     '— Coming? — In a minute.', '— جاي؟ — دقيقة واحدة.',
     'اختار الصح: "I loved the film." "___ did I."', ['So', 'Also I', 'Too I'], 0, 'الموافقة المختصرة: So did I.'],
    ['C2', 'صيغة التمني والافتراض subjunctive', 'تعبّر عن طلبات رسمية وافتراضات راقية.',
     'بعد suggest/insist/demand that + فعل زي ما هو للكل: I suggest that he be present. و Were it not for… بمعنى لولا. أسلوب رسمي بيظهر في الكتابة الجادة.',
     'Were it not for her help, I would have failed.', 'لولا مساعدتها، كنت فشلت.',
     'اختار الصح: The manager insisted that everyone ___ on time.', ['is', 'be', 'was being'], 1, 'بعد insisted that الفعل زي ما هو: be.'],
    ['C2', 'التقديم للتركيز fronting', 'تعيد ترتيب الجملة عشان المعنى يلمع.',
     'بنقدّم اللي عايزين نركز عليه: This book, I really loved. وفي الوصف الأدبي: Down the street came a stranger. ترتيب غير معتاد = انتباه فوري.',
     'Little did he know what was coming.', 'مكانش يعرف خالص اللي جاي.',
     'اختار الصح: ___ did she realise the danger.', ['Little', 'Small', 'Few'], 0, 'تعبير ثابت: Little did she realise.']
  ];

  function storyCards() {
    var out = [];
    try {
      if (window.GRAMMAR) Object.keys(GRAMMAR).forEach(function (k) {
        var g = GRAMMAR[k];
        if (g && g.rule) out.push({ title: g.rule, explain: g.explain || '', from: 'من قصة «' + k + '»' });
      });
    } catch (e) {}
    try {
      var T = window.HK_STORY_TEXT || {};
      Object.keys(T).forEach(function (id) {
        var les = T[id] && T[id].lesson;
        if (les && Array.isArray(les.grammar)) les.grammar.forEach(function (g) {
          if (g && g.t) out.push({ title: g.t, explain: g.b || '', from: 'من درس قصة' });
        });
      });
    } catch (e) {}
    return out;
  }
  function speakEn(text) {
    if (!window.speechSynthesis) return;
    try { speechSynthesis.cancel(); } catch (e) {}
    try { var as = document.querySelectorAll('audio'); for (var i = 0; i < as.length; i++) as[i].pause(); } catch (e) {}
    try { if (typeof window.stopPlay === 'function') window.stopPlay(); } catch (e) {}
    var accent = 'en-US'; try { accent = localStorage.getItem('hkAccent') || 'en-US'; } catch (e) {}
    var u = new SpeechSynthesisUtterance(text); u.lang = accent; u.rate = 0.92;
    try { if (window.HKVoice && HKVoice.best) u.voice = HKVoice.best(accent); } catch (e) {}
    speechSynthesis.speak(u);
  }

  var CSS = '#hkGR{position:fixed;inset:0;z-index:1300;background:rgba(24,32,38,.72);display:flex;align-items:flex-end;justify-content:center}' +
    '#hkGR .card{background:#FFF8EF;color:#22303A;width:100%;max-width:560px;max-height:94vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px}' +
    '@media(min-width:640px){#hkGR{align-items:center;padding:16px}#hkGR .card{border-radius:24px}}' +
    '#hkGR h3{margin:0 0 4px;font-size:20px}#hkGR .sub{color:#5A6B73;font-size:13.5px;line-height:1.8}' +
    '#hkGR .lvls{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}' +
    '#hkGR .lvls button{background:#fff;border:2px solid #F3E2CC;border-bottom-width:4px;border-radius:999px;padding:7px 13px;font-weight:900;cursor:pointer;font:inherit;color:#22303A}' +
    '#hkGR .lvls button.on{background:#F77F36;color:#22303A;border-color:#D95F1E}' +
    '#hkGR .g{background:#fff;border:2px solid #F3E2CC;border-radius:18px;padding:15px;margin:12px 0}' +
    '#hkGR .g h4{margin:0 0 6px;font-size:17px}#hkGR .can{background:#EAF7F5;border-radius:10px;padding:8px 11px;line-height:1.8;font-size:14px;margin:8px 0}' +
    '#hkGR .exp{line-height:2;font-size:15px;white-space:pre-line}' +
    '#hkGR .ex{background:#FFF1E4;border:2px dashed #F77F36;border-radius:12px;padding:10px 12px;margin:10px 0;line-height:1.8}' +
    '#hkGR .ex .en{direction:ltr;text-align:left;font-weight:800;font-size:16px}' +
    '#hkGR .ex button{background:none;border:0;cursor:pointer;font-size:16px}' +
    '#hkGR .q{font-weight:900;margin:12px 0 6px;line-height:1.8}' +
    '#hkGR .opt{overflow-wrap:break-word;display:block;width:100%;text-align:left;direction:ltr;background:#FFF8EF;border:2px solid #F3E2CC;border-bottom-width:4px;border-radius:12px;padding:10px 13px;margin:7px 0;cursor:pointer;font:inherit;font-weight:700;color:#22303A}' +
    '#hkGR .opt.right{border-color:#57B26B;background:#E4F6E9}#hkGR .opt.wrong{border-color:#E58A8A;background:#FDECEC}' +
    '#hkGR .fb{line-height:1.9;margin-top:8px}' +
    '#hkGR .x{float:left;background:#fff;border:2px solid #F3E2CC;border-radius:999px;width:44px;height:44px;cursor:pointer;font-size:16px}' +
    '#hkGR .done{color:#2E7D4F;font-weight:900}' +
    'body.hk-night #hkGR .card{background:#1D2A31;color:#FFF8EF}body.hk-night #hkGR .g,body.hk-night #hkGR .lvls button,body.hk-night #hkGR .opt{background:#24363F;color:#FFF8EF;border-color:#33474F}' +
    '@media(prefers-reduced-motion:reduce){#hkGR *{transition:none!important;animation:none!important}}';
  var styleEl = null, root = null;
  function ensureCSS() { if (!styleEl) { styleEl = document.createElement('style'); styleEl.textContent = CSS; document.head.appendChild(styleEl); } }
  function close() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} if (window.HKA11Y && root) HKA11Y.release(root); if (root) { root.remove(); root = null; } }
  function doneSet() {
    try {
      var d = JSON.parse(localStorage.getItem('hkGrammarDone') || '{}');
      return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
    } catch (e) { return {}; }
  }
  function shuffleIdx(n) {
    var a = [], i, j, t;
    for (i = 0; i < n; i++) a.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function markDone(key) { try { var d = doneSet(); d[key] = 1; localStorage.setItem('hkGrammarDone', JSON.stringify(d)); } catch (e) {} }

  function open(level) {
    ensureCSS(); close();
    var cur = LEVELS.indexOf(level) > -1 ? level : 'A1';
    try { if (!level) { var l = localStorage.getItem('hk_level_v1'); if (LEVELS.indexOf(l) < 0) l = localStorage.getItem('hkLevel'); if (LEVELS.indexOf(l) > -1) cur = l; } } catch (e) {} /* Phase8 QA */
    root = document.createElement('div'); root.id = 'hkGR'; root.dir = 'rtl';
    root.innerHTML = '<div class="card" role="dialog" aria-modal="true" aria-label="كروت القواعد"><button class="x" aria-label="إغلاق">✕</button>' +
      '<h3>🦊 قواعد بالعربي، من غير وجع دماغ</h3><div class="sub">كل كارت: هتقدر تعمل إيه، الشرح ببساطة، مثال تسمعه، وسؤال صغير يثبّت الفكرة. غلطت؟ عادي — حكّاوي بيشرح ويمشي معاك.</div>' +
      '<div class="lvls"></div><div class="body"></div></div>';
    document.body.appendChild(root);
    if (window.HKA11Y) HKA11Y.trap(root, { close: close }); /* Phase8 a11y */
    root.querySelector('.x').onclick = close;
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    var lvBox = root.querySelector('.lvls'), body = root.querySelector('.body');
    function renderLevels() {
      lvBox.innerHTML = '';
      LEVELS.concat(['قصص']).forEach(function (lv) {
        var b = document.createElement('button'); b.type = 'button';
        b.textContent = lv === 'قصص' ? '📖 من قصصك' : lv + ' · ' + LVAR[lv];
        if (lv === cur) b.className = 'on';
        b.onclick = function () { cur = lv; renderLevels(); render(); };
        lvBox.appendChild(b);
      });
    }
    function render() {
      body.innerHTML = '';
      if (cur === 'قصص') {
        var sc = storyCards();
        if (!sc.length) { body.innerHTML = '<div class="g"><div class="exp">قواعد القصص بتظهر هنا لما تفتح قصة فيها درس قواعد. لحد ما ده يحصل، كروت المستويات جاهزة فوق 👆</div></div>'; return; }
        sc.slice(0, 60).forEach(function (c) {
          var d = document.createElement('div'); d.className = 'g';
          d.innerHTML = '<h4>' + esc(c.title) + '</h4><div class="can">' + esc(c.from) + '</div><div class="exp">' + esc(c.explain) + '</div>';
          body.appendChild(d);
        });
        return;
      }
      var done = doneSet();
      CARDS.filter(function (c) { return c[0] === cur; }).forEach(function (c, ci) {
        var key = c[0] + '-' + ci;
        var d = document.createElement('div'); d.className = 'g';
        d.innerHTML = '<h4>' + esc(c[1]) + (done[key] ? ' <span class="done">✅ فهمتها</span>' : '') + '</h4>' +
          '<div class="can">🎯 هتقدر: ' + esc(c[2]) + '</div><div class="exp">' + esc(c[3]) + '</div>' +
          '<div class="ex"><div class="en">' + esc(c[4]) + ' <button type="button" aria-label="اسمع المثال">🔊</button></div><div>' + esc(c[5]) + '</div></div>' +
          '<div class="q">✏️ جرّب بنفسك: ' + esc(c[6]) + '</div><div class="opts"></div><div class="fb" aria-live="polite" aria-atomic="true"></div>';
        d.querySelector('.ex button').onclick = function () { speakEn(c[4]); };
        var opts = d.querySelector('.opts'), fb = d.querySelector('.fb');
        /* خلط عند العرض: مواضع مفاتيح الكروت الخام منحازة للموضع التاني */
        shuffleIdx(c[7].length).forEach(function (oi) {
          var b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = c[7][oi];
          b.onclick = function () {
            opts.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; });
            if (oi === c[8]) { b.classList.add('right'); fb.innerHTML = '🦊 صح! ' + esc(c[9]); markDone(key); }
            else {
              b.classList.add('wrong');
              opts.querySelectorAll('.opt').forEach(function (x) {
                if (x.textContent === c[7][c[8]]) x.classList.add('right');
              });
              fb.innerHTML = '🦊 قربت! الصح متعلّم بالأخضر. ' + esc(c[9]) + ' اقرا الشرح تاني على مهلك.';
            }
          };
          opts.appendChild(b);
        });
        body.appendChild(d);
      });
    }
    renderLevels(); render();
  }
  window.HKGrammarPro = { open: open, close: close, cards: CARDS };
})();
