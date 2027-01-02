/* ============================================================================
   حكايات · محرّك الثيمات (hk-theme.js · v1)
   ----------------------------------------------------------------------------
   شغله تلات حاجات وبس:
     1) يقرا الاختيار المحفوظ ويطبّقه (القراءة الحقيقية بتحصل في <head> قبل
        أول رسمة — هنا بس بنكمّل ونسمع تغيّر نظام الموبايل).
     2) يحفظ أي تغيير: hk_theme_mode (light|dark|system) +
        hk_theme_dark (night|charcoal) + hk_theme_light (cream|daylight).
     3) يبني الكونترول جوه شاشة الإعدادات: تلاتة (فاتح/غامق/حسب الموبايل)
        + أربع باليتات (اتنين غامق، اتنين فاتح).

   مفيش أي لون هنا — كل الألوان في hk-theme.css.
   ========================================================================== */
(function () {
  'use strict';
  if (window.HKTheme && window.HKTheme.v >= 1) { return; }

  var K_MODE = 'hk_theme_mode', K_DARK = 'hk_theme_dark', K_LIGHT = 'hk_theme_light';
  var MODES = { light: 1, dark: 1, system: 1 };
  var DARKS = { night: 1, forest: 1 };
  var LIGHTS = { cream: 1, daylight: 1 };
  var TC = { night: '#0C1628', forest: '#0E1813', cream: '#F9F5ED', daylight: '#FDFDFB' };
  var LABEL = { night: 'أزرق ليلي', forest: 'أخضر غامق', cream: 'فاتح كريمي', daylight: 'فاتح أزرق دافي' };

  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var state = {
    mode: get(K_MODE, 'dark'),
    dark: get(K_DARK, 'night'),
    light: get(K_LIGHT, 'cream')
  };
  if (!MODES[state.mode]) { state.mode = 'dark'; }
  if (!DARKS[state.dark]) { state.dark = 'night'; }
  if (!LIGHTS[state.light]) { state.light = 'cream'; }

  function sysDark() {
    try { return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return true; }
  }

  function resolved() {
    var dark = state.mode === 'dark' || (state.mode === 'system' && sysDark());
    return { dark: dark, theme: dark ? state.dark : state.light };
  }

  function apply(quiet) {
    var r = resolved();
    var root = document.documentElement;
    if (!quiet) {
      root.classList.add('hk-theming');
      setTimeout(function () { root.classList.remove('hk-theming'); }, 80);
    }
    root.setAttribute('data-theme', r.theme);
    root.setAttribute('data-theme-mode', state.mode);
    try {
      var tc = document.querySelector('meta[name="theme-color"]');
      if (tc) { tc.setAttribute('content', TC[r.theme]); }
      var cs = document.querySelector('meta[name="color-scheme"]');
      if (cs) { cs.setAttribute('content', r.dark ? 'dark' : 'light'); }
    } catch (e) {}
    window.__hkTheme = { mode: state.mode, dark: state.dark, light: state.light, theme: r.theme, systemDark: sysDark() };
    try { document.dispatchEvent(new CustomEvent('hk:theme', { detail: window.__hkTheme })); } catch (e) {}
    paintUI();
    return r;
  }

  function tap() {
    try {
      if (window.HKSOUNDS && HKSOUNDS.tap) { HKSOUNDS.tap(); }
      else if (window.hkTap) { hkTap(); }
      else if (navigator.vibrate) { navigator.vibrate(8); }
    } catch (e) {}
  }

  function setMode(m) {
    if (!MODES[m]) { return; }
    state.mode = m; put(K_MODE, m); tap(); apply();
  }
  function setDark(name) {
    if (!DARKS[name]) { return; }
    state.dark = name; state.mode = 'dark';
    put(K_DARK, name); put(K_MODE, 'dark'); tap(); apply();
  }
  function setLight(name) {
    if (!LIGHTS[name]) { return; }
    state.light = name; state.mode = 'light';
    put(K_LIGHT, name); put(K_MODE, 'light'); tap(); apply();
  }

  /* ---------- الكونترول جوه الإعدادات ---------- */
  var BLOCK_ID = 'hktBlock';

  function blockHTML() {
    var segs = [['light', 'فاتح'], ['dark', 'غامق'], ['system', 'حسب إعدادات الجهاز']];
    var h = '<div class="hkt-block" id="' + BLOCK_ID + '">' +
      '<div class="hkt-head"><span class="hkt-title">المظهر</span>' +
      '<span class="hkt-now" id="hktNow"></span></div>' +
      '<div class="hkt-seg" role="radiogroup" aria-label="المظهر">';
    for (var i = 0; i < segs.length; i++) {
      h += '<button type="button" class="hkt-seg-b" role="radio" data-mode="' + segs[i][0] + '">' + segs[i][1] + '</button>';
    }
    h += '</div><div class="hkt-pals">';
    var pals = [['dark', 'night'], ['dark', 'forest'], ['light', 'cream'], ['light', 'daylight']];
    for (var j = 0; j < pals.length; j++) {
      var kind = pals[j][0], name = pals[j][1];
      h += '<button type="button" class="hkt-pal" data-kind="' + kind + '" data-name="' + name + '" aria-label="' + LABEL[name] + '">' +
        '<i class="hkt-sw hkt-sw-' + name + '"><b></b><u></u></i>' +
        '<span>' + LABEL[name] + '</span></button>';
    }
    h += '</div><p class="hkt-note">الشكل بيتحفظ على الجهاز، وبيتطبق من أول ما التطبيق يفتح.</p></div>';
    return h;
  }

  function paintUI() {
    var b = document.getElementById(BLOCK_ID);
    if (!b) { return; }
    var r = resolved();
    var segs = b.querySelectorAll('.hkt-seg-b');
    for (var i = 0; i < segs.length; i++) {
      var on = segs[i].getAttribute('data-mode') === state.mode;
      segs[i].classList.toggle('on', on);
      segs[i].setAttribute('aria-checked', on ? 'true' : 'false');
    }
    var pals = b.querySelectorAll('.hkt-pal');
    for (var j = 0; j < pals.length; j++) {
      var nm = pals[j].getAttribute('data-name');
      var isOn = nm === r.theme;
      pals[j].classList.toggle('on', isOn);
      pals[j].setAttribute('aria-pressed', isOn ? 'true' : 'false');
    }
    var now = document.getElementById('hktNow');
    if (now) {
      var txt = LABEL[r.theme] + (state.mode === 'system' ? ' · حسب إعدادات الجهاز' : '');
      now.textContent = txt;
    }
  }

  function wire(b) {
    b.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) { return; }
      var seg = t.closest('.hkt-seg-b');
      if (seg) { setMode(seg.getAttribute('data-mode')); return; }
      var pal = t.closest('.hkt-pal');
      if (pal) {
        if (pal.getAttribute('data-kind') === 'dark') { setDark(pal.getAttribute('data-name')); }
        else { setLight(pal.getAttribute('data-name')); }
      }
    });
    paintUI();
  }

  function inject() {
    var set = document.querySelector('.hkf-set .hkf-card') || document.querySelector('.hkf-set');
    if (!set || document.getElementById(BLOCK_ID)) { return; }
    var head = set.querySelector('.hkf-sethead');
    var box = document.createElement('div');
    box.innerHTML = blockHTML();
    var node = box.firstChild;
    if (head && head.nextSibling) { set.insertBefore(node, head.nextSibling); }
    else if (head) { set.appendChild(node); }
    else { set.insertBefore(node, set.firstChild); }
    wire(node);
  }

  function watch() {
    try {
      var mo = new MutationObserver(function () { inject(); });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    inject();
  }

  window.HKTheme = {
    v: 1,
    get: function () { return { mode: state.mode, dark: state.dark, light: state.light, theme: resolved().theme }; },
    setMode: setMode, setDark: setDark, setLight: setLight,
    apply: function () { return apply(); },
    labels: LABEL
  };

  /* لو المستخدم على «حسب الموبايل» والموبايل اتغيّر وهو فاتح */
  try {
    var mq = matchMedia('(prefers-color-scheme: dark)');
    var onSys = function () { if (state.mode === 'system') { apply(); } };
    if (mq.addEventListener) { mq.addEventListener('change', onSys); }
    else if (mq.addListener) { mq.addListener(onSys); }
  } catch (e) {}

  /* رجوع من الخلفية أو من الكاش: نعيد التطبيق (ممكن حد مسح التخزين) */
  window.addEventListener('pageshow', function () { apply(true); });

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', watch); }
  else { watch(); }
  apply(true);
})();
