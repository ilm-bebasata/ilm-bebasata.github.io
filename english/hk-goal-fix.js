/* ============================================================
   hk-goal-fix.js — عدّاد «هدف اليوم» الحقيقي · تطبيق حكايات
   ------------------------------------------------------------
   بيصلّح كارت هدف اليوم (شاشة المسار + شاشة المستويات + شيت التقدم):

   1) الهدف بيتقاس بالوقت الفعلي (ثواني) اللي المستخدم قضاه في القراية
      والتمارين النهاردة — مش بعدد الشاشات اللي فتحها ولا بعدد الضغطات.
   2) العدّاد بينزل صح: «باقي 6 من 10 دقايق»، والنسبة بتزيد مع الوقت.
   3) لما يوصل 100% الكارت بيقول «خلصت هدف اليوم ✓» وبيستخدم حدث
      الاحتفال الموجود في celebrate.js (CELEBRATE.done) — مفيش احتفال موازي.
   4) الوقت بيتصفّر مع بداية يوم جديد بتوقيت الجهاز (توقيت المستخدم).
   5) مش بيتحسب وقت والتطبيق في الخلفية أو الشاشة مقفولة، ولا وقت واقف
      على شاشة مش قراية/تمرين.
   6) مصدر واحد للأرقام: hk_time_v1 (ثواني) + hk_goal_v1 (الهدف)،
      وبيتكتب في hk_daily_v1 للودجت القديم — فكل الشاشات بتقرا نفس الرقم.

   التخزين اللي بيقراه:  hk_goal_v1 · hk_onb_v1 · hk_daily_v1
   التخزين اللي بيكتبه:  hk_time_v1 · hk_daily_v1 · hk_goal_done_v1

   ES5 · بدون مكتبات · مستقل (مش بيعدّل ملف تاني بنفسه)
   ============================================================ */
