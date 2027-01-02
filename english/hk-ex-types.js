/* ============================================================================
   حكايات · hk-ex-types.js · v1
   أنواع تمرين جديدة في الدرس، كلها من الداتا الموجودة (مفيش محتوى مؤلَّف):
     meaning  الكلمة الإنجليزية → اختار المعنى العربي (3 اختيارات من نفس القصة)
     listen   يسمع الكلمة → يختارها من 3 كلمات
     spell    يسمع الكلمة → يكتبها
   بتشتغل على نفس محرّك lesson.js: بتضيف عناصر على مرحلة «التمارين» وترسمها
   بنفس العدّاد والنتيجة والأخطاء. مفيش لمس لملفات المحتوى.
   ES5 · مستقل · من غير مكتبات ولا شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKEXT) { return; }

  function curStory() {
    try { return (window.LES && LES.story) || (window.R && R.story) || null; } catch (e) { return null; }
  }
  /* مطابقة التهجي: الهمزة/الأبستروف والفرق البريطاني-الأمريكي مش غلطة إملاء.
     «dont» = «don't» و«color» = «colour». أي حاجة غير كده لسه بتتحسب غلط. */
  var SPELL_VAR = { colour: 'color', colours: 'colors', centre: 'center', centres: 'centers',
    theatre: 'theater', metre: 'meter', litre: 'liter', favourite: 'favorite', neighbours: 'neighbors',
    neighbour: 'neighbor', behaviour: 'behavior', flavour: 'flavor', humour: 'humor', labour: 'labor',
    honour: 'honor', jewellery: 'jewelry', defence: 'defense', offence: 'offense', licence: 'license',
    practise: 'practice', programme: 'program', catalogue: 'catalog', dialogue: 'dialog',
    judgement: 'judgment', fulfil: 'fulfill', enrol: 'enroll', travelled: 'traveled',
    travelling: 'traveling', cancelled: 'canceled', cancelled: 'canceled', realise: 'realize',
    realise: 'realize', organise: 'organize', apologise: 'apologize', recognise: 'recognize',
    analyse: 'analyze', grey: 'gray', towards: 'toward', learnt: 'learned', spelt: 'spelled' };
  function norm(x) {
    var s = String(x || '').toLowerCase().replace(/[\u2018\u2019']/g, '').replace(/[^a-z]/g, '');
    return SPELL_VAR[s] || s;
  }
  function shuffle(a) {
    var i, j, t;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function speak(txt) {
    try { if (typeof window.speak === 'function') { window.speak(txt, 'en-US', 0.82); return; } } catch (e) {}
    try {
      if (!window.speechSynthesis) { return; }
      var u = new SpeechSynthesisUtterance(txt); u.lang = 'en-US'; u.rate = 0.82;
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* كلمات القصة اللي ليها معنى عربي — من gloss نفسه */
  function pool(st) {
    var out = [], g = (st && st.gloss) || {}, k, ar;
    for (k in g) {
      if (!g.hasOwnProperty(k)) { continue; }
      ar = String(g[k] || '').trim();
      if (!/^[A-Za-z][A-Za-z' -]{2,}$/.test(k)) { continue; }     /* كلمة إنجليزية واحدة */
      if (k.indexOf(' ') > -1) { continue; }
      if (!ar || !/[\u0600-\u06FF]/.test(ar)) { continue; }        /* لازم معنى عربي */
      if (ar.length > 40) { continue; }
      out.push({ w: k, ar: ar });
    }
    return out;
  }
  function pick(arr, n, notW) {
    var c = arr.filter(function (x) { return x.w !== notW; });
    return shuffle(c).slice(0, n);
  }

  /* 3 تمارين متنوّعة لكل درس، من كلمات القصة نفسها */
  function build(st) {
    var p = pool(st);
    if (p.length < 4) { return []; }
    var long = p.slice().sort(function (a, b) { return b.w.length - a.w.length; });
    var items = [], used = {};
    var a = long[0], b = long[1] || long[0], c = long[2] || long[0];
    if (a) { items.push({ type: 'meaning', w: a.w, ar: a.ar, options: shuffle([a.ar].concat(pick(p, 2, a.w).map(function (x) { return x.ar; }))), answer: 0, why: a.w + ' = ' + a.ar }); used[a.w] = 1; }
    if (b) { items.push({ type: 'listen', w: b.w, options: shuffle([b.w].concat(pick(p, 2, b.w).map(function (x) { return x.w; }))), answer: 0, why: b.w }); used[b.w] = 1; }
    if (c) { items.push({ type: 'spell', w: c.w, ar: c.ar, why: c.w }); }
    /* الإجابة الصح بتتحسب بعد الخلط */
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.type === 'meaning') { it.answer = it.options.indexOf(it.ar); }
      if (it.type === 'listen') { it.answer = it.options.indexOf(it.w); }
      /* spelling مالوش اختيارات — مايتشالش مع اللي إجابته مش لاقية مكانها */
      if (it.type !== 'spell' && (it.answer == null || it.answer < 0)) { items.splice(i, 1); i--; }
    }
    return items;
  }

  /* ---------- إضافة الأنواع على مرحلة التمارين ---------- */
  var origStart = window.startExercises;
  if (typeof origStart === 'function') {
    window.startExercises = function (items, phase) {
      try {
        var reviewing = (typeof HKREV !== 'undefined' && HKREV && HKREV.on);
        if (phase === 'ex' && !reviewing && items && items.length) {
          var extra = build(curStory());
          if (extra.length) {
            var out = [], ei = 0, i;
            for (i = 0; i < items.length; i++) {
              out.push(items[i]);
              if ((i === 0 || i === 2) && ei < extra.length) { out.push(extra[ei++]); }
            }
            while (ei < extra.length) { out.push(extra[ei++]); }
            items = out;
          }
        }
      } catch (e) {}
      return origStart.call(this, items, phase);
    };
  }

  /* ---------- الرسم ---------- */
  /* الاستماع اختياري: التخطي بيعدّي التمرين من غير ما يتحسب غلط ولا يقفل الدرس */
  function skipListening(box) {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    if (typeof feedback === 'function') { feedback(true, 'تخطيت الاستماع — هو اختياري دايمًا 💛', box); }
    if (typeof continueBtn === 'function') { continueBtn(box); }
    else if (typeof nextExercise === 'function') { nextExercise(); }
  }
  function skipBtnHtml() {
    return '<button class="checkbtn" id="hkExSkipListen" style="margin:6px 0 10px">تخطي — الاستماع اختياري 💛</button>';
  }
  function wireSkip(box) {
    var b = box.querySelector('#hkExSkipListen');
    if (b) { b.onclick = function () { b.disabled = true; skipListening(box); }; }
  }
  function score(it, ok, box) {
    try { LES.all = LES.all || { correct: 0, total: 0, wrong: [] }; LES.all.total++; } catch (e) {}
    if (ok) { try { LES.correct++; LES.all.correct++; } catch (e) {} }
    else { try {
      /* التفاصيل اللي بتظهر في شاشة النتيجة: السؤال، اللي اخترته، الإجابة الصح */
      var _given = '';
      try {
        var _bad = box ? box.querySelector('.opt.bad') : null;
        var _sel = box ? box.querySelector('.opt.sel') : null;
        var _inp = box ? box.querySelector('#hkSpellIn') : null;
        if (_bad) { _given = (_bad.textContent || '').trim(); }
        else if (_sel) { _given = (_sel.textContent || '').trim(); }
        if (_inp && _inp.value) { _given = String(_inp.value); }
      } catch (e2) {}
      var _bw = String(it.w == null ? '' : it.w).replace(/[\s?!.\u061F\u060C]+$/g, '');
      var _q = it.type === 'spell' ? 'اسمع الكلمة واكتبها صح'
             : (it.type === 'listen' ? 'اسمع الكلمة واختارها'
             : (it.type === 'meaning' ? ('إيه معنى ' + _bw + '؟') : ''));
      var _cor = (it.options && it.options[it.answer] != null) ? String(it.options[it.answer]) : String(it.w || '');
      LES.wrong.push({ word: it.w, why: it.why || '', ex: it, q: _q, given: _given, correct: _cor });
    } catch (e) {} }
    try { if (typeof feedback === 'function') { feedback(ok, it.why || '', box); } } catch (e) {}
    try { if (typeof continueBtn === 'function') { continueBtn(box); } } catch (e) {}
  }
  function head() {
    try { if (typeof exBar === 'function') { return exBar(); } } catch (e) {}
    return '';
  }
  function renderMine(it) {
    var box = document.getElementById((window.LES && LES.phase === 'ex') ? 'exArea' : 'quizArea');
    if (!box) { return; }
    if (it.type === 'meaning') {
      var opts = it.options.map(function (o, i) { return '<button class="opt" data-i="' + i + '">' + o + '</button>'; }).join('');
      box.innerHTML = head() + '<div class="qtext">إيه معنى <bdi dir="ltr">' + it.w + '</bdi>؟</div>' +
        '<div class="opts">' + opts + '</div><div class="fb" id="fb"></div>' +
        '<button class="checkbtn" id="checkMcq" disabled>تحقق</button>';
      var picked = null;
      box.querySelectorAll('.opt').forEach(function (b2) {
        b2.onclick = function () {
          if (b2.disabled) { return; }
          box.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('sel'); });
          b2.classList.add('sel'); picked = +b2.dataset.i;
          var cb = box.querySelector('#checkMcq'); if (cb) { cb.disabled = false; }
        };
      });
      var cb0 = box.querySelector('#checkMcq');
      if (cb0) {
        cb0.onclick = function () {
          if (picked === null) { return; }
          var ok = (picked === it.answer);
          box.querySelectorAll('.opt').forEach(function (x, i) { x.disabled = true; x.classList.remove('sel'); if (i === it.answer) { x.classList.add('ok'); } });
          if (!ok) { box.querySelectorAll('.opt')[picked].classList.add('bad'); }
          speak(it.w);
          score(it, ok, box);
        };
      }
      return;
    }
    if (it.type === 'listen') {
      var lo = it.options.map(function (o, i) { return '<button class="opt" data-i="' + i + '" dir="ltr">' + o + '</button>'; }).join('');
      box.innerHTML = head() + '<div class="qtext">اسمع الكلمة واختارها</div>' +
        '<button class="checkbtn" id="hkExPlay" style="margin:6px 0 10px">🔊 اسمع تاني</button>' + skipBtnHtml() +
        '<div class="opts">' + lo + '</div><div class="fb" id="fb"></div>' +
        '<button class="checkbtn" id="checkMcq" disabled>تحقق</button>';
      var playBtn = box.querySelector('#hkExPlay');
      if (playBtn) { playBtn.onclick = function () { speak(it.w); }; }
      wireSkip(box);
      setTimeout(function () { speak(it.w); }, 220);
      var lp = null;
      box.querySelectorAll('.opt').forEach(function (b3) {
        b3.onclick = function () {
          if (b3.disabled) { return; }
          box.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('sel'); });
          b3.classList.add('sel'); lp = +b3.dataset.i;
          var cb1 = box.querySelector('#checkMcq'); if (cb1) { cb1.disabled = false; }
        };
      });
      var lcb = box.querySelector('#checkMcq');
      if (lcb) {
        lcb.onclick = function () {
          if (lp === null) { return; }
          var ok2 = (lp === it.answer);
          box.querySelectorAll('.opt').forEach(function (x, i) { x.disabled = true; x.classList.remove('sel'); if (i === it.answer) { x.classList.add('ok'); } });
          if (!ok2) { box.querySelectorAll('.opt')[lp].classList.add('bad'); }
          speak(it.w);
          score(it, ok2, box);
        };
      }
      return;
    }
    /* spell */
    box.innerHTML = head() + '<div class="qtext">اسمع الكلمة واكتبها صح</div>' +
      '<button class="checkbtn" id="hkExPlay2" style="margin:6px 0 10px">🔊 اسمع تاني</button>' + skipBtnHtml() +
      '<input class="hkl-in" id="hkSpellIn" type="text" dir="ltr" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="اكتب الكلمة اللي سمعتها" style="width:100%;padding:14px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;font:inherit;margin:4px 0 10px">' +
      '<div class="fb" id="fb"></div><button class="checkbtn" id="checkSpell">تحقق</button>';
    var inp = box.querySelector('#hkSpellIn');
    var pb = box.querySelector('#hkExPlay2');
    if (pb) { pb.onclick = function () { speak(it.w); }; }
    wireSkip(box);
    setTimeout(function () { speak(it.w); try { inp.focus(); } catch (e) {} }, 240);
    var sb = box.querySelector('#checkSpell');
    function checkSpell() {
      if (sb.getAttribute('data-done') === '1') { if (typeof nextExercise === 'function') { nextExercise(); } return; }
      var typed = norm(inp && inp.value);
      if (!typed) { try { inp.focus(); } catch (e) {} return; }
      var ok3 = (typed === norm(it.w));
      sb.setAttribute('data-done', '1');
      sb.textContent = 'كمّل ›';
      sb.onclick = checkSpell;
      if (inp) { inp.disabled = true; }
      score(it, ok3, box);
    }
    sb.onclick = checkSpell;
    if (inp) { inp.onkeydown = function (e) { if (e.key === 'Enter') { checkSpell(); } }; }
  }

  var origRender = window.renderExercise;
  if (typeof origRender === 'function') {
    window.renderExercise = function () {
      var it = null;
      try { it = (window.LES && LES.ex) ? LES.ex[LES.qi] : null; } catch (e) {}
      if (it && (it.type === 'meaning' || it.type === 'listen' || it.type === 'spell')) {
        try { renderMine(it); return; } catch (e) {}
      }
      return origRender.apply(this, arguments);
    };
  }

  window.HKEXT = { v: 2, build: build, pool: pool, skipListening: skipListening };
})();
