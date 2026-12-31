/* ============================================================================
   hk-pages.js — القارئ بالصفحات (بدل المقال الطويل)
   ----------------------------------------------------------------------------
   - نص الفصل بيتقسم صفحات بحسب ارتفاع الشاشة الفعلي ومقاس الخط (مش عدد جمل ثابت).
   - صفحة واحدة على الشاشة، مفيش سكرول جوه القارئ.
   - تنقّل: «السابق» / «التالي» + سوايب أفقي + مؤشر «3 / 7».
   - «اتكلم» بيقرا الصفحة الظاهرة بس.
   - الترجمة وكلمة-بكلمة شغالين على الصفحة الظاهرة (العناصر نفسها).
   - «الفصل اللي بعده» بيفضل زي ما هو (آخر صفحة).
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKPAGES && window.HKPAGES.v >= 1) { return; }
  var V = 1;
  var P = { pages: [], cur: 0, speaking: false, timer: null, idx: 0 };

  function el(id) { return document.getElementById(id); }
  function en() {
    try { if (document.body && document.body.classList.contains('hk-en')) { return true; } } catch (e) {}
    try { return String(localStorage.getItem('hk_lang_v1') || '').toLowerCase() === 'en'; } catch (e) { return false; }
  }
  function T(ar, e) { return en() ? e : ar; }

  function css() {
    if (el('hkPagesCSS')) { return; }
    var s = document.createElement('style');
    s.id = 'hkPagesCSS';
    s.textContent = [
      /* القارئ بقى شاشة واحدة مقفولة: مفيش سكرول */
      /* القارئ المقسّم بقى بيسكرول كصفحة واحدة: النص بيعيد الترتيب بدل ما يتقطع،
         والأزرار بتيجي بعده في نفس السكرول. */
      '#s-read.hk-paged.on{display:flex;flex-direction:column;height:100dvh;max-height:none!important;overflow-y:auto!important;overflow-x:hidden!important;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding-bottom:0}',
      '#s-read.hk-paged .reader-art{display:block!important;flex:0 0 auto;width:100%;height:auto!important;aspect-ratio:360/200;max-height:32vh;margin:0 auto 6px;overflow:hidden;border-radius:14px}',
      '#s-read.hk-paged .reader-art svg{width:100%!important;height:100%!important;display:block}',
      '#s-read.hk-paged .reader-art svg{width:100%!important;height:auto!important;max-height:32vh;display:block;margin:0 auto}',
      '#s-read.hk-paged #rAudio .audcred,#s-read.hk-paged #rAudio .audttl{display:none}',
      /* الصوت المسجّل بيظهر في الوضع المقسّم: الزرار اللي المستخدم شايفه يشغّل التسجيل نفسه.
         بنخفي بس المشغّل الأصلي القديم وزرار «اسمع الأول» بتاع app.v5. */
      '#s-read.hk-paged #rAudio{display:block}',
      '#s-read.hk-paged #rAudio audio,#s-read.hk-paged #rAudio #listenFirst{display:none}',
      /* النص ممنوع يتقطع: مساحة النص بتسكرول لوحدها لو الخط كبير (1.3x / 1.6x).
         touch-action:pan-y عشان السحب الرأسي يسكرول، والسحب الأفقي يفضل لتقليب الصفحة. */
      '#s-read.hk-paged #rText{flex:0 0 auto!important;min-height:0;height:auto!important;max-height:none!important;overflow:visible!important;touch-action:auto;margin:0!important;padding:10px 16px!important;font-size:21px!important;line-height:1.9!important}',
      '#s-read.hk-paged #rChap{flex:0 0 auto;white-space:normal!important;overflow:visible!important;height:auto!important;max-height:none!important;line-height:1.5!important}',
      /* العنوان والفصل بيكبروا مع الخط الكبير بدل ما يتقصّوا (كان 24 مقابل 19) */
      '#s-read.hk-paged .rhead{flex:0 0 auto!important;height:auto!important;max-height:none!important;overflow:visible!important}',
      '#s-read.hk-paged .rhead .ttl{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;display:block!important;-webkit-line-clamp:none!important;-webkit-box-orient:initial!important;-webkit-box-pack:initial!important;max-height:none!important;height:auto!important;min-height:0!important;line-height:1.4!important;padding-bottom:2px!important}',
      '#s-read.hk-paged .rhead{display:block!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:visible!important;padding-bottom:2px!important}',
      '#s-read.hk-paged #rText .sent{margin:0 0 10px}',
      '#s-read.hk-paged #rText .sent .ar{font-size:15px!important;line-height:1.6!important;margin-top:4px}',
      '#s-read.hk-paged .controls{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:8px;padding:6px 10px calc(28px + env(safe-area-inset-bottom,0px))!important;flex:0 0 auto!important;height:auto!important;min-height:56px!important;overflow:visible!important}',
      '#s-read.hk-paged .controls .ctl{display:flex!important;flex-wrap:nowrap!important;gap:8px}',
      '#s-read.hk-paged .controls button{flex:0 0 auto!important;white-space:nowrap!important}',
      'body:has(#s-read.hk-paged.on) nav.nav{display:none!important}',
      'body:has(#s-read.hk-paged.on) #hkpFab{display:none!important}',
      'body:has(#s-read.hk-paged.on) #s-read.hk-paged{padding-bottom:0!important}',
      '#s-read.hk-paged #hktfBar{flex:0 0 auto;margin:0 12px}',
      /* شريط الفصول لازم يفضل ظاهر: التنقل بين الصفحات جوه الفصل بس، والقصة ممكن يكون فيها 3 فصول */
      /* صف «الفصل اللي بعده / الفصل اللي فات» القديم بيتشال في وضع الصفحات:
         كان بيطلع زرار كبير تاني تحت صف التنقّل = نفس الزرار مرتين على الشاشة */
      '#s-read.hk-paged .chapnav{display:none!important}',
      '#s-read.hk-paged .controls{flex-wrap:wrap;overflow:visible}',
      '#s-read.hk-paged .controls .ctl{flex-wrap:nowrap;flex:0 0 auto}',
      '#s-read.hk-paged .controls button{flex:0 0 auto;white-space:nowrap}',
      '#s-read.hk-paged .controls{flex:0 0 auto;position:static;margin-top:0}',
      '.hk-pnav{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:8px 14px;background:var(--surface);border-top:1px solid var(--line)}',
      '.hk-pnav button{flex:1;min-height:46px;border-radius:14px;border:1px solid var(--line);background:var(--surface-2);color:var(--brand);font:700 15px/1 inherit;cursor:pointer}',
      '.hk-pnav button:disabled{opacity:.35;cursor:default}',
      '.hk-pnav button.nx{background:var(--brand);border-color:var(--brand);color:var(--on-brand);font-weight:800}',
      '.hk-pnav .cnt{font:800 14px/1 inherit;color:var(--ink-2);min-width:56px;text-align:center;direction:ltr}',
      '#rChap .hk-pgcount{display:inline-block;margin-inline-start:8px;font-weight:800;color:var(--brand);direction:ltr}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------------- التقسيم ---------------- */
  function avail(box) {
    var h = box.clientHeight || 0;
    if (h > 40) { return h; }
    /* احتياطي: لو لسه مفيش ارتفاع (أول رسم) نحسب من الشاشة */
    return Math.max(160, Math.round((window.innerHeight || 700) * 0.42));
  }

  function paginate() {
    var box = el('rText'), scr = el('s-read');
    if (!box || !scr || !scr.classList.contains('on')) { return; }
    var kids = [].slice.call(box.children);
    if (!kids.length) { return; }
    css();
    scr.classList.add('hk-paged');
    buildNav();

    /* في وضع الصفحات: الهيدر + النص + بار التنقل + الكنترولز بس */
    [].slice.call(scr.children).forEach(function (c) {
      if (!c.classList) { return; }
      if (c.classList.contains('rhead') || c.id === 'rText' || c.classList.contains('hk-pnav') || c.classList.contains('controls')) { return; }
      c.style.display = 'none';
    });
    kids.forEach(function (k) { k.style.display = ''; });
    /* الغرفة الحقيقية = ارتفاع الصندوق ناقص البادينج، والتقسيم بمواضع العناصر
       نفسها (مش مجموع الارتفاعات) عشان المسافات بين الجمل تتحسب */
    var cs = getComputedStyle(box);
    var room = box.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
    if (room < 80) { room = avail(box); }
    var boxTop = box.getBoundingClientRect().top;
    var pages = [[]];
    kids.forEach(function (k) {
      var r = k.getBoundingClientRect();
      var bottom = Math.ceil(r.bottom - boxTop);
      var last = pages[pages.length - 1];
      if (last.length && bottom > room) { pages.push([]); }
      pages[pages.length - 1].push(k);
    });
    var prevN = (P.pages && P.pages.length) || 0;
    var prevCur = P.cur || 0;
    /* الفصل اتغيّر؟ نبدأ من أول صفحة مهما كان عدد الصفحات.
       قبل كده لو عدد صفحات الفصل الجديد = عدد القديم، كنا بنحافظ على رقم الصفحة،
       فالمستخدم كان بيفتح الفصل الجديد على آخر صفحة (أو على صفحة فاضية). */
    var chKey = "";
    try { chKey = (window.R && R.story ? R.story.id : "") + ":" + (window.R ? R.ch : 0); } catch (e) { chKey = ""; }
    var sameCh = (P.chKey === chKey);
    P.chKey = chKey;
    P.pages = pages;
    if (sameCh && prevN === pages.length) {
      P.cur = Math.min(prevCur, Math.max(0, pages.length - 1));
    } else {
      /* فصل جديد: نرجع لآخر صفحة قراها المستخدم فيه، ولو مفيش سجل نبدأ من الأولى */
      var saved = rposGet(curStory(), curCh());
      P.cur = (saved != null && saved < pages.length) ? saved : 0;
    }
    if (P.cur >= pages.length) { P.cur = Math.max(0, pages.length - 1); }
    paint();
    /* تمريرة تانية بعد ما التخطيط يستقر (الخطوط بتتحمّل والتغليف بيتغيّر) */
    if (!P.again) {
      P.again = 1;
      setTimeout(function () { P.again = 0; try { paginate(); } catch (e) {} }, 320);
    }
  }

  function buildNav() {
    var scr = el('s-read');
    if (!scr || el('hkPnav')) { return; }
    var d = document.createElement('div');
    d.className = 'hk-pnav';
    d.id = 'hkPnav';
    d.innerHTML = '<button id="hkPrev" type="button">' + T('‹ السابق', '‹ Back') + '</button>' +
                  '<span class="cnt" id="hkPageCnt">1 / 1</span>' +
                  '<button id="hkNext" class="nx" type="button">' + T('التالي ›', 'Next ›') + '</button>';
    var text = el('rText');
    scr.insertBefore(d, text ? text.nextSibling : null);
    /* «السابق»: صفحة ورا، وفي أول صفحة بيرجع للفصل اللي فات (آخر صفحة فيه).
       قبل كده كان بيتعطّل في أول صفحة، ومكانش فيه زرار ظاهر يرجعك لفصل سابق. */
    el('hkPrev').onclick = function () {
      if (P.cur > 0) { go(P.cur - 1); return; }
      try {
        if (window.R && R.story && R.ch > 0) {
          R.ch--;
          if (typeof renderChapter === 'function') { renderChapter(); }
          try { P.again = 0; } catch (e) {}
          setTimeout(function () {
            try {
              if (P.pages && P.pages.length) { P.cur = P.pages.length - 1; paint(); }
            } catch (e) {}
          }, 60);
        }
      } catch (e) {}
    };
    /* «التالي»: صفحة جوه الفصل، وفي آخر صفحة بينقل للفصل اللي بعده (أو يفتح
       اختبار الكلمات في آخر فصل). قبل كده كان بيبقى disabled في آخر صفحة والمستخدم يقف. */
    el('hkNext').onclick = function () {
      if (P.cur < (P.pages.length || 1) - 1) { go(P.cur + 1); return; }
      try { if (typeof nextChapter === 'function') { nextChapter(); return; } } catch (e) {}
      try { go('s-path'); } catch (e) {}
    };

    /* سوايب أفقي على منطقة النص */
    var sx = 0, sy = 0, moved = false;
    if (text) {
      text.addEventListener('touchstart', function (e) {
        var t = e.touches[0]; sx = t.clientX; sy = t.clientY; moved = false;
      }, { passive: true });
      text.addEventListener('touchmove', function (e) {
        var t = e.touches[0];
        if (Math.abs(t.clientX - sx) > 30 && Math.abs(t.clientX - sx) > Math.abs(t.clientY - sy)) { moved = true; }
      }, { passive: true });
      text.addEventListener('touchend', function (e) {
        if (!moved) { return; }
        var t = e.changedTouches[0], dx = t.clientX - sx;
        if (Math.abs(dx) < 45) { return; }
        /* RTL: السحب لليمين = الصفحة اللي بعدها */
        var rtl = getComputedStyle(document.body).direction !== 'ltr';
        if (dx > 0) { go(P.cur + (rtl ? 1 : -1)); } else { go(P.cur + (rtl ? -1 : 1)); }
      }, { passive: true });
    }
  }

  function go(i) {
    if (i < 0 || i >= P.pages.length || i === P.cur) { return; }
    stopSpeak();
    P.cur = i;
    rposSet(curStory(), curCh(), i);
    paint();
  }

  /* آخر صفحة قراها المستخدم في كل فصل — بنرجع لها زي أي تطبيق قراءة */
  var K_RPOS = "hk_rpos_v1";
  function rposAll() { try { return JSON.parse(localStorage.getItem(K_RPOS) || "{}") || {}; } catch (e) { return {}; } }
  function rposGet(story, ch) {
    try {
      var a = rposAll(), s = a[story];
      return (s && typeof s[ch] === "number" && s[ch] >= 0) ? s[ch] : null;
    } catch (e) { return null; }
  }
  function rposSet(story, ch, pg) {
    try {
      if (!story || ch == null || pg == null) { return; }
      var a = rposAll();
      a[story] = a[story] || {};
      a[story][ch] = pg;
      localStorage.setItem(K_RPOS, JSON.stringify(a));
    } catch (e) {}
  }
  function curStory() { try { return (window.R && R.story && R.story.id) || ""; } catch (e) { return ""; } }
  function curCh() { try { return (window.R && typeof R.ch === "number") ? R.ch : 0; } catch (e) { return 0; } }

  function paint() {
    var box = el('rText');
    if (!box) { return; }
    [].slice.call(box.children).forEach(function (k) { k.style.display = 'none'; });
    (P.pages[P.cur] || []).forEach(function (k) { k.style.display = ''; });
    box.scrollTop = 0;

    var n = P.pages.length || 1;
    var cnt = el('hkPageCnt');
    if (cnt) { cnt.textContent = (P.cur + 1) + ' / ' + n; }
    var pv = el('hkPrev'), nx = el('hkNext');
    if (pv) {
      /* مفعّل دايمًا إلا في أول صفحة من أول فصل (مفيش حاجة وراه) */
      var atStart = false;
      try { atStart = (P.cur === 0) && (!window.R || !R.story || !R.ch || R.ch <= 0); } catch (e) { atStart = false; }
      pv.disabled = atStart;
      try {
        if (P.cur === 0 && !atStart) { pv.textContent = T('‹ الفصل اللي فات', '‹ Back a chapter'); }
        else { pv.textContent = T('‹ السابق', '‹ Back'); }
      } catch (e) {}
    }
    if (nx) {
      /* ممنوع زرار تنقّل مقفول: النص بيقول هو هيعمل إيه */
      nx.disabled = false;
      try {
        if (P.cur < n - 1) { nx.textContent = T('التالي ›', 'Next ›'); }
        else {
          var lastCh = true;
          try { lastCh = !window.R || !R.story || !R.story.chapters || R.ch >= R.story.chapters.length - 1; } catch (e) { lastCh = true; }
          var hasLesson = false;
          try { hasLesson = !!(typeof lessonOf === 'function' && R.story && lessonOf(R.story.id)); } catch (e) { hasLesson = false; }
          nx.textContent = lastCh ? (hasLesson ? T('اختبار الكلمات ›', 'Word test ›') : T('خلّص القصة ›', 'Finish ›'))
                                  : T('الفصل اللي بعده ›', 'Next chapter ›');
          if (lastCh) { try { if (typeof hkStepMark === 'function' && R.story) hkStepMark(R.story.id, 2); } catch (e) {} }
        }
      } catch (e) { nx.textContent = T('التالي ›', 'Next ›'); }
    }

    /* مؤشر جنب عنوان الفصل */
    /* مؤشر الصفحات في شريط التنقّل بس (#hkPageCnt). كان فيه بادج تاني جنب عنوان الفصل
       وbidi.js بيحوّله لـbdi فيضيع، وكل إعادة رسم كانت بتضيف واحد جديد = "1 / 21 / 21 / 2".
       مفيش داعي لمؤشرين. */
    var chap = el('rChap');
    if (chap) {
      var stale = chap.querySelectorAll('.hk-pgcount, bdi.hkb');
      for (var bi = 0; bi < stale.length; bi++) {
        var t = (stale[bi].textContent || '').trim();
        if (/^[0-9]+\s*\/\s*[0-9]+$/.test(t)) { stale[bi].parentNode.removeChild(stale[bi]); }
      }
    }

    /* زرار «الفصل اللي بعده» يبان بس في آخر صفحة */
    var rn = el('rNext');
    if (rn) { rn.style.visibility = (P.cur >= n - 1) ? '' : 'hidden'; }
    var rp = el('rPrev');
    if (rp) { rp.style.visibility = (P.cur === 0) ? '' : 'hidden'; }
  }

  /* ---------------- الصوت: الصفحة الظاهرة بس ---------------- */
  function pageSentences() {
    var out = [];
    (P.pages[P.cur] || []).forEach(function (k) {
      if (!k.classList || !k.classList.contains('sent')) { return; }
      var si = parseInt(k.getAttribute('data-s'), 10);
      if (!isNaN(si)) { out.push({ el: k, si: si }); }
    });
    return out;
  }

  function clearHi() {
    [].slice.call(document.querySelectorAll('#rText .w.on')).forEach(function (w) { w.classList.remove('on'); });
  }

  function stopSpeak() {
    P.speaking = false;
    if (P.timer) { clearTimeout(P.timer); P.timer = null; }
    try { if (window.speechSynthesis) { speechSynthesis.cancel(); } } catch (e) {}
    clearHi();
    var b = el('rPlay');
    if (b) { b.textContent = T('▶ اتكلم', '▶ Speak'); }
    try { if (window.R) { R.playing = false; } } catch (e) {}
  }

  function speakPage() {
    var story = null;
    try { story = window.R && R.story; } catch (e) {}
    if (!story) { return; }
    var ch = story.chapters[R.ch];
    if (!ch) { return; }
    var list = pageSentences();
    if (!list.length) { return; }
    var rate = (window.R && R.rate) || 1;
    P.speaking = true;
    P.idx = 0;
    var b = el('rPlay');
    if (b) { b.textContent = T('⏸ وقف', '⏸ Stop'); }

    function sayOne() {
      if (!P.speaking) { return; }
      if (P.idx >= list.length) { stopSpeak(); return; }
      var item = list[P.idx];
      var sen = ch.sentences[item.si];
      if (!sen) { P.idx++; P.timer = setTimeout(sayOne, 60); return; }
      clearHi();
      var ws = [].slice.call(item.el.querySelectorAll('.w'));
      var k = 0;
      var step = Math.max(260, Math.round(560 / Math.max(0.5, rate)));
      (function tick() {
        if (!P.speaking) { return; }
        if (k > 0 && ws[k - 1]) { ws[k - 1].classList.remove('on'); }
        if (k < ws.length) { ws[k].classList.add('on'); k++; P.timer = setTimeout(tick, step); }
      })();
      try {
        if (typeof window.speak === 'function') {
          window.speak(sen.en, 'en-US', rate, function () {
            if (!P.speaking) { return; }
            P.idx++;
            P.timer = setTimeout(sayOne, 220);
          });
        } else {
          P.idx++;
          P.timer = setTimeout(sayOne, 1200 + sen.en.length * 55);
        }
      } catch (e) { P.idx++; P.timer = setTimeout(sayOne, 900); }
    }
    sayOne();
  }

  /* ---------------- التوصيل ---------------- */
  function wire() {
    /* زرار «اتكلم» بقى ملك app.v5.js: هو اللي بيشغّل الصوت وبيحرّك التظليل
       وبيعمل تسلسل الجمل. hk-pages كان بيسرق الضغطة وstopSpeak() بتحط
       R.playing=false فالسلسلة كلها تقف والزرار يفضل «وقف» وهو واقف. */
    var play = el('rPlay');
    if (play) { play.setAttribute('data-hkpages', '1'); }
    var ar = el('rAr'), w2w = el('rW2W');
    [ar, w2w].forEach(function (b) {
      if (!b || b.getAttribute('data-hkpages')) { return; }
      b.setAttribute('data-hkpages', '1');
      b.addEventListener('click', function () { setTimeout(paint, 0); }, true);
    });
  }

  function afterRender() {
    try {
      var scr = el('s-read');
      if (!scr || !scr.classList.contains('on')) { return; }
      paginate();
      wire();
    } catch (e) {}
  }

  /* نلتقط أي إعادة رسم للفصل: نراقب تغيّر محتوى #rText */
  function boot() {
    css();
    var box = el('rText');
    if (box) {
      var t = null;
      var mo = new MutationObserver(function () {
        if (t) { clearTimeout(t); }
        t = setTimeout(afterRender, 60);
      });
      mo.observe(box, { childList: true });
    }
    /* لو القارئ اتفتح بعدين */
    document.addEventListener('click', function (e) {
      var t2 = e.target;
      /* أزرار التقليب جوّه القارئ مش إعادة رسم — لو أعدنا الترقيم بيرجع لأول صفحة */
      if (t2 && t2.closest && t2.closest('#hkPnav')) { return; }
      if (t2 && t2.closest && t2.closest('.story,[data-open],.card')) { setTimeout(afterRender, 260); }
    }, true);
    /* تغيير مقاس الخط أو دوران الشاشة: أعد الحساب */
    var r = null;
    window.addEventListener('resize', function () { if (r) { clearTimeout(r); } r = setTimeout(afterRender, 220); });
    window.addEventListener('orientationchange', function () { setTimeout(afterRender, 320); });
    setTimeout(afterRender, 400);
  }

  window.HKPAGES = { v: V, paginate: paginate, go: go, state: function () { return { pages: P.pages.length, cur: P.cur }; } };

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }
})();
