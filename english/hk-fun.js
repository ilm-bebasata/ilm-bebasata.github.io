/* ================================================================
   حكايات · طبقة المرح — hk-fun.js  (v1 · ES5 · مفيش مكتبات ولا شبكة)
   ----------------------------------------------------------------
   أصوات Web Audio على نمط دولينجو (صح/غلط/إنجاز) + تصفيق وهَيِّيه تسجيل
   حقيقي · XP وعدّاد في الهيدر · شاشة «خلصت!»
   بالكونفيتي والدقة · الثعلب في 3 مواضع · شريط تقدم القارئ · الستريك
   · إعدادات فيها كتم الصوت.
   بيقرا: hk_streak_v1 · hk_sess_v1 · R   |   بيكتب: hk_fun_v1 بس.
   ================================================================ */
(function () {
  'use strict';
  if (window.HKFUN) { return; }

  var VERSION = '1.1', K = 'hk_fun_v1', K_SESS = 'hk_sess_v1', K_STREAK = 'hk_streak_v1';
  var XP_OK = 10, XP_CH = 25, XP_ST = 50, XP_LV = 120;

  /* ---------- أدوات ---------- */
  function $(id) { return document.getElementById(id); }
  function qs(s, r) { try { return (r || document).querySelector(s); } catch (e) { return null; } }
  function qsa(s, r) {
    var out = [], l, i;
    try { l = (r || document).querySelectorAll(s); } catch (e) { return out; }
    for (i = 0; i < l.length; i++) { out.push(l[i]); }
    return out;
  }
  function el(t, c, txt) {
    var n = document.createElement(t);
    if (c) { n.className = c; }
    if (txt != null) { n.appendChild(document.createTextNode(txt)); }
    return n;
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function on(node, ev, fn) {
    if (!node || !node.addEventListener) { return; }
    try { node.addEventListener(ev, fn, ev === 'scroll' ? { passive: true } : false); } catch (e) { node.addEventListener(ev, fn, false); }
  }
  function isOn(n) { return !!(n && /(^|\s)on(\s|$)/.test(n.className || '')); }
  function kill(n) { if (n && n.parentNode) { n.parentNode.removeChild(n); } }
  var fabStyle = null;
  function lock(onOff) {
    try { document.body.classList[onOff ? 'add' : 'remove']('hkf-lock'); } catch (e) {}
    var f = $('hkFab') || $('hkpFab');
    if (!f) { return; }
    try {
      if (onOff) {
        if (fabStyle === null) { fabStyle = f.getAttribute('style') || ''; }
        f.style.setProperty('display', 'none', 'important');
      } else if (!qs('.hkf-ov') && !qs('.hkf-set')) {
        f.setAttribute('style', fabStyle || '');
        fabStyle = null;
      }
    } catch (e) {}
  }

  /* ---------- التخزين ---------- */
  function st() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) { o = null; }
    if (!o || typeof o !== 'object' || Array.isArray(o)) { o = {}; } /* Phase8 QA: مصفوفة كانت بتضيع في JSON */
    o.xp = Math.max(0, Number(o.xp) || 0);
    o.ok = Math.max(0, Number(o.ok) || 0);
    o.ans = Math.max(0, Number(o.ans) || 0);
    o.mute = !!o.mute;
    o.ch = (o.ch && typeof o.ch === 'object' && !Array.isArray(o.ch)) ? o.ch : {};
    o.story = (o.story && typeof o.story === 'object' && !Array.isArray(o.story)) ? o.story : {};
    o.cov = (o.cov && typeof o.cov === 'object' && !Array.isArray(o.cov)) ? o.cov : {};
    o.doneCh = (o.doneCh && typeof o.doneCh === 'object' && !Array.isArray(o.doneCh)) ? o.doneCh : {};
    o.wel = (typeof o.wel === 'string') ? o.wel : '';
    return o;
  }
  function save(o) { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} }
  function raw(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }

  /* ---------- الثعلب (نفس mascot/fox-happy.svg) ---------- */
  var foxN = 0;
  function fox(size, cheer) {
    foxN++;
    var id = 'hkfG' + foxN;
    return '<svg viewBox="0 0 200 220" width="' + size + '" height="' + Math.round(size * 1.1) +
      '" aria-hidden="true" focusable="false" style="display:block">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="var(--warm)"/><stop offset="100%" stop-color="var(--warm)"/></linearGradient></defs>' +
      '<ellipse cx="100" cy="206" rx="46" ry="7" fill="var(--ink-3)" opacity="0.07"/>' +
      (cheer ? '<ellipse cx="40" cy="150" rx="15" ry="22" fill="var(--warm)" transform="rotate(-25 40 150)"/>' +
        '<ellipse cx="160" cy="150" rx="15" ry="22" fill="var(--warm)" transform="rotate(25 160 150)"/>' : '') +
      '<path d="M42 96 L30 44 L76 70 Z" fill="var(--warm)"/><path d="M158 96 L170 44 L124 70 Z" fill="var(--warm)"/>' +
      '<path d="M44 92 L38 60 L70 76 Z" fill="var(--gold)"/><path d="M156 92 L162 60 L130 76 Z" fill="var(--gold)"/>' +
      '<ellipse cx="100" cy="120" rx="62" ry="66" fill="url(#' + id + ')"/>' +
      '<ellipse cx="100" cy="150" rx="34" ry="30" fill="var(--gold)"/>' +
      '<circle cx="78" cy="98" r="19" fill="var(--on-dark)"/><circle cx="122" cy="98" r="19" fill="var(--on-dark)"/>' +
      '<circle cx="80" cy="101" r="8.5" fill="var(--ink-3)"/><circle cx="124" cy="101" r="8.5" fill="var(--ink-3)"/>' +
      '<circle cx="83" cy="97" r="3" fill="var(--on-dark)"/><circle cx="127" cy="97" r="3" fill="var(--on-dark)"/>' +
      '<circle cx="57" cy="126" r="8" fill="var(--bad)" opacity="0.35"/>' +
      '<circle cx="143" cy="126" r="8" fill="var(--bad)" opacity="0.35"/>' +
      '<path d="M100 118 l10 9 -10 9 -10 -9 z" fill="var(--ink-3)"/>' +
      '<path d="M86 146 q14 10 28 0" stroke="var(--ink-3)" stroke-width="4.5" fill="none" stroke-linecap="round"/>' +
      (cheer ? '<path d="M158 40 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5 z" fill="var(--warm)"/>' +
        '<path d="M42 34 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z" fill="var(--warm)" opacity="0.8"/>' : '') +
      '</svg>';
  }

  var I_XP = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="display:block">' +
    '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="currentColor"/></svg>';
  var I_FLAME = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" style="display:block">' +
    '<path d="M12 2c1.6 3.4-.6 4.7-1.9 6.6C8.6 10.8 7 12.2 7 14.6A5 5 0 0 0 17 14.6c0-2-1-3.2-2.1-4.6-1.3-1.7-2.6-3.2-2.9-8z" fill="var(--warm)"/>' +
    '<path d="M12 9c.9 1.7-.4 2.6-1 3.7-.6 1-1.1 1.6-1.1 2.6a2.1 2.1 0 0 0 4.2 0c0-1-.5-1.7-1.1-2.7-.6-1-.9-2.2-1-3.6z" fill="var(--warm)"/></svg>';

  /* ---------- أصوات Web Audio ---------- */
  var AC = null, DEAD = false;
  function ac() {
    if (AC || DEAD) { return AC; }
    var A = window.AudioContext || window.webkitAudioContext;
    if (!A) { DEAD = true; return null; }
    try { AC = new A(); } catch (e) { AC = null; DEAD = true; }
    return AC;
  }
  function muted() {
    if (st().mute) { return true; }
    try { if (window.AMBIENCE && AMBIENCE.isMuted && AMBIENCE.isMuted()) { return true; } } catch (e) {}
    return false;
  }
  /* ---------- نغمات ماريمبا قصيرة (نمط دولينجو) ---------- */
  function note(freq, at, dur, peak) {
    var a = ac(), o, g, o2, g2;
    if (!a) { return; }
    o = a.createOscillator();
    g = a.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(peak, at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(a.destination);
    o.start(at); o.stop(at + dur + 0.03);
    /* الجزء الرابع: طابع الماريمبا/الزيلوفون */
    o2 = a.createOscillator();
    g2 = a.createGain();
    o2.type = 'sine';
    o2.frequency.setValueAtTime(freq * 4, at);
    g2.gain.setValueAtTime(0.0001, at);
    g2.gain.exponentialRampToValueAtTime(peak * 0.16, at + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, at + dur * 0.30);
    o2.connect(g2); g2.connect(a.destination);
    o2.start(at); o2.stop(at + dur * 0.32 + 0.02);
  }
  function seq(freqs, gap, dur, peak) {
    if (muted()) { return false; }
    var a = ac();
    if (!a) { return false; }
    if (a.state === 'suspended' && a.resume) { try { a.resume(); } catch (e) {} }
    var t = a.currentTime + 0.02, i;
    for (i = 0; i < freqs.length; i++) { note(freqs[i], t + i * gap, dur, peak); }
    return true;
  }
  function thud() {
    if (muted()) { return false; }
    var a = ac();
    if (!a) { return false; }
    if (a.state === 'suspended' && a.resume) { try { a.resume(); } catch (e) {} }
    var t = a.currentTime + 0.02;
    var o = a.createOscillator(), g = a.createGain(), lp = a.createBiquadFilter();
    o.type = 'sine';
    o.frequency.setValueAtTime(190, t);
    o.frequency.exponentialRampToValueAtTime(120, t + 0.10);
    lp.type = 'lowpass';
    lp.frequency.value = 620;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.055, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(lp); lp.connect(g); g.connect(a.destination);
    o.start(t); o.stop(t + 0.16);
    return true;
  }

  /* ---------- التصفيق والهَيِّيه: ملفين حقيقيين + بديل مولّد ---------- */
  var SND = { clap: 'hk-snd-clap.mp3', cheer: 'hk-snd-cheer.mp3' };
  var SND_VOL = { clap: 0.55, cheer: 0.45 };
  var SND_EL = {};
  var NOISE = null;
  function loadSnd(k) {
    if (SND_EL[k] || !window.Audio) { return; }
    var el = new Audio(), rec = { el: el, ok: false, bad: false };
    SND_EL[k] = rec;
    el.preload = 'auto';
    el.addEventListener('canplaythrough', function () { rec.ok = true; }, false);
    el.addEventListener('loadeddata', function () { rec.ok = true; }, false);
    el.addEventListener('error', function () { rec.bad = true; }, false);
    try { el.src = SND[k]; el.load(); } catch (e) { rec.bad = true; }
  }
  function preloadSnd() {
    var k;
    for (k in SND) { if (Object.prototype.hasOwnProperty.call(SND, k)) { loadSnd(k); } }
  }
  function noise(a) {
    if (NOISE) { return NOISE; }
    var len = Math.floor(a.sampleRate * 0.4), b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0), i;
    for (i = 0; i < len; i++) { d[i] = Math.random() * 2 - 1; }
    NOISE = b;
    return b;
  }
  function synth(name) {
    if (muted()) { return false; }
    var a = ac();
    if (!a) { return false; }
    if (a.state === 'suspended' && a.resume) { try { a.resume(); } catch (e) {} }
    var t = a.currentTime + 0.02, i, src, bp, g, at;
    if (name === 'clap') {
      for (i = 0; i < 26; i++) {
        at = t + i * 0.045 + Math.random() * 0.02;
        src = a.createBufferSource();
        src.buffer = noise(a);
        bp = a.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1700 + Math.random() * 1700;
        bp.Q.value = 1.1;
        g = a.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.exponentialRampToValueAtTime(0.045 * (0.5 + Math.random() * 0.5), at + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.06);
        src.connect(bp); bp.connect(g); g.connect(a.destination);
        src.start(at); src.stop(at + 0.09);
      }
      return true;
    }
    src = a.createBufferSource();
    src.buffer = noise(a);
    src.loop = true;
    bp = a.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 0.7;
    bp.frequency.setValueAtTime(650, t);
    bp.frequency.linearRampToValueAtTime(1500, t + 0.28);
    bp.frequency.linearRampToValueAtTime(900, t + 1.0);
    g = a.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.05);
    src.connect(bp); bp.connect(g); g.connect(a.destination);
    src.start(t); src.stop(t + 1.1);
    return true;
  }
  function snd(name) {
    var c = SND_EL[name];
    if (!c || !c.ok || c.bad) { return false; }
    if (muted()) { return true; }
    try {
      c.el.currentTime = 0;
      c.el.volume = SND_VOL[name] || 0.5;
      var p = c.el.play();
      if (p && p.catch) { p.catch(function () { c.bad = true; synth(name); }); }
      return true;
    } catch (e) { c.bad = true; return false; }
  }
  function sfx(n) {
    if (n === 'ok') { return seq([1046.5, 1568], 0.07, 0.13, 0.07); }
    if (n === 'bad') { return thud(); }
    if (n === 'done') { return seq([523.25, 659.25, 784, 1046.5], 0.085, 0.18, 0.075); }
    if (n === 'streak') { return seq([659.25, 880, 1046.5], 0.07, 0.16, 0.065); }
    if (n === 'applause') { return snd('clap') || synth('clap'); }
    if (n === 'cheer') { return snd('cheer') || synth('cheer'); }
    return false;
  }

  function style() {
    if ($('hkf-css') || !document.head) { return; }
    var l = document.createElement('link');
    l.id = 'hkf-css';
    l.rel = 'stylesheet';
    l.href = 'hk-fun.css?v=4';
    document.head.appendChild(l);
  }

  /* ---------- عدّاد XP ---------- */
  function chip() {
    var b = el('button', 'hkf-xp');
    b.type = 'button';
    b.setAttribute('dir', 'ltr');
    b.setAttribute('aria-label', 'نقاط الخبرة — الإعدادات');
    b.innerHTML = I_XP + '<b></b>';
    b.querySelector('b').textContent = String(st().xp);
    b.onclick = settings;
    return b;
  }
  function mount() {
    var pt = qs('#s-path .ptop');
    if (pt && !qs('.hkf-xp', pt)) { pt.appendChild(chip()); }
    var tp = qs('#s-levels .top');
    if (tp && !qs('.hkf-xp', tp)) {
      var c = chip();
      c.className = 'hkf-xp hkf-xp-home';
      tp.appendChild(c);
    }
    var about = qs('#s-about .wrap');
    if (about && !$('hkfAbout')) {
      var card = el('div', 'hkf-about');
      card.id = 'hkfAbout';
      card.setAttribute('dir', 'rtl');
      card.innerHTML = '<div class="hkf-sett"><b>الإعدادات</b></div>' +
        '<div class="hkf-row"><span class="hkf-lbl">الصوت والمؤثرات</span>' +
        '<button class="hkf-sw" type="button" data-sw="1" aria-pressed="' + (st().mute ? 'false' : 'true') +
        '" aria-label="تشغيل أو كتم الصوت"><i></i></button></div>' +
        '<p class="hkf-note">أصوات صح وغلط وإنجاز نغمات قصيرة من المتصفح، والتصفيق والهتاف تسجيل حقيقي.</p>' +
        '<div class="hkf-row"><span class="hkf-lbl">إجمالي XP</span><span class="hkf-val">' + st().xp + '</span></div>';
      about.appendChild(card);
      var sw = card.querySelector('[data-sw]');
      if (sw) { sw.onclick = function () { toggleMute(sw); }; }
    }
  }
  function countUp(node, from, to) {
    if (!node) { return; }
    var steps = 16, i = 0;
    if (node.__hkfT) { clearInterval(node.__hkfT); }
    node.__hkfT = setInterval(function () {
      i++;
      node.textContent = String(Math.round(from + (to - from) * (i / steps)));
      if (i >= steps) { clearInterval(node.__hkfT); node.__hkfT = null; node.textContent = String(to); }
    }, 22);
  }
  function paintXp(from, to) {
    var chips = qsa('.hkf-xp'), i, b;
    for (i = 0; i < chips.length; i++) {
      b = chips[i].querySelector('b');
      if (!b) { continue; }
      chips[i].classList.remove('bump');
      void chips[i].offsetWidth;
      chips[i].classList.add('bump');
      if (from == null) { b.textContent = String(to); } else { countUp(b, from, to); }
    }
  }
  function addXp(n) {
    if (!n) { return; }
    var o = st(), from = o.xp;
    o.xp = Math.max(0, from + n);
    save(o);
    paintXp(from, o.xp);
    if (n > 0) { plus('+' + n); }
  }
  function plus(txt) {
    var c = qs('.hkf-xp');
    if (!c) { return; }
    var p = el('span', 'hkf-plus', txt);
    c.appendChild(p);
    setTimeout(function () { kill(p); }, 950);
  }
  function tapPulse(x, y, txt) {
    var d = el('span', 'hkf-tap', txt), w = window.innerWidth || 360;
    d.style.left = Math.max(8, Math.min(w - 44, (x || w / 2) - 12)) + 'px';
    d.style.top = Math.max(8, (y || 200) - 14) + 'px';
    document.body.appendChild(d);
    setTimeout(function () { kill(d); }, 1050);
  }

  /* ---------- الإعدادات + الكتم ---------- */
  function toggleMute(btn) {
    var o = st();
    o.mute = !o.mute;
    save(o);
    var all = qsa('[data-sw]'), i;
    for (i = 0; i < all.length; i++) { all[i].setAttribute('aria-pressed', o.mute ? 'false' : 'true'); }
    if (btn) { btn.setAttribute('aria-pressed', o.mute ? 'false' : 'true'); }
    if (!o.mute) { sfx('ok'); }
    return o.mute;
  }
  function settings() {
    if (qs('.hkf-set')) { return; }
    var o = st();
    var ov = el('div', 'hkf-set');
    ov.innerHTML = '<div class="hkf-card" role="dialog" aria-modal="true" aria-label="الإعدادات">' +
      '<div class="hkf-sethead"><b>الإعدادات</b><button class="hkf-x" type="button" data-x="1" aria-label="اقفل">\u2715</button></div>' +
      '<div class="hkf-row"><span class="hkf-lbl">الصوت والمؤثرات</span>' +
      '<button class="hkf-sw" id="hkfSw" type="button" aria-pressed="' + (o.mute ? 'false' : 'true') +
      '" aria-label="تشغيل أو كتم الصوت"><i></i></button></div>' +
      '<p class="hkf-note">أصوات صح وغلط وإنجاز نغمات قصيرة من المتصفح، والتصفيق والهتاف تسجيل حقيقي.</p>' +
      '<div class="hkf-row"><span class="hkf-lbl">إجمالي XP</span><span class="hkf-val">' + o.xp + '</span></div>' +
      '<div class="hkf-row"><span class="hkf-lbl">المستوى</span><span class="hkf-val">' + Math.floor(o.xp / XP_LV + 1) + '</span></div>' +
      '<div class="hkf-row"><span class="hkf-lbl">إجابات صح</span><span class="hkf-val">' + o.ok + ' / ' + o.ans + '</span></div>' +
      '<button class="hkf-btn ghost" type="button" data-x="1">تمام</button></div>';
    document.body.appendChild(ov);
    lock(true);
    var sw = $('hkfSw');
    if (sw) { sw.onclick = function () { toggleMute(sw); }; }
    ov.addEventListener('click', function (e) {
      var t = e.target;
      if (t === ov || (t && t.closest && t.closest('[data-x]'))) { kill(ov); lock(false); }
    });
    var esc = function (e) {
      if (e && (e.key === 'Escape' || e.keyCode === 27)) { kill(ov); lock(false); document.removeEventListener('keydown', esc, true); }
    };
    document.addEventListener('keydown', esc, true);
  }

  /* ---------- القارئ: شريط التقدم ---------- */
  var RUN = { key: '', ok: 0, ans: 0, xp: 0, start: 0, done: false, seen: {}, shown: 0, dwell: {}, lastSample: 0, hinted: false };
  /* إكمال حقيقي: الجملة بتتحسب لما تفضل قدام عينك/في ودنك وقت كافي.
     التمرير السريع لآخر القصة مش إكمال: لا تصفيق ولا XP ولا علامة. */
  var DWELL_MS = 500, COV_NEED = 0.8;
  function dwellCoverage() {
    var box = $('rText'); if (!box) { return 0; }
    var total = box.querySelectorAll('.sent').length; if (!total) { return 0; }
    var n = 0, k;
    for (k in RUN.dwell) { if (RUN.dwell[k] >= DWELL_MS) { n++; } }
    return Math.min(1, n / total);
  }
  function chapterCoverage(key) {
    if (key && key === RUN.key) { return Math.max(dwellCoverage(), Number(st().cov[key]) || 0); }
    return key ? (Number(st().cov[key]) || 0) : dwellCoverage();
  }
  function storyCoverage(story) {
    if (!story || !story.chapters || !story.chapters.length) { return 0; }
    var sum = 0, i;
    for (i = 0; i < story.chapters.length; i++) { sum += chapterCoverage(story.id + ':' + i); }
    return sum / story.chapters.length;
  }
  function genuineChapter() { return chapterCoverage(RUN.key) >= COV_NEED; }
  function genuineStory(story) { return storyCoverage(story) >= 0.7; }
  function hint(msg) {
    try { if (typeof window.toastMsg === 'function') { window.toastMsg(msg); return; } } catch (e) {}
    try { if (typeof window.toast === 'function') { window.toast(msg); } } catch (e) {}
  }
  var queued = false;
  function readerOn() { return isOn($('s-read')); }
  function chapKey() {
    var R = window.R;
    if (!R || !R.story || typeof R.ch !== 'number') { return ''; }
    return R.story.id + ':' + R.ch;
  }
  function ensureBar() {
    var head = qs('#s-read .rhead');
    if (!head || qs('.hkf-rbar', head)) { return; }
    var b = el('div', 'hkf-rbar');
    b.appendChild(el('i'));
    head.appendChild(b);
  }
  function blocked() {
    if (document.hidden) { return true; }
    if (qs('.hks-ov') || qs('.hk-ce') || qs('.hkf-ov') || qs('.hkf-set') || qs('#hkGuide')) { return true; }
    if (isOn($('hkrQ')) || isOn($('sheet'))) { return true; }
    return false;
  }
  function measure() {
    queued = false;
    if (!readerOn()) { return; }
    ensureBar();
    var bar = qs('#s-read .hkf-rbar'), box = $('rText');
    if (!bar || !box) { return; }
    var now = Date.now(), vh = window.innerHeight || 640;
    var sents = box.querySelectorAll('.sent'), i, r, total = sents.length;
    /* عيّنة وقت: الجمل الظاهرة فعلًا بتجمع وقت بقاء، بسقف لكل عينة عشان
       التمرير السريع ما يزوّرش قراءة. الجملة اللي الصوت بيقولها بتتحسب برضه. */
    var dt = RUN.lastSample ? Math.min(300, Math.max(0, now - RUN.lastSample)) : 0;
    RUN.lastSample = now;
    if (dt > 0 && !document.hidden) {
      for (i = 0; i < total; i++) {
        r = sents[i].getBoundingClientRect();
        if (r.bottom > 80 && r.top < vh * 0.85) { RUN.dwell[i] = (RUN.dwell[i] || 0) + dt; }
      }
      var R = window.R;
      if (R && R.playing && typeof R.sent === 'number') {
        RUN.dwell[R.sent] = (RUN.dwell[R.sent] || 0) + dt;
      }
    }
    var pct = dwellCoverage();
    var rect = box.getBoundingClientRect(), h = Math.max(1, rect.height);
    var scrollPct = Math.max(0, Math.min(1, (vh * 0.7 - rect.top) / h));
    var fill = bar.firstChild;
    if (fill) { fill.style.width = Math.round(pct * 100) + '%'; }
    bar.className = 'hkf-rbar' + (pct >= COV_NEED ? ' full' : '');
    if (RUN.key && pct > 0) {
      var o = st();
      if (pct > (Number(o.cov[RUN.key]) || 0)) { o.cov[RUN.key] = Math.round(pct * 1000) / 1000; save(o); }
    }
    if (pct >= COV_NEED && !RUN.done && RUN.start && now - RUN.start >= 8000 && !blocked()) {
      RUN.done = true;
      finish();
    } else if (scrollPct >= 0.98 && pct < COV_NEED && !RUN.hinted && RUN.start && now - RUN.start >= 3000) {
      /* وصل لآخر الصفحة بسرعة: تلميح لطيف، من غير تصفيق ولا XP */
      RUN.hinted = true;
      hint('لسه مخلصتش الفصل — كمّل قراءة أو استماع على مهلك 🦊');
    }
  }
  function queue() {
    if (queued) { return; }
    queued = true;
    (window.requestAnimationFrame || function (f) { setTimeout(f, 30); })(measure);
  }
  function onChapter() {
    if (!readerOn()) { return; }
    var key = chapKey();
    if (!key || RUN.key === key) { return; }
    RUN = { key: key, ok: 0, ans: 0, xp: 0, start: Date.now(), done: false, seen: {}, shown: RUN.shown, dwell: {}, lastSample: 0, hinted: false };
    ensureBar();
    queue();
  }

  /* ---------- الإجابات ---------- */
  function judge(node, x, y) {
    if (!node || node.__hkf) { return; }
    var c = ' ' + (node.className || '') + ' ';
    var ok = /(^|[\s-])(ok|okay|correct|right|good|true|alt)([\s-]|$)/.test(c);
    var bad = /(^|[\s-])(bad|wrong|err|error|no|false)([\s-]|$)/.test(c);
    if (!ok && !bad) { return; }
    node.__hkf = 1;
    count(ok && !bad, x, y);
  }
  function count(ok, x, y) {
    var o = st(), key = chapKey();
    o.ans++;
    if (ok) { o.ok++; }
    if (key) {
      var c = o.ch[key] || { a: 0, o: 0, x: 0 };
      c.a = (+c.a || 0) + 1;
      if (ok) { c.o = (+c.o || 0) + 1; c.x = (+c.x || 0) + XP_OK; }
      o.ch[key] = c;
    }
    save(o);
    RUN.ans++;
    if (ok) {
      RUN.ok++;
      RUN.xp += XP_OK;
      addXp(XP_OK);
      sfx('ok');
      tapPulse(x, y, '+' + XP_OK);
    } else {
      sfx('bad');
      foxWrong();
    }
  }

  /* ---------- الثعلب: 3 مواضع بس ---------- */
  var SAY_EN = {
    wel: ['Hey! I am the Hakayat fox. One short story a day and I am happy.',
      'Good to see you! Shall we read the story of the day?',
      'Missed you! Five minutes of reading and you are a lion.',
      'I am waiting for you. Open any story and I am right here.'],
    bad: ['No worries, mistakes are part of the story.',
      'Close! Try again, I am with you.',
      'Even the fox gets it wrong sometimes. Look at the right answer.',
      'Take a breath and read the sentence again, you will get it.'],
    win: ['Nice! That chapter is really done.',
      'Clean work! I am proud of you.',
      'Exactly like that, keep going.',
      'Great! That score deserves a celebration.']
  };
  function sayList(k){ try { if (String(localStorage.getItem('hk_lang_v1')||'').toLowerCase()==='en') return SAY_EN[k]||SAY[k]; } catch(e){} return SAY[k]; }
  var SAY = {
    wel: ['أهلاً بيك! أنا حكّاوي 🦊 قصة صغيرة كل يوم وأنا مبسوط.',
      'نوّرت! يلا نقرا حكاية النهاردة؟',
      'وحشتني! خمس دقايق قراية وتبقى أسد.',
      'أنا مستنيك، افتح أي قصة وأنا معاك.'],
    bad: ['ولا يهمك، الغلط ده جزء من الحكاية.',
      'قربت! جرّب تاني وأنا معاك.',
      'معلش، حتى الثعلب بيغلط. بص على الإجابة الصح.',
      'خد نفسك واقرا الجملة تاني — هتلاقيها.'],
    win: ['عاش! الفصل ده خلص بجد.',
      'شغل نظيف! أنا فخور بيك.',
      'كده بالظبط، كمّل كده.',
      'جامد! النتيجة دي تستاهل احتفال.']
  };
  var at = { wel: -1, bad: -1, win: -1 };
  function pick(kind) {
    var l = sayList(kind) || SAY[kind] || SAY.wel, prev = at[kind], n = prev;
    if (l.length < 2) { return l[0] || ''; }
    while (n === prev) { n = Math.floor(Math.random() * l.length); }
    at[kind] = n;
    return l[n];
  }
  var foxT = null, lastBad = 0;
  /* مكان الفقاعة: جوه محتوى الشاشة نفسها، مش عايمة فوق الكروت.
     بنحطها في أول .wrap (المسار/المكتبة/محادثات/كلماتي/عن التطبيق)
     أو بعد هيدر القارئ. لو الشاشة ملهاش محتوى بيتقري (زي شاشة
     الاحتفال) بنسيبها عايمة زي الأول. */
  function bubbleHost() {
    var s = qs('.screen.on');
    if (!s) { return null; }
    var w = s.querySelector('.wrap');
    if (w) { return { node: w, after: null }; }
    var head = s.querySelector('.rhead') || s.querySelector('.top');
    if (head && head.parentNode === s) { return { node: s, after: head }; }
    return { node: s, after: null };
  }
  function bubble(html, ms, size) {
    kill(qs('.hkf-fox'));
    var d = el('div', 'hkf-fox'), host = bubbleHost();
    d.setAttribute('role', 'status');
    d.innerHTML = '<span class="hkf-foximg">' + fox(size || 54, false) + '</span><div class="hkf-foxin">' + html + '</div>';
    if (host) {
      d.className = 'hkf-fox hkf-flow';
      if (host.after) { host.node.insertBefore(d, host.after.nextSibling); }
      else { host.node.insertBefore(d, host.node.firstChild); }
    } else {
      document.body.appendChild(d);
    }
    if (foxT) { clearTimeout(foxT); }
    foxT = setTimeout(function () { kill(d); foxT = null; }, ms || 6000);
    d.addEventListener('click', function () { kill(d); });
  }
  function foxWrong() {
    var now = Date.now();
    if (now - lastBad < 7000) { return; }
    lastBad = now;
    bubble(pick('bad'), 4800, 50);
  }
  function welcome() {
    var o = st(), t = today();
    if (o.wel === t || !isOn($('s-path'))) { return; }
    o.wel = t;
    save(o);
    var _hi = (function(){ try { return String(localStorage.getItem('hk_lang_v1')||'').toLowerCase().indexOf('en')===0 ? 'Hello!' : 'أهلاً!'; } catch(e){ return 'أهلاً!'; } })();
    bubble('<b>' + _hi + '</b> ' + pick('wel'), 8500, 56);
  }

  /* ---------- الدقة ---------- */
  function acc(prefix) {
    var o = st(), ok = 0, ans = 0, k;
    for (k in o.ch) {
      if (!Object.prototype.hasOwnProperty.call(o.ch, k)) { continue; }
      if (prefix && k.indexOf(prefix) !== 0) { continue; }
      ok += (+o.ch[k].o || 0);
      ans += (+o.ch[k].a || 0);
    }
    if (ans > 0) { return { pct: Math.round(ok / ans * 100), ok: ok, ans: ans }; }
    var sess = raw(K_SESS), b = sess && prefix && sess[prefix.replace(/:$/, '')];
    if (b && b.t) { return { pct: Math.round(b.b / b.t * 100), ok: b.b, ans: b.t }; }
    return null;
  }

  /* ---------- الستريك ---------- */
  function streakN() {
    var s = raw(K_STREAK);
    return s ? Math.max(0, Number(s.n) || 0) : 0;
  }
  function bumpStreak() {
    var before = streakN();
    try {
      if (window.CELEBRATE && typeof CELEBRATE.touchStreak === 'function') { CELEBRATE.touchStreak(); }
      else if (typeof window.touchStreak === 'function') { window.touchStreak(); }
    } catch (e) {}
    var after = streakN(), a = $('streakN'), b = $('pStreak'), up = after > before;
    if (a) { a.textContent = String(after); }
    if (b) { b.textContent = String(after); }
    if (up) {
      var c1 = a ? a.parentNode : null, c2 = b ? b.parentNode : null;
      if (c1) { c1.classList.add('hkf-pop'); setTimeout(function () { c1.classList.remove('hkf-pop'); }, 900); }
      if (c2) { c2.classList.add('hkf-pop'); setTimeout(function () { c2.classList.remove('hkf-pop'); }, 900); }
    }
    return { n: after, up: up };
  }

  /* ---------- شاشة «خلصت!» ---------- */
  function confetti(n) {
    var cols = ['#3FD4C0', '#F2A03D', '#FF7B72', '#1CB0F6', '#CE82FF', '#58CC02'], out = '', i;
    for (i = 0; i < n; i++) {
      out += '<i style="left:' + Math.round(Math.random() * 96) + '%;background:' + cols[i % cols.length] +
        ';height:' + (8 + Math.round(Math.random() * 8)) + 'px;animation-delay:' + Math.round(Math.random() * 420) +
        'ms;animation-duration:' + (1400 + Math.round(Math.random() * 900)) + 'ms;--dx:' + Math.round(Math.random() * 80 - 40) + 'px"></i>';
    }
    return out;
  }
  function finish(opts) {
    if (qs('.hkf-ov')) { return null; }
    /* لا احتفال من غير إكمال حقيقي (قراءة/استماع فعلي أو تأكيد صريح) */
    if (!(opts && opts.explicit) && !genuineChapter()) {
      if (!RUN.hinted) { RUN.hinted = true; hint('لسه مخلصتش الفصل — كمّل قراءة أو استماع على مهلك 🦊'); }
      return null;
    }
    /* مودال «خلصت الفصل» ممنوع يطلع وفيه تمرين/كويز مفتوح قدام الطالب */
    try {
      var scr = (document.querySelector('.screen.on') || {}).id || '';
      if (scr === 's-ex' || scr === 's-quiz' || scr === 's-intro' || scr === 's-result') { return null; }
      if (window.LES && (LES.phase === 'ex' || LES.phase === 'quiz') && LES.qi < (LES.ex || []).length) { return null; }
    } catch (e) {}
    var R = window.R || {}, story = R.story;
    if (!story) { return null; }
    var ch = typeof R.ch === 'number' ? R.ch : 0;
    var last = ch >= story.chapters.length - 1;
    var key = story.id + ':' + ch;
    var o = st();
    if (o.doneCh[key]) { return null; } /* التصفيق والـXP مرة واحدة لكل فصل */
    o.doneCh[key] = today();
    var bonus = last ? XP_ST : XP_CH, gained = (RUN.xp || 0) + bonus;
    o.xp += bonus;
    if (last) { o.story[story.id] = today(); }
    save(o);
    paintXp(o.xp - bonus, o.xp);
    var a = acc(last ? story.id + ':' : key);
    var sk = bumpStreak();
    var title = last ? 'خلصت القصة!' : 'خلصت الفصل!';
    var sub = story.title + ((story.chapters[ch] && story.chapters[ch].title) ? ' · ' + story.chapters[ch].title : '');
    var ov = el('div', 'hkf-ov');
    /* البانر بيختفي لوحده بعد 2.4 ثانية — مش محتاج دوسة */
    ov.innerHTML = '<div class="hkf-card" role="dialog" aria-modal="true" aria-label="' + title + '">' +
      '<div class="hkf-foxwrap">' + fox(104, true) + '</div>' +
      '<h2 class="hkf-ttl">' + title + '</h2>' +
      '<p class="hkf-sub">' + sub + '</p>' +
      '<p class="hkf-say">' + pick('win') + '</p>' +
      '<div class="hkf-pills"><span class="hkf-pill">+' + gained + ' XP</span>' +
      (a ? '<span class="hkf-pill acc">' + a.pct + '% دقة</span>' : '') +
      (sk.up ? '<span class="hkf-pill">' + I_FLAME + ' +1 يوم</span>' : '') + '</div>' +
      (a ? '<div class="hkf-acc"><i></i></div>' : '') +
      '<p class="hkf-tot">' + (a ? a.ok + ' من ' + a.ans + ' إجابة صح · ' : '') + 'الإجمالي ' + o.xp + ' XP' +
      (sk.n ? ' · الستريك ' + sk.n + ' يوم' : '') + '</p>' +
      '<button class="hkf-btn" type="button" data-go="1">' + (last ? 'اللي بعده ›' : 'الفصل اللي بعده ›') + '</button>' +
      '<button class="hkf-btn ghost" type="button" data-x="1">اقفل</button></div>' +
      '<div class="hkf-conf">' + confetti(34) + '</div>';
    document.body.appendChild(ov);
    lock(true);
    var fill = qs('.hkf-acc i', ov);
    if (fill && a) { setTimeout(function () { fill.style.width = a.pct + '%'; }, 60); }
    sfx('done');
    setTimeout(function () { sfx('applause'); }, 360);
    setTimeout(function () { sfx('cheer'); }, 780);
    ov.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) { return; }
      if (t.closest('[data-go]')) { kill(ov); lock(false); goNext(last); return; }
      if (t === ov || t.closest('[data-x]')) { kill(ov); lock(false); }
    });
    /* البانر بيختفي لوحده بعد 2.4 ثانية — مش لازم يدوس «اقفل» */
    setTimeout(function () {
      try { if (ov && ov.parentNode && !ov.__goed) { kill(ov); lock(false); } } catch (e) {}
    }, 2400);
    RUN.shown = Date.now();
    return ov;
  }
  function goNext(last) {
    var story = (window.R || {}).story;
    if (!story) { return; }
    try {
      if (!last && typeof window.nextChapter === 'function') { window.nextChapter(); return; }
      if (typeof window.startQuiz === 'function') { window.startQuiz(); return; }
      if (typeof window.openWords === 'function') { window.openWords(story.id); return; }
      if (typeof window.closeReader === 'function') { window.closeReader(); }
    } catch (e) {}
  }

  /* ---------- التشغيل ---------- */
  function tick() {
    style();
    mount();
    onChapter();
    if (qs('.hkf-ov') || qs('.hkf-set')) { lock(true); }
    if (readerOn()) { queue(); }
  }
  function boot() {
    style();
    mount();
    on(document, 'scroll', queue);
    on(window, 'resize', queue);
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) { return; }
      var b = t.closest('button,[role="button"],.hks-opt,.hkrq-opt,.chip2');
      if (!b || b.__w) { return; }
      b.__w = 1;
      var x = e.clientX || 0, y = e.clientY || 0;
      setTimeout(function () { judge(b, x, y); }, 45);
      setTimeout(function () { judge(b, x, y); }, 170);
    }, true);
    setInterval(tick, 900);
    setTimeout(preloadSnd, 1000);
    setTimeout(welcome, 1400);
    setTimeout(function () { onChapter(); queue(); }, 800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.HKFUN = {
    version: VERSION,
    key: K,
    state: st,
    xp: function () { return st().xp; },
    addXp: addXp,
    sfx: sfx,
    mute: function (v) {
      var o = st();
      o.mute = (v == null) ? !o.mute : !!v;
      save(o);
      return o.mute;
    },
    settings: settings,
    finish: finish,
    chapterCoverage: chapterCoverage,
    storyCoverage: storyCoverage,
    genuineChapter: genuineChapter,
    genuineStory: genuineStory,
    refresh: tick,
    _run: function () { return RUN; }
  };
})();
