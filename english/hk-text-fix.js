/* ================================================================
   حكايات · إصلاح النصوص (ترقيم + bidi + زرار الترجمة في A1)
   hk-text-fix.js · v1.0 · ES5 · بدون مكتبات · بدون شبكة
   ----------------------------------------------------------------
   1) علامات الترقيم: قاعدة واحدة بتصلّح المسافة قبل النقطة/الفاصلة/
      علامة الاستفهام وقت العرض، وبتلزّق العلامة بالكلمة اللي قبلها
      عشان مفيش سطر جديد يبدأ بـ «. » أو «!"».
   2) bidi: كل بلوك إنجليزي بياخد dir/lang صح، وكل جملة مختلطة
      (إنجليزي فيه رقم أو كلمة عربية، أو عربي فيه كلمة إنجليزية)
      بيتعزل جواها كل مقطع بـ <bdi> عشان ترتيبه ميتقلبش.
      النص نفسه ما بيتغيرش.
   3) زرار الترجمة: نفس شريط B2 («English only» / «عربي») بيظهر في
      A1/A2/B1، بيخفي ويوري العربي، والحالة بتتحفظ لكل مستوى.

   الترتيب: بيتحمّل بعد hk-errors-fix.js و hk-order-fix.js وبعدهم
   بيشتغل، فمش بيتعارض معاهم. كل حاجة بتتأكد بـ MutationObserver
   + sweep على أي إعادة رندر.
   ================================================================ */
