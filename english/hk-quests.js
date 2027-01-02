/* حكايات · مهام يومية + لعبة مطابقة + شهادات + ليه حكايات؟ (Phase 2)
   أفضل أنماط المنافسين من غير عيوبهم: من غير قلوب/طاقة، من غير إعلانات،
   من غير جدار دفع، من غير حساب. تشجيع حكّاوي دايمًا. */
(function () {
  'use strict';
  if (window.HKQuests) return;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) {
      /* Phase8 QA: إنجاز المهمة كان بيضيع بصمت لو التخزين مليان */
      if (typeof toast === 'function') toast('مساحة الجهاز مليانة — إنجاز المهمة مش بيتحفظ دلوقتي. فضّي شوية وجرّب تاني');
      return false;
    }
  }
  function parseDay(s) {
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || ''));
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return (d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 &&
            d.getDate() === +m[3]) ? d : null;
  }
  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  var CSS = '#hkQuests{background:#FFF8EF;border:2px solid #F3E2CC;border-radius:22px;padding:16px;margin:14px 0;color:#22303A}' +
    '#hkQuests h3{margin:0 0 10px}#hkQuests .q{display:flex;gap:10px;align-items:center;background:#fff;border:2px solid #F3E2CC;border-radius:14px;padding:10px 12px;margin:8px 0;font-weight:800}' +
    '#hkQuests .q.done{border-color:#57B26B;background:#E4F6E9}#hkQuests .q .tick{font-size:20px}' +
    '#hkQuests button{background:#0FA3A3;color:#fff;border:0;border-bottom:4px solid #0B7C7C;border-radius:12px;padding:10px 16px;font-weight:900;cursor:pointer;margin:4px 2px}' +
    '#hkQuests button.alt{background:#F77F36;color:#22303A;border-bottom-color:#D95F1E}' +
    '#hkQuests .why{font-size:13.5px;line-height:1.9;color:#5A6B73;margin-top:10px}' +
    '#hkMatch{position:fixed;inset:0;z-index:1200;background:rgba(24,32,38,.72);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#hkMatch .card{background:#FFF8EF;border-radius:24px;max-width:460px;width:100%;padding:20px;color:#22303A}' +
    '#hkMatch .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}' +
    '#hkMatch .grid button{background:#fff;border:2px solid #F3E2CC;border-bottom-width:4px;border-radius:14px;padding:13px;font-weight:900;cursor:pointer;color:#22303A;overflow-wrap:break-word}' +
    '#hkMatch .grid button.sel{border-color:#0FA3A3;background:#EAF7F5}' +
    '#hkMatch .grid button.got{border-color:#57B26B;background:#E4F6E9;opacity:.65}' +
    '#hkMatch .grid button.bad{border-color:#E58A8A;background:#FDECEC}' +
    'body.hk-night #hkQuests{background:#1D2A31;color:#FFF8EF;border-color:#33474F}body.hk-night #hkQuests .q{background:#24363F;border-color:#33474F;color:#FFF8EF}' +
    'body.hk-night #hkQuests .q.done{background:#1E3A28}body.hk-night #hkQuests .why{color:#C7D6DB}' +
    'body.hk-night #hkMatch .card{background:#1D2A31;color:#FFF8EF}body.hk-night #hkMatch .grid button{background:#24363F;color:#FFF8EF;border-color:#33474F}' +
    'body.hk-night #hkMatch .grid button.sel{background:#173A3A}body.hk-night #hkMatch .grid button.got{background:#1E3A28}body.hk-night #hkMatch .grid button.bad{background:#3A2222}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function quests() {
    var q = ls('hkQuests', {});
    var qDay = (q && typeof q === 'object' && !Array.isArray(q)) ? parseDay(q.date) : null;
    /* Phase8 QA: تاريخ مستقبلي (ساعة الجهاز رجعت) بيتحفظ بتاريخه مش بيتصفّر */
    if (!qDay || qDay < parseDay(today())) {
      q = { date: today(), read: false, review: false, match: false };
    }
    q.read = !!q.read; q.review = !!q.review; q.match = !!q.match;
    /* قراءة النهاردة من سجل النشاط إن وُجد */
    try {
      var act = ls('hkActivity', {});
      var day = (act && typeof act === 'object' && !Array.isArray(act)) ? act[today()] : null;
      if (day && typeof day === 'object') {
        if (day.stories || day.read) q.read = true;
        if (day.reviews) q.review = true;
      }
    } catch (e) {}
    return q;
  }
  function saveQ(q) { lsSet('hkQuests', q); render(); }

  function milestones() {
    var done = 0;
    try {
      var d = ls('hkDone', {});
      if (d && typeof d === 'object' && !Array.isArray(d)) {
        done = Object.keys(d).filter(function (k) { return d[k]; }).length;
      }
    } catch (e) {}
    var steps = [1, 5, 10, 25, 50, 100, 200];
    var next = steps.filter(function (s) { return done < s; })[0];
    return { done: done, next: next };
  }

  function render() {
    var host = $('hkpSession');
    if (!host) return;
    var box = $('hkQuests');
    if (!box) {
      if (!host.parentNode) return;
      box = document.createElement('div'); box.id = 'hkQuests'; box.dir = 'rtl';
      host.parentNode.insertBefore(box, host.nextSibling);
    }
    var q = quests(), m = milestones();
    var allDone = q.read && q.review && q.match;
    box.innerHTML = '<h3>🎯 مهام النهاردة ' + (allDone ? '— خلصتها كلها، يا بطل! 🦊🎉' : '') + '</h3>' +
      [['read', 'اقرا فصل من قصة'], ['review', 'راجع كلماتك المستحقة'], ['match', 'العب لعبة المطابقة']].map(function (x) {
        return '<div class="q' + (q[x[0]] ? ' done' : '') + '"><span class="tick">' + (q[x[0]] ? '✅' : '⬜') + '</span>' + x[1] + '</div>';
      }).join('') +
      '<button id="hkqMatch">🃏 لعبة المطابقة</button>' +
      '<button id="hkqRole">🎭 مثّل محادثة</button>' +
      '<button id="hkqSpeak" class="alt">🎤 اتكلم وقلّد</button>' +
      '<button id="hkqGram">📐 قواعد بالعربي</button>' +
      '<button id="hkqWrite" class="alt">✍️ اكتب بنفسك</button>' +
      '<button id="hkqPlan">🗓️ خطة أسبوعي</button>' +
      '<button id="hkqCards" class="alt">🖨️ كلمات القصة للطباعة</button>' +
      '<button id="hkqPod">🎧 بودكاست حكايات (اختياري)</button>' +
      '<button id="hkqExit">🎓 اختبار نهاية المستوى</button>' +
      '<button id="hkqCert" class="alt">🏅 شهادة مستواي</button>' +
      '<div class="why">📚 خلصت <b>' + m.done + '</b> قصة' + (m.next ? ' — الإنجاز الجاي عند <b>' + m.next + '</b> قصة' : ' — إنت أسطورة حكايات!') + '<br>' +
      'ليه حكايات؟ مجاني بالكامل من غير إعلانات ولا قلوب ولا طاقة تخلص، شرح بالعربي، قصص حقيقية متصلة مش جمل منفصلة، بيشتغل أوفلاين بعد أول فتح ومن غير حساب، ومستوى كل قصة متقاس بمدقق مش مكتوب وخلاص.</div>';
    $('hkqMatch').onclick = matchGame;
    $('hkqRole').onclick = function () { if (window.HKRoleplay) HKRoleplay.open(); };
    $('hkqSpeak').onclick = function () { if (window.HKSpeaking) HKSpeaking.open(); };
    $('hkqGram').onclick = function () { if (window.HKGrammarPro) HKGrammarPro.open(); };
    $('hkqWrite').onclick = function () { if (window.HKWritingPro) HKWritingPro.open(); };
    $('hkqPlan').onclick = function () { if (window.HKWeekPlan) HKWeekPlan.open(); };
    $('hkqCards').onclick = function () { if (window.HKFlashcardsPrint) HKFlashcardsPrint.open(); };
    $('hkqPod').onclick = function () {
      if (window.HKPodcast) { HKPodcast.open(); return; }
      /* تحميل كسول: البودكاست مش في أول تحميل، وبيتخزن أوفلاين من أول فتح */
      var s = document.createElement('script');
      s.src = 'hk-podcast.js?v=1';
      s.onload = function () { if (window.HKPodcast) HKPodcast.open(); };
      s.onerror = function () { if (typeof toast === 'function') toast('البودكاست محتاج نت أول مرة بس 🦊'); };
      document.head.appendChild(s);
    };
    $('hkqExit').onclick = function () { if (window.HKExitTest) HKExitTest.open(); };
    $('hkqCert').onclick = function () { certificate(); };
  }

  function matchGame() {
    /* موحّدة مع hk-exercise-pro: مطابقة بكلمات قصتك الحالية مش كلمات A1 عشوائية */
    if (window.HKExercisePro && HKExercisePro.openMatching) {
      /* المهمة بتخلص بالإكمال مش بمجرد فتح اللعبة */
      HKExercisePro.openMatching(null, function () {
        var qq = quests(); qq.match = true; saveQ(qq);
      });
      return;
    }
    var pool = [];
    (window.STORIES || []).forEach(function (s) {
      if (s.level === 'A1' && s.key) s.key.forEach(function (k) { if (k.w && k.ar && k.w.indexOf(' ') < 0) pool.push(k); });
    });
    var seen = {}, seenAr = {}, uniq = pool.filter(function (k) {
      var w = k.w.toLowerCase(), ar = String(k.ar).trim();
      if (seen[w] || seenAr[ar]) return false; /* معنى مكرر = مطابقة غامضة */
      seen[w] = 1; seenAr[ar] = 1; return true;
    });
    uniq.sort(function () { return Math.random() - .5; });
    var pairs = uniq.slice(0, 5);
    if (pairs.length < 3) { if (typeof toast === 'function') toast('افتح قصة الأول عشان نجمع كلمات 🦊'); return; }
    var cards = pairs.map(function (k) { return { t: k.w, id: k.w, en: 1 }; })
      .concat(pairs.map(function (k) { return { t: k.ar, id: k.w, en: 0 }; }))
      .sort(function () { return Math.random() - .5; });
    var el = document.createElement('div'); el.id = 'hkMatch';
    el.innerHTML = '<div class="card" dir="rtl" role="dialog" aria-modal="true" aria-label="لعبة المطابقة"><h3 style="margin:0" aria-live="polite">🃏 طابق الكلمة بمعناها</h3>' +
      '<p style="color:#5A6B73">من غير قلوب ومن غير وقت — غلطت؟ عادي، جرّب تاني.</p><div class="grid">' +
      cards.map(function (c, i) { return '<button data-i="' + i + '" ' + (c.en ? 'dir="ltr"' : '') + '>' + esc(c.t) + '</button>'; }).join('') +
      '</div><button id="hkMatchClose" style="width:100%;background:#22303A;color:#fff;border:0;border-radius:12px;padding:12px;font-weight:900;cursor:pointer">اقفل</button></div>';
    document.body.appendChild(el);
    var closeMatch = function () { if (window.HKA11Y) HKA11Y.release(el); el.remove(); };
    if (window.HKA11Y) HKA11Y.trap(el, { close: closeMatch }); /* Phase8 a11y */
    $('hkMatchClose').onclick = closeMatch;
    var sel = null, got = 0;
    el.querySelectorAll('.grid button').forEach(function (b) {
      b.onclick = function () {
        var c = cards[+b.dataset.i];
        if (c.en && typeof speak === 'function') speak(c.t, 'en-US', 0.9);
        if (!sel) { sel = { b: b, c: c }; b.classList.add('sel'); return; }
        if (sel.b === b) { b.classList.remove('sel'); sel = null; return; }
        if (sel.c.id === c.id && sel.c.en !== c.en) {
          sel.b.classList.add('got'); b.classList.add('got');
          sel.b.disabled = b.disabled = true; got++;
          if (got === pairs.length) {
            var q = quests(); q.match = true; saveQ(q);
            el.querySelector('h3').textContent = '🎉 برافو! طابقتها كلها';
          }
        } else {
          b.classList.add('bad'); sel.b.classList.add('bad');
          var s2 = sel; setTimeout(function () {
            b.classList.remove('bad'); s2.b.classList.remove('bad');
            if (!sel || sel.b !== b) b.classList.remove('sel');
            if (!sel || sel.b !== s2.b) s2.b.classList.remove('sel');
          }, 650);
        }
        sel = null;
      };
    });
  }

  function certificate(levelOverride) {
    var level = 'A1';
    if (['A1','A2','B1','B2','C1','C2'].indexOf(levelOverride) >= 0) level = levelOverride;
    var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    try {
      if (['A1','A2','B1','B2','C1','C2'].indexOf(levelOverride) < 0) {
      /* اختبار المستوى بيحفظ الأحدث أولًا في hk_placement_pro_v1 */
      var h = ls('hk_placement_pro_v1', []);
      if (Array.isArray(h) && h.length && LEVELS.indexOf(h[0] && h[0].level) >= 0) level = h[0].level;
      else {
        var old = ls('hkPlacementHistory', []);
        if (Array.isArray(old) && old.length && LEVELS.indexOf(old[old.length - 1] && old[old.length - 1].level) >= 0) {
          level = old[old.length - 1].level;
        }
      }
      }
    } catch (e) {}
    var m = milestones();
    var name = ls('hkLearnerName', '');
    if (typeof name !== 'string') name = '';
    var w = window.open('', '_blank');
    if (!w) { if (typeof toast === 'function') toast('المتصفح منع نافذة الشهادة — اسمح بالنوافذ المنبثقة وجرّب تاني 🦊'); return; }
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>شهادة حكايات</title>' +
      '<style>@media print{@page{size:A4;margin:12mm}body{background:#fff!important;min-height:auto!important}button{display:none!important}}</style></head>' +
      '<body style="font-family:sans-serif;background:#FFF8EF;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0">' +
      '<div style="border:6px solid #0FA3A3;border-radius:28px;padding:44px 54px;text-align:center;background:#fff;max-width:640px">' +
      '<div style="font-size:56px">🦊</div><h1 style="color:#C24E12;margin:6px">شهادة حكايات</h1>' +
      '<p style="font-size:19px;line-height:2">نشهد إن <b>' + esc(name || 'بطل حكايات') + '</b> وصل لمستوى <b>' + esc(level) + '</b><br>' +
      'وخلّص <b>' + m.done + '</b> قصة إنجليزية متدرجة<br>اتعلم إنجليزي… حكاية ورا حكاية</p>' +
      '<p style="color:#5A6B73">' + new Date().toLocaleDateString('ar-EG') + ' · حكايات — مجاني بالكامل</p>' +
      '<button onclick="print()" style="background:#F77F36;color:#22303A;border:0;border-radius:12px;padding:12px 26px;font-weight:900;cursor:pointer">اطبع / احفظ PDF</button>' +
      '</div></body></html>');
    w.document.close();
  }

  var tries = 0, iv = setInterval(function () { render(); if ($('hkQuests') || ++tries > 40) clearInterval(iv); }, 600);
  window.HKQuests = { render: render, match: matchGame, certificate: certificate };
})();
