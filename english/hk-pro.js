/* ================================================================
   حكايات Pro · hk-pro.js
   طبقة إصلاح وتطوير: حماية صوت، أرقام متسقة، جلسة اليوم،
   قراءة مريحة، تشجيع بالماسكوت، نسخ احتياطي، عبارات محفوظة.
   ================================================================ */
(function () {
  'use strict';
  if (window.HKPro) return;

  var LS_STATS = 'hk_pro_stats_v1', LS_PREF = 'hk_pro_pref_v1', LS_PHRASES = 'hk_pro_phrases_v1';
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lsObj(k, d) { var v = ls(k, d); return (v && typeof v === 'object' && !Array.isArray(v)) ? v : d; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* ---------- 1) حماية الصوت: مصدر واحد بس في أي وقت ---------- */
  function stopReader() {
    try { if (window.R && R.playing && typeof stopPlay === 'function') stopPlay(); } catch (e) {}
  }
  function stopAllAudio(except) {
    try {
      var auds = document.querySelectorAll('audio');
      for (var i = 0; i < auds.length; i++) if (auds[i] !== except && !auds[i].paused) auds[i].pause();
    } catch (e) {}
  }
  // أي نطق جديد (كلمة/تمرين) يوقف صوت القصة الأول — ده كان سبب التداخل
  if (typeof window.speak === 'function' && !window.speak.__hkp) {
    var _speak = window.speak;
    window.speak = function () { stopReader(); stopAllAudio(); return _speak.apply(this, arguments); };
    window.speak.__hkp = 1;
  }
  // تشغيل أي ملف صوت يوقف الباقي ويوقف TTS القصة
  document.addEventListener('play', function (e) {
    if (e.target && e.target.tagName === 'AUDIO') {
      stopAllAudio(e.target);
      try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (err) {}
      stopReader();
    }
  }, true);
  // فتح نافذة كلمة/شيت أثناء القراءة يوقف الصوت
  var popObs = new MutationObserver(function () {
    if (!(window.R && R.playing)) return;
    var pop = document.querySelector('.word-pop.on,.sheet.on,.modal.on,[class*="popup"].on,#wordSheet.on');
    if (pop) stopReader();
  });
  try { popObs.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] }); } catch (e) {}
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { stopReader(); stopAllAudio(); }
  });

  /* ---------- 2) كارت «القصة اللي بعدها»: اختيارك يلغي أي انتقال ---------- */
  document.addEventListener('click', function (e) {
    var wrap = $('hkNextWrap');
    if (wrap && !wrap.contains(e.target)) wrap.remove();
  }, true);

  /* ---------- 3) أرقام متسقة: XP ونشاط الأسبوع من مصدر واحد ---------- */
  function activity() {
    var a = lsObj(LS_STATS, { days: {}, xpFloor: 0 });
    if (!a.days || typeof a.days !== 'object' || Array.isArray(a.days)) a.days = {};
    return a;
  }
  function touchDay(kind) {
    var a = activity(), t = today();
    if (!a.days[t] || typeof a.days[t] !== 'object' || Array.isArray(a.days[t])) a.days[t] = { stories: 0, words: 0, reviews: 0 };
    ['stories', 'words', 'reviews'].forEach(function (f) {
      a.days[t][f] = Math.max(0, Number(a.days[t][f]) || 0);
    });
    if (kind && a.days[t][kind] != null) a.days[t][kind] += 1;
    // ننضف أيام أقدم من 30 يوم (ترتيب رقمي: التواريخ مش مبطنة بصفر)
    var keys = Object.keys(a.days).sort(function (x, y) {
      var px = x.split('-').map(Number), py = y.split('-').map(Number);
      return (px[0] - py[0]) || (px[1] - py[1]) || (px[2] - py[2]);
    });
    while (keys.length > 30) delete a.days[keys.shift()];
    lsSet(LS_STATS, a);
    return a;
  }
  function reconcileXp() {
    try {
      var read = (window.S && S.read && typeof S.read === 'object')
        ? Object.keys(S.read).filter(function (k) { return S.read[k]; }).length : 0;
      var fun = lsObj('hk_fun_v1', {});
      var floor = read * 20;
      if ((Number(fun.xp) || 0) < floor) { fun.xp = floor; lsSet('hk_fun_v1', fun); }
      return Math.max(Number(fun.xp) || 0, floor);
    } catch (e) { return 0; }
  }
  function weekActivity() {
    var a = activity(), out = { stories: 0, words: 0, reviews: 0, activeDays: 0 };
    var now = new Date();
    for (var i = 0; i < 7; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      var day = a.days[k];
      if (day && typeof day === 'object' && !Array.isArray(day)) { out.stories += Math.max(0, Number(day.stories) || 0); out.words += Math.max(0, Number(day.words) || 0); out.reviews += Math.max(0, Number(day.reviews) || 0); out.activeDays++; }
    }
    return out;
  }
  // تسجيل إتمام القصص والكلمات تلقائيًا من تغيّر الحالة
  var lastRead = -1, lastWords = -1;
  setInterval(function () {
    try {
      if (!window.S) return;
      var r = Object.keys(S.read || {}).length, w = Object.keys(S.words || {}).length;
      if (lastRead >= 0 && r > lastRead) { touchDay('stories'); reconcileXp(); renderSession(); }
      if (lastWords >= 0 && w > lastWords) touchDay('words');
      lastRead = r; lastWords = w;
    } catch (e) {}
  }, 4000);

  /* ---------- 4) جلسة اليوم + تشجيع ---------- */
  var CHEERS = [
    'أهلاً بيك! قصة صغيرة النهاردة تعمل فرق كبير بكرة.',
    'خطوة صغيرة كل يوم أحسن من مجهود كبير مرة واحدة.',
    'إنت بتتقدم فعلاً، حتى لو التقدم هادي.',
    'يلا نكمل الحكاية؟ أنا متحمس أعرف اللي هيحصل!',
    'غلطت؟ عادي جدًا، الغلط جزء من التعلم. كمّل!'
  ];
  function dueCount() {
    try {
      if (window.SRS && typeof SRS.dueCards === 'function') return SRS.dueCards().length;
      var raw = ls('hk_srs_v1', null) || ls('hk_cards_v1', null);
      if (raw && raw.cards && typeof raw.cards === 'object') {
        /* Phase8 QA: تاريخ محلي مش UTC — مستحق النهاردة كان بيظهر بعد الفجر بساعتين */
        var nowD = new Date();
        var t = nowD.getFullYear() + '-' + ('0' + (nowD.getMonth() + 1)).slice(-2) +
                '-' + ('0' + nowD.getDate()).slice(-2), n = 0;
        for (var k in raw.cards) { var c = raw.cards[k]; if (!c || !c.due || c.due <= t) n++; }
        return n;
      }
    } catch (e) {}
    return 0;
  }
  function nextStory() {
    try {
      var list = (window.STORIES || []).filter(function (s) { return s && s.id && !s.imported && !s.isBook; });
      for (var i = 0; i < list.length; i++) if (!(S.read && S.read[list[i].id])) return list[i];
    } catch (e) {}
    return null;
  }
  function renderSession() {
    var host = $('s-path') || $('s-home');
    if (!host) return;
    var box = $('hkpSession');
    if (!box) {
      box = document.createElement('div');
      box.id = 'hkpSession'; box.className = 'hkp-session'; box.dir = 'rtl';
      host.insertBefore(box, host.children[1] || null);
    }
    var xp = reconcileXp(), due = dueCount(), wk = weekActivity(), ns = nextStory();
    var cheer = CHEERS[new Date().getDate() % CHEERS.length];
    box.innerHTML =
      '<div class="hkp-bubble" style="margin-top:0"><img src="brand/mascot-welcome.svg" alt="" onerror="this.src=\'mascot/fox-happy.svg\'">' +
      '<p><b>جلسة النهاردة</b><br>' + cheer + '</p></div>' +
      '<div class="hkp-row">' +
      '<span class="hkp-chip">⭐ ' + xp + ' XP</span>' +
      '<span class="hkp-chip">🃏 ' + due + ' كلمة للمراجعة</span>' +
      '<span class="hkp-chip">📅 نشاط الأسبوع: ' + wk.activeDays + ' يوم</span>' +
      '</div>' +
      '<div class="hkp-row" style="margin-top:12px">' +
      (due ? '<button class="hkp-cta" id="hkpDue">راجع كلماتك الأول</button>' : '') +
      (ns ? '<button class="hkp-cta" id="hkpNext">كمّل: ' + esc(ns.titleAr || ns.title) + '</button>' : '') +
      '<button class="hkp-tool" id="hkpPlace">اختبار تحديد المستوى</button>' +
      '</div>' +
      '<div class="hkp-tools">' +
      '<button class="hkp-tool" data-hkp="font">حجم الخط</button>' +
      '<button class="hkp-tool" data-hkp="night">وضع ليلي</button>' +
      '<button class="hkp-tool" data-hkp="focus">وضع تركيز</button>' +
      '<button class="hkp-tool" data-hkp="export">نسخة احتياطية</button>' +
      '<button class="hkp-tool" data-hkp="import">استرجاع</button>' +
      '</div>' +
      '<p style="font-size:13px;opacity:.75;margin:6px 0 0">عايز نسخة ورقية للطباعة؟ حزمة A1 الكاملة (430 كلمة + تمارين + قصة) بـ25 جنيه على متجر علم ببساطة — والتطبيق نفسه مجاني بالكامل. ' +
      '<a href="https://store-7b37b12b.basata.shop/p/hkayat-hzma-mstwa-a1-klmat-tmaryn-qsa" target="_blank" rel="noopener">شوف الحزمة</a> · ' +
      '<a href="https://store-7b37b12b.basata.shop/p/hkayat-a1-free-sample" target="_blank" rel="noopener">عينة مجانية</a></p>';
    var b;
    if ((b = $('hkpDue'))) b.onclick = function () { touchDay('reviews'); if (typeof startCards === 'function') startCards(); };
    if ((b = $('hkpNext')) && ns) b.onclick = function () { if (typeof openStory === 'function') openStory(ns.id); };
    if ((b = $('hkpPlace'))) b.onclick = function () {
      if (window.HKPlacementPro) {
        var el = document.createElement('div'); el.id = 'hkpPlacement'; document.body.appendChild(el);
        HKPlacementPro.render(el, { dailyMinutes: 20, mascotHTML: '<img src="brand/mascot-welcome.svg" alt="" style="width:64px" onerror="this.src=\'mascot/fox-happy.svg\'">',
          onComplete: function (result) {
            try { if (result && result.level) localStorage.setItem('hk_level_v1', result.level); } catch (e) {}
            if (typeof toast === 'function') toast('مستواك: ' + (result && result.level) + ' — يلا نبدأ من هناك 🦊');
            setTimeout(function () {
              /* لو المستخدم بدأ إعادة الاختبار في المهلة دي، منشيلش الشاشة من تحته */
              if (!el.querySelector('#hkppStart') && !el.querySelector('.opt')) el.remove();
              renderSession(); if (typeof renderPath === 'function') renderPath();
            }, 2500);
          } });
        el.scrollIntoView();
      } else if (window.HKLevelTest && HKLevelTest.open) HKLevelTest.open('test');
    };
    box.querySelectorAll('[data-hkp]').forEach(function (btn) {
      btn.onclick = function () { prefAction(btn.getAttribute('data-hkp')); };
    });
  }

  /* ---------- 5) تفضيلات قراءة مريحة ---------- */
  function pref() { var p = lsObj(LS_PREF, { font: 0, night: false, focus: false }); p.font = [0, 1, 2].indexOf(p.font) >= 0 ? p.font : 0; return p; }
  function applyPref() {
    var p = pref();
    document.body.classList.toggle('hkp-font-lg', p.font === 1);
    document.body.classList.toggle('hkp-font-xl', p.font === 2);
    document.body.classList.toggle('hkp-night', !!p.night);
    document.body.classList.toggle('hkp-focus', !!p.focus);
  }
  function prefAction(kind) {
    var p = pref();
    if (kind === 'font') p.font = (p.font + 1) % 3;
    if (kind === 'night') p.night = !p.night;
    if (kind === 'focus') p.focus = !p.focus;
    if (kind === 'export') return exportProgress();
    if (kind === 'import') return importProgress();
    lsSet(LS_PREF, p); applyPref();
  }

  /* ---------- 6) نسخ احتياطي للتقدم (من غير حساب) ---------- */
  /* Phase7 QA: مسودات الكتابة (hkWriting_) وكلمات النقاط (hkCollected)
     والقصص الخالصة (hkDone) والقواعد (hkGrammarDone) واسم المتعلم مكانتش
     داخلة النسخة لأنها مش بتبدأ بـhk_ — النسخة كانت ناقصة بصمت. */
  /* Phase8 QA: طابور الأخطاء والمستوى القديم وتاريخ المستوى والمهام والنشاط
     القديم كانوا برّه النسخة برضه لأنهم مش بيبدأوا بـhk_ */
  var BACKUP_EXACT = { hkCollected: 1, hkDone: 1, hkGrammarDone: 1, hkLearnerName: 1,
                       hkAccent: 1, hkRateOverride: 1, hkRateOverrideByLevel: 1,
                       hkMistakesV1: 1, hkLevel: 1, hkPlacementHistory: 1,
                       hkQuests: 1, hkActivity: 1 };
  function isBackupKey(k) {
    return !!k && (k.indexOf('hk_') === 0 || k.indexOf('ilm_') === 0 ||
                   k.indexOf('hkWriting_') === 0 || k.indexOf('hkExProd_') === 0 ||
                   BACKUP_EXACT[k] === 1);
  }
  function exportProgress() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (isBackupKey(k)) data[k] = localStorage.getItem(k);
    }
    var blob = new Blob([JSON.stringify({ app: 'hekayat', v: 1, date: new Date().toISOString(), data: data }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'hekayat-progress.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    if (typeof toast === 'function') toast('اتنزّلت نسخة تقدمك ✓');
  }
  function importProgress() {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'application/json';
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var rd = new FileReader();
      rd.onload = function () {
        try {
          var o = JSON.parse(rd.result);
          if (!o || o.app !== 'hekayat' || !o.data || typeof o.data !== 'object' || Array.isArray(o.data)) throw new Error('bad');
          /* Phase8 QA: نسخة مستقبلية (v أعلى من اللي نفهمه) بتترفض بدل تطبيق جزئي;
             النسخ القديمة من غير v لسه مقبولة */
          if (o.v != null && !(Number(o.v) >= 0 && Number(o.v) <= 1)) throw new Error('bad');
          var keys = Object.keys(o.data);
          if (!keys.length || keys.length > 500) throw new Error('bad');
          var total = 0;
          keys.forEach(function (k) {
            if (!isBackupKey(k) || typeof o.data[k] !== 'string' || o.data[k].length > 2000000) throw new Error('bad');
            total += o.data[k].length;
            /* قيمة شكلها JSON لازم تكون JSON سليم، عشان ملف تالف
               ميبوّظش التقدم الحالي (قيم نصية عادية زي المسودات مسموحة) */
            var v = o.data[k].trim();
            if (v.charAt(0) === '{' || v.charAt(0) === '[') JSON.parse(v);
          });
          if (total > 8000000) throw new Error('bad');
          /* Phase7 QA: لو المساحة خلصت في النص، الاستيراد كان بيبقى جزئي
             والرسالة بتقول «مش نسخة حكايات» — دلوقتي بنرجّع القيم القديمة
             زي ما كانت ونقول السبب الحقيقي. */
          var prev = {};
          keys.forEach(function (k) { prev[k] = localStorage.getItem(k); });
          try {
            keys.forEach(function (k) { localStorage.setItem(k, o.data[k]); });
          } catch (qe) {
            /* نمسح الأول عشان نحرّر مساحة، بعدين نرجّع القديم — حجمه كان
               داخل قبل الاستيراد فهيدخل تاني حتى لو المساحة على القد */
            keys.forEach(function (k) { try { localStorage.removeItem(k); } catch (e2) {} });
            keys.forEach(function (k) {
              if (prev[k] != null) { try { localStorage.setItem(k, prev[k]); } catch (e2) {} }
            });
            throw new Error('quota');
          }
          if (typeof toast === 'function') toast('رجع تقدمك ✓ هنعيد التحميل');
          setTimeout(function () { location.reload(); }, 800);
        } catch (e) {
          if (typeof toast === 'function') toast(e && e.message === 'quota'
            ? 'مساحة الجهاز مليانة — فضّي شوية وحاول تاني، تقدمك الحالي زي ما هو'
            : 'الملف ده مش نسخة حكايات — جرّب ملف النسخة الاحتياطية اللي نزّلته من حكايات');
        }
      };
      rd.readAsText(f);
    };
    inp.click();
  }

  /* ---------- 7) حفظ عبارات (مش كلمات بس) ---------- */
  function savePhrase(text, ar) {
    if (!text) return ls(LS_PHRASES, []);
    var list = ls(LS_PHRASES, []);
    if (!Array.isArray(list)) list = [];
    list = list.filter(function (p) { return p && typeof p === 'object' && p.en; });
    if (!list.some(function (p) { return p.en === text; })) list.unshift({ en: text, ar: ar || '', ts: Date.now() });
    var savedOk = lsSet(LS_PHRASES, list.slice(0, 500));
    if (typeof toast === 'function') toast(savedOk
      ? 'اتحفظت العبارة ✓'
      : 'مساحة الجهاز مليانة — العبارة مش هتتحفظ، فضّي شوية وحاول تاني');
    return list;
  }

  /* ---------- 8) لحظة توقّع تفاعلية في القارئ ---------- */
  function predictCard() {
    var reader = $('s-read'); if (!reader || $('hkpPredict')) return;
    var card = document.createElement('div');
    card.id = 'hkpPredict'; card.className = 'hkp-predict'; card.dir = 'rtl';
    card.innerHTML = '<b>🤔 تفتكر هيحصل إيه؟</b><p style="margin:6px 0">قبل ما تكمّل، خمّن نهاية الفصل… وبعدين شوف توقعك صح ولا لأ!</p>' +
      '<button class="hkp-tool">نهاية سعيدة</button><button class="hkp-tool">مفاجأة</button><button class="hkp-tool">مشكلة جديدة</button>' +
      '<p class="hkp-predict-msg" style="margin:8px 0 0" aria-live="polite" aria-atomic="true"></p>';
    card.querySelectorAll('button').forEach(function (btn) {
      btn.onclick = function () {
        card.querySelector('.hkp-predict-msg').textContent = 'توقع جميل! كمّل القراءة وشوف الحكاية هتوديك لفين 🦊';
      };
    });
    reader.appendChild(card);
  }
  setInterval(function () {
    var r = $('s-read');
    if (r && r.classList.contains('on')) predictCard();
    var p = $('hkpPredict');
    if (p && r && !r.classList.contains('on')) p.remove();
  }, 3000);

  /* ---------- تشغيل ---------- */
  function init() { applyPref(); reconcileXp(); touchDay(null); renderSession(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 600); });
  else setTimeout(init, 600);
  setInterval(renderSession, 30000);

  window.HKPro = {
    renderSession: renderSession, reconcileXp: reconcileXp, weekActivity: weekActivity,
    savePhrase: savePhrase, phrases: function () { return ls(LS_PHRASES, []); },
    exportProgress: exportProgress, importProgress: importProgress, stopReader: stopReader
  };
})();