(function (global, doc) {
  'use strict';
  if (!doc || global.HKTF) { return; }
  global.HKTF = true;

  var VERSION = '1.0';
  var K_AR = 'hk_ar_show_v1';       /* {A1:true, A2:true, ...} */
  var K_LEGACY = 'hk-ar-pref';      /* مفتاح cleanup.js القديم — بنكتبه كمان */
  var MARK = 'data-hktf';
  var CLS_HIDE = 'hktf-en';         /* العربي مخفي */
  var PLUS = { B2: 1, C1: 1, C2: 1 };
  var FREE = { A1: 1, A2: 1, B1: 1 }; /* المستويات اللي بتاخد الشريط */

  var AR = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
  var LAT = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]/;
  var DIGIT = /[0-9]/;

  var SKIP = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CODE: 1, PRE: 1, KBD: 1, SAMP: 1,
    TEXTAREA: 1, INPUT: 1, SELECT: 1, OPTION: 1, SVG: 1, MATH: 1, CANVAS: 1,
    IFRAME: 1, TEMPLATE: 1, OBJECT: 1, VIDEO: 1, AUDIO: 1, BDI: 1
  };

  /* ---------------- أدوات ---------------- */
  function lsGet(k, d) { try { var v = global.localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { global.localStorage.setItem(k, v); } catch (e) {} }
  function jget(k) { try { return JSON.parse(lsGet(k, '{}')) || {}; } catch (e) { return {}; } }
  function tagOf(n) { return n && n.nodeName ? n.nodeName.toUpperCase() : ''; }
  function isEl(n) { return !!n && n.nodeType === 1; }
  function isTxt(n) { return !!n && n.nodeType === 3; }

  function insideSkipped(el) {
    for (var n = el; n && n.nodeType === 1; n = n.parentNode) {
      if (SKIP[tagOf(n)]) { return true; }
      if (n.getAttribute && n.getAttribute('data-hk-keep') === '1') { return true; }
    }
    return false;
  }

  /* ================================================================
     1) علامات الترقيم
     ================================================================ */

  /* القاعدة: مسافة قبل . , ; : ! ? % ) ] } » ” ’ ← بتتشال
     ومسافة بعد ( [ { « “ ‘ ← بتتشال */
  var RE_BEFORE = /[ \t\u00A0\u200E\u200F]+([.,;:!?%\u061F\u060C)\]}\u00BB\u201D\u2019\u2026])/g;
  var RE_AFTER = /([(\[{«“‘])[ \t\u00A0\u200E\u200F]+/g;
  var RE_MULTI = /[ \t\u00A0]{2,}/g;

  function fixPunct(s) {
    s = String(s == null ? '' : s);
    if (!s) { return s; }
    s = s.replace(RE_BEFORE, '$1');
    s = s.replace(RE_AFTER, '$1');
    s = s.replace(RE_MULTI, ' ');
    return s;
  }

  /* نفس القاعدة على نص موجود في الـ DOM: بنشيل المسافة بس لما اللي
     قبلها حرف لاتيني/رقم/قوس قافل — يعني عمرها ما تلمس نص عربي. */
  var RE_NODE = /([A-Za-z0-9_\u00C0-\u024F\u1E00-\u1EFF'”’)\]}])([ \t\u00A0]+)([.,;:!?%])/g;

  function fixTextNode(n) {
    var t = n.nodeValue;
    if (!t || t.length < 2) { return false; }
    if (!/[.,;:!?%]/.test(t)) { return false; }
    var out = t.replace(RE_NODE, '$1$3');
    if (out !== t) { n.nodeValue = out; return true; }
    return false;
  }

  /* المسافة قبل علامة في أول text node والكلمة في العنصر اللي قبله */
  function fixBoundary(n) {
    var t = n.nodeValue;
    if (!t) { return false; }
    var m = t.match(/^([ \t\u00A0]+)([.,;:!?%])/);
    if (!m) { return false; }
    var prev = n.previousSibling;
    var prevTxt = '';
    if (isTxt(prev)) { prevTxt = prev.nodeValue; }
    else if (isEl(prev)) { prevTxt = prev.textContent || ''; }
    if (!prevTxt) { return false; }
    var last = prevTxt.charAt(prevTxt.length - 1);
    if (!/[A-Za-z0-9_\u00C0-\u024F\u1E00-\u1EFF'”’)\]}]/.test(last)) { return false; }
    n.nodeValue = t.slice(m[1].length);
    return true;
  }

  /* علامات الترقيم في القارئ بتتلفّ في <span class="punct"> وبيفضل
     قبلها مسافة → السطر ممكن يتكسر بين الكلمة والعلامة. بنشيل المسافة. */
  function stickPunct(root) {
    var list = root.querySelectorAll ? root.querySelectorAll('#rText .sent .punct') : [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var prev = p.previousSibling;
      if (isTxt(prev)) {
        var v = prev.nodeValue || '';
        var trimmed = v.replace(/[ \t\u00A0\u200E\u200F]+$/, '');
        if (trimmed !== v) {
          if (trimmed) { prev.nodeValue = trimmed; }
          else if (prev.parentNode) { prev.parentNode.removeChild(prev); }
        }
      }
      /* الكلمة قبل العلامة عندها margin يمين 3px — بنشيله عشان
         العلامة تلزق فيها بالظبط بدل ما تفضل فجوة 3px */
      var before = p.previousSibling;
      if (isEl(before) && before.className && String(before.className).indexOf('w') > -1) {
        if (String(before.className).indexOf('hktf-tight') < 0) {
          before.className = String(before.className) + ' hktf-tight';
        }
      }
    }
  }

  /* ================================================================
     2) bidi
     ================================================================ */

  /* العناصر اللي لازم تاخد اتجاه حسب محتواها */
  var DIR_SEL = [
    '#rText .sent', '#rText .ar', '#rText .w',
    '.qtext', '.opt', '.mleft', '.mright', '.line', '.chip2', '.chips button',
    '.hks-sen', '.hks-q', '.hks-w', '.hks-big', '.hks-count', '.hks-opt',
    '.en', '.hkp-big', '.hkp-ar', '.hkl-sen', '.hkp-sen',
    '.exmeta span', '.wod .en', '.wod .ex', '.syn', '.gb', '.gt',
    '#pUnit', '#pMeta', '.ubtxt b', '.ubtxt span',
    '.hks-word', '.hk-chip', '.hk-word', '.wordcard .en'
  ].join(',');

  function strongDir(t) {
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (AR.test(c)) { return 'rtl'; }
      if (LAT.test(c)) { return 'ltr'; }
    }
    return null;
  }

  function setDirs(root) {
    var list = root.querySelectorAll ? root.querySelectorAll(DIR_SEL) : [];
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.getAttribute('data-hktf-dir') === '1') { continue; }
      var t = (el.textContent || '').replace(/^\s+|\s+$/g, '');
      if (!t) { continue; }
      var d = strongDir(t);
      var numeric = !d && DIGIT.test(t) && /^[\d\s\/.,:×x%+-]+$/.test(t);
      if (d === 'ltr') {
        el.setAttribute('dir', 'ltr'); el.setAttribute('lang', 'en');
      } else if (d === 'rtl') {
        el.setAttribute('dir', 'rtl'); el.setAttribute('lang', 'ar');
      } else if (numeric) {
        el.setAttribute('dir', 'ltr');
      } else {
        continue;
      }
      el.setAttribute('data-hktf-dir', '1');
    }
  }

  /* مقاطع لاتينية/أرقام (بمسافات جواها) + العلامات الملزوقة بها */
  var RUN_LTR = /[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF](?:[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF'’._\-]*[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF'’]|[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF])?(?:[ \t]+[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF][A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF'’._\-]*)*[.,;:!?%)\]}\u00BB\u201D\u2019]*/g;
  /* مقطع عربي (بمسافات جواها) + علاماته */
  var RUN_RTL = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF](?:[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\s]*[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF])?[\u060C\u061F.,;:!?]*/g;

  function makeBdi(dir, text) {
    var b = doc.createElement('bdi');
    b.setAttribute('dir', dir);
    b.setAttribute(MARK, '1');
    if (dir === 'ltr') { b.setAttribute('lang', 'en'); } else { b.setAttribute('lang', 'ar'); }
    b.appendChild(doc.createTextNode(text));
    return b;
  }

  function wrapRuns(node, re, dir) {
    var s = node.nodeValue;
    if (!s) { return false; }
    re.lastIndex = 0;
    var frag = null, pos = 0, m;
    while ((m = re.exec(s))) {
      var piece = m[0];
      if (!piece) { re.lastIndex++; continue; }
      if (!frag) { frag = doc.createDocumentFragment(); }
      if (m.index > pos) { frag.appendChild(doc.createTextNode(s.slice(pos, m.index))); }
      frag.appendChild(makeBdi(dir, piece));
      pos = m.index + piece.length;
    }
    if (!frag) { return false; }
    if (pos < s.length) { frag.appendChild(doc.createTextNode(s.slice(pos))); }
    node.parentNode.replaceChild(frag, node);
    return true;
  }

  function dirOf(el) {
    var cs = global.getComputedStyle ? global.getComputedStyle(el) : null;
    if (!cs) { return 'rtl'; }
    var d = cs.direction;
    if (d === 'ltr' || d === 'rtl') { return d; }
    return el.getAttribute && el.getAttribute('dir') === 'ltr' ? 'ltr' : 'rtl';
  }

  function isolateNode(node) {
    var s = node.nodeValue;
    if (!s || s.length < 2) { return; }
    var p = node.parentNode;
    if (!isEl(p)) { return; }
    if (SKIP[tagOf(p)]) { return; }
    if (p.getAttribute && p.getAttribute(MARK) === '1') { return; }
    if (insideSkipped(p)) { return; }

    var hasAr = AR.test(s), hasLat = LAT.test(s) || DIGIT.test(s);
    if (!hasAr && !hasLat) { return; }

    var d = dirOf(p);
    /* نص إنجليزي/أرقام جوه حاوية عربية: بنعزل المقاطع اللاتينية */
    if (d === 'rtl' && hasLat && !hasAr) {
      wrapRuns(node, RUN_LTR, 'ltr');
      return;
    }
    /* نص عربي جوه حاوية لاتينية: بنعزل المقاطع العربية */
    if (d === 'ltr' && hasAr) {
      wrapRuns(node, RUN_RTL, 'rtl');
      return;
    }
    /* نص مختلط جوه حاوية عربية: العربي هو الأساس، بنعزل اللاتيني بس.
       (bidi.js بيعمل ده لنص فيه عربي؛ بنكمّل عليه للأرقام المجردة) */
    if (d === 'rtl' && hasAr && hasLat) {
      wrapRuns(node, RUN_LTR, 'ltr');
    }
  }

  /* ================================================================
     3) زرار الترجمة (A1/A2/B1) — نفس شريط B2
     ================================================================ */

  function curLevel() {
    try {
      var st = global.R && global.R.story;
      if (st && st.level) { return String(st.level).toUpperCase(); }
    } catch (e) {}
    return '';
  }
  function inReader() {
    var s = doc.getElementById('s-read');
    return !!(s && /(^|\s)on(\s|$)/.test(s.className));
  }
  function wantAr(level) {
    var p = jget(K_AR);
    if (Object.prototype.hasOwnProperty.call(p, level)) { return !!p[level]; }
    return true;                        /* A1/A2/B1: العربي ظاهر افتراضيًا */
  }
  function setAr(level, on) {
    var p = jget(K_AR); p[level] = !!on; lsSet(K_AR, JSON.stringify(p));
    var q = jget(K_LEGACY); q[level] = !!on; lsSet(K_LEGACY, JSON.stringify(q)); /* نوافق cleanup.js */
    try { if (global.R) { global.R.showAr = !!on; } } catch (e) {}
  }

  function applyAr() {
    var box = doc.getElementById('rText');
    if (!box) { return; }
    var lv = curLevel();
    if (!FREE[lv]) {
      box.className = String(box.className).replace(new RegExp('\\s*' + CLS_HIDE + '\\b', 'g'), '');
      return;
    }
    var on = wantAr(lv);
    var cls = String(box.className);
    if (on) { cls = cls.replace(new RegExp('\\s*' + CLS_HIDE + '\\b', 'g'), ''); }
    else if (cls.indexOf(CLS_HIDE) < 0) { cls += ' ' + CLS_HIDE; }
    box.className = cls;
    var btn = doc.getElementById('rAr');
    if (btn) { btn.className = String(btn.className).replace(/\s*\bon\b/g, '') + (on ? ' on' : ''); }
  }

  function ensureBar() {
    var box = doc.getElementById('rText');
    if (!box || !box.parentNode) { return; }
    var lv = curLevel();
    var old = doc.getElementById('hktfBar');
    if (!inReader() || !FREE[lv]) {
      if (old && old.parentNode) { old.parentNode.removeChild(old); }
      return;
    }
    if (old) { paintBar(lv); return; }
    var bar = doc.createElement('div');
    bar.className = 'hktf-bar';
    bar.id = 'hktfBar';
    var ttl = doc.createElement('span');
    ttl.className = 'hktf-ttl';
    /* اللابل يتبع لغة الواجهة (hk_lang_v1) */
    var _en = false;
    try { _en = document.body && document.body.classList.contains('hk-en'); } catch (e) {}
    if (!_en) { try { _en = String(localStorage.getItem('hk_lang_v1') || '').toLowerCase() === 'en'; } catch (e) {} }
    ttl.appendChild(doc.createTextNode(_en ? 'Translation' : 'الترجمة'));
    var bEn = doc.createElement('button');
    bEn.type = 'button'; bEn.className = 'hktf-en-b'; bEn.appendChild(doc.createTextNode('English only'));
    var bAr = doc.createElement('button');
    bAr.type = 'button'; bAr.className = 'hktf-ar-b'; bAr.appendChild(doc.createTextNode('عربي'));
    bEn.onclick = function (e) { if (e && e.preventDefault) { e.preventDefault(); } setAr(curLevel(), false); applyAr(); paintBar(curLevel()); };
    bAr.onclick = function (e) { if (e && e.preventDefault) { e.preventDefault(); } setAr(curLevel(), true); applyAr(); paintBar(curLevel()); };
    bar.appendChild(ttl); bar.appendChild(bEn); bar.appendChild(bAr);
    box.parentNode.insertBefore(bar, box);
    paintBar(lv);
  }
  function paintBar(lv) {
    var bar = doc.getElementById('hktfBar');
    if (!bar) { return; }
    var on = wantAr(lv || curLevel());
    var be = bar.querySelector('.hktf-en-b'), ba = bar.querySelector('.hktf-ar-b');
    if (be) { be.className = 'hktf-en-b' + (on ? '' : ' on'); }
    if (ba) { ba.className = 'hktf-ar-b' + (on ? ' on' : ''); }
  }

  /* ================================================================
     CSS
     ================================================================ */
  var CSS = [
    /* الترقيم: مفيش مسافة قبل العلامة، ومفيش كسر سطر بينها وبين الكلمة */
    '#rText .sent .punct{margin-left:0!important;margin-right:0!important;display:inline!important}',
    '#rText .sent .w{margin:0 1px!important}',
    'html #s-read.hk-paged #rText{line-height:1.55!important}',
    '#rText .sent .w.punct{margin:0!important}',
    '#rText .sent .w.hktf-tight{margin-right:0!important}',
    /* زرار الترجمة */
    '#rText.' + CLS_HIDE + ' .sent .ar{display:none!important}',
    '#rText.' + CLS_HIDE + ' .sent.hkr-ar .ar{display:block!important}',
    '.hktf-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 4px;padding:0 16px;direction:rtl}',
    '.hktf-bar .hktf-ttl{font:800 12px/1.4 "Cairo",system-ui,sans-serif;color:#9FB4C0;flex:1 1 100%;min-width:0}',
    '.hktf-bar button{font:800 12.5px/1 "Cairo",system-ui,sans-serif;border-radius:11px;padding:8px 12px;',
    'border:1px solid #37464F;background:#1B2A31;color:#DCE6ED;cursor:pointer;min-height:34px}',
    '.hktf-bar button.on{background:#93D333;color:#0B1A10;border-color:#93D333}'
  ].join('');

  function injectCSS() {
    if (doc.getElementById('hktfStyle')) { return; }
    var st = doc.createElement('style');
    st.id = 'hktfStyle';
    st.appendChild(doc.createTextNode(CSS));
    (doc.head || doc.documentElement).appendChild(st);
  }

  /* ================================================================
     المشي على الشجرة
     ================================================================ */
  var busy = false;

  function sweep(root) {
    if (busy) { return; }
    if (!root || root.nodeType !== 1) { root = doc.body; }
    if (!root) { return; }
    busy = true;
    try {
      stickPunct(root);
      setDirs(root);
      var walker = doc.createTreeWalker(root, 4 /* SHOW_TEXT */, null, false);
      var list = [], n;
      while ((n = walker.nextNode())) { list.push(n); }
      for (var i = 0; i < list.length; i++) {
        var node = list[i];
        if (!node.parentNode) { continue; }
        fixTextNode(node);
        fixBoundary(node);
        isolateNode(node);
      }
      ensureBar();
      applyAr();
    } catch (e) {
      /* عمرها ما توقف التطبيق */
    } finally {
      busy = false;
    }
  }

  var queue = [], scheduled = false;
  function schedule(node) {
    queue.push(node || doc.body);
    if (scheduled) { return; }
    scheduled = true;
    var run = function () {
      scheduled = false;
      var list = queue; queue = [];
      for (var i = 0; i < list.length; i++) { sweep(list[i]); }
    };
    if (global.requestAnimationFrame) { global.requestAnimationFrame(run); }
    else { global.setTimeout(run, 16); }
  }

  function onMut(muts) {
    if (busy) { return; }
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      var t = m.target;
      if (isEl(t) && (t.id === 'rText' || t.id === 'exArea' || t.id === 'quizArea')) { schedule(t); return; }
      if (m.type === 'childList') {
        for (var j = 0; j < m.addedNodes.length; j++) {
          var a = m.addedNodes[j];
          if (isEl(a) && !a.getAttribute(MARK)) { schedule(a); return; }
        }
      }
    }
  }

  /* ================================================================
     التشغيل
     ================================================================ */
  function boot() {
    injectCSS();
    sweep(doc.body);
    if (global.MutationObserver) {
      new global.MutationObserver(onMut).observe(doc.body, { childList: true, subtree: true });
    }
    /* إعادة رندر القارئ بتمسح كل حاجة — بنعيد بعدها */
    var rc = global.renderChapter;
    if (typeof rc === 'function' && !rc._hkTF) {
      var wrapped = function () {
        var r = rc.apply(this, arguments);
        try { schedule(doc.getElementById('rText') || doc.body); } catch (e) {}
        return r;
      };
      wrapped._hkTF = 1;
      global.renderChapter = wrapped;
    }
    /* شبكة أمان: أي شاشة بتترسم من غير observer */
    global.setInterval(function () {
      try { if (inReader()) { applyAr(); ensureBar(); } } catch (e) {}
    }, 1500);
  }

  if (doc.readyState === 'loading') { doc.addEventListener('DOMContentLoaded', boot); }
  else { boot(); }

  global.HKTF = {
    version: VERSION,
    fixPunct: fixPunct,
    sweep: sweep,
    setAr: setAr,
    wantAr: wantAr
  };
})(window, document);