var HK_GOAL = (function () {
  'use strict';

  var K_TIME = 'hk_time_v1', K_GOAL = 'hk_goal_v1', K_DAILY = 'hk_daily_v1',
      K_ONB = 'hk_onb_v1', K_DONE = 'hk_goal_done_v1';

  /* نبضة كل ثانية · أي فرق أكبر من MAX_GAP معناها التاب وقف أو الجهاز نام،
     فالفجوة دي مش وقت قراية ومش بتتحسب */
  var TICK_MS = 1000, MAX_GAP = 3000;

  /* الشاشات اللي بتتحسب: قراية + تمارين */
  var SCREENS = ['s-read', 's-ex', 's-quiz'];
  var PRACTICE = 'hkpSheet';   /* شيت التدريب في practice.js */

  /* ---------------- تخزين ---------------- */
  function read(k, d) {
    try { var r = window.localStorage.getItem(k); return r ? JSON.parse(r) : d; }
    catch (e) { return d; }
  }
  function write(k, v) {
    try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  /* ---------------- تاريخ بتوقيت المستخدم ---------------- */
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function today() { return dayKey(new Date()); }

  /* ---------------- الحالة (ثواني اليوم) ---------------- */
  var T = null, shown = { min: -1, pct: -1 };

  function fresh() { return { d: today(), s: 0, last: Date.now() }; }
  function state() {
    var o = read(K_TIME, null);
    if (!o || typeof o !== 'object' || o.d !== today()) {
      o = fresh();
      write(K_TIME, o);
    }
    o.s = Math.max(0, Number(o.s) || 0);
    o.last = Number(o.last) || 0;
    T = o;
    return o;
  }
  function save() { if (T) write(K_TIME, T); }

  /* ---------------- الهدف ---------------- */
  function goal() {
    var g = read(K_GOAL, null);
    if (g && g.type === 'chapters' && Number(g.value) > 0) {
      return { type: 'chapters', value: Math.max(1, Math.round(Number(g.value))) };
    }
    if (g && Number(g.value) > 0) return { type: 'minutes', value: Math.max(1, Math.round(Number(g.value))) };
    var onb = read(K_ONB, null);
    var mins = Math.round(Number(onb && onb.mins)) || 20;
    return { type: 'minutes', value: mins };
  }

  /* ---------------- الشاشة الحالية ---------------- */
  function hasOn(el) {
    var c = el && el.className;
    if (!c || typeof c !== 'string') return false;
    return (' ' + c + ' ').indexOf(' on ') >= 0;
  }
  function learningNow() {
    var i, el;
    for (i = 0; i < SCREENS.length; i++) {
      el = document.getElementById(SCREENS[i]);
      if (el && hasOn(el)) return SCREENS[i];
    }
    el = document.getElementById(PRACTICE);
    if (el && hasOn(el)) return 'practice';
    return '';
  }
  /* بتحسب بس لو الشاشة ظاهرة (مش خلفية ولا مقفولة) وإحنا على شاشة قراية/تمرين */
  function counting() {
    if (document.visibilityState === 'hidden' || document.hidden) return false;
    return !!learningNow();
  }

  /* ---------------- الأرقام المعروضة ---------------- */
  function sec() { return Math.floor((T || state()).s); }
  function minutes() { return Math.floor(sec() / 60); }
  function pctOf(s) {
    var g = goal();
    if (g.type !== 'minutes') return 0;
    var total = g.value * 60;
    if (!total) return 0;
    return Math.min(100, Math.max(0, Math.floor(s * 100 / total)));
  }
  function leftOf(s) {
    var g = goal();
    if (g.type !== 'minutes') return 0;
    return Math.max(0, Math.ceil((g.value * 60 - s) / 60));
  }
  function view() {
    var s = sec(), g = goal();
    return {
      sec: s, min: Math.floor(s / 60), goalType: g.type, goalValue: g.value,
      pct: pctOf(s), left: leftOf(s), done: pctOf(s) >= 100
    };
  }
  /* لغة الواجهة (hk_lang_v1) */
  function enUI() {
    try { if (document.body && document.body.classList.contains('hk-en')) { return true; } } catch (e) {}
    try { return String(localStorage.getItem('hk_lang_v1') || '').toLowerCase() === 'en'; } catch (e) {}
    return false;
  }
  function T(ar, e) { return enUI() ? e : ar; }
  function enMins(n) {
    n = Math.round(Number(n) || 0);
    return n + (n === 1 ? ' min' : ' min');
  }
  function arMins(n) {
    n = Math.round(Number(n) || 0);
    if (n === 1) return 'دقيقة';
    if (n === 2) return 'دقيقتين';
    if (n >= 3 && n <= 10) return n + ' دقايق';
    return n + ' دقيقة';
  }
  /* سطر الكارت: «باقي 6 من 10 دقايق» / «خلصت هدف اليوم ✓» */
  function cardSub() {
    var v = view();
    if (v.goalType !== 'minutes') return '';
    if (v.done) return T('خلصت هدف اليوم ✓', "Today's goal is done ✓");
    if (v.left <= 0) return T('خلصت هدف اليوم ✓', "Today's goal is done ✓");
    return T('باقي ' + v.left + ' من ' + arMins(v.goalValue) + ' · مفيش قلوب ولا حجب — تقدر تكمّل في أي وقت',
      v.left + ' of ' + enMins(v.goalValue) + ' left · No hearts, no locks. Keep going anytime');
  }

  /* ---------------- مزامنة الودجت القديم (hk_daily_v1) ---------------- */
  function syncDaily() {
    var g = goal();
    /* حتى لو الهدف بالنوع chapters، الودجت القديم لازم يقرا نفس الدقايق */
    var m = minutes(), d = read(K_DAILY, null);
    if (d && d.date === today() && Number(d.minutes) === m && Number(d.goal) === g.value) return;
    write(K_DAILY, { date: today(), minutes: m, goal: g.value });
  }

  /* ---------------- الاحتفال (نفس حدث التطبيق) ---------------- */
  function checkDone() {
    var v = view();
    if (v.goalType !== 'minutes' || !v.done) return false;
    var d = read(K_DONE, null);
    if (d && d.d === today()) return false;
    write(K_DONE, { d: today(), ts: Date.now() });
    try {
      if (window.CELEBRATE && CELEBRATE.done) {
        CELEBRATE.done({
          message: T('خلصت هدف اليوم!', "Today's goal is done!"),
          sub: T(v.goalValue + ' دقايق قراية وتمارين النهاردة — شوف تقدمك',
            enMins(v.goalValue) + ' of reading and practice today. See your progress'),
          xp: 0
        });
        return true;
      }
    } catch (e) {}
    try { if (typeof window.toast === 'function') window.toast(T('خلصت هدف اليوم ✓', "Today's goal is done ✓")); } catch (e) {}
    return true;
  }

  /* ---------------- إبلاغ الشاشات ---------------- */
  function changed() {
    try { if (window.DASHBOARD && DASHBOARD.refresh) DASHBOARD.refresh(); } catch (e) {}
    try {
      if (document.createEvent) {
        var ev = document.createEvent('CustomEvent');
        ev.initCustomEvent('hk-goal-change', true, true, view());
        document.dispatchEvent(ev);
      }
    } catch (e) {}
  }

  /* ---------------- النبضة ---------------- */
  function tick() {
    var st = state(), now = Date.now();
    var last = st.last || now, dt = now - last;
    st.last = now;

    var counted = false;
    if (dt > 0 && dt <= MAX_GAP && counting()) {
      st.s += dt / 1000;
      save();
      syncDaily();
      counted = true;
    } else if (dt > MAX_GAP) {
      save();  /* فجوة كبيرة (خلفية/قفل/جهاز نام): نسجّل النبضة من غير ما نعدّها */
    }
    if (!counted) return;

    var v = view();
    if (v.min !== shown.min || v.pct !== shown.pct) {
      shown.min = v.min;
      shown.pct = v.pct;
      changed();
      checkDone();
    }
  }

  /* ---------------- CSS صغير ----------------
     نقط هدف اليوم (7 شرط) كانت بتاخد min-width:44px من hk-declutter.css
     (قاعدة مكتوبة لأزرار #s-cards .dot)، فبتخرج بره كارت المستويات
     وتوسّع الصفحة 449px وتعمل تمرير أفقي على 360. بنرجّعها 14×6. */
  function mountCSS() {
    if (document.getElementById('hk-goal-fix-css')) return;
    var st = document.createElement('style');
    st.id = 'hk-goal-fix-css';
    st.textContent = 'body .hkd-dots i{min-width:14px!important;max-width:14px;' +
      'min-height:6px!important;height:6px!important}';
    (document.head || document.documentElement).appendChild(st);
  }

  /* ---------------- التشغيل ---------------- */
  function boot() {
    mountCSS();
    state();
    var v = view();
    shown.min = v.min; shown.pct = v.pct;
    syncDaily();
    checkDone();
    window.setInterval(tick, TICK_MS);

    /* رجوع التاب للظهور: منعدّش الفجوة اللي قضاها في الخلفية */
    document.addEventListener('visibilitychange', function () {
      var st = state();
      st.last = Date.now();
      save();
      if (document.visibilityState === 'visible') {
        var v2 = view();
        shown.min = v2.min; shown.pct = v2.pct;
        changed();
      }
    });
    window.addEventListener('pagehide', function () { var st = state(); st.last = Date.now(); save(); });
    window.addEventListener('freeze', function () { var st = state(); st.last = Date.now(); save(); });
    /* تاب تاني عدّل الوقت: نقرا الرقم الجديد بدل ما نكتب فوقه */
    window.addEventListener('storage', function (e) {
      if (!e || e.key !== K_TIME) return;
      T = null;
      var v3 = view();
      shown.min = v3.min; shown.pct = v3.pct;
      changed();
    });
    /* تغيير الهدف من شيت التقدم أو من شاشة الهدف */
    window.addEventListener('storage', function (e) {
      if (!e || (e.key !== K_GOAL && e.key !== K_ONB)) return;
      syncDaily();
      shown = { min: -1, pct: -1 };   /* نعيد الرسم حتى لو الأرقام زي ما هي */
      changed();
      checkDone();                     /* لو الهدف اتقلّل واحنا خالصين */
    });
  }

  /* إضافة ثواني من أي مصدر تاني (celebrate.addMinutes مثلًا) —
     بنكتب في hk_time_v1 بس، والباقي ميرور */
  function addSeconds(n) {
    var st = state();
    st.s = Math.max(0, (Number(st.s) || 0) + (Number(n) || 0));
    st.last = Date.now();
    T = st;
    save();
    syncDaily();
    shown = { min: -1, pct: -1 };
    changed();
    checkDone();
    return Math.floor(st.s);
  }

  /* API */
  var API = {
    tick: tick,
    addSeconds: addSeconds,
    minutes: minutes,
    seconds: sec,
    pct: function () { return pctOf(sec()); },
    left: function () { return leftOf(sec()); },
    goal: goal,
    view: view,
    cardSub: cardSub,
    reset: function () { T = fresh(); save(); syncDaily(); shown = { min: -1, pct: -1 }; changed(); },
    keys: { time: K_TIME, goal: K_GOAL, daily: K_DAILY, done: K_DONE }
  };
  window.HK_GOAL = API;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  return API;
})();
