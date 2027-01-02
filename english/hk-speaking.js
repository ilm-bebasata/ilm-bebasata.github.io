/* حكايات · التحدث والظل (Phase 3) — اقرأ بصوت عالي وقلّد النموذج
   جملة من القصة الحالية لو متاحة، وإلا جمل أصلية لكل مستوى.
   اسمع بسرعة المستوى ← قول ← نتيجة كلمة كلمة بلطف. وضع الظل: اسمع، كرر، قارن.
   من غير تعرف على صوت: تسجيل وتشغيل (MediaRecorder) + مراجعة ذاتية. ES5، أوفلاين.
   الربط: بعد hk-voice.js — <script src="hk-speaking.js?v=1"></script> */
(function () {
  'use strict';
  if (window.HKSpeaking) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var RATES = { A1: 0.78, A2: 0.85, B1: 0.92, B2: 1.0, C1: 1.05, C2: 1.1 };
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  function rateFor(level) {
    try {
      var ov = parseFloat(localStorage.getItem('hkRateOverride') || '');
      if (ov > 0) return Math.min(1.5, Math.max(0.5, ov));
      if (window.HKVoice && HKVoice.LEVEL_RATE && HKVoice.LEVEL_RATE[level]) {
        return Math.min(1.5, Math.max(0.5, HKVoice.LEVEL_RATE[level]));
      }
    } catch (e) {}
    return RATES[level] || 0.9;
  }
  function stopAudio() {
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    try { var as = document.querySelectorAll('audio'); for (var i = 0; i < as.length; i++) as[i].pause(); } catch (e) {}
    try { if (typeof window.stopPlay === 'function') window.stopPlay(); } catch (e) {}
  }
  function speak(text, level, slow, done) {
    if (!window.speechSynthesis) { if (done) done(); return; }
    stopAudio();
    var accent = 'en-US'; try { accent = localStorage.getItem('hkAccent') || 'en-US'; } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    u.lang = accent; u.rate = rateFor(level) * (slow ? 0.65 : 1);
    try { if (window.HKVoice && HKVoice.best) u.voice = HKVoice.best(accent); } catch (e) {}
    if (done) { u.onend = done; u.onerror = done; }
    speechSynthesis.speak(u);
  }
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  function words(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '').split(' ').filter(function (w) { return w; }); }
  /* مطابقة كلمة كلمة بالترتيب (LCS) عشان نلون كل كلمة صح/لسه */
  function grade(target, said) {
    var t = words(target), s = words(said), n = t.length, m = s.length, i, j;
    var dp = []; for (i = 0; i <= n; i++) { dp.push([]); for (j = 0; j <= m; j++) dp[i].push(0); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) dp[i][j] = t[i] === s[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    var ok = [], i2 = 0, j2 = 0;
    while (i2 < n && j2 < m) {
      if (t[i2] === s[j2]) { ok.push(true); i2++; j2++; }
      else if (dp[i2 + 1][j2] >= dp[i2][j2 + 1]) { ok.push(false); i2++; }
      else j2++;
    }
    while (i2 < n) { ok.push(false); i2++; }
    var hit = ok.filter(function (x) { return x; }).length;
    return { tokens: String(target).split(/\s+/).filter(function (w) { return /[A-Za-z0-9]/.test(w); }), ok: ok, score: n ? Math.round(hit / n * 100) : 0 };
  }

  var BANK = {
    A1: [ { en: 'I drink tea every morning.', ar: 'بشرب شاي كل صباح.' }, { en: 'The cat is on the wall.', ar: 'القطة على الحيطة.' },
          { en: 'Can I have some water, please?', ar: 'ممكن مية لو سمحت؟' }, { en: 'My brother works in a shop.', ar: 'أخويا بيشتغل في محل.' }, { en: 'We eat dinner at home together.', ar: 'بنتعشى في البيت مع بعض.' } ],
    A2: [ { en: 'We went to the market yesterday.', ar: 'رحنا السوق امبارح.' }, { en: 'This bag is bigger than that one.', ar: 'الشنطة دي أكبر من دي.' },
          { en: 'I am going to visit my friend tomorrow.', ar: 'هزور صاحبي بكرة.' }, { en: 'She can speak English very well.', ar: 'هي بتتكلم إنجليزي كويس جدًا.' }, { en: 'The train was late, so we took a bus.', ar: 'القطر اتأخر، فخدنا أتوبيس.' } ],
    B1: [ { en: 'I have lived in this city since 2020.', ar: 'ساكن في المدينة دي من 2020.' }, { en: 'If it rains, we will stay at home.', ar: 'لو مطرت، هنقعد في البيت.' },
          { en: 'The letter was sent last week.', ar: 'الجواب اتبعت الأسبوع اللي فات.' }, { en: 'He asked me to wait for him.', ar: 'طلب مني أستناه.' }, { en: 'Although it was cold, we walked by the river.', ar: 'رغم إن الجو كان برد، مشينا جنب النهر.' } ],
    B2: [ { en: 'If I had more time, I would learn the piano.', ar: 'لو عندي وقت أكتر، كنت اتعلمت بيانو.' },
          { en: 'She said that she would call me later.', ar: 'قالت إنها هتكلمني بعدين.' },
          { en: 'The man who lives next door is a teacher.', ar: 'الراجل اللي ساكن جنبنا مدرس.' },
          { en: 'Despite the rain, the match continued.', ar: 'رغم المطر، الماتش كمّل.' }, { en: 'The report, which took weeks to write, was finally ready.', ar: 'التقرير، اللي خد أسابيع في كتابته، بقى جاهز أخيرًا.' } ],
    C1: [ { en: 'Rarely have I seen such a beautiful sunset.', ar: 'نادرًا ما شفت غروب بالجمال ده.' },
          { en: 'It was the noise that woke the whole street.', ar: 'الدوشة هي اللي صحّت الشارع كله.' },
          { en: 'Had we left earlier, we would not be late now.', ar: 'لو كنا مشينا بدري، مكناش اتأخرنا دلوقتي.' },
          { en: 'The more you practise, the easier it becomes.', ar: 'كل ما تتمرن أكتر، بيبقى أسهل.' }, { en: 'What surprised us most was her calm reply.', ar: 'أكتر حاجة فاجئتنا كانت ردها الهادي.' } ],
    C2: [ { en: 'The decision, though controversial, was widely welcomed.', ar: 'القرار، رغم الجدل، لقى ترحيب واسع.' },
          { en: 'Were it not for her help, I would have failed.', ar: 'لولا مساعدتها، كنت فشلت.' },
          { en: 'His reluctance to compromise cost him the deal.', ar: 'رفضه للتنازل كلّفه الصفقة.' },
          { en: 'Not only did she finish early, but she also helped others.', ar: 'مش بس خلصت بدري، دي كمان ساعدت غيرها.' }, { en: 'Little did he know that the letter would change everything.', ar: 'مكنش يعرف إن الجواب هيغيّر كل حاجة.' } ]
  };
  function storySentences() {
    var out = [];
    try {
      var st = window.R && R.story;
      if (st && st.chapters) st.chapters.forEach(function (ch) {
        (ch.sentences || []).forEach(function (s) {
          if (s && s.en && s.en.length > 12 && s.en.length < 110) out.push({ en: String(s.en).replace(/[“”«»]/g, ''), ar: s.ar || '', level: st.level || 'A1', fromStory: st.titleAr || st.title || '' });
        });
      });
    } catch (e) {}
    return out;
  }
  function curLevel() {
    try { var cands = [(window.R && R.story && R.story.level), localStorage.getItem('hk_level_v1'), localStorage.getItem('hkLevel')]; for (var i = 0; i < cands.length; i++) { if (PAUSES[cands[i]]) return cands[i]; } return 'A1'; } catch (e) { return 'A1'; } /* Phase8 QA: الجديد قبل القديم وبالتحقق */
  }
  var PAUSES = { A1: 650, A2: 540, B1: 450, B2: 380, C1: 320, C2: 280 };
  /* تقطيع الجملة الطويلة لحتت تتقال ورا النموذج (عند الفواصل والروابط) */
  function chunkSentence(en) {
    /* من غير lookbehind عشان متصفحات قديمة: بنقطع يدويًا عند الفواصل */
    var raw = String(en || '').split(/\s+/), parts = [], cur = [];
    raw.forEach(function (w, i) {
      cur.push(w);
      var next = (raw[i + 1] || '').toLowerCase().replace(/[^a-z]/g, '');
      if (/[,;:]$/.test(w) || (cur.length >= 4 &&
          /^(and|but|because|when|while|so|then)$/.test(next))) {
        parts.push(cur.join(' ')); cur = [];
      }
    });
    if (cur.length) parts.push(cur.join(' '));
    parts = parts.map(function (p) { return p.trim(); }).filter(Boolean);
    if (parts.length < 2) {
      var w = String(en || '').split(/\s+/);
      if (w.length > 9) {
        var mid = Math.ceil(w.length / 2);
        parts = [w.slice(0, mid).join(' '), w.slice(mid).join(' ')];
      } else parts = [String(en || '')];
    }
    return parts;
  }
  /* سكربت ظل كامل: ٥ جمل متتالية من القصة الحالية (أو بنك المستوى)،
     كل سطر بسرعة مستواه ووقفة تنفس بعده وحتت للتقليد. */
  function buildShadowScript(story, level, n) {
    n = n || 5;
    var lines = [], lv = level;
    if (story && story.chapters) {
      lv = story.level || level || 'A1';
      story.chapters.forEach(function (ch) {
        (ch.sentences || []).forEach(function (s) {
          if (s && s.en && s.en.length > 12 && s.en.length < 160) {
            lines.push({ en: String(s.en).replace(/[“”«»]/g, ''), ar: s.ar || '' });
          }
        });
      });
      /* بداية من أول القصة: تسلسل الحكاية نفسه بيساعد الذاكرة */
      lines = lines.slice(0, n);
    }
    if (lines.length < 3) {
      lv = BANK[level] ? level : 'A1';
      lines = BANK[lv].slice(0, n).map(function (s) { return { en: s.en, ar: s.ar }; });
    }
    return lines.map(function (s, i) {
      return {
        n: i + 1, en: s.en, ar: s.ar, level: lv,
        rate: RATES[lv] || 0.9, pauseMs: PAUSES[lv] || 420,
        chunks: chunkSentence(s.en)
      };
    });
  }

  var CSS = '#hkSP{position:fixed;inset:0;z-index:1300;background:rgba(24,32,38,.72);display:flex;align-items:flex-end;justify-content:center}' +
    '#hkSP .card{background:#FFF8EF;color:#22303A;width:100%;max-width:560px;max-height:94vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px}' +
    '@media(min-width:640px){#hkSP{align-items:center;padding:16px}#hkSP .card{border-radius:24px}}' +
    '#hkSP h3{margin:0 0 4px;font-size:20px}#hkSP .sub{color:#5A6B73;font-size:13.5px;line-height:1.8}' +
    '#hkSP .lvls{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}' +
    '#hkSP .lvls button{background:#fff;border:2px solid #F3E2CC;border-bottom-width:4px;border-radius:999px;padding:7px 14px;font-weight:900;cursor:pointer;font:inherit;color:#22303A}' +
    '#hkSP .lvls button.on{background:#0FA3A3;color:#fff;border-color:#0B7C7C}' +
    '#hkSP .sent{background:#fff;border:2px solid #F3E2CC;border-radius:18px;padding:16px;margin:12px 0;text-align:center}' +
    '#hkSP .sent .en{overflow-wrap:break-word;font-size:21px;font-weight:800;line-height:1.6;direction:ltr}' +
    '#hkSP .sent .ar{color:#5A6B73;margin-top:6px;line-height:1.8}' +
    '#hkSP .sent .w-ok{color:#2E7D4F}#hkSP .sent .w-no{color:#C2553B;text-decoration:underline dotted}' +
    '#hkSP .btn{background:#F77F36;color:#22303A;border:0;border-bottom:4px solid #D95F1E;border-radius:12px;padding:11px 16px;font-weight:900;cursor:pointer;margin:5px 2px;font:inherit}' +
    '#hkSP .btn.teal{background:#0FA3A3;border-bottom-color:#0B7C7C}#hkSP .btn.ghost{background:#fff;color:#22303A;border:2px solid #F3E2CC;border-bottom-width:4px}' +
    '#hkSP .btn:disabled{opacity:.5;cursor:default}' +
    '#hkSP .fb{background:#EAF7F5;border:2px solid #0FA3A3;border-radius:14px;padding:11px 14px;margin:10px 0;line-height:1.9}' +
    '#hkSP .steps{display:flex;gap:6px;margin:10px 0}#hkSP .steps span{flex:1;text-align:center;background:#fff;border:2px solid #F3E2CC;border-radius:10px;padding:7px 2px;font-size:12.5px;font-weight:800;color:#5A6B73}' +
    '#hkSP .steps span.on{border-color:#F77F36;color:#22303A;background:#FFF1E4}' +
    '#hkSP .x{float:left;background:#fff;border:2px solid #F3E2CC;border-radius:999px;width:44px;height:44px;cursor:pointer;font-size:16px}' +
    '#hkSP label.chk{display:block;background:#fff;border:2px solid #F3E2CC;border-radius:12px;padding:10px 12px;margin:7px 0;cursor:pointer;line-height:1.7}' +
    'body.hk-night #hkSP .card{background:#1D2A31;color:#FFF8EF}body.hk-night #hkSP .sent,body.hk-night #hkSP .lvls button,body.hk-night #hkSP label.chk,body.hk-night #hkSP .steps span{background:#24363F;color:#FFF8EF;border-color:#33474F}' +
    '@media(prefers-reduced-motion:reduce){#hkSP *{transition:none!important;animation:none!important}}';
  var styleEl = null, root = null, recorder = null, chunks = [], stream = null, gen = 0;
  function ensureCSS() { if (!styleEl) { styleEl = document.createElement('style'); styleEl.textContent = CSS; document.head.appendChild(styleEl); } }
  function stopRec() {
    try { if (recorder && recorder.state !== 'inactive') recorder.stop(); } catch (e) {}
    try { if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    recorder = null; stream = null;
  }
  function close() { gen++; stopAudio(); stopRec(); if (window.HKA11Y && root) HKA11Y.release(root); if (root) { root.remove(); root = null; } }

  function open(opts) {
    opts = opts || {};
    ensureCSS(); close();
    var level = LEVELS.indexOf(opts.level) > -1 ? opts.level : curLevel();
    if (LEVELS.indexOf(level) < 0) level = 'A1';
    var fromStory = storySentences();
    var useStory = fromStory.length >= 3 && !opts.level;
    var idx = 0, shadow = false;
    root = document.createElement('div'); root.id = 'hkSP'; root.dir = 'rtl';
    root.innerHTML = '<div class="card" role="dialog" aria-modal="true" aria-label="التحدث والظل"><button class="x" aria-label="إغلاق">✕</button>' +
      '<h3>🦊 اتكلم بصوتك وقلّد</h3><div class="sub">اسمع الجملة بسرعة مستواك، قولها بصوت عالي، وشوف كلمة كلمة إيه اللي وصل. مفيش درجات قاسية — كل محاولة بتقوّي ودنك ولسانك.</div>' +
      '<div class="lvls"></div><div class="steps"><span data-s="1">١ اسمع 👂</span><span data-s="2">٢ كرر 🎤</span><span data-s="3">٣ قارن 👀</span></div>' +
      '<div class="sent"><div class="en"></div><div class="ar"></div></div><div class="acts"></div><div class="out"></div></div>';
    document.body.appendChild(root);
    if (window.HKA11Y) HKA11Y.trap(root, { close: close }); /* Phase8 a11y */
    root.querySelector('.x').onclick = close;
    root.addEventListener('click', function (e) { if (e.target === root) close(); });
    var lvBox = root.querySelector('.lvls'), enEl = root.querySelector('.sent .en'), arEl = root.querySelector('.sent .ar'),
        acts = root.querySelector('.acts'), out = root.querySelector('.out');
    function pool() { return useStory ? fromStory : BANK[level].map(function (s) { return { en: s.en, ar: s.ar, level: level }; }); }
    function cur() { var p = pool(); return p[idx % p.length]; }
    function setStep(n) { root.querySelectorAll('.steps span').forEach(function (s) { s.className = +s.getAttribute('data-s') === n ? 'on' : ''; }); }
    function renderLevels() {
      lvBox.innerHTML = '';
      if (useStory) {
        var note = document.createElement('span'); note.className = 'sub';
        note.textContent = '📖 جمل من قصتك الحالية' + (fromStory[0].fromStory ? ' «' + fromStory[0].fromStory + '»' : '') + ' — أو اختار مستوى:';
        lvBox.appendChild(note);
      }
      LEVELS.forEach(function (lv) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = lv;
        if (!useStory && lv === level) b.className = 'on';
        b.onclick = function () { level = lv; useStory = false; idx = 0; renderLevels(); show(); };
        lvBox.appendChild(b);
      });
    }
    function show() {
      var s = cur();
      enEl.textContent = s.en; arEl.textContent = s.ar || '';
      out.innerHTML = ''; setStep(1);
      acts.innerHTML = '';
      var bListen = btn('🔊 اسمع', 'teal', function () { setStep(1); speak(s.en, s.level, false); });
      var bSlow = btn('🐢 بالراحة', 'ghost', function () { speak(s.en, s.level, true); });
      var bShadow = btn(shadow ? '🌗 وضع الظل: شغال' : '🌗 وضع الظل', 'ghost', function () { shadow = !shadow; show(); if (shadow) shadowRun(); });
      var bSay = btn('🎤 قولها إنت', '', function () { setStep(2); recognize(s); });
      var bNext = btn('جملة تانية ↻', 'ghost', function () { idx++; show(); });
      var bScript = btn('🎬 سكربت ظل كامل (٥ جمل)', 'teal', function () { renderScript(); });
      [bListen, bSlow, bSay, bShadow, bNext, bScript].forEach(function (b) { acts.appendChild(b); });
      if (!SR) fallback(s);
    }
    function btn(label, cls, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.textContent = label; b.onclick = fn; return b; }
    function shadowRun() {
      var s = cur(), myGen = gen; setStep(1);
      out.innerHTML = '<div class="fb">🌗 الظل: اسمع الجملة، وبعدها على طول كررها بصوتك زي ما سمعتها بالظبط.</div>';
      speak(s.en, s.level, false, function () {
        if (!root || myGen !== gen) return; /* اتقفل أثناء الكلام: المايك ميفتحش */
        setStep(2); recognize(s);
      });
    }
    function recognize(s) {
      if (!root) return;
      if (!SR) { fallback(s); return; }
      stopAudio();
      var rec; try { rec = new SR(); } catch (e) { fallback(s); return; }
      rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
      out.innerHTML = '<div class="fb">🎧 سامعك… قول الجملة بصوت واضح.</div>';
      rec.onresult = function (ev) {
        var said = ev.results[0][0].transcript, g = grade(s.en, said);
        setStep(3);
        enEl.innerHTML = g.tokens.map(function (t, i) { return '<span class="' + (g.ok[i] ? 'w-ok' : 'w-no') + '">' + esc(t) + '</span>'; }).join(' ');
        var msg = g.score >= 90 ? 'نطق يكاد يكون النموذج نفسه! 🌟' : g.score >= 70 ? 'واضح وجميل! الكلمات اللي تحتها خط هي اللي تتمرن عليها.' :
                  g.score >= 45 ? 'نص الطريق! اسمعها بالراحة وكرر حتة حتة.' : 'بداية شجاعة — اسمع النموذج وقلّد إيقاعه، هتيجي.';
        out.innerHTML = '<div class="fb">🦊 ' + msg + ' <b>(' + g.score + '%)</b><br>سمعتك بتقول: <span dir="ltr"><b>' + esc(said) + '</b></span></div>';
        var retry = btn('🔁 جرّب تاني', 'teal', function () { enEl.textContent = s.en; setStep(2); recognize(s); });
        var model = btn('🔊 اسمع النموذج', 'ghost', function () { speak(s.en, s.level, false); });
        out.appendChild(retry); out.appendChild(model);
      };
      rec.onerror = function () { out.innerHTML = '<div class="fb">مسمعتش كويس — قرّب من المايك وجرّب تاني، أو سجّل صوتك وقارن بنفسك تحت.</div>'; fallback(s, true); };
      try { rec.start(); } catch (e) { fallback(s); }
    }
    function fallback(s, keepMsg) {
      if (out.dataset.hkFallback) return; /* مش بنكرر التسجيل وقائمة المراجعة */
      out.dataset.hkFallback = '1';
      if (!keepMsg) out.innerHTML = '<div class="fb">المتصفح ده مش بيدعم التعرف على الصوت — عادي! سجّل صوتك واسمعه جنب النموذج، وراجع نفسك بصدق ولطف.</div>';
      var canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
      if (canRec) {
        var bRec = btn('⏺ سجّل صوتك', 'teal', function () {
          if (recorder) { stopRec(); bRec.textContent = '⏺ سجّل صوتك'; return; }
          var myGen = gen;
          navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
            if (!root || myGen !== gen) { /* اتقفل قبل إذن المايك */
              st.getTracks().forEach(function (t) { t.stop(); }); return;
            }
            stream = st; chunks = [];
            var rec = new MediaRecorder(st), myChunks = chunks;
            recorder = rec;
            rec.ondataavailable = function (e) { if (e.data.size) myChunks.push(e.data); };
            rec.onstop = function () {
              /* onstop غير متزامن: recorder العام ممكن يكون null دلوقتي */
              var url = URL.createObjectURL(new Blob(myChunks, { type: rec.mimeType || 'audio/webm' }));
              if (root && myGen === gen) {
                var a = document.createElement('audio'); a.controls = true; a.src = url; a.style.cssText = 'display:block;width:100%;margin:8px 0';
                out.appendChild(a); bRec.textContent = '⏺ سجّل تاني';
              }
              if (recorder === rec) stopRec();
            };
            rec.start(); bRec.textContent = '⏹ وقّف التسجيل';
          }).catch(function () { out.insertAdjacentHTML('beforeend', '<div class="fb">المايك مش متاح — اقرا بصوت عالي وراجع نفسك تحت.</div>'); });
        });
        out.appendChild(bRec);
      }
      ['قلتها كلها من غير ما أقف كتير', 'الكلمات الصعبة طلعت واضحة', 'إيقاعي قريب من النموذج'].forEach(function (t) {
        var l = document.createElement('label'); l.className = 'chk';
        l.innerHTML = '<input type="checkbox"> ' + esc(t);
        l.querySelector('input').onchange = function () {
          var n = out.querySelectorAll('input:checked').length;
          if (n === 3) out.insertAdjacentHTML('beforeend', '<div class="fb">🦊 تلاتة من تلاتة! ده تقدم حقيقي — كمّل للجملة اللي بعدها.</div>');
        };
        out.appendChild(l);
      });
    }
    /* سكربت ظل: سطر سطر من القصة — اسمع بسرعة المستوى، قلّد الحتت،
       بعدين الجملة كلها، وكمّل للسطر اللي بعده لحد آخر السكربت. */
    function renderScript() {
      var story = null;
      try { story = (window.R && R.story && R.story.chapters) ? R.story : null; } catch (e) {}
      var script = buildShadowScript(useStory ? story : null, level, 5);
      var li = 0;
      function line() {
        var s = script[li];
        setStep(1);
        enEl.textContent = s.en; arEl.textContent = s.ar || '';
        out.innerHTML = '<div class="fb">🎬 تدريب التقليد — سطر ' + s.n + ' من ' + script.length +
          ' · سرعة ' + s.level + ': <b dir="ltr">' + s.rate.toFixed(2) + '×</b>' +
          (s.chunks.length > 1 ? '<br>حتت للتقليد: <span dir="ltr">' +
            s.chunks.map(function (c) { return esc(c); }).join(' ⏸ ') + '</span>' : '') +
          '<br>اسمع، وبعدين قلّد بصوت عالٍ ورا النموذج على طول.</div>';
        acts.innerHTML = '';
        var bPlay = btn('🔊 اسمع السطر', 'teal', function () {
          setStep(1); speak(s.en, s.level, false);
        });
        var bChunks = btn('🧩 اسمع حتة حتة', 'ghost', function () {
          var ci = 0;
          (function nextChunk() {
            if (ci >= s.chunks.length || !root) return;
            speak(s.chunks[ci], s.level, true, function () {
              ci++; setTimeout(nextChunk, s.pauseMs);
            });
          })();
        });
        var bSay = btn('🎤 قلّد وقارن', '', function () {
          setStep(2);
          var myGen2 = gen;
          speak(s.en, s.level, false, function () {
            setTimeout(function () {
              if (root && myGen2 === gen) recognize({ en: s.en, ar: s.ar, level: s.level });
            }, s.pauseMs);
          });
        });
        var bAll = btn('▶️ شغّل السكربت كله', 'ghost', function () {
          var ai = li;
          (function nextLine() {
            if (ai >= script.length || !root) return;
            var cur = script[ai];
            enEl.textContent = cur.en; arEl.textContent = cur.ar || '';
            speak(cur.en, cur.level, false, function () {
              ai++; setTimeout(nextLine, cur.pauseMs * 2);
            });
          })();
        });
        var bNextLine = btn(li + 1 >= script.length ? '🏁 خلصت التدريب' : 'السطر اللي بعده ›', '', function () {
          li++;
          if (li >= script.length) {
            out.innerHTML = '<div class="fb">🦊🎉 خلصت تدريب التقليد كله! ودنك ولسانك اشتغلوا مع بعض — ده أقوى تدريب نطق.</div>';
            acts.innerHTML = '';
            acts.appendChild(btn('🔁 سكربت من الأول', 'teal', renderScript));
            acts.appendChild(btn('رجوع للجمل', 'ghost', show));
            setStep(3);
          } else line();
        });
        var bBack = btn('رجوع', 'ghost', function () { stopAudio(); show(); });
        [bPlay, bChunks, bSay, bAll, bNextLine, bBack].forEach(function (b) { acts.appendChild(b); });
      }
      line();
    }
    renderLevels(); show();
  }
  window.HKSpeaking = { open: open, close: close, bank: BANK, rates: RATES,
    pauses: PAUSES, buildShadowScript: buildShadowScript, chunkSentence: chunkSentence };
})();
