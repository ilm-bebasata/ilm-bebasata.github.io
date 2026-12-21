/* ============================================================
   ambience.js — generated ambience for the stories app.
   var AMBIENCE = { start, stop, setMuted, isMuted, isOn, sfx }
   Web Audio only: no audio files, no <audio>, no external src.
   ES5, no libraries. Music starts only after a user gesture.
   ============================================================ */
var AMBIENCE = (function () {
  'use strict';

  var KEY = 'hk_amb_v1';
  var VOL = 0.06;                 /* music bed level, very low on purpose */

  var ctx = null, master = null, musicBus = null, sfxBus = null, noiseBuf = null;
  var pad = [], padGain = [], padFilter = null, lfo = null, lfoGain = null;
  var musicOn = false, muted = false, startedOnce = false;
  var melodyTimer = null, chordTimer = null, step = 0, chordIdx = 0;
  var gestureBound = false;

  /* ---------- tiny helpers ---------- */
  function now() { return ctx ? ctx.currentTime : 0; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function freq(semi) { return 110 * Math.pow(2, semi / 12); }   /* semi 0 = A2 */

  function loadState() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (o && typeof o.muted === 'boolean') muted = o.muted;
    } catch (e) {}
  }
  function saveState() {
    try { window.localStorage.setItem(KEY, JSON.stringify({ muted: muted, on: musicOn })); } catch (e) {}
  }

  function ensureCtx() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { ctx = null; return null; }
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(master);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = 1;
    sfxBus.connect(master);
    return ctx;
  }

  function noiseBuffer() {
    if (noiseBuf) return noiseBuf;
    var len = Math.floor(ctx.sampleRate * 2), i, buf, ch;
    buf = ctx.createBuffer(1, len, ctx.sampleRate);
    ch = buf.getChannelData(0);
    for (i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    noiseBuf = buf;
    return buf;
  }
  function noiseSource() {
    var s = ctx.createBufferSource();
    s.buffer = noiseBuffer();
    s.loop = true;
    return s;
  }
  function ramp(param, to, dur, at) {
    var t = at == null ? now() : at;
    try {
      param.cancelScheduledValues(t);
      param.setValueAtTime(param.value, t);
      param.linearRampToValueAtTime(to, t + dur);
    } catch (e) { param.value = to; }
  }
  function fade(param, peak, attack, release, at) {
    var t = at == null ? now() : at;
    param.setValueAtTime(0.0001, t);
    param.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    param.exponentialRampToValueAtTime(0.0001, t + attack + release);
  }

  /* ---------- the music bed ---------- */
  /* warm major progression (semitones above A2) and a pentatonic melody */
  var CHORDS = [[0, 7, 12], [3, 10, 15], [5, 12, 17], [-2, 5, 10]];
  var SCALE = [12, 14, 16, 19, 21, 24, 26, 28];

  function buildPad() {
    padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 760;
    padFilter.Q.value = 0.6;
    padFilter.connect(musicBus);
    var types = ['sine', 'triangle', 'sine'], i, o, g;
    for (i = 0; i < 3; i++) {
      o = ctx.createOscillator();
      o.type = types[i];
      g = ctx.createGain();
      g.gain.value = i === 0 ? 0.55 : (i === 1 ? 0.3 : 0.22);
      o.connect(g);
      g.connect(padFilter);
      o.frequency.value = freq(CHORDS[0][i]);
      o.start();
      pad.push(o);
      padGain.push(g);
    }
    lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.055;
    lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start();
  }

  function killPad() {
    var i;
    for (i = 0; i < pad.length; i++) {
      try { pad[i].stop(now() + 0.05); } catch (e) {}
      try { pad[i].disconnect(); } catch (e) {}
    }
    try { lfo.stop(now() + 0.05); } catch (e) {}
    pad = [];
    padGain = [];
    lfo = null;
    lfoGain = null;
    padFilter = null;
  }

  function setChord(i) {
    var c = CHORDS[i % CHORDS.length], t = now() + 0.05, k, p;
    for (k = 0; k < pad.length; k++) {
      p = pad[k].frequency;
      try {
        p.cancelScheduledValues(t);
        p.setValueAtTime(p.value, t);
        p.linearRampToValueAtTime(freq(c[k]), t + 2.4);
      } catch (e) {}
    }
  }

  function note(semi, at, dur, peak) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq(semi);
    o.connect(g);
    g.connect(musicBus);
    fade(g.gain, peak, 0.4, dur, at);
    o.start(at);
    o.stop(at + dur + 0.5);
    o.onended = function () { try { o.disconnect(); g.disconnect(); } catch (e) {} };
  }

  function melody() {
    if (!musicOn) return;
    var n = 3 + Math.floor(Math.random() * 2), i, at = now() + 0.12, gap;
    for (i = 0; i < n; i++) {
      gap = 0.85 + Math.random() * 0.6;
      note(SCALE[Math.floor(Math.random() * SCALE.length)], at + i * gap, 2.4 + Math.random() * 1.5, 0.15 + Math.random() * 0.07);
    }
    melodyTimer = window.setTimeout(melody, 7000 + Math.random() * 6000);
  }

  function chordCycle() {
    if (!musicOn) return;
    chordIdx = (chordIdx + 1) % CHORDS.length;
    setChord(chordIdx);
    chordTimer = window.setTimeout(chordCycle, 9000 + Math.random() * 3000);
  }

  function clearTimers() {
    if (melodyTimer) { window.clearTimeout(melodyTimer); melodyTimer = null; }
    if (chordTimer) { window.clearTimeout(chordTimer); chordTimer = null; }
  }

  function beginMusic() {
    if (musicOn) return;
    if (!ensureCtx()) return;
    musicOn = true;
    startedOnce = true;
    buildPad();
    ramp(musicBus.gain, VOL, 2.6);
    chordIdx = 0;
    melodyTimer = window.setTimeout(melody, 1800 + Math.random() * 1500);
    chordTimer = window.setTimeout(chordCycle, 11000);
    saveState();
  }

  function pauseMusic() {
    if (!musicOn) return;
    musicOn = false;
    clearTimers();
    if (!ctx) return;
    ramp(musicBus.gain, 0.0001, 1.1);
    window.setTimeout(killPad, 1300);
    saveState();
  }

  /* ---------- first-gesture handling (browser autoplay rules) ---------- */
  function onGesture() {
    if (ctx && ctx.state === 'suspended' && ctx.resume) { try { ctx.resume(); } catch (e) {} }
    if (startedOnce && !musicOn) beginMusic();
    unbindGesture();
  }
  function bindGesture() {
    if (gestureBound || !window.addEventListener) return;
    gestureBound = true;
    var evs = ['pointerdown', 'touchstart', 'mousedown', 'keydown'], i;
    for (i = 0; i < evs.length; i++) window.addEventListener(evs[i], onGesture, true);
  }
  function unbindGesture() {
    if (!gestureBound || !window.removeEventListener) return;
    gestureBound = false;
    var evs = ['pointerdown', 'touchstart', 'mousedown', 'keydown'], i;
    for (i = 0; i < evs.length; i++) window.removeEventListener(evs[i], onGesture, true);
  }

  /* ---------- sound effects: short, synthesized, no files ---------- */
  function tone(type, f0, f1, at, dur, peak, lp) {
    var o = ctx.createOscillator(), g = ctx.createGain(), f = null;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, at);
    if (f1 && f1 !== f0) {
      try { o.frequency.exponentialRampToValueAtTime(f1, at + dur); } catch (e) {}
    }
    if (lp) {
      f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = lp;
      f.Q.value = 0.8;
      o.connect(f);
      f.connect(g);
    } else {
      o.connect(g);
    }
    g.connect(sfxBus);
    fade(g.gain, peak, Math.min(0.03, dur * 0.25), dur, at);
    o.start(at);
    o.stop(at + dur + 0.08);
    o.onended = function () { try { o.disconnect(); g.disconnect(); if (f) f.disconnect(); } catch (e) {} };
  }

  function noiseHit(at, dur, type, f0, f1, q, peak, attack) {
    var s = noiseSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    f.type = type || 'bandpass';
    f.frequency.setValueAtTime(f0, at);
    f.Q.value = q || 1;
    if (f1) { try { f.frequency.exponentialRampToValueAtTime(f1, at + dur); } catch (e) {} }
    s.connect(f);
    f.connect(g);
    g.connect(sfxBus);
    fade(g.gain, peak, attack || 0.012, dur, at);
    s.start(at);
    s.stop(at + dur + 0.08);
    s.onended = function () { try { s.disconnect(); f.disconnect(); g.disconnect(); } catch (e) {} };
  }

  var SFX = {
    door: function (t) {
      tone('sine', 118, 52, t, 0.2, 0.2);
      noiseHit(t, 0.14, 'lowpass', 700, 220, 1.1, 0.14);
      noiseHit(t + 0.1, 0.34, 'bandpass', 950, 720, 7, 0.06, 0.05);
    },
    page: function (t) {
      noiseHit(t, 0.16, 'highpass', 1500, 2700, 0.8, 0.13, 0.014);
      noiseHit(t + 0.12, 0.2, 'highpass', 1900, 1200, 0.8, 0.1, 0.02);
    },
    cup: function (t) {
      tone('sine', 1280, 1200, t, 0.24, 0.13);
      tone('sine', 1980, 1900, t, 0.16, 0.06);
      noiseHit(t, 0.035, 'highpass', 3200, 0, 1, 0.07, 0.004);
    },
    steps: function (t) {
      var i;
      for (i = 0; i < 3; i++) {
        noiseHit(t + i * 0.19, 0.1, 'lowpass', 330, 150, 1.2, 0.15);
        tone('sine', 92, 58, t + i * 0.19, 0.09, 0.12);
      }
    },
    rain: function (t) {
      noiseHit(t, 0.74, 'bandpass', 2200, 1500, 0.5, 0.16, 0.12);
      noiseHit(t, 0.7, 'highpass', 4200, 3000, 0.7, 0.07, 0.1);
    },
    car: function (t) {
      tone('sawtooth', 74, 128, t, 0.42, 0.13, 420);
      noiseHit(t, 0.5, 'lowpass', 500, 300, 0.9, 0.08, 0.06);
    },
    bird: function (t) {
      var i;
      for (i = 0; i < 3; i++) tone('sine', 2300 + i * 140, 3150, t + i * 0.11, 0.07, 0.14);
    },
    sea: function (t) {
      noiseHit(t, 0.76, 'lowpass', 950, 480, 0.7, 0.16, 0.26);
      noiseHit(t + 0.18, 0.52, 'bandpass', 1200, 820, 0.5, 0.07, 0.2);
    },
    bell: function (t) {
      tone('sine', 880, 880, t, 0.7, 0.11);
      tone('sine', 1320, 1320, t, 0.55, 0.055);
      tone('sine', 1760, 1760, t, 0.4, 0.032);
    },
    wind: function (t) {
      noiseHit(t, 0.76, 'bandpass', 480, 980, 1.1, 0.34, 0.3);
    }
  };

  /* ---------- public API ---------- */
  loadState();

  function start() {
    if (!ensureCtx()) return false;
    startedOnce = true;
    beginMusic();
    if (ctx.state === 'suspended') bindGesture();
    return true;
  }
  function stop() {
    pauseMusic();
    startedOnce = false;
    unbindGesture();
    return true;
  }
  function setMuted(v) {
    muted = !!v;
    if (ensureCtx()) ramp(master.gain, muted ? 0.0001 : 1, 0.45);
    saveState();
    return muted;
  }
  function isMuted() { return muted; }
  function isOn() { return musicOn && !muted; }
  function sfx(name) {
    if (muted) return false;
    if (!ensureCtx()) return false;
    if (ctx.state === 'suspended' && ctx.resume) { try { ctx.resume(); } catch (e) {} }
    var f = SFX[name];
    if (!f) return false;
    try { f(now() + 0.02); return true; } catch (e) { return false; }
  }
  function toggle() { return setMuted(!muted); }

  return {
    start: start,
    stop: stop,
    setMuted: setMuted,
    isMuted: isMuted,
    isOn: isOn,
    toggle: toggle,
    sfx: sfx,
    names: ['door', 'page', 'cup', 'steps', 'rain', 'car', 'bird', 'sea', 'bell', 'wind']
  };
})();
