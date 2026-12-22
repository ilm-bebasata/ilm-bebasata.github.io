/* ================================================================
   حكايات · جلسة بعد الفصل — فهم + مفردات + نطق
   hk-chapter-session.js · ES5 · بدون مكتبات · بدون شبكة
   بعد آخر سطر في أي فصل بيظهر كارت «جلسة الفصل». الجلسة 3 مراحل:
     1) فهم: أسئلة على الفصل (من بنك reading.js لو موجود، وإلا أسئلة
        «كمّل الجملة» من جمل الفصل نفسه).
     2) مفردات: 4 كلمات أساسية من القصة — عربي لحد B1، وتعريف إنجليزي
        من B2 وطالع. الكلمة الصح بتتحفظ في مكتبة المستخدم.
     3) نطق: اسمع الجملة → قولها → تقييم بالميكروفون (SpeechRecognition)
        أو تأكيد شخصي لو المتصفح مش بيدعم.
   ================================================================ */
(function () {
  'use strict';
  if (window.HKSESS) return;

  var K = 'hk_sess_v1';
  var STOP = ('the a an and or but so that this these those of to in on at for with from by as is are was were be been being it its he she they we you i his her their our your my me him them us do does did not no if then there here what which who when where why how all also just only about into over under than more most much many can could will would shall should may might must have has had one two').split(' ').reduce(function (o, w) { o[w] = 1; return o; }, {});

  function $(id) { return document.getElementById(id); }
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.appendChild(document.createTextNode(txt)); return e; }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function store() { try { return JSON.parse(lsGet(K, '{}')) || {}; } catch (e) { return {}; } }
  function saveStore(o) { lsSet(K, JSON.stringify(o)); }
  function best(id, ci) { var s = store()[id + ':' + ci]; return s || null; }
  function setBest(id, ci, score, total) {
    var s = store(), k = id + ':' + ci, old = s[k];
    if (!old || score > old.b) s[k] = { b: score, t: total, ts: Date.now() };
    saveStore(s);
  }

  function story() { return (window.R && R.story) ? R.story : null; }
  function chIdx() { return (window.R && typeof R.ch === 'number') ? R.ch : 0; }
  function inReader() { var s = $('s-read'); return !!(s && /(^|\s)on(\s|$)/.test(s.className)); }
  function level() { var st = story(); return st && st.level ? String(st.level).toUpperCase() : 'A1'; }
  function isPlus() { var l = level(); return l === 'B2' || l === 'C1' || l === 'C2'; }
  function ar2en(t) { return String(t || ''); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, ''); }

  var CSS = [
    '.hks-card{margin:14px 0 4px;background:#16232A;border:1px solid #2E4048;border-radius:16px;padding:14px;direction:rtl}',
    '.hks-card .hks-t{font:800 15px/1.4 "Cairo",system-ui,sans-serif;color:#EAF3F8;margin:0 0 4px}',
    '.hks-card .hks-s{font:600 12.5px/1.6 "Cairo",system-ui,sans-serif;color:#9FB4C0;margin:0 0 10px}',
    '.hks-card .hks-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    '.hks-card button{font:800 13px/1 "Cairo",system-ui,sans-serif;border-radius:12px;padding:10px 14px;border:0;background:#93D333;color:#0B1A10;cursor:pointer}',
    '.hks-card .hks-best{font:700 12px/1.4 "Cairo",system-ui,sans-serif;color:#9FB4C0}',
    '.hks-ov{position:fixed;top:0;left:0;right:0;bottom:0;z-index:960;background:rgba(6,12,16,.9);display:flex;align-items:flex-start;justify-content:center;padding:16px;overflow:auto}',
    '.hks-in{width:100%;max-width:460px;background:#13212A;border:1px solid #2E4048;border-radius:20px;padding:16px;direction:rtl;color:#E6F0F5;font-family:"Cairo",system-ui,sans-serif;margin:auto}',
    '.hks-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}',
    '.hks-top .hks-stage{font:800 13px/1.4 "Cairo",system-ui,sans-serif;color:#93D333}',
    '.hks-top .hks-count{font:700 12px/1.4 "Cairo",system-ui,sans-serif;color:#9FB4C0;margin-right:auto}',
    '.hks-top .hks-x{width:32px;height:32px;border-radius:10px;background:#1E2E36;border:1px solid #3E5260;color:#DCE6ED;font:400 18px/1 "Cairo",sans-serif;cursor:pointer}',
    '.hks-bar{height:6px;border-radius:4px;background:#1E2E36;overflow:hidden;margin-bottom:14px}',
    '.hks-bar i{display:block;height:100%;background:#93D333;transition:width .25s}',
    '.hks-q{font:800 16.5px/1.7 "Cairo",system-ui,sans-serif;color:#EAF3F8;margin:0 0 10px}',
    '.hks-sen{font-family:"Lora",Georgia,serif;font-size:16px;line-height:1.8;color:#DCE6ED;direction:ltr;text-align:left;background:#182731;border:1px solid #2E4048;border-radius:12px;padding:10px 12px;margin:0 0 12px}',
    '.hks-opts{display:flex;flex-direction:column;gap:8px}',
    '.hks-opt{text-align:right;background:#1B2A31;border:1px solid #37464F;border-radius:12px;padding:12px;color:#E6F0F5;font:700 14px/1.5 "Cairo",system-ui,sans-serif;cursor:pointer}',
    '.hks-opt.ok{background:#1E3320;border-color:#3E7B2E;color:#D6F7B0}',
    '.hks-opt.bad{background:#3A1F1F;border-color:#8B3A3A;color:#FFD6D6}',
    '.hks-fb{margin-top:12px;font:700 13.5px/1.7 "Cairo",system-ui,sans-serif;color:#DCE6ED;background:#182731;border:1px solid #2E4048;border-radius:12px;padding:10px 12px}',
    '.hks-fb b{color:#93D333}',
    '.hks-next{width:100%;margin-top:12px;background:#93D333;color:#0B1A10;border:0;border-radius:14px;padding:13px;font:800 14px/1 "Cairo",system-ui,sans-serif;cursor:pointer}',
    '.hks-mic{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}',
    '.hks-mic button{flex:1;min-width:120px;background:#1B2A31;border:1px solid #37464F;color:#E6F0F5;border-radius:13px;padding:12px;font:800 13px/1 "Cairo",system-ui,sans-serif;cursor:pointer}',
    '.hks-mic button.rec{background:#C0392B;border-color:#C0392B;color:#fff}',
    '.hks-words{display:flex;flex-wrap:wrap;gap:6px;direction:ltr;justify-content:flex-start;margin-top:10px}',
    '.hks-w{font:700 13px/1 "Cairo",system-ui,sans-serif;padding:6px 9px;border-radius:9px;background:#1E3320;color:#D6F7B0;border:1px solid #3E7B2E}',
    '.hks-w.miss{background:#3A1F1F;color:#FFD6D6;border-color:#8B3A3A}',
    '.hks-big{font:900 34px/1 "Cairo",system-ui,sans-serif;color:#93D333;text-align:center;margin:10px 0 4px}',
    '.hks-sum{font:700 13.5px/1.8 "Cairo",system-ui,sans-serif;color:#DCE6ED;text-align:center;margin:0 0 14px}'
  ].join('');

  function injectCSS() {
    if ($('hksStyle')) return;
    var st = document.createElement('style');
    st.id = 'hksStyle';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.body).appendChild(st);
  }

  /* ---------------- بناء الأسئلة ---------------- */
  function bankQ(st, ci) {
    try {
      if (window.HKREAD && typeof HKREAD.questionsFor === 'function') {
        var q = HKREAD.questionsFor(st.id, ci);
        if (q && q.length) return q.map(function (x) {
          return { q: x.q, o: x.o.slice(), a: x.a, src: x.s };
        });
      }
    } catch (e) {}
    return null;
  }

  function autoQ(st, ci) {
    var ch = st.chapters[ci], out = [], sents = ch.sentences || [];
    var pool = [], i, j;
    for (i = 0; i < sents.length; i++) {
      var toks = norm(sents[i].en).split(' ');
      for (j = 0; j < toks.length; j++) {
        var w = toks[j];
        if (w.length >= 5 && !STOP[w] && pool.indexOf(w) < 0) pool.push(w);
      }
    }
    var order = shuffle(sents.map(function (_, k) { return k; })).filter(function (k) {
      return (sents[k].en || '').split(' ').length >= 6;
    });
    for (var n = 0; n < order.length && out.length < 3; n++) {
      var si = order[n], txt = sents[si].en;
      var words = txt.split(/\s+/), cand = [], k;
      for (k = 1; k < words.length; k++) {
        var clean = norm(words[k]);
        if (clean.length >= 5 && !STOP[clean]) cand.push({ k: k, w: words[k], c: clean });
      }
      if (!cand.length) continue;
      var pick = cand[Math.floor(Math.random() * cand.length)];
      var others = pool.filter(function (w) { return w !== pick.c && Math.abs(w.length - pick.c.length) <= 3; });
      if (others.length < 2) continue;
      others = shuffle(others).slice(0, 2);
      var blanked = words.slice(); blanked[pick.k] = '____';
      var opts = shuffle([pick.c, others[0], others[1]]);
      out.push({
        q: 'كمّل الجملة بالكلمة الصح:',
        sen: blanked.join(' '),
        o: opts,
        a: opts.indexOf(pick.c),
        src: si
      });
    }
    return out;
  }

  /* ---------------- المفردات ---------------- */
  function vocabQ(st) {
    var keys = (st.key || []).filter(function (k) { return k && k.w; });
    if (!keys.length) return [];
    var out = [], plus = isPlus();
    var defs = keys.map(function (k) {
      var d = (window.HKLV && HKLV.def) ? HKLV.def(k.w) : null;
      return { w: k.w, ar: k.ar, en: d };
    });
    var usable = plus ? defs.filter(function (d) { return !!d.en; }) : defs.filter(function (d) { return !!d.ar; });
    if (!usable.length) usable = defs.filter(function (d) { return !!d.ar; });
    usable = shuffle(usable.slice()).slice(0, 4);
    for (var i = 0; i < usable.length; i++) {
      var right = plus && usable[i].en ? usable[i].en : usable[i].ar;
      var pool = usable.filter(function (x, ix) { return ix !== i; })
        .map(function (x) { return (plus && x.en) ? x.en : x.ar; })
        .filter(function (x) { return x && x !== right; });
      if (pool.length < 2) continue;
      var opts = shuffle([right].concat(shuffle(pool).slice(0, 2)));
      out.push({ w: usable[i].w, ar: usable[i].ar, right: right, o: opts, a: opts.indexOf(right) });
    }
    return out;
  }

  /* ---------------- النطق ---------------- */
  function pronSentence(st, ci) {
    var sents = (st.chapters[ci].sentences || []).filter(function (s) {
      var n = (s.en || '').split(/\s+/).length;
      return n >= 5 && n <= 13;
    });
    if (!sents.length) sents = st.chapters[ci].sentences || [];
    return sents.length ? sents[Math.floor(Math.random() * sents.length)].en : '';
  }

  /* ---------------- الجلسة ---------------- */
  var OV = null, ST = null;

  function close() {
    if (OV && OV.parentNode) OV.parentNode.removeChild(OV);
    OV = null; ST = null;
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }

  function start(id, ci) {
    var st = (window.STORIES || []).filter(function (s) { return s.id === id; })[0];
    if (!st) return;
    var comp = bankQ(st, ci) || autoQ(st, ci);
    ST = {
      st: st, ci: ci, stage: 1, i: 0, score: 0, total: 0,
      comp: comp || [], voc: vocabQ(st), pron: pronSentence(st, ci),
      stageScore: 0, done: {}
    };
    if (!OV) {
      OV = el('div', 'hks-ov');
      OV.id = 'hksOv';
      OV.setAttribute('data-hk-keep', '1');
      var box = el('div', 'hks-in');
      box.id = 'hksIn';
      OV.appendChild(box);
      document.body.appendChild(OV);
    }
    render();
  }

  function head(title, count, pct) {
    var h = el('div', 'hks-top');
    h.appendChild(el('div', 'hks-stage', title));
    if (count) h.appendChild(el('div', 'hks-count', count));
    var x = el('button', 'hks-x', '\u2715');
    x.onclick = close;
    h.appendChild(x);
    var b = el('div', 'hks-bar');
    var i = el('i');
    i.style.width = Math.max(4, Math.min(100, pct)) + '%';
    b.appendChild(i);
    return [h, b];
  }

  function render() {
    var box = $('hksIn');
    if (!box || !ST) return;
    box.innerHTML = '';
    var st = ST.st;

    if (ST.stage === 1) return renderComp(box);
    if (ST.stage === 2) return renderVoc(box);
    if (ST.stage === 3) return renderPron(box);
    return renderEnd(box);
  }

  function renderComp(box) {
    var q = ST.comp[ST.i];
    var n = ST.comp.length;
    var pct = (ST.score / Math.max(1, ST.total)) * 100;
    head('1 · فهم الفصل', q ? ('سؤال ' + (ST.i + 1) + ' من ' + n) : '', pct).forEach(function (e) { box.appendChild(e); });
    if (!q) { ST.stage = 2; ST.i = 0; return render(); }
    box.appendChild(el('div', 'hks-q', q.q));
    if (q.sen) box.appendChild(el('div', 'hks-sen', q.sen));
    var opts = el('div', 'hks-opts');
    q.o.forEach(function (txt, k) {
      var b = el('button', 'hks-opt', txt);
      b.onclick = function () { answerComp(box, q, k, opts); };
      opts.appendChild(b);
    });
    box.appendChild(opts);
  }

  function answerComp(box, q, k, opts) {
    var ok = (k === q.a);
    var kids = opts.querySelectorAll('.hks-opt');
    for (var i = 0; i < kids.length; i++) kids[i].disabled = true;
    kids[k].className = 'hks-opt ' + (ok ? 'ok' : 'bad');
    if (!ok) kids[q.a].className = 'hks-opt ok';
    ST.total++; if (ok) ST.score++;
    var fb = el('div', 'hks-fb');
    fb.innerHTML = ok ? '<b>صح ✓</b>' : '<b>الإجابة الصح:</b> ' + q.o[q.a];
    box.appendChild(fb);
    var nx = el('button', 'hks-next', ST.i + 1 < ST.comp.length ? 'السؤال اللي بعده ›' : 'المفردات ›');
    nx.onclick = function () {
      ST.i++;
      if (ST.i >= ST.comp.length) { ST.stage = 2; ST.i = 0; }
      render();
    };
    box.appendChild(nx);
    nx.scrollIntoView({ block: 'nearest' });
  }

  function renderVoc(box) {
    var q = ST.voc[ST.i];
    var n = ST.voc.length;
    var pct = (ST.score / Math.max(1, ST.total)) * 100;
    head('2 · مفردات الفصل', q ? ('كلمة ' + (ST.i + 1) + ' من ' + n) : '', pct).forEach(function (e) { box.appendChild(e); });
    if (!q) { ST.stage = 3; return render(); }
    box.appendChild(el('div', 'hks-q', 'إيه معنى الكلمة دي؟'));
    box.appendChild(el('div', 'hks-sen', q.w));
    var opts = el('div', 'hks-opts');
    q.o.forEach(function (txt, k) {
      var b = el('button', 'hks-opt', txt);
      b.style.direction = isPlus() ? 'ltr' : 'rtl';
      b.style.textAlign = isPlus() ? 'left' : 'right';
      b.onclick = function () { answerVoc(box, q, k, opts); };
      opts.appendChild(b);
    });
    box.appendChild(opts);
  }

  function answerVoc(box, q, k, opts) {
    var ok = (k === q.a);
    var kids = opts.querySelectorAll('.hks-opt');
    for (var i = 0; i < kids.length; i++) kids[i].disabled = true;
    kids[k].className = 'hks-opt ' + (ok ? 'ok' : 'bad');
    if (!ok) kids[q.a].className = 'hks-opt ok';
    ST.total++; if (ok) ST.score++;
    if (ok) markWord(q);
    var fb = el('div', 'hks-fb');
    fb.innerHTML = ok ? '<b>صح ✓</b> اتحفظت في كلماتك' : '<b>الصح:</b> ' + q.right + (q.ar ? ' — ' + q.ar : '');
    box.appendChild(fb);
    var nx = el('button', 'hks-next', ST.i + 1 < ST.voc.length ? 'الكلمة اللي بعدها ›' : 'النطق ›');
    nx.onclick = function () {
      ST.i++;
      if (ST.i >= ST.voc.length) { ST.stage = 3; }
      render();
    };
    box.appendChild(nx);
    nx.scrollIntoView({ block: 'nearest' });
  }

  function markWord(q) {
    try {
      if (typeof S === 'undefined' || !S.words) return;
      var key = norm(q.w);
      if (!key) return;
      S.words[key] = { en: q.w, ar: q.ar || '', story: ST.st.id, ctx: '', ts: Date.now() };
      if (typeof save === 'function') save();
    } catch (e) {}
  }

  function renderPron(box) {
    var pct = (ST.score / Math.max(1, ST.total)) * 100;
    head('3 · نطق', '', pct).forEach(function (e) { box.appendChild(e); });
    box.appendChild(el('div', 'hks-q', 'اسمع الجملة، وبعدين قولها بصوتك'));
    box.appendChild(el('div', 'hks-sen', ST.pron));
    var mic = el('div', 'hks-mic');
    var play = el('button', '', '\u25B6 اسمع');
    play.onclick = function () { speak(ST.pron, 0.85); };
    var rec = el('button', '', '\u25CF سجّل صوتك');
    rec.onclick = function () { listen(rec, box); };
    mic.appendChild(play); mic.appendChild(rec);
    box.appendChild(mic);
    box.appendChild(el('div', 'hks-fb', 'لو الميكروفون مش شغال، اسمع الجملة وقولها 3 مرات وبعدها اضغط «قلتها صح».'));
    var self = el('button', 'hks-next', 'قلتها صح ✓');
    self.onclick = function () {
      ST.total++; ST.score++;
      finish();
    };
    box.appendChild(self);
    var skip = el('button', 'hks-next', 'تخطي');
    skip.style.background = '#1B2A31';
    skip.style.color = '#DCE6ED';
    skip.onclick = function () { ST.total++; finish(); };
    box.appendChild(skip);
  }

  function speak(txt, rate) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(txt));
      u.lang = 'en-US'; u.rate = rate || 0.9;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  function listen(btn, box) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { speak(ST.pron, 0.85); return; }
    var r = new SR();
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
    btn.className = 'rec'; btn.textContent = '● بيتسجل…';
    r.onresult = function (ev) {
      var said = ev.results[0][0].transcript || '';
      scorePron(box, said);
    };
    r.onerror = function () {
      btn.className = ''; btn.textContent = '\u25CF سجّل صوتك';
    };
    r.onend = function () {
      btn.className = ''; btn.textContent = '\u25CF سجّل تاني';
    };
    try { r.start(); } catch (e) { btn.className = ''; btn.textContent = '\u25CF سجّل صوتك'; }
  }

  function scorePron(box, said) {
    var want = norm(ST.pron).split(' ');
    var got = norm(said).split(' ');
    var hit = 0, marks = [];
    for (var i = 0; i < want.length; i++) {
      var ok = got.indexOf(want[i]) > -1;
      if (ok) hit++;
      marks.push({ w: want[i], ok: ok });
    }
    var pct = want.length ? Math.round((hit / want.length) * 100) : 0;
    var fb = el('div', 'hks-fb');
    fb.innerHTML = '<b>سمعت:</b> ' + (said || '—') + '<br><b>دقة النطق:</b> ' + pct + '%';
    box.appendChild(fb);
    var wrap = el('div', 'hks-words');
    marks.forEach(function (m) {
      var s = el('span', 'hks-w' + (m.ok ? '' : ' miss'), m.w);
      wrap.appendChild(s);
    });
    box.appendChild(wrap);
    ST.total++; if (pct >= 60) ST.score++;
    var nx = el('button', 'hks-next', 'خلص الجلسة ›');
    nx.onclick = finish;
    box.appendChild(nx);
  }

  function finish() {
    var st = ST.st, ci = ST.ci;
    setBest(st.id, ci, ST.score, ST.total);
    ST.stage = 4;
    render();
    ensureCard();
  }

  function renderEnd(box) {
    var st = ST.st, s = ST.score, t = Math.max(1, ST.total);
    var pct = Math.round((s / t) * 100);
    head('خلصت الجلسة', '', 100).forEach(function (e) { box.appendChild(e); });
    box.appendChild(el('div', 'hks-big', s + ' / ' + t));
    var msg = pct >= 90 ? 'ممتاز. الفصل ده اتحفظ.' : pct >= 60 ? 'كويس — راجع الجمل اللي غلطت فيها.' : 'اقرا الفصل تاني، وبعدها كرر الجلسة.';
    box.appendChild(el('div', 'hks-sum', msg));
    var nx = el('button', 'hks-next', 'الفصل اللي بعده ›');
    nx.onclick = function () {
      close();
      try {
        if (typeof nextChapter === 'function') nextChapter();
      } catch (e) {}
    };
    box.appendChild(nx);
    var again = el('button', 'hks-next', 'أعد الجلسة');
    again.style.background = '#1B2A31'; again.style.color = '#DCE6ED';
    again.onclick = function () { start(st.id, ST.ci); };
    box.appendChild(again);
    var closeB = el('button', 'hks-next', 'اقفل');
    closeB.style.background = '#1B2A31'; closeB.style.color = '#DCE6ED';
    closeB.onclick = close;
    box.appendChild(closeB);
  }

  /* ---------------- الكارت آخر الفصل ---------------- */
  function ensureCard() {
    var txt = $('rText');
    if (!txt || !txt.parentNode || !inReader()) return;
    var st = story();
    if (!st) return;
    var ci = chIdx();
    var sig = st.id + ':' + ci + ':' + level();
    var old = $('hksCard');
    if (old && old.getAttribute('data-sig') === sig) return;
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var b = best(st.id, ci);
    var card = el('div', 'hks-card');
    card.id = 'hksCard';
    card.setAttribute('data-sig', sig);
    card.appendChild(el('div', 'hks-t', 'جلسة الفصل'));
    card.appendChild(el('div', 'hks-s', '3 خطوات: فهم الفصل · مفردات · نطق — دقيقتين بس'));
    var row = el('div', 'hks-row');
    var go = el('button', '', 'ابدأ الجلسة ›');
    go.onclick = function (e) { if (e && e.preventDefault) e.preventDefault(); start(st.id, ci); };
    row.appendChild(go);
    row.appendChild(el('span', 'hks-best', b ? ('أحسن نتيجة ' + b.b + '/' + b.t) : 'لسه ما جربتهاش'));
    card.appendChild(row);
    var nav = txt.parentNode.querySelector('.chapnav');
    if (nav && nav.parentNode === txt.parentNode) txt.parentNode.insertBefore(card, nav);
    else txt.parentNode.appendChild(card);
  }

  function boot() {
    injectCSS();
    var rc = window.renderChapter;
    if (typeof rc === 'function' && !rc._hkSess) {
      var wrapped = function () {
        var r = rc.apply(this, arguments);
        try { ensureCard(); } catch (e) {}
        return r;
      };
      wrapped._hkSess = 1;
      window.renderChapter = wrapped;
    }
    document.addEventListener('keydown', function (e) {
      if (e && (e.key === 'Escape' || e.keyCode === 27) && OV) close();
    }, true);
    setInterval(function () { try { if (inReader()) ensureCard(); } catch (e) {} }, 1400);
    try { if (inReader()) ensureCard(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.HKSESS = { version: '1.0', start: start, close: close, autoQ: autoQ, vocabQ: vocabQ };
})();
