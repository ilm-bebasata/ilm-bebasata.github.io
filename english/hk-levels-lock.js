/* ============================================================================
   حكايات · hk-levels-lock.js · v1
   قاعدة فتح/قفل المستويات — ملف مستقل، مفيش أي تعديل على index.html ولا على
   أي ملف تاني في التطبيق.

   اللي بيعمله:
   1) المسار بيوري مستوى المستخدم بس + كارت واحد مقفول للمستوى اللي بعده.
   2) المستوى اللي بعده: كارت واحد فيه اسم المستوى وتحته أول درس — الاتنين مقفولين.
   3) أي مستوى أعلى من كده مخفي تمامًا.
   4) المستويات الأقل: مش في المسار. سطر نصي صغير فوق «راجع مستوى أقدم» بيفتح
      شيت فيهم كلهم مفتوحين بالكامل.
   5) شاشة اختيار المستوى: مستواه + اللي قبله + اللي بعده بس.

   بيقرا: hk_level_v1 (أو hk_last_level) — و HKLevel.get() لو موجود.
   بيكتب: مفيش. الحالة كلها متحسبة من مستوى المستخدم.
   ES5 · بدون مكتبات · بدون شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKLevelsLock && window.HKLevelsLock.v >= 1) { return; }

  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var NAME = {
    A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط',
    B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان'
  };
  var K_LVL = 'hk_level_v1', K_LAST = 'hk_last_level';

  /* نصوص الواجهة — بتتبع لغة التطبيق hk_lang_v1 زي باقي الملفات */
  var STR = {
    ar: {
      oldLink: 'راجع مستوى أقدم',
      oldLinkN: 'راجع مستويات أقدم ({a})',
      sheetTitle: 'مستويات أقدم',
      sheetSub: 'كلها مفتوحة. اختار اللي تحب تراجعه.',
      sheetMeta: '{a} قصة · مفتوح بالكامل',
      nextKicker: 'الجاي بعد {a}',
      lesson: 'أول درس:',
      nextFoot: 'تفتح لما تخلص {a}',
      lockToast: 'المستوى ده لسه مقفول — كمّل {a} الأول',
      chipOwn: 'مستواك',
      chipLock: 'مقفول',
      noteTitle: 'المستوى ده لسه مقفول',
      noteBody: 'بتشوف أول درس في {a} بس. افتحه لما تخلص {b}.'
    },
    en: {
      oldLink: 'Review an older level',
      oldLinkN: 'Review older levels ({a})',
      sheetTitle: 'Older levels',
      sheetSub: 'All of them are open. Pick one to review.',
      sheetMeta: '{a} stories · fully open',
      nextKicker: 'Next after {a}',
      lesson: 'First lesson:',
      nextFoot: 'Unlocks when you finish {a}',
      lockToast: 'This level is still locked — finish {a} first',
      chipOwn: 'Your level',
      chipLock: 'Locked',
      noteTitle: 'This level is still locked',
      noteBody: 'You can see the first lesson in {a} only. It opens when you finish {b}.'
    }
  };
  function isEn() {
    try { if (String(localStorage.getItem('hk_lang_v1') || '').toLowerCase().indexOf('en') === 0) { return true; } } catch (e) {}
    try { if (document.body && document.body.classList.contains('hk-en')) { return true; } } catch (e2) {}
    return false;
  }
  function t(k, a, b) {
    var m = isEn() ? STR.en : STR.ar, s = m[k] || STR.ar[k] || '';
    return s.replace('{a}', a == null ? '' : String(a)).replace('{b}', b == null ? '' : String(b));
  }
  var ID_CSS = 'hklk-css', ID_SHEET = 'hklOldSheet', ID_BG = 'hklOldBg';
  var ID_LINK = 'hklOldLink', ID_NEXT = 'hklNextCard', ID_NOTE = 'hklLibNote';

  /* ---------------- أدوات ---------------- */
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function idx(c) { for (var i = 0; i < ORDER.length; i++) { if (ORDER[i] === c) { return i; } } return -1; }
  function norm(c) {
    var v = String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    return idx(v) >= 0 ? v : null;
  }
  function q(s, r) { try { return (r || document).querySelector(s); } catch (e) { return null; } }
  function qa(s, r) { try { return Array.prototype.slice.call((r || document).querySelectorAll(s)); } catch (e) { return []; } }
  function mk(tag, cls, id) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (id) { e.id = id; }
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function say(msg) {
    try { if (typeof window.toast === 'function') { window.toast(msg); return; } } catch (e) {}
    try {
      var el = document.getElementById('toast');
      if (!el) { return; }
      el.textContent = msg;
      el.classList.add('on');
      clearTimeout(el._t);
      el._t = setTimeout(function () { el.classList.remove('on'); }, 2200);
    } catch (e2) {}
  }

  /* ---------------- مستوى المستخدم ---------------- */
  function userLevel() {
    var c = null;
    try { if (window.HKLevel && typeof window.HKLevel.get === 'function') { c = norm(window.HKLevel.get()); } } catch (e) {}
    if (!c) { c = norm(ls(K_LVL)); }
    if (!c) { c = norm(ls(K_LAST)); }
    if (!c) { c = norm(window.libLevel); }
    return c || 'A1';
  }
  function nextLevel() {
    var i = idx(userLevel());
    return (i >= 0 && i < ORDER.length - 1) ? ORDER[i + 1] : null;
  }
  function lowerLevels() {
    var u = idx(userLevel()), out = [], i;
    for (i = u - 1; i >= 0; i--) { out.push(ORDER[i]); }
    return out;
  }
  /* lower = أقل من مستواه · own = مستواه · next = اللي بعده · above = أعلى منه */
  function stateOf(code) {
    var c = norm(code);
    if (!c) { return 'unknown'; }
    var u = idx(userLevel()), i = idx(c);
    if (i < u) { return 'lower'; }
    if (i === u) { return 'own'; }
    if (i === u + 1) { return 'next'; }
    return 'above';
  }
  function storiesOf(code) {
    var all = window.STORIES || [], out = [], i;
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].level === code) { out.push(all[i]); } }
    return out;
  }
  function storyById(id) {
    var all = window.STORIES || [], i;
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].id === id) { return all[i]; } }
    return null;
  }

  /* ---------------- ستايل ---------------- */
  var CSS = [
    /* سطر «راجع مستوى أقدم» — نص صغير في أول الشاشة */
    '#hklOldLink{display:block;width:100%;margin:0 0 10px;padding:6px 2px;background:none;border:0;',
    'text-align:right;font-family:inherit;font-size:12.5px;font-weight:700;color:#9BB0BA;',
    'cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#hklOldLink:active{color:#EAF3F8}',
    '#hklOldLink .hkl-ico{display:inline-block;vertical-align:-2px;margin-left:5px}',

    /* كارت المستوى الجاي — آخر المسار */
    '#hklNextCard{margin:18px 0 4px;padding:14px 15px 13px;border-radius:16px;background:#202F36;',
    'border:1px solid #37464F;text-align:right;direction:rtl;position:relative;overflow:hidden}',
    '#hklNextCard .hkl-nc-kicker{font-size:11.5px;font-weight:800;color:#9BB0BA;letter-spacing:.2px}',
    '#hklNextCard .hkl-nc-row{display:flex;align-items:center;gap:7px;margin-top:5px}',
    '#hklNextCard .hkl-nc-lv{font-size:16px;font-weight:900;color:#F1F7FB}',
    '#hklNextCard .hkl-nc-lock{display:inline-flex;align-items:center;justify-content:center;',
    'width:22px;height:22px;border-radius:7px;background:#2A3B43;color:#8FA3AD;flex:0 0 auto}',
    '#hklNextCard .hkl-nc-lock svg{width:13px;height:13px;display:block}',
    '#hklNextCard .hkl-nc-lesson svg{width:12px;height:12px;display:block}',
    '#hklNextCard .hkl-nc-lesson{margin-top:9px;padding:9px 11px;border-radius:11px;background:#1B2A31;',
    'border:1px dashed #37464F;font-size:13px;font-weight:700;color:#7E8C93;line-height:1.45;',
    'display:flex;align-items:center;gap:8px}',
    '#hklNextCard .hkl-nc-lesson b{font-weight:800;color:#8FA3AD}',
    '#hklNextCard .hkl-nc-lesson>span{flex:1;min-width:0}',
    '#hklNextCard .hkl-nc-lesson .hkl-mini{width:12px;height:12px;flex:0 0 auto;color:#6E7F88;display:block}',
    '#hklNextCard .hkl-nc-foot{margin-top:10px;padding-top:9px;border-top:1px solid #2A3B43;',
    'font-size:11.5px;font-weight:700;color:#8FA3AD;border-radius:0}',
    '#hklNextCard .hkl-nc-ladder{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}',
    '#hklNextCard .hkl-lad{display:inline-flex;align-items:center;justify-content:center;min-width:34px;',
    'height:24px;padding:0 7px;border-radius:8px;font-size:10.5px;font-weight:900;letter-spacing:.2px;',
    'background:transparent;border:1px solid #37464F;color:#6E7F88}',
    '#hklNextCard .hkl-lad.on{border:0;color:#0B1A10}',
    '#hklNextCard:active{background:#1F2D34}',

    /* شيبس على كارت المستوى في شاشة الاختيار — جوّه سطر اسم المستوى */
    '.hkl-chip{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;',
    'margin-right:8px;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:900;line-height:1.6}',
    /* إصلاح تمرير أفقي موجود قبل الملف ده: hk-declutter.css:283 بتخلي كل نقطة 44px */
    '#s-levels .hkd-dots i{min-width:14px!important;min-height:6px!important}',
    '.hkl-chip svg{width:10px;height:10px;display:block}',
    '.hkl-chip-cur{background:rgba(147,211,51,.16);color:#BFF08A;border:1px solid rgba(147,211,51,.38)}',
    '.hkl-chip-lock{background:rgba(143,163,173,.14);color:#9BB0BA;border:1px solid rgba(143,163,173,.30)}',
    '.lvl.hkl-locked-lv .badge{filter:grayscale(1);opacity:.55}',
    '.lvl.hkl-locked-lv h3,.lvl.hkl-locked-lv p,.lvl.hkl-locked-lv .lvlmeta{color:#8FA3AD!important}',
    '.lvl.hkl-locked-lv .bar i{background:#4A5C66!important}',
    '.lvl.hkl-locked-lv .arrow{color:#6B7B84}',
    '.lvl.hkl-cur-lv{border-color:rgba(147,211,51,.5)!important;box-shadow:0 0 0 1px rgba(147,211,51,.25) inset!important}',

    /* سطر «مستويات أقدم» في شاشة الاختيار */
    '#hklLvOld{display:block;width:100%;margin:2px 0 14px;padding:10px 2px;background:none;border:0;',
    'text-align:right;font-family:inherit;font-size:12.5px;font-weight:700;color:#9BB0BA;cursor:pointer}',

    /* الشيت */
    '#hklOldBg{position:fixed;inset:0;background:rgba(4,10,13,.62);opacity:0;pointer-events:none;',
    'transition:opacity .18s;z-index:97000}',
    '#hklOldBg.on{opacity:1;pointer-events:auto}',
    '#hklOldSheet{position:fixed;left:0;right:0;bottom:0;z-index:97001;direction:rtl;',
    'background:#17262C;border-top:1px solid #37464F;border-radius:20px 20px 0 0;',
    'padding:16px 16px calc(20px + env(safe-area-inset-bottom));max-height:82vh;overflow-y:auto;',
    'transform:translateY(102%);transition:transform .22s cubic-bezier(.22,.7,.3,1);',
    'font-family:"Cairo","Segoe UI",Tahoma,system-ui,sans-serif}',
    '#hklOldSheet.on{transform:translateY(0)}',
    '#hklOldSheet .hkl-sh-t{font-size:17px;font-weight:900;color:#F1F7FB;padding-left:38px}',
    '#hklOldSheet .hkl-sh-s{font-size:12.5px;font-weight:700;color:#9BB0BA;margin-top:4px;line-height:1.5}',
    '#hklOldSheet .hkl-sh-x{position:absolute;top:12px;left:12px;width:44px;height:44px;border-radius:12px;',
    'border:1px solid #37464F;background:#1B2A31;color:#EAF3F8;font-size:17px;font-weight:800;',
    'display:grid;place-items:center;cursor:pointer;font-family:inherit}',
    '#hklOldSheet .hkl-sh-list{margin-top:14px;display:flex;flex-direction:column;gap:9px}',
    '#hklOldSheet .hkl-sh-row{display:flex;align-items:center;gap:11px;width:100%;min-height:56px;',
    'padding:10px 12px;border-radius:14px;background:#202F36;border:1px solid #37464F;',
    'text-align:right;font-family:inherit;cursor:pointer}',
    '#hklOldSheet .hkl-sh-row:active{background:#26373F}',
    '#hklOldSheet .hkl-sh-b{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;',
    'font-size:13px;font-weight:900;color:#0B1A10;background:#93D333;flex:0 0 auto}',
    '#hklOldSheet .hkl-sh-n{flex:1;min-width:0}',
    '#hklOldSheet .hkl-sh-n b{display:block;font-size:14.5px;font-weight:900;color:#F1F7FB}',
    '#hklOldSheet .hkl-sh-n span{display:block;font-size:11.5px;font-weight:700;color:#9BB0BA;margin-top:2px}',
    '#hklOldSheet .hkl-sh-go{font-size:18px;color:#8FA3AD;flex:0 0 auto}',
    'html.hklk-lock,html.hklk-lock body{overflow:hidden}',

    /* المكتبة لما تكون على مستوى مقفول (حماية) */
    '#hklLibNote{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#1B2A31;',
    'border:1px solid #37464F;direction:rtl;text-align:right}',
    '#hklLibNote b{display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:900;color:#EAF3F8}',
    '#hklLibNote b svg{width:13px;height:13px;flex:0 0 auto}',
    '#hklLibNote span{display:block;margin-top:4px;font-size:12px;font-weight:700;color:#9BB0BA;line-height:1.5}',
    '#libList.hkl-teaser>*:not(.story):not(#hklLibNote){display:none!important}',
    '#libList.hkl-teaser .story~.story{display:none!important}',
    '.story.hkl-locked{cursor:default;filter:saturate(.35);opacity:.72}',
    '.story.hkl-locked .cover:after{content:"";position:absolute;inset:0;background:rgba(11,22,26,.45)}',
    '.story.hkl-locked .hkl-story-lock{position:absolute;left:10px;top:10px;z-index:2;display:inline-flex;',
    'align-items:center;gap:4px;padding:4px 9px;border-radius:999px;background:rgba(11,22,26,.82);',
    'color:#C7D4DA;font-size:10.5px;font-weight:900}',
    '.story.hkl-locked .hkl-story-lock svg{width:10px;height:10px;display:block}'
  ].join('');

  function injectCSS() {
    if (document.getElementById(ID_CSS)) { return; }
    var s = document.createElement('style');
    s.id = ID_CSS;
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  var LV_BG = {
    A1: 'linear-gradient(140deg,#37b6ff,#1f7ae0)',
    A2: 'linear-gradient(140deg,#5ddc8a,#1f9d63)',
    B1: 'linear-gradient(140deg,#ffa34d,#f4701f)',
    B2: 'linear-gradient(140deg,#b18cff,#7a5cf0)',
    C1: 'linear-gradient(140deg,#ff9db1,#e0506e)',
    C2: 'linear-gradient(140deg,#ffd166,#e0a020)'
  };

  var LOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/>' +
    '<path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  var BACK_SVG = '<svg class="hkl-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" ' +
    'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 14l-4-4 4-4"/><path d="M5 10h9a5 5 0 0 1 0 10h-3"/></svg>';

  /* ---------------- المسار ---------------- */
  function paintPath() {
    var wrap = q('#s-path .pathwrap');
    if (!wrap) { return; }
    var u = userLevel(), nx = nextLevel(), lows = lowerLevels();

    /* المستوى اتغيّر (من شاشة تغيير المستوى) والعقد لسه على القديم: نعيد رسم المسار */
    if (norm(window.libLevel) !== u && !paintPath._re) {
      paintPath._re = 1;
      try { if (typeof window.renderPath === 'function') { window.renderPath(); } } catch (e) {}
      paintPath._re = 0;
      return;
    }

    /* سطر «راجع مستوى أقدم» في أول الشاشة */
    var link = document.getElementById(ID_LINK);
    if (!lows.length) {
      if (link && link.parentNode) { link.parentNode.removeChild(link); }
    } else if (!link) {
      link = mk('button', null, ID_LINK);
      link.type = 'button';
      link.innerHTML = BACK_SVG + esc(t('oldLink'));
      link.setAttribute('aria-haspopup', 'dialog');
      link.onclick = openOldSheet;
      var first = wrap.firstChild;
      if (first) { wrap.insertBefore(link, first); } else { wrap.appendChild(link); }
    } else if (link.parentNode !== wrap) {
      wrap.insertBefore(link, wrap.firstChild);
    }

    /* كارت المستوى الجاي */
    var card = document.getElementById(ID_NEXT);
    if (!nx) {
      if (card && card.parentNode) { card.parentNode.removeChild(card); }
      return;
    }
    var firstStory = storiesOf(nx)[0];
    var lesson = firstStory ? firstStory.title : 'لسه بيتجهز';
    /* سلم المستويات: من الجاي لحد C2، أول واحد مضيء بلون مستواه */
    var ladder = '', i;
    for (i = idx(nx); i < ORDER.length; i++) {
      var c = ORDER[i];
      if (i === idx(nx)) {
        ladder += '<span class="hkl-lad on" style="background:' + LV_BG[c] + '">' + esc(c) + '</span>';
      } else {
        ladder += '<span class="hkl-lad">' + esc(c) + '</span>';
      }
    }
    var html = '<div class="hkl-nc-kicker">' + esc(t('nextKicker', u)) + '</div>' +
      '<div class="hkl-nc-row"><span class="hkl-nc-lv">' + esc(nx) + ' · ' + esc(NAME[nx] || '') + '</span>' +
      '<span class="hkl-nc-lock">' + LOCK_SVG + '</span></div>' +
      '<div class="hkl-nc-lesson"><span class="hkl-mini">' + LOCK_SVG + '</span>' +
      '<span><b>' + esc(t('lesson')) + '</b> <span dir="ltr" style="unicode-bidi:isolate">' + esc(lesson) + '</span></span></div>' +
      '<div class="hkl-nc-foot">' + esc(t('nextFoot', u)) + '</div>' +
      '<div class="hkl-nc-ladder">' + ladder + '</div>';
    if (!card) {
      card = mk('div', null, ID_NEXT);
    }
    card.innerHTML = html;
    card.setAttribute('aria-label', nx + ' — ' + t('chipLock'));
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    if (!card.__hklkTap) {
      card.__hklkTap = 1;
      card.onclick = function () { say(t('lockToast', userLevel())); };
      card.onkeydown = function (e) {
        if (e && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          say(t('lockToast', userLevel()));
        }
      };
    }
    var mascot = q('#s-path .mascotrow');
    if (mascot && mascot.parentNode === wrap) { wrap.insertBefore(card, mascot); }
    else if (card.parentNode !== wrap) { wrap.appendChild(card); }
    else if (!card.parentNode) { wrap.appendChild(card); }
  }

  /* ---------------- شاشة اختيار المستوى ---------------- */
  function paintLevels() {
    var list = document.getElementById('levelsList');
    if (!list) { return; }
    var u = userLevel(), nx = nextLevel(), lows = lowerLevels();
    var cards = qa('.lvl', list), i;
    for (i = 0; i < cards.length; i++) {
      var card = cards[i];
      var badge = card.querySelector('.badge');
      var code = norm(badge ? badge.textContent : '');
      if (!code) { continue; }
      var st = stateOf(code);
      /* شاشة الاختيار: مستواه + اللي قبله + اللي بعده بس. الباقي مخفي. */
      var show = (st === 'own' || st === 'next' || (st === 'lower' && idx(code) === idx(u) - 1));
      if (!show) {
        if (card.parentNode) { card.parentNode.removeChild(card); }
        continue;
      }
      var chip = card.querySelector('.hkl-chip');
      var h3 = card.querySelector('h3');
      if (st === 'own') {
        card.classList.add('hkl-cur-lv');
        if (!chip) {
          chip = mk('span', 'hkl-chip hkl-chip-cur');
          if (h3) { h3.appendChild(chip); } else { card.appendChild(chip); }
        }
        chip.className = 'hkl-chip hkl-chip-cur';
        chip.innerHTML = esc(t('chipOwn'));
      } else if (st === 'next') {
        card.classList.add('hkl-locked-lv');
        if (!chip) {
          chip = mk('span', 'hkl-chip hkl-chip-lock');
          if (h3) { h3.appendChild(chip); } else { card.appendChild(chip); }
        }
        chip.className = 'hkl-chip hkl-chip-lock';
        chip.innerHTML = LOCK_SVG + esc(t('chipLock'));
        if (card.getAttribute('data-hkl-lock') !== '1') {
          card.setAttribute('data-hkl-lock', '1');
          card.onclick = function () { say(t('lockToast', userLevel())); };
          card.setAttribute('aria-disabled', 'true');
        }
      } else {
        card.classList.remove('hkl-locked-lv', 'hkl-cur-lv');
        if (chip && chip.parentNode) { chip.parentNode.removeChild(chip); }
      }
    }

    /* سطر «مستويات أقدم» لما يكون فيه مستوى أقدم من اللي ظاهر */
    var old = document.getElementById('hklLvOld');
    var needOld = idx(u) >= 2;
    if (!needOld) {
      if (old && old.parentNode) { old.parentNode.removeChild(old); }
      return;
    }
    if (!old) {
      old = mk('button', null, 'hklLvOld');
      old.type = 'button';
      old.innerHTML = BACK_SVG + esc(t('oldLinkN', lows.length - 1));
      old.onclick = openOldSheet;
      if (list.parentNode) { list.parentNode.insertBefore(old, list.nextSibling); }
    }
  }

  /* ---------------- شيت المستويات الأقدم ---------------- */
  function buildSheet() {
    if (document.getElementById(ID_SHEET)) { return; }
    var bg = mk('div', null, ID_BG);
    var sh = mk('div', null, ID_SHEET);
    sh.setAttribute('role', 'dialog');
    sh.setAttribute('aria-modal', 'true');
    sh.setAttribute('aria-label', t('sheetTitle'));
    sh.setAttribute('dir', 'rtl');
    document.body.appendChild(bg);
    document.body.appendChild(sh);
    bg.onclick = closeOldSheet;
    sh.addEventListener('click', function (e) { if (e.target === sh) { closeOldSheet(); } });
  }
  function renderSheet() {
    var sh = document.getElementById(ID_SHEET);
    if (!sh) { return; }
    var lows = lowerLevels(), u = userLevel();
    var html = '<button class="hkl-sh-x" type="button" aria-label="إغلاق">✕</button>' +
      '<div class="hkl-sh-t">' + esc(t('sheetTitle')) + '</div>' +
      '<div class="hkl-sh-s">' + esc(t('sheetSub')) + '</div>' +
      '<div class="hkl-sh-list">';
    for (var i = 0; i < lows.length; i++) {
      var c = lows[i], n = storiesOf(c).length;
      html += '<button class="hkl-sh-row" type="button" data-lv="' + esc(c) + '">' +
        '<span class="hkl-sh-b">' + esc(c) + '</span>' +
        '<span class="hkl-sh-n"><b>' + esc(NAME[c] || c) + '</b>' +
        '<span>' + esc(t('sheetMeta', n)) + '</span></span>' +
        '<span class="hkl-sh-go">›</span></button>';
    }
    html += '</div>';
    sh.innerHTML = html;
    var x = sh.querySelector('.hkl-sh-x');
    if (x) { x.onclick = closeOldSheet; }
    var rows = qa('.hkl-sh-row', sh);
    for (var j = 0; j < rows.length; j++) {
      rows[j].onclick = function () {
        var code = norm(this.getAttribute('data-lv'));
        closeOldSheet();
        if (code && typeof window.openLevel === 'function') { window.openLevel(code); }
      };
    }
  }
  function openOldSheet() {
    buildSheet();
    renderSheet();
    var bg = document.getElementById(ID_BG), sh = document.getElementById(ID_SHEET);
    if (bg) { bg.classList.add('on'); }
    if (sh) { sh.classList.add('on'); }
    document.documentElement.classList.add('hklk-lock');
  }
  function closeOldSheet() {
    var bg = document.getElementById(ID_BG), sh = document.getElementById(ID_SHEET);
    if (bg) { bg.classList.remove('on'); }
    if (sh) { sh.classList.remove('on'); }
    document.documentElement.classList.remove('hklk-lock');
  }

  /* ---------------- حماية المكتبة ---------------- */
  function paintLib() {
    var list = document.getElementById('libList');
    if (!list) { return; }
    var code = norm(window.libLevel) || userLevel();
    var st = stateOf(code);

    if (st === 'above') {
      /* مستوى أعلى من اللي بعده: مفيش وصول. نرجّعه لمستواه. */
      try { window.libLevel = userLevel(); } catch (e) {}
      if (typeof window.renderLib === 'function') {
        if (!paintLib._busy) {
          paintLib._busy = 1;
          try { window.renderLib(); } catch (e2) {}
          paintLib._busy = 0;
        }
      }
      say(t('lockToast', userLevel()));
      return;
    }

    var note = document.getElementById(ID_NOTE);
    if (st !== 'next') {
      list.classList.remove('hkl-teaser');
      if (note && note.parentNode) { note.parentNode.removeChild(note); }
      qa('.story.hkl-locked', list).forEach(function (c) {
        c.classList.remove('hkl-locked');
        c.removeAttribute('aria-disabled');
        var l = c.querySelector('.hkl-story-lock');
        if (l && l.parentNode) { l.parentNode.removeChild(l); }
        if (c.getAttribute('data-hkl-onclick')) {
          c.setAttribute('onclick', c.getAttribute('data-hkl-onclick'));
          c.removeAttribute('data-hkl-onclick');
        }
      });
      return;
    }

    /* المستوى الجاي: أول درس بس ظاهر، ومقفول. */
    list.classList.add('hkl-teaser');
    if (!note) {
      note = mk('div', null, ID_NOTE);
      list.insertBefore(note, list.firstChild);
    } else if (note.parentNode !== list) {
      list.insertBefore(note, list.firstChild);
    }
    note.innerHTML = '<b>' + LOCK_SVG + esc(t('noteTitle')) + '</b>' +
      '<span>' + esc(t('noteBody', code, userLevel())) + '</span>';

    var first = q('.story', list);
    if (first && first.getAttribute('data-hkl-onclick') === null) {
      var oc = first.getAttribute('onclick');
      if (oc) { first.setAttribute('data-hkl-onclick', oc); }
      first.removeAttribute('onclick');
      first.classList.add('hkl-locked');
      first.setAttribute('aria-disabled', 'true');
      if (!first.querySelector('.hkl-story-lock')) {
        var tag = mk('span', 'hkl-story-lock');
        tag.innerHTML = LOCK_SVG + esc(t('chipLock'));
        first.appendChild(tag);
      }
    }
  }

  /* ---------------- حراسة الفتح ---------------- */
  function wrapOpenStory() {
    if (typeof window.openStory !== 'function' || window.openStory.__hklk) { return; }
    var orig = window.openStory;
    var w = function (id) {
      var st = storyById(id);
      if (st) {
        var s = stateOf(st.level);
        if (s === 'next' || s === 'above') {
          say(t('lockToast', userLevel()));
          return;
        }
      }
      return orig.apply(this, arguments);
    };
    w.__hklk = 1;
    window.openStory = w;
  }
  function wrapOpenLevel() {
    if (typeof window.openLevel !== 'function' || window.openLevel.__hklk) { return; }
    var orig = window.openLevel;
    var w = function (code) {
      var c = norm(code);
      if (c && stateOf(c) === 'above') {
        say(t('lockToast', userLevel()));
        return;
      }
      return orig.apply(this, arguments);
    };
    w.__hklk = 1;
    window.openLevel = w;
  }
  function wrapPath() {
    if (typeof window.renderPath !== 'function' || window.renderPath.__hklk) { return; }
    var orig = window.renderPath;
    var w = function () {
      try { window.libLevel = userLevel(); } catch (e) {}
      var r = orig.apply(this, arguments);
      try { paintPath(); } catch (e2) {}
      return r;
    };
    w.__hklk = 1;
    window.renderPath = w;
  }
  function wrapLevels() {
    if (typeof window.renderLevels !== 'function' || window.renderLevels.__hklk) { return; }
    var orig = window.renderLevels;
    var w = function () {
      var r = orig.apply(this, arguments);
      try { paintLevels(); } catch (e) {}
      return r;
    };
    w.__hklk = 1;
    window.renderLevels = w;
  }
  function wrapLib() {
    if (typeof window.renderLib !== 'function' || window.renderLib.__hklk) { return; }
    var orig = window.renderLib;
    var w = function () {
      var r = orig.apply(this, arguments);
      try { paintLib(); } catch (e) {}
      return r;
    };
    w.__hklk = 1;
    window.renderLib = w;
  }

  /* ---------------- تشغيل ---------------- */
  function tick() {
    injectCSS();
    wrapOpenStory();
    wrapOpenLevel();
    wrapPath();
    wrapLevels();
    wrapLib();
    try { if (document.getElementById('s-path') && document.getElementById('s-path').classList.contains('on')) { paintPath(); } } catch (e) {}
    try { if (document.getElementById('s-levels') && document.getElementById('s-levels').classList.contains('on')) { paintLevels(); } } catch (e) {}
    try { if (document.getElementById('s-lib') && document.getElementById('s-lib').classList.contains('on')) { paintLib(); } } catch (e) {}
  }

  document.addEventListener('keydown', function (e) {
    if (e && e.key === 'Escape') { closeOldSheet(); }
  }, false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tick);
  } else {
    tick();
  }
  setInterval(function () { try { tick(); } catch (e) {} }, 900);

  window.HKLevelsLock = {
    v: 1,
    userLevel: userLevel,
    nextLevel: nextLevel,
    lowerLevels: lowerLevels,
    stateOf: stateOf,
    refresh: tick
  };
})();
