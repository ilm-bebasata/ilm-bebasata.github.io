/* حكايات · hk-week-plan.js · Phase 7 — خطة أسبوعك (مولّد خطة دراسة)
   ملحوظة تسمية: hk-plan.js موجود أصلًا ومربوط (طبقة خطة passive بتعرض
   التقدّم والتاريخ المتوقع والشارات) — الملف ده جديد ومكمّل له: مولّد
   تفاعلي على طريقة Busuu: اختار أيام/أسبوع + دقايق/يوم + مستوى، يطلع لك
   أسبوع فيه قصة/قواعد/مراجعة/نطق/كتابة وهدف «أقدر…» للأسبوع.
   صفر ذنب: أيام الراحة جزء من الخطة، واللي فاتك تقدر تعلّمه في أي وقت.
   تعليم خانة النهاردة «خلصت» بيحسب في «مهام النهاردة» (hkQuests):
   قصة ← read، مراجعة ← review (نفس شكل مفتاح hk-quests بالظبط).
   قواعد/نطق/كتابة مالهمش علم مهمة خاص (match لعبة المطابقة نفسها)
   فمش بنزوّرها — موثّق في phase7-modules.md.
   ES5 · مستقل · localStorage بس (hk_week_plan_v1) · window.HKWeekPlan */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window
    : (typeof globalThis !== 'undefined' ? globalThis : this);
  if (root.HKWeekPlan && root.HKWeekPlan.__v >= 1) { return; }

  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LVAR = { A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط', B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان' };
  var K = 'hk_week_plan_v1';
  /* الأسبوع بيبدأ السبت زي hk-plan.js (weekIndex: 0 = السبت) */
  var DAY_AR = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  /* توزيع أيام الدراسة على الأسبوع (متباعدة على قد ما نقدر) */
  var DAY_PATTERNS = {
    1: [0], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 5],
    5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6]
  };
  var TYPES = {
    story:    { ar: 'قصة',          icon: '📖', quest: 'read',
                detail: 'اقرا قصة من مستواك — والاستماع ليها اختياري لو حابب 🎧' },
    grammar:  { ar: 'قواعد بالعربي', icon: '📐', quest: null,
                detail: 'كارت قواعد واحد + سؤال التحقق بتاعه' },
    review:   { ar: 'مراجعة كلمات',  icon: '🗂️', quest: 'review',
                detail: 'راجع كلماتك وأخطاءك المستحقة النهاردة' },
    speaking: { ar: 'نطق ومحادثة',   icon: '🎤', quest: null,
                detail: 'مثّل محادثة قصيرة، أو اسمع وقلّد (shadowing) لو حابب — اختياري 💛' },
    writing:  { ar: 'كتابة',         icon: '✍️', quest: null,
                detail: 'اكتب بنفسك عن موضوع مستواك، من غير ما تخاف من الغلط' }
  };
  /* هدف «أقدر…» أسبوعي لكل مستوى (أصلي، بيلف أسبوع ورا أسبوع) */
  var CAN_DO = {
    A1: ['أعرّف بنفسي وبعيلتي بجمل بسيطة', 'أطلب أكل وشرب وأسأل عن السعر',
         'أوصف يومي: بصحى إمتى وبعمل إيه', 'أقول إيه اللي بحبه وإيه اللي مش بحبه'],
    A2: ['أحكي اللي حصل امبارح بالماضي', 'أوصف خططي لآخر الأسبوع',
         'أقارن بين حاجتين وأختار', 'أطلب مساعدة وأشرح مشكلة بسيطة'],
    B1: ['أحكي قصة كاملة بترتيب أحداثها', 'أعبّر عن رأيي وأقول ليه',
         'أتعامل مع موقف سفر: حجز وسؤال واعتذار', 'أوصف تجربة غيّرت رأيي'],
    B2: ['أناقش موضوع جدلي بحجج متوازنة', 'أشرح سبب ونتيجة في موضوع معقد',
         'أحكي موقف افتراضي: لو كنت… كنت هـ…', 'ألخّص مقال وأعلّق عليه'],
    C1: ['أعبّر عن فروق دقيقة في المعنى بثقة', 'أكتب نص منظم بحجة واضحة',
         'أفهم تلميحات وسخرية خفيفة في الحوار', 'أعيد صياغة فكرة معقدة ببساطة'],
    C2: ['أقرا نص أدبي وأحلّل أسلوبه', 'أختار الكلمة الأدق لسياقها بالظبط',
         'أناقش موضوعًا متخصصًا من غير تردد', 'أكتب نقدًا قصيرًا متوازنًا']
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function clampInt(n, lo, hi, dflt) {
    n = Math.round(Number(n));
    if (!isFinite(n)) { return dflt; }
    return n < lo ? lo : (n > hi ? hi : n);
  }

  /* ---------- توليد الخطة (منطق نقي قابل للفحص) ----------
     قالب الجلسة حسب الدقايق، وبيلفّ الأنواع المساعدة يوم ورا يوم عشان
     الأسبوع كله يغطي المهارات الخمسة على قد ما الأيام والدقايق تسمح.
     مجموع دقايق خانات اليوم = دقايق اليوم بالظبط دايمًا. */
  function sessionSlots(minutes, dayOrder) {
    var alt = ['grammar', 'speaking', 'writing'];      /* بيلفّوا */
    var a1 = alt[dayOrder % 3], a2 = alt[(dayOrder + 1) % 3];
    var tpl;
    if (minutes <= 8)       { tpl = [[['story', 'review', 'speaking', 'grammar', 'writing'][dayOrder % 5], 1]]; }
    else if (minutes <= 14) { tpl = [['story', 3], ['review', 2]]; }
    else if (minutes <= 24) { tpl = [['story', 2], [a1, 1], ['review', 1]]; }
    else if (minutes <= 39) { tpl = [['story', 3], [a1, 2], ['review', 1], [a2, 1]]; }
    else                    { tpl = [['story', 4], [a1, 2], [a2, 2], ['review', 2]]; }
    var totalW = tpl.reduce(function (s, t) { return s + t[1]; }, 0);
    var used = 0;
    return tpl.map(function (t, i) {
      var m = (i === tpl.length - 1) ? minutes - used
        : Math.max(2, Math.round(minutes * t[1] / totalW));
      if (i < tpl.length - 1) { used += m; }
      return { type: t[0], minutes: m };
    });
  }
  function generate(opts) {
    opts = opts || {};
    var days = clampInt(opts.days, 1, 7, 3);
    var minutes = clampInt(opts.minutes, 5, 90, 20);
    var level = LEVELS.indexOf(opts.level) >= 0 ? opts.level : 'A1';
    var seed = clampInt(opts.seed, 0, 100000, 0);
    var study = DAY_PATTERNS[days], order = 0;
    var week = DAY_AR.map(function (name, di) {
      if (study.indexOf(di) < 0) {
        return { dayIndex: di, dayAr: name, rest: true, slots: [], minutes: 0 };
      }
      var slots = sessionSlots(minutes, order++);
      return { dayIndex: di, dayAr: name, rest: false, slots: slots, minutes: minutes };
    });
    var goals = CAN_DO[level];
    return {
      days: days, minutes: minutes, level: level, week: week,
      totalMinutes: days * minutes,
      canDo: goals[seed % goals.length]
    };
  }

  /* ---------- التخزين والتواريخ ---------- */
  function lsGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; }
    catch (e) { return d; }
  }
  var quotaWarned = false;
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); quotaWarned = false; return true; }
    catch (e) {
      /* Phase8 QA: فشل الحفظ مكانش بيبان — العلامة ترجع بصمت */
      if (!quotaWarned) {
        quotaWarned = true;
        if (typeof root.toast === 'function') {
          root.toast('مساحة الجهاز مليانة — خطتك مش بتتحفظ دلوقتي، فضّي شوية');
        }
      }
      return false;
    }
  }
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function dayKey(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function weekIndex(d) { return (d.getDay() + 1) % 7; } /* 0 = السبت */
  function weekStartKey(now) {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    d.setDate(d.getDate() - weekIndex(d));
    return dayKey(d);
  }
  function dateOfDayIndex(weekStart, di) {
    var a = weekStart.split('-');
    var d = new Date(+a[0], (+a[1] || 1) - 1, +a[2] || 1);
    d.setDate(d.getDate() + di);
    return d;
  }
  function curLevel() {
    try {
      /* Phase8 QA: قيمة جديدة تالفة مش بتحجب القديمة السليمة */
      var l = localStorage.getItem('hk_level_v1');
      if (LEVELS.indexOf(l) >= 0) { return l; }
      l = localStorage.getItem('hkLevel');
      if (LEVELS.indexOf(l) >= 0) { return l; }
    } catch (e) {}
    return 'A1';
  }

  function parseDay(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || ''));
    if (!m) { return null; }
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return (d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 &&
            d.getDate() === +m[3]) ? d : null;
  }
  function pruneDone(done, wsKey) {
    var keep = {}, i;
    for (i = 0; i < 7; i++) { keep[dayKey(dateOfDayIndex(wsKey, i))] = 1; }
    Object.keys(done).forEach(function (id) {
      if (!keep[String(id).split(':')[0]]) { delete done[id]; }
    });
    return done;
  }
  function loadState() {
    var st = lsGet(K, null);
    if (!st || typeof st !== 'object' || Array.isArray(st)) { return null; }
    st.days = clampInt(st.days, 1, 7, 3);
    st.minutes = clampInt(st.minutes, 5, 90, 20);
    if (LEVELS.indexOf(st.level) < 0) { st.level = 'A1'; }
    /* Phase8 QA ترحيل: done مصفوفة قديمة بتترحّل لخريطة بدل ما تضيع */
    if (Array.isArray(st.done)) {
      var migrated = {};
      st.done.forEach(function (id) { if (typeof id === 'string' && id) { migrated[id] = 1; } });
      st.done = migrated;
    }
    if (!st.done || typeof st.done !== 'object') { st.done = {}; }
    st.seed = clampInt(st.seed, 0, 100000, 0);
    var ws = weekStartKey(new Date());
    var stored = parseDay(st.weekStart);
    if (!stored) {
      /* weekStart تالف: بنصلحه للأسبوع الحالي وبنحفظ علاماته بس */
      st.weekStart = ws;
      st.done = pruneDone(st.done, ws);
      lsSet(K, st);
      return st;
    }
    var storedWs = weekStartKey(stored);
    if (storedWs > ws) {
      /* الساعة رجعت لورا: خطة الأسبوع المسجل بتفضل زي ما هي، مش بتتدمر */
      st.weekStart = storedWs;
      st.done = pruneDone(st.done, storedWs);
      return st;
    }
    if (storedWs < ws) {
      /* أسبوع جديد (أو أسابيع فاتت): نفس الإعدادات، علامات جديدة،
         والهدف بيتقدم بعدد الأسابيع اللي عدت — من غير أي لوم */
      var weeks = Math.max(1, Math.round(
        (parseDay(ws) - parseDay(storedWs)) / 604800000));
      st.weekStart = ws; st.done = {}; st.seed = (st.seed + weeks) % 100000;
      lsSet(K, st);
    } else {
      st.weekStart = ws;
      st.done = pruneDone(st.done, ws);
    }
    return st;
  }
  function saveState(st) { return lsSet(K, st); }

  /* ---------- ربط مهام النهاردة ----------
     hk-quests بيخزن hkQuests = {date:'Y-M-D' من غير أصفار, read, review, match}
     وبيعرض من HKQuests.render(). بنكتب بنفس الشكل وبنحافظ على باقي الأعلام. */
  function questDate() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }
  function creditQuest(type) {
    var flag = TYPES[type] && TYPES[type].quest;
    if (!flag) { return false; }
    var q = lsGet('hkQuests', {});
    var qDay = (q && typeof q === 'object' && !Array.isArray(q)) ? parseDay(q.date) : null;
    var todayD = parseDay(questDate());
    if (!qDay || qDay < todayD) {
      q = { date: questDate(), read: false, review: false, match: false };
    } /* تاريخ مستقبلي (ساعة رجعت) بيتحفظ زي ما هو */
    q.read = !!q.read; q.review = !!q.review; q.match = !!q.match;
    if (q[flag]) { return false; } /* محسوبة أصلًا */
    q[flag] = true;
    if (!lsSet('hkQuests', q)) { return false; } /* quota: مش بنتدعي نجاح */
    try { if (root.HKQuests && root.HKQuests.render) { root.HKQuests.render(); } } catch (e) {}
    return true;
  }

  /* ---------- الواجهة ---------- */
  var CSS =
    '#hkWeekPlan{position:fixed;inset:0;z-index:1260;background:rgba(24,32,38,.72);' +
    'display:flex;align-items:flex-end;justify-content:center}' +
    '#hkWeekPlan .hkwp-sheet{background:var(--ds-bg,#FFF8EF);color:var(--ds-ink,#22303A);' +
    'width:100%;max-width:680px;max-height:94vh;overflow-y:auto;border-radius:26px 26px 0 0;' +
    'padding:20px 18px calc(22px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}' +
    '#hkWeekPlan h2{margin:0 0 4px;font-size:23px}' +
    '#hkWeekPlan h3{margin:18px 0 8px;font-size:17px}' +
    '#hkWeekPlan .hkwp-sub{margin:0 0 10px;line-height:1.9;color:var(--ds-ink-2,#43555F)}' +
    '#hkWeekPlan .hkwp-head{display:flex;gap:12px;align-items:flex-start}' +
    '#hkWeekPlan .hkwp-x{margin-inline-start:auto;min-width:48px;min-height:48px;' +
    'border:2px solid var(--ds-border,#E3CDB2);background:var(--ds-raised,#fff);color:inherit;' +
    'border-radius:14px;font-size:19px;font-weight:900;cursor:pointer;flex:0 0 auto}' +
    '#hkWeekPlan .hkwp-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}' +
    '#hkWeekPlan .hkwp-chip{min-height:48px;min-width:52px;padding:10px 14px;border-radius:999px;' +
    'border:2px solid var(--ds-border,#F0E2D0);background:var(--ds-raised,#fff);color:inherit;' +
    'font-weight:900;font-size:15.5px;cursor:pointer}' +
    '#hkWeekPlan .hkwp-chip.on{background:#0FA3A3;border-color:#0B7C7C;color:#fff}' +
    '#hkWeekPlan .hkwp-main{width:100%;min-height:56px;border:0;border-bottom:5px solid #C24E12;' +
    'background:#F77F36;color:#fff;border-radius:18px;padding:14px 18px;font-weight:900;' +
    'font-size:18px;cursor:pointer;margin:10px 0}' +
    '#hkWeekPlan .hkwp-goal{background:#EAF7F5;border:2px solid #BFE6E2;border-radius:16px;' +
    'padding:12px 14px;line-height:1.9;margin:12px 0}' +
    '#hkWeekPlan .hkwp-day{background:var(--ds-raised,#fff);border:2px solid var(--ds-border,#F0E2D0);' +
    'border-radius:16px;padding:12px 14px;margin:8px 0}' +
    '#hkWeekPlan .hkwp-day.today{border-color:#0FA3A3}' +
    '#hkWeekPlan .hkwp-day.rest{opacity:.75}' +
    '#hkWeekPlan .hkwp-day h4{margin:0 0 6px;font-size:16px}' +
    '#hkWeekPlan .hkwp-slot{display:flex;gap:10px;align-items:center;width:100%;text-align:right;' +
    'min-height:52px;background:transparent;border:0;border-top:1px solid var(--ds-border,#F0E2D0);' +
    'padding:10px 2px;cursor:pointer;color:inherit;font:inherit}' +
    '#hkWeekPlan .hkwp-slot .tick{font-size:21px;flex:0 0 auto}' +
    '#hkWeekPlan .hkwp-slot .tx{flex:1;line-height:1.7}' +
    '#hkWeekPlan .hkwp-slot .tx small{display:block;color:var(--ds-ink-2,#647684)}' +
    '#hkWeekPlan .hkwp-slot.done .tx b{text-decoration:line-through;opacity:.7}' +
    '#hkWeekPlan .hkwp-min{font-weight:900;color:#0B7C7C;flex:0 0 auto}' +
    '#hkWeekPlan .hkwp-open{min-height:44px;border:2px solid #0B7C7C;background:transparent;' +
    'color:#0B7C7C;border-radius:12px;padding:8px 12px;font-weight:900;cursor:pointer;flex:0 0 auto}' +
    'body.hk-night #hkWeekPlan .hkwp-sheet,body.hkp-night #hkWeekPlan .hkwp-sheet' +
    '{background:#1D2A31;color:#FFF8EF}' +
    'body.hk-night #hkWeekPlan .hkwp-day,body.hkp-night #hkWeekPlan .hkwp-day,' +
    'body.hk-night #hkWeekPlan .hkwp-chip,body.hkp-night #hkWeekPlan .hkwp-chip,' +
    'body.hk-night #hkWeekPlan .hkwp-x,body.hkp-night #hkWeekPlan .hkwp-x' +
    '{background:#24363F;color:#FFF8EF;border-color:#3A4A52}' +
    'body.hk-night #hkWeekPlan .hkwp-goal,body.hkp-night #hkWeekPlan .hkwp-goal' +
    '{background:#17333A;border-color:#24525B}' +
    'body.hk-night #hkWeekPlan .hkwp-min,body.hkp-night #hkWeekPlan .hkwp-min,' +
    'body.hk-night #hkWeekPlan .hkwp-open,body.hkp-night #hkWeekPlan .hkwp-open{color:#7FD8D2}';

  var rootEl = null, draft = null, editing = false;

  function injectCss() {
    if (typeof document === 'undefined' || document.getElementById('hkwp-css')) { return; }
    var st = document.createElement('style');
    st.id = 'hkwp-css'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function close() { if (typeof window !== 'undefined' && window.HKA11Y && rootEl) { HKA11Y.release(rootEl); } if (rootEl) { rootEl.remove(); rootEl = null; } }

  function chipsHtml(attr, values, cur, labelFn) {
    return values.map(function (v) {
      return '<button type="button" class="hkwp-chip' + (v === cur ? ' on' : '') +
        '" data-' + attr + '="' + v + '" aria-pressed="' + (v === cur) + '">' +
        esc(labelFn(v)) + '</button>';
    }).join('');
  }
  function renderSetup(st) {
    draft = draft || {
      days: st ? st.days : 3, minutes: st ? st.minutes : 20,
      level: st ? st.level : curLevel()
    };
    var preview = generate({ days: draft.days, minutes: draft.minutes, level: draft.level, seed: st ? st.seed : 0 });
    rootEl.innerHTML =
      '<div class="hkwp-sheet" role="dialog" aria-modal="true" aria-label="خطة أسبوعك">' +
      '<div class="hkwp-head"><div><h2>🗓️ خطة أسبوعك</h2>' +
      '<p class="hkwp-sub">حكّاوي هيظبط لك أسبوع خفيف على قد وقتك — قصة وقواعد ومراجعة ' +
      'ونطق وكتابة، وأيام راحة من حقك. مفيش ذنب ومفيش ضغط، دي خطتك إنت 🦊</p></div>' +
      '<button type="button" class="hkwp-x" aria-label="إغلاق">✕</button></div>' +
      '<h3>كام يوم في الأسبوع؟</h3><div class="hkwp-row">' +
      chipsHtml('days', [2, 3, 4, 5, 6], draft.days, function (v) { return v + ' أيام'; }) + '</div>' +
      '<h3>كام دقيقة في اليوم؟</h3><div class="hkwp-row">' +
      chipsHtml('minutes', [10, 15, 20, 30, 45], draft.minutes, function (v) { return v + ' دقيقة'; }) + '</div>' +
      '<h3>مستواك؟</h3><div class="hkwp-row">' +
      chipsHtml('level', LEVELS, draft.level, function (v) { return v + ' ' + LVAR[v]; }) + '</div>' +
      '<div class="hkwp-goal">🎯 هدف الأسبوع ده: <b>أقدر ' + esc(preview.canDo) + '</b>' +
      '<br><small>' + preview.days + ' أيام × ' + preview.minutes + ' دقيقة = ' +
      preview.totalMinutes + ' دقيقة في الأسبوع كله. على مهلك، الاستمرار أهم من الكمية.</small></div>' +
      '<button type="button" class="hkwp-main">' + (st ? 'حدّث خطتي' : 'اعمل خطتي 🦊') + '</button>' +
      (st ? '<button type="button" class="hkwp-chip" data-back="1">رجوع لخطتي الحالية</button>' : '') +
      '</div>';
    bindSetup(st);
  }
  function bindSetup(st) {
    rootEl.querySelector('.hkwp-x').onclick = close;
    ['days', 'minutes', 'level'].forEach(function (attr) {
      Array.prototype.forEach.call(rootEl.querySelectorAll('[data-' + attr + ']'), function (b) {
        b.onclick = function () {
          var v = b.getAttribute('data-' + attr);
          draft[attr] = attr === 'level' ? v : +v;
          renderSetup(st);
        };
      });
    });
    var back = rootEl.querySelector('[data-back]');
    if (back) { back.onclick = function () { editing = false; draft = null; render(); }; }
    rootEl.querySelector('.hkwp-main').onclick = function () {
      var next = {
        v: 1, days: draft.days, minutes: draft.minutes, level: draft.level,
        weekStart: weekStartKey(new Date()),
        done: st ? st.done : {}, seed: st ? st.seed : 0
      };
      saveState(next);
      editing = false; draft = null;
      render();
    };
  }

  function openerFor(type) {
    /* أزرار «افتح» بتظهر بس لو الوحدة موجودة فعلًا — صفر روابط ميتة */
    if (type === 'grammar' && root.HKGrammarPro) { return function () { root.HKGrammarPro.open(); }; }
    if (type === 'speaking' && root.HKSpeaking) { return function () { root.HKSpeaking.open(); }; }
    if (type === 'speaking' && root.HKRoleplay) { return function () { root.HKRoleplay.open(); }; }
    if (type === 'writing' && root.HKWritingPro) { return function () { root.HKWritingPro.open(); }; }
    if (type === 'review' && root.HKExercisePro && root.HKExercisePro.openMistakes) {
      return function () { root.HKExercisePro.openMistakes(); };
    }
    return null;
  }
  function renderPlan(st) {
    var plan = generate({ days: st.days, minutes: st.minutes, level: st.level, seed: st.seed });
    var todayIdx = weekIndex(new Date());
    var todayK = dayKey(new Date());
    var doneCount = 0, slotCount = 0;
    var daysHtml = plan.week.map(function (d) {
      var dateK = dayKey(dateOfDayIndex(st.weekStart, d.dayIndex));
      var head = '<h4>' + esc(d.dayAr) + (d.dayIndex === todayIdx ? ' · النهاردة 🌞' : '') + '</h4>';
      if (d.rest) {
        return '<div class="hkwp-day rest' + (d.dayIndex === todayIdx ? ' today' : '') + '">' + head +
          '<div>🌙 يوم راحة — الراحة جزء من التعلم، مش كسل. حكّاوي نايم ومبسوط.</div></div>';
      }
      var slots = d.slots.map(function (s, si) {
        slotCount++;
        var id = dateK + ':' + si;
        var done = !!st.done[id];
        if (done) { doneCount++; }
        var t = TYPES[s.type];
        return '<div style="display:flex;align-items:center;gap:6px">' +
          '<button type="button" class="hkwp-slot' + (done ? ' done' : '') +
          '" data-slot="' + id + '" data-type="' + s.type + '" data-date="' + dateK +
          '" aria-pressed="' + done + '">' +
          '<span class="tick">' + (done ? '✅' : '⬜') + '</span>' +
          '<span class="tx"><b>' + t.icon + ' ' + esc(t.ar) + '</b>' +
          '<small>' + esc(t.detail) + '</small></span>' +
          '<span class="hkwp-min">' + s.minutes + ' د</span></button>' +
          (openerFor(s.type)
            ? '<button type="button" class="hkwp-open" data-open="' + s.type + '">افتح</button>' : '') +
          '</div>';
      }).join('');
      return '<div class="hkwp-day' + (d.dayIndex === todayIdx ? ' today' : '') + '">' + head + slots + '</div>';
    }).join('');
    var cheer = doneCount === 0 ? 'لسه بنبدأ على مهلنا 🦊'
      : doneCount >= slotCount ? 'الأسبوع كله خلص! برافو يا بطل 🎉'
      : 'خلصت ' + doneCount + ' من ' + slotCount + ' خانات — ماشي حلو أوي، كمّل على مهلك 🦊';
    rootEl.innerHTML =
      '<div class="hkwp-sheet" role="dialog" aria-modal="true" aria-label="خطة أسبوعك">' +
      '<div class="hkwp-head"><div><h2>🗓️ خطة أسبوعك</h2>' +
      '<p class="hkwp-sub">' + plan.days + ' أيام × ' + plan.minutes + ' دقيقة · مستوى ' +
      esc(plan.level) + ' ' + esc(LVAR[plan.level]) + ' · ' + esc(cheer) + '</p></div>' +
      '<button type="button" class="hkwp-x" aria-label="إغلاق">✕</button></div>' +
      '<div class="hkwp-goal">🎯 هدف الأسبوع: <b>أقدر ' + esc(plan.canDo) + '</b></div>' +
      daysHtml +
      '<p class="hkwp-sub">دوس على أي خانة لما تخلصها — خانات النهاردة (قصة/مراجعة) ' +
      'بتتحسب لوحدها في «مهام النهاردة». فاتتك خانة؟ علّمها لما تعملها، مفيش حاجة بتضيع.</p>' +
      '<button type="button" class="hkwp-main" data-edit="1">عدّل الخطة</button></div>';
    rootEl.querySelector('.hkwp-x').onclick = close;
    rootEl.querySelector('[data-edit]').onclick = function () {
      editing = true; draft = null; renderSetup(loadState());
    };
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-slot]'), function (b) {
      b.onclick = function () {
        var cur = loadState(); if (!cur) { return; }
        var id = b.getAttribute('data-slot');
        if (cur.done[id]) { delete cur.done[id]; }
        else {
          cur.done[id] = 1;
          /* مهام النهاردة يومية: بنحسب بس خانات النهاردة، وإلغاء العلامة
             مش بيلغي مهمة اتحسبت (الإنجاز حصل خلاص) */
          if (b.getAttribute('data-date') === todayK) { creditQuest(b.getAttribute('data-type')); }
        }
        saveState(cur);
        render();
      };
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-open]'), function (b) {
      b.onclick = function () {
        var fn = openerFor(b.getAttribute('data-open'));
        if (fn) { close(); fn(); }
      };
    });
  }
  function render() {
    if (!rootEl) { return; }
    var st = loadState();
    if (!st || editing) { renderSetup(st); } else { renderPlan(st); }
  }
  function open() {
    if (typeof document === 'undefined') { return; }
    injectCss(); close();
    editing = false; draft = null;
    rootEl = document.createElement('div');
    rootEl.id = 'hkWeekPlan'; rootEl.dir = 'rtl';
    document.body.appendChild(rootEl);
    if (typeof window !== 'undefined' && window.HKA11Y) { HKA11Y.trap(rootEl, { close: close }); } /* Phase8 a11y */
    rootEl.addEventListener('click', function (e) { if (e.target === rootEl) { close(); } });
    render();
  }

  root.HKWeekPlan = {
    __v: 1, open: open, close: close,
    generate: generate,           /* منطق نقي للفحص */
    state: loadState,
    creditQuest: creditQuest,     /* للفحص/إعادة الاستخدام */
    types: TYPES, canDo: CAN_DO, levels: LEVELS.slice(), key: K
  };
})();
