/* ==========================================================================
   hk-reader-header.js  ·  v1
   عنوان القصة + عنوان الفصل في هيدر القارئ (#s-read).

   - الاتجاه: dir="auto" على كل عنصر + unicode-bidi:isolate في الـCSS،
     فالعربي بيتقرا RTL والإنجليزي LTR في نفس السطر من غير ما يتلخبطوا.
   - القص: بيحصل على حدود الكلمات وبعده «…» (مش قص في نص كلمة)،
     وبحد أقصى سطرين للعنوان وسطرين للفصل على 360.
   - الوضع: سطر واحد لما العنوانين يدخلوا جنب زرار الرجوع، وغير كده
     الفصل بينزل سطر تحت العنوان بنفس العرض الكامل.
   - بيعيد الحساب مع renderChapter، تغيير حجم الشاشة، تحميل الخطوط،
     وتبديل لغة الواجهة.

   يتحمّل بعد hk-declutter.js.
   ========================================================================== */
(function () {
  'use strict';

  var ROW      = '#s-read .rhead .row';
  var TTL      = '#rTitle';
  var CHAP     = '#rChap';
  var MAX_TTL  = 2;    /* سطرين كتير على 360 */
  var MAX_CHAP = 2;
  var BTN_W    = 44;
  var GAPS     = 20;   /* gap 10 + gap 10 */

  function q(sel) { return document.querySelector(sel); }

  /* آخر نص كتبناه بإيدينا — نفرّق بيه بين كتابتنا وكتابة طبقة اللغة */
  function write(el, text) {
    if (el.__hkLast === text) return;
    el.__hkLast = text;
    el.textContent = text;
  }
  function syncFull(el) {
    if (el.__hkFull == null || el.textContent !== el.__hkLast) {
      el.__hkFull = el.textContent;
    }
  }
  function fullText(el) {
    return (el.__hkFull != null ? el.__hkFull : el.textContent);
  }

  /* هل النص بيدخل في maxLines سطر؟
     scrollHeight بيزيد 2–4px عن علو السطور بسبب حبر الخط (descenders)،
     فبنسمح بـ5px فرق قبل ما نعتبره محتاج قص. */
  function fitsLines(el, maxLines) {
    var lh = parseFloat(getComputedStyle(el).lineHeight);
    if (!lh || !isFinite(lh)) lh = parseFloat(getComputedStyle(el).fontSize) * 1.3;
    return el.scrollHeight <= Math.round(lh * maxLines) + 5;
  }

  /* عرض النص على سطر واحد من غير ما نلمس العنصر */
  function naturalWidth(el, text) {
    var cs = getComputedStyle(el);
    var s = document.createElement('span');
    s.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;' +
      'white-space:nowrap;padding:0;border:0;margin:0;' +
      'font-family:' + cs.fontFamily + ';font-size:' + cs.fontSize +
      ';font-weight:' + cs.fontWeight + ';letter-spacing:' + cs.letterSpacing +
      ';line-height:' + cs.lineHeight;
    s.textContent = text;
    document.body.appendChild(s);
    var w = s.getBoundingClientRect().width;
    document.body.removeChild(s);
    return w;
  }

  /* قص على حدود الكلمات لحد maxLines سطر */
  function fitLines(el, maxLines) {
    var text = fullText(el);
    el.removeAttribute('title');
    write(el, text);
    if (fitsLines(el, maxLines)) return;

    var words = text.split(/\s+/).filter(Boolean);
    var lo = 1, hi = words.length, best = 0, mid;
    while (lo <= hi) {
      mid = (lo + hi) >> 1;
      write(el, words.slice(0, mid).join(' ') + '…');
      if (fitsLines(el, maxLines)) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
    }
    if (best > 0 && best < words.length) {
      write(el, words.slice(0, best).join(' ') + '…');
      el.setAttribute('title', text);          /* النص الكامل عند الضغط المطوّل */
      el.setAttribute('aria-label', text);
    } else {
      write(el, text);                         /* كلمة واحدة طويلة: نسيبها للـCSS */
    }
  }

  var scheduled = false;
  function run() {
    scheduled = false;
    var row = q(ROW), ttl = q(TTL), chap = q(CHAP);
    if (!row || !ttl || !chap) return;

    if (ttl.getAttribute('dir') !== 'auto') ttl.setAttribute('dir', 'auto');
    if (chap.getAttribute('dir') !== 'auto') chap.setAttribute('dir', 'auto');

    var btn = row.querySelector('.iconbtn');
    if (btn) btn.setAttribute('aria-label', document.body.classList.contains('hk-en') ? 'Back' : 'رجوع');

    /* النص الكامل: لو حد غيّره من برّه (طبقة اللغة) نحدّثه، وإلا نفضل
       محتفظين بالنص الأصلي بعد أي قص عملناه */
    syncFull(ttl);
    syncFull(chap);
    write(ttl, fullText(ttl));
    write(chap, fullText(chap));

    var avail = row.clientWidth - 4;                      /* padding 2px × 2 */
    var need = naturalWidth(ttl, fullText(ttl)) +
               naturalWidth(chap, fullText(chap)) + BTN_W + GAPS + 10;

    if (avail > 0 && need <= avail) {
      row.classList.add('hk-rh-one');                     /* سطر واحد: الاتنين داخلين */
    } else {
      row.classList.remove('hk-rh-one');
      fitLines(ttl, MAX_TTL);
      fitLines(chap, MAX_CHAP);
    }
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    if (window.requestAnimationFrame) requestAnimationFrame(run);
    else setTimeout(run, 16);
  }

  /* لو حد تاني غيّر النص (طبقة اللغة مثلًا) نعيد الحساب على النص الجديد */
  function watch(el) {
    if (!el || !window.MutationObserver) return;
    var mo = new MutationObserver(function () {
      if (el.textContent !== el.__hkLast) {
        el.__hkFull = el.textContent;
        schedule();
      }
    });
    mo.observe(el, { childList: true, characterData: true, subtree: true });
  }

  /* نلفّ renderChapter بعد كل الملفات اللي بتلفها */
  function hookRender() {
    var orig = window.renderChapter;
    if (typeof orig !== 'function' || orig.__hkRH) return;
    var wrapped = function () {
      var r = orig.apply(this, arguments);
      schedule();
      return r;
    };
    wrapped.__hkRH = true;
    window.renderChapter = wrapped;
  }

  /* سطر المصدر (#hkSrc) بيتعمل من cleanup.js وقت فتح القصة، فالرأس كان
     بينط من 81 لـ109px أول ما يفتح. هنا بنحجز مكانه من أول رسم. */
  function reserveSrc() {
    var head = q('#s-read .rhead');
    if (!head || document.getElementById('hkSrc')) return;
    var d = document.createElement('div');
    d.id = 'hkSrc';
    d.setAttribute('data-reserve', '1');
    head.appendChild(d);
  }

  function init() {
    reserveSrc();
    var ttl = q(TTL), chap = q(CHAP);
    if (!ttl || !chap) return;
    watch(ttl);
    watch(chap);
    hookRender();
    run();
    setTimeout(run, 120);
    setTimeout(run, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  window.addEventListener('load', function () { setTimeout(schedule, 60); });
  window.addEventListener('resize', schedule);
  window.addEventListener('orientationchange', schedule);
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(schedule);
  }
})();
