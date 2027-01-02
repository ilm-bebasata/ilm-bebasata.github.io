/* ============================================================================
   hk-onb.js — فلو أول دخول لتطبيق حكايات (v2)
   ----------------------------------------------------------------------------
   1) ترحيب: «تعلّم إنجليزي بالقراءة. مجانًا للأبد.» + «ابدأ» + «عندي حساب»
   2) التعلب يعرّف بنفسه
   3) «3 أسئلة سريعة قبل أول قصة»
   4) 3 أسئلة: بتتعلم ليه · مستواك · هدفك اليومي
   5) أول قصة A1 كاملة + تمرينها — من غير أي حساب
   6) «أنت متعلّم!» بأرقام حقيقية + ولّع الستريك + تأكيد الهدف
   7) عرض الحساب (اختياري) وبعده خلاص

   - اللي عنده hk_onb_v1.done ميشوفش أي حاجة من ده.
   - مفيش تسجيل دخول قبل الخطوة 7.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKONB && window.HKONB.v >= 2) { return; }

  var K_ONB = 'hk_onb_v1', K_GOAL = 'hk_goal_v1', K_LEVEL = 'hk_level_v1';
  var ST = {step: 0, why: null, level: null, mins: 20, storyId: null, base: null, res: null, root: null};

  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* زر «عندي حساب» / «اعمل حساب» كان بيعمل ولا حاجة لو auth.js لسه ما اتحمّلش
     (hk-defer بيحمّله بعد load). بنحمّله هنا ونستنى لحد ما يبقى جاهز. */
  function openAccountWhenReady() {
    if (window.HKAuth && window.HKAuth.open) { window.HKAuth.open(); return; }
    if (!window.__hkAuthLoading) {
      window.__hkAuthLoading = document.createElement('script');
      window.__hkAuthLoading.src = 'auth.js?v=7';
      window.__hkAuthLoading.async = true;
      document.head.appendChild(window.__hkAuthLoading);
    }
    var n = 0;
    (function poll() {
      if (window.HKAuth && window.HKAuth.open) { window.HKAuth.open(); return; }
      if (n++ < 60) { setTimeout(poll, 150); return; }
      try { alert('الحساب لسه بيجهّز — كمّل من غير حساب دلوقتي، أو اقفل الصفحة وافتحها تاني 🦊'); } catch (e) {}
    })();
  }

  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function done() {
    try { var o = JSON.parse(ls(K_ONB) || 'null'); if (o && o.done) { return true; } } catch (e) {}
    /* مستخدم عنده مستوى محفوظ أصلاً (قبل ما الأونبوردنغ يتسجّل، أو مسح بياناته جزئيًا):
       مش منطقي نعيدله شاشة «مستواك إيه؟» كل مرة — بنسجّل الأونبوردنغ على مستواه ونكمل. */
    try {
      if (!ls(K_ONB) && ls(K_LEVEL)) {
        ST.level = String(ls(K_LEVEL) || 'A1').toUpperCase();
        saveDone(false, false);
        return true;
      }
    } catch (e) {}
    return false;
  }
  function onbData() { try { return JSON.parse(ls(K_ONB) || 'null'); } catch (e) { return null; } }
  /* تسجيل اللي المستخدم اختاره، من غير ما نجبره يكمّل القصة */
  function saveDone(withAccount, deferred) {
    lset(K_ONB, JSON.stringify({
      done: true, v: 2, level: ST.level || 'A1', why: ST.why, mins: ST.mins || 20,
      goal: ST.why, account: !!withAccount, deferred: !!deferred, at: Date.now()
    }));
  }
  function en() {
    try { if (document.body && document.body.classList.contains('hk-en')) { return true; } } catch (e) {}
    return String(ls('hk_lang_v1') || '').toLowerCase() === 'en';
  }
  function T(ar, e) { return en() ? e : ar; }
  function appState() { try { return (window.S && typeof S === 'object') ? S : null; } catch (e) { return null; } }

  var LEVELS = [['A1', 'مبتدئ', 'Beginner'], ['A2', 'ما قبل المتوسط', 'Elementary'], ['B1', 'متوسط', 'Intermediate'],
                ['B2', 'فوق المتوسط', 'Upper intermediate'], ['C1', 'متقدم', 'Advanced'], ['C2', 'إتقان', 'Mastery']];
  var WHYS = [['travel', 'سفر', 'Travel'], ['work', 'شغل', 'Work'], ['study', 'دراسة', 'Study'], ['fun', 'أفلام ومسلسلات', 'Movies & shows']];
  var MINS = [10, 20, 30];

  function css() {
    if (document.getElementById('hkOnbCSS')) { return; }
    var s = document.createElement('style');
    s.id = 'hkOnbCSS';
    s.textContent = [
      '#hkOnb{position:fixed;inset:0;z-index:55;background:var(--ds-bg,#0B161A);color:var(--ds-ink,#EAF2F5);display:flex;flex-direction:column;padding:20px 18px calc(20px + env(safe-area-inset-bottom));overflow-y:auto}',
      '#hkOnb.hide{display:none}',
      'body.hkonb-on #onb{display:none!important}',
      '#hkOnb .obwrap{max-width:520px;margin:0 auto;width:100%;flex:1;display:flex;flex-direction:column}',
      '#hkOnb #obBody{flex:1;display:flex;flex-direction:column;justify-content:flex-start;padding-bottom:4px}',
      '#hkOnb .obmid{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}',
      '#hkOnb .obmid h1{margin-top:0}',
      '#hkOnb .obdots{display:flex;gap:6px;justify-content:center;margin:4px 0 18px}',
      '#hkOnb .obdots i{width:26px;height:4px;border-radius:99px;background:#223C45}',
      '#hkOnb .obdots i.on{background:#3FD4C0}',
      '#hkOnb h1{font-size:26px;line-height:1.35;font-weight:800;margin:0 0 10px}',
      '#hkOnb p.sub{color:#A9BDC4;font-size:15px;line-height:1.8;margin:0 0 18px}',
      '#hkOnb .obfox{width:110px;height:110px;margin:6px auto 14px;display:block}',
      '#hkOnb .obbtn{display:flex;align-items:center;justify-content:center;min-height:54px;border-radius:16px;border:0;background:#3FD4C0;color:#07201D;font:800 17px/1.2 inherit;width:100%;cursor:pointer;margin-top:10px;flex:0 0 auto}',
      '#hkOnb .obbtn:disabled{opacity:.45;cursor:default}',
      '#hkOnb .obbtn.ghost{background:transparent;color:#A9BDC4;font-weight:700;font-size:14px;min-height:44px;margin-top:8px}',
      '#hkOnb .obopt{display:flex;flex-direction:column;gap:10px;margin:6px 0 0}',
      '#hkOnb .obopt button{display:flex;align-items:center;gap:10px;min-height:54px;border-radius:16px;border:1px solid #223C45;background:#17292F;color:#EAF2F5;font:700 15px/1.3 inherit;padding:12px 14px;text-align:start;cursor:pointer}',
      '#hkOnb .obopt button.on{border-color:#3FD4C0;background:rgba(63,212,192,.12);color:#3FD4C0}',
      '#hkOnb .obopt button small{color:#A9BDC4;font-weight:600;font-size:12px}',
      '#hkOnb .obstat{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0 14px}',
      '#hkOnb .obstat div{background:#17292F;border:1px solid #223C45;border-radius:16px;padding:14px;text-align:center}',
      '#hkOnb .obstat b{display:block;font-size:24px;color:#3FD4C0;font-weight:900}',
      '#hkOnb .obstat span{font-size:12px;color:#A9BDC4}',
      '#hkOnb .obhint{font-size:12.5px;color:#A9BDC4;margin-top:10px;text-align:center}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function build() {
    if (ST.root) { return ST.root; }
    css();
    var d = document.createElement('div');
    d.id = 'hkOnb';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="obwrap"><div class="obdots" id="obDots"></div><div id="obBody"></div></div>';
    document.body.appendChild(d);
    ST.root = d;
    return d;
  }

  function dots(n, cur) {
    var out = '';
    for (var i = 0; i < n; i++) { out += '<i class="' + (i <= cur ? 'on' : '') + '"></i>'; }
    return out;
  }

  function killCeleb() {
    try {
      /* الطبقة اللي بتعمّي الشاشة اسمها .hk-ce مش .hk-ce-wrap — لازم تتشال كلها */
      var nodes = document.querySelectorAll('.hk-ce, .hk-ce-wrap, .hk-ce-card');
      for (var i = 0; i < nodes.length; i++) {
        var w = nodes[i];
        var root = w.closest ? (w.closest('.hk-ce') || w.closest('.hk-ce-wrap') || w) : w;
        if (root && root.parentNode) { root.parentNode.removeChild(root); }
      }
    } catch (e) {}
  }

  function show(html, n, cur) {
    killCeleb();
    var d = build();
    d.classList.remove('hide');
    document.getElementById('obDots').innerHTML = n ? dots(n, cur) : '';
    var body = document.getElementById('obBody');
    body.innerHTML = html;
    /* المحتوى في النص (flex:1 متوسّط)، والزرار ملزوق تحت */
    var mid = document.createElement('div');
    mid.className = 'obmid';
    while (body.firstChild && !(body.firstChild.nodeType === 1 && body.firstChild.classList && body.firstChild.classList.contains('obbtn'))) {
      mid.appendChild(body.firstChild);
    }
    body.insertBefore(mid, body.firstChild);
    try { document.body.classList.add('hkonb-on'); } catch (e) {}
    try { document.documentElement.classList.add('hk-lock'); } catch (e) {}
    /* ما نفتحش الترحيب فوق شاشة اختيار اللغة — نستنى المستخدم يختار الأول */
    try {
      var lg = document.getElementById('hkLang');
      if (lg) {
        var cs = getComputedStyle(lg);
        if (cs.display !== 'none' && cs.opacity !== '0') {
          var tries = 0;
          var wait = setInterval(function () {
            tries++;
            var c2 = getComputedStyle(lg);
            if (c2.display === 'none' || c2.opacity === '0' || tries > 60) {
              clearInterval(wait);
              if (!CLOSED && !done() && ST.root) { ST.root.style.display = 'flex'; ST.root.style.zIndex = '55'; }
            }
          }, 200);
        }
      }
    } catch (e) {}
    try { if (!CLOSED && ST.root) { ST.root.style.display = 'flex'; ST.root.style.zIndex = '55'; } } catch (e) {}
  }

  /* اتقفل خلاص: ممنوع أي حاجة ترجّعه تاني (كان فيه interval بيرجّع display:flex
     بعد الإغلاق، فالترحيب يطلع فوق القارئ والتمارين في نص الجلسة). */
  var CLOSED = false;
  function close() {
    CLOSED = true;
    if (ST.root) {
      ST.root.classList.add('hide');
      try { ST.root.style.display = 'none'; } catch (e) {}
      try { ST.root.style.pointerEvents = 'none'; } catch (e) {}
      var r = ST.root;
      setTimeout(function () { try { if (r && r.parentNode) r.parentNode.removeChild(r); } catch (e) {} }, 400);
    }
    try { document.body.classList.remove('hkonb-on'); } catch (e) {}
    try { document.documentElement.classList.remove('hk-lock'); } catch (e) {}
  }

  /* ---------- 1) ترحيب ---------- */
  function step1() {
    ST.step = 1;
    show(
      '<img class="obfox" src="mascot/fox-happy.svg" alt="">' +
      '<h1>' + T('تعلّم إنجليزي بالقراءة.', 'Learn English by reading.') + '<br>' + T('مجاني بالكامل.', 'Completely free.') + '</h1>' +
      '<p class="sub">' + T('قصص على مستواك، صوت بيمشي مع الكلمة، ودوس على أي كلمة تعرف معناها.', 'Stories at your level, audio that follows the words, and tap any word to see what it means.') + '</p>' +
      '<button class="obbtn" id="obGo">' + T('ابدأ', 'Start') + '</button>' +
      '<button class="obbtn ghost" id="obHave">' + T('عندي حساب', 'I have an account') + '</button>' +
      '<button class="obskip" id="obSkip" style="margin-top:6px;background:transparent;border:0;color:#8FA3AD;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer;padding:10px">' + T('تخطّي دلوقتي', 'Skip for now') + '</button>',
      3, 0);
    document.getElementById('obGo').onclick = step4b;
    document.getElementById('obSkip').onclick = function () {
      try { ST.level = String(ls(K_LEVEL) || 'A1').toUpperCase(); } catch (e) {}
      /* «تخطّي» لازم يسيب مستوى محفوظ، وإلا بوابة المستوى تفضل ترجّع المستخدم للبيت */
      try { if (!ls(K_LEVEL)) { lset(K_LEVEL, ST.level || 'A1'); } } catch (e) {}
      finish(false);
    };
    document.getElementById('obHave').onclick = function () {
      openAccountWhenReady();
    };
  }

  /* ---------- 2) التعلب ---------- */
  function step2() {
    ST.step = 2;
    show(
      '<img class="obfox" src="mascot/fox-happy.svg" alt="">' +
      '<h1>' + T('أهلاً بيك! أنا حكّاوي 🦊', "Hi! I'm Hakkawi 🦊") + '</h1>' +
      '<p class="sub">' + T('هعلّمك إنجليزي من غير حفظ. كل حاجة بالقصص، وعلى قد مستواك بالظبط.', "I'll teach you English without memorising. Everything through stories, at exactly your level.") + '</p>' +
      '<p class="sub" style="opacity:.85;font-size:13.5px">' + T('مجاني بالكامل — مفيش اشتراك ولا إعلانات، ومن غير حساب.', "Completely free - no subscription, no ads, no account needed.") + '</p>' +
      '<button class="obbtn" id="obGo2">' + T('يلا بينا', "Let's go") + '</button>',
      7, 1);
    document.getElementById('obGo2').onclick = step3;
  }

  /* ---------- 3) إعلان عدد الأسئلة ---------- */
  function step3() {
    ST.step = 3;
    show(
      '<h1>' + T('3 أسئلة سريعة قبل أول قصة', '3 quick questions before your first story') + '</h1>' +
      '<p class="sub">' + T('مش امتحان — عشان أظبط القصص والهدف اليومي على مقاسك.', "Not a test - just so I can fit the stories and your daily goal to you.") + '</p>' +
      '<button class="obbtn" id="obGo3">' + T('اسألني', 'Ask me') + '</button>',
      7, 2);
    document.getElementById('obGo3').onclick = step4a;
  }

  /* ---------- 4) الأسئلة الثلاثة ---------- */
  /* سؤال = اختيار + زرار «التالي» تحت مقفول لحد ما يختار */
  function ask(title, sub, optsHTML, onPick, onNext, cur) {
    show(
      '<h1>' + title + '</h1>' +
      '<p class="sub">' + sub + '</p>' +
      '<div class="obopt">' + optsHTML + '</div>' +
      '<button class="obbtn" id="obQNext" disabled>' + T('التالي', 'Continue') + '</button>',
      3, cur);
    var bs = [].slice.call(document.querySelectorAll('#hkOnb .obopt button'));
    var next = document.getElementById('obQNext');
    bs.forEach(function (b) {
      b.onclick = function () {
        bs.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        onPick(b);
        next.disabled = false;
      };
    });
    next.onclick = function () { if (!next.disabled) { onNext(); } };
  }

  function step4a() {
    ST.step = 4;
    ask(T('بتتعلم إنجليزي ليه؟', 'Why are you learning English?'),
        T('سؤال 1 من 3', 'Question 1 of 3'),
        WHYS.map(function (w) { return '<button data-why="' + w[0] + '">' + T(w[1], w[2]) + '</button>'; }).join(''),
        function (b) { ST.why = b.getAttribute('data-why'); },
        step4b, 3);
  }

  /* أول سؤال بقى: «تعمل اختبار تحديد المستوى؟» — الاختبار هو الخيار البارز،
     واختيار المستوى بنفسه خيار تاني تحت. قبل كده كان بيسأل «مستواك إيه؟»
     ويخلي المستخدم يخمّن، والاختبار مكانه مدفون. */
  function step4b() {
    ST.step = 4;
    show(
      '<h1>' + T('تعمل اختبار تحديد المستوى؟', 'Take the placement test?') + '</h1>' +
      '<p class="sub">' + T('حوالي 20 سؤال في حدود 5 دقايق، والأسئلة بتتغير كل مرة. النتيجة تحدد مستواك وتفتحه على طول — وتقدر تغيّره بعدين في أي وقت.',
                            '20 questions, about 5 minutes, different every time. The result sets and unlocks your level - you can change it later.') + '</p>' +
      '<button class="obbtn" id="obTest">' + T('🧪 ابدأ اختبار تحديد المستوى', '🧪 Start the placement test') + '</button>' +
      '<button class="obbtn ghost" id="obKnow">' + T('أنا عارف مستواي — اختار من القائمة', 'I know my level - pick it') + '</button>' +
      '<div class="obopt" id="obLv" style="display:none">' +
        LEVELS.map(function (l) { return '<button data-lv="' + l[0] + '"><b>' + l[0] + '</b> <small>' + T(l[1], l[2]) + '</small></button>'; }).join('') +
      '</div>' +
      '<button class="obbtn" id="obQNext" style="display:none" disabled>' + T('التالي', 'Continue') + '</button>',
      3, 0);

    var lvBox = document.getElementById('obLv');
    var next = document.getElementById('obQNext');
    var bs = [].slice.call(lvBox.querySelectorAll('button'));
    bs.forEach(function (b) {
      b.onclick = function () {
        bs.forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        ST.level = b.getAttribute('data-lv');
        next.disabled = false;
      };
    });
    next.onclick = function () { if (!next.disabled) { step4c(); } };
    document.getElementById('obKnow').onclick = function () {
      lvBox.style.display = '';
      next.style.display = '';
    };
    document.getElementById('obTest').onclick = function () {
      var T0 = window.HKLevelTest;
      if (!T0 || typeof T0.open !== 'function') { lvBox.style.display = ''; next.style.display = ''; return; }
      try { T0.open('test'); } catch (e) { try { T0.open(); } catch (e2) { return; } }
      var tries = 0;
      var iv = setInterval(function () {
        tries++;
        var root = document.querySelector('.hkl-wrap') ? document.querySelector('.hkl-wrap').parentNode : null;
        var visible = root && getComputedStyle(root).display !== 'none';
        var got = null;
        try { got = ls(K_LEVEL); } catch (e) {}
        if ((!visible && tries > 4) || tries > 900) {
          clearInterval(iv);
          if (got) { ST.level = String(got).toUpperCase(); }
          if (ST.level) { step4c(); } else { lvBox.style.display = ''; next.style.display = ''; }
        }
      }, 500);
    };
  }

  function step4c() {
    ask(T('هدفك اليومي؟', 'Your daily goal?'),
        T('سؤال 2 من 2 — تقدر تغيّره في أي وقت.', 'Question 2 of 2 - you can change it any time.'),
        MINS.map(function (m) { return '<button data-mins="' + m + '"><b>' + m + ' ' + T('دقيقة', 'min') + '</b> <small>' + T('في اليوم', 'a day') + '</small></button>'; }).join(''),
        function (b) { ST.mins = Number(b.getAttribute('data-mins')) || 20; },
        step5, 2);
  }

  /* ---------- 5) أول قصة ---------- */
  function pickStory() {
    var hasEx = function (s) {
      try {
        var les = (typeof lessonOf === 'function') ? lessonOf(s.id) : null;
        return !!(les && les.ex && les.ex.length);
      } catch (e) { return false; }
    };
    var list = (window.STORIES || []).filter(function (s) {
      return s && s.level === 'A1' && s.kind !== 'dialogue' && !s.isBook && !s.book &&
        s.chapters && s.chapters.length <= 3 && hasEx(s);
    });
    list.sort(function (a, b) { return (a.minutes || 9) - (b.minutes || 9); });
    return list[0] || (window.STORIES || [])[0];
  }

  function savePrefs() {
    lset(K_LEVEL, String(ST.level || 'A1')); /* raw level code — hk_level_v1 canonical format */
    lset(K_GOAL, String(ST.mins || 20));
    try { window.libLevel = ST.level || 'A1'; } catch (e) {}
    try {
      if (window.HKLevel && typeof HKLevel.set === 'function') { HKLevel.set(ST.level); }
    } catch (e) {}
  }

  /* خروج المستخدم من القصة قبل ما يخلّصها: يتسجل كل اللي اختاره، والأونبوردنغ ميتكررش */
  function abandon() {
    if (done()) { return; }
    savePrefs();
    try { lset('hk_guide_v1', '1'); } catch (e) {}
    saveDone(false, true);
    close();
  }

  function hookExit() {
    if (ST.exitHooked) { return; }
    ST.exitHooked = true;
    /* أي تنقّل بره القارئ وأونبوردنغ لسه في خطوة القصة */
    var prevGo = window.go;
    if (typeof prevGo === 'function' && !prevGo.__hkObWrapped) {
      var wrapped = function (name) {
        if (ST.step === 5 && name !== 's-read') { abandon(); }
        return prevGo.apply(this, arguments);
      };
      wrapped.__hkObWrapped = true;
      window.go = wrapped;
    }
    /* القارئ بيتقفل بأكتر من طريقة (زرار الرجوع بيغيّر الكلاس مش بينده go) — نراقب الحالة نفسها */
    var rd = document.getElementById('s-read');
    var check = function () {
      if (!rd || ST.step !== 5) { return; }
      if (rd.classList.contains('on')) { ST.readerSeen = true; return; }
      /* بس لو القارئ كان مفتوح فعلاً — مش في اللحظة اللي بينزل فيها */
      if (ST.readerSeen) { abandon(); }
    };
    if (rd && window.MutationObserver) {
      new MutationObserver(check).observe(rd, { attributes: true, attributeFilter: ['class'] });
    }
    setInterval(check, 800);
    /* قفل التطبيق من الـrecents أو تبديل التطبيق */
    var onHide = function () { if (ST.step === 5) { abandon(); } };
    window.addEventListener('pagehide', onHide);
    window.addEventListener('beforeunload', onHide);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') { onHide(); }
    });
  }

  function step5() {
    ST.step = 5;
    savePrefs();
    /* التهيئة تخلص على المسار — مش جوه قصة المستخدم ما اختارهاش */
    finish(false);
  }

  /* ---------- 6) أنت متعلّم ---------- */
  function step6() {
    ST.step = 6;
    var r = ST.res || {words: 0, acc: null};
    var s = appState();
    var streak = (s && s.streak && s.streak.n) || 0;
    /* الأرقام من اللي عمله فعلاً بس: لو مفيش كلمات جديدة متحسبتش، منعرضهاش */
    var tiles = '<div><b>1</b><span>' + T('قصة مكتملة', 'story finished') + '</span></div>';
    if (r.words > 0) { tiles += '<div><b>' + r.words + '</b><span>' + T('كلمة جديدة', 'new words') + '</span></div>'; }
    if (r.acc != null) { tiles += '<div><b>' + r.acc + '%</b><span>' + T('دقة التمرين', 'exercise accuracy') + '</span></div>'; }
    show(
      '<h1>' + T('برافو عليك! 🦊', 'Well done! 🦊') + '</h1>' +
      '<p class="sub">' + T('خلصت أول قصة وتمرينها من غير ما تعمل حساب.', 'You finished your first story and its exercise without an account.') + '</p>' +
      '<div class="obstat">' + tiles + '</div>' +
      '<p class="sub">' + T('هدفك اليومي: ', 'Your daily goal: ') + '<b>' + ST.mins + ' ' + T('دقيقة', 'min') + '</b>' + '</p>' +
      '<button class="obbtn" id="obNext">' + T('كمّل الحكاية 🦊', 'Keep the story going 🦊') + '</button>',
      7, 6);
    document.getElementById('obNext').onclick = step7;
  }

  /* ---------- 7) الحساب (اختياري) ---------- */
  function step7() {
    ST.step = 7;
    show(
      '<h1>' + T('عايز تحفظ تقدمك على أي جهاز؟', 'Want your progress on any device?') + '</h1>' +
      '<p class="sub">' + T('الحساب اختياري. من غيره تقدمك محفوظ على الجهاز ده، وشغال عادي.', 'An account is optional. Without one your progress stays on this device and everything works.') + '</p>' +
      '<button class="obbtn" id="obAcct">' + T('اعمل حساب', 'Create an account') + '</button>' +
      '<button class="obbtn ghost" id="obNo">' + T('كمّل من غير حساب', 'Continue without an account') + '</button>',
      7, 6);
    document.getElementById('obAcct').onclick = function () {
      finish(true);
      openAccountWhenReady();
    };
    document.getElementById('obNo').onclick = function () { finish(false); };
  }

  function finish(withAccount) {
    /* الدليل (guide.js) مش هيفتح فوق الفلو ده — الفلو نفسه بيشرح كل حاجة */
    try { lset('hk_guide_v1', '1'); } catch (e) {}
    saveDone(withAccount, false);
    close();
    try { if (window.go) { go('s-path'); } } catch (e) {}
  }

  /* الحساب المؤجّل: بعد أول قصة يخلّصها المستخدم من أي مكان */
  function watchDeferredAccount() {
    var prev = window.finishExercises;
    if (typeof prev !== 'function' || prev.__hkObDefer) { return; }
    var wrapped = function () {
      var r;
      try { r = prev.apply(this, arguments); } catch (e) {}
      setTimeout(function () {
        if (ST.step === 5 || ST.step === 6 || ST.step === 7) { return; }  /* الأونبوردنغ نفسه بيتصرف */
        var o = onbData();
        if (o && o.done && o.deferred && !o.account) { ST.deferredAcct = true; step7(); }
      }, 1400);
      return r;
    };
    wrapped.__hkObDefer = true;
    window.finishExercises = wrapped;
  }

  function boot() {
    watchDeferredAccount();
    if (done()) { return; }
    setTimeout(step1, 400);
  }

  window.HKONB = {v: 2, start: step1, done: done, finish: finish, active: function () { return !done(); }};

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
