/* ============================================================
   streakfreeze.js — حكايات: لوحة الستريك + تذكير يومي
   ------------------------------------------------------------
   ملف واحد، ES5، من غير مكتبات ولا صور خارجية ولا نت.
   الشغل هنا:
   1) وقت تذكير بيختاره المستخدم، بيتخزن محلي، وإذن الإشعارات
      بيتطلب بس لما يشغّل التذكير، والإشعار بيطلع من الـservice
      worker الموجود (ولو التنبيهات مش متاحة، سطر واحد بيقول إن
      التطبيق محتاج يتسطّب).
   2) لوحة صغيرة بحالة الستريك: الأيام، يوم الراحة بتاع الأسبوع،
      والاسترجاع المتاح.
   منطق يوم الراحة والاسترجاع نفسه مش هنا — بتاع dashboard.js.
   الملف ده بيقرا بس: hk_streak_v1 · hk_dayoff_v1 · hk_dash_v1
   (من غير أي كتابة فيهم)، وأول ما يلاقي window.DASHBOARD بينده
   على streak()/dayOff() بدل ما يقرا المفاتيح بنفسه.
   الكتابة الوحيدة: hk_rem_v1 (وقت التذكير + آخر يوم اتبعت فيه).
   ============================================================ */
(function () {
  'use strict';

  var VERSION = '2.1.0';
  var K_REM = 'hk_rem_v1';
  var K_STREAK = 'hk_streak_v1';
  var K_DAYOFF = 'hk_dayoff_v1';
  var K_SELF = 'hk_dash_v1';
  var DEFAULT_TIME = '20:00';

  var C = {
    card: '#202F36',
    line: '#37464F',
    line2: '#2C3A42',
    text: '#F1F7FB',
    soft: '#9BB0BA',
    soft2: '#C7D6DD',
    gold: '#FFC800',
    goldSoft: '#FFD98A',
    green: '#58CC02',
    greenDark: '#58A700',
    ink: '#131F24'
  };

  /* ---------------- تواريخ (نصوص YYYY-MM-DD، الأسبوع يبدأ السبت) ---------------- */
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayStr() { return ymd(new Date()); }
  function parse(k) {
    var a = String(k || '').split('-');
    return new Date(parseInt(a[0], 10), (parseInt(a[1], 10) || 1) - 1, parseInt(a[2], 10) || 1);
  }
  function isYmd(s) { return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s); }
  function shift(k, n) {
    var d = parse(k);
    d.setDate(d.getDate() + n);
    return ymd(d);
  }
  function diffDays(a, b) { return Math.round((parse(b) - parse(a)) / 86400000); }
  function weekStart(k) {
    var dow = (parse(k).getDay() + 1) % 7;   /* السبت = 0، زي dashboard */
    return shift(k, -dow);
  }
  function dayLabel(k) {
    var t = todayStr();
    if (k === t) { return 'النهاردة'; }
    if (k === shift(t, 1)) { return 'بكرة'; }
    if (k === shift(t, -1)) { return 'إمبارح'; }
    var d = parse(k);
    var names = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    return names[(d.getDay() + 1) % 7] + ' ' + d.getDate();
  }

  /* ---------------- تخزين ---------------- */
  function read(key, def) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) { return def; }
      var o = JSON.parse(raw);
      return (o === null || typeof o === 'undefined') ? def : o;
    } catch (e) { return def; }
  }
  function write(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }

  /* ---------------- الستريك (قراءة بس) ---------------- */
  function streakInfo() {
    var D = window.DASHBOARD;
    if (D && typeof D.stats === 'function') {
      try {
        var st = D.stats();
        if (st && typeof st.streak === 'number') {
          var raw = read(K_STREAK, null) || {};
          return { n: st.streak, last: (typeof raw.last === 'string' ? raw.last : ''), source: 'dashboard' };
        }
      } catch (e) {}
    }
    var s = read(K_STREAK, null) || {};
    var n = Number(s.n);
    if (!isFinite(n) || n < 0) { n = 0; }
    return { n: Math.floor(n), last: (typeof s.last === 'string' ? s.last : ''), source: 'key' };
  }

  /* ---------------- يوم الراحة + الاسترجاع (قراءة بس) ----------------
     مع DASHBOARD: dayOff() بيرجّع { 'YYYY-MM-DD': 1 } لكل الأيام
     المحجوزة (بما فيها الجاية)، و streak() بيرجّع canRestore.
     من غير DASHBOARD: hk_dayoff_v1 = { days: { 'YYYY-MM-DD': ts } }
     و hk_dash_v1.restored = عدد مرات الاسترجاع. نفس المنطق، قراءة. */
  function dayOffMap() {
    var D = window.DASHBOARD;
    if (D && typeof D.dayOff === 'function') {
      try {
        var m = D.dayOff();
        if (m && typeof m === 'object') { return m; }
      } catch (e) {}
    }
    var o = read(K_DAYOFF, null) || {};
    var days = o.days && typeof o.days === 'object' ? o.days : {};
    var out = {}, k;
    for (k in days) { if (Object.prototype.hasOwnProperty.call(days, k) && isYmd(k)) { out[k] = 1; } }
    return out;
  }

  function dayOffFacts() {
    var t = todayStr(), ws = weekStart(t);
    var map = dayOffMap();
    var used = '', planned = '', k;
    for (k in map) {
      if (!Object.prototype.hasOwnProperty.call(map, k)) { continue; }
      if (k >= ws && k <= t) { if (!used || k > used) { used = k; } }
      else if (k > t) { if (!planned || k < planned) { planned = k; } }
    }
    return { usedDay: used, plannedDay: planned };
  }

  function restoreFacts() {
    var self = read(K_SELF, null);
    var usedCount = (self && typeof self === 'object') ? (Number(self.restored) || 0) : null;
    var D = window.DASHBOARD;
    if (D && typeof D.streak === 'function') {
      try {
        var c = D.streak();
        if (c && typeof c.canRestore === 'boolean') {
          if (usedCount > 0) { return { state: 'used' }; }
          return { state: c.canRestore ? 'available' : 'notnow' };
        }
      } catch (e) {}
    }
    if (usedCount === null) { return { state: 'unknown' }; }
    if (usedCount > 0) { return { state: 'used' }; }
    /* من غير DASHBOARD: نفس شرط الاسترجاع — يوم واحد فايت وجوه 48 ساعة */
    var s = read(K_STREAK, null) || {};
    if (isYmd(s.last)) {
      var miss = shift(s.last, 1);
      var hours = (Date.now() - parse(miss).getTime()) / 3600000;
      if (diffDays(s.last, todayStr()) === 2 && hours <= 48) { return { state: 'available' }; }
    }
    return { state: 'notnow' };
  }

  /* ---------------- التذكير ---------------- */
  function validTime(t) {
    return typeof t === 'string' && /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(t);
  }
  function remState() {
    var r = read(K_REM, null);
    if (!r || typeof r !== 'object') { r = {}; }
    return {
      on: !!r.on,
      time: validTime(r.time) ? r.time : DEFAULT_TIME,
      lastFired: (typeof r.lastFired === 'string' ? r.lastFired : '')
    };
  }
  function remSave(r) { write(K_REM, { on: !!r.on, time: r.time, lastFired: r.lastFired || '' }); }

  function notifSupport() {
    var hasN = (typeof window.Notification !== 'undefined');
    var hasSW = !!(navigator.serviceWorker);
    var perm = 'unsupported';
    if (hasN) { try { perm = window.Notification.permission || 'default'; } catch (e) { perm = 'unsupported'; } }
    return { hasN: hasN, hasSW: hasSW, permission: perm };
  }
  function isInstalled() {
    try {
      if (window.navigator.standalone === true) { return true; }
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { return true; }
      if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) { return true; }
    } catch (e) {}
    return false;
  }

  function notify(title, body, cb) {
    var opts = {
      body: body,
      icon: './icon-192.png',
      badge: './icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      tag: 'hk-reminder',
      renotify: false,
      data: { url: './index.html' }
    };
    var done = false, timer = null;
    function finish(ok) {
      if (done) { return; }
      done = true;
      if (timer) { window.clearTimeout(timer); }
      if (cb) { try { cb(ok); } catch (e) {} }
    }
    var sw = navigator.serviceWorker;
    if (sw && sw.ready) {
      timer = window.setTimeout(function () { finish(false); }, 5000);
      try {
        sw.ready.then(function (reg) {
          try {
            if (!reg || !reg.showNotification) { finish(false); return; }
            reg.showNotification(title, opts);
            if (reg.active && reg.active.postMessage) {
              reg.active.postMessage({ type: 'hk-reminder', title: title, body: body });
            }
            finish(true);
          } catch (e) { finish(false); }
        }, function () { finish(false); });
      } catch (e) { finish(false); }
      return;
    }
    var sup = notifSupport();
    if (sup.hasN && sup.permission === 'granted') {
      try { new window.Notification(title, opts); finish(true); return; }
      catch (e) { finish(false); return; }
    }
    finish(false);
  }

  /* بيبعت التذكير لو: التذكير شغال، الوقت عدّى، ما بعتناهوش النهاردة،
     والستريك لسه ما اتلمسش النهاردة (يعني فيه حاجة مستنية). */
  var sending = '';
  function checkReminder() {
    var r = remState();
    if (!r.on) { return false; }
    var now = new Date();
    var t = ymd(now);
    var hm = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    if (hm < r.time) { return false; }
    if (r.lastFired === t || sending === t) { return false; }
    var sup = notifSupport();
    if (!sup.hasN || sup.permission !== 'granted') { return false; }
    var s = streakInfo();
    if (s.last === t) { return false; }
    var body = s.n > 0
      ? 'الستريك بتاعك ' + s.n + ' يوم مستنيك. خمس دقايق قراية كفاية.'
      : 'خمس دقايق قراية النهاردة وتبدأ ستريك جديد.';
    sending = t;
    notify('حكايات — متنساش النهاردة', body, function (ok) {
      sending = '';
      if (!ok) { return; }
      var fresh = remState();
      fresh.lastFired = t;
      remSave(fresh);
    });
    return true;
  }

  /* ---------------- الشكل ---------------- */
  var CSS = '' +
    '.hksf{background:' + C.card + ';border:1px solid ' + C.line + ';border-radius:18px;' +
    'padding:12px 14px 13px;margin:0 0 12px;direction:rtl;text-align:right;color:' + C.text + ';' +
    'font-family:inherit;box-shadow:0 6px 18px rgba(0,0,0,.22);box-sizing:border-box}' +
    '.hksf *{box-sizing:border-box}' +
    '.hksf-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
    '.hksf-flame{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex:0 0 auto}' +
    '.hksf-num{font-size:22px;font-weight:800;color:' + C.gold + ';line-height:1;direction:ltr;unicode-bidi:isolate}' +
    '.hksf-unit{font-size:13px;font-weight:700;color:' + C.text + '}' +
    '.hksf-state{margin:9px 0 0;display:flex;flex-direction:column;gap:6px}' +
    '.hksf-line{display:flex;align-items:center;gap:7px;font-size:11.5px;line-height:1.5;color:' + C.soft + ';' +
    'background:none;border:0;padding:0;margin:0;font-family:inherit;text-align:right;width:100%}' +
    '.hksf-line svg{flex:0 0 auto}' +
    '.hksf-line b{font-weight:800;color:' + C.text + '}' +
    '.hksf-line.is-on b{color:' + C.goldSoft + '}' +
    '.hksf-line.is-off b{color:' + C.soft2 + '}' +
    '.hksf-line.is-link{cursor:pointer}' +
    '.hksf-line.is-link:after{content:"‹";margin-inline-start:auto;color:' + C.soft2 + ';font-size:15px;line-height:1}' +
    '.hksf-hr{height:1px;background:' + C.line2 + ';margin:11px 0 10px}' +
    '.hksf-rem{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
    '.hksf-rem-lab{font-size:12.5px;font-weight:700;color:' + C.text + '}' +
    '.hksf-time{margin-inline-start:auto;background:' + C.ink + ';color:' + C.text + ';border:1px solid ' + C.line + ';' +
    'border-radius:10px;padding:5px 7px;font-family:inherit;font-size:12.5px;font-weight:700;' +
    'color-scheme:dark;min-height:34px;direction:ltr}' +
    '.hksf-sw{width:44px;height:26px;border-radius:999px;background:' + C.line + ';border:1px solid #46565F;' +
    'position:relative;padding:0;flex:0 0 auto;cursor:pointer;transition:background .18s}' +
    '.hksf-sw .hksf-knob{position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;' +
    'background:' + C.soft + ';transition:transform .18s,background .18s}' +
    '.hksf-sw[aria-pressed="true"]{background:' + C.green + ';border-color:' + C.greenDark + '}' +
    '.hksf-sw[aria-pressed="true"] .hksf-knob{transform:translateX(-18px);background:#0E1B21}' +
    '.hksf-note{margin:7px 0 0;font-size:11px;line-height:1.55;color:' + C.soft + '}' +
    '.hksf-time:focus-visible,.hksf-sw:focus-visible,.hksf-line.is-link:focus-visible{outline:2px solid ' + C.gold + ';outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.hksf-sw,.hksf-sw .hksf-knob{transition:none}}';

  function injectStyles() {
    if (document.getElementById('hksf-style')) { return; }
    var st = document.createElement('style');
    st.id = 'hksf-style';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(st);
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (html) { n.innerHTML = html; }
    return n;
  }

  var FLAME = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">' +
    '<path d="M12 2c1.6 3.4-.6 4.7-1.9 6.6C8.6 10.8 7 12.2 7 14.6A5 5 0 0 0 17 14.6c0-2-1-3.2-2.1-4.6-1.3-1.7-2.6-3.2-2.9-8z" fill="' + C.gold + '"/>' +
    '<path d="M12 9c.9 1.7-.4 2.6-1 3.7-.6 1-1.1 1.6-1.1 2.6a2.1 2.1 0 0 0 4.2 0c0-1-.5-1.7-1.1-2.7-.6-1-.9-2.2-1-3.6z" fill="#FF9600"/></svg>';
  var SHIELD = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">' +
    '<path d="M12 2l8 3v6.5c0 5-3.4 8.6-8 10.5-4.6-1.9-8-5.5-8-10.5V5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M8.5 12.2l2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">' +
    '<path d="M4 9h9a5 5 0 0 1 0 10h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M8 5L4 9l4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var refs = {};

  /* صيغة عربية سليمة: يوم / يومين / 3-10 أيام / 11+ يوم */
  function dayWord(n) {
    if (n === 1) { return 'يوم'; }
    if (n === 2) { return 'يومين'; }
    if (n >= 3 && n <= 10) { return n + ' أيام'; }
    return n + ' يوم';
  }
  function streakLabel(n, en) {
    if (!n) { return en ? 'not started yet' : 'لسه ما بدأتش'; }
    if (en) { return 'streak · ' + n + (n === 1 ? ' day' : ' days'); }
    return 'ستريك · ' + dayWord(n);
  }

  function build() {
    var card = el('div', 'hksf');
    card.id = 'hksf-card';
    card.setAttribute('dir', 'rtl');
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', 'حالة الستريك والتذكير اليومي');

    var top = el('div', 'hksf-top');
    top.appendChild(el('span', 'hksf-flame', FLAME));
    refs.num = el('span', 'hksf-num', '0');
    refs.num.setAttribute('dir', 'ltr');
    top.appendChild(refs.num);
    refs.unit = el('span', 'hksf-unit', 'ستريك');
    top.appendChild(refs.unit);
    card.appendChild(top);

    var state = el('div', 'hksf-state');

    refs.dayoff = el('div', 'hksf-line');
    refs.dayoff.innerHTML = SHIELD + '<span></span>';
    refs.dayoffText = refs.dayoff.querySelector('span');
    state.appendChild(refs.dayoff);

    refs.restore = el('div', 'hksf-line');
    refs.restore.innerHTML = BACK + '<span></span>';
    refs.restoreText = refs.restore.querySelector('span');
    state.appendChild(refs.restore);

    card.appendChild(state);
    card.appendChild(el('div', 'hksf-hr'));

    var rem = el('div', 'hksf-rem');
    var lab = el('label', 'hksf-rem-lab', 'تذكير يومي');
    lab.setAttribute('for', 'hksf-time');
    rem.appendChild(lab);

    refs.time = document.createElement('input');
    refs.time.type = 'time';
    refs.time.id = 'hksf-time';
    refs.time.className = 'hksf-time';
    refs.time.setAttribute('dir', 'ltr');
    refs.time.setAttribute('step', '300');
    refs.time.setAttribute('aria-label', 'وقت التذكير');
    rem.appendChild(refs.time);

    refs.sw = document.createElement('button');
    refs.sw.type = 'button';
    refs.sw.className = 'hksf-sw';
    refs.sw.id = 'hksf-toggle';
    refs.sw.setAttribute('aria-pressed', 'false');
    refs.sw.setAttribute('aria-label', 'تشغيل التذكير اليومي');
    refs.sw.appendChild(el('span', 'hksf-knob'));
    rem.appendChild(refs.sw);
    card.appendChild(rem);

    refs.note = el('p', 'hksf-note', '');
    card.appendChild(refs.note);

    refs.restore.onkeydown = function (e) {
      if (!refs.restore.onclick) { return; }
      var k = e.key || e.keyCode;
      if (k === 'Enter' || k === ' ' || k === 13 || k === 32) { e.preventDefault(); refs.restore.onclick(); }
    };

    refs.time.value = remState().time;
    refs.time.onchange = onTimeChange;
    refs.sw.onclick = onToggle;

    return card;
  }

  function isEn(){ try { return String(localStorage.getItem('hk_lang_v1')||'').toLowerCase().indexOf('en')===0; } catch(e){ return false; } }
  function E(ar,en){ return isEn()? en : ar; }
  function noteFor(r) {
    var sup = notifSupport();
    if (!sup.hasN || !sup.hasSW) {
      return E('التنبيهات محتاجة التطبيق متسطّب على الشاشة الرئيسية. الوقت اللي اخترته محفوظ.', 'Notifications need the app installed on your home screen. Your chosen time is saved.');
    }
    if (sup.permission === 'denied') {
      return E('التنبيهات مقفولة من إعدادات المتصفح — فعّلها عشان يوصلك التذكير.', 'Notifications are blocked in your browser settings — turn them on to get the reminder.');
    }
    if (!r.on) { return E('اختار وقت، ولمّا تشغّل التذكير هنطلب إذن التنبيهات.', 'Pick a time; when you turn the reminder on we will ask for notification permission.'); }
    if (sup.permission !== 'granted') { return E('مستنيين إذن التنبيهات من المتصفح.', 'Waiting for notification permission from the browser.'); }
    if (!isInstalled()) {
      return 'التذكير بيوصلك والتطبيق مفتوح. سطّب التطبيق على الشاشة الرئيسية عشان يوصلك وهو مقفول.';
    }
    return 'هيفكّرك كل يوم الساعة ' + r.time + ' لو لسه ما عملتش حاجة.';
  }

  function openDash() { try { window.DASHBOARD.open(); } catch (e) {} }

  function render() {
    if (!document.getElementById('hksf-card') || !refs.num) { return; }
    var s = streakInfo();
    var d = dayOffFacts();
    var rs = restoreFacts();
    var r = remState();

    /* الاسم الأول وبعده النقطة وبعده العدد بصيغته: «ستريك · يومين» مش «2 ستريك» */
    var ENx = false;
    try { ENx = document.body.classList.contains('hk-en'); } catch (e) {}
    refs.num.textContent = '';
    refs.num.style.display = 'none';
    refs.unit.textContent = streakLabel(s.n, ENx);

    if (d.usedDay) {
      refs.dayoff.className = 'hksf-line is-on';
      refs.dayoffText.innerHTML = 'استخدمت يوم راحتك <b>' + dayLabel(d.usedDay) + '</b>';
    } else if (d.plannedDay) {
      refs.dayoff.className = 'hksf-line is-off';
      refs.dayoffText.innerHTML = 'يوم راحة محجوز <b>' + dayLabel(d.plannedDay) + '</b>';
    } else {
      refs.dayoff.className = 'hksf-line is-off';
      refs.dayoffText.innerHTML = 'مفيش يوم راحة محجوز';
    }

    if (rs.state === 'available') {
      var canOpen = !!(window.DASHBOARD && typeof window.DASHBOARD.open === 'function');
      refs.restore.className = 'hksf-line is-on' + (canOpen ? ' is-link' : '');
      refs.restoreText.innerHTML = 'استرجاع الستريك <b>متاح مرة واحدة</b>';
      refs.restore.onclick = canOpen ? openDash : null;
      if (canOpen) { refs.restore.setAttribute('role', 'button'); refs.restore.setAttribute('tabindex', '0'); }
      else { refs.restore.removeAttribute('role'); refs.restore.removeAttribute('tabindex'); }
    } else if (rs.state === 'used') {
      refs.restore.className = 'hksf-line is-off';
      refs.restoreText.innerHTML = 'استرجاع الستريك <b>اتستخدم خلاص</b>';
      refs.restore.onclick = null;
    } else if (rs.state === 'notnow') {
      refs.restore.className = 'hksf-line is-off';
      refs.restoreText.innerHTML = 'استرجاع الستريك <b>مش متاح دلوقتي</b>';
      refs.restore.onclick = null;
    } else {
      refs.restore.className = 'hksf-line';
      refs.restoreText.innerHTML = 'استرجاع الستريك من لوحة الستريك';
      refs.restore.onclick = null;
    }

    if (document.activeElement !== refs.time) { refs.time.value = r.time; }
    refs.sw.setAttribute('aria-pressed', r.on ? 'true' : 'false');
    refs.sw.setAttribute('aria-label', r.on ? 'إقفال التذكير اليومي' : 'تشغيل التذكير اليومي');
    refs.note.textContent = noteFor(r);
  }

  function onTimeChange() {
    var v = refs.time.value;
    if (!validTime(v)) { refs.time.value = remState().time; return; }
    var r = remState();
    r.time = v;
    r.lastFired = '';
    remSave(r);
    render();
  }

  function onToggle() {
    var r = remState();
    if (r.on) { r.on = false; remSave(r); render(); return; }
    var sup = notifSupport();
    if (!sup.hasN || !sup.hasSW || sup.permission === 'denied' || sup.permission === 'granted') {
      r.on = true;
      remSave(r);
      render();
      if (sup.permission === 'granted') { checkReminder(); }
      return;
    }
    r.on = true;
    remSave(r);
    try {
      var p = window.Notification.requestPermission(function () { render(); checkReminder(); });
      if (p && typeof p.then === 'function') { p.then(function () { render(); checkReminder(); }); }
    } catch (e) {}
    render();
  }

  /* ---------------- التركيب ----------------
     تحت كارت dashboard.js لو موجود، وإلا فوق بانر الوحدة. */
  function mount() {
    if (!document.body || document.getElementById('hksf-card')) { return; }
    var host = document.querySelector('#s-path .pathwrap');
    var ref = null;
    if (host) {
      var hkd = host.querySelector('[data-hkd]');
      ref = hkd ? hkd.nextSibling : host.querySelector('.unitbanner');
    } else {
      host = document.querySelector('#s-levels .wrap');
      ref = host ? host.firstChild : null;
    }
    if (!host) { return; }
    var card = build();
    if (ref && ref.parentNode === host) { host.insertBefore(card, ref); }
    else { host.appendChild(card); }
  }

  /* dashboard.js بيركّب كارته بعد التحميل بـ900ms، فبنعيد التموضع مرة كمان */
  function replace() {
    var card = document.getElementById('hksf-card');
    if (!card) { mount(); return; }
    var host = card.parentNode;
    var hkd = host.querySelector('[data-hkd]');
    if (hkd && hkd.parentNode === host) {
      if (hkd.nextSibling !== card) { host.insertBefore(card, hkd.nextSibling); }
    }
  }

  var lastSync = '';
  function syncTick() {
    var sig;
    try {
      sig = (window.localStorage.getItem(K_STREAK) || '') + '|' +
        (window.localStorage.getItem(K_DAYOFF) || '') + '|' +
        (window.localStorage.getItem(K_SELF) || '') + '|' + todayStr();
    } catch (e) { return; }
    if (sig !== lastSync) { lastSync = sig; render(); }
  }

  function boot() {
    injectStyles();
    mount();
    render();
    try {
      lastSync = (window.localStorage.getItem(K_STREAK) || '') + '|' +
        (window.localStorage.getItem(K_DAYOFF) || '') + '|' +
        (window.localStorage.getItem(K_SELF) || '') + '|' + todayStr();
    } catch (e) {}
    window.setTimeout(replace, 1200);
    window.setTimeout(replace, 2600);
    window.setInterval(syncTick, 2500);
    window.setInterval(checkReminder, 60000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        try { replace(); lastSync = ''; syncTick(); checkReminder(); } catch (e) {}
      }
    });
    window.addEventListener('storage', function (e) {
      if (!e || !e.key || e.key === K_STREAK || e.key === K_DAYOFF || e.key === K_SELF || e.key === K_REM) {
        try { render(); } catch (err) {}
      }
    });
    checkReminder();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.HKStreakFreeze = {
    version: VERSION,
    info: function () {
      var s = streakInfo(), d = dayOffFacts(), rs = restoreFacts(), r = remState();
      return {
        streak: s.n,
        last: s.last,
        streakSource: s.source,
        dayOffUsed: d.usedDay || null,
        dayOffPlanned: d.plannedDay || null,
        restoreState: rs.state,
        reminder: { on: r.on, time: r.time, lastFired: r.lastFired }
      };
    },
    refresh: function () { render(); },
    _check: checkReminder
  };
})();
