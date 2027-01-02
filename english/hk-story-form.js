/* حكايات · شكل القصة زي كتاب صور (Phase 2)
   غلاف مصوّر قبل القراءة، فقرات نثرية متصلة (مش كروت جمل منفصلة)،
   فقاعات حوار بشخصيات، نقاط تقدم فصول، سؤال توقّع جوه القصة،
   نقاط لمس على الصورة تعلّم كلمات، ووضع استماع فقط.
   بيشتغل فوق القارئ الحالي من غير ما يكسر الصوت أو التنقل. */
(function () {
  'use strict';
  if (window.HKStoryForm) return;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function storyById(id) { return (window.STORIES || []).filter(function (s) { return s && s.id === id; })[0]; }
  function artFor(st, ch) {
    try { if (typeof CHAPTER_ART === 'function') return CHAPTER_ART(st, ch || 0, ((st.chapters || [])[ch || 0] || {}).title || ''); } catch (e) {}
    try { if (window.ART && ART[st.art]) return ART[st.art]; } catch (e) {}
    return '<div style="height:100%;display:flex;align-items:center;justify-content:center;font-size:64px">🦊</div>';
  }
  function progressOf(st) {
    try {
      var done = JSON.parse(localStorage.getItem('hkDone') || '{}');
      if (done && typeof done === 'object' && done[st.id]) return 100;
      var pos = Number(window.S && S.pos && S.pos[st.id]) || 0;
      if (!st.chapters || !st.chapters.length) return 0;
      return Math.max(0, Math.min(100, Math.round(pos / st.chapters.length * 100)));
    } catch (e) { return 0; }
  }
  function validKeys(st) {
    return (Array.isArray(st.key) ? st.key : []).filter(function (k) { return k && k.w; });
  }

  /* ---------- بطاقة الغلاف ---------- */
  var origOpen = null, pendingId = null;
  function showCover(st) {
    closeCover();
    /* المكتبة/أي مسار بيفتح الغلاف مباشرة لازم يظبط pendingId،
       وإلا «ابدأ الحكاية» بينادي startStory(null) ومفيش حاجة بتفتح. */
    if (st && st.id) { pendingId = st.id; }
    var mins = Number(st.minutes) > 0 ? Math.round(Number(st.minutes))
      : Math.max(2, Math.round((Number(st.words) || 180) / 60));
    var keys = validKeys(st).slice(0, 6);
    var pct = progressOf(st);
    var el = document.createElement('div');
    el.id = 'hkCover';
    el.innerHTML = '<div class="hkc-card" role="dialog" aria-modal="true" aria-label="' + esc(st.titleAr || st.title) + '">' +
      '<div class="hkc-art">' + artFor(st, 0) + '</div><div class="hkc-body">' +
      '<h2 lang="en" dir="ltr" style="text-align:left">' + esc(st.title) + '</h2>' +
      '<div class="hkc-ar">' + esc(st.titleAr || '') + '</div>' +
      '<p class="hkc-teaser">' + esc(st.teaserAr || st.teaser || '') + '</p>' +
      '<div class="hkc-meta"><span class="hkc-chip lv">' + esc(st.level || '') + '</span>' +
      '<span class="hkc-chip">⏱ ' + mins + ' دقايق</span>' +
      '<span class="hkc-chip">📖 ' + ((st.chapters || []).length) + ' فصول</span>' +
      '<span class="hkc-chip">✨ ' + keys.length + ' كلمات جديدة</span></div>' +
      (keys.length ? '<div class="hkc-words">كلمات هتقابلها: ' + keys.map(function (k) { return '<b dir="ltr">' + esc(k.w) + '</b> ' + esc(k.ar || ''); }).join(' · ') + '</div>' : '') +
      (pct ? '<div style="margin-top:12px;font-weight:800">تقدمك ' + pct + '%</div><div class="hkc-bar"><i style="width:' + pct + '%"></i></div>' : '') +
      '<button class="hkc-start" id="hkcStart">' + (pct ? 'كمّل الحكاية 🦊' : 'ابدأ الحكاية 🦊') + '</button>' +
      '<button class="hkc-share" id="hkcShare">شارك الحكاية 🔗</button>' +
      '<button class="hkc-close" id="hkcClose">مش دلوقتي</button></div></div>';
    document.body.appendChild(el);
    $('hkcStart').onclick = function () {
      if (this.disabled) return; this.disabled = true;
      var id = pendingId;
      closeCover();
      /* «ابدأ الحكاية» لازم تفتح القارئ فعلًا. سلسلة الـwrappers على
         window.openStory بتتكسر لما أكتر من موديول يلفّها، فبنجرّب بالترتيب:
         startStory (مدخل القارئ في app.v5) → النسخة الخام → اللي اتخزن. */
      var openers = [window.startStory, window.__hkRawStartStory, window.__hkRawOpenStory, origOpen];
      for (var i = 0; i < openers.length; i++) {
        var fn = openers[i];
        if (typeof fn !== 'function') continue;
        try { fn.call(window, id); return; }
        catch (e) { try { console.error('hkcStart: opener ' + i + ' failed', e); } catch (x) {} }
      }
      try { console.error('hkcStart: مفيش دالة تفتح القصة', { id: id, hasStart: typeof window.startStory }); } catch (x) {}
      this.disabled = false;
    };
    $('hkcClose').onclick = closeCover;
    $('hkcShare').onclick = function () { shareStory(st); };
    el.addEventListener('click', function (e) { if (e.target === el) closeCover(); });
    /* Phase7 QA: التركيز يدخل الحوار وEscape يقفله (قارئ شاشة/كيبورد) */
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeCover(); });
    try { $('hkcStart').focus(); } catch (e) {}
    /* Phase8 a11y: حبس تركيز + رجوعه للي فتح الغلاف */
    if (window.HKA11Y) HKA11Y.trap(el, { close: closeCover, initial: '#hkcStart' });
  }
  function closeCover() { var el = $('hkCover'); if (window.HKA11Y && el) HKA11Y.release(el); if (el) el.remove(); }
  /* Phase7 QA: مشاركة برابط عميق #story=<id> — العنوان والمستوى من بيانات
     القصة نفسها، والادعاءات هي اللي التطبيق بيعملها فعلًا بس. */
  function shareStory(st) {
    var url = '';
    try { url = location.href.split('#')[0] + '#story=' + encodeURIComponent(st.id); } catch (e) {}
    var text = '📖 «' + (st.titleAr || st.title) + '» (' + st.title + ') — قصة إنجليزي مستوى ' +
      (st.level || '') + ' من تطبيق حكايات: مجاني، من غير إعلانات ولا حساب، وبيشتغل أوفلاين بعد أول فتح.';
    function done(msg) { if (typeof toast === 'function') toast(msg); }
    try {
      if (navigator.share) {
        navigator.share({ title: 'حكايات — ' + (st.titleAr || st.title), text: text, url: url })
          .catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text + '\n' + url).then(
          function () { done('اتنسخ رابط الحكاية ✓ ابعته للي تحب'); },
          function () { done(url); });
        return;
      }
    } catch (e) {}
    done(url);
  }

  /* ---------- تحسين صفحة الفصل ---------- */
  function enhanceChapter() {
    var st = window.R && R.story, box = $('rText');
    if (!st || !box || !st.chapters || !st.chapters[R.ch]) return;
    var ch = st.chapters[R.ch], sents = Array.isArray(ch.sentences) ? ch.sentences : [];
    /* صورة الفصل */
    var art = $('rArt');
    if (art && typeof CHAPTER_ART === 'function') {
      try { art.innerHTML = CHAPTER_ART(st, R.ch, ch.title || ''); } catch (e) {}
      art.setAttribute('role', 'img');
      art.setAttribute('aria-label', 'رسمة ' + (ch.title || 'الفصل'));
    }
    /* نقاط تقدم الفصول */
    var chap = $('rChap');
    if (chap && !$('hkDots')) {
      var dots = document.createElement('div');
      dots.id = 'hkDots'; dots.className = 'hk-dots';
      chap.parentNode.insertBefore(dots, chap.nextSibling);
    }
    var d = $('hkDots');
    if (d) d.innerHTML = st.chapters.map(function (_, i) {
      return '<i class="' + (i === R.ch ? 'on' : i < R.ch ? 'done' : '') + '"></i>';
    }).join('');
    /* فقرات نثرية + فقاعات حوار: ننقل عناصر الجمل نفسها (الصوت والمزامنة يفضلوا شغالين) */
    if (!box.dataset.hkForm) {
      box.dataset.hkForm = '1';
      var nodes = Array.prototype.slice.call(box.querySelectorAll('.sent'));
      var frag = document.createDocumentFragment(), para = null;
      nodes.forEach(function (node, i) {
        var meta = sents[i] || {};
        if (meta.sp) {
          para = null;
          var bub = document.createElement('div'); bub.className = 'hk-bubble';
          bub.innerHTML = '<div class="hk-ava">' + esc(String(meta.sp).charAt(0)) + '</div>' +
            '<div class="hk-bbody"><div class="hk-bname" dir="ltr">' + esc(meta.sp) + '</div></div>';
          bub.querySelector('.hk-bbody').appendChild(node);
          frag.appendChild(bub);
        } else {
          if (!para || meta.p) { para = document.createElement('p'); para.className = 'hk-para'; frag.appendChild(para); }
          para.appendChild(node);
          para.appendChild(document.createTextNode(' '));
        }
      });
      box.innerHTML = ''; box.appendChild(frag);
    }
    /* نقاط لمس: كلمات الفصل الجديدة على الصورة */
    var old = $('hkHot'); if (old) old.remove();
    var text = sents.map(function (s) { return s && s.en ? String(s.en).toLowerCase() : ''; }).join(' ');
    function wordInChapter(w) {
      var re = new RegExp('\\b' + String(w).toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es|d|ed|ing)?\\b');
      return re.test(text);
    }
    var hot = validKeys(st).filter(function (k) { return wordInChapter(k.w); }).slice(0, 5);
    if (hot.length && art) {
      var wrap = document.createElement('div');
      wrap.id = 'hkHot'; wrap.className = 'hk-hotspots';
      wrap.innerHTML = '<span style="font-weight:900;align-self:center">👆 دوس واتعلم:</span>' + hot.map(function (k) {
        return '<button data-w="' + esc(k.w) + '" data-ar="' + esc(k.ar || '') + '">' + esc(k.w) + '</button>';
      }).join('');
      art.parentNode.insertBefore(wrap, art.nextSibling);
      wrap.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          b.classList.add('got'); b.textContent = b.dataset.w + ' = ' + b.dataset.ar;
          if (typeof speak === 'function') speak(b.dataset.w, 'en-US', 0.9);
          try {
            var got = JSON.parse(localStorage.getItem('hkCollected') || '{}');
            if (!got || typeof got !== 'object' || Array.isArray(got)) got = {};
            got[b.dataset.w.toLowerCase()] = b.dataset.ar;
            localStorage.setItem('hkCollected', JSON.stringify(got));
          } catch (e) {}
        };
      });
    }
    /* وضع استماع فقط */
    if (!$('hkListenOnly')) {
      var lb = document.createElement('button');
      lb.id = 'hkListenOnly'; lb.className = 'hk-listen-btn';
      lb.textContent = document.body.classList.contains('hk-listen-only')
        ? '👀 رجّع النص' : '🎧 اسمع بس (من غير نص)';
      lb.onclick = function () {
        var on = document.body.classList.toggle('hk-listen-only');
        lb.textContent = on ? '👀 رجّع النص' : '🎧 اسمع بس (من غير نص)';
      };
      box.parentNode.insertBefore(lb, box);
    }
    /* سؤال توقّع جوه القصة */
    var oldP = $('hkPredict'); if (oldP) oldP.remove();
    /* Phase 3: لحظة توقّع مولّدة لقصص B1-C2 اللي مفيهاش predict في البيانات:
       أنهي كلمة من كلمات القصة هتقابلها في الفصل ده؟ */
    if (!(ch.predict && ch.predict.q) && validKeys(st).length >= 3) {
      /* كلمة كاملة في الفصل، مش جزء من كلمة تانية (art جوه part) */
      var inCh = validKeys(st).filter(function (k) { return wordInChapter(k.w); });
      var outCh = validKeys(st).filter(function (k) { return !wordInChapter(k.w); });
      if (inCh.length && outCh.length >= 2) {
        var rightW = inCh[R.ch % inCh.length];
        var opts = [rightW.w, outCh[0].w, outCh[1].w].sort(function () { return Math.random() - .5; });
        ch = Object.assign({}, ch, { predict: {
          q: 'تفتكر أنهي كلمة هتقابلها في الفصل ده؟',
          options: opts, answer: opts.indexOf(rightW.w),
          why: rightW.w + ' = ' + (rightW.ar || '') + ' — دور عليها وانت بتقرا.'
        }});
      }
    }
    if (ch.predict && ch.predict.q && Array.isArray(ch.predict.options) && ch.predict.options.length >= 2) {
      var p = document.createElement('div');
      p.id = 'hkPredict'; p.className = 'hk-predict';
      p.innerHTML = '<h4>🦊 حكّاوي بيسألك</h4><div class="hk-pq">' + esc(ch.predict.q) + '</div>' +
        ch.predict.options.map(function (o, i) { return '<button data-i="' + i + '">' + esc(o) + '</button>'; }).join('') +
        '<div class="hk-why" aria-live="polite" aria-atomic="true"><img alt="حكّاوي" loading="lazy" decoding="async" width="52" height="52" src="brand/mascot-think.svg"><span></span></div>';
      box.parentNode.insertBefore(p, box.nextSibling);
      p.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          var right = +b.dataset.i === ch.predict.answer;
          b.classList.add(right ? 'right' : 'wrong');
          var why = p.querySelector('.hk-why');
          why.style.display = 'flex';
          why.querySelector('img').src = right ? 'brand/mascot-cheer.svg' : 'brand/mascot-kind.svg';
          why.querySelector('span').textContent = (right ? 'برافو! ' : 'قربت! ') + (ch.predict.why || '') + ' كمّل الفصل اللي بعده وشوف بنفسك.';
          p.querySelectorAll('button').forEach(function (x) { x.disabled = true; });
        };
      });
    }
  }

  function install() {
    if (typeof window.openStory === 'function' && !window.openStory.__hkForm) {
      origOpen = window.openStory;
      var wrapped = function (id) {
        var st = storyById(id);
        if (st && st.chapters && st.chapters.length && !st.isBook) { pendingId = id; showCover(st); return; }
        return origOpen(id);
      };
      wrapped.__hkForm = 1;
      window.openStory = wrapped;
    }
    if (typeof window.renderChapter === 'function' && !window.renderChapter.__hkForm) {
      var origRender = window.renderChapter;
      var wr = function () {
        var box = $('rText'); if (box) delete box.dataset.hkForm;
        var r = origRender.apply(this, arguments);
        try { enhanceChapter(); } catch (e) {}
        return r;
      };
      wr.__hkForm = 1;
      window.renderChapter = wr;
    }
  }
  install();
  var tries = 0, iv = setInterval(function () { install(); if (++tries > 40) clearInterval(iv); }, 500);
  window.HKStoryForm = { enhance: enhanceChapter, cover: showCover };
})();
