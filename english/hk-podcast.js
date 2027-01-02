/* حكايات · 🎧 بودكاست حكايات (اختياري بالكامل)
   حلقات استماع من قصصنا الأصلية نفسها: قائمة حسب المستوى، قائمة تشغيل
   بتكمّل للحلقة اللي بعدها، تحكم تشغيل/إيقاف وتقديم/رجوع جمل، سرعة
   حسب المستوى مع تحكم، نص وترجمة ودوس على الكلمة، مؤقّت نوم، وتقدم
   لكل حلقة. الاستماع اختياري ومش شرط لإكمال أي مستوى. */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : null;
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var RATES = { A1: 0.78, A2: 0.85, B1: 0.92, B2: 1.0, C1: 1.05, C2: 1.1 };
  var INTRO = 'أهلًا بيك في بودكاست حكايات 🦊 أنا حكّاوي، ودي حلقة استماع اختيارية على مهلك — اسمعها في أي وقت، ومش شرط خالص عشان تكمّل مستواك.';

  function episodes(list, level) {
    return (list || []).filter(function (s) {
      return s && s.id && (!level || s.level === level);
    }).map(function (s) {
      return {
        id: s.id, level: s.level || 'A1',
        title: s.title || '', titleAr: s.titleAr || s.title || '',
        minutes: Math.max(1, Math.round(Number(s.minutes) ||
          Math.max(2, (Number(s.words) || 180) / 60))),
        art: s.art || '', chapters: s.chapters && s.chapters.length
          ? s.chapters.length : (Number(s.chapters) || 1)
      };
    });
  }
  function storySentences(story) {
    var out = [];
    ((story && story.chapters) || []).forEach(function (ch, ci) {
      ((ch && ch.sentences) || []).forEach(function (s) {
        if (s && s.en) out.push({ en: String(s.en), ar: String(s.ar || ''), chapter: ci });
      });
    });
    return out;
  }
  function nextEpisode(list, id) {
    var eps = episodes(list);
    for (var i = 0; i < eps.length; i++) {
      if (eps[i].id === id) return eps[i + 1] || null;
    }
    return null;
  }
  var api = { episodes: episodes, storySentences: storySentences,
              nextEpisode: nextEpisode, INTRO: INTRO, RATES: RATES, optional: true };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  if (!root || typeof document === 'undefined') return;
  if (root.HKPodcast) return;
  root.HKPodcast = api;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function lsGet(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; }
    catch (e) { return d; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function curLevel() {
    try {
      var l = localStorage.getItem('hk_level_v1') || localStorage.getItem('hkLevel');
      if (LEVELS.indexOf(l) >= 0) return l;
    } catch (e) {}
    return 'A1';
  }
  function rateFor(level) {
    try {
      if (root.HKVoice && root.HKVoice.rateFor) return root.HKVoice.rateFor(level);
    } catch (e) {}
    return RATES[level] || 0.9;
  }
  function allStories() {
    var meta = root.HK_STORY_META || [];
    var full = root.STORIES || [];
    return meta.length ? meta : full;
  }
  function fullStory(id) {
    return (root.STORIES || []).filter(function (s) {
      return s && s.id === id && s.chapters && s.chapters.length;
    })[0] || null;
  }

  var CSS = '#hkPodcast{position:fixed;inset:0;z-index:1300;background:rgba(24,32,38,.72);display:flex;align-items:center;justify-content:center}' +
    '#hkPodcast .sheet{position:relative;transform:none;left:auto;right:auto;bottom:auto;margin:0 auto;border-radius:26px;background:#FFF8EF;color:#22303A;width:100%;max-width:680px;max-height:92dvh;overflow-y:auto;border-radius:26px 26px 0 0;padding:20px}' +
    '#hkPodcast h2{margin:0 0 6px}#hkPodcast .sub{color:#5A6B73;line-height:1.9;margin:0 0 12px}' +
    '#hkPodcast .row{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}' +
    '#hkPodcast button{border:0;border-radius:999px;padding:11px 16px;font-weight:900;cursor:pointer;background:#EAF7F5;color:#0B6B6B;min-height:48px}' +
    '#hkPodcast button.on{background:#0FA3A3;color:#fff}#hkPodcast button.main{background:#F77F36;color:#fff;width:100%;border-radius:16px}' +
    '#hkPodcast .ep{display:flex;gap:12px;align-items:center;width:100%;text-align:right;background:#fff;border:2px solid #F3E2CC;border-radius:16px;padding:12px;margin:8px 0;color:#22303A}' +
    '#hkPodcast .ep .cov{font-size:30px;flex:0 0 auto}#hkPodcast .ep small{display:block;color:#5A6B73;font-weight:700}' +
    '#hkPodcast .bar{height:10px;background:#F0E2D0;border-radius:999px;overflow:hidden;margin:10px 0}' +
    '#hkPodcast .bar i{display:block;height:100%;background:#0FA3A3;width:0}' +
    '#hkPodcast .sent{padding:8px 10px;border-radius:12px;line-height:1.9}#hkPodcast .sent.now{background:#EAF7F5}' +
    '#hkPodcast .sent .ar{color:#5A6B73;display:block}#hkPodcast .w{cursor:pointer;text-decoration:underline dotted}' +
    'body.hk-night #hkPodcast .sheet{background:#1D2A31;color:#FFF8EF}body.hk-night #hkPodcast .ep{background:#24363F;color:#FFF8EF;border-color:#33474F}' +
    'body.hk-night #hkPodcast .sub,body.hk-night #hkPodcast .ep small{color:#C7D6DB}';

  var rootEl = null, queue = [], qi = 0, sents = [], si = 0, playing = false,
      gen = 0, sleepAt = 0, showText = true, speedMul = 1, curEp = null;

  function progress() { return lsGet('hkPodcastProgress', {}); }
  function saveProgress() {
    if (!curEp || !sents.length) return;
    var p = progress();
    p[curEp.id] = { at: si, total: sents.length,
      pct: Math.round(si / sents.length * 100), done: si >= sents.length - 1 && !playing };
    lsSet('hkPodcastProgress', p);
  }
  function stopAudio() {
    gen++; playing = false;
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
    try { if (typeof root.stopPlay === 'function') root.stopPlay(); } catch (e) {}
  }
  function close() {
    stopAudio(); saveProgress();
    if (root.HKA11Y && rootEl) root.HKA11Y.release(rootEl);
    if (rootEl) { rootEl.remove(); rootEl = null; }
  }
  api.close = close;

  function speakSent() {
    if (!playing || si >= sents.length) { episodeDone(); return; }
    if (sleepAt && Date.now() >= sleepAt) {
      stopAudio(); renderPlayer('🌙 مؤقّت النوم خلص — تصبح على خير 🦊'); return;
    }
    var myGen = ++gen, s = sents[si];
    renderPlayer();
    if (!root.speechSynthesis || !root.SpeechSynthesisUtterance) {
      renderPlayer('الصوت مش متاح على الجهاز ده — النص والترجمة قدامك تقراهم على مهلك 💛');
      playing = false; return;
    }
    root.speechSynthesis.cancel();
    var u = new root.SpeechSynthesisUtterance(s.en.replace(/[“”«»]/g, ''));
    var accent = 'en-US';
    try { accent = localStorage.getItem('hkAccent') || 'en-US'; } catch (e) {}
    u.lang = accent;
    u.rate = Math.min(1.6, Math.max(0.5, rateFor(curEp.level) * speedMul));
    try { if (root.HKVoice && root.HKVoice.best) u.voice = root.HKVoice.best(accent); } catch (e) {}
    u.onend = function () {
      if (myGen !== gen || !playing) return;
      si++; saveProgress();
      setTimeout(speakSent, 350);
    };
    u.onerror = function () { if (myGen === gen) { playing = false; renderPlayer(); } };
    root.speechSynthesis.speak(u);
  }
  function episodeDone() {
    playing = false; saveProgress();
    var nxt = queue[qi + 1];
    if (nxt) { qi++; playEpisode(nxt, true); }
    else renderPlayer('🎉 خلصت الحلقات اللي في القائمة — برافو! الاستماع كان اختياري وانت اخترته 💛');
  }
  function playEpisode(ep, autoplay) {
    curEp = ep; si = 0; sents = [];
    var start = function () {
      var full = fullStory(ep.id);
      sents = storySentences(full);
      var p = progress()[ep.id];
      if (p && p.at > 0 && p.at < sents.length) si = p.at;
      playing = !!autoplay;
      renderPlayer(autoplay ? '' : 'دوس تشغيل لما تجهز 🎧');
      if (playing) speakSent();
    };
    if (fullStory(ep.id)) { start(); return; }
    renderPlayer('بنجهّز الحلقة… 🦊');
    if (root.HKStoryLoader && root.HKStoryLoader.load) {
      root.HKStoryLoader.load(ep.level, start);
    } else start();
  }

  function sheet(html) {
    rootEl.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="بودكاست حكايات">' + html + '</div>';
    var x = rootEl.querySelector('[data-x]');
    if (x) x.onclick = close;
  }
  function head(sub) {
    return '<div style="display:flex;justify-content:space-between;align-items:start">' +
      '<div><h2>🎧 بودكاست حكايات</h2><p class="sub">' + esc(sub) + '</p></div>' +
      '<button type="button" data-x="1" aria-label="إغلاق">✕</button></div>';
  }
  function viewList(level) {
    level = level || curLevel();
    queue = episodes(allStories(), level);
    var p = progress();
    sheet(head(INTRO) +
      '<div class="row" role="group" aria-label="المستوى">' + LEVELS.map(function (l) {
        return '<button type="button" data-lv="' + l + '"' +
          (l === level ? ' class="on" aria-pressed="true"' : '') + '>' + l + '</button>';
      }).join('') + '</div>' +
      '<p class="sub">الحلقات من قصص حكايات نفسها ومتاحة أوفلاين بعد أول فتح. دوس أي حلقة، واللي بعدها هتشتغل لوحدها.</p>' +
      queue.map(function (ep, i) {
        var pr = p[ep.id];
        return '<button type="button" class="ep" data-ep="' + i + '">' +
          '<span class="cov">🎧</span><span><b>' + esc(ep.titleAr) + '</b>' +
          '<small dir="ltr">' + esc(ep.title) + '</small>' +
          '<small>' + ep.level + ' · حوالي ' + ep.minutes + ' دقايق · ' + ep.chapters + ' فصول' +
          (pr ? ' · سمعت ' + pr.pct + '%' : '') + '</small></span></button>';
      }).join(''));
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-lv]'), function (b) {
      b.onclick = function () { stopAudio(); viewList(b.getAttribute('data-lv')); };
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-ep]'), function (b) {
      b.onclick = function () { qi = +b.getAttribute('data-ep'); playEpisode(queue[qi], true); };
    });
  }
  function renderPlayer(note) {
    if (!rootEl || !curEp) return;
    var pct = sents.length ? Math.round(si / sents.length * 100) : 0;
    var rate = (rateFor(curEp.level) * speedMul).toFixed(2);
    sheet(head(note || INTRO) +
      '<h3 style="margin:4px 0">' + esc(curEp.titleAr) + '</h3>' +
      '<p class="sub"><span dir="ltr">' + esc(curEp.title) + '</span> · ' + curEp.level +
      ' · حوالي ' + curEp.minutes + ' دقايق · سرعة ' + rate + '×</p>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<p class="sub">جملة ' + Math.min(si + 1, sents.length || 1) + ' من ' + (sents.length || '…') +
      ' · حلقة ' + (qi + 1) + ' من ' + queue.length + ' في القائمة</p>' +
      '<div class="row">' +
      '<button type="button" data-act="back">⏪ ١٠ ثواني</button>' +
      '<button type="button" class="on" data-act="toggle">' + (playing ? '⏸ إيقاف' : '▶ تشغيل') + '</button>' +
      '<button type="button" data-act="fwd">١٠ ثواني ⏩</button>' +
      '<button type="button" data-act="nextEp">الحلقة اللي بعدها ›</button></div>' +
      '<div class="row"><span style="align-self:center;font-weight:800">السرعة:</span>' +
      [0.85, 1, 1.15].map(function (m) {
        return '<button type="button" data-speed="' + m + '"' +
          (speedMul === m ? ' class="on"' : '') + '>' + m + '×</button>';
      }).join('') +
      '<button type="button" data-act="text">' + (showText ? '🙈 اخفي النص' : '👀 اظهر النص والترجمة') + '</button></div>' +
      '<div class="row"><span style="align-self:center;font-weight:800">🌙 مؤقّت النوم:</span>' +
      [0, 10, 20, 30].map(function (m) {
        return '<button type="button" data-sleep="' + m + '">' + (m ? m + ' دقيقة' : 'من غير') + '</button>';
      }).join('') + '</div>' +
      '<p class="sub">الحلقات متاحة أوفلاين بعد أول فتح، لأنها من قصص التطبيق نفسها.</p>' +
      (showText ? '<div>' + sents.map(function (s, i) {
        return '<div class="sent' + (i === si ? ' now' : '') + '">' +
          '<span dir="ltr" lang="en">' + s.en.split(/\s+/).map(function (w) {
            return '<span class="w" data-w="' + esc(w.replace(/[^A-Za-z'-]/g, '')) + '">' + esc(w) + '</span>';
          }).join(' ') + '</span>' +
          (s.ar ? '<span class="ar">' + esc(s.ar) + '</span>' : '') + '</div>';
      }).join('') + '</div>' : '') +
      '<button type="button" class="main" data-act="list">رجوع لقائمة الحلقات</button>');
    var now = rootEl.querySelector('.sent.now');
    if (now && playing) now.scrollIntoView({ block: 'center', behavior: 'smooth' });
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-act]'), function (b) {
      b.onclick = function () {
        var act = b.getAttribute('data-act');
        if (act === 'toggle') {
          if (playing) { stopAudio(); saveProgress(); renderPlayer(); }
          else { playing = true; speakSent(); }
        } else if (act === 'back' || act === 'fwd') {
          /* ±١٠ ثواني تقريبًا = ٣ جمل في سرعات المستويات */
          si = Math.max(0, Math.min(sents.length - 1, si + (act === 'fwd' ? 3 : -3)));
          saveProgress();
          if (playing) speakSent(); else renderPlayer();
        } else if (act === 'nextEp') {
          stopAudio();
          if (queue[qi + 1]) { qi++; playEpisode(queue[qi], true); }
          else renderPlayer('دي آخر حلقة في قائمة المستوى ده 🦊');
        } else if (act === 'text') { showText = !showText; renderPlayer(); }
        else if (act === 'list') { stopAudio(); saveProgress(); viewList(curEp.level); }
      };
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-speed]'), function (b) {
      b.onclick = function () {
        speedMul = parseFloat(b.getAttribute('data-speed')) || 1;
        if (playing) speakSent(); else renderPlayer();
      };
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-sleep]'), function (b) {
      b.onclick = function () {
        var m = +b.getAttribute('data-sleep');
        sleepAt = m ? Date.now() + m * 60000 : 0;
        renderPlayer(m ? '🌙 هيقف بعد ' + m + ' دقيقة — نوم هادي' : 'مؤقّت النوم اتلغى');
      };
    });
    Array.prototype.forEach.call(rootEl.querySelectorAll('.w'), function (el) {
      el.onclick = function () {
        var w = el.getAttribute('data-w');
        if (!w) return;
        var full = fullStory(curEp.id);
        var ar = full && full.gloss ? (full.gloss[w] || full.gloss[w.toLowerCase()]) : '';
        if (typeof root.toast === 'function') {
          root.toast(w + (ar ? ' = ' + ar : ''));
        }
        try {
          if (root.speechSynthesis) {
            var wasPlaying = playing; stopAudio();
            var u = new root.SpeechSynthesisUtterance(w);
            u.lang = 'en-US'; u.rate = rateFor(curEp.level);
            root.speechSynthesis.speak(u);
            if (wasPlaying) setTimeout(function () { playing = true; speakSent(); }, 900);
          }
        } catch (e) {}
      };
    });
  }
  function open(level) {
    if (!document.getElementById('hkPodcastCSS')) {
      var st = document.createElement('style');
      st.id = 'hkPodcastCSS'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    close();
    rootEl = document.createElement('div');
    rootEl.id = 'hkPodcast'; rootEl.dir = 'rtl';
    document.body.appendChild(rootEl);
    if (root.HKA11Y) root.HKA11Y.trap(rootEl, { close: close });
    rootEl.addEventListener('click', function (e) { if (e.target === rootEl) close(); });
    viewList(level);
  }
  api.open = open;
})();
