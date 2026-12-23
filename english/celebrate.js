/* ============================================================
   celebrate.js — identity + celebrations for the stories app.
   var CELEBRATE = { done, levelUp, streak, correct, wrong, xp, ... }
   Fox mascot is the app's own fox (mascot/fox-cheer.svg), inlined.
   All sounds are Web Audio, generated, and respect AMBIENCE mute.
   Storage: hk_daily_v1 (daily minutes goal), hk_streak_v1 (streak).
   ES5, no libraries, no external files, RTL, dark theme.
   ============================================================ */
var CELEBRATE = (function () {
  'use strict';

  var C = { green: '#58CC02', greenDark: '#46A302', gold: '#FFC800', goldDark: '#B26A00',
    ink: '#1B2A31', ink2: '#202F36', line: '#37464F', text: '#F1F7FB', soft: '#9BB0BA',
    fox: '#FF9600', red: '#FF4B4B', blue: '#1CB0F6', purple: '#CE82FF' };
  var DAILY_KEY = 'hk_daily_v1', STREAK_KEY = 'hk_streak_v1';
  var styleDone = false, foxSeq = 0, root = null;

  /* ---------- storage ---------- */
  function read(key, def) {
    try { var raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : def; }
    catch (e) { return def; }
  }
  function write(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  /* ---------- the app fox (same drawing as mascot/fox-cheer.svg) ---------- */
  function fox(size, mood) {
    foxSeq++;
    var id = 'hkg' + foxSeq;
    var body = '<ellipse cx="100" cy="206" rx="46" ry="7" fill="#000" opacity="0.07"/>';
    if (mood !== 'still') {
      body += '<ellipse cx="40" cy="150" rx="15" ry="22" fill="#F2802B" transform="rotate(-25 40 150)"/>' +
        '<ellipse cx="160" cy="150" rx="15" ry="22" fill="#F2802B" transform="rotate(25 160 150)"/>';
    }
    body += '<path d="M42 96 L30 44 L76 70 Z" fill="#F2802B"/><path d="M158 96 L170 44 L124 70 Z" fill="#F2802B"/>' +
      '<path d="M44 92 L38 60 L70 76 Z" fill="#FFD9B8"/><path d="M156 92 L162 60 L130 76 Z" fill="#FFD9B8"/>' +
      '<ellipse cx="100" cy="120" rx="62" ry="66" fill="url(#' + id + ')"/>' +
      '<ellipse cx="100" cy="150" rx="34" ry="30" fill="#FFE9D2"/>' +
      '<circle cx="78" cy="98" r="19" fill="#fff"/><circle cx="122" cy="98" r="19" fill="#fff"/>' +
      '<circle cx="80" cy="101" r="8.5" fill="#3C3C3C"/><circle cx="124" cy="101" r="8.5" fill="#3C3C3C"/>' +
      '<circle cx="83" cy="97" r="3" fill="#fff"/><circle cx="127" cy="97" r="3" fill="#fff"/>' +
      '<circle cx="57" cy="126" r="8" fill="#FF7A7A" opacity="0.35"/><circle cx="143" cy="126" r="8" fill="#FF7A7A" opacity="0.35"/>' +
      '<path d="M100 118 l10 9 -10 9 -10 -9 z" fill="#3C3C3C"/>' +
      '<path d="M86 146 q14 10 28 0" stroke="#3C3C3C" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
    if (mood === 'cheer' || mood === 'jump') {
      body += '<path d="M158 40 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 z" fill="#FFC800"/>' +
        '<path d="M42 34 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="#FFC800" opacity="0.8"/>';
    }
    return '<svg viewBox="0 0 200 220" width="' + size + '" height="' + Math.round(size * 1.1) + '" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#FF9C4A"/><stop offset="100%" stop-color="#F2802B"/></linearGradient></defs>' +
      body + '</svg>';
  }

  function star(size, color, delay) {
    return '<svg class="hk-star" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" ' +
      'style="animation-delay:' + delay + 'ms" aria-hidden="true"><path d="M12 1.6 l3.1 6.6 7.2 1 -5.2 5.1 1.2 7.2 -6.3-3.4 -6.3 3.4 1.2-7.2 -5.2-5.1 7.2-1 z" fill="' + color + '"/></svg>';
  }

  function flame(size, n) {
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<path d="M12 2c1.6 3.4-.6 4.7-1.9 6.6C8.6 10.8 7 12.2 7 14.6A5 5 0 0 0 17 14.6c0-2-1-3.2-2.1-4.6-1.3-1.7-2.6-3.2-2.9-8z" fill="' + C.fox + '"/>' +
      '<path d="M12 9c.9 1.7-.4 2.6-1 3.7-.6 1-1.1 1.6-1.1 2.6a2.1 2.1 0 0 0 4.2 0c0-1-.5-1.7-1.1-2.7-.6-1-.9-2.2-1-3.6z" fill="' + C.gold + '"/></svg>';
  }

  /* ---------- styles (injected once) ---------- */
  var CSS = '' +
    '.hk-ce{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;' +
    'background:rgba(11,20,24,.74);direction:rtl;font-family:inherit;padding:18px}' +
    '.hk-ce-card{position:relative;width:100%;max-width:330px;background:' + C.ink2 + ';border:1px solid ' + C.line + ';' +
    'border-radius:20px;padding:18px 16px 16px;text-align:center;color:' + C.text + ';' +
    'box-shadow:0 18px 40px rgba(0,0,0,.45);animation:hkRise .34s cubic-bezier(.2,.9,.3,1.2) both}' +
    '.hk-ce-fox{display:flex;justify-content:center;margin:-6px 0 2px;animation:hkJump .9s ease-in-out infinite}' +
    '.hk-ce-title{font-size:22px;font-weight:800;color:' + C.text + ';margin:2px 0 0;line-height:1.35}' +
    '.hk-ce-sub{font-size:13px;color:' + C.soft + ';margin:6px 0 0;line-height:1.6}' +
    '.hk-ce-stars{display:flex;justify-content:center;gap:8px;margin:10px 0 2px}' +
    '.hk-star{animation:hkStar .5s cubic-bezier(.2,.9,.3,1.4) both}' +
    '.hk-ce-xp{display:inline-flex;direction:ltr;align-items:baseline;gap:6px;background:#2A2417;border:1px solid ' + C.goldDark + ';' +
    'color:' + C.gold + ';border-radius:999px;padding:6px 14px;font-weight:800;margin:10px 0 0}' +
    '.hk-ce-xp b{font-size:18px}.hk-ce-xp span{font-size:11px;letter-spacing:1px}' +
    '.hk-ce-btn{display:block;width:100%;margin:14px 0 0;height:46px;border:0;border-radius:14px;background:' + C.green + ';' +
    'box-shadow:0 4px 0 ' + C.greenDark + ';color:#fff;font-family:inherit;font-size:16px;font-weight:800;cursor:pointer}' +
    '.hk-ce-btn:active{transform:translateY(2px);box-shadow:0 2px 0 ' + C.greenDark + '}' +
    '.hk-ce-conf{position:absolute;inset:0;overflow:hidden;pointer-events:none}' +
    '.hk-conf{position:absolute;top:-16px;width:9px;height:14px;border-radius:2px;opacity:.95;' +
    'animation:hkFall linear forwards}' +
    '.hk-xpbar{display:flex;align-items:center;gap:8px;direction:rtl;font-family:inherit}' +
    '.hk-xp-track{position:relative;flex:1;height:12px;border-radius:999px;background:' + C.ink + ';border:1px solid ' + C.line + ';overflow:hidden}' +
    '.hk-xp-fill{position:absolute;inset:0 auto 0 0;width:0;border-radius:999px;background:linear-gradient(90deg,' + C.gold + ',' + C.fox + ');' +
    'transition:width .8s cubic-bezier(.2,.9,.3,1)}' +
    '.hk-xp-num{direction:ltr;font-weight:800;color:' + C.gold + ';font-size:13px;min-width:52px;text-align:center}' +
    '.hk-streak{display:inline-flex;align-items:center;gap:5px;background:#2A2417;border:1px solid ' + C.goldDark + ';' +
    'border-radius:999px;padding:4px 10px 4px 6px;direction:rtl;font-family:inherit;line-height:1;' +
    'transition:transform .35s cubic-bezier(.2,.9,.3,1.4)}' +
    '.hk-streak b{color:' + C.gold + ';font-size:14px;font-weight:800}' +
    '.hk-streak .hk-streak-fox{display:inline-flex;margin-inline-start:-2px}' +
    '.hk-daily{background:' + C.ink2 + ';border:1px solid ' + C.line + ';border-radius:14px;padding:10px 12px;' +
    'direction:rtl;font-family:inherit;color:' + C.text + '}' +
    '.hk-daily-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:' + C.soft + ';margin-bottom:8px}' +
    '.hk-daily-track{height:12px;border-radius:999px;background:' + C.ink + ';border:1px solid ' + C.line + ';overflow:hidden;position:relative}' +
    '.hk-daily-fill{position:absolute;inset:0 auto 0 0;width:0;border-radius:999px;background:linear-gradient(90deg,' + C.green + ',' + C.greenDark + ');' +
    'transition:width .7s cubic-bezier(.2,.9,.3,1)}' +
    '.hk-daily-foot{display:flex;justify-content:space-between;align-items:center;margin-top:7px;font-size:11px;color:' + C.soft + '}' +
    '@keyframes hkRise{from{opacity:0;transform:translateY(16px) scale(.94)}to{opacity:1;transform:none}}' +
    '@keyframes hkJump{0%,100%{transform:translateY(0) rotate(0)}45%{transform:translateY(-10px) rotate(-3deg)}' +
    '70%{transform:translateY(-2px) rotate(2deg)}}' +
    '@keyframes hkStar{0%{transform:scale(.2) rotate(-40deg);opacity:0}70%{transform:scale(1.18) rotate(6deg);opacity:1}' +
    '100%{transform:scale(1) rotate(0);opacity:1}}' +
    '@keyframes hkFall{0%{transform:translate3d(0,-10px,0) rotate(0);opacity:0}' +
    '10%{opacity:1}100%{transform:translate3d(var(--dx,0),108vh,0) rotate(720deg);opacity:0}}' +
    '@keyframes hkFade{from{opacity:0}to{opacity:1}}';

  function mountStyles() {
    if (styleDone || !document.head) return;
    styleDone = true;
    var s = document.createElement('style');
    s.id = 'hk-celebrate-css';
    s.appendChild(document.createTextNode(CSS + (CSS2 || '')));
    document.head.appendChild(s);
  }

  /* ---------- generated sounds (respect AMBIENCE mute) ---------- */
  var actx = null;
  function audioCtx() {
    if (actx) return actx;
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    try { actx = new A(); } catch (e) { actx = null; }
    return actx;
  }
  function silent() {
    return !!(window.AMBIENCE && window.AMBIENCE.isMuted && window.AMBIENCE.isMuted());
  }
  function notes(list, gap, dur, peak, type) {
    if (silent()) return false;
    var a = audioCtx();
    if (!a) return false;
    if (a.state === 'suspended' && a.resume) { try { a.resume(); } catch (e) {} }
    var t = a.currentTime + 0.02, i, o, g, at;
    for (i = 0; i < list.length; i++) {
      at = t + i * gap;
      o = a.createOscillator();
      g = a.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(list[i], at);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(peak, at + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g);
      g.connect(a.destination);
      o.start(at);
      o.stop(at + dur + 0.05);
    }
    return true;
  }
  function correct() { return notes([784, 1046], 0.06, 0.12, 0.09); }
  function wrong() { return notes([311, 233], 0.075, 0.13, 0.07, 'triangle'); }
  function xpSound() { return notes([880], 0, 0.09, 0.06); }
  function doneSound() { return notes([523, 659, 784, 1046], 0.085, 0.34, 0.1); }
  function levelSound() { return notes([523, 659, 784, 1046, 1318], 0.075, 0.4, 0.09); }

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function hostOf(m) {
    if (!m) return null;
    return typeof m === 'string' ? document.querySelector(m) : m;
  }
  function confetti(count) {
    var out = '', cols = [C.green, C.gold, C.fox, C.blue, C.purple, C.red], i, left, delay, dur, dx, h;
    for (i = 0; i < count; i++) {
      left = Math.round(Math.random() * 94);
      delay = Math.round(Math.random() * 480);
      dur = 1400 + Math.round(Math.random() * 900);
      dx = Math.round(Math.random() * 90 - 45);
      h = 8 + Math.round(Math.random() * 9);
      out += '<i class="hk-conf" style="left:' + left + '%;background:' + cols[i % cols.length] +
        ';height:' + h + 'px;animation-delay:' + delay + 'ms;animation-duration:' + dur + 'ms;--dx:' + dx + 'px"></i>';
    }
    return out;
  }
  function overlay(html) {
    mountStyles();
    var wrap = document.createElement('div');
    wrap.className = 'hk-ce';
    wrap.setAttribute('dir', 'rtl');
    wrap.innerHTML = html;
    document.body.appendChild(wrap);
    return wrap;
  }
  function closeOverlay(wrap, cb) {
    if (wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap);
    if (cb) { try { cb(); } catch (e) {} }
  }
  function bindClose(wrap, cb) {
    wrap.addEventListener('click', function (e) {
      var t = e.target, cls = t && t.className ? String(t.className) : '';
      if (t === wrap || cls.indexOf('hk-ce-btn') >= 0) closeOverlay(wrap, cb);
    });
  }

  /* ---------- done(): chapter / exercise finished ---------- */
  function done(opts) {
    opts = opts || {};
    /* البوب-أب مكانه المسار/القارئ بس — مش فوق شاشة نتيجة ولا شاشة حساب ولا أونبوردنغ */
    try {
      if (window.HKONB && HKONB.active && HKONB.active()) { return; }
      var _s = document.querySelector('.screen.on');
      var _id = _s ? _s.id : '';
      if (_id === 's-result' || _id === 's-quiz' || _id === 's-ex' || _id === 's-intro') { return; }
    } catch (e) {}
    var msg = opts.message || 'خلصت الفصل!';
    var sub = opts.sub || 'خطوة كمان وتبقى أقرب من هدفك';
    var xpVal = opts.xp == null ? 20 : opts.xp;
    var card = '<div class="hk-ce-card">' +
      '<div class="hk-ce-fox">' + fox(118, 'jump') + '</div>' +
      '<div class="hk-ce-title">' + esc(msg) + '</div>' +
      '<div class="hk-ce-sub">' + esc(sub) + '</div>' +
      '<div class="hk-ce-stars">' + star(24, C.gold, 0) + star(30, C.gold, 110) + star(24, C.gold, 220) + '</div>' +
      (xpVal ? '<div class="hk-ce-xp"><b>+' + esc(xpVal) + '</b><span>XP</span></div>' : '') +
      '<button class="hk-ce-btn" type="button">كمّل</button></div>';
    var wrap = overlay('<div class="hk-ce-conf">' + confetti(28) + '</div>' + card);
    bindClose(wrap, opts.onClose);
    if (!opts.silent) doneSound();
    window.setTimeout(function () {
      var c = wrap.querySelector('.hk-ce-conf');
      if (c && c.parentNode) c.parentNode.removeChild(c);
    }, 2600);
    return wrap;
  }

  /* ---------- levelUp(n) ---------- */
  function levelUp(n, opts) {
    opts = opts || {};
    var num = Number(n) || 1;
    var card = '<div class="hk-ce-card">' +
      '<div class="hk-ce-fox">' + fox(112, 'cheer') + '</div>' +
      '<div class="hk-ce-title">وصلت للمستوى ' + esc(num) + '</div>' +
      '<div class="hk-ce-sub">' + esc(opts.sub || 'كل مستوى بيخلي القصص أسهل عليك') + '</div>' +
      '<div class="hk-ce-stars">' + star(26, C.gold, 0) + star(34, C.gold, 120) + star(26, C.gold, 240) + '</div>' +
      '<button class="hk-ce-btn" type="button">تمام</button></div>';
    var wrap = overlay('<div class="hk-ce-conf">' + confetti(20) + '</div>' + card);
    bindClose(wrap, opts.onClose);
    if (!opts.silent) levelSound();
    return wrap;
  }

  /* ---------- streak(n): flame + number beside the title ---------- */
  function streak(n, opts) {
    opts = opts || {};
    mountStyles();
    var num = n == null ? getStreak() : Number(n) || 0;
    var el = document.createElement('div');
    el.className = 'hk-streak';
    el.setAttribute('dir', 'rtl');
    el.style.transform = 'scale(' + (1 + Math.min(num, 40) / 80).toFixed(2) + ')';
    el.innerHTML = '<span class="hk-streak-fox">' + fox(23, 'still') + '</span>' + flame(17, num) + '<b>' + esc(num) + '</b>';
    var host = hostOf(opts.mount);
    if (host) { host.innerHTML = ''; host.appendChild(el); }
    return el;
  }

  /* ---------- xp(n): animated bar + counting number ---------- */
  function xp(n, opts) {
    opts = opts || {};
    mountStyles();
    var to = Number(n) || 0;
    var total = Number(opts.total) || 100;
    var from = Number(opts.from) || 0;
    var host = hostOf(opts.mount);
    var floating = false;
    if (!host) {
      floating = true;
      host = document.createElement('div');
      host.className = 'hk-xp-toast';
      host.setAttribute('dir', 'rtl');
      document.body.appendChild(host);
    }
    host.innerHTML = '<div class="hk-xpbar">' +
      '<div class="hk-xp-track"><div class="hk-xp-fill"></div></div>' +
      '<div class="hk-xp-num">' + from + ' / ' + total + '</div></div>';
    var fill = host.querySelector('.hk-xp-fill');
    var num = host.querySelector('.hk-xp-num');
    var pct = Math.max(0, Math.min(100, (to / total) * 100));
    window.setTimeout(function () { if (fill) fill.style.width = pct + '%'; }, 30);
    var steps = 24, i = 0;
    var tick = window.setInterval(function () {
      i++;
      var v = Math.round(from + (to - from) * (i / steps));
      if (num) num.textContent = v + ' / ' + total;
      if (i >= steps) {
        window.clearInterval(tick);
        if (num) num.textContent = to + ' / ' + total;
      }
    }, 28);
    if (opts.sound !== false) xpSound();
    if (floating) window.setTimeout(function () { if (host.parentNode) host.parentNode.removeChild(host); }, 2800);
    return host;
  }

  /* ---------- daily goal (minutes) — hk_daily_v1 ---------- */
  var lastDaily = null;
  /* hk_daily_v1 ميرور للقراية بس: الدقايق الحقيقية في hk_time_v1 (HK_GOAL) */
  function goalMinutes() {
    try { if (window.HK_GOAL && HK_GOAL.minutes) { return Math.max(0, Number(HK_GOAL.minutes()) || 0); } } catch (e) {}
    return null;
  }
  function dailyState() {
    var d = read(DAILY_KEY, null) || {};
    if (!d || d.date !== today()) d = { date: today(), minutes: 0, goal: (d && d.goal) || 20 };
    if (!d.goal) d.goal = 20;
    var m = goalMinutes();
    d.minutes = (m == null) ? (Number(d.minutes) || 0) : m;
    return d;
  }
  function saveDaily(d) {
    d.date = today();
    var m = goalMinutes();
    if (m != null) { d.minutes = m; }
    write(DAILY_KEY, d);
    return d;
  }

  function daily(opts) {
    opts = opts || {};
    mountStyles();
    var d = dailyState();
    if (opts.goal) d.goal = Number(opts.goal) || d.goal;
    if (opts.minutes != null) d.minutes = Math.max(0, Number(opts.minutes) || 0);
    saveDaily(d);
    var pct = Math.max(0, Math.min(100, (d.minutes / d.goal) * 100));
    var left = Math.max(0, d.goal - d.minutes);
    var el = document.createElement('div');
    el.className = 'hk-daily';
    el.setAttribute('dir', 'rtl');
    el.innerHTML = '<div class="hk-daily-top"><span>هدف اليوم</span><span>' + d.minutes + ' من ' + d.goal + ' دقيقة</span></div>' +
      '<div class="hk-daily-track"><div class="hk-daily-fill"></div></div>' +
      '<div class="hk-daily-foot"><span>' + (left ? 'باقي ' + left + ' دقايق' : 'خلصت هدف اليوم') + '</span>' +
      '<span class="hk-daily-fox">' + fox(18, 'still') + '</span></div>';
    var fill = el.querySelector('.hk-daily-fill');
    window.setTimeout(function () { if (fill) fill.style.width = pct + '%'; }, 30);
    var host = hostOf(opts.mount);
    if (host) { host.innerHTML = ''; host.appendChild(el); }
    lastDaily = { host: host || null, el: el };
    return el;
  }
  /* no-op: الدقايق مصدرها الوحيد hk_time_v1 (HK_GOAL).
     أي حد بينادي addMinutes مش هيقدر يزوّد أو يصفّر الرقم. */
  function addMinutes() {
    var d = dailyState();
    if (lastDaily && lastDaily.el && lastDaily.el.parentNode) daily({ mount: lastDaily.host || lastDaily.el.parentNode, goal: d.goal, minutes: d.minutes });
    return d;
  }
  function dailyInfo() { return dailyState(); }

  /* ---------- streak storage — hk_streak_v1 ---------- */
  function getStreak() {
    var s = read(STREAK_KEY, null) || {};
    return Number(s.n) || 0;
  }
  function setStreak(n) {
    write(STREAK_KEY, { n: Math.max(0, Number(n) || 0), last: today() });
    return getStreak();
  }
  function touchStreak() {
    var s = read(STREAK_KEY, null) || {}, n, y;
    if (s.last === today()) return Number(s.n) || 0;
    y = new Date();
    y.setDate(y.getDate() - 1);
    var yk = y.getFullYear() + '-' + ('0' + (y.getMonth() + 1)).slice(-2) + '-' + ('0' + y.getDate()).slice(-2);
    n = (s.last === yk) ? (Number(s.n) || 0) + 1 : 1;
    write(STREAK_KEY, { n: n, last: today() });
    return n;
  }
  function streakInfo() { return read(STREAK_KEY, { n: 0, last: '' }); }

  /* extra styles that only matter for the floating XP toast */
  var CSS2 = '.hk-xp-toast{position:fixed;left:14px;right:14px;bottom:16px;z-index:9998;background:' + C.ink2 +
    ';border:1px solid ' + C.line + ';border-radius:14px;padding:10px 12px;box-shadow:0 10px 24px rgba(0,0,0,.45);' +
    'animation:hkFade .25s ease both}' +
    '.hk-daily-fox{display:inline-flex;align-items:center}';

  return {
    done: done,
    levelUp: levelUp,
    streak: streak,
    correct: correct,
    wrong: wrong,
    xp: xp,
    daily: daily,
    addMinutes: addMinutes,
    dailyInfo: dailyInfo,
    getStreak: getStreak,
    setStreak: setStreak,
    touchStreak: touchStreak,
    streakInfo: streakInfo,
    fox: fox,
    colors: C
  };
})();