/* ============================================================
   Phase7 QA (جولة مستقلة تانية):
   1) رابط عميق #story=<id> بيفتح القصة الصح (كان مفيش hash routing أصلًا،
      فأي رابط مشاركة كان بيفتح الرئيسية). بيستنى بيانات القصص وopenStory،
      وبيعدي على نفس مسار الفتح العادي (غلاف + تحميل نص المستوى عند الحاجة).
      هاش الدخول (access_token) مش بيطابق النمط فمش بيتلمس.
   2) أزرار أيقونة بس (‹ ✕) من غير اسم لقارئ الشاشة بتاخد aria-label.
      index.html مش بيتحرر هنا، فالإصلاح وقت التشغيل وبيتكرر مع أي رسم جديد.
   ============================================================ */
(function () {
  'use strict';
  if (typeof window === 'undefined' || window.__HK_P7) return;
  window.__HK_P7 = 1;

  function storyIdFromHash() {
    try {
      var h = String((window.location && window.location.hash) || '');
      var m = h.match(/^#\/?story[=\/]([A-Za-z0-9_-]+)$/);
      return m ? decodeURIComponent(m[1]) : null;
    } catch (e) { return null; }
  }
  var openedFor = null, tries = 0;
  function tryOpenDeepLink() {
    var id = storyIdFromHash();
    if (!id || id === openedFor) return;
    var arr = window.STORIES, found = false, i;
    if (arr && arr.length) {
      for (i = 0; i < arr.length; i++) { if (arr[i] && arr[i].id === id) { found = true; break; } }
    }
    if (found && typeof window.openStory === 'function') {
      openedFor = id;
      try { window.openStory(id); } catch (e) {}
      return;
    }
    if (++tries < 80) setTimeout(tryOpenDeepLink, 250); /* لحد ~20 ثانية تحميل */
  }
  try {
    window.addEventListener('hashchange', function () { tries = 0; tryOpenDeepLink(); });
  } catch (e) {}
  tryOpenDeepLink();

  var SYMBOL_LABELS = { '‹': 'رجوع', '›': 'التالي', '✕': 'إغلاق', '×': 'إغلاق',
                        '←': 'رجوع', '→': 'التالي', '⏮': 'السابق', '⏭': 'التالي' };
  function labelSymbolButtons() {
    try {
      var btns = document.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (b.getAttribute && b.getAttribute('aria-label')) continue;
        var t = String(b.textContent || '').replace(/\s+/g, '');
        if (SYMBOL_LABELS[t]) b.setAttribute('aria-label', SYMBOL_LABELS[t]);
      }
    } catch (e) {}
  }
  labelSymbolButtons();
  try {
    if (typeof MutationObserver === 'function' && document.body) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return; pending = true;
        setTimeout(function () { pending = false; labelSymbolButtons(); }, 400);
      }).observe(document.body, { childList: true, subtree: true });
    }
  } catch (e) {}
})();
