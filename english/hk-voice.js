/* حكايات · صوت دافئ شبه بشري (Phase 2 + صقل Phase 6)
   اختيار أفضل صوت طبيعي متاح على الجهاز، سرعة حسب المستوى
   (A1 0.78× … C2 1.10×) واختيار المستخدم محفوظ لكل مستوى لوحده،
   وقفات بين الجمل ووقفة أطول عند نهاية الفصل، نبرة وصوت ثابتين
   لكل شخصية حوار (نفس الاسم = نفس النبرة في كل القصص)،
   شريط تحكم في وضع الاستماع فقط، وبديل بصري لو مفيش صوت.
   مصدر صوت واحد دايمًا (إصلاح Phase 1 مع hk-pro.js محفوظ). */
(function () {
  'use strict';
  if (window.HKVoice) return;
  var synth = window.speechSynthesis || null;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function toastAr(msg) { if (typeof toast === 'function') toast(msg); }

  /* ---------- اختيار الصوت ---------- */
  function score(v, accent) {
    var n = (v.name || '').toLowerCase(), s = 0;
    if (/natural|neural|premium|enhanced/.test(n)) s += 50;
    if (/google/.test(n)) s += 30;
    if (/microsoft.*(aria|jenny|guy|sonia|ryan)/.test(n)) s += 35;
    if (/samantha|karen|daniel|serena|moira/.test(n)) s += 25;
    if (v.lang && v.lang.replace('_', '-').toLowerCase() === accent.toLowerCase()) s += 20;
    else if (/^en/i.test(v.lang || '')) s += 5;
    if (/espeak|festival|robot/.test(n)) s -= 40;
    return s;
  }
  /* أفضل الأصوات الإنجليزية مرتبة بثبات (النقاط ثم الاسم) عشان
     توزيع الأصوات على الشخصيات يفضل هو هو كل مرة على نفس الجهاز */
  function voicePool(accent) {
    if (!synth) return [];
    var vs = (synth.getVoices() || []).filter(function (v) { return /^en/i.test(v.lang || ''); });
    var seen = {}, uniq = [];
    vs.forEach(function (v) {
      var k = (v.name || '') + '|' + (v.lang || '');
      if (!seen[k]) { seen[k] = 1; uniq.push(v); }
    });
    uniq.sort(function (a, b) {
      var d = score(b, accent) - score(a, accent);
      if (d) return d;
      return String(a.name || '') < String(b.name || '') ? -1 : 1;
    });
    if (!uniq.length) return uniq;
    var floor = score(uniq[0], accent) - 35; /* أصوات قريبة في الجودة بس */
    return uniq.filter(function (v) { return score(v, accent) >= floor; }).slice(0, 4);
  }
  function bestVoice(accent) {
    var pool = voicePool(accent || 'en-US');
    return pool.length ? pool[0] : null;
  }
  function applyVoices() {
    try {
      window.voiceUS = bestVoice('en-US') || window.voiceUS;
      window.voiceGB = bestVoice('en-GB') || window.voiceGB;
      /* لو المستخدم مختارش صوت بنفسه من القائمة، خلي النطق العام
         (كلمات وتمارين) يستخدم أفضل صوت طبيعي بدل أول صوت يقابله */
      if (!lsGet('hk_voice_v1')) {
        var acc = lsGet('hkAccent') || 'en-US';
        window.chosenVoice = bestVoice(acc) || window.chosenVoice;
      }
    } catch (e) {}
  }
  if (synth) { applyVoices(); synth.addEventListener && synth.addEventListener('voiceschanged', applyVoices); }

  /* ---------- نبرة وصوت ثابتين لكل شخصية ---------- */
  var NARRATORS = { '': 1, narrator: 1, narration: 1, storyteller: 1, 'الراوي': 1, 'راوي': 1 };
  function normalizeSpeaker(sp) {
    return String(sp == null ? '' : sp).toLowerCase().trim()
      .replace(/[\u2018\u2019'"]/g, '')
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function isNarrator(sp) { return !!NARRATORS[normalizeSpeaker(sp)]; }
  /* هاش حتمي FNV-1a: نفس الاسم بعد التطبيع = نفس الرقم دايمًا،
     في أي قصة وأي جلسة (Sara و« sara » وSARA شخصية واحدة) */
  function hashName(sp) {
    var s = normalizeSpeaker(sp), h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  /* إزاحات نبرة من غير صفر: الحوار دايمًا مميز عن الراوي (1.00) */
  var PITCH_OFFSETS = [-0.14, -0.10, -0.07, -0.04, 0.04, 0.07, 0.10, 0.14, 0.18];
  function pitchFor(sp) {
    if (isNarrator(sp)) return 1;
    return Math.round((1 + PITCH_OFFSETS[hashName(sp) % PITCH_OFFSETS.length]) * 100) / 100;
  }
  /* الراوي ياخد أفضل صوت، وكل شخصية تاخد صوتًا ثابتًا من باقي
     الأصوات الجيدة لو متاحة؛ لو صوت واحد بس، النبرة هي اللي تفرّق */
  function voiceFor(sp, accent) {
    accent = accent || lsGet('hkAccent') || 'en-US';
    var pool = voicePool(accent);
    if (!pool.length) return accent === 'en-GB' ? (window.voiceGB || null) : (window.voiceUS || null);
    if (isNarrator(sp) || pool.length === 1) return pool[0];
    return pool[1 + (hashName(sp) % (pool.length - 1))];
  }

  /* ---------- السرعة والوقفات حسب المستوى ---------- */
  var LEVEL_RATE = { A1: 0.78, A2: 0.85, B1: 0.92, B2: 1.0, C1: 1.05, C2: 1.1 };
  var LEVEL_PAUSE = { A1: 650, A2: 540, B1: 450, B2: 380, C1: 320, C2: 280 };
  /* وقفة نهاية الفصل أطول بوضوح من وقفة الجملة في كل مستوى:
     نفَس قبل ما الفصل اللي بعده يظهر */
  var CHAPTER_PAUSE = { A1: 1900, A2: 1700, B1: 1500, B2: 1350, C1: 1200, C2: 1100 };
  var OVERRIDE_KEY = 'hkRateOverrideByLevel';
  var LEGACY_KEY = 'hkRateOverride'; /* مرآة للمستوى الحالي: وحدات تانية بتقراها */
  function validLevel(lv) { return LEVEL_RATE[lv] ? lv : null; }
  function curLevel() {
    /* Phase8 QA: الجديد hk_level_v1 قبل القديم hkLevel، وكل مرشح بيتحقق لوحده */
    var cands = [(window.R && R.story && R.story.level), lsGet('hk_level_v1'), lsGet('hkLevel')];
    for (var i = 0; i < cands.length; i++) {
      var v = validLevel(String(cands[i] || '').toUpperCase());
      if (v) return v;
    }
    return 'A1';
  }
  function overrides() {
    try {
      var o = JSON.parse(lsGet(OVERRIDE_KEY) || 'null');
      return (o && typeof o === 'object' && !Array.isArray(o)) ? o : {};
    } catch (e) { return {}; }
  }
  function validRate(r) { r = parseFloat(r); return (r >= 0.5 && r <= 1.5) ? r : 0; }
  /* ترحيل الاختيار القديم العام: يبقى اختيار المستوى الحالي بس،
     وباقي المستويات ترجع لسرعتها الافتراضية من هنا ورايح */
  (function migrateLegacy() {
    var legacy = validRate(lsGet(LEGACY_KEY) || '');
    if (legacy && !Object.keys(overrides()).length) {
      var o = {}; o[curLevel()] = legacy;
      lsSet(OVERRIDE_KEY, JSON.stringify(o));
    }
  })();
  function rateFor(level) {
    level = validLevel(level) || curLevel();
    var ov = validRate(overrides()[level]);
    return ov || LEVEL_RATE[level]; /* اختيار المستخدم للمستوى ده يكسب */
  }
  function levelRate() { return rateFor(curLevel()); }
  function hasOverride(level) { return !!validRate(overrides()[validLevel(level) || curLevel()]); }
  /* المرآة القديمة تعكس دايمًا اختيار المستوى الحالي، عشان
     المحادثة والنطق والتمارين (بيقروا hkRateOverride) يفضلوا صح */
  var mirroredLevel = null;
  function syncLegacy() {
    var lv = curLevel();
    if (lv === mirroredLevel) return;
    mirroredLevel = lv;
    var ov = validRate(overrides()[lv]);
    if (ov) lsSet(LEGACY_KEY, String(ov)); else lsDel(LEGACY_KEY);
  }
  function setRateOverride(level, rate) {
    level = validLevel(level) || curLevel();
    var o = overrides(), r = validRate(rate);
    if (r) o[level] = r; else delete o[level];
    lsSet(OVERRIDE_KEY, JSON.stringify(o));
    mirroredLevel = null; syncLegacy();
    return rateFor(level);
  }
  function pauseFor(level) { return LEVEL_PAUSE[validLevel(level) || curLevel()] || 420; }
  function chapterPauseFor(level) { return CHAPTER_PAUSE[validLevel(level) || curLevel()] || 1400; }
  /* دورة سرعات فيها افتراضي المستوى نفسه: الوصول له يمسح الاختيار
     ويرجع للافتراضي، من غير ما تحتاج ضغطة مزدوجة على الموبايل */
  function cycleSpeed() {
    var lv = curLevel(), def = LEVEL_RATE[lv], cur = levelRate();
    var steps = [0.7, 0.85, 1, 1.15, def].filter(function (v, i, a) {
      return a.indexOf(v) === i;
    }).sort(function (a, b) { return a - b; });
    var nxt = steps[0];
    for (var i = 0; i < steps.length; i++) if (steps[i] > cur + 0.005) { nxt = steps[i]; break; }
    if (Math.abs(nxt - def) < 0.005) {
      setRateOverride(lv, null);
      toastAr('سرعة ' + lv + ' رجعت للافتراضي ' + def.toFixed(2) + '× 🦊');
    } else {
      setRateOverride(lv, nxt);
      toastAr('سرعة ' + lv + ' بقت ' + nxt.toFixed(2) + '× — محفوظة للمستوى ده بس');
    }
    refreshLabels();
    /* لو الصوت شغال، أعد الجملة الحالية بالسرعة الجديدة فورًا */
    if (window.R && R.playing && R.story && typeof window.speakSentence === 'function') {
      window.speakSentence(R.sent || 0);
    }
    return levelRate();
  }
  function speedLabel() {
    var lv = curLevel();
    return 'سرعة ' + lv + ': ' + levelRate().toFixed(2) + '×' + (hasOverride(lv) ? ' (اختيارك)' : '');
  }

  /* مصدر صوت واحد: أي نطق من هنا يوقف ملفات الصوت الشغالة،
     وhk-pro بيوقف القارئ عند أي نطق كلمة/تمرين أو ملف صوت */
  function stopAudios() {
    try {
      var auds = document.querySelectorAll('audio');
      for (var i = 0; i < auds.length; i++) if (!auds[i].paused) auds[i].pause();
    } catch (e) {}
  }

  /* ---------- نطق الجملة: مزامنة كلمات + وقفات + شخصيات ---------- */
  var origSentence = null;
  var playGen = 0;      /* يبطل مؤقتات جملة اتلغت أو اتخطت */
  var currentU = null;  /* يبطل onend/onerror لنطق اتلغى بالتنقل */
  function install() {
    if (typeof window.speakSentence !== 'function' || window.speakSentence.__hkVoice) return;
    origSentence = window.speakSentence;
    var wrapped = function (i) {
      var st = window.R && R.story;
      /* من غير speechSynthesis: الأصلي بيمشي بالتظليل والتوقيت */
      if (!st || !supported || typeof wordsOf !== 'function') return origSentence(i);
      var ch = st.chapters[R.ch];
      if (!ch) return origSentence(i);
      if (i >= ch.sentences.length) { stopPlay(); onChapterFinished(); return; }
      var gen = ++playGen;
      R.sent = i;
      var meta = ch.sentences[i], sen = meta.en;
      var words;
      try { words = wordsOf(i); } catch (e) { return origSentence(i); }
      var accent = lsGet('hkAccent') || 'en-US';
      var u = new SpeechSynthesisUtterance(sen);
      u.lang = accent;
      u.voice = voiceFor(meta.sp, accent);
      u.rate = levelRate();
      u.pitch = pitchFor(meta.sp);
      currentU = u;
      var usedB = false;
      u.onboundary = function (e) {
        if (u !== currentU) return;
        if (e.name && e.name !== 'word') return;
        usedB = true; if (typeof clearTimers === 'function') clearTimers();
        var ci = e.charIndex || 0, idx = 0;
        for (var k = 0; k < words.length; k++) if (words[k].start <= ci) idx = k;
        setActive(words, idx);
      };
      u.onstart = function () {
        if (u !== currentU) return;
        if (!usedB && typeof runTimers === 'function') runTimers(words, i);
      };
      u.onend = function () {
        if (u !== currentU) return; /* نطق اتلغى بالتنقل: متكملش من وراه */
        if (typeof clearTimers === 'function') clearTimers();
        if (!R.playing) return;
        var isLast = i >= ch.sentences.length - 1;
        var pause = isLast ? chapterPauseFor()
          : (/[.!?…]["”']?$/.test(sen) ? pauseFor() : Math.round(pauseFor() * 0.55));
        setTimeout(function () {
          if (R.playing && gen === playGen) wrapped(i + 1);
        }, pause);
      };
      u.onerror = function (e) {
        if (u !== currentU) return;
        if (e && (e.error === 'canceled' || e.error === 'interrupted')) return;
        if (typeof clearTimers === 'function') clearTimers();
        if (R.playing) { stopPlay(); toastAr('الصوت وقف — دوس تشغيل وكمّل من نفس الجملة 🦊'); }
      };
      stopAudios();
      try { synth.cancel(); } catch (e) {}
      /* cancel وبعدها speak في نفس اللحظة بتلغي الكلام في كروم */
      setTimeout(function () {
        if (gen !== playGen || !R.playing) return;
        try { synth.speak(u); } catch (e) {}
      }, 40);
      refreshLabels();
    };
    wrapped.__hkVoice = 1;
    window.speakSentence = wrapped;
  }

  /* ---------- إعادة الجملة / إعادة بطيئة ---------- */
  var replayU = null;
  function replay(rateMul) {
    var st = window.R && R.story;
    if (!st) { toastAr('افتح قصة الأول 🦊'); return; }
    if (!supported) {
      /* بديل بصري: التظليل يمشي على الكلمات بالتوقيت */
      toastAr('الصوت مش متاح على المتصفح ده — هنمشي على الكلمات بالتوقيت 👀');
      R.playing = true;
      var pb = document.getElementById('rPlay');
      if (pb) pb.textContent = '⏸ وقف';
      if (typeof window.speakSentence === 'function') window.speakSentence(R.sent || 0);
      refreshLabels();
      return;
    }
    if (typeof stopPlay === 'function') stopPlay();
    var meta = st.chapters[R.ch].sentences[R.sent || 0];
    if (!meta) return;
    var accent = lsGet('hkAccent') || 'en-US';
    var u = new SpeechSynthesisUtterance(meta.en);
    u.lang = accent;
    u.voice = voiceFor(meta.sp, accent);
    u.rate = Math.max(0.5, levelRate() * rateMul);
    u.pitch = pitchFor(meta.sp);
    replayU = u; currentU = u; playGen++;
    stopAudios();
    try { synth.cancel(); } catch (e) {}
    setTimeout(function () {
      if (replayU !== u) return;
      try { synth.speak(u); } catch (e) {}
    }, 40);
    refreshLabels();
  }

  /* ---------- شريط تحكم وضع الاستماع فقط ---------- */
  var CSS =
    '#hkListenBar{position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:900;' +
    'display:none;align-items:center;gap:8px;direction:rtl;padding:10px 12px;border-radius:20px;' +
    'background:#FFF8EF;color:#22303A;border:2px solid #F3E2CC;box-shadow:0 10px 30px rgba(24,32,38,.28)}' +
    'body.hk-listen-only #hkListenBar.hk-show{display:flex}' +
    '#hkListenBar button{min-height:48px;min-width:48px;border:0;border-radius:14px;cursor:pointer;' +
    'background:#22303A;color:#FFF8EF;font-weight:900;font-size:15px;padding:10px 12px}' +
    '#hkListenBar button.hk-main{background:#0FA3A3;border-bottom:4px solid #0B7C7C;min-width:64px}' +
    '#hkListenBar button.hk-speed{background:#F77F36;border-bottom:4px solid #D95F1E;white-space:nowrap}' +
    '#hkListenBar button.hk-exit{background:transparent;color:inherit;border:2px solid #E3CDB2}' +
    '#hkListenBar .hk-count{font-weight:900;font-size:13.5px;white-space:nowrap}' +
    '#hkListenBar button:focus-visible{outline:3px solid #0A7A7A;outline-offset:2px}' +
    'html[data-theme="night"] #hkListenBar,html[data-theme="forest"] #hkListenBar,' +
    'body.hk-night #hkListenBar,body.hkp-night #hkListenBar{background:#1D2A31;color:#FFF8EF;border-color:#33454F}' +
    'html[data-theme="night"] #hkListenBar button.hk-exit,html[data-theme="forest"] #hkListenBar button.hk-exit,' +
    'body.hk-night #hkListenBar button.hk-exit,body.hkp-night #hkListenBar button.hk-exit{border-color:#3A4A52}' +
    '@media (max-width:560px){#hkListenBar{flex-wrap:wrap;justify-content:center}#hkListenBar .hk-count{order:-1;width:100%;text-align:center}}';
  function injectCSS() {
    if (document.getElementById('hkVoiceCSS')) return;
    var st = document.createElement('style');
    st.id = 'hkVoiceCSS'; st.textContent = CSS;
    document.head.appendChild(st);
  }
  function chapterSentences() {
    var st = window.R && R.story;
    if (!st || !st.chapters || !st.chapters[R.ch]) return null;
    return st.chapters[R.ch].sentences || [];
  }
  function jump(delta) {
    var sents = chapterSentences();
    if (!sents || !sents.length) { toastAr('افتح قصة الأول 🦊'); return; }
    playGen++; /* أي وقفة معلقة من الجملة اللي فاتت تتلغي */
    if (delta > 0 && (R.sent || 0) >= sents.length - 1) {
      /* آخر جملة: «التالي» هنا مش إكمال — لا تصفيق ولا علامة من مجرد التخطي.
         الإكمال بييجي من سماع/قراءة فعلي أو زرار الإنهاء الصريح. */
      toastAr('دي آخر جملة في الفصل — كمّل استماع أو دوس «الفصل اللي بعده» 🦊');
      refreshLabels();
      return;
    }
    var target = Math.max(0, Math.min(sents.length - 1, (R.sent || 0) + delta));
    R.sent = target;
    if (R.playing) {
      if (typeof window.speakSentence === 'function') window.speakSentence(target);
    } else {
      /* واقف: حرّك التظليل بس، من غير ما الصوت يشتغل لوحده */
      try { synth && synth.cancel(); } catch (e) {}
      currentU = null;
      try {
        if (typeof wordsOf === 'function' && typeof setActive === 'function') {
          var w = wordsOf(target);
          if (w.length) setActive(w, 0);
        }
      } catch (e) {}
    }
    refreshLabels();
  }
  function playPause() {
    var sents = chapterSentences();
    if (!sents || !sents.length) { toastAr('افتح قصة الأول 🦊'); return; }
    if ((R.sent || 0) >= sents.length) R.sent = 0;
    if (typeof startPlay === 'function') startPlay();
    else if (R.playing && typeof stopPlay === 'function') stopPlay();
    else {
      R.playing = true;
      if (typeof window.speakSentence === 'function') window.speakSentence(R.sent || 0);
    }
    if (!supported && R.playing) toastAr('الصوت مش متاح هنا — التظليل هيمشي بالتوقيت 👀');
    refreshLabels();
  }
  function exitListenOnly() {
    document.body.classList.remove('hk-listen-only');
    var lb = document.getElementById('hkListenOnly');
    if (lb) lb.textContent = '🎧 اسمع بس (من غير نص)';
    refreshLabels();
  }
  function injectListenBar() {
    if (document.getElementById('hkListenBar')) return;
    injectCSS();
    var bar = document.createElement('div');
    bar.id = 'hkListenBar'; bar.dir = 'rtl';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', 'تحكم الاستماع');
    bar.innerHTML =
      '<span class="hk-count" id="hkListenCount" aria-live="polite"></span>' +
      '<button type="button" id="hkListenPrev" aria-label="الجملة اللي فاتت">⏮ اللي فاتت</button>' +
      '<button type="button" id="hkListenPlay" class="hk-main" aria-label="تشغيل أو إيقاف">▶ شغّل</button>' +
      '<button type="button" id="hkListenNext" aria-label="الجملة اللي بعدها">اللي بعدها ⏭</button>' +
      '<button type="button" id="hkListenSpeed" class="hk-speed" aria-label="سرعة الصوت، دوس للتغيير"></button>' +
      '<button type="button" id="hkListenExit" class="hk-exit" aria-label="رجّع النص">👀 النص</button>';
    document.body.appendChild(bar);
    document.getElementById('hkListenPrev').onclick = function () { jump(-1); };
    document.getElementById('hkListenNext').onclick = function () { jump(1); };
    document.getElementById('hkListenPlay').onclick = playPause;
    document.getElementById('hkListenSpeed').onclick = cycleSpeed;
    document.getElementById('hkListenExit').onclick = exitListenOnly;
  }

  /* ---------- أزرار القارئ + تحديث التسميات ---------- */
  function refreshLabels() {
    syncLegacy();
    var spd = document.getElementById('hkSpeedShow');
    if (spd) spd.textContent = speedLabel();
    var bar = document.getElementById('hkListenBar');
    if (bar) {
      var reader = document.getElementById('s-read');
      var inReader = !reader || reader.classList.contains('on');
      bar.classList.toggle('hk-show', inReader && document.body.classList.contains('hk-listen-only'));
      var play = document.getElementById('hkListenPlay');
      if (play) play.textContent = (window.R && R.playing) ? '⏸ وقف' : '▶ شغّل';
      var ls = document.getElementById('hkListenSpeed');
      if (ls) ls.textContent = speedLabel();
      var count = document.getElementById('hkListenCount');
      var sents = chapterSentences();
      if (count) {
        count.textContent = sents && sents.length
          ? '🎧 فصل ' + ((R.ch || 0) + 1) + ' · جملة ' + Math.min((R.sent || 0) + 1, sents.length) + ' من ' + sents.length
          : '🎧 وضع الاستماع';
      }
    }
    /* خلي توقيت التظليل البصري ماشي على نفس سرعة المستوى */
    if (window.R && R.story) R.rate = levelRate();
  }
  function injectButtons() {
    injectListenBar();
    var play = document.getElementById('rPlay');
    if (!play || document.getElementById('hkReplay')) { refreshLabels(); return; }
    var wrap = document.createElement('span');
    wrap.innerHTML =
      '<button id="hkReplay" class="hk-listen-btn" type="button">↻ الجملة</button>' +
      '<button id="hkSlow" class="hk-listen-btn" type="button">🐢 بالراحة</button>' +
      '<button id="hkAccent" class="hk-listen-btn" type="button"></button>';
    play.parentNode.insertBefore(wrap, play.nextSibling);
    var acc = document.getElementById('hkAccent');
    function accLabel() {
      acc.textContent = !supported ? '🔇 الصوت مش متاح هنا'
        : (lsGet('hkAccent') || 'en-US') === 'en-US' ? '🇺🇸 أمريكي' : '🇬🇧 بريطاني';
    }
    accLabel();
    acc.onclick = function () {
      if (!supported) { toastAr('المتصفح ده مفيهوش نطق صوتي — القراءة والتظليل شغالين عادي 🦊'); return; }
      var cur = lsGet('hkAccent') || 'en-US';
      lsSet('hkAccent', cur === 'en-US' ? 'en-GB' : 'en-US');
      accLabel(); applyVoices();
    };
    var spd = document.createElement('button');
    spd.id = 'hkSpeedShow'; spd.className = 'hk-listen-btn'; spd.type = 'button';
    spd.title = 'دوس لتغيير سرعة المستوى ده — اختيارك بيتحفظ لكل مستوى لوحده';
    play.parentNode.insertBefore(spd, wrap.nextSibling);
    spd.onclick = cycleSpeed;
    spd.ondblclick = function () {
      setRateOverride(curLevel(), null); refreshLabels();
      toastAr('سرعة ' + curLevel() + ' رجعت للافتراضي ' + LEVEL_RATE[curLevel()].toFixed(2) + '×');
    };
    document.getElementById('hkReplay').onclick = function () { replay(1); };
    document.getElementById('hkSlow').onclick = function () { replay(0.65); };
    refreshLabels();
  }
  install(); injectButtons();
  var tries = 0, iv = setInterval(function () {
    install(); injectButtons(); applyVoices();
    if (++tries > 40) clearInterval(iv);
  }, 600);
  /* نبضة خفيفة: تسميات السرعة/الشريط ومرآة المستوى الحالي تفضل صح
     حتى لو المستوى اتغير من شاشة تانية */
  setInterval(refreshLabels, 1200);

  /* النطق العام (كلمة/تمرين): سرعة المستوى لو مفيش سرعة مقصودة،
     وhk-pro اللي تحتنا بيوقف صوت القصة الأول — مصدر واحد دايمًا */
  if (typeof window.speak === 'function' && !window.speak.__hkVoiceRate) {
    var origSpeak = window.speak;
    var wrappedSpeak = function (text, accent, rate, cb) {
      var r = (!rate || rate === 1) ? levelRate() : rate;
      return origSpeak(text, accent || lsGet('hkAccent') || 'en-US', r, cb);
    };
    wrappedSpeak.__hkVoiceRate = 1;
    window.speak = wrappedSpeak;
  }
  window.HKVoice = {
    best: bestVoice, apply: applyVoices, rate: levelRate, rateFor: rateFor,
    setRateOverride: setRateOverride, hasOverride: hasOverride, cycleSpeed: cycleSpeed,
    pitchFor: pitchFor, voiceFor: voiceFor, isNarrator: isNarrator,
    pauseFor: pauseFor, chapterPauseFor: chapterPauseFor,
    supported: supported, LEVEL_RATE: LEVEL_RATE, LEVEL_PAUSE: LEVEL_PAUSE,
    CHAPTER_PAUSE: CHAPTER_PAUSE
  };
})();
