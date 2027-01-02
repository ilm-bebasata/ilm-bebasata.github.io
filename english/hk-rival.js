/* حكايات — سد فجوات المنافسين (دولينجو/iStoria/Busuu) بأنماط أصلية:
   جلسة ذكية شخصية (إصلاح أخطاء+كلمات ضعيفة)، دوري أصدقاء اختياري برابط من غير حساب/سيرفر،
   شارة شهرية، توقّع موعد المستوى الجاي، شخصيات حاضرة، محادثة حرة، تحدي أسبوعي.
   مجاني، من غير قلوب/إعلانات/ذنب، الاستماع اختياري. */
(function () {
  'use strict';
  if (window.HKRival) return;
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dayStr(d) { d = d || new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function weekId(d) { d = d || new Date(); var t = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var dow = (t.getDay() + 6) % 7; t.setDate(t.getDate() - dow); return dayStr(t); }
  function xp() { return +ls('hk_rival_xp', 0) || 0; }
  function addXp(n) { set('hk_rival_xp', xp() + n); var w = ls('hk_rival_week', {}); if (w.id !== weekId()) w = { id: weekId(), xp: 0 }; w.xp += n; set('hk_rival_week', w); markToday(); }
  function markToday() { var a = ls('hk_rival_days', {}); a[dayStr()] = true; set('hk_rival_days', a); }
  function monthBadge() {
    var a = ls('hk_rival_days', {}), now = new Date(), n = 0;
    Object.keys(a).forEach(function (k) { var p = k.split('-'); if (+p[0] === now.getFullYear() && +p[1] === now.getMonth() + 1) n++; });
    return { done: n, goal: 20, pct: Math.min(100, Math.round(n / 20 * 100)) };
  }
  function forecast(doneStories, perWeek) {
    var target = 40; if (doneStories >= target) return { left: 0, weeks: 0 };
    var rate = Math.max(1, perWeek || 3);
    return { left: target - doneStories, weeks: Math.ceil((target - doneStories) / rate) };
  }
  function encodeChallenge(name, wxp, week) {
    var raw = JSON.stringify({ n: String(name || 'صديق حكايات').slice(0, 24), x: +wxp || 0, w: week || weekId() });
    return btoa(unescape(encodeURIComponent(raw))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeChallenge(code) {
    try {
      var s = String(code || '').trim().split('#challenge=')[1] || String(code || '').trim();
      s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
      var o = JSON.parse(decodeURIComponent(escape(atob(s))));
      if (!o || typeof o.x !== 'number') return null;
      return { n: String(o.n || 'صديق').slice(0, 24), x: o.x, w: String(o.w || '') };
    } catch (e) { return null; }
  }
  function wordPool() {
    var pool = [], seen = {};
    function push(w, ar) { if (w && ar && !seen[w.toLowerCase()] && w.indexOf(' ') < 0) { seen[w.toLowerCase()] = 1; pool.push({ w: w, ar: ar }); } }
    /* أخطاء وكلمات محفوظة أولًا: دي الجلسة الشخصية */
    var mistakes = ls('hkMistakes', []) || ls('hk_mistakes', []);
    if (Array.isArray(mistakes)) mistakes.forEach(function (m) { if (m) push(m.w || m.word, m.ar || m.meaning); });
    var saved = ls('hkSavedWords', []) || ls('hk_saved', []);
    if (Array.isArray(saved)) saved.forEach(function (m) { if (m) push(m.w || m.word, m.ar || m.meaning); });
    var level = String(localStorage.getItem('hk_level_v1') || 'A1').toUpperCase();
    (window.STORIES || []).forEach(function (s) {
      if (s.level === level && s.key) s.key.forEach(function (k) { push(k.w, k.ar); });
    });
    if (pool.length < 12) (window.STORIES || []).forEach(function (s) { if (s.key) s.key.forEach(function (k) { push(k.w, k.ar); }); });
    return pool;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function makeQuestions(n) {
    var pool = shuffle(wordPool()); if (pool.length < 4) return [];
    return pool.slice(0, n).map(function (item) {
      var wrong = shuffle(pool.filter(function (x) { return x.ar !== item.ar; })).slice(0, 3);
      return { w: item.w, ar: item.ar, opts: shuffle([item.ar].concat(wrong.map(function (x) { return x.ar; }))) };
    });
  }
  function modal(html) {
    closeModal();
    var m = document.createElement('div'); m.id = 'hkRivalModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="sheet" dir="rtl">' + html + '</div>';
    m.addEventListener('click', function (e) { if (e.target === m) closeModal(); });
    document.body.appendChild(m); return m;
  }
  function closeModal() { var m = document.getElementById('hkRivalModal'); if (m) m.remove(); }
  var CHEERS = ['برافو! حكّاوي فخور بيك 🦊', 'صح! كلمة جديدة ثبتت ⭐', 'أيوه كده يا بطل! 🎉', 'ممتاز، كمّل! 🔥'];
  function runSession(title, n, bonus) {
    var qs = makeQuestions(n);
    if (!qs.length) { modal('<h3>الجلسة بتجهّز</h3><p>اقرا قصة الأول عشان نجمع كلماتك، وبعدين ارجع هنا.</p><button class="hkrival-btn" onclick="document.getElementById(\'hkRivalModal\').remove()">تمام</button>'); return; }
    var i = 0, score = 0;
    function show() {
      if (i >= qs.length) {
        var gained = score * 10 + (bonus || 0); addXp(gained);
        if (window.hkDelightStars) hkDelightStars();
        modal('<div style="text-align:center"><img src="brand/mascot-cheer.svg" alt="حكّاوي" width="110"><h3>' + esc(title) + ' خلصت! 🎉</h3>' +
          '<p>جاوبت صح على <b>' + score + ' من ' + qs.length + '</b> وكسبت <b>' + gained + ' XP</b>. الاستماع كان اختياري، وإنت اخترت طريقك.</p>' +
          '<button class="hkrival-btn" id="hkrDone">يلا نكمّل</button></div>');
        document.getElementById('hkrDone').onclick = function () { closeModal(); render(); };
        return;
      }
      var q = qs[i];
      var m = modal('<small>' + esc(title) + ' · سؤال ' + (i + 1) + ' من ' + qs.length + '</small>' +
        '<div class="hkrival-bar"><i style="width:' + Math.round(i / qs.length * 100) + '%"></i></div>' +
        '<div class="q">إيه معنى <span dir="ltr">' + esc(q.w) + '</span>؟</div>' +
        q.opts.map(function (o) { return '<button class="opt" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') +
        '<div id="hkrFeed"></div>');
      m.querySelectorAll('.opt').forEach(function (b) {
        b.onclick = function () {
          var ok = b.getAttribute('data-v') === q.ar;
          m.querySelectorAll('.opt').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-v') === q.ar) x.classList.add('good'); });
          if (ok) score++; else b.classList.add('bad');
          document.getElementById('hkrFeed').innerHTML = '<div class="feed ' + (ok ? 'good' : 'bad') + '">' +
            (ok ? CHEERS[Math.floor(Math.random() * CHEERS.length)] : 'قريبة! الصح: <b>' + esc(q.ar) + '</b> — الغلطة دي هترجعلك في جلسة ذكية جاية عشان تثبت.') +
            '<br><button class="hkrival-btn" id="hkrNext">' + (i + 1 === qs.length ? 'شوف النتيجة' : 'اللي بعده') + '</button></div>';
          document.getElementById('hkrNext').onclick = function () { i++; show(); };
        };
      });
    }
    show();
  }
  var PROMPTS = {
    A1: ['Talk about your family for one minute.', 'Describe your room.', 'What do you eat for breakfast?'],
    A2: ['Tell a story about your last weekend.', 'Describe your best friend.', 'What will you do tomorrow?'],
    B1: ['Talk about a problem you solved.', 'Describe a place you want to visit and why.', 'Tell a story with a surprise ending.'],
    B2: ['Argue for or against working from home.', 'Describe a decision that changed your life.', 'Explain a news story in your own words.'],
    C1: ['Discuss how technology changed friendship.', 'Summarize a book or film and critique it.', 'Talk about a value you would defend.'],
    C2: ['Explore an idea from two opposite sides.', 'Tell a story using irony.', 'Discuss what fluency really means.']
  };
  function freeTalk() {
    var level = String(localStorage.getItem('hk_level_v1') || 'A1').toUpperCase();
    var list = PROMPTS[level] || PROMPTS.A1;
    var p = list[Math.floor(Math.random() * list.length)];
    var m = modal('<h3>🎙️ محادثة حرة مع حكّاوي</h3><p>اتكلم بصوت عالي دقيقة واحدة عن الموضوع ده. مفيش تصحيح قاسي ولا درجات — بس طلاقة وثقة. الاستماع والتسجيل اختياريين.</p>' +
      '<div class="q" dir="ltr" style="text-align:left">' + esc(p) + '</div>' +
      '<button class="hkrival-btn" id="hkrTimer">ابدأ دقيقة</button> <button class="hkrival-btn alt" id="hkrTalkDone">خلصت الكلام</button><div id="hkrClock" style="font-size:28px;font-weight:900;text-align:center;margin:10px"></div>');
    var timer = null;
    document.getElementById('hkrTimer').onclick = function () {
      var left = 60, clock = document.getElementById('hkrClock');
      clearInterval(timer); clock.textContent = left + ' ثانية';
      timer = setInterval(function () { left--; clock.textContent = left > 0 ? left + ' ثانية' : 'برافو، دقيقة كاملة! 🎉'; if (left <= 0) clearInterval(timer); }, 1000);
    };
    document.getElementById('hkrTalkDone').onclick = function () { clearInterval(timer); addXp(15); closeModal(); render(); };
  }
  function friendLeague() {
    var w = ls('hk_rival_week', { id: weekId(), xp: 0 }); if (w.id !== weekId()) w = { id: weekId(), xp: 0 };
    var code = encodeChallenge('صديق حكايات', w.xp, w.id);
    var link = location.origin + location.pathname + '#challenge=' + code;
    var friend = ls('hk_rival_friend', null);
    var vs = friend ? '<p>منافسك: <b>' + esc(friend.n) + '</b> عنده <b>' + friend.x + ' XP</b> الأسبوع ده — وإنت عندك <b>' + w.xp + ' XP</b>. ' + (w.xp >= friend.x ? 'إنت متقدم! 🏆' : 'قربت، جلسة ذكية واحدة وتعدّيه! 🔥') + '</p>' : '<p>لسه مفيش منافس. ابعت رابط التحدي لصاحبك، وهو يبعتلك رابطه، وقارنوا من غير حساب ولا سيرفر.</p>';
    var m = modal('<h3>🏆 دوري الأصدقاء الأسبوعي</h3>' + vs +
      '<button class="hkrival-btn" id="hkrShare">شارك رابط تحديّك</button>' +
      '<input class="hkrival-input" id="hkrFriendCode" placeholder="الصق رابط تحدي صاحبك هنا" dir="ltr">' +
      '<button class="hkrival-btn alt" id="hkrImport">ضيف المنافس</button> <button class="hkrival-btn ghost" id="hkrClose">اقفل</button>');
    document.getElementById('hkrShare').onclick = function () {
      var txt = 'تحدي حكايات الأسبوعي 🦊 عندي ' + w.xp + ' XP، تقدر تعدّيني؟ ' + link;
      if (navigator.share) navigator.share({ title: 'تحدي حكايات', text: txt }).catch(function () {});
      else if (navigator.clipboard) { navigator.clipboard.writeText(txt); this.textContent = 'اتنسخ الرابط!'; }
    };
    document.getElementById('hkrImport').onclick = function () {
      var f = decodeChallenge(document.getElementById('hkrFriendCode').value);
      if (!f) { alert('الرابط ده مش مظبوط — اتأكد إنه رابط تحدي حكايات كامل.'); return; }
      set('hk_rival_friend', f); closeModal(); render();
    };
    document.getElementById('hkrClose').onclick = closeModal;
  }
  function render() {
    var host = document.querySelector('#s-path .pathwrap'); if (!host) return;
    var old = document.getElementById('hkRival'); if (old) old.remove();
    var badge = monthBadge();
    var done = 0; try { var d = ls('hkDone', {}); done = Object.keys(d).filter(function (k) { return d[k]; }).length; } catch (e) {}
    var fc = forecast(done, 3);
    var days = ls('hk_rival_days', {}), now = new Date(), dow = (now.getDay() + 6) % 7, weekHtml = '';
    var names = ['اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت', 'حد'];
    for (var i = 0; i < 7; i++) { var dt = new Date(now); dt.setDate(now.getDate() - dow + i); weekHtml += '<span class="' + (days[dayStr(dt)] ? 'on' : '') + '">' + names[i] + (days[dayStr(dt)] ? ' 🔥' : '') + '</span>'; }
    var box = document.createElement('section'); box.id = 'hkRival'; box.className = 'hkrival'; box.dir = 'rtl';
    box.innerHTML =
      '<div class="hkrival-card"><h3>🧠 جلستك الذكية — ٥ دقايق</h3><p>بنبنيها من أخطائك وكلماتك المحفوظة وكلمات مستواك، زي إصلاح الأخطاء عند الكبار، بس مجانًا ومن غير قلوب. عندك <b>' + xp() + ' XP</b>.</p>' +
      '<button class="hkrival-btn" data-a="smart">ابدأ الجلسة الذكية</button><button class="hkrival-btn alt" data-a="boss">⚔️ تحدي الأسبوع (١٠ أسئلة)</button></div>' +
      '<div class="hkrival-card"><h3>🏆 دوري الأصدقاء + شارة الشهر</h3><div class="hkrival-week">' + weekHtml + '</div>' +
      '<p>شارة الشهر: <b>' + badge.done + ' من ' + badge.goal + ' يوم تعلّم</b>. كل يوم تفتح وتتعلم بيقرّبك، ولو فاتك يوم مفيش عقاب.</p>' +
      '<div class="hkrival-bar"><i style="width:' + badge.pct + '%"></i></div>' +
      '<button class="hkrival-btn" data-a="league">تحدي صاحبك</button><button class="hkrival-btn ghost" data-a="talk">🎙️ محادثة حرة</button></div>' +
      '<div class="hkrival-card"><h3>🗺️ طريقك للمستوى الجاي</h3><p>' + (fc.left ? 'خلصت <b>' + done + '</b> قصة. لو كمّلت ٣ قصص في الأسبوع، فاضلك حوالي <b>' + fc.weeks + ' أسبوع</b> وتكون جاهز لاختبار المستوى الجاي وشهادته المجانية.' : 'إنت جاهز لاختبار نهاية المستوى وشهادتك المجانية! 🎓') + '</p></div>' +
      '<div class="hkrival-card"><h3>🦊 عيلة حكايات</h3><div class="hkrival-cast">' +
      '<figure><img src="brand/mascot-cheer.svg" alt="حكّاوي"><figcaption>حكّاوي</figcaption><small>بيشجعك في كل خطوة</small></figure>' +
      '<figure><img src="brand/mascot-think.svg" alt="حكّاوي بيفكر"><figcaption>حكّاوي المفكر</figcaption><small>بيسألك: تفتكر هيحصل إيه؟</small></figure>' +
      '<figure><img src="brand/mascot-levelup.svg" alt="حكّاوي بيحتفل"><figcaption>حكّاوي البطل</figcaption><small>بيحتفل بمستواك الجديد</small></figure>' +
      '<figure><img src="brand/mascot-sleep.svg" alt="حكّاوي نايم"><figcaption>حكّاوي النعسان</figcaption><small>بودكاست قبل النوم</small></figure>' +
      '</div></div>';
    var delight = document.getElementById('hkDelight');
    if (delight && delight.nextSibling) host.insertBefore(box, delight.nextSibling); else host.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'smart') runSession('جلستك الذكية', 8, 0);
      if (a === 'boss') runSession('تحدي الأسبوع', 10, 25);
      if (a === 'league') friendLeague();
      if (a === 'talk') freeTalk();
    });
  }
  function importFromHash() {
    if (location.hash.indexOf('#challenge=') === 0) {
      var f = decodeChallenge(location.hash);
      if (f) { set('hk_rival_friend', f); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
    }
  }
  function boot() { importFromHash(); render(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  new MutationObserver(function () { if (!document.getElementById('hkRival')) render(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.HKRival = { render: render, smart: function () { runSession('جلستك الذكية', 8, 0); }, league: friendLeague, talk: freeTalk,
    _test: { encodeChallenge: encodeChallenge, decodeChallenge: decodeChallenge, forecast: forecast, monthBadge: monthBadge, weekId: weekId } };
})();
