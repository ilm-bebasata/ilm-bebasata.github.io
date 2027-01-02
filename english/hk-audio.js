/* حكايات — مشغّل الصوت المسجّل
   MP3 لكل قصة + JSON بتوقيت كل جملة (ch, si, start, end).
   الهايلايت على الجملة كاملة، مش كلمة بكلمة.
   التحميل مرة واحدة عند أول ضغطة، وبعدها من الكاش (أوفلاين). */
(function () {
  /* الملفات في الريبو نفسه: على الويب بنجيبها من نفس الموقع،
     وجوه التطبيق (localhost) بنجيبها من raw.githubusercontent اللي بيسمح بـCORS.
     GitHub Releases مش بيبعت CORS فمينفعش للـfetch من المتصفح. */
  /* النسخة v2: الملفات اتولدت من جديد بصوت وسرعة مختلفين. المسار نفسه
     جزء من مفتاح الكاش، فمستحيل يختلط ملف قديم (166 wpm) بتوقيت جديد (105 wpm). */
  var BASES = [
    "audio/v2/",                                                   /* جوه الحزمة / نفس الأصل */
    "https://ilm-bebasata.github.io/english/audio/v2/"             /* سيرفر الموقع (CDN) */
  ];
  var NET_TIMEOUT = 7000;   /* مهلة قصيرة: مفيش انتظار للأبد ورا «بنجهّز الصوت…» */
  /* v3: تسجيلات الحوارات اتولدت من جديد (الأسطر الرقمية اللي كانت من غير توقيت) */
  var CACHE = "hk-audio-v5";
  var ids = window.HK_AUDIO_IDS || [];
  var mem = {};       // id -> {url, map, total, words}
  var wmap = {};      // id -> { "ch:si" -> [{w,start,end}] }  (توقيت الكلمات، بيتحمّل مرة واحدة)
  var pending = {};   // id -> Promise
  var el = null;
  var curId = null;
  var playing = false;
  var stopAt = 0;

  /* قصة طويلة متقسّمة فصول: ملف صوت لكل فصل اسمه <id>-chN */
  function has(id) {
    if (ids.indexOf(id) >= 0) { return true; }
    for (var i = 0; i < ids.length; i++) { if (ids[i].indexOf(id + '-ch') === 0) { return true; } }
    return false;
  }
  function aidFor(id, ch) {
    if (ids.indexOf(id) >= 0) { return id; }
    var alt = id + '-ch' + (((ch | 0) + 1));
    return ids.indexOf(alt) >= 0 ? alt : null;
  }

  /* كاش النسخة القديمة (نفس الأسماء بمحتوى مختلف) بيتشال بالكامل */
  try {
    if (window.caches && caches.keys) {
      caches.keys().then(function (ks) {
        for (var i = 0; i < ks.length; i++) {
          if (ks[i] === "hk-audio-v1" || ks[i] === "hk-audio-v1-old" || ks[i] === "hk-audio-v3" || ks[i] === "hk-audio-v3" || ks[i] === "hk-audio-v4") { caches.delete(ks[i]); }
        }
      }).catch(function () {});
    }
  } catch (e) {}

  function audio() {
    if (!el) {
      el = document.createElement("audio");
      el.setAttribute("playsinline", "");
      el.preload = "auto";
      el.style.display = "none";
      document.body.appendChild(el);
    }
    return el;
  }

  function timeoutSignal(ms) {
    try { if (window.AbortController) { var c = new AbortController(); setTimeout(function () { try { c.abort(); } catch (e) {} }, ms); return c.signal; } } catch (e) {}
    return undefined;
  }
  function candidates(name) {
    var out = [];
    for (var i = 0; i < BASES.length; i++) out.push(BASES[i] + name);
    return out;
  }

  async function getBlob(name, ms) {
    var list = candidates(name), last = null;
    for (var i = 0; i < list.length; i++) {
      try {
        var c = await caches.open(CACHE);
        var hit = await c.match(list[i]);
        if (hit) return await hit.blob();
        var res = await fetch(list[i], { mode: "cors", signal: timeoutSignal(ms || NET_TIMEOUT) });
        if (!res.ok) throw new Error("HTTP " + res.status);
        var b = await res.blob();
        try {
          c.put(list[i], new Response(b, { headers: { "Content-Type": b.type || "application/octet-stream" } })).catch(function () {});
        } catch (e) {}
        return b;
      } catch (e) { last = e; }
    }
    throw last || new Error("unreachable");
  }

  function load(id) {
    if (mem[id]) return Promise.resolve(mem[id]);
    if (pending[id]) return pending[id];
    pending[id] = (async function () {
      var blob = await getBlob(id + ".mp3");
      var url = URL.createObjectURL(blob);
      var map = [], total = 0;
      try {
        var jb = await getBlob(id + ".json");
        var j = JSON.parse(await jb.text());
        map = j.sentences || [];
        total = j.total || 0;
      } catch (e) {}
      mem[id] = { url: url, map: map, total: total, words: null };
      loadWords(id);
      return mem[id];
    })();
    pending[id].catch(function () { delete pending[id]; });
    return pending[id];
  }

  /* توقيت الكلمات: ملف صغير لكل قصة، بيتحمّل لما القصة تفتح بس.
     لو فشل (نت وقع) بنكمل بتوقيت الجملة عادي ومن غير أي رسالة. */
  function loadWords(id) {
    if (wmap[id] || pending["w:" + id]) return;
    pending["w:" + id] = (async function () {
      try {
        var blob = await getBlob(id + ".words.json");
        var j = JSON.parse(await blob.text());
        var m = {};
        (j.sentences || []).forEach(function (s) {
          m[s.ch + ":" + s.si] = s.words || null;
        });
        wmap[id] = m;
        if (mem[id]) mem[id].words = m;
      } catch (e) {}
    })();
    pending["w:" + id].catch(function () { delete pending["w:" + id]; });
  }

  /* ===== مسار سريع للصوت =====
     قبل كده: أول ضغطة على «اسمع القصة» كانت بتستنى الملف كله (1.7 ميجا) ينزل
     في الكاش وبعدها بس نشغّل — يعني ثواني سكوت والزرار مكتوب عليه «بنجهّز الصوت…».
     دلوقتي: متخزّن على الجهاز؟ نشغّله منه على طول. مش متخزّن؟ نشغّله stream من
     الشبكة فوراً، والملف كامل ينزل في الكاش في الخلفية للمرة الجاية (الأوفلاين زي ما هو). */
  function streamBase() {
    try {
      var h = location.hostname;
      if (location.protocol === "file:" || h === "localhost" || h === "127.0.0.1" || !h) { return BASES[1]; }
    } catch (e) {}
    return BASES[0];
  }

  async function cachedUrl(id) {
    try {
      var c = await caches.open(CACHE);
      for (var i = 0; i < BASES.length; i++) {
        var hit = await c.match(BASES[i] + id + ".mp3");
        if (hit) { return URL.createObjectURL(await hit.blob()); }
      }
    } catch (e) {}
    return null;
  }

  async function prepare(id) {
    if (mem[id]) { return mem[id]; }
    var url = await cachedUrl(id);
    var map = [], total = 0;
    try {
      var jb = await getBlob(id + ".json", 5000);
      var j = JSON.parse(await jb.text());
      map = j.sentences || [];
      total = j.total || 0;
    } catch (e) {}
    if (!url) {
      mem[id] = { url: streamBase() + id + ".mp3", map: map, total: total, words: null, stream: 1 };
      /* الكاش بيتملى بعد 20 ثانية: ساعتها الملف يكون خلص نزول في كاش المتصفح،
         فالتحميل التاني بيبقى من الكاش المحلي (من غير ما نستهلك باقة مرتين). */
      try { setTimeout(function () { warm(id); }, 20000); } catch (e) {}
    } else {
      mem[id] = { url: url, map: map, total: total, words: null };
    }
    loadWords(id);
    return mem[id];
  }

  /* الملف كامل في الكاش في الخلفية — عشان المرة الجاية تشتغل أوفلاين زي الأول */
  function warm(id) {
    if (pending["warm:" + id] || (mem[id] && !mem[id].stream)) { return; }
    pending["warm:" + id] = (async function () {
      try { await getBlob(id + ".mp3", 60000); } catch (e) {}
    })();
    pending["warm:" + id].catch(function () { delete pending["warm:" + id]; });
  }

  var lastWordSi = -1;
  function wordOn(si, t) {
    var m = curId && wmap[curId];
    if (!m) return;
    if (lastWordSi !== si) { wordClear(); lastWordSi = si; }
    var ch = (window.R && typeof R.ch === "number") ? R.ch : null;
    var list = (ch == null) ? null : m[ch + ":" + si];
    if (!list || !list.length) return;
    var box = null;
    var sents = document.querySelectorAll("#rText .sent");
    for (var i = 0; i < sents.length; i++) { if (+sents[i].dataset.s === si) { box = sents[i]; break; } }
    if (!box) return;
    var els = box.querySelectorAll(".w");
    if (!els.length) return;
    var idx = -1;
    for (var k = 0; k < list.length && k < els.length; k++) {
      if (t >= list[k].start && t < list[k].end) { idx = k; break; }
    }
    if (idx < 0) {
      /* بين كلمتين أو بعد آخر كلمة: نثبّت على أقرب كلمة عدّت */
      for (var k2 = list.length - 1; k2 >= 0; k2--) { if (t >= list[k2].start) { idx = k2; break; } }
    }
    for (var j = 0; j < els.length; j++) {
      var on = (j === idx);
      if (on !== els[j].classList.contains("on")) els[j].classList.toggle("on", on);
    }
  }

  function wordClear() {
    var n = document.querySelectorAll("#rText .w.on");
    for (var i = 0; i < n.length; i++) n[i].classList.remove("on");
  }

  function rangeOf(d, ch) {
    var first = null, last = null;
    for (var i = 0; i < d.map.length; i++) {
      if (d.map[i].ch === ch) { if (!first) first = d.map[i]; last = d.map[i]; }
    }
    return first ? { start: first.start, end: last.end } : null;
  }

  function hlClear() {
    var n = document.querySelectorAll("#rText .sent.on");
    for (var i = 0; i < n.length; i++) n[i].classList.remove("on");
  }

  /* هل السطر ده (فصل/رقم) عنده توقيت في ملف التسجيل؟ */
  function hasTiming(st, ch, si) {
    if (!st) { return false; }
    var aid = aidFor(st.id, ch);
    if (!aid || !mem[aid]) { return false; }
    var map = (mem[aid] && mem[aid].map) || [];
    for (var i = 0; i < map.length; i++) { if (map[i].ch === ch && map[i].si === si) { return true; } }
    return false;
  }

  function hl(si) {
    var n = document.querySelectorAll("#rText .sent");
    for (var i = 0; i < n.length; i++) n[i].classList.toggle("on", +n[i].dataset.s === si);
  }

  function paint() {
    var b = document.getElementById("hkAudBtn");
    if (b) b.innerHTML = playing ? "⏸ وقف الصوت" : "<i class=ic-hp></i> اسمع القصة";
    var rp = document.getElementById("rPlay");
    if (rp) rp.textContent = playing ? "⏸ وقف" : "▶ اسمع القصة";
  }

  function busy(b, on) {
    if (!b) return;
    b.disabled = !!on;
    b.innerHTML = on ? "بنجهّز الصوت…" : "<i class=ic-hp></i> اسمع القصة";
  }

  function onTime() {
    var d = mem[curId];
    if (!d) return;
    var t = el.currentTime;
    if (stopAt && t >= stopAt) { stopAt = 0; stop(); return; }
    var bar = document.getElementById("hkAudProg");
    if (bar && d.total) bar.style.width = Math.min(100, (t / d.total) * 100) + "%";
    var s = null;
    for (var i = 0; i < d.map.length; i++) {
      if (t >= d.map[i].start && t < d.map[i].end) { s = d.map[i]; break; }
    }
    if (!s) {
      /* بعد آخر جملة في التوقيت: لو الصوت لسه شغال، منسيبش الشاشة معلقة */
      if (d.map.length && t >= d.map[d.map.length - 1].end - 0.2) {
        hl(d.map[d.map.length - 1].si);
        if (!stopAt && t >= (d.total || 0) - 0.3) { finish(); }
      }
      return;
    }
    try {
      if (window.R && s.ch !== R.ch) {
        R.ch = s.ch;
        if (typeof renderChapter === "function") renderChapter();
      }
    } catch (e) {}
    hl(s.si);
    wordOn(s.si, t);
  }

  /* علامة «الفصل الحالي اتقفل» + وقت فتح الفصل.
     ليه: نداء finish() زيادة (أو نداءين ورا بعض) كان بيعدّي الفصل اللي بعده
     ويسيب الشاشة على فصل تالت والصوت واقف. finish لازم تكون idempotent. */
  var finishedFor = null, chOpenTs = 0, chStartAt = 0, endedNow = false;

  function finish() {
    var st0 = (window.R && R.story) || null;
    var chNow = (window.R && typeof R.ch === 'number') ? R.ch : 0;
    var key = (curId || '') + ':' + chNow;
    /* نفس الفصل اتقفل قبل كده: أي نداء تاني يتجاهل */
    if (finishedFor === key) return;
    if (!playing) return;
    /* نداء جاي مش من نهاية حقيقية، والفصل لسه فاتح ومتقدّمناش فيه: نداء زيادة */
    if (!endedNow && el && !el.ended && (Date.now() - chOpenTs) < 1500 && (el.currentTime - chStartAt) < 0.8) return;
    finishedFor = key;
    playing = false;
    stopAt = 0;
    hlClear();
    wordClear();
    try { if (window.R) R.playing = false; } catch (e) {}
    paint();
    var st = (window.R && R.story) || null;
    var wasCh = (window.R && typeof R.ch === 'number') ? R.ch : 0;
    if (typeof onChapterFinished === "function") { try { onChapterFinished(); } catch (e) {} }
    /* قصة متقسّمة فصول: خلص الفصل؟ نكمّل على ملف الفصل اللي بعده تلقائي.
       قبل كده الصوت كان بيقف عند آخر الفصل الأول ومحدش بيطلب -ch2.mp3 خالص. */
    try {
      if (st && window.R && R.ch === wasCh + 1 && aidFor(st.id, R.ch)) {
        var next = aidFor(st.id, R.ch);
        if (!mem[next]) {
          /* الفصل الجديد لسه بينزل: سطر واضح بدل شاشة ساكتة */
          var hb = document.getElementById('hkAudBtn');
          if (hb) { hb.innerHTML = 'بنجهّز الفصل اللي بعده…'; }
          var rp = document.getElementById('rPlay');
          if (rp) { rp.textContent = 'بنجهّز الفصل اللي بعده…'; }
        }
        setTimeout(function () {
          try { playChapter(st, R.ch, document.getElementById('hkAudBtn')); } catch (e) {}
        }, 500);
      }
    } catch (e) {}
  }

  function stop() {
    if (el) { try { el.pause(); } catch (e) {} }
    playing = false;
    stopAt = 0;
    hlClear();
    wordClear();
    try { if (window.R) R.playing = false; } catch (e) {}
    paint();
  }

  async function playChapter(st, ch, btn) {
    if (!st || !has(st.id)) return false;
    var aid = aidFor(st.id, ch);
    if (!aid) return false;
    var d;
    if (!mem[aid]) {
      busy(btn, true);
      try { d = await prepare(aid); } catch (e) { busy(btn, false); audioFailed(st, btn); return false; }
      busy(btn, false);
    } else {
      d = mem[aid];
    }
    curId = aid;
    /* تنزيل الفصل اللي بعده في الخلفية من أول ما الفصل الحالي يبدأ —
       قبل كده كان المستخدم يستنى 5–10 ثواني على شاشة ساكتة بين الفصلين. */
    try {
      var nx = aidFor(st.id, ch + 1);
      if (nx && !mem[nx]) {
        setTimeout(function () { try { load(nx).catch(function () {}); } catch (e) {} }, 1200);
      }
    } catch (e) {}
    var r = rangeOf(d, ch);
    if (!r) return false;
    var a = audio();
    a.src = d.url;
    /* ended معناها الفصل خلص فعلاً: بنتأكد إن الحالة «شغّال» قبل finish،
       لأن play() ممكن تترفض لثانية (autoplay) وتسيب العلم false والصوت شغال. */
    a.onended = function () { endedNow = true; playing = true; finish(); endedNow = false; };
    a.ontimeupdate = onTime;
    stopAt = 0;
    finishedFor = null;          /* فصل جديد: الفلاج بيتصفّر علشان الإعادة تشتغل */
    chOpenTs = Date.now();
    chStartAt = r.start;
    try { a.currentTime = r.start; } catch (e) {}
    /* stream: الميتاداتا لسه ما وصلتش، فالـseek بيضيع — نعيده أول ما توصل */
    if (a.readyState < 1) {
      a.addEventListener("loadedmetadata", function () { try { a.currentTime = r.start; } catch (e) {} }, { once: true });
    }
    var p = a.play();
    if (p && p.catch) p.catch(function () {
      /* play() بترفض متأخر (ملف 500 / نت وقع): لازم تنتهي بنفس زرار «حاول تاني»
         والرسالة، مش بعلم صامت. وبنمسح النسخة الفاسدة من الكاش علشان المحاولة التانية تنزّل من جديد. */
      playing = false;
      try { delete mem[curId]; } catch (e) {}
      try { paint(); } catch (e) {}
      audioFailed(st, btn);
    });
    playing = true;
    try { if (window.R) R.playing = true; } catch (e) {}
    paint();
    return true;
  }

  async function playSentence(st, ch, si) {
    if (!st || !has(st.id)) return false;
    var aid = aidFor(st.id, ch);
    if (!aid) return false;
    if (!mem[aid]) { try { await prepare(aid); } catch (e) { return false; } }
    var d = mem[aid], s = null;
    for (var i = 0; i < d.map.length; i++) {
      if (d.map[i].ch === ch && d.map[i].si === si) { s = d.map[i]; break; }
    }
    if (!s) return false;
    curId = aid;
    var a = audio();
    a.src = d.url;
    a.onended = null;
    a.ontimeupdate = onTime;
    finishedFor = null;
    chOpenTs = Date.now();
    chStartAt = s.start;
    try { a.currentTime = s.start; } catch (e) {}
    if (a.readyState < 1) {
      a.addEventListener("loadedmetadata", function () { try { a.currentTime = s.start; } catch (e) {} }, { once: true });
    }
    stopAt = s.end + 0.15;
    var p = a.play();
    if (p && p.catch) p.catch(function () {
      playing = false;
      try { delete mem[curId]; } catch (e) {}
      try { paint(); } catch (e) {}
      audioFailed(st, null);
    });
    playing = true;
    hl(si);
    paint();
    return true;
  }

  /* كلمة مفردة: نسمّع الجملة اللي فيها الكلمة من الصوت المسجّل */
  function sayText(text, cb) {
    var st = window.R && R.story;
    if (!st || !has(st.id)) return false;
    var w = String(text || "").toLowerCase().match(/[a-z']+/);
    if (!w) return false;
    var word = w[0];
    var chs = st.chapters || [];
    for (var ci = 0; ci < chs.length; ci++) {
      var sents = chs[ci].sentences || [];
      for (var si = 0; si < sents.length; si++) {
        var en = String(sents[si].en || "").toLowerCase();
        var re = new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b");
        if (re.test(en)) {
          playSentence(st, ci, si).then(function () { if (cb) setTimeout(cb, 0); });
          return true;
        }
      }
    }
    return false;
  }

  function toggle(st, btn) {
    if (playing) { stop(); return; }
    if (!st || !has(st.id)) return;
    playChapter(st, window.R ? R.ch : 0, btn);
  }

  /* ===== واجهة المشغّل جوه شاشة القراءة ===== */
  /* فشل التحميل: رسالة واضحة + زرار «حاول تاني» بدل السكوت أو الانتظار */
  function audioFailed(st, btn) {
    try { if (btn) { btn.disabled = false; } } catch (e) {}
    var ab = document.getElementById("rAudio");
    var box = ab && ab.querySelector(".hkaud");
    if (box && !document.getElementById("hkAudRetry")) {
      var r = document.createElement("button");
      r.id = "hkAudRetry";
      r.type = "button";
      r.textContent = "🔄 حاول تاني";
      r.style.cssText = "margin:8px 0 0;padding:10px 14px;border-radius:12px;border:1px solid #3FD4C0;background:transparent;color:#3FD4C0;font:800 14px/1 inherit";
      r.onclick = function () {
        var t = document.getElementById("rAudio");
        if (t) { var x = document.getElementById("hkAudRetry"); if (x && x.parentNode) { x.parentNode.removeChild(x); } }
        playChapter(st, (window.R && R.ch) || 0, document.getElementById("hkAudBtn"));
      };
      box.appendChild(r);
    }
    var sync = document.getElementById("rSync");
    if (sync) { sync.textContent = "الصوت محتاج نت أول مرة (القصة بتيجي لوحدها، مش التطبيق كله). بعد التحميل بيشتغل أوفلاين."; }
    toast("مش قادر أنزّل الصوت — اتأكد من النت ودوس «حاول تاني»");
  }

  function decorate() {
    var ab = document.getElementById("rAudio");
    var st = window.R && R.story;
    if (!ab || !st) return;
    if (!has(st.id)) return;
    ab.innerHTML =
      '<div class="hkaud">' +
      '<button class="listenb" id="hkAudBtn"><i class=ic-hp></i> اسمع القصة</button>' +
      '<div class="hkaudbar"><span id="hkAudProg"></span></div>' +
      '<div class="audsync" id="rSync">بيتحمّل مرة واحدة ويتخزن على الجهاز — بعد كده بيشتغل من غير نت</div>' +
      '</div>';
    var b = document.getElementById("hkAudBtn");
    if (b) b.onclick = function () { toggle(st, b); };
    paint();
  }

  var style = document.createElement("style");
  style.textContent =
    ".hkaud{margin-top:6px}" +
    ".hkaudbar{height:4px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin:8px 0 6px}" +
    "#hkAudProg{display:block;height:100%;width:0;background:#1FBFA0;border-radius:4px;transition:width .25s linear}" +
    "#rText .sent.on{background:rgba(31,191,160,.16);border-radius:7px;box-shadow:0 0 0 3px rgba(31,191,160,.08)}" +
    "#rText .sent.on .ar{opacity:.95}" +
    "#rText .sent.hk-noaudio{opacity:.55;box-shadow:0 0 0 2px rgba(255,120,120,.35);border-radius:8px}" +
    "#rText .sent.hk-line-say{background:rgba(31,191,160,.16);border-radius:7px;box-shadow:0 0 0 3px rgba(31,191,160,.08)}";
  /* الكلمة اللي صوتها شغال: خلفية فاتحة + نص غامق مقروء (كان النص بيختفي جوه المستطيل) */
  var wstyle=document.createElement("style");
  wstyle.textContent="#rText .w.on,#rText .sent .w.on{background:#ffd9b0!important;color:#1a1206!important;border-radius:5px;box-shadow:none!important;padding:0 1px}";
  document.head.appendChild(wstyle);
  document.head.appendChild(style);

  /* اعتراض زرار «اتكلم» قبل هاندلر app.js */
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var pb = t.closest("#rPlay");
    if (pb && window.R && R.story && has(R.story.id)) {
      e.preventDefault(); e.stopPropagation();
      toggle(R.story, document.getElementById("hkAudBtn"));
      return;
    }
    var sen = t.closest("#rText .sent");
    if (sen && window.R && R.story && has(R.story.id)) {
      /* سطر محادثة (.hkdv) بيتلمس على كلمة في الأغلب، فلازم الضغطة على الكلمة تشغّل
         سطر التسجيل كمان. في القارئ العادي سيبنا الكلمة لزرارها زي ما هو. */
      var onWord = !!t.closest(".w");
      var isDlg = !!(sen.classList && sen.classList.contains("hkdv"));
      var si0 = +sen.dataset.s;
      /* سطر من غير توقيت بيتاخد هنا كمان (مش في القارئ بس): قبل كده الضغطة على كلمة
         في قصة كانت بتروح لهاندلر app.v5 اللي بيشغّل الفصل كله، فـonTime كان
         بيحرّك التظليل لسطر تاني والتظليل الصح مبيظهرش. */
      var timed0 = true;
      try { timed0 = hasTiming(R.story, R.ch, si0); } catch (x) { timed0 = true; }
      /* سويتش فحص: window.__hkForceUntimed = true (كل السطور) أو "ch:si" لسطر واحد.
         بيخلّي الدوسة تمشي على فرع «مفيش تسجيل» من غير ما نلمس ملفات الصوت. */
      try {
        var fu = window.__hkForceUntimed;
        if (fu === true || (typeof fu === "string" && fu === (R.ch + ":" + si0))) { timed0 = false; }
      } catch (x) {}
      /* الضغطة على كلمة لازم تفتح شيت الكلمة دايمًا — حتى لو السطر مالوش تسجيل.
         قبل كده الفرع ده كان بيعترض ضغطة الكلمة في السطور اللي مالهاش توقيت
         (cat · milk · but · is · why · late · ali) فالشيت مكانش بيفتح خالص. */
      if (!onWord || isDlg) {
        e.preventDefault(); e.stopPropagation();
        var si = si0;
        var pr = playSentence(R.story, R.ch, si);
        /* سطر من غير تسجيل: منسيبش التظليل يتحرك مع صوت شغال من قبل، وبنقولها بهدوء */
        if (pr && pr.then) {
          pr.then(function (ok) {
            if (ok) { return; }
            /* السطر مالوش تسجيل: يتظلل هو نفسه ويتقرا بـTTS — ممنوع التظليل يروح لسطر تاني */
            try { stop(); } catch (x) {}
            try { hlClear(); } catch (x) {}
            /* كلاس خاص بينا: hlClear/onTime بتشيل .on مع أي صوت شغال، فالتظليل كان بيختفي
               في نفس اللحظة. hk-line-say مش بيتلمس. */
            try { sen.classList.add("hk-line-say"); } catch (x) {}
            var txt = "";
            try {
              var ch0 = R.story.chapters[R.ch];
              var sn = ch0 && ch0.sentences && ch0.sentences[si];
              txt = (sn && sn.en) || sen.textContent || "";
            } catch (x) { txt = sen.textContent || ""; }
            /* ممنوع صوتين على نفس السطر: لو فيه توقيت للسطر ده يبقى التسجيل هو اللي يتشغّل،
               ومفيش TTS خالص — حتى لو playSentence رجعت false لسبب تاني. */
            var timed = false;
            try { timed = hasTiming(R.story, R.ch, si); } catch (x) { timed = false; }
            if (timed) { return; }
            var hasTts = false;
            try { hasTts = !!(window.speechSynthesis); } catch (x) {}
            if (hasTts && txt) {
              try {
                window.speak(txt, "en-US", (window.R && R.rate) || 1, function () {
                  try { sen.classList.remove("hk-line-say"); } catch (x) {}
                });
                /* لو المتصفح مابعتش onend: نشيلها بعد مدة معقولة */
                setTimeout(function () { try { sen.classList.remove("hk-line-say"); } catch (x) {} },
                  Math.min(12000, 1200 + String(txt).length * 90));
              } catch (x) {
                try { sen.classList.remove("hk-line-say"); } catch (x) {}
                try { toast("السطر ده مالوش تسجيل — جرّب سطر تاني"); } catch (x) {}
              }
            } else {
              try { sen.classList.remove("hk-line-say"); } catch (x) {}
              try { toast("السطر ده مالوش تسجيل — جرّب سطر تاني"); } catch (x) {}
            }
          });
        }
      }
    }
  }, true);

  /* غلاف renderChapter: يزرع المشغّل بعد كل رسم */
  var _render = window.renderChapter;
  if (typeof _render === "function") {
    window.renderChapter = function () {
      var out = _render.apply(this, arguments);
      try { decorate(); } catch (e) {}
      return out;
    };
  }

  /* TTS يبقى fallback صامت: مفيش رسالة «الصوت مش مدعوم» في وش المستخدم */
  var _speak = window.speak;
  window.speak = function (text, accent, rate, cb) {
    try { if (sayText(text, cb)) return; } catch (e) {}
    if (window.speechSynthesis && typeof _speak === "function") return _speak(text, accent, rate, cb);
    if (cb) cb();
  };

  window.HKAudio = {
    has: has,
    hasTiming: hasTiming,
    finish: finish,
    load: load,
    playChapter: playChapter,
    playSentence: playSentence,
    say: sayText,
    stop: stop,
    isPlaying: function () { return playing; }
  };
})();
