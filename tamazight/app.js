(function () {
  "use strict";
  var D = window.CURRICULUM || { levels: [] };
  var LET = D.letters || {};
  var AUD = D.audioMap || {};
  var KEY = "tifinagh_v1";
  var S = { xp: 0, done: {} };

  try { var raw = localStorage.getItem(KEY); if (raw) S = JSON.parse(raw) || S; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var audio = new Audio();
  window.__lastAudio = null;
  function play(src) {
    if (!src) return;
    window.__lastAudio = src;
    try { audio.pause(); } catch (e) {}
    audio.src = src;
    audio.currentTime = 0;
    var p = audio.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* ---------- المسار ---------- */
  var curLevel = "pre-a1";
  function levelOf(id) { return D.levels.filter(function (l) { return l.id === id; })[0]; }

  function lessonList(level) {
    var out = [];
    (level.units || []).forEach(function (u) {
      (u.lessons || []).forEach(function (l) { if (l.items && l.items.length) out.push({ unit: u, lesson: l }); });
    });
    return out;
  }

  function renderChips() {
    var box = $("levelChips");
    box.innerHTML = "";
    D.levels.forEach(function (L) {
      var b = el("button", "chip" + (L.id === curLevel ? " on" : "") + (L.locked ? " lock" : ""));
      b.textContent = L.cefr + (L.locked ? " 🔒" : "");
      b.onclick = function () {
        if (L.locked) { return; }
        curLevel = L.id;
        renderChips();
        renderPath();
      };
      box.appendChild(b);
    });
  }

  function renderPath() {
    var L = levelOf(curLevel);
    var wrap = $("pathWrap");
    wrap.innerHTML = "";
    $("hudXp").textContent = S.xp + " نقطة";
    var total = Object.keys(S.done).length;
    $("hudStreak").textContent = total + " درس ✓";

    if (!L) return;
    if (L.locked) {
      wrap.appendChild(el("div", "unit", "<h3>" + L.titleAr + "</h3><div class='sub'>المستوى ده لسه مش جاهز — قريبًا</div>"));
      return;
    }
    var list = lessonList(L);
    var nextFound = false;
    (L.units || []).forEach(function (u) {
      var hasItems = (u.lessons || []).some(function (l) { return l.items && l.items.length; });
      var card = el("div", "unit");
      card.appendChild(el("h3", null, u.titleAr));
      card.appendChild(el("div", "sub", hasItems ? (u.lessons.length + " دروس · " + (u.kind === "letters" ? "حروف" : "كلمات")) : "قريبًا"));
      var nodes = el("div", "nodes");
      (u.lessons || []).forEach(function (l, idx) {
        var done = !!S.done[l.id];
        var playable = !!(l.items && l.items.length);
        var isNext = !done && playable && !nextFound;
        if (isNext) nextFound = true;
        var b = el("button", "node" + (done ? " done" : "") + (isNext ? " now" : "") + (playable ? "" : " lock"));
        b.innerHTML = "<span class='circle'>" + (done ? "✓" : (playable ? (idx + 1) : "🔒")) + "</span>" +
          "<span class='lbl'>" + ((l.goalAr || l.titleAr || "").slice(0, 24)) + "</span>";
        if (playable) b.onclick = function () { startLesson(L, u, l); };
        nodes.appendChild(b);
      });
      card.appendChild(nodes);
      wrap.appendChild(card);
    });
  }

  /* ---------- الدرس ---------- */
  var Q = { items: [], i: 0, correct: 0, wrong: 0, lesson: null, locked: false };

  function startLesson(L, u, lesson) {
    Q.items = lesson.items.slice();
    Q.i = 0; Q.correct = 0; Q.wrong = 0; Q.lesson = lesson; Q.locked = false;
    go("sLesson");
    renderQ();
  }

  function go(id) {
    var list = document.querySelectorAll(".screen");
    for (var i = 0; i < list.length; i++) list[i].classList.toggle("on", list[i].id === id);
    var navs = document.querySelectorAll(".nav button");
    for (var j = 0; j < navs.length; j++) navs[j].classList.toggle("on", navs[j].getAttribute("data-nav") === id);
    window.scrollTo(0, 0);
  }

  function letterOf(t) { return LET[t] || null; }

  /* كل كلمة بتتعرض بالتلاتة: تيفيناغ + لاتيني + عربي (والإنجليزي سطر صغير لو المحتوى فيه) */
  var WORDS = {};
  (function () {
    (D.levels || []).forEach(function (L) {
      (L.units || []).forEach(function (u) {
        (u.lessons || []).forEach(function (l) {
          (l.items || []).forEach(function (it) {
            if (it.tifinagh && it.kind !== 'letter') {
              WORDS[it.tifinagh] = { latin: it.latin || '', ar: it.ar || '', en: it.en || '', emoji: it.emoji || '' };
            }
          });
        });
      });
    });
  })();

  function wordCard(t, withTif) {
    var w = WORDS[t] || {};
    return "<div class='wcard'>" +
      (withTif ? "<div class='wtif'>" + t + "</div>" : "") +
      (w.latin ? "<div class='wlat' dir='ltr'>" + w.latin + "</div>" : "") +
      (w.ar ? "<div class='war'>" + w.ar + "</div>" : "") +
      (w.en ? "<div class='wen' dir='ltr'>" + w.en + "</div>" : "") +
      "</div>";
  }
  function distractors(except, n) {
    var pool = Object.keys(LET).filter(function (k) { return k !== except; });
    return shuffle(pool).slice(0, n);
  }

  var CHECK_MODE = "check";
  function resetCheck(label) {
    CHECK_MODE = "check";
    var b = $("btnCheck");
    b.textContent = label || "تحقق";
    b.disabled = true;
  }

  function setFb(ok, text) {
    var f = $("fb");
    f.className = "fb " + (ok ? "good" : "bad");
    f.textContent = text;
  }

  function renderQ() {
    var body = $("lessonBody");
    body.innerHTML = "";
    $("fb").textContent = "";
    $("fb").className = "fb";
    $("pbarFill").style.width = Math.round(Q.i / Q.items.length * 100) + "%";
    resetCheck("تحقق");

    if (Q.i >= Q.items.length) { finishLesson(); return; }
    var it = Q.items[Q.i];
    var ex = it.exercise;

    /* قاعدة الصوت: عنصر سمع من غير تسجيل ما يظهرش كتمرين سمع */
    if (ex === "listen" && !AUD[it.audioUrl]) ex = "choice";

    if (ex === "listen") return renderListen(it, body);
    if (ex === "choice") return renderChoice(it, body);
    if (ex === "write") return renderWrite(it, body);
    if (ex === "match") return renderMatch(it, body);
    if (ex === "order") return renderOrder(it, body);
    /* نوع مش معروف: نعديه */
    next();
  }

  function header(prompt) {
    return el("h2", "qTitle", prompt || "");
  }

  function optButton(text, sub) {
    var w = WORDS[text] || {};
    var extra = sub || w.latin || "";
    var o = el("button", "opt", "<span class='tif'>" + text + "</span>" + (extra ? "<small style='color:#A9BDC4;font-size:12px;display:block;direction:ltr'>" + extra + "</small>" : ""));
    return o;
  }

  function renderOptions(it, body, opts, correct, prompt) {
    body.appendChild(header(prompt));
    var box = el("div", "opts" + (opts.length <= 2 ? " two" : ""));
    var picked = null;
    opts.forEach(function (t) {
      var o = optButton(t, "");
      o.onclick = function () {
        if (Q.locked) return;
        [].forEach.call(box.children, function (c) { c.classList.remove("sel"); });
        o.classList.add("sel"); picked = t;
        $("btnCheck").disabled = false;
      };
      box.appendChild(o);
    });
    body.appendChild(box);
    Q.check = function () { if (picked === null) return; answer(picked === correct, correct, box, picked); };
    $("btnCheck").disabled = true;
  }

  function renderListen(it, body) {
    var prompt = it.promptAr || "اسمع واختار";
    body.appendChild(header(prompt));
    var b = el("button", "playBtn", "🔊 اسمع");
    b.onclick = function () { play(AUD[it.audioUrl]); };
    body.appendChild(b);
    play(AUD[it.audioUrl]);
    var opts = it.options && it.options.length ? it.options : [it.answer];
    renderOptions(it, body, opts, it.answer, "");
  }

  function renderChoice(it, body) {
    var prompt = it.promptAr || ("إيه معنى " + it.tifinagh + "؟");
    if (it.emoji) prompt = prompt + " " + it.emoji;
    var opts = (it.options && it.options.length) ? it.options : [it.answer];
    renderOptions(it, body, opts, it.answer, prompt);
  }

  function renderWrite(it, body) {
    body.appendChild(header(it.promptAr || "اكتب"));
    if (it.emoji) body.appendChild(el("div", "bigLetter", it.emoji));
    if (it.ar) body.appendChild(el("div", "latin", it.ar));
    body.appendChild(el("div", "muted", "اكتب نطق الكلمة بالحروف اللاتينية"));
    var inp = el("input", "writeIn");
    inp.setAttribute("autocapitalize", "off");
    inp.setAttribute("autocomplete", "off");
    body.appendChild(inp);
    var target = String(it.answer || it.latin || "").toLowerCase().replace(/[^a-z]/g, "");
    inp.addEventListener("input", function () { $("btnCheck").disabled = !inp.value.trim(); });
    Q.check = function () {
      var v = inp.value.trim().toLowerCase().replace(/[^a-z]/g, "");
      answer(v && v === target, target, null, null);
    };
    $("btnCheck").disabled = true;
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 150);
  }

  function renderMatch(it, body) {
    body.appendChild(header(it.promptAr || "وصّل كل كلمة بمعناها"));
    var pairs = (it.pairs && it.pairs.length) ? it.pairs : [{ tifinagh: it.tifinagh, ar: it.ar }];
    pairs = pairs.slice(0, 4);
    var left = el("div", "pairs");
    var right = el("div", "pairs");
    var sel = null, matched = 0;
    shuffle(pairs).forEach(function (p) {
      var b = el("button", "pairBtn", p.tifinagh);
      b.setAttribute("data-k", p.tifinagh);
      b.onclick = function () { pick(b, p.tifinagh, "t"); };
      left.appendChild(b);
    });
    shuffle(pairs).forEach(function (p) {
      var b = el("button", "pairBtn", p.ar);
      b.setAttribute("data-k", p.tifinagh);
      b.onclick = function () { pick(b, p.tifinagh, "ar"); };
      right.appendChild(b);
    });
    function pick(btn, key, side) {
      if (Q.locked || btn.classList.contains("done")) return;
      if (!sel) { sel = { btn: btn, key: key, side: side }; btn.classList.add("sel"); return; }
      if (sel.btn === btn) { btn.classList.remove("sel"); sel = null; return; }
      if (sel.side === side) { sel.btn.classList.remove("sel"); sel = { btn: btn, key: key, side: side }; btn.classList.add("sel"); return; }
      if (sel.key === key) {
        btn.classList.add("done"); btn.classList.remove("sel");
        sel.btn.classList.add("done"); sel.btn.classList.remove("sel");
        sel = null; matched++;
        setFb(true, "صح ✓");
        if (matched === pairs.length) { $("btnCheck").disabled = false; }
      } else {
        btn.classList.add("bad");
        var prev = sel; sel = null;
        setFb(false, "مش مطابق — جرّب تاني");
        setTimeout(function () { btn.classList.remove("bad"); if (prev) prev.btn.classList.remove("sel"); }, 600);
      }
    }
    body.appendChild(left);
    body.appendChild(right);
    Q.check = function () { answer(true, "", null, null); };
    $("btnCheck").disabled = true;
  }

  function renderOrder(it, body) {
    body.appendChild(header(it.promptAr || "رتّب الحروف"));
    var target = String(it.answer || it.tifinagh || "");
    var letters = (it.letters && it.letters.length) ? it.letters.slice() : target.split("");
    var seq = el("div", "seq");
    var picked = [];
    var pool = el("div", "opts two");
    shuffle(letters).forEach(function (t) {
      var b = el("button", "opt", "<span class='tif'>" + t + "</span>");
      b.onclick = function () {
        if (Q.locked || b.disabled) return;
        b.disabled = true; b.style.opacity = ".35";
        picked.push(t);
        var slot = seq.children[picked.length - 1];
        if (slot) { slot.textContent = t; slot.classList.add("filled"); }
        $("btnCheck").disabled = picked.length !== letters.length;
      };
      pool.appendChild(b);
    });
    for (var i = 0; i < letters.length; i++) seq.appendChild(el("div", "slot"));
    body.appendChild(seq);
    body.appendChild(pool);
    Q.check = function () { answer(picked.join("") === target, target, null, null); };
    $("btnCheck").disabled = true;
  }

  function answer(ok, correct, opts, picked) {
    Q.locked = true;
    $("btnCheck").disabled = true;
    if (opts) {
      [].forEach.call(opts.children, function (c) {
        c.classList.remove("sel");
        var txt = (c.querySelector(".tif") || c).textContent.trim();
        if (txt === correct) c.classList.add("ok");
        else if (picked && txt === picked) c.classList.add("bad");
      });
    }
    if (ok) { Q.correct++; setFb(true, "صح ✓"); } else { Q.wrong++; setFb(false, "الإجابة الصح: " + correct); }
    try {
      var it = Q.items[Q.i];
      if (it && it.kind !== "letter" && it.tifinagh) {
        var card = el("div", null, wordCard(it.tifinagh, true));
        card.style.margin = "10px 0";
        $("fb").appendChild(card);
      }
    } catch (e) {}
    CHECK_MODE = "next";
    $("btnCheck").textContent = "كمّل ›";
    $("btnCheck").disabled = false;
  }

  function next() {
    Q.locked = false;
    Q.i++;
    renderQ();
  }

  function finishLesson() {
    $("pbarFill").style.width = "100%";
    var total = Q.correct + Q.wrong;
    var pct = total ? Math.round(Q.correct / total * 100) : 100;
    S.done[Q.lesson.id] = { at: Date.now(), pct: pct };
    S.xp = (S.xp || 0) + 10 + (pct === 100 ? 5 : 0);
    save();
    $("doneFox").src = pct >= 60 ? "assets/png/fox-celebrate.png" : "assets/png/fox-cheer.png";
    $("doneTitle").textContent = pct >= 60 ? "برافو! خلصت الدرس" : "خلصت — وكمّل، إنت بتتحسن";
    $("doneSub").textContent = Q.lesson.titleAr || "";
    $("doneStats").innerHTML = "<div>" + Q.correct + "/" + total + "<small>صح</small></div><div>" + pct + "%<small>دقة</small></div><div>+" + (10 + (pct === 100 ? 5 : 0)) + "<small>نقطة</small></div>";
    go("sDone");
  }

  /* ---------- المصادر ---------- */
  function renderSources() {
    var box = $("srcList");
    box.innerHTML = "";
    var seen = {};
    D.levels.forEach(function (L) {
      (L.units || []).forEach(function (u) {
        (u.lessons || []).forEach(function (l) {
          (l.items || []).forEach(function (it) {
            if (!it.audioUrl) return;
            var k = it.audioUrl;
            if (seen[k]) return;
            seen[k] = 1;
            var d = el("div", "src");
            d.innerHTML = "<b>" + (it.tifinagh || "") + " <span style='color:#A9BDC4;font-size:13px;direction:ltr'>" + (it.latin || "") + "</span>" +
              (it.ar ? "<span class='tag'>" + it.ar + "</span>" : "") + "</b>" +
              "<small>المتحدث: " + (it.speaker || "—") + " · الرخصة: " + (it.license || "—") + "</small>" +
              "<small>المصدر: " + (it.source || "—") + "</small>" +
              "<small>" + it.audioUrl + "</small>";
            box.appendChild(d);
          });
        });
      });
    });
    if (!box.children.length) box.innerHTML = "<div class='muted'>لسه مفيش تسجيلات في المستويات المفتوحة.</div>";
  }

  /* ---------- ربط ---------- */
  $("btnCheck").onclick = function () {
    if (CHECK_MODE === "next") { resetCheck("تحقق"); next(); return; }
    if (typeof Q.check === "function") Q.check();
  };
  $("btnQuit").onclick = function () { go("sPath"); renderPath(); };
  $("btnDoneBack").onclick = function () { go("sPath"); renderPath(); };
  [].forEach.call(document.querySelectorAll(".nav button"), function (b) {
    b.onclick = function () {
      var t = b.getAttribute("data-nav");
      if (t === "sSources") renderSources();
      if (t === "sPath") renderPath();
      go(t);
    };
  });

  renderChips();
  renderPath();
  window.TAM = { S: S, renderPath: renderPath, go: go, Q: Q };
})();
