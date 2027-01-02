/* ============================================================================
   حكايات · hk-a11y.js — طبقة وصول موحّدة (Phase 8)
   ----------------------------------------------------------------------------
   1) توحيد الوضع الليلي: كروت الوحدات (غلاف/قواعد/كتابة/أدوار/نطق/مهام/
      تمارين…) مكتوب لها ستايل غامق معتمد على body.hk-night، بس الكلاس ده
      مكانش بيتحط من أي كود — اللي بيتحط فعليًا html[data-theme] (hk-theme.js)
      وbody.hkp-night (زرار «وضع ليلي» في hk-pro). النتيجة كانت كروت كريمي
      فاتحة فوق ثيم غامق. هنا بنزامن: ثيم غامق (night/forest) أو hkp-night
      يدوي ⇒ body.hk-night، والعكس. + سد فجوات التباين جوه الكروت الغامقة
      (نصوص خافتة #5A6B73 كانت 2.65:1 على الغامق، وتغذية راجعة فاتحة بنص
      فاتح) — كل الأزواج المعدّلة ≥4.5:1 (محسوبة، شوف phase8-a11y.md).
   2) حبس تركيز + Escape + رجوع التركيز لكل حوار/شيت: مساعد مشترك
      window.HKA11Y.trap(el,{close,initial}) الوحدات بتناديه صراحة، ومراقب
      عام بيمسك أي [role=dialog]/[aria-modal] أو شيت معروف يظهر (إعدادات،
      بوب-أب كلمة، احتفال، أونبوردنج…) حتى لو الوحدة منادتش المساعد.
      مكدّس (stack): الحوار اللي فوق بس هو اللي بيرد على Tab/Escape،
      ولما يقفل التركيز بيرجع للعنصر اللي فتحه (أو للحوار اللي تحته).
   3) aria-live: منطقة إعلان مخفية بصريًا + مراقبة عناصر التغذية الراجعة
      وتشجيع حكّاوي، عشان «صح/غلط» تتسمع لقارئ الشاشة حتى لو العنصر
      اتبنى بـinnerHTML جاهز (منطقة live بتتولد بمحتواها مش بتتعلن دايمًا).
   4) أسماء لأزرار الأيقونة بس اللي لسه من غير aria-label (🔊 ؟ ⋯ ▶…).

   ES5، من غير مكتبات. بيتحمّل قبل وحدات الـpro في index.html.
   ========================================================================== */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') { return; }
  if (window.HKA11Y && window.HKA11Y.v >= 1) { return; }

  /* ================= 1) مزامنة الوضع الليلي ================= */
  function isDark() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'night' || t === 'forest') { return true; }
    return !!(document.body && document.body.classList.contains('hkp-night'));
  }
  function syncNight() {
    if (!document.body) { return; }
    var want = isDark();
    if (document.body.classList.contains('hk-night') !== want) {
      document.body.classList.toggle('hk-night', want);
    }
  }

  /* سد فجوات الكروت الغامقة: المحددات بخصوصية أعلى من ستايل الوحدات
     (html[data-theme] body … / body.hkp-night.hk-night …) عشان تكسب مهما
     كان ترتيب حقن ستايل الوحدة، وكلها جوه @media screen عشان الطباعة
     (بطاقات/شهادة) تفضل فاتحة. */
  function darkCss() {
    var P = ['html[data-theme="night"] body', 'html[data-theme="forest"] body',
             'body.hkp-night.hk-night'];
    function d(sel, decl) {
      return P.map(function (p) { return p + ' ' + sel; }).join(',') + '{' + decl + '}';
    }
    var INK = '#FFF8EF', MUT = '#C7D6DB', TEAL = '#7FD8D2', CARD = '#1D2A31',
        RAISED = '#24363F', LINE = '#33474F';
    var rules = [
      /* غلاف القصة + فقاعات/توقع/نقاط ساخنة في القارئ */
      d('#hkCover .hkc-teaser,#hkCover .hkc-words', 'color:' + MUT),
      d('#hkCover .hkc-words b', 'color:' + INK),
      d('#hkCover .hkc-close', 'color:' + MUT),
      d('#hkCover .hkc-chip', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE),
      d('#hkCover .hkc-chip.lv', 'background:#0B7C7C;color:#fff;border-color:#0B7C7C'),
      d('#hkCover .hkc-art', 'background:#24363F'),
      d('#hkCover .hkc-bar', 'background:#33474F'),
      d('.hk-bubble .hk-bbody', 'color:' + INK),
      d('.hk-bubble .hk-bname', 'color:' + TEAL),
      d('.hk-predict', 'color:' + INK),
      d('.hk-predict .hk-pq', 'color:' + MUT),
      d('.hk-predict button.right', 'background:#1E3A28;border-color:#57B26B;color:' + INK),
      d('.hk-predict button.wrong', 'background:#3A2222;border-color:#E58A8A;color:' + INK),
      d('.hk-hotspots button', 'color:' + TEAL + ';border-color:' + LINE),
      d('.hk-hotspots button.got', 'background:#0B7C7C;color:#fff;border-color:#0B7C7C'),
      /* مهام + مطابقة */
      d('#hkQuests', 'background:' + CARD + ';color:' + INK + ';border-color:' + LINE),
      d('#hkQuests .q', 'background:' + RAISED + ';border-color:' + LINE + ';color:' + INK),
      d('#hkQuests .q.done', 'background:#1E3A28;border-color:#57B26B'),
      d('#hkQuests .why', 'color:' + MUT),
      d('#hkMatch .card', 'background:' + CARD + ';color:' + INK),
      d('#hkMatch .card p', 'color:' + MUT + '!important'),
      d('#hkMatch .grid button', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE),
      d('#hkMatch .grid button.sel', 'background:#173A3A;border-color:#0FA3A3'),
      d('#hkMatch .grid button.got', 'background:#1E3A28;border-color:#57B26B'),
      d('#hkMatch .grid button.bad', 'background:#3A2222;border-color:#E58A8A'),
      /* جلسة اليوم + توقع (hk-pro) */
      d('.hkp-session', 'background:#1D2F27;color:#E8F2EC;border-color:#33503F'),
      d('.hkp-bubble', 'background:#243A2E;color:#E8F2EC;border-color:#33503F'),
      d('.hkp-chip', 'background:#243A2E;color:#E8F2EC;border-color:#33503F'),
      d('.hkp-tool', 'background:#243A2E;color:#E8F2EC;border-color:#33503F'),
      d('.hkp-predict', 'background:#17333A;color:' + INK + ';border-color:#24525B'),
      /* قواعد */
      d('#hkGR .sub', 'color:' + MUT),
      d('#hkGR .can', 'background:#173A3A;color:' + INK),
      d('#hkGR .ex', 'background:#2A2118;color:' + INK + ';border-color:#F77F36'),
      d('#hkGR .opt.right', 'background:#1E3A28;border-color:#57B26B;color:' + INK),
      d('#hkGR .opt.wrong', 'background:#3A2222;border-color:#E58A8A;color:' + INK),
      d('#hkGR .lvls button.on', 'background:#F77F36;color:#22303A;border-color:#D95F1E'),
      d('#hkGR .x', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE),
      d('#hkGR .done', 'color:#8FE3B0'),
      /* لعب أدوار */
      d('#hkRP .sub,#hkRP .note,#hkRP .scene small,#hkRP .opt small', 'color:' + MUT),
      d('#hkRP .fb', 'background:#173A3A;border-color:#0FA3A3;color:' + INK),
      d('#hkRP .btn.ghost,#hkRP .x', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE),
      d('#hkRP .btn.teal', 'background:#0B7C7C;color:#fff'),
      d('#hkRP .bub .who', 'color:#FFB27A'),
      d('#hkRP .bub.me .who', 'color:#fff'),
      /* نطق/ظل */
      d('#hkSP .sub,#hkSP .sent .ar', 'color:' + MUT),
      d('#hkSP .sent .w-ok', 'color:#8FE3B0'),
      d('#hkSP .sent .w-no', 'color:#FF9E96'),
      d('#hkSP .fb', 'background:#173A3A;border-color:#0FA3A3;color:' + INK),
      d('#hkSP .btn.ghost,#hkSP .x', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE),
      d('#hkSP .btn.teal', 'background:#0B7C7C;color:#fff'),
      d('#hkSP .lvls button.on', 'background:#0B7C7C;color:#fff;border-color:#0B7C7C'),
      d('#hkSP .steps span.on', 'background:#2A2118;color:' + INK + ';border-color:#F77F36'),
      /* كتابة */
      d('.hkw-goal,.hkw-meta', 'color:' + MUT),
      d('#hkwText', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE),
      d('.hkw-praise', 'color:' + TEAL),
      d('.hkw-model .note', 'color:' + TEAL),
      d('.hkw-btn.teal', 'background:#0B7C7C;color:#fff'),
      d('.hkw-btn.alt', 'background:#0F1A20;color:' + INK),
      /* تمارين */
      d('#hkExPro .hkxp-meta', 'color:' + MUT),
      d('#hkExPro .hkxp-fb.good', 'background:#1E3A28;border-color:#57B26B;color:' + INK),
      d('#hkExPro .hkxp-fb.bad', 'background:#3A2222;border-color:#E58A8A;color:' + INK),
      d('#hkExPro .hkxp-btn.teal', 'background:#0B7C7C;color:#fff'),
      /* اختبار نهاية المستوى */
      d('#hkExitTest .hket-sub,#hkExitTest .hket-meta', 'color:' + MUT),
      d('#hkExitTest .hket-main,#hkWeekPlan .hkwp-main,#hkFlashPrint .hkfp-print',
        'background:#F77F36;color:#22303A'),
      d('#hkExitTest .hket-alt', 'background:#0B7C7C;color:#fff'),
      d('#hkExitTest .hket-chip.on,#hkWeekPlan .hkwp-chip.on,#hkFlashPrint .hkfp-chip.on',
        'background:#0B7C7C;color:#fff;border-color:#0B7C7C'),
      d('#hkExitTest .hket-fb.bad', 'background:#2A2118;border-color:#8A5A2B;color:' + INK),
      d('#hkExitTest .hket-bar', 'background:#33474F'),
      /* بطاقات طباعة + خطة أسبوع */
      d('#hkFlashPrint .hkfp-sub,#hkFlashPrint .hkfp-note,#hkFlashPrint .hkfp-exar,' +
        '#hkFlashPrint .hkfp-foot', 'color:' + MUT),
      d('#hkWeekPlan .hkwp-sub,#hkWeekPlan .hkwp-slot .tx small', 'color:' + MUT),
      /* دليل */
      d('#hkGuide .hkg-actions button', 'background:#0B7C7C;color:#fff'),
      d('#hkGuide .hkg-actions button.alt', 'background:#F77F36;color:#22303A'),
      /* بوب-أب الكلمة (شيت القارئ) */
      d('#sheet .ctx', 'color:' + MUT),
      d('#sheet .close', 'color:' + MUT),
      d('#sheet .accents button', 'background:' + RAISED + ';color:' + INK + ';border-color:' + LINE)
    ];
    return '@media screen{' + rules.join('') + '}' +
      '.hk-sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;' +
      'overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}' +
      '[role="dialog"]:focus-visible{outline:3px solid #0FA3A3;outline-offset:2px}';
  }
  function injectCss() {
    if (document.getElementById('hkA11yCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hkA11yCSS';
    st.textContent = darkCss();
    (document.head || document.documentElement).appendChild(st);
  }

  /* ================= 3) منطقة إعلان aria-live ================= */
  var liveEl = null, liveTimer = null, lastAnnounced = '';
  function ensureLive() {
    if (liveEl && liveEl.parentNode) { return liveEl; }
    if (!document.body) { return null; }
    liveEl = document.createElement('div');
    liveEl.id = 'hkA11yLive';
    liveEl.className = 'hk-sr-only';
    liveEl.setAttribute('aria-live', 'polite');
    liveEl.setAttribute('aria-atomic', 'true');
    liveEl.setAttribute('role', 'status');
    document.body.appendChild(liveEl);
    return liveEl;
  }
  function announce(msg) {
    msg = String(msg == null ? '' : msg).replace(/\s+/g, ' ').trim();
    if (!msg || msg === lastAnnounced) { return; }
    lastAnnounced = msg;
    var el = ensureLive();
    if (!el) { return; }
    /* تصفير ثم كتابة: عشان نفس النص المتكرر يتعلن تاني */
    el.textContent = '';
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () { el.textContent = msg; }, 40);
  }
  /* عناصر تغذية راجعة/تشجيع: نصها الجديد بيروح لمنطقة الإعلان.
     (العناصر الثابتة منها واخدة aria-live في وحداتها كمان؛ الإعلان هنا
     بيغطي اللي بيتبني بـinnerHTML جاهز.) */
  var FEEDBACK = [
    '#hkExPro .hkxp-fb', '#hkGR .fb', '#hkRP .fb', '#hkSP .fb',
    '#hkExitTest .hket-fb', '#hkwPraise', '.hk-why span', '.hkp-predict-msg',
    '.hkf-say', '.hk-ce-title', '#toast', '#hkMatch h3',
    '.hkpp .mascot p', '#hkpFb', '.hkex-fb'
  ].join(',');
  var seenFeedback = (typeof WeakMap === 'function') ? new WeakMap() : null;
  function scanFeedback() {
    var nodes;
    try { nodes = document.querySelectorAll(FEEDBACK); } catch (e) { return; }
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], txt = (n.textContent || '').replace(/\s+/g, ' ').trim();
      var prev = seenFeedback ? seenFeedback.get(n) : n.__hkA11yTxt;
      if (prev === undefined) {
        /* أول مرة نشوف العنصر: لو اتولد بمحتوى (fb جاهز) نعلنه،
           بس مش عند تحميل الصفحة الأول (تشجيع ثابت في الرئيسية) */
        if (booted && txt && !n.closest('#hkpSession')) { announce(txt); }
      } else if (txt && txt !== prev && !n.getAttribute('aria-live')) {
        /* عنصر ثابت موسوم aria-live هيعلن نفسه — منعلنش مرتين */
        announce(txt);
      }
      if (seenFeedback) { seenFeedback.set(n, txt); } else { n.__hkA11yTxt = txt; }
      /* وسم العنصر نفسه كمنطقة live لو مش موسوم */
      if (!n.getAttribute('aria-live') && n.id !== 'toast') {
        n.setAttribute('aria-live', 'polite');
        n.setAttribute('aria-atomic', 'true');
      }
    }
    var toast = document.getElementById('toast');
    if (toast && !toast.getAttribute('aria-live')) {
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
    }
  }

  /* ================= 4) أسماء أزرار الأيقونة ================= */
  var ICON_LABELS = {
    '‹': 'رجوع', '›': 'التالي', '✕': 'إغلاق', '×': 'إغلاق', '✖': 'إغلاق',
    '←': 'رجوع', '→': 'التالي', '⏮': 'السابق', '⏭': 'التالي',
    '🔊': 'اسمع النطق', '🔈': 'اسمع النطق', '▶': 'تشغيل', '⏸': 'إيقاف مؤقت',
    '↻': 'إعادة', '🔁': 'إعادة', '؟': 'شرح', '?': 'شرح', '⋯': 'المزيد',
    '…': 'المزيد', '☰': 'القائمة', '⚙': 'الإعدادات', '⚙️': 'الإعدادات',
    '🔍': 'بحث', '＋': 'إضافة', '+': 'إضافة', '★': 'المفضلة', '☆': 'المفضلة'
  };
  function labelIconButtons() {
    var btns;
    try { btns = document.querySelectorAll('button'); } catch (e) { return; }
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute('aria-label') || b.getAttribute('aria-labelledby')) { continue; }
      var t = String(b.textContent || '').replace(/\s+/g, '');
      if (ICON_LABELS[t]) { b.setAttribute('aria-label', ICON_LABELS[t]); continue; }
      /* زرار فاضي النص (أيقونة SVG/صورة بس) وله title: العنوان يبقى الاسم */
      if (!t && b.getAttribute('title')) { b.setAttribute('aria-label', b.getAttribute('title')); }
    }
  }

  /* ================= 2) حبس التركيز ================= */
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),' +
    'select:not([disabled]),textarea:not([disabled]),summary,' +
    '[tabindex]:not([tabindex="-1"])';
  var stack = []; /* [{el, dialog, opener, close, hadFocus}] */

  function visible(el) {
    if (!el || !el.isConnected) { return false; }
    if (el.getAttribute && el.getAttribute('aria-hidden') === 'true') { return false; }
    var cs;
    try { cs = getComputedStyle(el); } catch (e) { return false; }
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') { return false; }
    var r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) { return false; }
    /* شيت منزلق بره الشاشة (transform) مش مفتوح */
    var vh = window.innerHeight || 0, vw = window.innerWidth || 0;
    if (vh && (r.bottom <= 0 || r.top >= vh)) { return false; }
    if (vw && (r.right <= 0 || r.left >= vw)) { return false; }
    return true;
  }
  function focusables(el) {
    var all = el.querySelectorAll(FOCUSABLE), out = [];
    for (var i = 0; i < all.length; i++) {
      var n = all[i];
      if (n.getAttribute('aria-hidden') === 'true') { continue; }
      var cs;
      try { cs = getComputedStyle(n); } catch (e) { continue; }
      if (cs.display === 'none' || cs.visibility === 'hidden') { continue; }
      out.push(n);
    }
    return out;
  }
  function dialogOf(el) {
    if (!el || !el.querySelector) { return el; }
    if (el.getAttribute && (el.getAttribute('role') === 'dialog' ||
        el.getAttribute('aria-modal') === 'true')) { return el; }
    return el.querySelector('[role="dialog"],[aria-modal="true"]') || el;
  }
  function entryFor(el) {
    for (var i = 0; i < stack.length; i++) {
      if (stack[i].el === el || stack[i].dialog === el ||
          (stack[i].el.contains && stack[i].el.contains(el) && el === stack[i].dialog)) {
        return stack[i];
      }
    }
    return null;
  }
  function focusEl(n) {
    if (!n || !n.focus) { return false; }
    try { n.focus({ preventScroll: true }); return true; }
    catch (e) { try { n.focus(); return true; } catch (e2) { return false; } }
  }

  /* trap(el, {close:fn, initial:selector|element, label:'اسم الحوار'})
     el ممكن يكون الغلاف (overlay) أو كارت الحوار نفسه. بيرجع release(). */
  function trap(el, opts) {
    opts = opts || {};
    if (!el) { return function () {}; }
    var existing = entryFor(el) || entryFor(dialogOf(el));
    if (existing) {
      if (opts.close) { existing.close = opts.close; }
      if (opts.initial) { existing.initial = opts.initial; }
      return function () { release(existing.el); };
    }
    var dialog = dialogOf(el);
    if (dialog && dialog.setAttribute) {
      if (!dialog.getAttribute('role')) { dialog.setAttribute('role', 'dialog'); }
      dialog.setAttribute('aria-modal', 'true');
      if (opts.label && !dialog.getAttribute('aria-label') &&
          !dialog.getAttribute('aria-labelledby')) {
        dialog.setAttribute('aria-label', opts.label);
      }
      if (!dialog.hasAttribute('tabindex')) { dialog.setAttribute('tabindex', '-1'); }
    }
    var entry = {
      el: el, dialog: dialog, close: opts.close || null,
      initial: opts.initial || null,
      opener: (document.activeElement && document.activeElement !== document.body &&
               !el.contains(document.activeElement)) ? document.activeElement : null,
      hadFocus: false
    };
    stack.push(entry);
    /* نقل التركيز لجوه — إلا لو الوحدة حطته جوه أصلًا (غلاف/كتابة) */
    setTimeout(function () {
      if (stack.indexOf(entry) < 0 || !visible(el)) { return; }
      var ae = document.activeElement;
      if (ae && el.contains(ae) && ae !== document.body) { entry.hadFocus = true; return; }
      var target = null;
      if (entry.initial) {
        target = typeof entry.initial === 'string'
          ? el.querySelector(entry.initial) : entry.initial;
      }
      if (!target) { target = dialog; }
      if (focusEl(target)) { entry.hadFocus = true; }
    }, 30);
    return function () { release(el); };
  }

  function release(el) {
    var entry = entryFor(el);
    if (!entry) { return; }
    var idx = stack.indexOf(entry);
    stack.splice(idx, 1);
    /* رجوع التركيز: للفاتح لو لسه موجود، وإلا للحوار اللي تحت، وإلا سيبه */
    var ae = document.activeElement;
    var focusLost = !ae || ae === document.body || entry.el.contains(ae) || !ae.isConnected;
    if (!focusLost) { return; }
    if (entry.opener && entry.opener.isConnected && visible(entry.opener)) {
      focusEl(entry.opener);
    } else if (stack.length) {
      var below = stack[stack.length - 1];
      if (visible(below.el)) { focusEl(below.dialog); }
    }
  }

  function findClose(entry) {
    if (entry.close) { return entry.close; }
    var el = entry.el, btns = el.querySelectorAll('button,[role="button"]'), i, b, t, lab;
    /* 1) زرار إغلاق صريح بالاسم/الكلاس */
    for (i = 0; i < btns.length; i++) {
      b = btns[i];
      lab = b.getAttribute('aria-label') || '';
      t = String(b.textContent || '').replace(/\s+/g, ' ').trim();
      if (b.hasAttribute('data-x') || /اقفل|إغلاق|close/i.test(lab) ||
          /^(اقفل|إغلاق|مش دلوقتي|تمام، اقفل|تمام|Close)$/.test(t) ||
          /(^|\s)(x|close|hkf-x|hkg-close)(\s|$)/.test(b.className || '') ||
          /Close$/.test(b.id || '')) {
        return (function (btn) { return function () { btn.click(); }; })(b);
      }
    }
    /* 2) تخطي الأونبوردنج */
    var skip = el.querySelector('#obSkip,.obskip');
    if (skip) { return function () { skip.click(); }; }
    return null;
  }

  document.addEventListener('keydown', function (e) {
    if (!stack.length) { return; }
    var entry = stack[stack.length - 1];
    if (!visible(entry.el)) { return; }
    if (e.key === 'Escape' || e.keyCode === 27) {
      var close = findClose(entry);
      if (close) {
        e.preventDefault();
        e.stopPropagation();
        try { close(); } catch (err) {}
        /* لو الإغلاق شال العنصر، release هتحصل من المراقب؛
           لو فضل (شيت بيخفي نفسه) نحرر هنا بعد لحظة */
        setTimeout(function () { if (!visible(entry.el)) { release(entry.el); } }, 60);
      }
      return;
    }
    if (e.key !== 'Tab') { return; }
    var list = focusables(entry.el);
    if (!list.length) { e.preventDefault(); focusEl(entry.dialog); return; }
    var ae = document.activeElement;
    var idx = list.indexOf(ae);
    if (idx < 0) {
      /* التركيز بره الحوار (أو على الكارت نفسه): Tab يدخّله من الطرف الصح */
      e.preventDefault();
      focusEl(e.shiftKey ? list[list.length - 1] : list[0]);
    } else if (e.shiftKey && idx === 0) {
      e.preventDefault();
      focusEl(list[list.length - 1]);
    } else if (!e.shiftKey && idx === list.length - 1) {
      e.preventDefault();
      focusEl(list[0]);
    }
  }, true);

  document.addEventListener('focusin', function (e) {
    if (!stack.length) { return; }
    var entry = stack[stack.length - 1];
    if (entry.el.contains(e.target)) { entry.hadFocus = true; }
  }, true);

  /* حوارات/شيتات معروفة من غير role=dialog في كودها */
  var KNOWN = [
    ['#sheet.on', 'الكلمة ومعناها'],
    ['#hkMatch .card', 'لعبة المطابقة'],
    ['#hkMoreSheet.on .box', 'المزيد'],
    ['.hk-ce-card', 'إنجاز'],
    ['#hkLang.on', 'اختيار اللغة']
  ];
  function scanDialogs() {
    var found = [], seen = [];
    var nodes = document.querySelectorAll('[role="dialog"],[aria-modal="true"]');
    var i, n;
    for (i = 0; i < nodes.length; i++) { found.push([nodes[i], null]); }
    for (i = 0; i < KNOWN.length; i++) {
      n = document.querySelector(KNOWN[i][0]);
      if (n) { found.push([n, KNOWN[i][1]]); }
    }
    for (i = 0; i < found.length; i++) {
      n = found[i][0];
      if (seen.indexOf(n) >= 0) { continue; }
      seen.push(n);
      /* حوار جوه حوار متسجل أصلًا بنفس الغلاف: متكررش */
      var covered = false;
      for (var j = 0; j < stack.length; j++) {
        if (stack[j].el === n || stack[j].dialog === n || stack[j].el.contains(n)) {
          covered = true; break;
        }
      }
      if (!covered && visible(n)) { trap(n, { label: found[i][1] }); }
    }
    /* تحرير اللي اختفى/اتشال + استرجاع تركيز ضاع في إعادة رسم */
    for (i = stack.length - 1; i >= 0; i--) {
      var entry = stack[i];
      if (!entry.el.isConnected || !visible(entry.el)) {
        /* مهلة صغيرة: أنيميشن إغلاق/إعادة رسم لحظية مش قفل حقيقي */
        if (!entry.goneSince) { entry.goneSince = Date.now(); }
        else if (Date.now() - entry.goneSince > 350) { release(entry.el); }
      } else {
        entry.goneSince = 0;
        var ae = document.activeElement;
        if (entry.hadFocus && i === stack.length - 1 &&
            (!ae || ae === document.body || !ae.isConnected)) {
          focusEl(entry.dialog);
        }
      }
    }
  }

  /* ================= المراقبة ================= */
  var booted = false, pending = false;
  function scan() {
    pending = false;
    syncNight();
    scanDialogs();
    scanFeedback();
    labelIconButtons();
  }
  function queue() {
    if (pending) { return; }
    pending = true;
    setTimeout(scan, 120);
  }
  function boot() {
    injectCss();
    syncNight();
    ensureLive();
    scan();
    booted = true;
    try {
      new MutationObserver(queue).observe(document.body, {
        childList: true, subtree: true,
        attributes: true, attributeFilter: ['class', 'style', 'hidden']
      });
      new MutationObserver(function () { syncNight(); queue(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    } catch (e) {}
    document.addEventListener('hk:theme', function () { syncNight(); queue(); });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else { boot(); }

  window.HKA11Y = {
    v: 1, trap: trap, release: release, announce: announce,
    syncNight: syncNight, isDark: isDark,
    stack: function () { return stack.slice(); }
  };
})();
