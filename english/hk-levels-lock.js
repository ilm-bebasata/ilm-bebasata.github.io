/* ============================================================================
   حكايات · hk-levels-lock.js · v4
   قاعدة فتح/قفل المستويات — مصدر واحد للحالة، والحارس بيشتغل في المسار
   والمكتبة والقارئ (مش بصري بس).

   القاعدة (طلب محمد):
   1) كل المستويات الأقل من مستوى المستخدم: مفتوحة بالكامل.
   2) المستوى اللي بعده بس: أول قصتين مفتوحين، والباقي مقفول.
   3) كل المستويات الأعلى من كده: مقفولة.

   الحارس:
   - openStory / openLevel بيتلفّوا وبيتحققوا من الحالة لحظة الفتح (مفيش
     فلاج متخزن على الكارت، فمفيش طريقة تفتح قصة مقفولة بعدين).
   - ضغطة على كارت مقفول بتتقفل في مرحلة capture قبل أي onclick، فمفيش
     onclick ولا أي listener تاني بيوصلها.
   - شاشة القارئ (s-intro / s-read) بتتقفل لو القصة اللي فيها مش مسموحة،
     حتى لو الفتح حصل من الكونسول أو من رابط/كود برّه.
   - الحالة بتتحسب من HKLevel.get() (hk_level_v1) مش من libLevel ولا من DOM.

   بيقرا: hk_level_v1 · HKLevel.get() · STORIES
   بيكتب: مفيش (القفل بيحسب الحالة، مش بيحفظها)
   ES5 · بدون مكتبات · بدون شبكة.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKLevelsLock && window.HKLevelsLock.v >= 5) { return; }

  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var NAME = {
    A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط',
    B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان'
  };
  var NAME_EN = {
    A1: 'Beginner', A2: 'Pre-intermediate', B1: 'Intermediate',
    B2: 'Upper intermediate', C1: 'Advanced', C2: 'Mastery'
  };
  var K_LVL = 'hk_level_v1', K_LAST = 'hk_last_level';
  var TEASER = 2;              /* أول كام قصة في المستوى اللي بعده */

  /* ---------------- النصوص ---------------- */
  var STR = {
    ar: {
      oldLink: 'راجع مستوى أقدم',
      sheetTitle: 'مستويات أقدم',
      sheetSub: 'كلها مفتوحة. اختار اللي تحب تراجعه.',
      sheetMeta: '{a} · مفتوح بالكامل',
      nextKicker: 'الجاي بعد {a}',
      lessons: 'متاحين دلوقتي:',
      nextFoot: 'الباقي ({a}) بيفتح لما تخلص {b}',
      seeLib: 'شوف مكتبة {a}',
      lockToast: 'المستوى ده لسه مقفول — كمّل {a} الأول، وإنت قدها 🦊',
      lockTitle: 'المستوى ده لسه مقفول',
      lockWhy: 'بيفتح لما تخلص {a}. أو اعمل اختبار تحديد المستوى، هيحدد مستواك ويفتحه على طول.',
      lockTest: 'اختبر مستواك ›',
      lockOk: 'تمام، هرجع له',
      storyLockToast: 'القصة دي في مستوى لسه مقفول — كمّل {a} الأول، وإنت قدها 🦊',
      chipOwn: 'مستواك',
      chipLock: 'مقفول',
      chipTeaser: 'أول قصتين',
      noteTitle: 'المستوى ده لسه مقفول',
      noteBody: 'بيفتح لما تخلص {b}.',
      noteTitleTeaser: 'أول قصتين في {a}',
      noteBodyTeaser: 'الباقي ({b}) بيفتح لما تخلص {c}.',
      backOwn: 'رجّعني لمستواي',
      lockedStory: 'مقفول',
      noStories: 'لسه بيتجهز',
      testLink: 'مش عارف مستواك؟ اعمل اختبار تحديد المستوى'
    },
    en: {
      oldLink: 'Review an older level',
      sheetTitle: 'Older levels',
      sheetSub: 'All of them are open. Pick one to review.',
      sheetMeta: '{a} · fully open',
      nextKicker: 'Next after {a}',
      lessons: 'Open now:',
      nextFoot: 'The rest ({a}) open when you finish {b}',
      seeLib: 'See the {a} library',
      lockToast: 'This level is still locked — finish {a} first',
      lockTitle: 'This level is still locked',
      lockWhy: 'It opens when you finish {a}. Or take the placement test to prove your level and it opens right away.',
      lockTest: 'Take the placement test ›',
      lockOk: 'OK, later',
      storyLockToast: 'This story is in a locked level — finish {a} first',
      chipOwn: 'Your level',
      chipLock: 'Locked',
      chipTeaser: 'First 2 open',
      noteTitle: 'This level is still locked',
      noteBody: 'It opens when you finish {b}.',
      noteTitleTeaser: 'The first two stories in {a}',
      noteBodyTeaser: 'The other {b} open when you finish {c}.',
      backOwn: 'Back to my level',
      lockedStory: 'Locked',
      noStories: 'Coming soon',
      testLink: 'Not sure of your level? Take the placement test'
    }
  };

  function isEn() {
    try { if (String(localStorage.getItem('hk_lang_v1') || '').toLowerCase().indexOf('en') === 0) { return true; } } catch (e) {}
    try { if (document.body && document.body.classList.contains('hk-en')) { return true; } } catch (e2) {}
    return false;
  }
  function t(k, a, b, c) {
    var m = isEn() ? STR.en : STR.ar, s = m[k] || STR.ar[k] || '';
    return s.replace('{a}', a == null ? '' : String(a))
            .replace('{b}', b == null ? '' : String(b))
            .replace('{c}', c == null ? '' : String(c));
  }

  /* عدّ عربي واحد لكل عدد قصص: 0 · 1 · 2 · 3–10 · 11+ */
  function arStories(n) {
    n = Math.round(Number(n) || 0);
    if (n === 1) { return 'قصة واحدة'; }
    if (n === 2) { return 'قصتين'; }
    if (n >= 3 && n <= 10) { return n + ' قصص'; }
    return n + ' قصة';
  }
  function enStories(n) {
    n = Math.round(Number(n) || 0);
    return n + (n === 1 ? ' story' : ' stories');
  }
  /* الدالة الوحيدة اللي كل الملفات بتستخدمها لعدد القصص */
  function storyCount(n) { return isEn() ? enStories(n) : arStories(n); }
  window.hkStoryCount = storyCount;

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

  /* ---------------- المستوى ---------------- */
  /* المستوى اللي المستخدم اختاره/وصله فعلاً - null يعني لسه مفيش مستوى */
  function chosenLevel() {
    var c = null;
    try { if (window.HKLevel && typeof window.HKLevel.get === 'function') { c = norm(window.HKLevel.get()); } } catch (e) {}
    if (!c) { c = norm(ls(K_LVL)); }
    if (!c) { c = norm(ls(K_LAST)); }
    return c || null;
  }
  function userLevel() { return chosenLevel() || 'A1'; }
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
  /* أعلى مستوى مفتوح (بيتكتب من نجاح اختبار المستوى في hk-level-exam.js) */
  function unlockedIdx() {
    var v = null;
    try { v = String(ls('hk_unlocked_v1') || '').toUpperCase(); } catch (e) { v = ''; }
    var i = idx(v);
    return i < 0 ? -1 : i;
  }
  function stateOf(code) {
    var c = norm(code);
    if (!c) { return 'unknown'; }
    if (!chosenLevel()) { return 'own'; }   /* لسه مختارش مستوى: كل الكروت مفتوحة للاختيار */
    var u = idx(userLevel()), i = idx(c), un = unlockedIdx();
    /* أي مستوى اتفتح بالاختبار = مفتوح بالكامل زي المستويات اللي تحته */
    if (un >= 0 && i <= un) { return (i === u) ? 'own' : 'lower'; }
    if (i < u) { return 'lower'; }
    if (i === u) { return 'own'; }
    if (i === u + 1) { return 'next'; }
    return 'above';
  }

  /* قصص المستوى الحقيقية بس — الحوارات في تاب «محادثات» والكتب ليها عدّاد لوحده */
  function storiesOf(code) {
    var all = window.STORIES || [], out = [], i, s;
    for (i = 0; i < all.length; i++) {
      s = all[i];
      if (!s || s.level !== code) { continue; }
      if (s.kind === 'dialogue' || s.isBook || s.book) { continue; }
      out.push(s);
    }
    return out;
  }
  function storyById(id) {
    var all = window.STORIES || [], i;
    for (i = 0; i < all.length; i++) { if (all[i] && all[i].id === id) { return all[i]; } }
    return null;
  }
  /* أسماء المسموح في المستوى: null = كله مسموح · [] = مفيش حاجة */
  function allowedIds(code) {
    var st = stateOf(code);
    if (st === 'lower' || st === 'own') { return null; }
    if (st === 'above') { return []; }
    var list = storiesOf(code), out = [], i;
    for (i = 0; i < list.length && i < TEASER; i++) { out.push(list[i].id); }
    return out;
  }
  function storyAllowed(id) {
    var s = storyById(id);
    if (!s) { return true; }                     /* قصة مش معروفة: التطبيق بيتصرف */
    /* محتوى المستخدم نفسه (PDF/كتاب رفعه): مش جزء من تدرّج المكتبة،
       فقفل المستويات ما يمنعوش أبدًا */
    if (s.imported || s.userMade || s.fromUser || s.isUser) { return true; }
    var code = norm(s.level);
    if (!code) { return true; }
    var allow = allowedIds(code);
    return allow === null || allow.indexOf(s.id) >= 0;
  }
  function levelOpen(code) { return stateOf(code) !== 'above'; }
  /* أعلى مستوى مسموح بالنقل ليه = مستواه الحالي أو أعلى مستوى مفتوح (أيهما أعلى).
     لسه مفيش مستوى محفوظ = اختيار أول، كله متاح زي ما كان. */
  function maxAllowedIdx() {
    if (!chosenLevel()) { return ORDER.length - 1; }
    var u = idx(userLevel()), un = unlockedIdx();
    return un > u ? un : u;
  }
  function canMoveTo(code) {
    var i = idx(norm(code));
    if (i < 0) { return false; }
    return i <= maxAllowedIdx();
  }
  function teaserCount(code) {
    var allow = allowedIds(code);
    return allow === null ? storiesOf(code).length : allow.length;
  }

  /* ---------------- ستايل ---------------- */
  var CSS = [
    '#hklOldLink{display:block;width:100%;margin:0 0 10px;padding:8px 2px;min-height:44px;background:none;border:0;',
    'text-align:right;font-family:inherit;font-size:12.5px;font-weight:700;color:var(--ink-2);',
    'cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#hklOldLink:active{color:var(--ink)}',
    '#hklOldLink .hkl-ico{display:inline-block;vertical-align:-2px;margin-left:5px}',

    /* كارت المستوى الجاي */
    '#hklNextCard{margin:18px 0 4px;padding:14px 15px 12px;border-radius:16px;background:var(--surface-2);',
    'border:1px solid var(--line);text-align:right;direction:rtl;position:relative;overflow:hidden}',
    '#hklNextCard[dir=ltr]{direction:ltr;text-align:left}',
    '#hklNextCard[dir=ltr] .hkl-nc-kicker,#hklNextCard[dir=ltr] .hkl-nc-lab,#hklNextCard[dir=ltr] .hkl-nc-foot{text-align:left}',
    '#hklNextCard .hkl-nc-kicker{font-size:11.5px;font-weight:800;color:var(--ink-2);letter-spacing:0}',
    '#hklNextCard .hkl-nc-row{display:flex;align-items:center;gap:7px;margin-top:5px;flex-wrap:wrap}',
    '#hklNextCard .hkl-nc-lv{font-size:16px;font-weight:900;color:var(--ink)}',
    '#hklNextCard .hkl-nc-chip{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;',
    'font-size:10.5px;font-weight:900;background:var(--ok-soft);color:var(--ok-l);border:1px solid var(--ok-soft)}',
    '#hklNextCard .hkl-nc-chip svg{width:10px;height:10px;display:block}',
    '#hklNextCard .hkl-nc-lab{margin-top:11px;font-size:11.5px;font-weight:800;color:var(--ink-2)}',
    '#hklNextCard .hkl-nc-lessons{display:flex;flex-direction:column;gap:8px;margin-top:7px}',
    '#hklNextCard .hkl-nc-lesson{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;',
    'padding:8px 11px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);text-align:right;',
    'font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '#hklNextCard .hkl-nc-lesson:active{background:var(--surface-2)}',
    '#hklNextCard .hkl-nc-n{width:22px;height:22px;flex:0 0 auto;border-radius:7px;display:grid;place-items:center;',
    'background:var(--ok-soft);color:var(--ok-l);font-size:11px;font-weight:900}',
    '#hklNextCard .hkl-nc-lt{flex:1;min-width:0;font-size:13px;font-weight:800;color:var(--ink);',
    'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr;text-align:right}',
    '#hklNextCard .hkl-nc-lt{display:flex;flex-direction:column;gap:2px;white-space:normal;overflow:visible}',
    '#hklNextCard .hkl-nc-en{font-size:13px;font-weight:800;color:var(--ink);line-height:1.25;',
    'white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#hklNextCard .hkl-nc-ar{font-size:11.5px;font-weight:600;color:var(--ink-2);line-height:1.3;font-style:normal;',
    'white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#hklNextCard .hkl-nc-go{font-size:16px;color:var(--ink-2);flex:0 0 auto}',
    '#hklNextCard .hkl-nc-foot{margin-top:11px;padding-top:9px;border-top:1px solid var(--line);',
    'font-size:11.5px;font-weight:700;color:var(--ink-2)}',
    '#hklNextCard .hkl-nc-more{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;',
    'min-height:44px;margin-top:9px;padding:0 12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);',
    'color:var(--ok-l);font-family:inherit;font-size:13px;font-weight:900;cursor:pointer}',
    '#hklNextCard .hkl-nc-more:active{background:var(--surface-3)}',

    /* شيبس على كارت المستوى */
    '.hkl-chip{display:inline-flex;align-items:center;gap:4px;vertical-align:middle;',
    'margin-right:8px;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:900;line-height:1.6}',
    '#s-levels .hkd-dots i{min-width:14px!important;min-height:6px!important}',
    '.hkl-chip svg{width:10px;height:10px;display:block}',
    '.hkl-chip-cur{background:var(--ok-soft);color:var(--ok-l);border:1px solid var(--ok-soft)}',
    '.hkl-chip-lock{background:var(--line-2);color:var(--ink-2);border:1px solid var(--line-2)}',
    '.hkl-chip-part{background:var(--ok-soft);color:var(--ok-l);border:1px solid var(--ok-soft)}',

    /* كارت المستوى المقفول */
    '.lvl.hkl-locked-lv{cursor:default}',
    '.lvl.hkl-locked-lv .badge{filter:grayscale(1);opacity:.5}',
    '.lvl.hkl-locked-lv h3{color:var(--ink-2)!important}',
    '.lvl.hkl-locked-lv p,.lvl.hkl-locked-lv .lvlmeta{color:var(--ink-3)!important}',
    '.lvl.hkl-locked-lv .bar i{background:var(--surface)!important}',
    '.lvl.hkl-locked-lv .arrow{color:var(--ink-3)}',
    '.lvl.hkl-locked-lv .hkl-lv-lock{position:absolute;top:10px;left:10px;width:22px;height:22px;border-radius:7px;',
    'display:grid;place-items:center;background:var(--surface-2);color:var(--ink-2)}',
    '.lvl.hkl-locked-lv .hkl-lv-lock svg{width:12px;height:12px;display:block}',
    '.lvl.hkl-cur-lv{border-color:var(--ok-soft)!important;box-shadow:0 0 0 1px var(--ok-soft) inset!important}',

    '#hklTestLink{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;',
    'margin:2px 0 6px;padding:8px 12px;background:none;border:0;border-radius:12px;',
    'font-family:inherit;font-size:12.5px;font-weight:800;color:var(--ink-2);cursor:pointer}',
    '#hklTestLink:active{color:var(--ink)}',

    /* الشيت */
    '#hklOldBg{position:fixed;inset:0;background:var(--line-2);opacity:0;pointer-events:none;',
    'transition:opacity .18s;z-index:97000}',
    '#hklOldBg.on{opacity:1;pointer-events:auto}',
    '#hklOldSheet{position:fixed;left:0;right:0;bottom:0;z-index:97001;direction:rtl;',
    'background:var(--surface-2);border-top:1px solid var(--line);border-radius:20px 20px 0 0;',
    'padding:16px 16px calc(20px + env(safe-area-inset-bottom));max-height:82vh;overflow-y:auto;',
    'transform:translateY(102%);transition:transform .22s cubic-bezier(.22,.7,.3,1);',
    'font-family:"Cairo","Segoe UI",Tahoma,system-ui,sans-serif}',
    '#hklOldSheet.on{transform:translateY(0)}',
    '#hklOldSheet .hkl-sh-t{font-size:17px;font-weight:900;color:var(--ink);padding-left:52px}',
    '#hklOldSheet .hkl-sh-s{font-size:12.5px;font-weight:700;color:var(--ink-2);margin-top:4px;line-height:1.5}',
    '#hklOldSheet .hkl-sh-x{position:absolute;top:12px;left:12px;width:44px;height:44px;border-radius:12px;',
    'border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font-size:17px;font-weight:800;',
    'display:grid;place-items:center;cursor:pointer;font-family:inherit}',
    '#hklOldSheet .hkl-sh-list{margin-top:14px;display:flex;flex-direction:column;gap:9px}',
    '#hklOldSheet .hkl-sh-row{display:flex;align-items:center;gap:11px;width:100%;min-height:56px;',
    'padding:10px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--line);',
    'text-align:right;font-family:inherit;cursor:pointer}',
    '#hklOldSheet .hkl-sh-row:active{background:var(--surface-2)}',
    '#hklOldSheet .hkl-sh-b{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;',
    'font-size:13px;font-weight:900;color:var(--on-brand);background:var(--ok);flex:0 0 auto}',
    '#hklOldSheet .hkl-sh-n{flex:1;min-width:0}',
    '#hklOldSheet .hkl-sh-n b{display:block;font-size:14.5px;font-weight:900;color:var(--ink)}',
    '#hklOldSheet .hkl-sh-n span{display:block;font-size:11.5px;font-weight:700;color:var(--ink-2);margin-top:2px}',
    '#hklOldSheet .hkl-sh-go{font-size:18px;color:var(--ink-2);flex:0 0 auto}',
    'html.hklk-lock,html.hklk-lock body{overflow:hidden}',

    /* المكتبة: نوت + قصص مقفولة */
    '#hklLibNote{margin:0 0 14px;padding:12px 14px;border-radius:14px;background:var(--surface-2);',
    'border:1px solid var(--line);direction:rtl;text-align:right}',
    '#hklLibNote b{display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:900;color:var(--ink)}',
    '#hklLibNote b svg{width:13px;height:13px;flex:0 0 auto}',
    '#hklLibNote span{display:block;margin-top:4px;font-size:12px;font-weight:700;color:var(--ink-2);line-height:1.5}',
    '#hklLibNote .hkl-note-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;',
    'margin-top:10px;padding:0 12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--line);',
    'color:var(--ok-l);font-family:inherit;font-size:13px;font-weight:900;cursor:pointer}',
    '#libList.hkl-teaser>*:not(.story):not(#hklLibNote){display:none!important}',
    '.story.hkl-locked{position:relative;cursor:default;filter:saturate(.3);opacity:.7}',
    '.story.hkl-locked .cover:after{content:"";position:absolute;inset:0;background:var(--line-2)}',
    '.story.hkl-locked .hkl-story-lock{position:absolute;left:10px;top:10px;z-index:3;display:inline-flex;',
    'align-items:center;gap:4px;padding:5px 9px;border-radius:999px;background:var(--line-2);',
    'color:var(--ink);font-size:10.5px;font-weight:900}',
    '.story.hkl-locked .hkl-story-lock svg{width:10px;height:10px;display:block}'
  ].join('');

  function injectCSS() {
    if (document.getElementById(ID_CSS)) { return; }
    var s = document.createElement('style');
    s.id = ID_CSS;
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  var LOCK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/>' +
    '<path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  var OPEN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v18H6.5A2.5 2.5 0 0 0 4 23z"/>' +
    '<path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v18h4.5A2.5 2.5 0 0 1 20 23z"/></svg>';
  var BACK_SVG = '<svg class="hkl-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" ' +
    'stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M9 14l-4-4 4-4"/><path d="M5 10h9a5 5 0 0 1 0 10h-3"/></svg>';

  function levelName(c) { return isEn() ? (NAME_EN[c] || c) : (NAME[c] || c); }
  function storyTitle(s) {
    if (!s) { return t('noStories'); }
    var ar = !isEn() && s.titleAr;
    return ar ? s.titleAr : s.title;
  }
  /* اسم القصة بنفس شكل كروت المكتبة: الإنجليزي الأول والعربي تحته */
  function lessonTitle(s) {
    if (!s || (!s.title && !s.titleAr)) { return '<b class="hkl-nc-en">' + esc(t('noStories')) + '</b>'; }
    var enT = s.title || '', arT = s.titleAr || '';
    var out = '<b class="hkl-nc-en" dir="ltr">' + esc(enT || arT) + '</b>';
    if (arT && enT && arT !== enT) out += '<i class="hkl-nc-ar" dir="rtl" data-hk-keep="1">' + esc(arT) + '</i>';
    return out;
  }

  /* ---------------- المسار ---------------- */
  function paintPath() {
    var wrap = q('#s-path .pathwrap');
    if (!wrap) { return; }
    var card0 = document.getElementById(ID_NEXT);
    if (!chosenLevel()) {
      if (card0 && card0.parentNode) { card0.parentNode.removeChild(card0); }
      return;
    }
    var u = userLevel(), nx = nextLevel(), lows = lowerLevels();

    /* المستوى اتغيّر والعقد لسه على القديم: نعيد رسم المسار */
    if (norm(window.libLevel) !== u && !paintPath._re) {
      paintPath._re = 1;
      try { if (typeof window.renderPath === 'function') { window.renderPath(); } } catch (e) {}
      paintPath._re = 0;
      return;
    }

    /* سطر «راجع مستوى أقدم» */
    var link = document.getElementById(ID_LINK);
    if (!lows.length) {
      /* بدل ما الزرار يختفي أو يبقى ميت: يفضل مكانه، معطّل، ومكتوب عليه السبب */
      if (link) {
        link.disabled = true;
        link.setAttribute('aria-disabled', 'true');
        link.style.opacity = '.55';
        link.style.cursor = 'default';
        link.textContent = 'مفيش مستوى أقدم متاح';
      }
    } else if (!link) {
      link = mk('button', null, ID_LINK);
      link.type = 'button';
      link.innerHTML = BACK_SVG + esc(t('oldLink'));
      link.setAttribute('aria-haspopup', 'dialog');
      link.onclick = openOldSheet;
      if (wrap.firstChild) { wrap.insertBefore(link, wrap.firstChild); } else { wrap.appendChild(link); }
    } else {
      /* الهاندلر بيتفقد لو حد أعاد بناء العنصر أو استنسخه — نربطه تاني كل رسمة */
      link.disabled = false;
      link.removeAttribute('aria-disabled');
      link.style.opacity = '';
      link.style.cursor = '';
      if (link.onclick !== openOldSheet) { link.onclick = openOldSheet; }
      if (link.parentNode !== wrap) { wrap.insertBefore(link, wrap.firstChild); }
    }

    var card = document.getElementById(ID_NEXT);
    if (!nx) {
      if (card && card.parentNode) { card.parentNode.removeChild(card); }
      return;
    }

    var list = storiesOf(nx), open = list.slice(0, TEASER), rest = list.length - open.length;
    var sig = [u, nx, open.map(function (s) { return s.id; }).join(','), list.length, isEn() ? 'en' : 'ar'].join('|');
    if (card && card.getAttribute('data-hkl-sig') === sig) { return; }

    var html = '<div class="hkl-nc-kicker">' + esc(t('nextKicker', u)) + '</div>' +
      '<div class="hkl-nc-row"><span class="hkl-nc-lv">' + esc(nx) + ' · ' + esc(levelName(nx)) + '</span>' +
      '<span class="hkl-nc-chip">' + OPEN_SVG + esc(t('chipTeaser')) + '</span></div>';

    if (open.length) {
      html += '<div class="hkl-nc-lab">' + esc(t('lessons')) + '</div><div class="hkl-nc-lessons">';
      for (var i = 0; i < open.length; i++) {
        html += '<button class="hkl-nc-lesson" type="button" data-sid="' + esc(open[i].id) + '">' +
          '<span class="hkl-nc-n">' + (i + 1) + '</span>' +
          '<span class="hkl-nc-lt">' + lessonTitle(open[i]) + '</span>' +
          '<span class="hkl-nc-go">›</span></button>';
      }
      html += '</div>';
    }
    if (rest > 0) {
      html += '<div class="hkl-nc-foot">' + esc(t('nextFoot', storyCount(rest), u)) + '</div>';
    }
    html += '<button class="hkl-nc-more" type="button" data-lv="' + esc(nx) + '">' +
      esc(t('seeLib', nx)) + ' ›</button>';

    if (!card) { card = mk('div', null, ID_NEXT); }
    card.setAttribute('dir', isEn() ? 'ltr' : 'rtl');
    card.innerHTML = html;
    card.setAttribute('data-hkl-sig', sig);
    card.setAttribute('aria-label', nx + ' — ' + t('chipTeaser'));
    card.removeAttribute('role');
    card.removeAttribute('tabindex');
    card.onclick = null;

    var btns = qa('button', card);
    for (var j = 0; j < btns.length; j++) {
      btns[j].onclick = function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        var sid = this.getAttribute('data-sid');
        if (sid) { openStoryGuarded(sid); return; }
        var lv = this.getAttribute('data-lv');
        if (lv) { previewLevel(lv); }
      };
    }

    var mascot = q('#s-path .mascotrow');
    if (mascot && mascot.parentNode === wrap) { wrap.insertBefore(card, mascot); }
    else if (card.parentNode !== wrap) { wrap.appendChild(card); }
  }

  /* ---------------- شاشة اختيار المستوى ---------------- */
  function codeOfLevelCard(card) {
    var b = card.querySelector('.badge');
    return norm(b ? b.textContent : '');
  }
  function paintLevels() {
    var list = document.getElementById('levelsList');
    if (!list) { return; }
    if (!chosenLevel()) {
      qa('.lvl', list).forEach(function (c) {
        c.classList.remove('hkl-locked-lv', 'hkl-cur-lv');
        c.removeAttribute('aria-disabled');
        var ch = c.querySelector('.hkl-chip');
        if (ch && ch.parentNode) { ch.parentNode.removeChild(ch); }
        var lk = c.querySelector('.hkl-lv-lock');
        if (lk && lk.parentNode) { lk.parentNode.removeChild(lk); }
        if (c.getAttribute('data-hkl-onclick') !== null) {
          c.setAttribute('onclick', c.getAttribute('data-hkl-onclick'));
          c.removeAttribute('data-hkl-onclick');
        }
        c.removeAttribute('data-hkl-state');
      });
      return;
    }
    var u = userLevel();
    var cards = qa('.lvl', list), i;
    for (i = 0; i < cards.length; i++) {
      var card = cards[i], code = codeOfLevelCard(card);
      if (!code) { continue; }
      var st = stateOf(code);
      var want = st + '|' + (isEn() ? 'en' : 'ar');
      if (card.getAttribute('data-hkl-state') === want) { continue; }
      card.setAttribute('data-hkl-state', want);

      /* إعادة الضبط */
      card.classList.remove('hkl-locked-lv', 'hkl-cur-lv');
      card.removeAttribute('aria-disabled');
      var old = card.querySelector('.hkl-lv-lock');
      if (old && old.parentNode) { old.parentNode.removeChild(old); }
      if (card.getAttribute('data-hkl-onclick') !== null) {
        card.setAttribute('onclick', card.getAttribute('data-hkl-onclick'));
        card.removeAttribute('data-hkl-onclick');
      }
      var chip = card.querySelector('.hkl-chip');
      var h3 = card.querySelector('h3');

      if (st === 'above') {
        /* مقفول: شكل مقفول + تعطيل الضغط */
        card.classList.add('hkl-locked-lv');
        card.setAttribute('aria-disabled', 'true');
        var oc = card.getAttribute('onclick');
        if (oc !== null) {
          card.setAttribute('data-hkl-onclick', oc);
          card.removeAttribute('onclick');
        }
        var badge = mk('span', 'hkl-lv-lock');
        badge.innerHTML = LOCK_SVG;
        badge.setAttribute('aria-hidden', 'true');
        card.appendChild(badge);
        if (!chip) {
          chip = mk('span', 'hkl-chip hkl-chip-lock');
          if (h3) { h3.appendChild(chip); } else { card.appendChild(chip); }
        }
        chip.className = 'hkl-chip hkl-chip-lock';
        chip.innerHTML = LOCK_SVG + esc(t('chipLock'));
      } else if (st === 'next') {
        if (!chip) {
          chip = mk('span', 'hkl-chip hkl-chip-part');
          if (h3) { h3.appendChild(chip); } else { card.appendChild(chip); }
        }
        chip.className = 'hkl-chip hkl-chip-part';
        chip.innerHTML = esc(t('chipTeaser'));
      } else if (st === 'own') {
        card.classList.add('hkl-cur-lv');
        if (!chip) {
          chip = mk('span', 'hkl-chip hkl-chip-cur');
          if (h3) { h3.appendChild(chip); } else { card.appendChild(chip); }
        }
        chip.className = 'hkl-chip hkl-chip-cur';
        chip.innerHTML = esc(t('chipOwn'));
      } else {
        if (chip && chip.parentNode) { chip.parentNode.removeChild(chip); }
      }
    }
    paintTestLink(list);
  }

  /* طريق شرعي لتغيير المستوى بعد أول اختيار: اختبار تحديد المستوى */
  function paintTestLink(list) {
    var btn = document.getElementById('hklTestLink');
    if (typeof window.HKLevelTest === 'undefined' || !window.HKLevelTest || typeof window.HKLevelTest.open !== 'function') {
      if (btn && btn.parentNode) { btn.parentNode.removeChild(btn); }
      return;
    }
    if (!btn) {
      btn = mk('button', null, 'hklTestLink');
      btn.type = 'button';
      btn.onclick = function (e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        try { window.HKLevelTest.open(); } catch (err) {}
      };
      if (list.parentNode) { list.parentNode.insertBefore(btn, list.nextSibling); }
    }
    if (btn.textContent !== t('testLink')) { btn.textContent = t('testLink'); }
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
    var lows = lowerLevels();
    var html = '<button class="hkl-sh-x" type="button" aria-label="إغلاق">✕</button>' +
      '<div class="hkl-sh-t">' + esc(t('sheetTitle')) + '</div>' +
      '<div class="hkl-sh-s">' + esc(t('sheetSub')) + '</div>' +
      '<div class="hkl-sh-list">';
    for (var i = 0; i < lows.length; i++) {
      var c = lows[i], n = storiesOf(c).length;
      html += '<button class="hkl-sh-row" type="button" data-lv="' + esc(c) + '">' +
        '<span class="hkl-sh-b">' + esc(c) + '</span>' +
        '<span class="hkl-sh-n"><b>' + esc(levelName(c)) + '</b>' +
        '<span>' + esc(t('sheetMeta', storyCount(n))) + '</span></span>' +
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
        if (code) { previewLevel(code); }
      };
    }
  }
  function openOldSheet() {
    /* أي خطأ هنا كان بيبلع الضغطة في سكوت: الزرار موجود وعليه onclick
       والشاشة ما بتتغيرش. دلوقتي بنفتح الشيت بأي حال، ولو فشل بنقول السبب. */
    var bg, sh;
    try { buildSheet(); } catch (e) { try { console.warn('[hkl] buildSheet', e); } catch (e2) {} }
    try { renderSheet(); } catch (e) {
      try { console.warn('[hkl] renderSheet', e); } catch (e2) {}
      sh = document.getElementById(ID_SHEET);
      if (sh) { sh.innerHTML = '<button class="hkl-sh-x" type="button" aria-label="إغلاق">✕</button>' +
        '<div class="hkl-sh-t">مستويات أقدم</div>' +
        '<div class="hkl-sh-s">مفيش مستوى أقدم متاح دلوقتي.</div>'; 
        var x0 = sh.querySelector('.hkl-sh-x'); if (x0) { x0.onclick = closeOldSheet; } }
    }
    bg = document.getElementById(ID_BG);
    sh = document.getElementById(ID_SHEET);
    if (bg) { bg.classList.add('on'); }
    if (sh) { sh.classList.add('on'); }
    document.documentElement.classList.add('hklk-lock');
    try { if (typeof window.hkTrack === 'function') { window.hkTrack('old_levels_open', {}); } } catch (e) {}
  }
  function closeOldSheet() {
    var bg = document.getElementById(ID_BG), sh = document.getElementById(ID_SHEET);
    if (bg) { bg.classList.remove('on'); }
    if (sh) { sh.classList.remove('on'); }
    document.documentElement.classList.remove('hklk-lock');
  }

  /* شبكة أمان: أي ضغطة جوه #hklOldLink توصل للشيت حتى لو الهاندلر المباشر ضاع */
  try {
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('#hklOldLink') : null;
      if (!el) { return; }
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') { return; }
      var sh = document.getElementById(ID_SHEET);
      if (sh && sh.classList.contains('on')) { return; }   /* الشيت مفتوح خلاص */
      openOldSheet();
    }, true);
  } catch (e) {}

  /* ---------------- المكتبة ---------------- */
  function idOfStoryCard(card) {
    var m = /openStory\('([^']+)'\)/.exec(card.getAttribute('onclick') || '');
    if (m) { return m[1]; }
    return card.getAttribute('data-hkl-sid');
  }
  function paintLib() {
    var list = document.getElementById('libList');
    if (!list) { return; }
    var code = norm(window.libLevel) || userLevel();
    var st = stateOf(code);
    var allow = allowedIds(code);
    var cards = qa('.story', list), i, locked = 0;

    for (i = 0; i < cards.length; i++) {
      var card = cards[i], id = idOfStoryCard(card);
      if (!id) { continue; }
      if (!card.getAttribute('data-hkl-sid')) { card.setAttribute('data-hkl-sid', id); }
      var isLocked = !(allow === null || allow.indexOf(id) >= 0);
      if (isLocked) {
        locked++;
        if (!card.classList.contains('hkl-locked')) {
          card.classList.add('hkl-locked');
          card.setAttribute('aria-disabled', 'true');
          var oc = card.getAttribute('onclick');
          if (oc !== null) {
            card.setAttribute('data-hkl-onclick', oc);
            card.removeAttribute('onclick');
          }
          if (!card.querySelector('.hkl-story-lock')) {
            var tag = mk('span', 'hkl-story-lock');
            tag.innerHTML = LOCK_SVG + esc(t('lockedStory'));
            card.appendChild(tag);
          }
        }
      } else if (card.classList.contains('hkl-locked')) {
        card.classList.remove('hkl-locked');
        card.removeAttribute('aria-disabled');
        var l = card.querySelector('.hkl-story-lock');
        if (l && l.parentNode) { l.parentNode.removeChild(l); }
        if (card.getAttribute('data-hkl-onclick') !== null) {
          card.setAttribute('onclick', card.getAttribute('data-hkl-onclick'));
          card.removeAttribute('data-hkl-onclick');
        }
      }
    }

    /* النوت */
    var note = document.getElementById(ID_NOTE);
    var sig = [code, st, locked, isEn() ? 'en' : 'ar'].join('|');
    if (note && note.getAttribute('data-hkl-sig') === sig) { return; }

    if (st === 'next') {
      list.classList.add('hkl-teaser');
      var rest = storiesOf(code).length - TEASER;
      if (rest < 0) { rest = 0; }
      if (!note) { note = mk('div', null, ID_NOTE); }
      if (note.parentNode !== list) { list.insertBefore(note, list.firstChild); }
      note.innerHTML = '<b>' + OPEN_SVG + esc(t('noteTitleTeaser', code)) + '</b>' +
        '<span>' + esc(t('noteBodyTeaser', code, storyCount(rest), userLevel())) + '</span>';
      note.setAttribute('data-hkl-sig', sig);
    } else if (st === 'above') {
      list.classList.add('hkl-teaser');
      if (!note) { note = mk('div', null, ID_NOTE); }
      if (note.parentNode !== list) { list.insertBefore(note, list.firstChild); }
      note.innerHTML = '<b>' + LOCK_SVG + esc(t('noteTitle')) + '</b>' +
        '<span>' + esc(t('noteBody', code, userLevel())) + '</span>' +
        '<button class="hkl-note-btn" type="button" id="hklNoteTest">' + esc(t('lockTest')) + '</button>' +
        '<button class="hkl-note-btn" type="button" id="hklNoteBack">' + esc(t('backOwn')) + '</button>';
      note.setAttribute('data-hkl-sig', sig);
      var testBtn = document.getElementById('hklNoteTest');
      if (testBtn) { testBtn.onclick = function (e) { if (e) { e.stopPropagation(); } openExamNow(); }; }
      var back = document.getElementById('hklNoteBack');
      if (back) { back.onclick = function (e) { if (e) { e.stopPropagation(); } previewLevel(userLevel()); }; }
    } else {
      list.classList.remove('hkl-teaser');
      if (note && note.parentNode) { note.parentNode.removeChild(note); }
    }
  }

  /* ---------------- الحراسة ---------------- */
  function openStoryGuarded(id) {
    if (!storyAllowed(id)) {
      say(t('storyLockToast', userLevel()));
      return false;
    }
    if (typeof window.openStory === 'function') { window.openStory(id); return true; }
    return false;
  }
  /* معاينة مستوى: بتفتح مكتبته من غير ما تغيّر مستوى المستخدم */
  function previewLevel(code) {
    var c = norm(code);
    if (!c) { return false; }
    if (!levelOpen(c)) {
      say(t('lockToast', userLevel()));
      return false;
    }
    try { window.libLevel = c; } catch (e) {}
    try { if (typeof window.renderLib === 'function') { window.renderLib(); } } catch (e2) {}
    try { if (typeof window.go === 'function') { window.go('s-lib'); } } catch (e3) {}
    return true;
  }

  /* محتوى المستخدم فوق مستواه: تنبيه لطيف بزر «افتحه برضه» — مش منع */
  var IMPORT_OK = {};
  function rank(code) { var i = ORDER.indexOf(norm(code)); return i < 0 ? 0 : i; }
  function maybeWarnImported(id, go) {
    var s = storyById(id);
    if (!s) { return go(); }
    var imported = !!(s.imported || s.userMade || s.fromUser || s.isUser);
    if (!imported || IMPORT_OK[id]) { return go(); }
    var a = rank(s.level), b = rank(userLevel());
    if (a <= b) { return go(); }
    try { closeLockNote(); } catch (e) {}
    lockNoteCSS();
    var bg = document.createElement('div'); bg.id = 'hklkNoteBg';
    var box = document.createElement('div'); box.id = 'hklkNote';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.setAttribute('dir', 'rtl');
    box.innerHTML = '<div class="hklk-note-t">ده أعلى من مستواك</div>' +
      '<div class="hklk-note-b">المحتوى ده في مستوى ' + s.level + ' وإنت في ' + userLevel() +
      '. تقدر تفتحه عادي — بس ممكن يبقى صعب شوية.</div>' +
      '<button class="hklk-note-go" type="button">افتحه برضه</button>' +
      '<button class="hklk-note-x" type="button">رجوع</button>';
    bg.appendChild(box); document.body.appendChild(bg);
    bg.addEventListener('click', function (e) { if (e.target === bg) { closeLockNote(); } });
    box.querySelector('.hklk-note-x').onclick = function () { closeLockNote(); };
    box.querySelector('.hklk-note-go').onclick = function () {
      IMPORT_OK[id] = 1;
      closeLockNote();
      go();
    };
    return false;
  }

  function wrapOpenStory() {
    if (typeof window.openStory !== 'function' || window.openStory.__hklk) { return; }
    var orig = window.openStory;
    var w = function (id) {
      if (!storyAllowed(id)) {
        say(t('storyLockToast', userLevel()));
        return;
      }
      var self = this, args = arguments;
      var open = function () { return orig.apply(self, args); };
      return maybeWarnImported(id, open);
    };
    w.__hklk = 1;
    window.openStory = w;
  }
  function wrapOpenLevel() {
    if (typeof window.openLevel !== 'function' || window.openLevel.__hklk) { return; }
    var orig = window.openLevel;
    var w = function (code) {
      if (!levelOpen(code)) {
        say(t('lockToast', userLevel()));
        return;
      }
      return orig.apply(this, arguments);
    };
    w.__hklk = 1;
    window.openLevel = w;
  }
  /* أي كتابة للمستوى من أي موديول: مفيش طلوع فوق المسموح — بيرجع لمستواه بهدوء */
  function wrapLevelWriters() {
    var HL = window.HKLevel;
    if (HL && typeof HL.set === 'function' && !HL.set.__hklk) {
      var o1 = HL.set;
      var w1 = function (code) {
        if (!canMoveTo(code)) { return chosenLevel(); }
        return o1.apply(this, arguments);
      };
      w1.__hklk = 1;
      HL.set = w1;
    }
    var LT = window.HKLevelTest;
    if (LT && typeof LT.changeLevel === 'function' && !LT.changeLevel.__hklk) {
      var o2 = LT.changeLevel;
      var w2 = function (code) {
        if (!canMoveTo(code)) { return null; }
        return o2.apply(this, arguments);
      };
      w2.__hklk = 1;
      LT.changeLevel = w2;
    }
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

  /* ---------------- رسالة «المستوى مقفول» ---------------- */
  function lockNoteCSS() {
    if (document.getElementById('hklkNoteCSS')) { return; }
    var st = document.createElement('style');
    st.id = 'hklkNoteCSS';
    st.textContent = [
      /* z-index كان 9998/9999 — أوفرلاي اختبار المستوى بيقعد على 100002،
         فالبوب-أب كان بيطلع تحته ومقصوص. وكمان سقف ارتفاع للأجهزة الصغيرة. */
      '#hklkNoteBg{position:fixed;inset:0;background:var(--line-2);z-index:100060}',
      '#hklkNote{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:100061;',
      'width:min(92vw,380px);max-height:86vh;overflow:auto;-webkit-overflow-scrolling:touch;',
      'background:var(--surface);border:1px solid var(--line);border-radius:18px;',
      'padding:18px 18px calc(14px + env(safe-area-inset-bottom,0px));color:var(--brand);box-shadow:0 18px 44px var(--line-2)}',
      '#hklkNote .hklk-note-t{font-size:17px;font-weight:900;margin-bottom:8px}',
      '#hklkNote .hklk-note-b{font-size:14px;line-height:1.6;color:var(--ink);margin-bottom:14px}',
      '#hklkNote button{display:block;width:100%;min-height:48px;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer}',
      '#hklkNote .hklk-note-go{border:0;background:var(--brand);color:var(--on-brand);margin-bottom:8px}',
      '#hklkNote .hklk-note-x{border:1px solid var(--line);background:transparent;color:var(--ink)}'
    ].join('');
    (document.head || document.documentElement).appendChild(st);
  }
  /* نفس البوب-أب المتوحّد للمستوى المقفول — المكتبة بتستخدمه بدل الشريط الصغير */
  try { window.HKLockNote = { open: openLockNote, close: closeLockNote }; } catch (e) {}

  function openExamNow() {
    /* «اختبر مستواك» = اختبار تحديد المستوى (leveltest.js) اللي بيغيّر المستوى فعلاً.
       HKExam هو اختبار نهاية المستوى وبيترفض لو المستوى مش مخلص — فمكانوش يشتغل هنا. */
    try { if (window.HKLevelTest && typeof window.HKLevelTest.open === 'function') { window.HKLevelTest.open(); return true; } } catch (e) {}
    try { if (window.HKExam && typeof window.HKExam.open === 'function') { window.HKExam.open(); return true; } } catch (e2) {}
    return false;
  }
  function closeLockNote() {
    var b = document.getElementById('hklkNoteBg'), n = document.getElementById('hklkNote');
    if (b && b.parentNode) { b.parentNode.removeChild(b); }
    if (n && n.parentNode) { n.parentNode.removeChild(n); }
  }
  /* الضغط على مستوى مقفول بيفتح رسالة فيها الشرط وزرار للاختبار —
     قبل كده كان توست بيختفي في ثانيتين ومفيش أي طريقة يعرف منها إيه المطلوب. */
  function prevLevelOf(code) {
    try {
      var i = ORDER.indexOf(norm(code));
      if (i > 0) { return ORDER[i - 1]; }
      return userLevel();
    } catch (e) { return userLevel(); }
  }
  function openLockNote(code) {
    try { closeLockNote(); } catch (e) {}
    lockNoteCSS();
    var bg = document.createElement('div');
    bg.id = 'hklkNoteBg';
    var box = document.createElement('div');
    box.id = 'hklkNote';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('dir', isEn() ? 'ltr' : 'rtl');
    /* t() بيستبدل {a} بنفسه — الاستبدال اليدوي كان بيلاقيها متشالة فيطلع الفراغ */
    /* المستوى اللي قبله مباشرة: B2 بعد B1 · C1 بعد B2 · C2 بعد C1
       (قبل كده كان بياخد مستواك الحالي، فـC1 كان بيقول «بيفتح لما تخلص A2») */
    var why = t('lockWhy', prevLevelOf(code));
    var hasTest = false;
    try { hasTest = !!(window.HKLevelTest && typeof window.HKLevelTest.open === 'function'); } catch (e) {}
    var html2 = '<div class="hklk-note-t">' + esc(t('lockTitle')) + ' · ' + esc(norm(code)) + '</div>' +
      '<div class="hklk-note-b">' + why + '</div>' +
      (hasTest ? '<button class="hklk-note-go" type="button" id="hklkNoteTest">' + esc(t('lockTest')) + '</button>' : '') +
      '<button class="hklk-note-x" type="button" id="hklkNoteOk">' + esc(t('lockOk')) + '</button>';
    box.innerHTML = html2;
    document.body.appendChild(bg);
    document.body.appendChild(box);
    bg.onclick = closeLockNote;
    var ok = document.getElementById('hklkNoteOk');
    if (ok) { ok.onclick = closeLockNote; }
    var ts = document.getElementById('hklkNoteTest');
    if (ts) { ts.onclick = function () { try { closeLockNote(); } catch (e) {} openExamNow(); }; }
  }

  /* ضغطة على كارت مقفول: بتتقفل قبل أي onclick أو أي listener تاني */
  function onCaptureClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) { return; }

    /* لينك «صفحة المستوى · شرح ومفردات» لمستوى مقفول: بيمنع الطلوع من التطبيق
       ويوري نفس الرسالة (اللينك ممكن يطلع بره كارت المستوى في الـDOM). */
    var seo = tgt.closest('a.lvl-seo');
    if (seo) {
      var href = String(seo.getAttribute('href') || '');
      var mS = /levels\/([a-c][12])/i.exec(href);
      var lvS = mS ? norm(mS[1]) : '';
      if (lvS && !levelOpen(lvS)) {
        e.preventDefault();
        if (e.stopImmediatePropagation) { e.stopImmediatePropagation(); }
        openLockNote(lvS);
        return;
      }
    }

    /* الشيبس في شاشة المستويات هي `.lvl` مش `.card.lvl` — الشرط القديم
       كان بيفوّت الضغطة تماماً، فالمستوى المقفول ما بيردّش بأي رسالة. */
    var card = tgt.closest('#levelsList .lvl, #levelsList .card.lvl');
    if (card) {
      var code = codeOfLevelCard(card);
      /* كارت مقفول بيرد دايمًا — حتى لو المستخدم لسه ماختارش مستوى */
      if (code && !levelOpen(code)) {
        e.preventDefault();
        if (e.stopImmediatePropagation) { e.stopImmediatePropagation(); }
        openLockNote(code);
        return;
      }
      if (code && chosenLevel()) {
        /* الضغط على كارت مستوى بيفتح مكتبته (مراجعة/معاينة) ومش بيغيّر
           مستوى المستخدم - المستوى بيطلع باختبار المستوى بس. */
        e.preventDefault();
        if (e.stopImmediatePropagation) { e.stopImmediatePropagation(); }
        if (!levelOpen(code)) { openLockNote(code); return; }
        previewLevel(code);
        return;
      }
    }

    var story = tgt.closest('#libList .story');
    if (story) {
      var sid = idOfStoryCard(story);
      if (sid && !storyAllowed(sid)) {
        e.preventDefault();
        if (e.stopImmediatePropagation) { e.stopImmediatePropagation(); }
        /* نفس رسالة المستوى المقفول: الشرط + زرار الاختبار — مش توست بيختفي */
        var stLevel = '';
        try { var stObj = storyById(sid); stLevel = stObj ? norm(stObj.level) : ''; } catch (e3) {}
        openLockNote(stLevel || userLevel());
        return;
      }
    }
  }

  /* القارئ: أي قصة مش مسموحة بتتقفل الشاشة بتاعتها */
  function enforceReader() {
    var sRead = document.getElementById('s-read'), sIntro = document.getElementById('s-intro');
    var onRead = sRead && sRead.classList.contains('on');
    var onIntro = sIntro && sIntro.classList.contains('on');
    if (!onRead && !onIntro) { return; }
    var st = null;
    try { st = (window.R && window.R.story) || (window.LES && window.LES.story); } catch (e) {}
    if (!st || !st.id || !st.level) { return; }
    if (storyAllowed(st.id)) { return; }
    try { if (typeof window.stopPlay === 'function') { window.stopPlay(); } } catch (e2) {}
    say(t('storyLockToast', userLevel()));
    try {
      window.libLevel = userLevel();
      if (typeof window.renderLib === 'function') { window.renderLib(); }
      if (typeof window.go === 'function') { window.go('s-lib'); } else { return; }
    } catch (e3) {}
  }

  /* ---------------- تشغيل ---------------- */
  function tick() {
    injectCSS();
    wrapOpenStory();
    wrapOpenLevel();
    wrapPath();
    wrapLevels();
    wrapLib();
    try { wrapLevelWriters(); } catch (e0) {}
    /* اتشال بقرار محمد: مفيش أي حاجة تطلّع المستخدم من قارئ دخل فيه بنفسه.
       القفل عند الباب بس (wrapOpenStory / onCaptureClick)، مش في نص الأوضة. */
    // try { enforceReader(); } catch (e) {}
    try { if (document.getElementById('s-path') && document.getElementById('s-path').classList.contains('on')) { paintPath(); } } catch (e2) {}
    try { if (document.getElementById('s-levels') && document.getElementById('s-levels').classList.contains('on')) { paintLevels(); } } catch (e3) {}
    try { if (document.getElementById('s-lib') && document.getElementById('s-lib').classList.contains('on')) { paintLib(); } } catch (e4) {}
  }

  document.addEventListener('click', onCaptureClick, true);
  document.addEventListener('keydown', function (e) {
    if (e && e.key === 'Escape') { closeOldSheet(); }
  }, false);
  try {
    window.addEventListener('hk:level', function () { try { tick(); } catch (e) {} }, false);
    window.addEventListener('hk:level-change', function () { try { tick(); } catch (e) {} }, false);
  } catch (e5) {}

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tick);
  } else {
    tick();
  }
  setInterval(function () { try { tick(); } catch (e) {} }, 900);

  window.HKLevelsLock = {
    v: 5,
    canMoveTo: canMoveTo,
    maxAllowedIdx: maxAllowedIdx,
    userLevel: userLevel,
    nextLevel: nextLevel,
    lowerLevels: lowerLevels,
    stateOf: stateOf,
    storyAllowed: storyAllowed,
    levelOpen: levelOpen,
    allowedIds: allowedIds,
    storiesOf: storiesOf,
    previewLevel: previewLevel,
    storyCount: storyCount,
    refresh: tick
  };
  window.hkLevelLockRefresh = tick;
})();
