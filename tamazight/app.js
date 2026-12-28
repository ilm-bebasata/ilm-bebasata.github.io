(function () {
  "use strict";
  var D = window.CURRICULUM || { levels: [] };
  var LET = D.letters || {};
  var AUD = D.audioMap || {};
  var KEY = "tifinagh_v2";
  var S = { xp: 0, done: {}, streak: 0 };
  try { var raw = localStorage.getItem(KEY); if (raw) S = JSON.parse(raw) || S; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var PRAISE = ["أحسنت!", "برافو!", "تمام كده!", "إجابة صح!", "شغل نضيف!"];
  var AUDIO = new Audio();
  window.__lastAudio = null;
  function playFile(src) {
    if (!src) return;
    window.__lastAudio = src;
    try { AUDIO.pause(); } catch (e) {}
    AUDIO.src = src; AUDIO.currentTime = 0;
    var p = AUDIO.play(); if (p && p.catch) p.catch(function () {});
  }
  var AC = null;
  function tone(ok) {
    try {
      if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = new C(); }
      if (AC.state === "suspended") AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = "sine";
      o.frequency.value = ok ? 880 : 220;
      g.gain.value = 0.08;
      o.connect(g); g.connect(AC.destination);
      o.start(); o.stop(AC.currentTime + (ok ? 0.12 : 0.2));
    } catch (e) {}
  }

  var WORDS = {};
  (function () {
    (D.levels || []).forEach(function (L) {
      (L.units || []).forEach(function (u) {
        (u.lessons || []).forEach(function (l) {
          (l.items || []).forEach(function (it) {
            if (it.tifinagh && it.kind !== "letter") WORDS[it.tifinagh] = { latin: it.latin || "", ar: it.ar || "", en: it.en || "" };
          });
        });
      });
    });
  })();
  function wordCard(t) {
    var w = WORDS[t] || {};
    return "<div class='wcard'><div class='wtif'>" + t + "</div>" +
      (w.latin ? "<div class='wlat' dir='ltr'>" + w.latin + "</div>" : "") +
      (w.ar ? "<div class='war'>" + w.ar + "</div>" : "") + "</div>";
  }

  /* ================= المسار ================= */
  var curLevel = "pre-a1";
  function levelOf(id) { return D.levels.filter(function (l) { return l.id === id; })[0]; }

  function renderChips() {
    var box = $("levelChips"); box.innerHTML = "";
    D.levels.forEach(function (L) {
      var b = el("button", "chip" + (L.id === curLevel ? " on" : "") + (L.locked ? " lock" : ""));
      b.textContent = L.cefr + (L.locked ? " 🔒" : "");
      b.onclick = function () { if (L.locked) return; curLevel = L.id; renderChips(); renderPath(); };
      box.appendChild(b);
    });
  }

  function renderPath() {
    var L = levelOf(curLevel), wrap = $("pathWrap");
    wrap.innerHTML = "";
    $("hudXp").textContent = S.xp + " نقطة";
    $("hudStreak").textContent = Object.keys(S.done).length + " درس ✓";
    if (!L) return;
    if (L.locked) { wrap.appendChild(el("div", "unit", "<h3>" + L.titleAr + "</h3><div class='sub'>قريبًا</div>")); return; }
    var nextFound = false;
    (L.units || []).forEach(function (u) {
      var playable = (u.lessons || []).some(function (l) { return l.items && l.items.length; });
      var card = el("div", "unit");
      card.appendChild(el("h3", null, u.titleAr));
      card.appendChild(el("div", "sub", playable ? (u.lessons.length + " دروس") : "قريبًا"));
      var nodes = el("div", "nodes");
      (u.lessons || []).forEach(function (l, idx) {
        var done = !!S.done[l.id];
        var can = !!(l.items && l.items.length);
        var isNext = !done && can && !nextFound; if (isNext) nextFound = true;
        var b = el("button", "node" + (done ? " done" : "") + (isNext ? " now" : "") + (can ? "" : " lock"));
        b.innerHTML = "<span class='circle'>" + (done ? "✓" : (can ? (idx + 1) : "🔒")) + "</span>" +
          "<span class='lbl'>" + ((l.goalAr || l.titleAr || "").slice(0, 24)) + "</span>";
        if (can) b.onclick = function () { startLesson(l); };
        nodes.appendChild(b);
      });
      card.appendChild(nodes); wrap.appendChild(card);
    });
  }

  function go(id) {
    var list = document.querySelectorAll(".screen");
    for (var i = 0; i < list.length; i++) list[i].classList.toggle("on", list[i].id === id);
    var navs = document.querySelectorAll(".nav button");
    for (var j = 0; j < navs.length; j++) navs[j].classList.toggle("on", navs[j].getAttribute("data-nav") === id);
    window.scrollTo(0, 0);
  }

  /* ================= الدرس ================= */
  var Q = { queue: [], i: 0, correct: 0, wrong: 0, lesson: null, locked: false, streak: 0, mistakes: [], hearts: 5, answered: false };

  function startLesson(lesson) {
    Q.queue = lesson.items.slice();
    Q.i = 0; Q.correct = 0; Q.wrong = 0; Q.lesson = lesson; Q.locked = false; Q.streak = 0; Q.mistakes = []; Q.hearts = 5;
    go("sLesson");
    renderQ();
  }

  function paintHearts() {
    var h = ""; for (var i = 0; i < 5; i++) h += i < Q.hearts ? "❤" : "🤍";
    $("hearts").textContent = h;
  }
  function paintProgress() {
    var pct = Q.queue.length ? Math.round(Q.i / Q.queue.length * 100) : 0;
    var fill = $("pbarFill");
    fill.style.width = pct + "%";
    fill.style.background = pct >= 70 ? "#F2A03D" : "#3FD4C0";
  }

  function setFb() { $("fb").className = "fb"; $("fb").innerHTML = ""; $("fb").style.display = "none"; }
  function showSheet(kind, html) {
    var f = $("fb");
    f.className = "fb sheet " + kind;
    f.innerHTML = html;
    f.style.display = "block";
  }

  function renderQ() {
    var body = $("lessonBody");
    body.innerHTML = "";
    setFb();
    paintHearts();
    paintProgress();
    $("btnCheck").textContent = "تحقق";
    $("btnCheck").disabled = true;
    $("btnCheck").style.display = "block";
    Q.answered = false; Q.locked = false;

    if (Q.i >= Q.queue.length) { finishQueue(); return; }
    var it = Q.queue[Q.i];
    var ex = it.exercise;
    if (ex === "listen" && !AUD[it.audioUrl]) ex = "choice";
    if (it._prev) body.appendChild(el("div", "prevBadge", "PREVIOUS MISTAKE"));
    if (ex === "listen") return renderListen(it, body);
    if (ex === "choice") return renderChoice(it, body);
    if (ex === "write") return renderWrite(it, body);
    if (ex === "match") return renderMatch(it, body);
    if (ex === "order") return renderOrder(it, body);
    next();
  }

  function header(t) { return el("h2", "qTitle", t || ""); }

  function optionBtn(text) {
    var w = WORDS[text] || {};
    var b = el("button", "opt", "<span class='tif'>" + text + "</span>" +
      (w.latin ? "<small dir='ltr'>" + w.latin + "</small>" : ""));
    return b;
  }

  function chooseList(it, body, prompt) {
    body.appendChild(header(prompt));
    if (it.emoji) body.appendChild(el("div", "qemoji", it.emoji));
    var box = el("div", "opts" + (it.options.length <= 2 ? " two" : ""));
    var picked = null;
    it.options.forEach(function (t) {
      var o = optionBtn(t);
      o.onclick = function () {
        if (Q.answered) return;
        [].forEach.call(box.children, function (c) { c.classList.remove("sel"); });
        o.classList.add("sel"); picked = t;
        $("btnCheck").disabled = false;
      };
      box.appendChild(o);
    });
    body.appendChild(box);
    Q.check = function () {
      if (picked === null) return;
      var ok = picked === it.answer;
      markOptions(box, it.answer, picked, ok);
      judge(it, ok, it.answer);
    };
  }

  function markOptions(box, correct, picked, ok) {
    [].forEach.call(box.children, function (c) {
      c.classList.remove("sel");
      var txt = (c.querySelector(".tif") || c).textContent.trim();
      if (txt === correct) c.classList.add("ok");
      else if (txt === picked && !ok) c.classList.add("badChoice");
    });
  }

  function renderListen(it, body) {
    body.appendChild(header(it.promptAr || "اسمع واختار"));
    var b = el("button", "playBtn", "🔊 اسمع");
    b.onclick = function () { playFile(AUD[it.audioUrl]); };
    body.appendChild(b);
    playFile(AUD[it.audioUrl]);
    chooseList({ options: it.options, answer: it.answer }, body, "");
  }

  function renderChoice(it, body) { chooseList(it, body, it.promptAr || "اختار الإجابة الصح"); }

  function renderWrite(it, body) {
    body.appendChild(header(it.promptAr || "اكتب"));
    if (it.emoji) body.appendChild(el("div", "qemoji", it.emoji));
    if (it.ar) body.appendChild(el("div", "latin", it.ar));
    var inp = el("input", "writeIn");
    inp.setAttribute("autocapitalize", "off"); inp.setAttribute("autocomplete", "off");
    body.appendChild(inp);
    var target = String(it.answer || it.latin || "").toLowerCase().replace(/[^a-z]/g, "");
    inp.addEventListener("input", function () { $("btnCheck").disabled = !inp.value.trim(); });
    Q.check = function () {
      var v = inp.value.trim().toLowerCase().replace(/[^a-z]/g, "");
      judge(it, v === target, target);
    };
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 120);
  }

  /* بنك كلمات: الكلمة بتسيب مكانها رمادي، والضغط عليها بترجعها */
  function renderOrder(it, body) {
    body.appendChild(header(it.promptAr || "كوّن الكلمة"));
    var target = String(it.answer || it.tifinagh || "");
    var letters = (it.letters && it.letters.length) ? it.letters.slice() : target.split("");
    var slots = el("div", "seq");
    var bank = el("div", "bank");
    var picked = [];
    for (var i = 0; i < letters.length; i++) slots.appendChild(el("div", "slot"));
    function repaint() {
      slots.innerHTML = "";
      for (var i = 0; i < letters.length; i++) {
        var s = el("div", "slot" + (picked[i] ? " filled" : ""));
        if (picked[i]) { s.textContent = picked[i].ch; }
        slots.appendChild(s);
      }
      [].forEach.call(bank.children, function (b) {
        var used = picked.some(function (p) { return p.idx === +b.dataset.i; });
        b.classList.toggle("used", used);
      });
      $("btnCheck").disabled = picked.length === 0;
    }
    shuffle(letters).forEach(function (t, idx) {
      var b = el("button", "tile", t);
      b.dataset.i = idx;
      b.onclick = function () {
        if (Q.answered) return;
        var at = picked.findIndex(function (p) { return p.idx === idx; });
        if (at >= 0) { picked.splice(at, 1); repaint(); return; }
        picked.push({ idx: idx, ch: t });
        repaint();
      };
      bank.appendChild(b);
    });
    body.appendChild(slots);
    body.appendChild(bank);
    Q.check = function () {
      var made = picked.map(function (p) { return p.ch; }).join("");
      judge(it, made === target, target);
    };
    repaint();
  }

  /* مطابقة: بتخلص لوحدها من غير CHECK */
  function renderMatch(it, body) {
    body.appendChild(header(it.promptAr || "وصّل كل كلمة بمعناها"));
    var pairs = (it.pairs && it.pairs.length) ? it.pairs.slice(0, 4) : [{ tifinagh: it.tifinagh, ar: it.ar }];
    var left = el("div", "pairs"), right = el("div", "pairs");
    var sel = null, matched = 0;
    function pick(btn, key, side) {
      if (Q.answered || btn.classList.contains("done")) return;
      if (!sel) { sel = { btn: btn, key: key, side: side }; btn.classList.add("sel"); return; }
      if (sel.btn === btn) { btn.classList.remove("sel"); sel = null; return; }
      if (sel.side === side) { sel.btn.classList.remove("sel"); sel = { btn: btn, key: key, side: side }; btn.classList.add("sel"); return; }
      if (sel.key === key) {
        btn.classList.add("done"); btn.classList.remove("sel");
        sel.btn.classList.add("done"); sel.btn.classList.remove("sel");
        sel = null; matched++; tone(true);
        if (matched === pairs.length) { judge(it, true, ""); }
      } else {
        var prev = sel; sel = null;
        btn.classList.add("badChoice");
        setTimeout(function () { btn.classList.remove("badChoice"); if (prev) prev.btn.classList.remove("sel"); }, 500);
      }
    }
    shuffle(pairs).forEach(function (p) {
      var b = el("button", "pairBtn", p.tifinagh);
      b.onclick = function () { pick(b, p.tifinagh, "t"); };
      left.appendChild(b);
    });
    shuffle(pairs).forEach(function (p) {
      var b = el("button", "pairBtn", p.ar);
      b.onclick = function () { pick(b, p.tifinagh, "ar"); };
      right.appendChild(b);
    });
    body.appendChild(left); body.appendChild(right);
    $("btnCheck").style.display = "none";
  }

  function judge(it, ok, correct) {
    Q.answered = true;
    $("btnCheck").disabled = false;
    if (ok) {
      Q.correct++; Q.streak++;
      tone(true);
      var praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
      var extra = (it.kind !== "letter" && it.tifinagh) ? wordCard(it.tifinagh) : "";
      showSheet("good", "<div class='sheetTitle'>" + praise + "</div>" + extra +
        (Q.streak >= 3 ? "<div class='combo'>" + Q.streak + " IN A ROW</div>" : ""));
      $("btnCheck").textContent = "كمّل";
      $("btnCheck").className = "btn primary";
    } else {
      Q.wrong++; Q.streak = 0; Q.hearts = Math.max(0, Q.hearts - 1);
      paintHearts(); tone(false);
      it._prev = true;
      if (Q.mistakes.indexOf(it) < 0) Q.mistakes.push(it);
      showSheet("bad", "<div class='sheetTitle'>الإجابة الصح:</div><div class='sol'>" + (correct || "") + "</div>");
      $("btnCheck").textContent = "كمّل";
      $("btnCheck").className = "btn primary";
      if (Q.hearts === 0) setTimeout(refillModal, 400);
    }
    $("btnCheck").onclick = null;
    Q.nextPending = true;
  }

  function refillModal() {
    var w = el("div", "modal");
    w.innerHTML = "<div class='mbox'><h3>خلصت القلوب</h3><p class='muted'>القلوب بتترجع مجانًا — مفيش دفع.</p><button class='btn primary' id='refillBtn'>رجّع القلوب</button></div>";
    document.body.appendChild(w);
    $("refillBtn").onclick = function () { Q.hearts = 5; paintHearts(); w.remove(); };
  }

  function next() { Q.i++; renderQ(); }

  function finishQueue() {
    /* مراجعة الغلط الأول */
    if (Q.mistakes.length) {
      var list = Q.mistakes.slice();
      Q.mistakes = [];
      Q.queue = list.map(function (it) { it._prev = true; return it; });
      Q.i = 0;
      go("sMistakes");
      $("mistakeList").innerHTML = list.map(function (it) {
        return "<div class='mrow'>" + wordCard(it.tifinagh || "") + "</div>";
      }).join("");
      return;
    }
    finishLesson();
  }

  function finishLesson() {
    var total = Q.correct + Q.wrong;
    var pct = total ? Math.round(Q.correct / total * 100) : 100;
    S.done[Q.lesson.id] = { at: Date.now(), pct: pct };
    S.xp = (S.xp || 0) + 10 + (pct === 100 ? 5 : 0);
    save();
    $("doneFox").src = pct >= 60 ? "assets/png/fox-celebrate.png" : "assets/png/fox-cheer.png";
    $("doneTitle").textContent = pct >= 60 ? "برافو! خلصت الدرس" : "خلصت — كمّل وإنت بتتحسن";
    $("doneSub").textContent = Q.lesson.titleAr || "";
    $("doneStats").innerHTML = "<div>" + Q.correct + "/" + total + "<small>صح</small></div><div>" + pct + "%<small>دقة</small></div><div>+" + (10 + (pct === 100 ? 5 : 0)) + "<small>نقطة</small></div>";
    go("sDone");
  }

  /* ================= المصادر ================= */
  function renderSources() {
    var box = $("srcList"); box.innerHTML = "";
    var seen = {};
    D.levels.forEach(function (L) {
      (L.units || []).forEach(function (u) {
        (u.lessons || []).forEach(function (l) {
          (l.items || []).forEach(function (it) {
            if (!it.audioUrl || seen[it.audioUrl]) return;
            seen[it.audioUrl] = 1;
            var d = el("div", "src");
            d.innerHTML = "<b>" + (it.tifinagh || "") + " <span dir='ltr' style='color:#A9BDC4;font-size:13px'>" + (it.latin || "") + "</span>" +
              (it.ar ? "<span class='tag'>" + it.ar + "</span>" : "") + "</b>" +
              "<small>المتحدث: " + (it.speaker || "—") + " · الرخصة: " + (it.license || "—") + "</small>" +
              "<small>المصدر: " + (it.source || "—") + "</small><small>" + it.audioUrl + "</small>";
            box.appendChild(d);
          });
        });
      });
    });
    if (!box.children.length) box.innerHTML = "<div class='muted'>لسه مفيش تسجيلات.</div>";
  }

  /* ================= ربط ================= */
  $("btnCheck").onclick = function () {
    if (Q.nextPending) { Q.nextPending = false; next(); return; }
    if (typeof Q.check === "function") Q.check();
  };
  $("btnQuit").onclick = function () { go("sPath"); renderPath(); };
  $("btnDoneBack").onclick = function () { go("sPath"); renderPath(); };
  var mb = $("btnMistakeBack"); if (mb) mb.onclick = function () { Q.i = 0; go("sLesson"); renderQ(); };
  [].forEach.call(document.querySelectorAll(".nav button"), function (b) {
    b.onclick = function () {
      var t = b.getAttribute("data-nav");
      if (t === "sSources") renderSources();
      if (t === "sPath") renderPath();
      go(t);
    };
  });

  renderChips(); renderPath();
  window.TAM = { S: S, Q: Q, renderPath: renderPath, go: go };
})();
