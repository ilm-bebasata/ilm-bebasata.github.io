/* =====================================================================
   حكايات · hk-import.js · استيراد كتاب أو قصة PDF وتحويلها لدرس
   - pdf.js من vendor/ (محلي) لاستخراج النص
   - لو الصفحات صور: OCR بـ Tesseract.js (مجاني، في المتصفح، بدون مفتاح)
   - شاشة مراجعة: المستخدم يشوف النص ويعدّله قبل التحويل
   - تحويل النص لدرس بنفس schema الدروس: مفردات · قصة · اختبار · كويز
   - المعاني: قاموس القصص الموجود الأول، وبعده MyMemory ثم gtx (بدون مفاتيح)
   - المرادفات: Datamuse
   كل حاجة بتتخزن في localStorage، والقصص المرفوعة بتظهر في المكتبة تحت «قصصك».
   ===================================================================== */
(function () {
  "use strict";

  var LS = "hk_imported_v1";
  var LS_CACHE = "hk_tr_cache_v1";
  var MAX_PAGES = 300;
  var MAX_CHARS = 120000;

  var S = { file: null, title: "", level: "A1", pages: 0, text: "", ocr: false, conf: null, busy: false, chars: 0 };

  /* ---------------- أدوات ---------------- */
  function el(tag, cls, id) { var e = document.createElement(tag); if (cls) e.className = cls; if (id) e.id = id; return e; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function say(m) { try { if (typeof toast === "function") { toast(m); return; } } catch (e) {} }
  function ls(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------------- الحالة المخزنة ---------------- */
  function loadImported() { var a = ls(LS, []); return Array.isArray(a) ? a : []; }
  function saveImported(a) {
    try { localStorage.setItem(LS, JSON.stringify(a)); return true; }
    catch (e) { say("المساحة على الجهاز خلصت — امسح قصة مرفوعة قديمة الأول"); return false; }
  }
  /* مسودة آخر كتاب: النص المستخرج بيتحفظ أول ما القراءة تخلص، فلو البناء فشل
     أو الصفحة اتقفلت، الكتاب مش بيضيع — بترجع تكمّل من المراجعة. */
  var DRAFT = "hk_import_draft_v1";
  function saveDraft() {
    try {
      localStorage.setItem(DRAFT, JSON.stringify({ t: S.title, lv: S.level, pages: S.pages, total: S.pdfTotal || S.pages, text: S.text, at: Date.now() }));
      return true;
    } catch (e) { return false; }
  }
  function loadDraft() {
    try {
      var o = JSON.parse(localStorage.getItem(DRAFT) || "null");
      return (o && o.text && o.text.length > 200) ? o : null;
    } catch (e) { return null; }
  }
  function clearDraft() { try { localStorage.removeItem(DRAFT); } catch (e) {} }

  function injectStories() {
    if (typeof STORIES === "undefined") return;
    loadImported().forEach(function (s) {
      if (!s || !s.id) return;
      if (!STORIES.some(function (x) { return x.id === s.id; })) STORIES.push(s);
    });
  }

  /* ---------------- تحميل pdf.js ---------------- */
  var pdfReady = null;
  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfReady) return pdfReady;
    pdfReady = new Promise(function (res, rej) {
      var done = false;
      function ok() {
        if (done) return;
        done = true;
        try {
          if (!window.pdfjsLib) throw new Error("pdf.js ما اتحمّلش");
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js";
          res(window.pdfjsLib);
        } catch (e) { fail(); }
      }
      function fail() {
        if (done) return;
        done = true;
        /* فشل التحميل مايسيبش الوعد مسموم للأبد — نمسحه عشان المحاولة الجاية تحمّل تاني */
        pdfReady = null;
        rej(new Error("pdf.js ما اتحمّلش"));
      }
      var s = document.createElement("script");
      s.src = "vendor/pdf.min.js";
      s.onload = ok;
      s.onerror = fail;
      document.head.appendChild(s);
      /* 502 من الـCDN بييجي كصفحة HTML: onload بيحصل وpdfjsLib مش موجود،
         وأحيانًا مفيش onload ولا onerror — فمهلة صريحة. */
      setTimeout(function () { if (!done && !window.pdfjsLib) fail(); }, 10000);
    });
    return pdfReady;
  }

  /* ---------------- شاشة الاستيراد ---------------- */
  function ui() {
    if ($("hkimp")) return;
    var st = el("style", null, "hkimpCSS");
    st.textContent = [
      "#hkimp{position:fixed;inset:0;z-index:99990;background:#0b1118;color:#e8eef5;display:none;flex-direction:column}",
      "#hkimp.on{display:flex}",
      "#hkimp .hdr{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #1e2a37;background:#0e1620}",
      "#hkimp .hdr b{font-size:16px;flex:1}",
      "#hkimp .x{background:#1b2735;border:0;color:#e8eef5;border-radius:10px;width:36px;height:36px;font-size:18px}",
      "#hkimp .body{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:12px}",
      "#hkimp .card{background:#111c27;border:1px solid #1e2a37;border-radius:14px;padding:14px}",
      "#hkimp h3{margin:0 0 8px;font-size:16px}",
      "#hkimp p{margin:0 0 8px;font-size:14px;line-height:1.7;color:#b9c6d4}",
      "#hkimp .big{width:100%;padding:15px;border-radius:14px;border:0;background:#22d3b8;color:#04211d;font-size:16px;font-weight:700}",
      "#hkimp .ghost{width:100%;padding:13px;border-radius:14px;border:1px solid #2a3a4b;background:#152130;color:#e8eef5;font-size:15px}",
      "#hkimp textarea{width:100%;min-height:220px;box-sizing:border-box;background:#0b131b;color:#e8eef5;border:1px solid #24344a;border-radius:12px;padding:12px;font-size:14px;line-height:1.7;direction:ltr;text-align:left}",
      "#hkimp .row{display:flex;gap:8px;flex-wrap:wrap}",
      "#hkimp .pill{background:#16222f;border:1px solid #24344a;border-radius:999px;padding:6px 12px;font-size:13px}",
      "#hkimp .bar{height:8px;background:#16222f;border-radius:99px;overflow:hidden}",
      "#hkimp .bar i{display:block;height:100%;width:0;background:#22d3b8;transition:width .25s}",
      "#hkimp .warn{background:#3a2410;border-color:#7a4a12;color:#ffd7a1}",
      "#hkimp .stat{font-size:13px;color:#8fa3b8;display:block;line-height:1.7}",
      "#hkimp .stat bdi,#hkimp .stat span,#hkimp .stat b{display:inline!important;unicode-bidi:isolate}",
      "#hkimp .lvl{display:flex;gap:6px;flex-wrap:wrap}",
      "#hkimp .lvl button{padding:9px 13px;border-radius:10px;border:1px solid #24344a;background:#152130;color:#e8eef5;font-size:14px}",
      "#hkimp .lvl button.on{background:#22d3b8;color:#04211d;border-color:#22d3b8;font-weight:700}"
    ].join("\n");
    document.head.appendChild(st);

    var box = el("div", null, "hkimp");
    box.innerHTML =
      '<div class="hdr"><b id="hkimpTitle">ارفع كتاب أو قصة PDF</b><button class="x" id="hkimpX">✕</button></div>' +
      '<div class="body" id="hkimpBody"></div>';
    document.body.appendChild(box);

    var inp = el("input", null, "hkimpFile");
    /* accept بـ mime واحد بس: إضافة الامتداد ".pdf" بتخلي منتقي الملفات
       على بعض نسخ أندرويد ما يفتحش خالص (شغال على الويب، بيفشل جوه الـWebView). */
    inp.type = "file"; inp.accept = "application/pdf";
    inp.style.display = "none";
    document.body.appendChild(inp);
    inp.addEventListener("change", function () { if (inp.files && inp.files[0]) startFile(inp.files[0]); });

    $("hkimpX").addEventListener("click", close);
  }

  function open() {
    /* فتح البانل = مفيش عملية شغالة. من غير كده لو عملية قديمة علّقت وسبت
       S.busy = true، أي محاولة استيراد بعدها بتفشل في صمت (startFile بترجع فورًا). */
    S.busy = false;
    ui(); $("hkimp").classList.add("on"); stepPick();
    try { loadExtraGloss(); } catch (e) {}
  }
  function close() { var b = $("hkimp"); if (b) b.classList.remove("on"); S.busy = false; }

  function body(html) { var b = $("hkimpBody"); if (b) b.innerHTML = html; }
  function title(t) { var e = $("hkimpTitle"); if (e) e.textContent = t; }

  /* إفصاح واضح: إيه اللي بيفضل على الجهاز وإيه اللي بيطلع برة.
     بيظهر مرة (بيتخزن hk_import_privacy_ack)، وبعد كده سطر صغير. */
  function privacyNotice() {
    var ack = false;
    try { ack = localStorage.getItem("hk_import_privacy_ack") === "1"; } catch (e) {}
    if (ack) {
      return '<p class="stat" style="margin-top:8px;font-size:12.5px">افتكر: الملف والدرس على جهازك، والترجمة/القاموس بيبعتوا كلمات وجمل لخدمات على النت. <a href="/privacy/" target="_blank" rel="noopener">التفاصيل</a></p>';
    }
    return '<div class="card" id="hkimpPriv" style="border-color:rgba(255,138,60,.45)">' +
      '<h3 style="margin:0 0 6px">قبل ما ترفع</h3>' +
      '<p style="margin:0 0 8px">قراءة الملف وتخزين الدرس بيحصل <b>على جهازك</b>. لكن الترجمة والقاموس بيبعتوا الكلمات والجمل لخدمات على النت (Google Translate، MyMemory، Free Dictionary). لو الملف فيه حاجة خاصة، متستوردوش.</p>' +
      '<p style="margin:0 0 10px"><a href="/privacy/" target="_blank" rel="noopener">تفاصيل الخصوصية</a></p>' +
      '<button class="ghost" id="hkimpPrivOk" style="margin:0">تمام، فهمت</button></div>';
  }
  function draftCard() {
    var d = loadDraft();
    if (!d) return "";
    var w = (d.text.match(/[A-Za-z']+/g) || []).length;
    return '<div class="card" style="border-color:rgba(88,204,2,.45)"><h3 style="margin:0 0 6px">فيه كتاب لسه مش متحوّل</h3>' +
      '<p class="stat" style="margin:0 0 8px">' + esc(d.t || "قصة") + ' · ' + (d.pages || "?") + ' صفحة · ' + w + ' كلمة — النص محفوظ عندك.</p>' +
      '<button class="big" id="hkimpResume">كمّل آخر كتاب</button></div>';
  }
  function stepPick() {
    title("ارفع كتاب أو قصة PDF");
    body(
      '<div class="card"><h3>من ملف PDF لدرس كامل</h3>' +
      '<p>اختار ملف PDF من جهازك. لو الملف نص عادي، النص بيتقرا على طول. لو الملف صور صفحات (كتب ممسوحة)، التطبيق بيحوّل الصور لنص (OCR) وبعدها بتشوف النص وتعدّله قبل ما يتحوّل درس.</p>' +
      '<p class="stat" dir="rtl">الحد الحالي: <bdi dir="ltr">' + MAX_PAGES + '</bdi> صفحة · <bdi dir="ltr">' + Math.round(MAX_CHARS / 1000) + '</bdi> ألف حرف.</p></div>' +
      privacyNotice() +
      draftCard() +
      '<button class="big" id="hkimpPick">اختار ملف PDF</button>' +
      '<button class="ghost" id="hkimpCancel">إلغاء</button>'
    );
    var rs = document.getElementById("hkimpResume");
    if (rs) rs.onclick = function () {
      var d = loadDraft();
      if (!d) { stepPick(); return; }
      S.title = d.t || "قصة"; S.level = d.lv || "A1"; S.pages = d.pages || 0;
      S.pdfTotal = d.total || d.pages || 0; S.text = d.text; S.chars = d.text.length; S.ocr = false;
      stepReview();
    };
    var okBtn = document.getElementById("hkimpPrivOk");
    if (okBtn) okBtn.onclick = function () {
      try { localStorage.setItem("hk_import_privacy_ack", "1"); } catch (e) {}
      var c = document.getElementById("hkimpPriv");
      if (c && c.parentNode) c.parentNode.removeChild(c);
    };
    $("hkimpPick").onclick = function () {
      var inp = $("hkimpFile");
      var opened = false;
      inp.addEventListener("change", function () { opened = true; }, { once: true });
      try { inp.click(); } catch (e) {}
      /* ممنوع سكوت: لو منتقي الملفات مفتحش، نقول للمستخدم يعمل إيه */
      setTimeout(function () {
        if (opened || S.busy) return;
        if (!inp.files || !inp.files.length) {
          toast("اختيار الملف مفتحش — جرّب تختار الـPDF من تطبيق «الملفات» على الموبايل، أو افتح التطبيق من المتصفح");
        }
      }, 3000);
    };
    $("hkimpCancel").onclick = close;
  }

  function prog(pct, msg) {
    body('<div class="card"><h3>' + esc(msg || "شغال…") + '</h3><div class="bar"><i style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div></div>');
  }

  /* ---------------- قراءة الـPDF ---------------- */
  function startFile(file) {
    if (S.busy) return;
    S.busy = true;
    S.file = file;
    /* اسم الملف مش عنوان: نشيل الامتداد والشرطات والأرقام الزايدة.
       لو مفيش حاجة صالحة، نسيب الخانة فاضية بدل "test-story". */
    S.title = (function (nm) {
      var t = String(nm || "").replace(/\.[A-Za-z0-9]{1,5}$/, "");
      t = t.replace(/[_\-]+/g, " ").replace(/\s+/g, " ").trim();
      if (!/[A-Za-z\u0600-\u06FF]/.test(t)) { return ""; }
      if (/^(test|untitled|document|scan|img|image|file)\b/i.test(t)) { return ""; }
      return t.slice(0, 60);
    })(file.name);
    title("بنقرا الملف…");
    prog(4, "بنفتح الملف…");
    var fr = new FileReader();
    fr.onload = function () {
      var d = new Uint8Array(fr.result);
      /* ملف مش PDF (نص أو صورة اتغيّر امتدادها): بنقوله بالاسم بدل ما البانل يقفل
         من غير أي رسالة. أول 5 بايت لازم تكون %PDF-. */
      var head = "";
      try { head = String.fromCharCode.apply(null, d.slice(0, 5)); } catch (e) { head = ""; }
      if (head.indexOf("%PDF-") !== 0) {
        S.busy = false;
        fail("الملف ده مش PDF", "الملف اللي اخترته اسمه .pdf بس محتواه مش PDF. جرّب ملف PDF تاني، أو حوّل الملف لـPDF الأول.");
        return;
      }
      S._data = d; readPdf(d.slice());
    };
    fr.onerror = function () { S.busy = false; fail("الملف ما اتقراش من الجهاز"); };
    fr.readAsArrayBuffer(file);
  }

  function fail(msg, extra) {
    S.busy = false;
    try { var bx = $("hkimp"); if (bx) { bx.classList.add("on"); } } catch (e) {}
    /* العنوان مينفعش يفضل «بنقرا الملف…» وفيه كارت مشكلة معروض */
    try { title("مشكلة"); } catch (e) {}
    body('<div class="card warn"><h3>مشكلة</h3><p>' + esc(msg) + "</p>" + (extra ? '<p class="stat">' + esc(extra) + "</p>" : "") +
      '</div><button class="ghost" id="hkimpBack">رجوع</button>');
    var b = $("hkimpBack"); if (b) b.onclick = stepPick;
  }

  /* سطر بيتكرر في أول/آخر أكتر من صفحتين = هيدر/فوتر الكتاب، مش نص القصة */
  function stripRunningHeads(pages) {
    var head = {}, foot = {}, i, lines, k;
    function key(l) { return l.toLowerCase().replace(/\s+/g, " ").replace(/[0-9]+/g, "#").trim(); }
    for (i = 0; i < pages.length; i++) {
      lines = String(pages[i] || "").split("\n").filter(function (x) { return x.trim(); });
      if (lines.length > 1) {
        k = key(lines[0]); if (k.length > 2) head[k] = (head[k] || 0) + 1;
        k = key(lines[lines.length - 1]); if (k.length > 2) foot[k] = (foot[k] || 0) + 1;
      }
    }
    function isHead(l, m) { var k = key(l); return k.length > 2 && m[k] >= 3 && k.split(" ").length <= 12; }
    return pages.map(function (pg) {
      var ls = String(pg || "").split("\n");
      return ls.filter(function (l, idx) {
        if (!l.trim()) return true;
        if (idx === 0 && isHead(l, head)) return false;
        if (idx === ls.length - 1 && isHead(l, foot)) return false;
        return true;
      }).join("\n").trim();
    });
  }

  /* الجملة اللي بتقطع على نهاية الصفحة بتكمّل في اللي بعدها */
  function joinPages(pages) {
    var out = [];
    for (var i = 0; i < pages.length; i++) {
      var p = String(pages[i] || "").trim();
      if (!p) continue;
      if (out.length) {
        var prev = out[out.length - 1];
        if (!/[.!?:;…"'”’)\]]$/.test(prev) && /^["“'(\[]?[a-z]/.test(p)) {
          /* نهاية صفحة = نفس حكم نهاية سطر: كلمة مقطوعة تتلزق من غير مسافة */
          var glue = cutMidWord(prev.replace(/\s+$/, ""), p);
          out[out.length - 1] = prev.replace(/\s+$/, "") + (glue ? "" : " ") + p;
          continue;
        }
      }
      out.push(p);
    }
    return out;
  }

  /* سطور الصفحة من إحداثيات pdf.js: كل عنصر ليه transform=[a,b,c,d,x,y].
     بنجمع العناصر اللي على نفس الخط (y متقارب) ونرتّبهم بالعرض. */
  function linesOf(tc) {
    var items = (tc && tc.items) || [], rows = [], i, it, tr, x, y, h, found, j;
    for (i = 0; i < items.length; i++) {
      it = items[i];
      if (!it || typeof it.str !== "string" || !it.str) continue;
      tr = it.transform || [1, 0, 0, 1, 0, 0];
      x = tr[4] || 0; y = tr[5] || 0; h = Math.abs(tr[3]) || it.height || 10;
      found = null;
      for (j = rows.length - 1; j >= 0; j--) {
        if (Math.abs(rows[j].y - y) <= Math.max(2, h * 0.45)) { found = rows[j]; break; }
      }
      if (!found) { found = { y: y, h: h, parts: [] }; rows.push(found); }
      found.parts.push({ x: x, s: it.str, w: it.width || 0 });
    }
    rows.sort(function (a, b) { return b.y - a.y; });
    var lines = [];
    rows.forEach(function (r) {
      r.parts.sort(function (a, b) { return a.x - b.x; });
      var s = "", x0 = 1e9, x1 = -1e9;
      r.parts.forEach(function (p) {
        var t = p.s;
        if (!t) return;
        if (s && !/\s$/.test(s) && !/^\s/.test(t)) s += " ";
        s += t;
        if (p.x < x0) x0 = p.x;
        if (p.x + p.w > x1) x1 = p.x + p.w;
      });
      var txt = s.replace(/\s+/g, " ").trim();
      if (!txt) return;
      if (x1 < x0) { x0 = 0; x1 = txt.length * 5; }
      lines.push({ y: r.y, txt: txt, w: x1 - x0 });
    });
    return lines;
  }

  /* فصل فقرات حقيقي: نهاية الفقرة = سطر قصير عن عرض بلوك النص، أو فراغ رأسي
     أكبر من المعتاد، أو سطر ملوش علامة ترقيم واللي بعده بيبدأ بحرف كبير
     (وساعتها السطر مش ماكي العرض كله، يعني مش سطر ملفوف). */
  function paragraphsOf(lines) {
    if (!lines || !lines.length) return "";
    var ws = lines.map(function (l) { return l.w; }).sort(function (a, b) { return a - b; });
    var maxW = ws[ws.length - 1] || 0;
    var gaps = [], i, g;
    for (i = 1; i < lines.length; i++) { g = lines[i - 1].y - lines[i].y; if (g > 0) gaps.push(g); }
    gaps.sort(function (a, b) { return a - b; });
    var medGap = gaps.length ? gaps[Math.floor(gaps.length / 2)] : 0;
    var out = [], cur = [];
    function flush() { if (cur.length) { out.push(cur.join(" ")); cur = []; } }
    for (i = 0; i < lines.length; i++) {
      var l = lines[i], next = lines[i + 1];
      /* كلمة بتتقطع بشرطة على آخر السطر (walk- / ed) بتتوصل من غير مسافة،
         وإلا بتطلع كلمتين مقطوعتين في نص الجملة. */
      var pv = cur.length ? cur[cur.length - 1] : null;
      if (pv && /[A-Za-z]-$/.test(pv) && /^[a-z]/.test(l.txt)) cur[cur.length - 1] = pv.slice(0, -1) + l.txt;
      else if (pv && cutMidWord(pv, l.txt)) cur[cur.length - 1] = pv + l.txt;   /* كلمة مقطوعة نصّين: ke + pt */
      else cur.push(l.txt);
      if (!next) { flush(); break; }
      var gap = l.y - next.y;
      var shortLine = maxW > 0 && l.w < maxW * 0.8;
      var bigGap = medGap > 0 && gap > medGap * 1.45;
      var term = /[.!?:;…"'”’)\]»]$/.test(l.txt);
      var nextCaps = /^["“'(\[]?[A-Z0-9]/.test(next.txt);
      var fullMeasure = maxW > 0 && l.w >= maxW * 0.9;
      /* نهاية فقرة لو: فراغ رأسي كبير، أو سطر قصير خلص بعلامة ترقيم،
         أو سطر ملوش علامة ترقيم واللي بعده بيبدأ بحرف كبير ومش ماكي العرض.
         سطر ملفوف عادي (بيكمّل نفس الجملة) اللي بعده بيبدأ بحرف صغير مبيتقفلش. */
      /* سطر بيقطع في نص الجملة (مفيش ترقيم) واللي بعده بيبدأ بحرف كبير = جملتين مش جملة،
         حتى لو السطر ماكي العرض. من غير الشرط ده كانوا بيتلزقوا في جملة واحدة مقطوعة
         وتدخل الكويز كده. */
      var dangling = !term && !/[,;:\-–]$/.test(l.txt);
      var breakIt = bigGap || (term && shortLine) || (nextCaps && (shortLine || dangling || (!term && !fullMeasure)));
      if (breakIt) flush();
    }
    return out.join("\n\n");
  }

  function readPdf(data) {
    /* النص الكامل من streams الملف — بيتحسب في الخلفية ويُستخدم لو pdf.js قص */
    try { S.__rawJob = rawPdfText(data.slice(0)); S.__rawJob.then(function (t) { S.__rawFull = t || ""; }).catch(function () { S.__rawFull = ""; }); } catch (e) { S.__rawFull = ""; }
    loadPdfJs().then(function (pdfjsLib) {
      return pdfjsLib.getDocument({ data: data, isEvalSupported: false }).promise;
    }).then(function (pdf) {
      var n = Math.min(pdf.numPages, MAX_PAGES);
      S.pages = n;
      S.pdfTotal = pdf.numPages; /* العدد الحقيقي في الملف — عشان التحذير */
      var pages = [];
      var i = 1;
      function nextPage() {
        if (i > n) return done();
        prog(5 + Math.round((i / n) * 55), "بنقرا صفحة " + i + " من " + n);
        pdf.getPage(i).then(function (p) {
          /* مهلة لكل صفحة: صفحة واحدة عالقة كانت بتوقف الاستيراد كله (busy للأبد) */
          var to = new Promise(function (res) { setTimeout(function () { res(null); }, 8000); });
          return Promise.race([p.getTextContent(), to]).then(function (tc) {
            if (!tc) { pages.push(""); i++; setTimeout(nextPage, 0); return; }
            /* بنعيد بناء السطور والفقرات من إحداثيات النص، بدل ما نلزق كل
               عناصر الصفحة في سطر واحد (كان بيلزق العنوان بأول جملة). */
            var txt = paragraphsOf(linesOf(tc));
            pages.push(txt);
            i++;
            setTimeout(nextPage, 0);
          });
        }).catch(function () { pages.push(""); i++; setTimeout(nextPage, 0); });
      }
      function done() {
        try { finishRead(); } catch (err) { fail("مشكلة في قراءة الصفحات", String(err && err.message || err).slice(0, 140)); }
      }
      function finishRead() {
        /* نستنى استخراج النص الاحتياطي الأول (ممكن يكون أطول من نص pdf.js) */
        if (S.__rawJob && typeof S.__rawJob.then === "function") {
          S.__rawJob.then(function (t) { S.__rawFull = t || ""; }).catch(function () {}).then(function () { finishReadBody(); });
          S.__rawJob = null;
          return;
        }
        finishReadBody();
      }
      function finishReadBody() {
        /* joinPages بترجّع مصفوفة — .trim() عليها بيرمي TypeError كان بيسيب
           البانل واقف على «بنقرا صفحة X من Y» للأبد. */
        var all = joinPages(stripRunningHeads(pages)).join("\n\n").trim();
        /* لو النص الكامل من streams الملف أطول، يبقى pdf.js قص حاجة → ناخد الأكمل */
        try {
          var raw = S.__rawFull || "";
          if (raw && raw.length > all.length * 1.02) { all = raw; }
        } catch (e) {}
        S.text = all;
        S.ocr = false;
        S.chars = all.length;
        try { S.hand = guessHandwriting(all); } catch (e) { S.hand = null; }
        saveDraft();
        var perPage = all.length / Math.max(1, n);
        if (all.length < 120 || perPage < 60) { stepScanned(); return; }
        if (all.length > MAX_CHARS) all = all.slice(0, MAX_CHARS);
        stepReview();
      }
      nextPage();
    }).catch(function (e) {
      var msg = String(e && e.message || e);
      if (/pdf\.js/.test(msg)) fail("مكتبة قراءة الـPDF ما اتحمّلتش من السيرفر — جرّب تاني بعد شوية", msg.slice(0, 120));
      else fail("الملف ده مش PDF مقروء، أو عليه حماية — جرّب نسخة تانية منه", msg.slice(0, 120));
    });
  }

  /* ---------------- استخراج احتياطي من محتوى الـPDF ----------------
     pdf.js بيقص أي نص بيروح بعد حافة الصفحة (جربته على lantern2: بيرجع «his long»
     بدل «his long journey home.»). هنا بنقرا streams الملف نفسه ونطلّع النص الكامل
     من أوامر Tj/TJ، ونستخدمه لو طلع أطول من نص pdf.js. */
  function latin1(u8) {
    var out = "", i, n = u8.length, CH = 8192;
    for (i = 0; i < n; i += CH) { out += String.fromCharCode.apply(null, u8.subarray(i, Math.min(n, i + CH))); }
    return out;
  }
  function pdfUnescape(t) {
    return String(t).replace(/\\([nrtbf()\\]|[0-7]{1,3})/g, function (m, g) {
      if (/^[0-7]+$/.test(g)) { return String.fromCharCode(parseInt(g, 8)); }
      return ({ n: "\n", r: "\r", t: "\t", b: "\b", f: "\f" })[g] || g;
    });
  }
  function textOpsOf(str) {
    var out = [], re = /\((?:\\.|[^\\()])*\)\s*Tj|\[(?:[^\]]*)\]\s*TJ/g, m;
    while ((m = re.exec(str))) {
      var parts = m[0].match(/\((?:\\.|[^\\()])*\)/g) || [];
      var line = parts.map(function (x) { return pdfUnescape(x.slice(1, -1)); }).join("");
      if (line.trim()) { out.push(line); }
    }
    return out.join("\n");
  }
  function inflateBytes(u8) {
    if (typeof DecompressionStream === "undefined") { return Promise.resolve(null); }
    try {
      var ds = new DecompressionStream("deflate");
      var stream = new Blob([u8]).stream().pipeThrough(ds);
      return new Response(stream).arrayBuffer().then(function (b) { return new Uint8Array(b); }).catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }
  function rawPdfText(buf) {
    var u8 = new Uint8Array(buf), s = latin1(u8), out = [], re = /stream\r?\n/g, m, jobs = [];
    while ((m = re.exec(s))) {
      var start = m.index + m[0].length, end = s.indexOf("endstream", start);
      if (end < 0) { break; }
      var chunk = u8.subarray(start, end);
      if (!chunk.length) { continue; }
      if (chunk[0] === 0x78) {                       /* FlateDecode */
        jobs.push(inflateBytes(chunk).then(function (d) { return d ? latin1(d) : ""; }));
      } else {
        jobs.push(Promise.resolve(latin1(chunk)));
      }
    }
    return Promise.all(jobs).then(function (all) {
      var seen = {};
      all.forEach(function (txt) {
        if (!/Tj|TJ/.test(txt)) { return; }
        var t = textOpsOf(txt);
        if (!t) { return; }
        var k = t.replace(/\s+/g, " ").trim();     /* streams مكررة في بعض الملفات */
        if (seen[k]) { return; }
        seen[k] = 1;
        out.push(t);
      });
      return out.join("\n\n");
    });
  }

  /* ---------------- PDF صور → OCR ---------------- */
  function stepScanned() {
    S.busy = false;
    title("الملف ده صور مش نص");
    body(
      '<div class="card warn"><h3>الصفحات دي صور</h3>' +
      '<p>استخرجنا نص قليل جدًا (' + S.text.length + ' حرف من ' + S.pages + ' صفحة). ده معناه إن الملف صور صفحات — كتب مدرسية ممسوحة كتير بتبقى كده.</p>' +
      '<p>نقدر نحوّل الصور لنص (OCR) جوه التطبيق. أول مرة هينزّل بيانات اللغة (~10 ميجا) وبتتخزن، والمرات الجاية تبقى أسرع وتشتغل من غير نت.</p></div>' +
      '<button class="big" id="hkimpOcr">حوّل الصور لنص (OCR)</button>' +
      '<button class="ghost" id="hkimpBack2">رجوع</button>'
    );
    $("hkimpOcr").onclick = runOcr;
    $("hkimpBack2").onclick = stepPick;
  }

  var tessReady = null;
  function loadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (tessReady) return tessReady;
    tessReady = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.0.4/dist/tesseract.min.js";
      s.onload = function () { res(window.Tesseract); };
      s.onerror = function () { rej(new Error("Tesseract ما اتحمّلش")); };
      document.head.appendChild(s);
    });
    return tessReady;
  }

  /* تصحيح أخطاء الـOCR: كلمة نادرة (مرة واحدة) ↔ كلمة متكررة بمسافة تعديل صغيرة.
     بنصلح بس لو فيه مرشح واحد واضح، والباقي بنعلّمه للمستخدم في شاشة المراجعة. */
  function fixOcr(text) {
    var t = String(text || "");
    var words = t.match(/[A-Za-z][A-Za-z']*/g) || [];
    var freq = {};
    words.forEach(function (w) { var k = w.toLowerCase(); freq[k] = (freq[k] || 0) + 1; });
    var vocab = {};
    Object.keys(freq).forEach(function (k) { if (freq[k] >= 2 && k.length >= 2) vocab[k] = freq[k]; });
    try { var g = localGloss(); Object.keys(g).forEach(function (k) { if (k.length >= 2) vocab[k] = Math.max(vocab[k] || 0, 2); }); } catch (e) {}
    var vlist = Object.keys(vocab);
    function dist(a, b, maxd) {
      if (Math.abs(a.length - b.length) > maxd) return maxd + 1;
      var i = 0, j = 0, diff = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; continue; }
        if (++diff > maxd) return diff;
        if (a.length > b.length) i++;
        else if (a.length < b.length) j++;
        else { i++; j++; }
      }
      if (i < a.length || j < b.length) diff++;
      return diff;
    }
    /* كلمات إنجليزي حقيقية مش بنلمسها أبدًا — التصحيح بيقتصر على الكلام
       اللي شكله مكسور. «ate» اتصححت «at» في الاختبار، وده تحريف معنى. */
    var KEEP = {};
    (STOP.join(" ") + " " +
      "ate eat eats ate ran run runs went go goes gone saw see sees seen made make makes said say says told tell tells " +
      "took take takes taken gave give gives given came come comes get gets got put puts read reads wrote write writes " +
      "sat sit sits stood stand stands found find finds thought think thinks knew know knows felt feel feels left leave " +
      "kept keep keeps brought bring brings began begin begins held hold holds heard hear hears wrote spent spend spent " +
      "big small long short high low old new good bad hot cold warm cool fast slow hard soft easy dark light bright " +
      "one two three four five six seven eight nine ten first second third next last more most less least many much " +
      "boy girl man men woman women child children mother father sister brother family home house room door window " +
      "day night morning evening week month year today tomorrow yesterday always never often sometimes soon again " +
      "water food bread milk tea cup plate table chair floor wall garden field tree flower bird fish dog cat horse " +
      "school class teacher book page word story tale rabbit garden field forest river sea boat ship road street town " +
      "city village king queen friend mother father sister brother uncle aunt baby hand head eye eyes face hair arm leg " +
      "yes no not very too also just only even still yet ever once twice here there where when what which who how why " +
      "his her its our their my your mine yours theirs ours hers him them us me you he she it we they this that these those").split(/\s+/).forEach(function (w) {
      if (w) KEEP[w] = 1;
    });
    var fixes = [], unsure = [];
    var map = {};
    Object.keys(freq).forEach(function (w) {
      if (freq[w] > 1 || vocab[w] || KEEP[w] || w.length < 3) return;
      /* مسافة 1 الأول. لو مفيش ولا مرشح وكلمة طويلة، جرّب مسافة 2 —
         (ic→is · worct→worst · citer→sister · Sehool→School).
         بنصلح بس لو المرشح واحد؛ أكتر من واحد = بنعلّمها للمستخدم. */
      var c1 = vlist.filter(function (v) { return v !== w && vocab[v] >= 2 && dist(w, v, 1) === 1; });
      if (c1.length === 1) { map[w] = c1[0]; fixes.push([w, c1[0]]); return; }
      if (c1.length > 1) { unsure.push(w); return; }
      if (w.length >= 5) {
        var c2 = vlist.filter(function (v) { return v !== w && vocab[v] >= 2 && dist(w, v, 2) === 2; });
        if (c2.length === 1) { map[w] = c2[0]; fixes.push([w, c2[0]]); return; }
        if (c2.length > 1) unsure.push(w);
      }
    });
    var out = t.replace(/[A-Za-z][A-Za-z']*/g, function (w) {
      var k = w.toLowerCase();
      if (!map[k]) return w;
      var r = map[k];
      return (w[0] === w[0].toUpperCase()) ? (r[0].toUpperCase() + r.slice(1)) : r;
    });
    return { text: out, fixes: fixes.slice(0, 40), unsure: unsure.slice(0, 40), n: fixes.length };
  }

  function runOcr() {
    if (S.busy) return;
    S.busy = true;
    S.ocr = true;
    var pages = 0; /* عدد الصفحات — كان معرّف جوه .then فاللوجر بيرمي ReferenceError */
    title("بنحوّل الصور لنص…");
    prog(3, "بنحمّل أداة الـOCR (أول مرة بس)…");
    var t0 = performance.now();
    loadTesseract().then(function (T) {
      return T.createWorker("eng", 1, {
        logger: function (m) {
          if (m.status === "recognizing text") {
            prog(20 + Math.round((m.progress || 0) * 70), "بنقرا الصفحة " + (curPage + 1) + " من " + pages);
          }
        }
      });
    }).then(function (worker) {
      return loadPdfJs().then(function (pdfjsLib) {
        return pdfjsLib.getDocument({ data: S._data.slice() }).promise.then(function (pdf) {
          var n = Math.min(pdf.numPages, MAX_PAGES);
          S.pdfTotal = pdf.numPages;
          pages = n;
          var out = [], confs = [];
          var i = 1;
          return (function loop() {
            if (i > n) {
              return worker.terminate().then(function () {
                var fixed = fixOcr(out.join("\n\n"));
                S.text = fixed.text;
                S.ocrFix = fixed;
                S.chars = S.text.length;
                S.conf = confs.length ? Math.round(confs.reduce(function (a, b) { return a + b; }, 0) / confs.length) : null;
                S.ocrMs = Math.round(performance.now() - t0);
                try {
                  var h = guessHandwriting(S.text) || {};
                  h.ocrConf = S.conf;
                  h.hand = !!h.hand || (S.conf != null && S.conf < 75);
                  S.hand = h;
                } catch (e) { S.hand = null; }
                stepReview();
              });
            }
            curPage = i - 1;
            prog(20 + Math.round(((i - 1) / n) * 70), "بنقرا الصفحة " + i + " من " + n);
            return pdf.getPage(i).then(function (p) {
              var vp = p.getViewport({ scale: 1.7 });
              var cv = document.createElement("canvas");
              cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
              var ctx = cv.getContext("2d");
              return p.render({ canvasContext: ctx, viewport: vp }).promise.then(function () {
                return worker.recognize(cv).then(function (r) {
                  out.push((r.data && r.data.text || "").trim());
                  if (r.data && typeof r.data.confidence === "number") confs.push(r.data.confidence);
                  i++;
                  return loop();
                });
              });
            });
          })();
        });
      });
    }).catch(function (e) {
      S.busy = false;
      fail("التعرّف على النص وقف في النص — جرّب تاني", String(e && e.message || e).slice(0, 140));
    });
    var curPage = 0;
  }

  /* ---------------- مراجعة النص ---------------- */
  function stepReview() {
    S.busy = false;
    var words = (S.text.match(/[A-Za-z']+/g) || []).length;
    title("راجع النص قبل التحويل");
    body(
      '<div class="card"><h3>' + (S.ocr ? "نص الـOCR" : "نص الملف") + '</h3>' +
      '<div class="row" style="margin-bottom:8px">' +
      '<span class="pill">' + S.pages + ' صفحة</span>' +
      (S.pdfTotal && S.pdfTotal > S.pages ? '<span class="pill" style="background:rgba(255,138,60,.18);border-color:rgba(255,138,60,.5);color:#FFC48A">الملف ' + S.pdfTotal + ' صفحة — بنقرا أول ' + S.pages + ' بس</span>' : '') +
      '<span class="pill">' + words + ' كلمة إنجليزي</span>' +
      (S.ocr && S.conf != null ? '<span class="pill" data-hk-td-skip>دقة الـOCR ≈ <b lang="en" dir="ltr">' + S.conf + '</b>%</span>' : '') +
      '</div>' +
      (S.ocr ? '<p class="stat">نص الـOCR بيطلع فيه غلطات، خصوصًا في العربي. صحّح اللي تشوفه غلط قبل ما يتحوّل درس.</p>' : '') +
      (S.hand && S.hand.hand ? '<div class="card warn" style="margin:8px 0;border-color:rgba(255,138,60,.6)">' +
        '<h3 style="margin:0 0 6px">يبدو إن الكتاب مكتوب بخط إيد ✍️</h3>' +
        '<p class="stat" style="margin:0">التعرف على الحروف هنا بيتلخبط — <b data-hk-td-skip>' + S.hand.known +
        '%</b> بس من الكلمات معروفة' + (S.hand.ocrConf != null ? '، ودقة الـOCR <b data-hk-td-skip lang="en" dir="ltr">' + S.hand.ocrConf + '%</b>' : '') +
        ' (المطبوع النضيف بيعدّي 75٪ ودقته فوق 85٪). راجع النص كويس قبل التحويل، والترجمة ممكن تطلع مكسورة في الأجزاء اللي اتقرأت غلط.</p></div>' : '') +
      (S.ocr && S.ocrFix && S.ocrFix.n ? '<p class="stat" style="color:#9BE3A8">صحّحنا <b>' + S.ocrFix.n + '</b> كلمة OCR مش متأكدين منها: ' +
        S.ocrFix.fixes.slice(0, 8).map(function (f) { return '<bdi dir="ltr">' + esc(f[0]) + '→' + esc(f[1]) + '</bdi>'; }).join(" · ") + '</p>' : '') +
      (S.ocr && S.ocrFix && S.ocrFix.unsure && S.ocrFix.unsure.length ? '<p class="stat" style="color:#FFC48A">كلمات مش متأكدين منها (راجعها): <bdi dir="ltr">' + esc(S.ocrFix.unsure.slice(0, 12).join(" · ")) + '</bdi></p>' : '') +
      (function () {
        try {
          var st = vocabStats(S.text);
          if (!st.total) return '';
          return '<p class="stat" id="hkimpVocabStat" data-hk-td-skip style="margin-top:6px">' +
            '<b lang="en" dir="ltr">' + latNum(st.total) + '</b> كلمة مختلفة · ' +
            '<b lang="en" dir="ltr">' + latNum(st.known) + '</b> معروفة · ' +
            '<b lang="en" dir="ltr">' + latNum(st.need) + '</b> محتاجة ترجمة</p>';
        } catch (e) { return ''; }
      })() +
      '<p class="stat">عدّل النص لو محتاج — أي سطر هيتحوّل جملة في القصة.</p>' +
      '<textarea id="hkimpText"></textarea></div>' +
      '<div class="card"><h3>بيانات الدرس</h3>' +
      '<p>عنوان القصة</p><input id="hkimpName" style="width:100%;box-sizing:border-box;padding:12px;border-radius:12px;border:1px solid #24344a;background:#0b131b;color:#e8eef5;font-size:15px">' +
      '<p style="margin-top:10px">المستوى (بيتحدد أوتوماتيك)</p>' +
      '<div id="hkimpLvAuto" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<span id="hkimpLvLine" style="font-size:13.5px;font-weight:800;color:#3FD4C0">…</span>' +
        '<button type="button" id="hkimpLvChange" style="background:transparent;border:1px solid #24344a;color:#9FB4BE;border-radius:10px;padding:6px 10px;font-size:12px;font-weight:800;cursor:pointer">غيّر</button>' +
      '</div>' +
      '<div class="lvl" id="hkimpLvl" style="display:none">' +
      ["A1", "A2", "B1", "B2", "C1", "C2"].map(function (c) { return '<button data-c="' + c + '">' + c + "</button>"; }).join("") +
      "</div></div>" +
      '<button class="big" id="hkimpBuild">اعمل الدرس</button>' +
      '<div id="hkimpMsg" style="display:none;margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(255,138,60,.12);border:1px solid rgba(255,138,60,.45);color:#FFC48A;font-size:13.5px;font-weight:700;line-height:1.6"></div>' +
      '<button class="ghost" id="hkimpCancel2">إلغاء</button>'
    );
    var ta = $("hkimpText");
    ta.value = S.text;
    var nm = $("hkimpName");
    nm.value = S.title;
    var lv = $("hkimpLvl");
    function paint() { [].forEach.call(lv.querySelectorAll("button"), function (b) { b.classList.toggle("on", b.dataset.c === S.level); }); }
    paint();
    /* المستوى بيتحدد من نص الكتاب نفسه (Cambridge Vocabulary Profile + طول الجملة).
       المستخدم ما بيتسألش — بيسيب سطر واحد يقوله النتيجة، وزرار «غيّر» لو حب. */
    function autoLine() {
      var line = document.getElementById("hkimpLvLine");
      if (!line) { return; }
      var r = autoLevel(S.text || "");
      if (!r || !r.level) {
        S.level = S.level || "A1";
        line.textContent = (r && r.reason === "short") ? "النص قصير — محتاج 40 كلمة على الأقل" : "مش قادر أحدد المستوى من النص ده";
        line.style.color = "#FFC48A";
        return;
      }
      S.level = r.level;
      line.style.color = "#3FD4C0";
      line.textContent = r.level + " — " + r.pct + "% من الكلمات تحت " + r.level + " · متوسط الجملة " + r.avg + " كلمة";
      paint();
    }
    autoLine();
    ta.addEventListener("input", autoLine);
    var chg = document.getElementById("hkimpLvChange");
    if (chg) { chg.onclick = function () { lv.style.display = (lv.style.display === "none") ? "flex" : "none"; }; }
    lv.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; S.level = b.dataset.c; paint(); };
    $("hkimpCancel2").onclick = close;
    $("hkimpBuild").onclick = function () {
      S.text = ta.value;
      S.title = (nm.value || "قصة مرفوعة").trim().slice(0, 60);
      if ((S.text.match(/[A-Za-z']+/g) || []).length < 40) {
        /* رسالة جوه الشيت نفسها — toast كان بيطلع ورا الشيت فالمستخدم شايف «مفيش حاجة بتحصل» */
        var msgEl = document.getElementById("hkimpMsg");
        if (msgEl) {
          msgEl.textContent = "الملف مفيهوش نص إنجليزي كفاية — محتاج 40 كلمة إنجليزي على الأقل عشان نبني درس. لو الكتاب عربي، ارفع نسخة إنجليزية.";
          msgEl.style.display = "block";
          try { msgEl.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
        }
        say("النص قصير جدًا — محتاج 40 كلمة على الأقل");
        return;
      }
      var m0 = document.getElementById("hkimpMsg"); if (m0) m0.style.display = "none";
      buildLesson();
    };
  }

  /* ---------------- الترجمة والمرادفات ---------------- */
  var trCache = ls(LS_CACHE, {});
  function cacheGet(k) { return trCache[k]; }
  function cacheSet(k, v) { trCache[k] = v; if (Object.keys(trCache).length > 1500) { trCache = {}; } lsSet(LS_CACHE, trCache); }

  /* كل نداء شبكة بمهلة. قبل كده طلب ترجمة واحد كان يقدر يعلّق الشيت
     للأبد (شاشة «ترجمة الجزء 3 من 3» واقفة دقيقتين من غير إيرور). */
  /* أرقام لاتينية لسطر إحصاء الملف فقط: 11 و 0 بيتقروا كعلامات ترقيم في 13px */
  function latNum(n) {
    return String(n == null ? 0 : n).replace(/[\u0660-\u0669]/g, function (d) {
      return String(d.charCodeAt(0) - 0x0660);
    }).replace(/[\u06F0-\u06F9]/g, function (d) {
      return String(d.charCodeAt(0) - 0x06F0);
    });
  }

  function fetchT(url, ms) {
    ms = ms || 9000;
    if (typeof AbortController === "undefined") return fetch(url);
    var ac = new AbortController();
    var to = setTimeout(function () { try { ac.abort(); } catch (e) {} }, ms);
    return fetch(url, { signal: ac.signal }).then(function (r) {
      clearTimeout(to); return r;
    }, function (e) { clearTimeout(to); throw e; });
  }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function translateWord(w) {
    var k = "w:" + w.toLowerCase();
    var c = cacheGet(k);
    if (c) return Promise.resolve(c);
    return fetchT("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(w) + "&langpair=en|ar")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var t = j && j.responseData && j.responseData.translatedText;
        if (!t || /^[A-Za-z ,.]+$/.test(t)) throw new Error("no ar");
        t = String(t).split(",")[0].trim();
        cacheSet(k, t);
        return t;
      })
      .catch(function () {
        return fetchT("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=" + encodeURIComponent(w))
          .then(function (r) { return r.json(); })
          .then(function (j) { var t = j && j[0] && j[0][0] && j[0][0][0]; if (!t) throw 0; cacheSet(k, t); return t; })
          .catch(function () { return ""; });
      });
  }

  function cleanAr(s) {
    return String(s || "").replace(/\bundefined\b/g, " ").replace(/\s+/g, " ").trim();
  }
  function translateTextRetry(txt, tries) {
    tries = tries || 0;
    return translateText(txt).then(function (ar) {
      ar = cleanAr(ar);
      if (ar) return ar;
      /* محاولة واحدة زيادة، وبعدها نتخطى — مفيش انتظار لا نهائي */
      if (tries < 1) {
        return sleep(400).then(function () { return translateTextRetry(txt, tries + 1); });
      }
      return "";
    }, function () {
      if (tries < 1) return sleep(400).then(function () { return translateTextRetry(txt, tries + 1); });
      return "";
    });
  }
  function translateText(txt) {
    var k = "s:" + txt.slice(0, 60) + txt.length;
    var c = cacheGet(k);
    if (c) return Promise.resolve(c);
    return fetchT("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=" + encodeURIComponent(txt))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var out = cleanAr((j && j[0] || []).map(function (p) { return p && p[0] || ""; }).join(""));
        if (out) cacheSet(k, out);
        return out;
      })
      .catch(function () { return ""; });
  }

  /* dictionaryapi.dev: مجاني، بدون مفتاح، CORS مفتوح. بيرجّع نوع الكلمة (noun/verb/adj)
     وتعريف إنجليزي. شلنا Datamuse لأنه كان بيرجّع «مرادفات» بمعاني تانية خالص
     (john → bathroom) وده أسوأ من مفيش. */
  function wordInfo(w) {
    var k = "d:" + w.toLowerCase();
    var c = cacheGet(k);
    if (c) return Promise.resolve(c);
    return fetchT("https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(w), 7000)
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var m = (j && j[0] && j[0].meanings) || [];
        var pos = m.length ? m[0].partOfSpeech : "";
        var def = "";
        for (var i = 0; i < m.length && !def; i++) {
          var d = (m[i].definitions || [])[0];
          if (d && d.definition) def = String(d.definition);
        }
        var out = { pos: pos || "", def: def || "" };
        if (out.pos || out.def) cacheSet(k, out);
        return out;
      })
      .catch(function () { return { pos: "", def: "" }; });
  }

  /* ---------------- بناء الدرس ---------------- */
  var STOP = ("a an the and or but if so to of in on at by for with from as is are was were be been being am do does did " +
    "have has had i you he she it we they me him her us them my your his its our their this that these those there here " +
    "not no yes very just then than when what which who whom whose how why where all any some more most other into over " +
    "under about after before again also because while would could should can will shall may might must one two").split(/\s+/);

  function cleanText(t) {
    var raw = String(t || "").replace(/\r/g, "\n");
    /* فقرة فقرة: الفواصل بين الفقرات لازم تفضل، وإلا كل النص بيتحول فقرة واحدة
       والفصول بتتقطع 8 جمل عشوائية بدل حدود الفقرات. */
    var paras = raw.split(/\n\s*\n/);
    if (paras.length > 1) {
      var kept = [];
      paras.forEach(function (pp) {
        var one = cleanLines(pp);
        if (one) kept.push(one);
      });
      return kept.join("\n\n");
    }
    return cleanLines(raw);
  }

  function cleanLines(t) {
    var raw = String(t || "");
    var lines = raw.replace(/\r/g, "\n").split("\n");
    /* قاعدة «by + اسم مؤلف» لازم تكون حساسة للحالة: مع /i كان [A-Z] بيطابق أي حرف،
       فـ «By noon the oven…» كانت بتتشال كأنها سطر مؤلف. */
    var drop = /^(copyright|©|all rights reserved|all rights|published|printed|isbn|this (book|ebook|work) is)/i;
    var dropBy = /^[Bb]y\s+[A-Z][a-z]+\s+[A-Z][a-z]+/;
    lines = lines.filter(function (l, idx) {
      var x = l.replace(/\s+/g, " ").trim();
      if (!x) return true;
      /* سطور الحقوق/المؤلف بتتشال من أول الملف بس — «by noon the oven…» جملة قصة،
         مش اسم مؤلف، وكانت بتضيع بسبب قاعدة «by + حرف كبير». */
      if (idx < 3 && (drop.test(x) || dropBy.test(x))) return false;
      if (/^(gutenberg|project gutenberg|produced by|transcriber|release date)/i.test(x)) return false;
      return true;
    });
    /* أول سطر لو قصير (<= 60 حرف) وملوش علامة ترقيم = عنوان */
    if (lines.length && lines[0]) {
      var f = lines[0].trim();
      if (f.length <= 60 && !/[.!?؟]$/.test(f)) lines.shift();
    }
    return lines.join("\n")
      .replace(/\r/g, "\n")
      .replace(/-\n(?=[a-z])/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .split("\n")
      .map(function (l) { return l.replace(/\s+/g, " ").trim(); })
      .filter(function (l) { return l && !/^\d+$/.test(l) && l.length > 2; })
      .join("\n");
  }

  /* سطور العنوان/الحقوق/أرقام الصفحات — مش من القصة */
  var JUNK = /^(page\s*\d+|\d+\s*[\/|]\s*\d+|copyright|\u00a9|\(c\)|all rights reserved|isbn|printed in|حقوق الطبع|جميع الحقوق)/i;
  function isJunkLine(l) {
    var t = String(l || "").trim();
    if (!t) { return true; }
    if (JUNK.test(t)) { return true; }
    if (/^[\d\s.\-\u2013\u2014]+$/.test(t)) { return true; }   /* أرقام صفحات */
    if (t.length < 3) { return true; }
    return false;
  }

  /* جملة واحدة = نهاية بعلامة ترقيم. السطر المكسور في نص الجملة يتلزق،
     والسطر اللي خلص بعلامة ترقيم يبقى جملة جديدة (مش بيتدمج مع اللي بعده). */
  /* كلمات لا تنتهي بها جملة إنجليزي: لو السطر خلص بواحدة فيهم يبقى السطر مقطوع */
  var NO_END = {};
  ("a an the of to in on at by for with from and or but if so as that this these those his her their our my your its " +
   "is are was were be been being am do does did have has had will would can could should may might must not no very " +
   "he she it they we you i him them us me there here what which who when where why how").split(/\s+/).forEach(function (w) { if (w) { NO_END[w] = 1; } });

  function endsOpen(buf) {
    var m = String(buf || "").trim().match(/([A-Za-z']+)$/);
    if (!m) { return false; }
    return !!NO_END[m[1].toLowerCase()];
  }
  var SHORT_WORD = {};
  ("a an am as at be by do go he if in is it me my no of on or so to up us we ye you the and for but not was " +
   "his her its our all any can did get got had has have how may new now one out see she too two who why yes yet " +
   "man men boy day way eye far few own put run say set sit six ten top try use").split(/\s+/).forEach(function (w) { if (w) { SHORT_WORD[w] = 1; } });

  /* كلمة مقطوعة = آخر السطر حتة كلمة صغيرة (1-3 حروف) واللي بعده بيبدأ بحرف صغير،
     وبشرط إن الجزئين مع بعض يكوّنوا كلمة حقيقية في القاموس. من غير الشرط الأخير
     كان «sun» + «rose» بيتلزقوا «sunrose» و«full» + «again» يبقوا «fullagain». */
  function isRealWord(w) {
    w = String(w || "").toLowerCase();
    if (!w) { return false; }
    try { if (window.HK_MSA && HK_MSA[w]) { return true; } } catch (e) {}
    try { if (window.VOCAB) { var m = knownWords(); return !!m[w]; } } catch (e) {}
    return false;
  }
  function cutMidWord(buf, next) {
    if (!/^[a-z]/.test(next)) { return false; }
    var m = String(buf || "").match(/([A-Za-z]{1,3})$/);
    if (!m) { return false; }
    var frag = m[1];
    if (!/^[a-z]{1,3}$/.test(frag)) { return false; }
    if (SHORT_WORD[frag]) { return false; }       /* «in» و«at» كلمات كاملة، مش حتة كلمة */
    if (/[.!?:;,'"]$/.test(buf)) { return false; }
    /* الحتة نفسها لازم تكون مش كلمة: «sun» كلمة → سيب مسافة (مش sunday)،
       «ke» مش كلمة → الزق (kept). */
    if (isRealWord(frag)) { return false; }
    var nw = String(next).match(/^[A-Za-z]+/);
    var joined = frag + (nw ? nw[0] : "");
    if (isRealWord(joined)) { return true; }      /* ke + pt = kept · th + e = the */
    return frag.length <= 2;                       /* مفيش قاموس: الحتة القصيرة بس */
  }
  function sentencesOf(t) {
    var raw = String(t || "").split(/\n/);
    var lines = [], i, l;
    for (i = 0; i < raw.length; i++) {
      l = raw[i].replace(/\s+/g, " ").trim();
      if (!l) { lines.push(""); continue; }
      if (isJunkLine(l)) { lines.push(""); continue; }
      lines.push(l);
    }
    var logical = [], buf = "", bufLen = 0;
    for (i = 0; i < lines.length; i++) {
      l = lines[i];
      if (!l) { if (buf) { logical.push(buf); buf = ""; bufLen = 0; } continue; }
      if (!buf) { buf = l; bufLen = l.length; continue; }
      /* (2) كلمة مقطوعة في نصها → تتلزق بدون مسافة */
      if (cutMidWord(buf, l)) { buf = buf + l; bufLen = Math.max(bufLen, l.length); continue; }
      var closed = /[.!?:;]["'\u201d\u2019)]?$/.test(buf);
      var startsCap = /^["\u201c'(]?[A-Z]/.test(l);
      if (closed) { logical.push(buf); buf = l; bufLen = l.length; continue; }
      /* (1) السطر الجديد بيبدأ بحرف كبير واللي فات مفيهوش ترقيم = جملة جديدة.
         لو الجملة اللي فاتت مقطوعة (مفيش ترقيم) هتتشال في الفلتر (3) بدل ما تتلزق غلط. */
      if (startsCap) { logical.push(buf); buf = l; bufLen = l.length; continue; }
      buf = buf + " " + l; bufLen = bufLen + 1 + l.length;   /* سطر مكسور في نص الجملة */
    }
    if (buf) { logical.push(buf); }

    var out = [];
    logical.forEach(function (para) {
      var parts = para.split(/(?<=[.!?:])\s+(?=["\u201c'(]?[A-Z])/);
      parts.forEach(function (p) {
        p = p.trim();
        if (p.length < 12) { return; }
        var w = (p.match(/[A-Za-z']+/g) || []).length;
        if (w < 3) { return; }
        /* (3) ارفض أي جملة مش مكتملة: تبدأ بحرف كبير وتنتهي بعلامة ترقيم */
        if (!/^["\u201c'(]?[A-Z]/.test(p)) { return; }
        var last = (p === parts[parts.length - 1]);
        if (!/[.!?"'\u201d\u2019)]$/.test(p)) {
          /* آخر جملة في النص من غير نقطة: منسيبها ماتضيعش — بنكمّلها بنقطة */
          if (last && w >= 4) { p = p + "."; }
          else { return; }
        }
        if (/[A-Za-z]$/.test(p) && !/[.!?]/.test(p.slice(-1))) { return; }
        out.push(p.length > 320 ? p.slice(0, 320) : p);
      });
    });
    return out;
  }

  /* كشف خط الإيد: نسبة الكلمات المعروفة في النص. نص مطبوع بيبقى عالي،
     وخط الإيد بعد الـOCR بيطلع مليان كلمات مش موجودة. */
  var KNOWN_WORDS = null;
  function knownWords() {
    if (KNOWN_WORDS) { return KNOWN_WORDS; }
    var m = {};
    try {
      if (window.VOCAB) {
        Object.keys(VOCAB).forEach(function (lv) {
          (VOCAB[lv] || []).forEach(function (p) { if (p && p[0]) { m[String(p[0]).toLowerCase()] = 1; } });
        });
      }
    } catch (e) {}
    try {
      var w = (window.NGSL && NGSL.w) || "";
      w.split(/\s+/).forEach(function (x) { if (x) { m[x] = 1; } });
    } catch (e) {}
    KNOWN_WORDS = m;
    return m;
  }
  /* الدروس المستوردة القديمة (قبل إصلاح التقطيع) فيها كلمات ملزوقة زي «sunrose».
     بنعلّمها كمكسورة عشان الكارت يقول للطالب «أعد الاستيراد» بدل ما يذاكر نص مقطوع. */
  function looksBroken(st) {
    try {
      var bad = false;
      (st.chapters || []).forEach(function (c) {
        (c.sentences || []).forEach(function (sn) {
          if (bad || !sn || !sn.en) { return; }
          var txt = String(sn.en);
          var toks = txt.match(/[A-Za-z]{6,}/g) || [];
          for (var i = 0; i < toks.length && !bad; i++) {
            var w = toks[i].toLowerCase();
            if (isRealWord(w)) { continue; }
            for (var k = 2; k < w.length - 1; k++) {
              if (isRealWord(w.slice(0, k)) && isRealWord(w.slice(k))) { bad = true; break; }
            }
          }
          /* (ب) جملتين مدموجتين: كلمة تبدأ جملة (بحرف كبير) جوه الجملة بعد كلمة صغيرة.
             القاعدة القديمة كانت أي حرف كبير في النص — فكانت بتعلّم كل قصة فيها علم
             («Ministry of Health») كنص مكسور. */
          if (!bad && /[a-z,;]\s+(Every|The|She|He|It|They|We|There|This|That|Nobody|Someone|People|Tomorrow|After|Before|When|Then|My|His|Her|Their|Our|Your)\b/.test(txt)) { bad = true; }
          /* جملة أقل من 5 كلمات = مقطوعة */
          if (!bad && (txt.match(/[A-Za-z']+/g) || []).length < 5) { bad = true; }
          if (!bad && !/[.!?"'\u201d\u2019)\]]$/.test(txt.trim())) { bad = true; }
        });
      });
      return bad;
    } catch (e) { return false; }
  }
  function repairOldImports() {
    var list = (window.STORIES || []), n = 0;
    list.forEach(function (st) {
      try {
        if (!st || !st.imported || st.needsReimport) { return; }
        if (looksBroken(st)) { st.needsReimport = true; n++; }
      } catch (e) {}
    });
    if (n) {
      try {
        var arr = loadImported();
        arr.forEach(function (x) {
          var st = (window.STORIES || []).filter(function (y) { return y.id === x.id; })[0];
          if (st && st.needsReimport) { x.needsReimport = true; }
        });
        saveImported(arr);
      } catch (e) {}
    }
    try { window.__hkRepair = { flagged: n }; } catch (e) {}
    if (n) { try { console.warn('HK_IMPORT: ' + n + ' imported lessons need re-import'); } catch (e) {} }
  }
  function guessHandwriting(text) {
    var toks = (String(text || "").match(/[A-Za-z']{2,}/g) || []).map(function (w) { return w.toLowerCase(); });
    if (toks.length < 80) { return null; }
    var m = knownWords(), known = 0, i;
    for (i = 0; i < toks.length; i++) { if (m[toks[i]]) { known++; } }
    var pct = Math.round(known / toks.length * 100);
    /* نسبة «الكلمات المشوّهة»: رموز أو حروف مخلوطة — سمة OCR الخط اليدوي */
    var junk = 0;
    for (i = 0; i < toks.length; i++) {
      if (/[\[\]{}|_\\]/.test(toks[i]) || /^[a-z]{1,2}$/.test(toks[i])) { junk++; }
    }
    var junkPct = Math.round(junk / toks.length * 100);
    return { known: pct, junk: junkPct, hand: pct < 65 || junkPct > 12 };
  }

  /* ---- ملفات مفردات خارجية (اختيارية) ----
     بنقراها من مسار التطبيق: vocab/terms.json · vocab/idioms.json · vocab/colloquial.json
     الشكل: [{"en":"dork","ar":"غبي","pos":"noun","src":"open"}]
     تحميل lazy: أول ما الاستيراد يفتح، مش مع فتح التطبيق. أي ملف مش موجود = بنكمّل عادي. */
  var EXTRA_FILES = ["terms.json", "idioms.json", "colloquial.json"];
  var extraGloss = null, extraLoading = null;
  function loadExtraGloss() {
    if (extraGloss) return Promise.resolve(extraGloss);
    if (extraLoading) return extraLoading;
    var m = {};
    function one(path) {
      return fetchT(path, 8000).then(function (r) {
        if (!r || !r.ok) return null;
        return r.json();
      }).catch(function () { return null; });
    }
    /* مفيش باكجات مفردات متشحّنة، فمفيش طلبات شبكة: كانت بتضرب 404×3 كل جلسة.
       لما تنزل باكجات في data/vocab/ نرجّع الطلبات هنا. */
    if (!window.HK_VOCAB_PACKS) { extraGloss = {}; return Promise.resolve(extraGloss); }
    var reqs = [];
    EXTRA_FILES.forEach(function (f) {
      reqs.push(one("data/vocab/" + f));
    });
    extraLoading = Promise.all(reqs).then(function (arr) {
      arr.forEach(function (j) {
        if (!j) return;
        var rows = Array.isArray(j) ? j : (j.words || j.items || j.data || []);
        if (!Array.isArray(rows)) return;
        rows.forEach(function (it) {
          if (!it) return;
          var en = it.en || it.word || it.term || it[0];
          var ar = it.ar || it.meaning || it[1];
          if (!en || !ar) return;
          var k = String(en).toLowerCase().trim();
          if (k && !m[k]) m[k] = String(ar).trim();
        });
      });
      extraGloss = m;
      return m;
    }, function () { extraGloss = {}; return extraGloss; });
    return extraLoading;
  }

  /* مكتبة المعاني الموجودة في التطبيق: مفردات القصص/الكتب/الحوارات + بنك كلمات كل المستويات
     + كلمات المستخدم. بنستخدمها الأول قبل أي نداء ترجمة خارجي. */
  function localGloss() {
    var m = {};
    function put(w, ar) {
      var k = String(w || "").toLowerCase().trim();
      if (k.length > 2 && ar && String(ar).trim()) m[k] = String(ar).trim();
    }
    try { (window.STORIES || []).forEach(function (st) { if (st && st.gloss) Object.keys(st.gloss).forEach(function (k) { put(k, st.gloss[k]); }); }); } catch (e) {}
    try {
      if (window.VOCAB) Object.keys(VOCAB).forEach(function (lv) {
        (VOCAB[lv] || []).forEach(function (p) { if (p && p[0]) put(p[0], p[1]); });
      });
    } catch (e) {}
    if (extraGloss) {
      Object.keys(extraGloss).forEach(function (k) { put(k, extraGloss[k]); });
    }
    try {
      if (window.S && S.words) Object.keys(S.words).forEach(function (k) {
        var v = S.words[k];
        var ar = v && v.ar ? v.ar : (typeof v === "string" ? v : "");
        put(k, ar);
      });
    } catch (e) {}
    return m;
  }
  /* إحصاء سريع للنص: كام كلمة جديدة وكام موجودة أصلاً */
  function vocabStats(text) {
    var t = cleanText(text), sents = sentencesOf(t), freq = {};
    sents.forEach(function (s) {
      (s.match(/[A-Za-z']{4,}/g) || []).forEach(function (w) {
        var k = w.toLowerCase().replace(/'s$/, "");
        if (STOP.indexOf(k) >= 0) return;
        freq[k] = (freq[k] || 0) + 1;
      });
    });
    var gloss = localGloss();
    var uniqN = Object.keys(freq).length;
    /* نفس منطق الاختيار بتاع الدرس — عشان الرقم اللي في المراجعة يطابق الواقع */
    var picked = pickHardest(freq, {
      level: S.level,
      known: (function () { var o = {}; Object.keys(S.words || {}).forEach(function (k) { o[k] = 1; }); return o; })(),
      gloss: gloss,
      min: 15, max: 20
    });
    var want = picked.length;
    var local = 0;
    picked.forEach(function (k) { if (gloss[k]) local++; });
    /* أرقام حقيقية عن الملف الحالي (مش عدد الكلمات المختارة اللي محدود بـ20،
       وده اللي كان بيخلي ملفين مختلفين يطلعوا نفس الرقم) */
    var glossAll = 0;
    Object.keys(freq).forEach(function (k) { if (gloss[k]) glossAll++; });
    return { local: local, net: picked.length - local, picked: picked.length,
             total: uniqN, known: glossAll, need: uniqN - glossAll };
  }

  var LV_IDX = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  var levelMap = null;
  function buildLevelMap() {
    if (levelMap) return levelMap;
    levelMap = {};
    try {
      var V = window.VOCAB || {};
      ["A1", "A2", "B1", "B2", "C1", "C2"].forEach(function (lv) {
        (V[lv] || []).forEach(function (pair) {
          var w = String(pair && pair[0] || "").toLowerCase().trim();
          if (w && !levelMap[w]) levelMap[w] = LV_IDX[lv];
        });
      });
    } catch (e) {}
    return levelMap;
  }
  /* الكلمة المشتقة (carried / lamps / walking) مش في EVP، بس أصلها فيه */
  function levelOfWord(w, lm) {
    if (lm[w]) return lm[w];
    var forms = [];
    if (/ies$/.test(w)) forms.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) forms.push(w.slice(0, -2));
    if (/s$/.test(w)) forms.push(w.slice(0, -1));
    if (/ied$/.test(w)) forms.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { forms.push(w.slice(0, -2)); forms.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { forms.push(w.slice(0, -3)); forms.push(w.slice(0, -3) + "e"); }
    if (/er$/.test(w)) forms.push(w.slice(0, -2));
    if (/est$/.test(w)) forms.push(w.slice(0, -3));
    for (var i = 0; i < forms.length; i++) { if (lm[forms[i]]) return lm[forms[i]]; }
    return 0;
  }
  function pickHardest(freq, opts) {
    opts = opts || {};
    var lm = buildLevelMap();
    var storyLv = LV_IDX[opts.level] || 3;
    var floor = Math.max(1, storyLv - 1); /* أقل من مستواه بكتير = مش مهم */
    var known = opts.known || {};
    var haveGloss = opts.gloss || {};
    var minN = opts.min || 15, maxN = opts.max || 20;
    var cands = [];
    Object.keys(freq).forEach(function (w) {
      if (STOP.indexOf(w) >= 0) return;
      if (known[w]) return;            /* المستخدم عارفها */
      var lv = levelOfWord(w, lm) || storyLv;   /* مش في EVP = غالبًا صعبة/نادرة */
      if (lv < floor) return;           /* أسهل من مستواه بكتير */
      var score = lv * 100 + (haveGloss[w] ? 0 : 25) + Math.min(freq[w], 5) * 4 + Math.min(w.length, 12);
      cands.push({ w: w, s: score, lv: lv });
    });
    cands.sort(function (a, b) { return b.s - a.s; });
    var n = Math.max(minN, Math.min(maxN, Math.round(cands.length * 0.25) || minN));
    return cands.slice(0, n).map(function (c) { return c.w; });
  }

  /* مستوى النص أوتوماتيك: نسبة الكلمات المعروفة على كل مستوى CEFR (من VOCAB)
   + متوسط طول الجملة كإشارة تانية. بيرجع {level, pct, avg, known, total} أو null. */
function autoLevel(text) {
  var ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var V = window.VOCAB || {}, idx = {}, i, j;
  for (i = 0; i < ORDER.length; i++) {
    var list = V[ORDER[i]] || [];
    for (j = 0; j < list.length; j++) {
      var w = String((list[j] && list[j][0]) || "").toLowerCase();
      if (w && idx[w] == null) { idx[w] = i; }
    }
  }
  var toks = String(text || "").toLowerCase().match(/[a-z']+/g) || [];
  if (toks.length < 40) { return { reason: "short" }; }
  var counts = [0, 0, 0, 0, 0, 0], known = 0;
  for (i = 0; i < toks.length; i++) {
    var k = idx[toks[i]];
    if (k != null) { counts[k]++; known++; }
  }
  if (known / toks.length < 0.35) { return { reason: "notenglish" }; }
  var pick = "C2", cum = 0, pct = 0;
  for (i = 0; i < ORDER.length; i++) {
    cum += counts[i];
    /* النسبة من كل كلمات النص — «قد إيه من الكتاب ده تحت المستوى ده» */
    if (cum / known >= 0.92) { pick = ORDER[i]; pct = Math.round(cum / toks.length * 100); break; }
    pct = Math.round(cum / toks.length * 100);
  }
  var sents = String(text || "").split(/[.!?]+/).filter(function (x) { return x.trim().length > 20; });
  var avg = 0;
  if (sents.length) {
    var words = 0;
    for (i = 0; i < sents.length; i++) { words += (sents[i].match(/[A-Za-z']+/g) || []).length; }
    avg = Math.round(words / sents.length);
  }
  /* جمل طويلة = مستوى أعلى شوية، بس خطوة واحدة بالكتير */
  if (avg > 18 && pick !== "C2") { pick = ORDER[Math.min(5, ORDER.indexOf(pick) + 1)]; }
  return { level: pick, pct: pct, avg: avg, known: known, total: toks.length };
}
function buildLesson() {
    if (!extraGloss && !S.glossTried) {
      S.glossTried = true;
      title("بنجهز القاموس…");
      loadExtraGloss().then(function () { buildLesson(); }, function () { buildLesson(); });
      return;
    }
    S.busy = true;
    title("بنبني الدرس…");
    prog(8, "بنقسّم النص…");
    /* حرس زمني: قبل كده البناء كان يقدر يعلّق للأبد والبانل يفضل مفتوح من غير أي رسالة */
    var watchdog = setTimeout(function () {
      if (!S.busy) return;
      S.busy = false;
      fail("البناء خد وقت أطول من المتوقع (أكتر من 3 دقايق). النص محفوظ عندك — دوس «كمّل آخر كتاب» وهتلاقيه جاهز للمراجعة.",
        "حاول تقسّم الكتاب لأجزاء أصغر لو حصل تاني");
    }, 180000);
    var text = cleanText(S.text);
    prog(9, "بنقسّم النص… (" + Math.round(text.length / 1000) + " ألف حرف)");
    var sents = sentencesOf(text);
    if (sents.length < 4) { S.busy = false; fail("النص مش كفاية لبناء درس (لازم 4 جمل على الأقل)"); return; }

    /* فصول على حدود الفقرات — مش 9 جمل عشوائية.
       بنمشي فقرة فقرة: نقفل الجزء عند نهاية فقرة لو فيه 4 جمل على الأقل،
       وبالكتير 8 جمل في الجزء عشان القراءة تفضل مريحة. */
    prog(10, "بنقسّم " + sents.length + " جملة على فصول…");
    var chapters = [];
    (function () {
      var paras = text.split(/\n\s*\n/).map(function (p) { return p.replace(/\n/g, " ").trim(); }).filter(Boolean);
      if (!paras.length) paras = [text];
      var cur = [];
      function push() {
        if (!cur.length) return;
        chapters.push({ title: "الجزء " + (chapters.length + 1), sentences: cur.map(function (x) { return { en: x }; }) });
        cur = [];
      }
      paras.forEach(function (p) {
        var ss = sentencesOf(p);
        if (!ss.length) return;
        ss.forEach(function (sn) {
          cur.push(sn);
          if (cur.length >= 8) push();
        });
        if (cur.length >= 4) push();
      });
      push();
      if (!chapters.length) {
        var per = Math.max(4, Math.min(9, Math.ceil(sents.length / 6)));
        for (var i = 0; i < sents.length; i += per) {
          chapters.push({ title: "الجزء " + (chapters.length + 1), sentences: sents.slice(i, i + per).map(function (x) { return { en: x }; }) });
        }
      }
    })();

    /* مفردات: كلمات محتوى متكررة/طويلة */
    prog(11, "بنختار المفردات… (" + chapters.length + " فصل)");
    var freq = {};
    sents.forEach(function (s) {
      (s.match(/[A-Za-z']{4,}/g) || []).forEach(function (w) {
        var k = w.toLowerCase().replace(/'s$/, "");
        if (STOP.indexOf(k) >= 0) return;
        freq[k] = (freq[k] || 0) + 1;
      });
    });
    /* المكتبة المحلية الأول — مفيش نداء شبكة للكلمة اللي عندنا معناها */
    var known = localGloss();
    /* اختيار المفردات: أصعب كلمات القصة اللي المستخدم مش عارفها (8–12 للقصة
       القصيرة، 15–20 للدرس المستورد) — مش الأكثر تكرارًا. */
    var userKnown = {};
    try { Object.keys(S.words || {}).forEach(function (k) { userKnown[k] = 1; }); } catch (e) {}
    Object.keys(known).forEach(function (k) { userKnown[k] = userKnown[k] || 0; });
    var picked = pickHardest(freq, {
      level: S.level,
      known: (function () { var o = {}; Object.keys(S.words || {}).forEach(function (k) { o[k] = 1; }); return o; })(),
      gloss: known,
      min: sents.length < 12 ? 8 : 15,
      max: sents.length < 12 ? 12 : 20
    });
    var want = picked.length;

    var done = 0;
    var total = picked.length + Math.max(1, chapters.length);
    function tick(msg) { done++; prog(15 + Math.round((done / Math.max(1, total)) * 78), msg); }

    var meanings = {};
    var seq = Promise.resolve();
    picked.forEach(function (w) {
      seq = seq.then(function () {
        if (known[w]) { meanings[w] = known[w]; tick("معنى: " + w); return; }
        return translateWord(w).then(function (ar) { meanings[w] = ar; tick("معنى: " + w); });
      });
    });

    /* نوع الكلمة + تعريف إنجليزي من قاموس مجاني (بدل المرادفات الغلط) */
    var pos = {}, defs = {};
    var synSeq = Promise.resolve();
    picked.slice(0, 24).forEach(function (w) {
      synSeq = synSeq.then(function () {
        return wordInfo(w).then(function (info) {
          if (info.pos) pos[w] = info.pos;
          if (info.def) defs[w] = info.def;
        });
      });
    });

    /* الترجمة: طلب واحد في المرة (rate limit) + تأخير بسيط بينهم + مهلة لكل
       طلب + سقف زمني للبناء كله. اللي بيفشل بيتخطى والدرس بيطلع باللي اتترجم. */
    var totalSents = 0;
    chapters.forEach(function (ch) { totalSents += ch.sentences.length; });
    var doneSents = 0;
    var deadline = Date.now() + 60000;
    var transSeq = Promise.resolve();
    chapters.forEach(function (ch, ci) {
      transSeq = transSeq.then(function () {
        if (Date.now() > deadline) { tick("ترجمة " + doneSents + " من " + totalSents + " جملة"); return; }
        var t = ch.sentences.map(function (s) { return s.en; }).join(" ");
        return translateTextRetry(t).then(function (ar) {
          ar = cleanAr(ar);
          /* التطابق بالـindex لازم يكون بالظبط. لو عدد الجمل في الترجمة مش
             مساوي لعدد الجمل عندنا، منوزعش غلط (ده اللي كان بيزحلق الترجمة
             جملتين لجوه) — بنترجم الجملة جملة. */
          if (ar) {
            var bits = ar.split(/(?<=[.!؟])\s+/).map(cleanAr).filter(Boolean);
            if (bits.length === ch.sentences.length) {
              ch.sentences.forEach(function (s, k) { if (bits[k]) s.ar = bits[k]; });
            } else {
              return (function seq() {
                var idx = 0;
                function step() {
                  if (idx >= ch.sentences.length) {
                    ch.sentences.forEach(function (s) { if (s.ar) doneSents++; });
                    tick("ترجمة " + doneSents + " من " + totalSents + " جملة");
                    return sleep(150);
                  }
                  var sn = ch.sentences[idx++];
                  return translateTextRetry(sn.en).then(function (one) {
                    one = cleanAr(one);
                    if (one) sn.ar = one;
                    return sleep(120).then(step);
                  }, function () { return sleep(120).then(step); });
                }
                return step();
              })();
            }
          }
          ch.sentences.forEach(function (s) { if (s.ar) doneSents++; });
          tick("ترجمة " + doneSents + " من " + totalSents + " جملة");
          return sleep(150);
        }, function () { return sleep(150); });
      });
    });

    Promise.all([seq, synSeq, transSeq]).then(function () {
      /* ---- ترتيب الصعوبة: مستوى الكلمة من VOCAB (Cambridge EVP) ----
     قبل كده كنا بنختار الأكثر تكرارًا + الأطول، وده بيطلّع كلمات سهلة.
     دلوقتي: الأصعب الأول (مستوى أعلى)، وبعدها اللي مالهاش معنى عندنا،
     وبعدها الأكثر تكرارًا في القصة، وبعدها الأطول. */

  /* ---- معاني المفردات: مكتبتنا الأول، وبعدها القاموس، وبعدها السياق ----
         الكتب الحديثة فيها عامية (dork / jerk / screwed up) القاموس بيقصّر معاها
         أو بيجيب معنى أكاديمي غلط، فبناخد معنى الجملة المترجمة نفسها.
         مفيش اختراع معنى: لو مفيش قاموس ولا سياق، المعنى بيتخفي. */
      var ctxAr = {};
      chapters.forEach(function (ch) {
        ch.sentences.forEach(function (sn) {
          if (!sn.ar) return;
          (sn.en.match(/[A-Za-z']{4,}/g) || []).forEach(function (w) {
            var k2 = w.toLowerCase().replace(/'s$/, "");
            if (!ctxAr[k2]) ctxAr[k2] = sn.ar;
          });
        });
      });
      function shortAr(t) {
        t = cleanAr(t);
        if (t.length <= 90) return t;
        var cut = t.slice(0, 90);
        var sp = cut.lastIndexOf(" ");
        return (sp > 40 ? cut.slice(0, sp) : cut) + "…";
      }
      var key = [], gloss = {}, ctxUsed = 0;
      picked.slice(0, want).forEach(function (w) {
        var ar = cleanAr(known[w] || "");
        if (!ar) {
          var wordAr = cleanAr(meanings[w] || "");
          var clearDict = !!(defs[w] && String(defs[w]).length > 40);
          if (wordAr && clearDict) {
            ar = wordAr;
          } else if (ctxAr[w]) {
            ctxUsed++;
            ar = "في السياق: " + shortAr(ctxAr[w]);
            if (wordAr) ar += " · قاموس: " + wordAr;
          } else if (wordAr) {
            ar = wordAr;
          }
        }
        if (ar) gloss[w] = ar;
        key.push({ w: w, ar: ar });
      });
      var keyEx = key.filter(function (k) { return k.ar; });

      /* تمارين: معاني + وصل + املا */
      var ex = [];
      keyEx.slice(0, 4).forEach(function (k, i) {
        var others = keyEx.filter(function (x) { return x.w !== k.w; }).map(function (x) { return x.ar; }).slice(0, 3);
        var opts = [k.ar].concat(others);
        while (opts.length < 3) opts.push("—");
        opts = shuffle(opts);
        ex.push({ type: "mcq", q: 'What does “' + k.w + '” mean?', options: opts, answer: opts.indexOf(k.ar), word: k.w, why: k.w + " = " + k.ar });
      });
      if (keyEx.length >= 3) {
        var pairs = keyEx.slice(0, 4).map(function (k) { return [k.w, k.ar]; });
        ex.push({ type: "match", pairs: pairs, q: "وصّل الكلمة بمعناها" });
      }
      var fillFrom = sents.filter(function (s) { return keyEx.some(function (k) { return new RegExp("\\b" + k.w + "\\b", "i").test(s); }); })[0];
      if (fillFrom && keyEx.length) {
        var target = keyEx.filter(function (k) { return new RegExp("\\b" + k.w + "\\b", "i").test(fillFrom); })[0] || keyEx[0];
        var blanked = fillFrom.replace(new RegExp("\\b" + target.w + "\\b", "i"), "___");
        var fopts = shuffle([target.w].concat(keyEx.filter(function (x) { return x.w !== target.w; }).slice(0, 2).map(function (x) { return x.w; })));
        ex.push({ type: "fill", q: blanked, options: fopts, answer: fopts.indexOf(target.w), word: target.w, why: target.w + " = " + target.ar });
      }
      var orderFrom = sents.filter(function (s) { var n = (s.match(/[A-Za-z']+/g) || []).length; return n >= 5 && n <= 11; })[0];
      if (orderFrom) {
        var ws = orderFrom.replace(/[.!?]$/, "").split(/\s+/);
        ex.push({ type: "order", words: shuffle(ws.slice()), answer: ws.join(" "), why: "الترتيب: " + ws.join(" ") });
      }

      /* كويز الفهم: جُمل من النص فيها فراغ */
      var quiz = [];
      /* حرس: الجملة الناقصة (مفيش علامة ترقيم في آخرها أو أقل من 5 كلمات) متدخلش الكويز */
      function completeSent(x) {
        if (!x) return false;
        if (!/[.!?]["'\u201d\u2019)\]]?$/.test(x)) return false;
        if ((x.match(/[A-Za-z']+/g) || []).length < 5) return false;
        return true;
      }
      var laterSents = sents.filter(completeSent).slice(Math.floor(sents.filter(completeSent).length / 2));
      laterSents.slice(0, 4).forEach(function (s) {
        var words = (s.match(/[A-Za-z']{4,}/g) || []).filter(function (w) { return STOP.indexOf(w.toLowerCase()) < 0; });
        if (!words.length) return;
        var w0 = words[Math.floor(words.length / 2)];
        var opts = shuffle([w0].concat(picked.filter(function (p) { return p !== w0; }).slice(0, 2)));
        quiz.push({ type: "mcq", q: s.replace(new RegExp("\\b" + w0 + "\\b"), "___"), options: opts, answer: opts.indexOf(w0), word: w0, why: "من النص: " + s });
      });
      if (orderFrom) {
        var ws2 = orderFrom.replace(/[.!?]$/, "").split(/\s+/);
        quiz.push({ type: "order", words: shuffle(ws2.slice()), answer: ws2.join(" "), why: "الترتيب الصح" });
      }

      var lesson = { key: key, pos: pos, defs: defs, synonyms: {}, grammar: [], ex: ex, quiz: quiz };
      var artKey = "book";
      try { var ks = Object.keys(ART || {}); if (ks.length && !ART[artKey]) artKey = ks[0]; } catch (e) {}

      var id = "imp-" + Date.now().toString(36);
      var story = {
        id: id, level: S.level, kind: "story", imported: true,
        title: S.title, titleAr: S.title,
        art: artKey, minutes: Math.max(3, Math.round((text.match(/\s+/g) || []).length / 120)),
        gloss: gloss,
        chapters: chapters,
        lesson: lesson,
        key: key.map(function (k) { return { w: k.w, ar: k.ar }; }),
        src: { file: (S.file && S.file.name) || "", pages: S.pages, ocr: S.ocr, conf: S.conf, at: Date.now() },
        needsReimport: false
      };

      /* أي جزء فاضي من الترجمة = الدرس ناقص، وبنكمّله في الخلفية بعد الفتح */
      var missing = [];
      chapters.forEach(function (ch, ci) {
        var need = ch.sentences.some(function (s) { return !s.ar; });
        if (need) missing.push(ci);
      });
      story.partial = missing.length > 0;
      var all = loadImported();
      all.unshift(story);
      if (!saveImported(all)) { S.busy = false; fail("مساحة التخزين مش كفاية — فضّي شوية وجرّب تاني"); return; }
      clearDraft();
      injectStories();
      S.busy = false;
      close();
      say(story.partial ? ("الدرس جاهز — الترجمة ناقصة، بتكمل في الخلفية") : ("الدرس جاهز: " + story.title));
      if (missing.length) {
        var doneN = 0, totalN = 0;
        chapters.forEach(function (ch) { ch.sentences.forEach(function (sn) { totalN++; if (sn.ar) doneN++; }); });
        setTimeout(function () { showPartialBanner(story.id, missing, doneN, totalN); }, 1400);
        setTimeout(function () { bgTranslate(story.id, missing); }, 1200);
      }
      try { renderLib && renderLib(); } catch (e) {}
      setTimeout(function () { try { openStory(id); } catch (e) { try { go("s-lib"); } catch (e2) {} } }, 350);
    }).catch(function (e) {
      S.busy = false;
      fail("حصلت مشكلة وإحنا بنبني الدرس — جرّب تاني، والنص محفوظ عندك", String(e && e.message || e).slice(0, 140));
    });
  }

  /* لافتة صريحة لما الترجمة تبقى ناقصة — الصمت أسوأ من النقص */
  function showPartialBanner(storyId, missing, doneN, totalN) {
    var old = document.getElementById("hkimpPartial");
    var sig = storyId + ":" + doneN + "/" + totalN;
    if (old && old.getAttribute("data-sig") === sig) return;   /* مفيش تغيير: متعملش رندر تاني */
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var d = document.createElement("div");
    d.id = "hkimpPartial";
    d.setAttribute("data-sig", sig);
    d.setAttribute("dir", "rtl");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:96px;z-index:9000;background:#2B1D12;border:1px solid #7A4A1E;color:#FFD9A8;border-radius:14px;padding:10px 12px;font:700 13px/1.6 inherit;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:0 8px 24px rgba(0,0,0,.35)";
    d.innerHTML = '<span>الترجمة ناقصة: <b>' + doneN + "</b> من <b>" + totalN + "</b> جملة</span>" +
      '<button type="button" id="hkimpPartialGo" style="flex:0 0 auto;min-height:38px;padding:0 14px;border-radius:10px;border:0;background:#FF9600;color:#20140A;font:800 13px/1 inherit;cursor:pointer">كمّل ترجمة الباقي</button>';
    document.body.appendChild(d);
    var go = document.getElementById("hkimpPartialGo");
    if (go) go.onclick = function () { translateAllMissing(storyId); say("بنجهز الترجمة…"); };
  }
  function killPartialBanner() {
    var d = document.getElementById("hkimpPartial");
    if (d && d.parentNode) d.parentNode.removeChild(d);
  }

  /* كمّل ترجمة الأجزاء الناقصة بعد ما الدرس يفتح — بهدوء، طلب واحد في المرة */
  var bgRunning = {};
  function bgTranslate(storyId, idxs) {
    if (bgRunning[storyId]) return;
    bgRunning[storyId] = true;
    function findStory() {
      var all = loadImported();
      for (var i = 0; i < all.length; i++) { if (all[i] && all[i].id === storyId) return { list: all, story: all[i] }; }
      return null;
    }
    var i = 0;
    function step() {
      if (i >= idxs.length) { bgRunning[storyId] = false; return; }
      var f = findStory();
      if (!f) { bgRunning[storyId] = false; return; }
      var ch = f.story.chapters && f.story.chapters[idxs[i]];
      i++;
      if (!ch) { setTimeout(step, 200); return; }
      var t = ch.sentences.map(function (s) { return s.en; }).join(" ");
      translateTextRetry(t).then(function (ar) {
        ar = cleanAr(ar);
        if (ar) {
          var bits = ar.split(/(?<=[.!؟])\s+/);
          ch.sentences.forEach(function (s, k) { if (!s.ar && bits[k] && cleanAr(bits[k])) s.ar = cleanAr(bits[k]); });
        }
        var g = findStory();
        if (g) {
          var stillMissing = g.story.chapters.some(function (c) { return c.sentences.some(function (s) { return !s.ar; }); });
          g.story.partial = stillMissing;
          saveImported(g.list);
          if (!stillMissing) { try { say("الترجمة كملت"); } catch (e) {} killPartialBanner(); }
        }
        setTimeout(step, 400);
      }, function () { setTimeout(step, 400); });
    }
    setTimeout(step, 300);
  }

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------------- زر المكتبة + قسم «قصصك» ---------------- */
  function addLibraryButton() {
    var list = document.getElementById("libList");
    if (!list) return;
    if (document.getElementById("hkimpBtn")) return;
    var b = el("button", "hkimp-open", "hkimpBtn");
    b.innerHTML = "⬆️ ارفع كتاب أو قصة PDF" +
      '<span class="hkimp-sub" style="display:block;font-size:12.5px;font-weight:600;opacity:.75;margin-top:2px">حوّل أي كتاب أو قصة PDF لدرس بترجمة ومفردات</span>';
    b.onclick = open;
    list.parentNode.insertBefore(b, list);
  }

  function renderMine() {
    var list = document.getElementById("libList");
    if (!list) return;
    var old = document.getElementById("hkimpMine");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var mine = loadImported();
    /* قسم مستقل في أعلى المكتبة — كل كتبك المرفوعة في مكان واحد واضح */
    if (!mine.length) return;
    var box = el("div", null, "hkimpMine");
    box.innerHTML = '<h3 class="hkbs-h" style="display:flex;align-items:center;gap:8px;margin:14px 0 4px">' +
      '<span aria-hidden="true" style="font-size:20px">📚</span>' +
      '<span>قصصك المرفوعة <span class="stat">(' + mine.length + ")</span></span></h3>" +
      '<p class="stat" style="margin:0 0 10px">الكتب اللي رفعتها — دروس من عندك</p>';
    var grid = el("div", "hkimp-grid");
    mine.forEach(function (s) {
      var c = el("button", "card story hkimp-card");
      c.innerHTML = '<div class="cover" style="background:#12202e;display:flex;align-items:center;justify-content:center;font-size:26px">📄</div>' +
        '<div style="flex:1;min-width:0"><div class="en">' + esc(s.title) + "</div>" +
        '<div class="ar">' + esc(s.level) + " · " + s.chapters.length + " أجزاء</div>" +
        (s.needsReimport === true ? '<div class="ar" style="color:#ffb4a2">النص ناقص · ارفع الملف تاني</div>' : "") + "</div>";
      c.onclick = function () {
        try { openStory(s.id); }
        catch (e) {
          /* لو المقدمة رمت استثناء، منسيبش الضغط من غير أثر: نفتح القارئ مباشرة */
          try { if (typeof startStory === "function") { startStory(s.id); return; } } catch (e2) {}
          try { if (typeof toast === "function") { toast("الدرس ده محتاج ترفع ملفه تاني عشان يتصلح 🦊"); } } catch (e3) {}
        }
      };
      grid.appendChild(c);
    });
    box.appendChild(grid);
    list.parentNode.insertBefore(box, list);
  }

  function boot() {
    /* ترقية لمرة واحدة: الفلاج اللي اتكتب بالكشف القديم (اللي كان بيعلّم أي قصة
       فيها علم) بيتشال. من هنا ورايح الفلاج بيتكتب وقت الاستيراد بس ومحدش بيلمسه. */
    try {
      if (!ls('hkimp_flag_v2', false)) {
        var arr0 = loadImported();
        arr0.forEach(function (x) { try { delete x.needsReimport; } catch (e) {} });
        saveImported(arr0);
        lsSet('hkimp_flag_v2', true);   /* لازم كتابة — ls() بتقرا بس، وكانت بتخلي الترقية تشتغل كل تحميل */
      }
    } catch (e) {}
    injectStories();
    addLibraryButton();
    renderMine();
    try {
      var orig = window.renderLib;
      if (typeof orig === "function" && !orig.__hkimp) {
        var w = function () { var r = orig.apply(this, arguments); setTimeout(function () { addLibraryButton(); renderMine(); }, 30); return r; };
        w.__hkimp = 1; window.renderLib = w;
      }
    } catch (e) {}
    setInterval(function () { addLibraryButton(); }, 2000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();


  /* ---------------- ترجمة على الطلب — خطة احتياطية ----------------
     1) زرار «ترجم» على أي جملة مستوردة لسه من غير ترجمة.
     2) زرار «كمّل ترجمة الباقي» في اللافتة، بيشتغل جملة جملة.
     الحاجة دي بتشتغل لو الترجمة الخلفية وقفت أو النت قطع. */
  function storyById(id) {
    var all = loadImported();
    for (var i = 0; i < all.length; i++) { if (all[i] && all[i].id === id) return all[i]; }
    return null;
  }
  function missingCount(st) {
    var miss = [], total = 0;
    (st && st.chapters ? st.chapters : []).forEach(function (ch, ci) {
      (ch.sentences || []).forEach(function (s, si) { total++; if (!s.ar) miss.push([ci, si]); });
    });
    return { miss: miss, total: total };
  }
  function currentImported() {
    try { var st = window.R && window.R.story; return (st && st.imported && st.chapters) ? st : null; } catch (e) { return null; }
  }
  function setArEverywhere(storyId, ci, si, ar) {
    var all = loadImported();
    for (var i = 0; i < all.length; i++) {
      if (all[i] && all[i].id === storyId) {
        try {
          var sn = all[i].chapters[ci].sentences[si];
          if (sn) sn.ar = ar;
          all[i].partial = missingCount(all[i]).miss.length > 0;
        } catch (e) {}
        saveImported(all);
        break;
      }
    }
    try {
      if (window.R && window.R.story && window.R.story.id === storyId) {
        var s2 = window.R.story.chapters[ci].sentences[si];
        if (s2) s2.ar = ar;
      }
    } catch (e) {}
  }
  function translateOne(storyId, ci, si, btn) {
    var st = storyById(storyId); if (!st) return;
    var ch = st.chapters[ci]; if (!ch) return;
    var sen = ch.sentences[si]; if (!sen) return;
    if (btn) { btn.disabled = true; btn.textContent = "بنجهز…"; }
    translateTextRetry(sen.en).then(function (ar) {
      ar = cleanAr(ar);
      if (!ar) throw new Error("empty");
      setArEverywhere(storyId, ci, si, ar);
      var box = document.getElementById("rText");
      var span = box ? box.querySelector('.sent[data-s="' + si + '"]') : null;
      if (span) {
        var old = span.querySelector(".ar");
        if (old) old.parentNode.removeChild(old);
        var a = document.createElement("span");
        a.className = "ar";
        a.textContent = ar;
        a.style.display = "block";   /* تظهر فوراً حتى لو «الترجمة» مقفولة */
        span.appendChild(a);
      }
      if (btn && btn.parentNode) btn.parentNode.removeChild(btn);
      refreshBanner();
    }).catch(function () {
      if (btn) { btn.disabled = false; btn.textContent = "ترجم"; }
      say("الترجمة مش راجعة دلوقتي — اتأكد من النت وجرّب تاني");
    });
  }
  var bulkRunning = {};
  function translateAllMissing(storyId) {
    if (bulkRunning[storyId]) return;
    bulkRunning[storyId] = true;
    var st = storyById(storyId);
    if (!st) { bulkRunning[storyId] = false; return; }
    var q = missingCount(st).miss, i = 0;
    function step() {
      if (i >= q.length) {
        bulkRunning[storyId] = false;
        refreshBanner();
        say("الترجمة كملت");
        return;
      }
      var pair = q[i++];
      var cur = storyById(storyId);
      if (!cur || !cur.chapters[pair[0]]) { setTimeout(step, 150); return; }
      var sen = cur.chapters[pair[0]].sentences[pair[1]];
      if (!sen || sen.ar) { setTimeout(step, 80); return; }
      translateTextRetry(sen.en).then(function (ar) {
        ar = cleanAr(ar);
        if (ar) setArEverywhere(storyId, pair[0], pair[1], ar);
        refreshBanner();
        setTimeout(step, 350);
      }, function () { setTimeout(step, 350); });
    }
    setTimeout(step, 150);
  }
  function refreshBanner() {
    var st = currentImported();
    if (!st) { killPartialBanner(); return; }
    var m = missingCount(st);
    if (!m.miss.length) { killPartialBanner(); return; }
    var done = m.total - m.miss.length;
    showPartialBanner(st.id, m.miss.map(function (p) { return p[0]; }), done, m.total);
  }
  function decorateReader() {
    var st = currentImported(); if (!st) return;
    var box = document.getElementById("rText"); if (!box) return;
    var ci = (window.R && typeof window.R.ch === "number") ? window.R.ch : 0;
    var ch = st.chapters[ci]; if (!ch) return;
    var spans = box.querySelectorAll(".sent[data-s]");
    for (var i = 0; i < spans.length; i++) {
      var sp = spans[i];
      var si = parseInt(sp.getAttribute("data-s"), 10);
      if (isNaN(si)) continue;
      var sen = ch.sentences[si]; if (!sen) continue;
      var has = sp.querySelector(".ar");
      var btn = sp.querySelector(".hki-tr");
      if (has) { if (btn && btn.parentNode) btn.parentNode.removeChild(btn); continue; }
      if (btn) continue;
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hki-tr";
      b.textContent = "ترجم";
      b.setAttribute("dir", "rtl");
      b.style.cssText = "margin:6px 6px 0 0;padding:4px 10px;border-radius:9px;border:1px solid #2DD4BF55;background:#0F2A2E;color:#7FE7DA;font:700 12px/1.4 inherit;cursor:pointer";
      b.onclick = (function (cid, sid, bb) {
        return function (ev) {
          if (ev) { ev.stopPropagation(); ev.preventDefault(); }
          translateOne(st.id, cid, sid, bb);
        };
      })(ci, si, b);
      sp.appendChild(b);
    }
  }
  function watchReader() {
    var box = document.getElementById("rText");
    if (!box || box.__hkiWatch) return;
    box.__hkiWatch = 1;
    var t = null;
    try {
      var mo = new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(function () { decorateReader(); refreshBanner(); }, 120);
      });
      mo.observe(box, { childList: true });
    } catch (e) {}
  }
  setInterval(function () { try { watchReader(); decorateReader(); refreshBanner(); } catch (e) {} }, 1500);
  window.HKImportTranslate = { one: translateOne, all: translateAllMissing, decorate: decorateReader };


  try { window.__HKPARSE = { paragraphsOf: paragraphsOf, sentencesOf: sentencesOf, cleanText: cleanText, looksBroken: looksBroken, cutMidWord: cutMidWord, rawPdfText: rawPdfText }; } catch (e) {}

  window.HKImport = { open: open, load: loadImported, save: saveImported, _state: S };
})();
