(function () {
  "use strict";
  var D = window.CURRICULUM || { levels: [] };
  var LET = D.letters || {};
  var AUD = D.audioMap || {};
  var KEY = "tifinagh_v2", OLDKEY = "tifinagh_v1";
  var S = { xp: 0, done: {}, streak: 0, level: "" };
  function $(id) { return document.getElementById(id); }
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hasTif(s) { return /[\u2D30-\u2D7F]/.test(String(s || "")); }
  function hash(s) { var h = 0; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 9973; return h; }

  /* ===== رسائل: ممنوع أي catch فاضي ===== */
  var toast = null;
  function note(msg) {
    try {
      if (!toast) { toast = el("div", "toast"); document.body.appendChild(toast); }
      toast.textContent = msg;
      toast.classList.add("on");
      clearTimeout(toast._t);
      toast._t = setTimeout(function () { toast.classList.remove("on"); }, 4500);
    } catch (e) {
      window.alert(msg);
    }
  }

  /* ===== التخزين + الترحيل من tifinagh_v1 ===== */
  function readRaw(k) {
    try { return localStorage.getItem(k); }
    catch (e) { note("التخزين مقفول في المتصفح ده — التقدم مش هيتحفظ."); return null; }
  }
  function writeRaw(k, v) {
    try { localStorage.setItem(k, v); return true; }
    catch (e) { note("مش قادر أحفظ التقدم على الجهاز ده."); return false; }
  }
  function loadState() {
    var raw = readRaw(KEY);
    if (!raw) {
      var old = readRaw(OLDKEY);
      if (old) {
        try {
          var o = JSON.parse(old);
          if (o && typeof o === "object") { S.xp = o.xp || 0; S.done = o.done || {}; S.streak = o.streak || 0; S.level = o.level || ""; }
        } catch (e) { note("ملف التقدم القديم تالف — بدأنا من الأول."); }
        writeRaw(KEY, JSON.stringify(S));
        note("نقلنا تقدمك من النسخة القديمة.");
      }
    } else {
      try {
        var n = JSON.parse(raw);
        if (n && typeof n === "object") { S.xp = n.xp || 0; S.done = n.done || {}; S.streak = n.streak || 0; S.level = n.level || ""; S.onboarded = !!n.onboarded; }
      } catch (e) { note("ملف التقدم تالف — بدأنا من الأول."); }
    }
    if (!S.done || typeof S.done !== "object" || Object.prototype.toString.call(S.done) === "[object Array]") S.done = {};
  }
  function save() { writeRaw(KEY, JSON.stringify(S)); }

  /* ===== الصوت: مسار audio/ + رسالة عند أي فشل ===== */
  var AUDIO = new Audio();
  AUDIO.preload = "auto";
  var audioErrShown = false;
  AUDIO.addEventListener("error", function () {
    if (audioErrShown) return;
    audioErrShown = true;
    note("التسجيل مش راضي يشتغل: " + (window.__lastAudio || "ملف ناقص"));
  });
  function audioSrc(url) {
    var f = AUD[url];
    if (!f) return null;
    if (/^https?:/.test(f)) return f;
    return "audio/" + String(f).replace(/^\.?\//, "").replace(/^audio\//, "");
  }
  function playFile(url) {
    var src = audioSrc(url);
    if (!src) { note("مفيش تسجيل للعنصر ده — كمّل بالقراءة."); return; }
    window.__lastAudio = src;
    try { AUDIO.pause(); } catch (e) { note("مش قادر أوقف التسجيل السابق."); }
    AUDIO.src = src;
    try { AUDIO.currentTime = 0; } catch (e) { note("مش قادر أرجّع التسجيل لأوله."); }
    var p = AUDIO.play();
    if (p && p.catch) p.catch(function () {
      if (audioErrShown) return;
      audioErrShown = true;
      note("المتصفح منع التشغيل — دوس على 🔊 تاني.");
    });
  }
  var AC = null;
  function tone(ok) {
    try {
      if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) { note("الجهاز مش بيدعم النغمات."); return; } AC = new C(); }
      if (AC.state === "suspended") AC.resume();
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = "sine"; o.frequency.value = ok ? 880 : 220; g.gain.value = 0.08;
      o.connect(g); g.connect(AC.destination);
      o.start(); o.stop(AC.currentTime + (ok ? 0.12 : 0.2));
    } catch (e) { note("مش قادر أشغّل النغمة."); }
  }

  /* ===== كروت الكلمات ===== */
  var WORDS = {}, ARPOOL = [];
  var EMOJI = {
    "حاسوب": "💻", "ساعة": "⌚", "مطر": "🌧️", "حصان": "🐴", "قمر": "🌙", "شهر": "📅", "شمس": "☀️",
    "ماء": "💧", "نار": "🔥", "خبز": "🍞", "لحم": "🥩", "تين": "🍈", "زيتون": "🫒", "ملح": "🧂",
    "شاي": "🍵", "قهوة": "☕", "حليب": "🥛", "بيض": "🥚", "سمك": "🐟", "دجاج": "🐔", "بقرة": "🐄",
    "كلب": "🐕", "قط": "🐈", "طير": "🐦", "أسد": "🦁", "فيل": "🐘", "جمل": "🐪", "غنم": "🐑",
    "بيت": "🏠", "باب": "🚪", "نافذة": "🪟", "كتاب": "📖", "قلم": "✏️", "ورقة": "📄", "مدرسة": "🏫",
    "سوق": "🏪", "طريق": "🛣️", "جبل": "⛰️", "بحر": "🌊", "شجرة": "🌳", "زهرة": "🌸", "عين": "👁️",
    "يد": "✋", "فم": "👄", "قلب": "❤️", "ولد": "👦", "بنت": "👧", "امرأة": "👩", "أب": "👨",
    "أم": "👩‍🦰", "أخ": "🧑", "أخت": "👧", "أحمر": "🔴", "أخضر": "🟢", "أزرق": "🔵", "أصفر": "🟡",
    "أبيض": "⚪", "أسود": "⚫", "واحد": "1️⃣", "اثنان": "2️⃣", "ثلاثة": "3️⃣", "أربعة": "4️⃣",
    "خمسة": "5️⃣", "ستة": "6️⃣", "سبعة": "7️⃣", "ثمانية": "8️⃣", "تسعة": "9️⃣", "عشرة": "🔟",
    "صباح": "🌅", "ليل": "🌙", "يوم": "📆", "سنة": "🗓️", "طعام": "🍽️", "سماء": "🌌", "أرض": "🏞️",
    "ريح": "🌬️", "ثلج": "❄️", "طماطم": "🍅", "بطاطا": "🥔", "زيت": "🫗", "عسل": "🍯", "موز": "🍌",
    "برتقال": "🍊", "عنب": "🍇", "ليمون": "🍋", "تفاح": "🍎", "حقيبة": "🎒", "مفتاح": "🔑", "كرسي": "🪑"
  };
  function emo(ar) { return EMOJI[String(ar || "").trim()] || ""; }
  var ICONS = {
    "ماء": "assets/icons/ic-water.svg", "خبز": "assets/icons/ic-bread.svg", "بيت": "assets/icons/ic-house.svg",
    "سوق": "assets/icons/ic-market.svg", "طريق": "assets/icons/ic-road.svg", "دكتور": "assets/icons/ic-doctor.svg",
    "عيلة": "assets/icons/ic-family.svg", "شمس": "assets/icons/ic-sun.svg", "قمر": "assets/icons/ic-moon.svg",
    "مدرسة": "assets/icons/ic-school.svg"
  };
  function icon(ar) { return ICONS[String(ar || "").trim()] || ""; }
  function wordCard(t, hideAr) {
    var w = WORDS[t] || {};
    var em = w.emoji || emo(w.ar), ic = icon(w.ar);
    return "<div class='wcard'>" + (ic ? "<img class='wicon' src='" + ic + "' alt=''>" : (em ? "<div class='wemoji'>" + em + "</div>" : "")) + "<div class='wtif' dir='ltr' style='unicode-bidi:isolate'>" + t + "</div>" +
      (w.latin ? "<div class='wlat' dir='ltr'>" + w.latin + "</div>" : "") +
      (w.ar && !hideAr ? "<div class='war'>" + w.ar + "</div>" : "") + "</div>";
  }

  /* ===== تجهيز كل عنصر ناقص مرة واحدة ===== */
  var LETTERS = Object.keys(LET);
  function letterAr(t) { return (LET[t] || {}).ar || ""; }
  function prepare() {
    (D.levels || []).forEach(function (L) {
      (L.units || []).forEach(function (u) {
        (u.lessons || []).forEach(function (l) {
          (l.items || []).forEach(function (it, idx) {
            var k = it.kind, ex = it.exercise;
            if (k === "letter") {
              it.answer = it.tifinagh;
              it.arDisplay = it.arDisplay || letterAr(it.tifinagh);
              var dis = (it.distractors && it.distractors.length) ? it.distractors : shuffle(LETTERS.filter(function (x) { return x !== it.tifinagh; })).slice(0, 2);
              it.options = shuffle([it.tifinagh].concat(dis));
              if (ex === "choice" || ex === "listen") {
                it.promptAr = it.audioUrl ? "اسمع الحرف واختار شكله الصح" : "اختار شكل الحرف اللي صوته زي «" + it.arDisplay + "»";
              } else {
                it.promptAr = "اتعرف على الحرف " + it.tifinagh;
              }
              if (ex === "write") it.inputMode = "trace";
            } else if (k === "drill" || k === "exam") {
              var pool = (it.letters && it.letters.length) ? it.letters.slice() : LETTERS.slice();
              var seed = hash(it.id || idx);
              if (ex === "choice") {
                var t = pool[seed % pool.length];
                it.answer = t;
                it.options = shuffle([t].concat(shuffle(pool.filter(function (x) { return x !== t; })).slice(0, 2)));
                it.promptAr = "اختار الحرف اللي صوته زي «" + letterAr(t) + "»";
              } else if (ex === "match") {
                it.pairs = shuffle(pool).slice(0, 4).map(function (x) { return { tifinagh: x, ar: letterAr(x) }; });
                it.promptAr = "وصّل كل حرف بصوته";
              } else if (ex === "order") {
                var three = shuffle(pool).slice(0, 3);
                it.letters = three; it.answer = three.join("");
                it.promptAr = "رتّب الحروف زي الترتيب: " + three.map(letterAr).join(" · ");
              } else if (ex === "write") {
                it.answer = pool[seed % pool.length];
                it.inputMode = "trace";
                it.promptAr = "اكتب الحرف بالإصبع على الشبكة";
              }
            } else if (k === "word") {
              if (it.tifinagh) WORDS[it.tifinagh] = { latin: it.latin || "", ar: it.ar || "", en: it.en || "", emoji: it.emoji || "" };
              if (it.ar && ARPOOL.indexOf(it.ar) < 0) ARPOOL.push(it.ar);
              if (ex === "write") it.inputMode = "tap-letters";
              if (ex === "choice" && idx % 3 === 2) it.rev = true;
            }
          });
        });
      });
    });
  }

  /* ================= المسار ================= */
  var curLevel = "pre-a1";
  function levelOf(id) { return D.levels.filter(function (l) { return l.id === id; })[0]; }
  function levelOfLesson(id) {
    var out = null;
    D.levels.forEach(function (L) { (L.units || []).forEach(function (u) { (u.lessons || []).forEach(function (l) { if (l.id === id) out = L.id; }); }); });
    return out;
  }
  function setLevel(id) {
    if (!levelOf(id)) return;
    curLevel = id; S.level = id; save();
    renderChips(); renderPath();
  }
  function renderChips() {
    var box = $("levelChips"); box.innerHTML = "";
    D.levels.forEach(function (L) {
      var b = el("button", "chip" + (L.id === curLevel ? " on" : "") + (L.locked ? " lock" : ""));
      b.textContent = L.cefr + (L.locked ? " 🔒" : "");
      b.onclick = function () { if (L.locked) { note("المستوى ده لسه مقفول."); return; } setLevel(L.id); };
      box.appendChild(b);
    });
  }
  function renderPath() {
    var L = levelOf(curLevel), wrap = $("pathWrap");
    wrap.innerHTML = "";
    $("hudXp").textContent = S.xp + " نقطة";
    $("hudStreak").innerHTML = "<img class='hudFox' src='assets/png/fox-happy.png' alt=''>" + Object.keys(S.done).length;
    var rl = $("rankLine");
    if (rl) {
      var rank = leagueRank();
      rl.innerHTML = "ترتيبك <b>#" + rank.pos + "</b> في الدوري " + LEAGUES[leagueIdx()].n + " · " + (S.xp || 0) + " نقطة";
    }
    if (!L) return;
    if (L.locked) { wrap.appendChild(el("div", "unit", "<h3>" + L.titleAr + "</h3><div class='sub'>قريبًا</div>")); return; }
    var nextFound = false;
    (L.units || []).forEach(function (u) {
      var playable = (u.lessons || []).some(function (l) { return l.items && l.items.length; });
      var card = el("div", "unit");
      var unitDone = (u.lessons || []).length > 0 && (u.lessons || []).every(function (l) { return !!S.done[l.id]; });
      card.appendChild(el("h3", null, u.titleAr + (unitDone ? " <span class='cup'>🏆</span>" : "")));
      card.appendChild(el("div", "sub", playable ? (u.lessons.length + " دروس") : "قريبًا"));
      if (playable) {
        var gb = el("button", "unitBook", "📖 دليل الوحدة");
        gb.onclick = function () { openGuide(u); };
        card.appendChild(gb);
      }
      var nodes = el("div", "nodes");
      (u.lessons || []).forEach(function (l, idx) {
        var done = !!S.done[l.id];
        var can = !!(l.items && l.items.length);
        var isNext = !done && can && !nextFound; if (isNext) nextFound = true;
        var b = el("button", "node" + (done ? " done" : "") + (isNext ? " now" : "") + (can ? "" : " lock"));
        var lastInUnit = idx === (u.lessons.length - 1);
        var face = done ? "✓" : (isNext ? "★" : (can ? String(idx + 1) : "🔒"));
        if (can && lastInUnit && !done) face = "🎁";
        b.innerHTML = "<span class='circle" + (can && lastInUnit ? " chest" : "") + "'>" + face + "</span>" +
          (isNext ? "<span class='startBubble'>START</span>" : "");
        if (can) b.onclick = function () { startLesson(l); };
        else b.onclick = function () { note("الدرس ده لسه مش جاهز."); };
        nodes.appendChild(b);
      });
      card.appendChild(nodes); wrap.appendChild(card);
    });
  }
  function go(id) {
    if (typeof clearModals === "function") clearModals();
    document.body.classList.toggle("noNav", id === "sLesson");
    var list = document.querySelectorAll(".screen");
    for (var i = 0; i < list.length; i++) list[i].classList.toggle("on", list[i].id === id);
    var navs = document.querySelectorAll(".nav button");
    for (var j = 0; j < navs.length; j++) navs[j].classList.toggle("on", navs[j].getAttribute("data-nav") === id);
    try { window.scrollTo(0, 0); } catch (e) { note("مش قادر أرجّع الصفحة لفوق."); }
  }

  /* ================= الدرس ================= */
  var Q = { queue: [], i: 0, correct: 0, wrong: 0, lesson: null, streak: 0, mistakes: [], hearts: 5, answered: false, nextPending: false, check: null, reviewed: false, results: [] };

  function startLesson(lesson) {
    if (!lesson.items || !lesson.items.length) { note("الدرس ده مفيهوش تمارين لسه."); return; }
    Q.queue = lesson.items.slice();
    Q.i = 0; Q.correct = 0; Q.wrong = 0; Q.lesson = lesson; Q.streak = 0; Q.mistakes = []; Q.hearts = 5;
    Q.answered = false; Q.nextPending = false; Q.check = null; Q.reviewed = false; Q.results = [];
    var lvId = levelOfLesson(lesson.id);
    if (lvId && lvId !== curLevel) { curLevel = lvId; S.level = lvId; save(); renderChips(); }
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
  function setFb() {
    var f = $("fb"), b = $("btnCheck"), foot = $("lessonFoot");
    if (b && foot && b.parentNode !== foot) foot.appendChild(b);
    f.className = "fb"; f.innerHTML = ""; f.style.display = "none";
    document.body.classList.remove("sheetOpen");
  }
  function showSheet(kind, html) {
    var f = $("fb"), b = $("btnCheck");
    f.className = "fb sheet " + kind;
    f.innerHTML = html;
    f.style.display = "block";
    document.body.classList.add("sheetOpen");
    if (b) f.appendChild(b);
  }
  function header(t) { return el("h2", "qTitle", t || ""); }

  function renderQ() {
    var body = $("lessonBody");
    body.innerHTML = "";
    setFb();
    paintHearts();
    paintProgress();
    var btn = $("btnCheck");
    btn.textContent = "تحقق";
    btn.disabled = true;
    btn.style.display = "block";
    Q.answered = false; Q.nextPending = false; Q.check = null;

    if (Q.i >= Q.queue.length) { finishQueue(); return; }
    var it = Q.queue[Q.i];
    var ex = it.exercise;
    if (ex === "listen" && !audioSrc(it.audioUrl)) { it._noAudio = true; ex = "choice"; }
    if (it._prev) body.appendChild(el("div", "prevBadge", "PREVIOUS MISTAKE"));
    if (ex === "listen") return renderListen(it, body);
    if (ex === "choice") return renderChoice(it, body);
    if (ex === "write") return renderWrite(it, body);
    if (ex === "match") return renderMatch(it, body);
    if (ex === "order") return renderOrder(it, body);
    if (ex === "show" || ex === "read") return renderShow(it, body);
    note("نوع التمرين ده مش معروف: " + ex);
    Q.i++; renderQ();
  }

  function judge(it, ok, correct) {
    if (Q.answered) return;
    Q.answered = true;
    var btn = $("btnCheck");
    btn.disabled = false;
    btn.style.display = "block";
    if (it._noCount) {
      showSheet("good", "<div class='sheetTitle'>" + (PRAISE[0]) + "</div>");
      Q.check = null; Q.nextPending = true;
      $("btnCheck").textContent = "كمّل"; $("btnCheck").className = "btn primary"; $("btnCheck").disabled = false;
      return;
    }
    if (ok) {
      Q.correct++; Q.streak++;
      tone(true);
      var praise = PRAISE[Math.floor(Math.random() * PRAISE.length)];
      var extra = (it.kind !== "letter" && it.tifinagh) ? wordCard(it.tifinagh) : "";
      showSheet("good", "<div class='sheetTitle'>" + praise + "</div>" + extra +
        (Q.streak >= 3 ? "<div class='combo' dir='ltr'>" + Q.streak + " IN A ROW</div>" : ""));
    } else {
      Q.wrong++; Q.streak = 0; Q.hearts = Math.max(0, Q.hearts - 1);
      paintHearts(); tone(false);
      it._prev = true;
      if (Q.mistakes.indexOf(it) < 0) Q.mistakes.push(it);
      var sol = String(correct || it.answer || it.tifinagh || "");
      showSheet("bad", "<div class='sheetTitle'>الإجابة الصح:</div><div class='sol'>" + sol + "</div>");
      if (Q.hearts === 0) setTimeout(refillModal, 400);
    }
    Q.results.push({ q: it.tifinagh || it.sentence || it.answer || "", ok: !!ok, sol: String(correct || it.answer || it.tifinagh || "") });
    btn.textContent = "كمّل";
    btn.className = "btn primary";
    Q.check = null;
    Q.nextPending = true;
  }
  function clearModals() { [].forEach.call(document.querySelectorAll(".modal"), function (m) { m.remove(); }); }
  function refillModal() {
    if (((document.querySelector(".screen.on") || {}).id) !== "sLesson") return;
    clearModals();
    var w = el("div", "modal");
    w.innerHTML = "<div class='mbox'><h3>خلصت القلوب</h3><p class='muted'>القلوب بتترجع مجانًا — مفيش دفع.</p><button class='btn primary' id='refillBtn'>رجّع القلوب</button></div>";
    document.body.appendChild(w);
    $("refillBtn").onclick = function () { Q.hearts = 5; paintHearts(); w.remove(); };
  }
  function next() { Q.i++; renderQ(); }

  var PRAISE = ["أحسنت!", "برافو!", "تمام كده!", "إجابة صح!", "شغل نضيف!"];

  function optionBtn(text) {
    var w = WORDS[text] || {};
    var em = w.emoji || emo(w.ar || text), ic = icon(w.ar || text);
    return el("button", "opt", (ic ? "<img class='oicon' src='" + ic + "' alt=''>" : (em ? "<span class='oemoji'>" + em + "</span>" : "")) +
      "<span class='tif'>" + text + "</span>" +
      (w.latin ? "<small dir='ltr'>" + w.latin + "</small>" : ""));
  }
  function markOptions(box, correct, picked, ok) {
    [].forEach.call(box.children, function (c) {
      c.classList.remove("sel");
      var txt = (c.querySelector(".tif") || c).textContent.trim();
      if (txt === correct) c.classList.add("ok");
      else if (txt === picked && !ok) c.classList.add("badChoice");
    });
  }
  function chooseList(it, body, prompt, ovr) {
    var options = ((ovr && ovr.options) ? ovr.options : it.options || []).filter(function (x) { return x != null && String(x).trim() !== "" && String(x) !== "undefined"; });
    var answer = (ovr && ovr.answer != null) ? ovr.answer : it.answer;
    if (prompt) body.appendChild(header(prompt));
    /* إيموجي السؤال كان بيدي الإجابة — الخيارات هي اللي بتحمل الصور */
    var box = el("div", "opts" + (options.length <= 2 ? " two" : ""));
    var picked = null;
    options.forEach(function (t) {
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
      var ok = picked === answer;
      markOptions(box, answer, picked, ok);
      judge(it, ok, answer);
    };
  }
  function renderChoice(it, body) {
    if (it.rev && it.kind === "word" && it.tifinagh && it.ar) {
      body.appendChild(header("إيه معنى الكلمة دي؟"));
      body.appendChild(el("div", "qcard", wordCard(it.tifinagh, true)));
      var clean = function (x) { return String(x).replace(/\s*\([^)]*\)\s*/g, "").trim(); };
      var others = shuffle(ARPOOL.filter(function (x) { return clean(x) !== clean(it.ar); })).slice(0, 2).map(clean);
      chooseList(it, body, "", { options: shuffle([it.ar].concat(others)), answer: it.ar });
      return;
    }
    if (it.kind === "letter" && it.audioUrl) {
      body.appendChild(header(it.promptAr || "اسمع الحرف واختار شكله الصح"));
      var lb = el("button", "playBtn", "🔊 اسمع الحرف");
      lb.onclick = function () { playFile(it.audioUrl); };
      body.appendChild(lb);
      playFile(it.audioUrl);
      chooseList(it, body, "");
      return;
    }
    var pr = it.promptAr || (it.ar ? "إيه الكلمة اللي معناها «" + it.ar + "»؟" : "اختار الإجابة الصح");
    body.appendChild(header(pr));
    if (it.dialectNote) body.appendChild(el("div", "dialectNote", it.dialectNote));
    if (it.sentence) body.appendChild(el("div", "sentLine", it.sentence));
    chooseList(it, body, "");
  }
  function renderListen(it, body) {
    it._noEmoji = true;
    body.appendChild(header(it.promptAr || "اسمع الكلمة في جملة واختار معناها"));
    var b = el("button", "playBtn", "🔊 اسمع الجملة");
    b.onclick = function () { playFile(it.audioUrl); };
    body.appendChild(b);
    playFile(it.audioUrl);
    if (it.dialectNote) body.appendChild(el("div", "dialectNote", it.dialectNote));
    if (it.sentence) body.appendChild(el("div", "sentLine", it.sentence));
    chooseList(it, body, "");
  }

  function normSeq(x) {
    return String(x || "").replace(/[\u00A0\u2007\u202F]/g, " ").replace(/\s+/g, " ").trim();
  }
  function missingText(n, isWords) {
    if (n === 1) { return isWords ? "لسه فاضل كلمة" : "لسه فاضل حرف"; }
    if (n === 2) { return isWords ? "لسه فاضل كلمتين" : "لسه فاضل حرفين"; }
    if (n <= 10) { return "لسه فاضل " + n + (isWords ? " كلمات" : " حروف"); }
    return "لسه فاضل " + n + (isWords ? " كلمة" : " حرف");
  }
  /* ===== كتابة: إملاء بالحروف / تتبّع بالإصبع / كتابة لاتينية ===== */
  function renderWrite(it, body) {
    var target = it.tifinagh || it.answer || "";
    if (it.inputMode === "tap-letters" && hasTif(target)) return renderSpell(it, body, target);
    if (hasTif(target)) return renderTrace(it, body, target);
    return renderType(it, body, String(it.answer || ""));
  }
  function renderType(it, body, target) {
    body.appendChild(header(it.promptAr || "اكتب"));
    if (it.ar) body.appendChild(el("div", "hintLine", it.ar));
    var inp = el("input", "writeIn");
    inp.setAttribute("autocapitalize", "off"); inp.setAttribute("autocomplete", "off");
    inp.setAttribute("spellcheck", "false"); inp.setAttribute("dir", "ltr");
    body.appendChild(inp);
    var want = target.toLowerCase().replace(/[^a-z]/g, "");
    inp.addEventListener("input", function () { $("btnCheck").disabled = !inp.value.trim(); });
    Q.check = function () {
      var v = inp.value.trim().toLowerCase().replace(/[^a-z]/g, "");
      judge(it, v === want, target);
    };
    setTimeout(function () {
      try { inp.focus(); } catch (e) { note("دوس على الخانة عشان تكتب."); }
    }, 120);
  }
  function renderSpell(it, body, target) {
    body.appendChild(header(it.promptAr || "اكتب الكلمة بحروفها"));
    if (it.ar) body.appendChild(el("div", "hintLine", "المعنى: " + it.ar));
    var need = target.split("");
    var extra = shuffle(LETTERS.filter(function (x) { return need.indexOf(x) < 0; })).slice(0, 2);
    var tiles = shuffle(need.concat(extra));
    var slots = el("div", "seq" + (target.indexOf(" ") >= 0 ? " words" : "")), bank = el("div", "bank"), picked = [];
    slots.setAttribute("dir", "ltr"); slots.style.unicodeBidi = "isolate";
    bank.setAttribute("dir", "ltr"); bank.style.unicodeBidi = "isolate";
    function repaint() {
      slots.innerHTML = "";
      for (var i = 0; i < need.length; i++) {
        (function (i) {
          var s = el("div", "slot" + (picked[i] ? " filled" : ""));
          s.textContent = picked[i] ? picked[i].ch : "";
          if (picked[i]) s.onclick = function () { if (Q.answered) return; picked.splice(i, 1); repaint(); };
          slots.appendChild(s);
        })(i);
      }
      [].forEach.call(bank.children, function (b) {
        var used = picked.some(function (p) { return p.idx === +b.dataset.i; });
        b.classList.toggle("used", used);
        b.disabled = used;
      });
      $("btnCheck").disabled = picked.length < need.length;
      var hint = document.getElementById("seqHint");
      if (hint) { hint.textContent = picked.length && picked.length < need.length ? missingText(need.length - picked.length, false) : ""; }
    }
    tiles.forEach(function (ch, idx) {
      var b = el("button", "tile", ch);
      b.dataset.i = idx;
      b.onclick = function () {
        if (Q.answered) return;
        var at = picked.findIndex(function (p) { return p.idx === idx; });
        if (at >= 0) picked.splice(at, 1); else picked.push({ idx: idx, ch: ch });
        repaint();
      };
      bank.appendChild(b);
    });
    body.appendChild(slots); body.appendChild(el("div", "seqHint muted", "")).id = "seqHint";
    body.appendChild(bank);
    Q.check = function () {
      if (picked.length < need.length) { return; }
      var made = picked.map(function (p) { return p.ch; }).join("");
      judge(it, made === target, target);
    };
    repaint();
  }

  /* ===== تتبّع الحرف بالإصبع على شبكة، والتصحيح بتغطية الشكل ===== */
  function renderTrace(it, body, target) {
    body.appendChild(header(it.promptAr || "اكتب الحرف بالإصبع على الشبكة"));
    body.appendChild(el("div", "hintLine", "الحرف: <b class='tifBig'>" + target + "</b> <span class='muted'>صوته: " + letterAr(target) + "</span>"));
    var W = 300, H = 220, COLS = 12, ROWS = 9;
    var cvs = document.createElement("canvas");
    cvs.width = W; cvs.height = H; cvs.className = "traceCanvas";
    body.appendChild(cvs);
    var ctx = cvs.getContext("2d");
    var g = document.createElement("canvas"); g.width = W; g.height = H;
    var gx = g.getContext("2d");
    gx.fillStyle = "#EAF2F5"; gx.textAlign = "center"; gx.textBaseline = "middle";
    gx.font = "bold 150px 'Cairo','Segoe UI',sans-serif";
    gx.fillText(target, W / 2, H / 2 + 4);
    var gw = W / COLS, gh = H / ROWS;
    var guide = new Uint8Array(COLS * ROWS), need = 0, pd = gx.getImageData(0, 0, W, H).data;
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        if (pd[(y * W + x) * 4 + 3] > 40) {
          var c = Math.floor(x / gw) + Math.floor(y / gh) * COLS;
          if (!guide[c]) { guide[c] = 1; need++; }
        }
      }
    }
    cvs.__trace = { guide: guide, need: need, W: W, H: H, COLS: COLS, ROWS: ROWS, gw: gw, gh: gh };
    var drawing = false, lastX = 0, lastY = 0, hasInk = false;
    function pos(e) {
      var r = cvs.getBoundingClientRect();
      return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
    }
    cvs.addEventListener("pointerdown", function (e) {
      if (Q.answered) return;
      drawing = true;
      var p = pos(e); lastX = p.x; lastY = p.y;
      try { cvs.setPointerCapture(e.pointerId); } catch (err) { note("لو خرجت بره المربع الخط هيتقطع."); }
      ctx.strokeStyle = "#3FD4C0"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); ctx.stroke();
      hasInk = true; $("btnCheck").disabled = false;
    });
    cvs.addEventListener("pointermove", function (e) {
      if (!drawing || Q.answered) return;
      var p = pos(e);
      ctx.beginPath(); ctx.moveTo(lastX, lastY); ctx.lineTo(p.x, p.y); ctx.stroke();
      lastX = p.x; lastY = p.y;
    });
    function stop() { drawing = false; }
    cvs.addEventListener("pointerup", stop);
    cvs.addEventListener("pointerleave", stop);
    cvs.addEventListener("pointercancel", stop);
    var clr = el("button", "btn ghost", "امسح وأعد الرسم");
    clr.onclick = function () { ctx.clearRect(0, 0, W, H); hasInk = false; $("btnCheck").disabled = true; };
    body.appendChild(clr);
    Q.check = function () {
      if (!hasInk) { note("ارسم الحرف الأول."); return; }
      var id = ctx.getImageData(0, 0, W, H).data, ink = new Uint8Array(COLS * ROWS);
      for (var y2 = 0; y2 < H; y2++) {
        for (var x2 = 0; x2 < W; x2++) {
          if (id[(y2 * W + x2) * 4 + 3] > 60) ink[Math.floor(x2 / gw) + Math.floor(y2 / gh) * COLS] = 1;
        }
      }
      var hit = 0, inkCells = 0;
      for (var i = 0; i < guide.length; i++) { if (ink[i]) inkCells++; if (guide[i] && ink[i]) hit++; }
      var cov = need ? hit / need : 0;
      var prec = inkCells ? hit / inkCells : 0;
      it._cov = cov; it._prec = prec;
      if (cov < 0.55 || prec < 0.5) {
        showSheet("bad", "<div class='sheetTitle'>الرسم مش مطابق للشكل</div>" +
          "<div class='sol'>" + target + "</div>" +
          "<small class='muted'>تغطية الشكل " + Math.round(cov * 100) + "% · دقة الرسم " + Math.round(prec * 100) + "% — لازم ترسم فوق الشكل الباهت نفسه.</small>");
        Q.answered = true; Q.nextPending = true; Q.check = null;
        $("btnCheck").textContent = "جرّب تاني";
        $("btnCheck").className = "btn primary";
        $("btnCheck").onclick = function () { Q.nextPending = false; Q.answered = false; $("btnCheck").onclick = CHECK_HANDLER; renderQ(); };
        return;
      }
      judge(it, true, target);
    };
  }

  /* ===== ترتيب الحروف: المربع بيسيب مكانه والبلاكة بترجع ===== */
  function renderOrder(it, body) {
    body.appendChild(header(it.promptAr || "رتّب الحروف عشان تكوّن الكلمة"));
    if (it.ar) body.appendChild(el("div", "hintLine", "المعنى: " + it.ar));
    var target = normSeq(it.answer || it.tifinagh || "");
    var isWords = target.indexOf(" ") >= 0;
    /* قطع من غير شرائح فاضية: المسافة كانت بتتحول شريحة فاضية، ولما الشريحتين
       يتلزقوا من غير مسافة المقارنة بترجع غلط على إجابة صح. */
    var letters = isWords ? target.split(" ") : (function () {
      var raw = (it.letters && it.letters.length) ? it.letters.filter(function (x) { return String(x).trim() !== ""; }) : null;
      return (raw && raw.length === target.length) ? raw : target.split("");
    })();
    var slots = el("div", "seq" + (isWords ? " words" : "")), bank = el("div", "bank"), picked = [];
    slots.setAttribute("dir", "ltr"); slots.style.unicodeBidi = "isolate";
    bank.setAttribute("dir", "ltr"); bank.style.unicodeBidi = "isolate";
    function repaint() {
      slots.innerHTML = "";
      for (var i = 0; i < letters.length; i++) {
        (function (i) {
          var s = el("div", "slot" + (picked[i] ? " filled" : ""));
          s.setAttribute("dir", "ltr"); s.style.unicodeBidi = "isolate";
          s.textContent = picked[i] ? picked[i].ch : "";
          if (picked[i]) s.onclick = function () { if (Q.answered) return; picked.splice(i, 1); repaint(); };
          slots.appendChild(s);
        })(i);
      }
      [].forEach.call(bank.children, function (b) {
        var used = picked.some(function (p) { return p.idx === +b.dataset.i; });
        b.classList.toggle("used", used);
        b.disabled = used;
      });
      $("btnCheck").disabled = picked.length < letters.length;
      var hint2 = document.getElementById("seqHint");
      if (hint2) { hint2.textContent = picked.length && picked.length < letters.length ? missingText(letters.length - picked.length, String(target).indexOf(" ") >= 0) : ""; }
    }
    shuffle(letters).forEach(function (t, idx) {
      var b = el("button", "tile", t);
      b.setAttribute("dir", "ltr"); b.style.unicodeBidi = "isolate";
      b.dataset.i = idx;
      b.onclick = function () {
        if (Q.answered) return;
        var at = picked.findIndex(function (p) { return p.idx === idx; });
        if (at >= 0) picked.splice(at, 1); else picked.push({ idx: idx, ch: t });
        repaint();
      };
      bank.appendChild(b);
    });
    body.appendChild(slots); body.appendChild(el("div", "seqHint muted", "")).id = "seqHint";
    body.appendChild(bank);
    Q.check = function () {
      if (picked.length < letters.length) { return; }
      var made = picked.map(function (p) { return p.ch; }).join(isWords ? " " : "");
      judge(it, normSeq(made) === target, target);
    };
    repaint();
  }

  /* ===== بطاقة تعرّف / قراءة: مش بتتحسب في النتيجة ===== */
  function renderShow(it, body) {
    it._noCount = it.assessment === false || it.exercise === "show";
    var hp = it.promptAr || (it.exercise === "read" ? "اقرا الجملة" : "كلمة جديدة");
    var wrec = it.tifinagh ? (WORDS[it.tifinagh] || {}) : null;
    var arInCard = !!(wrec && wrec.ar && wrec.ar === it.ar);
    if (arInCard) { var cut = hp.indexOf(" = "); if (cut > 0) hp = hp.slice(0, cut); }
    body.appendChild(header(hp));
    if (it.tifinagh) body.appendChild(el("div", "qcard", wordCard(it.tifinagh)));
    if (it.sentence) body.appendChild(el("div", "sentLine", it.sentence));
    if (it.ar && !arInCard) body.appendChild(el("div", "hintLine", it.ar));
    if (it.feedbackAr) body.appendChild(el("div", "hintLine", it.feedbackAr));
    if (it.audioUrl) {
      var b = el("button", "playBtn", "🔊 اسمع");
      b.onclick = function () { playFile(it.audioUrl); };
      body.appendChild(b);
      if (it.dialectNote) body.appendChild(el("div", "dialectNote", it.dialectNote));
    }
    $("btnCheck").disabled = false;
    $("btnCheck").textContent = "كمّل";
    Q.check = function () { judge(it, true, ""); };
  }

  /* ===== مطابقة: بتخلص لوحدها من غير زرار ===== */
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
        if (matched === pairs.length) judge(it, true, "");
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

  /* ================= نهاية الدرس ================= */
  function finishQueue() {
    /* اختبار المستوى مابيرجعش لشاشة مراجعة الأخطاء — بيخلص وبيحدد المستوى على طول */
    if (Q.lesson && Q.lesson.id === "placement") { finishLesson(); return; }
    if (Q.mistakes.length && !Q.reviewed) {
      Q.reviewed = true;
      var list = Q.mistakes.slice();
      Q.mistakes = [];
      Q.queue = list.map(function (it) { it._prev = true; return it; });
      Q.i = 0; Q.nextPending = false; Q.check = null;
      go("sMistakes");
      $("mistakeList").innerHTML = list.map(function (it) {
        return "<div class='mrow'>" + wordCard(it.tifinagh || it.answer || "") + "</div>";
      }).join("");
      return;
    }
    finishLesson();
  }
  function finishLesson() {
    var total = Q.correct + Q.wrong;
    var pct = total ? Math.round(Q.correct / total * 100) : 100;
    var add = 10 + (pct === 100 ? 5 : 0);
    if (Q.lesson && Q.lesson.id === "placement") {
      var okN = Q.correct;
      var lvl = okN >= 4 ? "a1" : (firstLevel() ? firstLevel().id : "a1");
      S.onboarded = true; S.level = lvl; save();
      curLevel = lvl; renderChips(); renderPath();
      note(okN >= 4 ? "مستواك A1 — بدأنا من هناك." : "هنبدأ من الصفر — الحروف والكلمات الأولى.");
      go("sPath");
      return;
    }
    if (Q.lesson && Q.lesson.id) S.done[Q.lesson.id] = { at: Date.now(), pct: pct };
    S.xp = (S.xp || 0) + add;
    save();
    $("doneFox").src = pct >= 60 ? "assets/png/fox-celebrate.png" : "assets/png/fox-cheer.png";
    $("doneTitle").textContent = pct >= 60 ? "برافو! خلصت الدرس" : "خلصت — كمّل وإنت بتتحسن";
    $("doneSub").textContent = (Q.lesson && Q.lesson.titleAr) || "";
    $("doneStats").innerHTML = "<div>+" + add + "<small>نقطة</small></div><div>" + pct + "%<small>دقة</small></div><div>" + Q.correct + "/" + total + "<small>صح</small></div>";
    var card = $("doneCard");
    if (card) {
      card.innerHTML = Q.results.map(function (r) {
        return "<div class='scRow " + (r.ok ? "ok" : "no") + "'><span class='scMark'>" + (r.ok ? "✓" : "✕") + "</span>" +
          "<span class='scQ'>" + (r.q || "—") + "</span>" +
          (r.ok ? "" : "<span class='scA'>" + (r.sol || "") + "</span>") + "</div>";
      }).join("");
    }
    var dq = $("doneQuests");
    if (dq) {
      dq.innerHTML = "<div class='dqHead'>مهام اليوم</div>" + questsList().map(function (q) {
        var pct = Math.min(100, Math.round(q.now / q.max * 100));
        return "<div class='quest" + (pct >= 100 ? " done" : "") + "'><div class='qHead'><b>" + q.t + "</b><span class='qXp'>+" + q.xp + " نقطة</span></div>" +
          "<div class='qBar'><i style='width:" + pct + "%'></i></div></div>";
      }).join("");
    }
    go("sDone");
  }

  /* ================= ربط الأزرار ================= */
  function CHECK_HANDLER() {
    if (Q.nextPending) { Q.nextPending = false; next(); return; }
    if (typeof Q.check === "function") Q.check();
  }
  $("btnCheck").onclick = CHECK_HANDLER;
  var tools3 = el("div", "miniTools");
  function miniBtn(label, title, fn) {
    var b = el("button", "miniBtn", label);
    b.setAttribute("title", title); b.setAttribute("aria-label", title);
    b.onclick = function (e) { e.preventDefault(); fn(); };
    return b;
  }
  tools3.appendChild(miniBtn("🔊", "اسمع تاني", function () {
    var it = Q.queue[Q.i];
    if (it && audioSrc(it.audioUrl)) playFile(it.audioUrl);
    else note("مفيش تسجيل للعنصر ده.");
  }));
  tools3.appendChild(miniBtn("↻", "أعد الإجابة", function () {
    if (Q.nextPending) return;
    renderQ();
  }));
  tools3.appendChild(miniBtn("⚑", "إبلاغ عن التمرين", function () {
    var it = Q.queue[Q.i] || {};
    var w = el("div", "modal");
    w.innerHTML = "<div class='mbox'><h3>إبلاغ عن التمرين</h3><p class='muted'>إيه الغلط في التمرين ده؟</p>" +
      "<textarea id='repTxt' class='writeIn' rows='3' placeholder='اكتب الملاحظة'></textarea>" +
      "<button class='btn primary' id='repSend'>ابعت</button><button class='btn ghost' id='repCancel'>إلغاء</button></div>";
    document.body.appendChild(w);
    $("repCancel").onclick = function () { w.remove(); };
    $("repSend").onclick = function () {
      var t = ($("repTxt").value || "").trim();
      if (!t) { note("اكتب الملاحظة الأول."); return; }
      var all = [];
      try { all = JSON.parse(localStorage.getItem("tifinagh_reports") || "[]"); } catch (e) { all = []; }
      all.push({ id: it.id || "", ex: it.exercise || "", text: t, at: Date.now() });
      try { localStorage.setItem("tifinagh_reports", JSON.stringify(all)); } catch (e) { note("مش قادر أحفظ الإبلاغ على الجهاز ده."); }
      w.remove(); note("شكرًا — البلاغ اتحفظ.");
    };
  }));
  $("lessonFoot").insertBefore(tools3, $("fb"));
  $("btnQuit").onclick = function () { go("sPath"); renderPath(); };
  $("btnDoneBack").onclick = function () { go("sPath"); renderPath(); };
  var mb = $("btnMistakeBack");
  if (mb) mb.onclick = function () { Q.i = 0; Q.nextPending = false; Q.check = null; go("sLesson"); renderQ(); };
  /* ================= الدوريات ================= */
  var LEAGUES = [{ n: "البرونزي", s: "◆" }, { n: "الفضي", s: "■" }, { n: "الذهبي", s: "▲" }, { n: "الزمردي", s: "●" }, { n: "الماسي", s: "★" }];
  var RIVALS = ["ياسين", "سلمى", "أمين", "نورة", "كريم", "هدى", "رضا", "مريم", "أنس"];
  function leagueIdx() { return Math.min(LEAGUES.length - 1, Math.floor((S.xp || 0) / 300)); }
  function leagueRows() {
    var rows = RIVALS.map(function (n, i) { return { name: n, xp: 240 - i * 22 + (i * 7) % 11 }; });
    rows.push({ name: "محمد", xp: S.xp || 0, me: true });
    rows.sort(function (a, b) { return b.xp - a.xp; });
    return rows;
  }
  function leagueRank() {
    var rows = leagueRows();
    for (var i = 0; i < rows.length; i++) if (rows[i].me) return { pos: i + 1, of: rows.length };
    return { pos: rows.length, of: rows.length };
  }
  function renderLeagues() {
    var L = LEAGUES[leagueIdx()];
    $("lgXp").textContent = (S.xp || 0) + " نقطة";
    $("lgShape").textContent = L.s;
    $("lgName").textContent = "الدوري " + L.n;
    var rows = leagueRows();
    var box = $("lgList"); box.innerHTML = "";
    rows.forEach(function (r, i) {
      if (i === 3) box.appendChild(el("div", "promo", "<i></i>منطقة الصعود<i></i>"));
      var d = el("div", "lgRow" + (r.me ? " me" : "") + (i < 3 ? " up" : ""));
      d.innerHTML = "<span class='lgPos'>" + (i + 1) + "</span>" +
        "<span class='lgAv'>" + (r.name || "؟").charAt(0) + "</span>" +
        "<span class='lgNm'>" + r.name + "</span><span class='lgX'>" + r.xp + "</span>";
      box.appendChild(d);
    });
  }
  /* ================= دليل الوحدة ================= */
  function openGuide(u) {
    $("gdTitle").textContent = u.titleAr || "دليل الوحدة";
    var wrap = $("gdWrap"); wrap.innerHTML = "";
    var phrases = [], tips = [];
    (u.lessons || []).forEach(function (l) {
      (l.items || []).forEach(function (it) {
        if (it.kind === "letter") return;
        if (it.tifinagh && it.ar && phrases.length < 10 && !phrases.some(function (p) { return p.t === it.tifinagh; })) {
          var w = WORDS[it.tifinagh] || {};
          phrases.push({ t: it.tifinagh, latin: w.latin || it.latin || "", ar: w.ar || it.ar, audio: it.audioUrl || "" });
        }
        if (it.kind === "grammar" && it.promptAr && tips.length < 2 && tips.indexOf(it.promptAr) < 0) tips.push(it.promptAr);
      });
    });
    if (phrases.length) {
      wrap.appendChild(el("div", "gdSec", "KEY PHRASES — عبارات الوحدة"));
      phrases.forEach(function (p) {
        var c = el("div", "gdCard");
        c.innerHTML = "<span class='gdMain'><b class='gdT'>" + p.t + "</b>" +
          (p.latin ? "<small class='gdLat' dir='ltr'>" + p.latin + "</small>" : "") +
          "<span class='gdAr'>" + p.ar + "</span></span>" +
          (p.audio ? "<i class='dcSpk' data-a='" + p.audio + "' role='button' aria-label='اسمع'>🔊</i>" : "");
        var spk = c.querySelector(".dcSpk");
        if (spk) spk.onclick = function (ev) { ev.stopPropagation(); playFile(spk.getAttribute("data-a")); };
        wrap.appendChild(c);
      });
    }
    var tipTxt = tips.length ? tips.join(" · ") : "التيفيناغ بتتقرا من اليمين للشمال، واللاتيني اللي تحت الكلمة هو النطق. جرّب تقرا الكلمة بصوت عالي قبل ما تكمّل.";
    wrap.appendChild(el("div", "gdSec", "TIP — نصيحة"));
    wrap.appendChild(el("div", "gdTip", "<b>خد بالك</b>" + tipTxt));
    go("sGuide");
  }
  $("gdBack").onclick = function () { go("sPath"); renderPath(); };

  /* ================= المهام ================= */
  function questsList() {
    var done = Object.keys(S.done).length;
    return [
      { t: "كمّل درس واحد", now: Math.min(done, 1), max: 1, xp: 10 },
      { t: "كمّل ٣ دروس", now: Math.min(done, 3), max: 3, xp: 20 },
      { t: "اجمع ٥٠ نقطة", now: Math.min(S.xp || 0, 50), max: 50, xp: 15 }
    ];
  }
  function renderQuests() {
    $("qsXp").textContent = (S.xp || 0) + " نقطة";
    var qs = questsList();
    var box = $("questList"); box.innerHTML = "";
    qs.forEach(function (q) {
      var pct = Math.round(q.now / q.max * 100);
      var d = el("div", "quest" + (pct >= 100 ? " done" : ""));
      d.innerHTML = "<div class='qHead'><b>" + q.t + "</b><span class='qXp'>+" + q.xp + " نقطة</span></div>" +
        "<div class='qBar'><i style='width:" + pct + "%'></i></div><small class='muted'>" + q.now + " / " + q.max + "</small>";
      box.appendChild(d);
    });
  }
  /* ================= القاموس ================= */
  var DICT = [], DC = { q: "", f: "all", unit: "" };
  function foldAr(x) {
    return String(x || "").replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647")
      .replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064A");
  }
  function foldLat(x) {
    var m = { "\u1E93": "z", "\u1E0D": "d", "\u1E6D": "t", "\u1E25": "h", "\u1E63": "s", "\u0263": "gh", "\u025B": "e", "\u1E5B": "r", "\u010D": "c", "\u0161": "s", "\u017E": "z", "\u0101": "a", "\u012B": "i", "\u016B": "u" };
    var y = String(x || "").toLowerCase().replace(/[\u1E93\u1E0D\u1E6D\u1E25\u1E63\u0263\u025B\u1E5B\u010D\u0161\u017E\u0101\u012B\u016B]/g, function (c) { return m[c] || c; });
    return y.normalize ? y.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : y;
  }
  function buildDict() {
    DICT = [];
    var seen = {}, unitOrder = [];
    (D.levels || []).forEach(function (L) {
      (L.units || []).forEach(function (u) {
        var un = u.titleAr || u.title || "";
        if (unitOrder.indexOf(un) < 0) unitOrder.push(un);
        (u.lessons || []).forEach(function (l) {
          (l.items || []).forEach(function (it) {
            if (it.kind === "letter" || !it.tifinagh || !it.ar) return;
            var t = it.tifinagh, e = seen[t];
            if (!e) {
              e = seen[t] = { t: t, latin: "", ar: it.ar, audio: "", unit: un, cefr: L.cefr || L.id, lesson: l };
              DICT.push(e);
            }
            if (!e.latin && it.latin) e.latin = it.latin;
            if (!e.audio && it.audioUrl) e.audio = it.audioUrl;
          });
        });
      });
    });
    DICT.forEach(function (e) {
      var w = WORDS[e.t] || {};
      if (!e.latin && w.latin) e.latin = w.latin;
      if (!e.ar && w.ar) e.ar = w.ar;
      e.sAr = foldAr(e.ar); e.sLat = foldLat(e.latin);
      e.order = unitOrder.indexOf(e.unit);
    });
    DICT.sort(function (a, b) {
      if (a.order !== b.order) return a.order - b.order;
      return a.sLat < b.sLat ? -1 : a.sLat > b.sLat ? 1 : 0;
    });
    var sel = $("dcUnit");
    if (sel) sel.innerHTML = "<option value=''>كل الوحدات</option>" + unitOrder.map(function (u) {
      return "<option value='" + String(u).replace(/'/g, "&#39;") + "'>" + u + "</option>";
    }).join("");
  }
  function renderDict() {
    if (!DICT.length) buildDict();
    var qr = String(DC.q || "").trim(), qa = foldAr(qr), ql = foldLat(qr);
    var list = DICT.filter(function (e) {
      if (DC.f === "audio" && !e.audio) return false;
      if (DC.unit && e.unit !== DC.unit) return false;
      if (!qr) return true;
      return e.t.indexOf(qr) >= 0 || e.sAr.indexOf(qa) >= 0 || (e.sLat && e.sLat.indexOf(ql) >= 0);
    });
    var cnt = $("dcCount"); if (cnt) cnt.textContent = list.length + " كلمة";
    var box = $("dcList"); if (!box) return;
    if (!list.length) { box.innerHTML = "<div class='dcEmpty'>مفيش كلمة بالبحث ده. جرّب حروف أقل.</div>"; return; }
    box.innerHTML = list.map(function (e) {
      return "<button class='dcRow' data-t='" + e.t + "'>" +
        "<span class='dcMain'>" +
          "<span class='dcHead'><b class='dcT'>" + e.t + "</b>" +
            (e.latin ? "<small class='dcLat' dir='ltr'>" + e.latin + "</small>" : "") +
          "</span>" +
          "<span class='dcLine'><span class='dcAr'>" + e.ar + "</span>" +
            "<small class='dcSub'>" + e.unit + "</small></span>" +
        "</span>" +
        "<span class='dcMeta'>" +
          (e.audio ? "<i class='dcSpk' data-a='" + e.audio + "' role='button' aria-label='اسمع الكلمة'>🔊</i>" : "") +
        "</span></button>";
    }).join("");
  }
  function openDictWord(t) {
    for (var i = 0; i < DICT.length; i++) if (DICT[i].t === t) { startLesson(DICT[i].lesson); return; }
  }
  if ($("dcInput")) {
    $("dcInput").addEventListener("input", function () { DC.q = this.value; renderDict(); });
    $("dcClear").onclick = function () { DC.q = ""; $("dcInput").value = ""; renderDict(); $("dcInput").focus(); };
    $("dcUnit").onchange = function () { DC.unit = this.value; renderDict(); };
    [].forEach.call(document.querySelectorAll(".dchip"), function (b) {
      b.onclick = function () {
        DC.f = b.getAttribute("data-f");
        [].forEach.call(document.querySelectorAll(".dchip"), function (x) { x.classList.toggle("on", x === b); });
        renderDict();
      };
    });
    $("dcList").addEventListener("click", function (ev) {
      var spk = ev.target.closest ? ev.target.closest(".dcSpk") : null;
      if (spk) { ev.preventDefault(); ev.stopPropagation(); playFile(spk.getAttribute("data-a")); return; }
      var row = ev.target.closest ? ev.target.closest(".dcRow") : null;
      if (row) openDictWord(row.getAttribute("data-t"));
    });
  }

  /* ================= ملفي ================= */
  function renderProfile() {
    var L = levelOf(S.level) || firstLevel();
    $("profStats").innerHTML = "<div>" + (S.xp || 0) + "<small>نقطة</small></div><div>" +
      Object.keys(S.done).length + "<small>درس</small></div><div>" + (L ? L.cefr : "—") + "<small>مستوى</small></div>";
  }
  $("btnReset").onclick = function () {
    var w = el("div", "modal");
    w.innerHTML = "<div class='mbox'><h3>تصفير التقدم؟</h3><p class='muted'>هيمسح النقط والدروس المكتملة والمستوى.</p><button class='btn primary' id='yesReset'>امسح</button><button class='btn ghost' id='noReset'>إلغاء</button></div>";
    document.body.appendChild(w);
    $("yesReset").onclick = function () {
      var L = firstLevel();
      S.xp = 0; S.done = {}; S.level = L ? L.id : ""; save(); w.remove();
      curLevel = L ? L.id : curLevel; renderChips(); renderPath(); renderProfile();
    };
    $("noReset").onclick = function () { w.remove(); };
  };
  [].forEach.call(document.querySelectorAll(".nav button"), function (b) {
    b.onclick = function () {
      var t = b.getAttribute("data-nav");
      if (t === "sPath") renderPath();
      if (t === "sLeagues") renderLeagues();
      if (t === "sQuests") renderQuests();
      if (t === "sDict") renderDict();
      if (t === "sProfile") renderProfile();
      go(t);
    };
  });

  /* ================= الأونبوردينج ================= */
  var onbLvl = "zero";
  function onbShow(n) {
    ["onb1", "onb2", "onb3"].forEach(function (id, i) { $(id).hidden = (i + 1 !== n); });
  }
  [].forEach.call(document.querySelectorAll("#sOnb .onbOpt"), function (b) {
    b.onclick = function () {
      var box = b.parentNode;
      [].forEach.call(box.querySelectorAll(".onbOpt"), function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      if (b.getAttribute("data-lvl")) onbLvl = b.getAttribute("data-lvl");
    };
  });
  $("onbNext1").onclick = function () { onbShow(2); };
  $("onbNext2").onclick = function () { onbShow(3); };
  function firstLevel() {
    for (var i = 0; i < D.levels.length; i++) {
      if (!D.levels[i].locked && (D.levels[i].units || []).length) return D.levels[i];
    }
    return null;
  }
  function firstLesson() {
    var L = firstLevel();
    if (!L) return null;
    for (var u = 0; u < L.units.length; u++) {
      for (var l = 0; l < L.units[u].lessons.length; l++) {
        if ((L.units[u].lessons[l].items || []).length) return L.units[u].lessons[l];
      }
    }
    return null;
  }
  $("onbZero").onclick = function () {
    var L = firstLevel(), lesson = firstLesson();
    S.onboarded = true;
    if (L) { S.level = L.id; curLevel = L.id; }
    save(); renderChips(); renderPath();
    if (lesson) startLesson(lesson);
    else { note("المنهج مش محمّل — جرّب تحدّث الصفحة."); go("sPath"); }
  };
  $("onbTest").onclick = function () {
    var pool = [];
    D.levels.forEach(function (L) {
      if (L.id !== "a1") return;
      (L.units || []).forEach(function (u) { (u.lessons || []).forEach(function (l) { (l.items || []).forEach(function (it) { if (it.kind === "word" && it.exercise === "choice" && !it.rev) pool.push(it); }); }); });
    });
    if (!pool.length) { note("مفيش أسئلة اختبار جاهزة."); return; }
    var pick = shuffle(pool).slice(0, 6).map(function (it) { return JSON.parse(JSON.stringify(it)); });
    S.onboarded = true; save();
    startLesson({ id: "placement", titleAr: "اختبار تحديد المستوى", items: pick });
  };

  loadState();
  prepare();
  buildDict();
  (function () {
    var L = firstLevel();
    curLevel = levelOf(S.level) ? S.level : (L ? L.id : (D.levels[0] ? D.levels[0].id : ""));
    if (!levelOf(S.level) && L) { S.level = L.id; save(); }
  })();
  renderChips(); renderPath();
  if (!S.onboarded) { onbShow(1); go("sOnb"); }
  window.TAM = { S: S, Q: Q, D: D, DICT: DICT, DC: DC, renderDict: renderDict, buildDict: buildDict, startLesson: startLesson, renderPath: renderPath, go: go, level: setLevel };
})();
