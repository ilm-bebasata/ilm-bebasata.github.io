/* ================================================================
   حكايات · قصص كلمات NGSL الناقصة
   hk-ngsl-stories.js · ES5 · بدون مكتبات · بدون شبكة
   بيقرا قائمة NGSL 1.01 (2000 كلمة) اللي في app.v5.js، ويحسب الكلمات
   اللي المستخدم لسه ما اتعلمهاش، وبيعرض قصص قصيرة مكتوبة مخصوص عشان
   تغطي الكلمات الشائعة دي. بعد كل قصة الكلمات بتتحفظ في مكتبته،
   وعدّاد «بتفهم X% من إنجليزي الحياة اليومية» بيطلع.
   ================================================================ */
(function () {
  'use strict';
  if (window.HKNGSL) return;

  var ST = [{"id":"ng-phone","title":"The Broken Phone","titleAr":"الموبايل المكسور","level":"A2","words":[{"w":"repair","ar":"يصلّح"},{"w":"notice","ar":"يلاحظ"},{"w":"waste","ar":"يضيّع / إهدار"},{"w":"afford","ar":"يقدر يدفع تمنه"},{"w":"borrow","ar":"يستلف"},{"w":"careful","ar":"حريص"},{"w":"blame","ar":"يلوم"},{"w":"refuse","ar":"يرفض"}],"sentences":[{"en":"Omar put his phone on the table and went to make tea.","ar":"عمر حط موبايله على الترابيزة وراح يعمل شاي."},{"en":"When he came back, he did not notice that the screen was broken.","ar":"لما رجع، ما لاحظش إن الشاشة اتكسرت."},{"en":"He only noticed when he tried to call his brother and the screen stayed black.","ar":"لاحظ بس لما حاول يكلم أخوه والشاشة فضلت سودة."},{"en":"A new phone cost more than he could afford that month.","ar":"موبايل جديد كان أغلى من اللي يقدر يدفعه الشهر ده."},{"en":"So he took the phone to a small shop to repair it.","ar":"فخد الموبايل لمحل صغير يصلحه."},{"en":"The man said he could not repair it, and Omar refused to believe him.","ar":"الراجل قاله إنه ما يقدرش يصلحه، وعمر رفض يصدقه."},{"en":"He borrowed an old phone from his cousin and was very careful with it.","ar":"استلف موبايل قديم من ابن عمه وكان حريص جدًا عليه."},{"en":"He did not blame anyone, because he knew he had been careless.","ar":"ما لامش حد، لأنه عارف إنه هو اللي كان مش حريص."},{"en":"He learned not to waste money on things he did not need.","ar":"اتعلم ما يضيّعش فلوس على حاجات هو مش محتاجها."}]},{"id":"ng-interview","title":"The Job Interview","titleAr":"مقابلة الشغل","level":"A2","words":[{"w":"prepare","ar":"يجهّز"},{"w":"expect","ar":"يتوقع"},{"w":"manage","ar":"يدير / يقدر"},{"w":"improve","ar":"يحسّن"},{"w":"suggest","ar":"يقترح"},{"w":"trust","ar":"يثق"},{"w":"promise","ar":"يوعد"},{"w":"fail","ar":"يفشل"}],"sentences":[{"en":"Tarek wanted a new job, so he prepared for the interview for three days.","ar":"طارق كان عايز شغل جديد، فجهّز للمقابلة تلات أيام."},{"en":"He expected the manager to ask about his old job.","ar":"كان متوقع إن المدير يسأله عن شغله القديم."},{"en":"The manager asked him how he would manage a small team.","ar":"المدير سأله إزاي هيدير فريق صغير."},{"en":"Tarek said he would improve the way the team answers customers.","ar":"طارق قال إنه هيحسّن طريقة رد الفريق على العملاء."},{"en":"He suggested a simple plan, and the manager wrote it down.","ar":"اقترح خطة بسيطة، والمدير كتبها."},{"en":"The manager said he could trust someone who prepares like that.","ar":"المدير قال إنه يقدر يثق في حد بيجهّز بالشكل ده."},{"en":"Tarek promised to start on Monday if they chose him.","ar":"طارق وعد إنه يبدأ يوم الاتنين لو اختاروه."},{"en":"He did not fail the interview, and he got the job.","ar":"ما فشلش في المقابلة، وخد الشغل."}]},{"id":"ng-neighbour","title":"The Neighbour's Garden","titleAr":"جنينة الجار","level":"A2","words":[{"w":"invite","ar":"يعزم"},{"w":"complain","ar":"يشتكي"},{"w":"argue","ar":"يتخانق / يجادل"},{"w":"avoid","ar":"يتجنّب"},{"w":"respect","ar":"يحترم"},{"w":"share","ar":"يشارك"},{"w":"mention","ar":"يذكر"},{"w":"remind","ar":"يفكّر"}],"sentences":[{"en":"Our neighbour invited my father to sit in his garden.","ar":"جارنا عزم أبويا يقعد في جنينته."},{"en":"My father wanted to complain about the noise, but he did not.","ar":"أبويا كان عايز يشتكي من الدوشة، بس ما عملش."},{"en":"They started to argue about the tree between the two houses.","ar":"بدأوا يتخانقوا على الشجرة اللي بين البيتين."},{"en":"Then my father decided to avoid a big fight.","ar":"بعدها أبويا قرر يتجنب خناقة كبيرة."},{"en":"He said he respects his neighbour and wants to share the tree.","ar":"قال إنه بيحترم جاره وعايز يشارك الشجرة."},{"en":"The neighbour mentioned that the tree gives good shade in summer.","ar":"الجار ذكر إن الشجرة بتدي ظل حلو في الصيف."},{"en":"My father reminded him that the leaves fill the street in autumn.","ar":"أبويا فكّره إن الورق بيملا الشارع في الخريف."},{"en":"In the end they laughed, and the garden became a quiet place again.","ar":"في الآخر ضحكوا، والجنينة رجعت مكان هادي تاني."}]},{"id":"ng-wallet","title":"The Wallet on the Bus","titleAr":"المحفظة في الأتوبيس","level":"A2","words":[{"w":"realize","ar":"يدرك / يفتكر"},{"w":"describe","ar":"يوصف"},{"w":"deliver","ar":"يوصّل"},{"w":"contain","ar":"يحتوي على"},{"w":"guess","ar":"يخمّن"},{"w":"explain","ar":"يشرح"},{"w":"hide","ar":"يخبي"},{"w":"wonder","ar":"يتساءل"}],"sentences":[{"en":"On the bus, Karim found a small black wallet under the seat.","ar":"في الأتوبيس، كريم لقى محفظة سودة صغيرة تحت الكرسي."},{"en":"He opened it and saw that it contained a card and some money.","ar":"فتحها وشاف إنها فيها كارت وشوية فلوس."},{"en":"He could not guess who the owner was, so he asked the driver.","ar":"ما قدرش يخمّن مين صاحبها، فسأل السواق."},{"en":"The driver told him to describe the wallet to the office.","ar":"السواق قاله يوصف المحفظة للمكتب."},{"en":"Karim realized that the office could deliver it to the owner.","ar":"كريم أدرك إن المكتب يقدر يوصّلها لصاحبها."},{"en":"He did not hide the money, and he explained everything clearly.","ar":"ما خباش الفلوس، وشرح كل حاجة بوضوح."},{"en":"He wondered if the owner was worried about the card.","ar":"اتساءل لو صاحبها قلقان على الكارت."},{"en":"Two days later the owner called him and said thank you.","ar":"بعد يومين صاحبها كلمه وقاله شكرًا."}]},{"id":"ng-exams","title":"Exam Week","titleAr":"أسبوع الامتحانات","level":"B1","words":[{"w":"decide","ar":"يقرر"},{"w":"encourage","ar":"يشجّع"},{"w":"reduce","ar":"يقلّل"},{"w":"increase","ar":"يزوّد"},{"w":"compare","ar":"يقارن"},{"w":"celebrate","ar":"يحتفل"},{"w":"discover","ar":"يكتشف"},{"w":"imagine","ar":"يتخيّل"}],"sentences":[{"en":"Before exam week, Youssef decided to study one hour every night.","ar":"قبل أسبوع الامتحانات، يوسف قرر يذاكر ساعة كل ليلة."},{"en":"His sister encouraged him and made a small plan with him.","ar":"أخته شجعته وعملت معاه خطة صغيرة."},{"en":"He wanted to reduce the time he spent on his phone.","ar":"كان عايز يقلل الوقت اللي بيقضيه على الموبايل."},{"en":"That decision helped him increase his marks in two subjects.","ar":"القرار ده ساعده يزوّد درجاته في مادتين."},{"en":"He compared his old notes with the new ones and saw the difference.","ar":"قارن ملاحظاته القديمة بالجديدة وشاف الفرق."},{"en":"He discovered that short study hours were better than long ones.","ar":"اكتشف إن ساعات المذاكرة القصيرة أحسن من الطويلة."},{"en":"He could imagine the day when the exams would be over.","ar":"كان بيتخيل اليوم اللي الامتحانات هتخلص فيه."},{"en":"When the results came, the family celebrated together.","ar":"لما النتايج جت، العيلة احتفلت مع بعض."}]},{"id":"ng-trip","title":"The Long Road","titleAr":"الطريق الطويل","level":"B1","words":[{"w":"survive","ar":"ينجو"},{"w":"protect","ar":"يحمي"},{"w":"warn","ar":"يحذّر"},{"w":"treat","ar":"يعامل"},{"w":"support","ar":"يدعم"},{"w":"solve","ar":"يحل"},{"w":"offer","ar":"يعرض"},{"w":"introduce","ar":"يقدّم"}],"sentences":[{"en":"My uncle had to drive for ten hours to reach the village.","ar":"عمي كان لازم يسوق عشر ساعات عشان يوصل القرية."},{"en":"Before he left, the mechanic warned him about the old tyres.","ar":"قبل ما يمشي، الميكانيكي حذّره من الكاوتش القديم."},{"en":"He took water and food to protect himself if the car stopped.","ar":"خد مية وأكل عشان يحمي نفسه لو العربية وقفت."},{"en":"On the road a family offered him tea and a place to rest.","ar":"على الطريق عيلة عرضت عليه شاي ومكان يرتاح فيه."},{"en":"They treated him like a friend, not like a stranger.","ar":"عاملوه كصاحب، مش كغريب."},{"en":"He could not solve the problem of the tyre alone, so they helped.","ar":"ما قدرش يحل مشكلة الكاوتش لوحده، فساعدوه."},{"en":"Their support was the reason he survived the long road.","ar":"دعمهم كان السبب إنه نجا من الطريق الطويل."},{"en":"When he arrived, he introduced them to my father as his friends.","ar":"لما وصل، قدّمهم لأبويا كأصحابه."}]}];
  var K = 'hk_ngsl_v1';

  function $(id) { return document.getElementById(id); }
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.appendChild(document.createTextNode(txt)); return e; }
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function store() { try { return JSON.parse(lsGet(K, '{}')) || {}; } catch (e) { return {}; } }
  function saveStore(o) { lsSet(K, JSON.stringify(o)); }
  function norm(w) { return String(w || '').replace(/[\u2019]/g, "'").toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, ''); }
  function known(w) {
    try { if (typeof S !== 'undefined' && S.words && S.words[norm(w)]) return true; } catch (e) {}
    return false;
  }

  /* ---------------- عدّاد التغطية ---------------- */
  function coverage() {
    var out = { known: 0, total: 0, pct: 0 };
    try {
      if (!window.NGSL || !NGSL.w) return out;
      var list = NGSL.w.split(' '), k = 0, i;
      for (i = 0; i < list.length; i++) if (known(list[i])) k++;
      out.known = k; out.total = list.length;
      out.pct = list.length ? Math.round((k / list.length) * 1000) / 10 : 0;
    } catch (e) {}
    return out;
  }

  function missingOf(story) {
    var out = [];
    (story.words || []).forEach(function (w) { if (!known(w.w)) out.push(w); });
    return out;
  }
  function rank() {
    return ST.map(function (s) {
      var m = missingOf(s);
      return { s: s, missing: m, read: !!store()[s.id] };
    }).sort(function (a, b) {
      if (a.read !== b.read) return a.read ? 1 : -1;
      return b.missing.length - a.missing.length;
    });
  }

  /* ---------------- CSS ---------------- */
  var CSS = [
    '.hkg-fab{position:fixed;left:14px;bottom:76px;z-index:700;background:#93D333;color:#0B1A10;border:0;',
    'border-radius:16px;padding:11px 14px;font:800 12.5px/1.2 "Cairo",system-ui,sans-serif;cursor:pointer;',
    'box-shadow:0 8px 22px rgba(0,0,0,.45);direction:rtl;max-width:190px;text-align:right}',
    '.hkg-fab small{display:block;font-weight:700;font-size:11px;opacity:.8;margin-top:3px}',
    '.hkg-ov{position:fixed;top:0;left:0;right:0;bottom:0;z-index:970;background:rgba(6,12,16,.94);',
    'overflow:auto;padding:16px;direction:rtl}',
    '.hkg-in{width:100%;max-width:520px;margin:0 auto;background:#13212A;border:1px solid #2E4048;border-radius:20px;',
    'padding:16px;color:#E6F0F5;font-family:"Cairo",system-ui,sans-serif}',
    '.hkg-top{display:flex;align-items:center;gap:8px;margin-bottom:10px}',
    '.hkg-top h2{font:900 17px/1.4 "Cairo",system-ui,sans-serif;margin:0;color:#EAF3F8}',
    '.hkg-top .hkg-x{margin-right:auto;width:32px;height:32px;border-radius:10px;background:#1E2E36;border:1px solid #3E5260;color:#DCE6ED;font:400 18px/1 "Cairo",sans-serif;cursor:pointer}',
    '.hkg-cov{background:#182731;border:1px solid #2E4048;border-radius:14px;padding:12px;margin-bottom:12px}',
    '.hkg-cov b{font:900 20px/1 "Cairo",system-ui,sans-serif;color:#93D333}',
    '.hkg-cov .hkg-bar{height:8px;border-radius:5px;background:#1E2E36;overflow:hidden;margin-top:8px}',
    '.hkg-cov .hkg-bar i{display:block;height:100%;background:#93D333}',
    '.hkg-cov .hkg-sub{font:700 12px/1.6 "Cairo",system-ui,sans-serif;color:#9FB4C0;margin-top:6px}',
    '.hkg-item{display:flex;gap:10px;align-items:center;background:#182731;border:1px solid #2E4048;border-radius:14px;padding:11px;margin-bottom:8px}',
    '.hkg-item .hkg-t{flex:1;min-width:0}',
    '.hkg-item .hkg-t b{display:block;font:800 14px/1.4 "Cairo",system-ui,sans-serif;color:#EAF3F8}',
    '.hkg-item .hkg-t span{font:700 11.5px/1.5 "Cairo",system-ui,sans-serif;color:#9FB4C0}',
    '.hkg-item button{background:#93D333;color:#0B1A10;border:0;border-radius:12px;padding:10px 12px;font:800 12.5px/1 "Cairo",system-ui,sans-serif;cursor:pointer}',
    '.hkg-item.read{border-color:#3E7B2E}',
    '.hkg-read .hkg-sen{font-family:"Lora",Georgia,serif;font-size:17px;line-height:1.9;color:#EAF3F8;direction:ltr;',
    'text-align:left;margin:0 0 12px;padding:0 0 12px;border-bottom:1px solid #2E4048;cursor:pointer}',
    '.hkg-read .hkg-sen .hkg-ar{display:none;font-family:"Cairo",system-ui,sans-serif;font-size:14.5px;line-height:1.9;',
    'color:#BBD0DB;direction:rtl;text-align:right;margin-top:8px;background:#182731;border-radius:10px;padding:8px 10px}',
    '.hkg-read .hkg-sen.on .hkg-ar{display:block}',
    '.hkg-read .hkg-sen .hkg-w{color:#93D333;border-bottom:1px dashed #5E7A33;cursor:pointer}',
    '.hkg-done{width:100%;margin-top:10px;background:#93D333;color:#0B1A10;border:0;border-radius:14px;padding:13px;',
    'font:800 14px/1 "Cairo",system-ui,sans-serif;cursor:pointer}',
    '.hkg-note{font:700 12px/1.7 "Cairo",system-ui,sans-serif;color:#9FB4C0;margin:8px 0 0}',
    '.hkg-pop{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:990;background:#1E2E36;',
    'border:1px solid #3E5260;border-radius:14px;padding:11px 14px;color:#EAF3F8;font:800 13px/1.6 "Cairo",system-ui,sans-serif;',
    'direction:rtl;max-width:320px;text-align:center}',
    '.hkg-big{font:900 26px/1.2 "Cairo",system-ui,sans-serif;color:#93D333;text-align:center;margin:12px 0 6px}'
  ].join('');

  function injectCSS() {
    if ($('hkgStyle')) return;
    var st = document.createElement('style');
    st.id = 'hkgStyle';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.body).appendChild(st);
  }

  /* ---------------- زر عايم ---------------- */
  function ensureFab() {
    if ($('hkgFab')) { paintFab(); return; }
    var b = el('button', 'hkg-fab');
    b.id = 'hkgFab';
    b.onclick = openList;
    document.body.appendChild(b);
    paintFab();
  }
  function paintFab() {
    var b = $('hkgFab');
    if (!b) return;
    var r = rank(), n = 0;
    r.forEach(function (x) { n += x.missing.length; });
    b.innerHTML = 'قصص كلماتك الناقصة<small>' + n + ' كلمة من NGSL لسه محتاجة قصة · تغطيتك ' + coverage().pct + '%</small>';
    var hide = !!(document.querySelector('.hks-ov') || document.querySelector('.hkl-ov') || $('hkrQ'));
    b.style.display = hide ? 'none' : '';
  }

  /* ---------------- شاشة القايمة ---------------- */
  var OV = null, CUR = null;

  function close() {
    if (OV && OV.parentNode) OV.parentNode.removeChild(OV);
    OV = null; CUR = null;
    paintFab();
  }
  function openList() {
    close();
    OV = el('div', 'hkg-ov');
    OV.id = 'hkgOv';
    OV.setAttribute('data-hk-keep', '1');
    var box = el('div', 'hkg-in');
    box.id = 'hkgIn';
    OV.appendChild(box);
    document.body.appendChild(OV);
    renderList();
  }

  function renderList() {
    var box = $('hkgIn');
    if (!box) return;
    box.innerHTML = '';
    var top = el('div', 'hkg-top');
    top.appendChild(el('h2', '', 'قصص كلماتك الناقصة'));
    var x = el('button', 'hkg-x', '\u2715');
    x.onclick = close;
    top.appendChild(x);
    box.appendChild(top);

    var cov = coverage();
    var c = el('div', 'hkg-cov');
    c.innerHTML = 'بتفهم <b dir="ltr">' + cov.pct + '%</b> من إنجليزي الحياة اليومية' +
      '<div class="hkg-bar"><i style="width:' + cov.pct + '%"></i></div>' +
      '<div class="hkg-sub">' + cov.known + ' من ' + cov.total + ' كلمة في قائمة NGSL 1.01 — القصص دي بتغطي الكلمات الشائعة اللي لسه ناقصة عندك.</div>';
    box.appendChild(c);

    var r = rank();
    r.forEach(function (row) {
      var s = row.s;
      var item = el('div', 'hkg-item' + (row.read ? ' read' : ''));
      var t = el('div', 'hkg-t');
      t.appendChild(el('b', '', s.title + ' · ' + s.titleAr));
      t.appendChild(el('span', '', s.level + ' · ' + (row.read ? 'خلصتها' : ('هتغطي ' + row.missing.length + ' كلمة ناقصة من ' + s.words.length))));
      item.appendChild(t);
      var go = el('button', '', row.read ? 'اقرا تاني' : 'اقرا');
      go.onclick = function () { openStory(s); };
      item.appendChild(go);
      box.appendChild(item);
    });
    box.appendChild(el('div', 'hkg-note', 'القصة اللي بتخلصها الكلمات بتتحفظ في «كلماتي» وتتحسب في عدّاد التغطية على طول.'));
  }

  /* ---------------- القارئ ---------------- */
  function openStory(s) {
    CUR = { s: s, revealed: {} };
    var box = $('hkgIn');
    if (!box) return;
    box.innerHTML = '';
    var top = el('div', 'hkg-top');
    var back = el('button', 'hkg-x', '\u2039');
    back.onclick = renderList;
    top.appendChild(back);
    top.appendChild(el('h2', '', s.title));
    var x = el('button', 'hkg-x', '\u2715');
    x.onclick = close;
    top.appendChild(x);
    box.appendChild(top);
    box.appendChild(el('div', 'hkg-note', s.titleAr + ' · اضغط أي سطر تشوف ترجمته، واضغط الكلمة الأخضر تشوف معناها.'));

    var wrap = el('div', 'hkg-read');
    wrap.id = 'hkgRead';
    s.sentences.forEach(function (sen, i) {
      var p = el('p', 'hkg-sen');
      p.setAttribute('data-i', i);
      var words = sen.en.split(/\s+/);
      words.forEach(function (w, k) {
        var clean = norm(w);
        var isTarget = s.words.some(function (t) { return norm(t.w) === clean; });
        if (isTarget) {
          var span = el('span', 'hkg-w', w + ' ');
          span.onclick = function (e) {
            if (e && e.stopPropagation) e.stopPropagation();
            var t = s.words.filter(function (t2) { return norm(t2.w) === clean; })[0];
            toast(t.w + ' — ' + t.ar);
          };
          p.appendChild(span);
        } else {
          p.appendChild(document.createTextNode(w + ' '));
        }
      });
      var ar = el('span', 'hkg-ar', sen.ar);
      p.appendChild(ar);
      p.onclick = function () {
        if (p.className.indexOf('on') > -1) p.className = 'hkg-sen';
        else p.className = 'hkg-sen on';
      };
      wrap.appendChild(p);
    });
    box.appendChild(wrap);

    var done = el('button', 'hkg-done', 'خلصت القصة ✓');
    done.onclick = function () { finishStory(s); };
    box.appendChild(done);
  }

  function finishStory(s) {
    var before = coverage();
    var added = 0;
    try {
      if (typeof S !== 'undefined' && S.words) {
        s.words.forEach(function (w) {
          var k = norm(w.w);
          if (!k) return;
          if (!S.words[k]) added++;
          S.words[k] = { en: w.w, ar: w.ar, story: s.id, ctx: '', ts: Date.now() };
        });
        if (typeof save === 'function') save();
      }
    } catch (e) {}
    var st = store();
    st[s.id] = { ts: Date.now(), added: added };
    saveStore(st);
    var after = coverage();

    var box = $('hkgIn');
    if (!box) return;
    box.innerHTML = '';
    var top = el('div', 'hkg-top');
    top.appendChild(el('h2', '', s.title));
    var x = el('button', 'hkg-x', '\u2715');
    x.onclick = close;
    top.appendChild(x);
    box.appendChild(top);
    box.appendChild(el('div', 'hkg-big', '+' + added + ' كلمة'));
    var c = el('div', 'hkg-cov');
    c.innerHTML = 'تغطيتك من NGSL: <b dir="ltr">' + before.pct + '% → ' + after.pct + '%</b>' +
      '<div class="hkg-bar"><i style="width:' + after.pct + '%"></i></div>' +
      '<div class="hkg-sub">' + after.known + ' من ' + after.total + ' كلمة. الكلمات اتحفظت في «كلماتي».</div>';
    box.appendChild(c);
    var next = rank().filter(function (r) { return !r.read; })[0];
    if (next) {
      var nb = el('button', 'hkg-done', 'القصة اللي بعدها: ' + next.s.title + ' ›');
      nb.onclick = function () { openStory(next.s); };
      box.appendChild(nb);
    }
    var lb = el('button', 'hkg-done', 'رجوع للقايمة');
    lb.style.background = '#1B2A31'; lb.style.color = '#DCE6ED';
    lb.onclick = renderList;
    box.appendChild(lb);
    try { if (typeof renderHome === 'function') renderHome(); } catch (e) {}
    paintFab();
  }

  function toast(txt) {
    var old = $('hkgPop');
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var p = el('div', 'hkg-pop', txt);
    p.id = 'hkgPop';
    document.body.appendChild(p);
    setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 2200);
  }

  function boot() {
    injectCSS();
    ensureFab();
    setInterval(function () { try { ensureFab(); } catch (e) {} }, 1800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.HKNGSL = {
    version: '1.0',
    stories: ST.length,
    coverage: coverage,
    rank: rank,
    open: openList,
    close: close
  };
})();
