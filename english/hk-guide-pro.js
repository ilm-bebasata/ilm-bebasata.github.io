/* حكايات · دليل المتعلم بصوت حكّاوي 🦊 (Phase 6)
   شرح عربي دافي لكل ميزة في سطر أو سطرين + أسئلة شائعة + شهادة.
   الزرار بيظهر تحت «جلسة النهاردة» و«مهام النهاردة» في الرئيسية،
   بنفس نمط hk-quests. مجاني، أوفلاين، من غير حساب — زي التطبيق كله. */
(function () {
  'use strict';
  if (window.HKGuidePro) return;
  function $(id) { return document.getElementById(id); }

  var CSS =
    '#hkGuideEntry{margin:14px 0}' +
    '#hkGuideEntry button{width:100%;min-height:56px;border:2px solid #F3E2CC;border-bottom:5px solid #0B7C7C;' +
    'background:#0B7C7C;color:#fff;border-radius:20px;padding:14px 18px;font-weight:900;font-size:17px;cursor:pointer;text-align:right}' +
    '#hkGuideEntry button small{display:block;font-weight:700;font-size:13px;opacity:.92;margin-top:3px}' +
    '#hkGuide{position:fixed;inset:0;z-index:1250;background:rgba(24,32,38,.72);display:flex;align-items:flex-end;justify-content:center}' +
    '#hkGuide .hkg-sheet{background:#FFF8EF;color:#22303A;width:100%;max-width:680px;max-height:92vh;overflow-y:auto;' +
    'border-radius:26px 26px 0 0;padding:20px 18px calc(22px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}' +
    '#hkGuide .hkg-head{display:flex;gap:12px;align-items:center}' +
    '#hkGuide .hkg-head img{width:72px;height:72px;flex:0 0 auto}' +
    '#hkGuide h2{margin:0 0 4px;font-size:23px}#hkGuide h3{margin:22px 0 8px;font-size:18px;color:#0B7C7C}' +
    '#hkGuide .hkg-intro{margin:0;line-height:1.9;color:#43555F}' +
    '#hkGuide .hkg-close{margin-inline-start:auto;min-width:48px;min-height:48px;border:2px solid #E3CDB2;background:#fff;' +
    'color:#22303A;border-radius:14px;font-size:19px;font-weight:900;cursor:pointer;flex:0 0 auto}' +
    '#hkGuide .hkg-feat{display:flex;gap:12px;background:#fff;border:2px solid #F3E2CC;border-radius:16px;padding:12px 14px;margin:8px 0}' +
    '#hkGuide .hkg-ic{font-size:24px;flex:0 0 auto;line-height:1.4}' +
    '#hkGuide .hkg-feat b{display:block;margin-bottom:2px}' +
    '#hkGuide .hkg-feat p{margin:0;line-height:1.85;color:#43555F;font-size:15px}' +
    '#hkGuide details{background:#fff;border:2px solid #F3E2CC;border-radius:16px;margin:8px 0}' +
    '#hkGuide summary{min-height:48px;display:flex;align-items:center;padding:10px 14px;font-weight:900;cursor:pointer;list-style:none}' +
    '#hkGuide summary::-webkit-details-marker{display:none}' +
    '#hkGuide details p{margin:0;padding:0 14px 14px;line-height:1.9;color:#43555F}' +
    '#hkGuide .hkg-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}' +
    '#hkGuide .hkg-actions button{min-height:48px;border:0;border-bottom:4px solid #0B7C7C;background:#0FA3A3;color:#fff;' +
    'border-radius:14px;padding:11px 16px;font-weight:900;cursor:pointer;font-size:15px}' +
    '#hkGuide .hkg-actions button.alt{background:#F77F36;color:#22303A;border-bottom-color:#D95F1E}' +
    '#hkGuide button:focus-visible,#hkGuide summary:focus-visible{outline:3px solid #0A7A7A;outline-offset:2px}' +
    'html[data-theme="night"] #hkGuide .hkg-sheet,html[data-theme="forest"] #hkGuide .hkg-sheet,' +
    'body.hk-night #hkGuide .hkg-sheet,body.hkp-night #hkGuide .hkg-sheet{background:#1D2A31;color:#FFF8EF}' +
    'html[data-theme="night"] #hkGuide .hkg-feat,html[data-theme="forest"] #hkGuide .hkg-feat,' +
    'body.hk-night #hkGuide .hkg-feat,body.hkp-night #hkGuide .hkg-feat,' +
    'html[data-theme="night"] #hkGuide details,html[data-theme="forest"] #hkGuide details,' +
    'body.hk-night #hkGuide details,body.hkp-night #hkGuide details{background:#24363F;border-color:#33454F}' +
    'html[data-theme="night"] #hkGuide .hkg-intro,html[data-theme="forest"] #hkGuide .hkg-intro,' +
    'body.hk-night #hkGuide .hkg-intro,body.hkp-night #hkGuide .hkg-intro,' +
    'html[data-theme="night"] #hkGuide .hkg-feat p,html[data-theme="forest"] #hkGuide .hkg-feat p,' +
    'body.hk-night #hkGuide .hkg-feat p,body.hkp-night #hkGuide .hkg-feat p,' +
    'html[data-theme="night"] #hkGuide details p,html[data-theme="forest"] #hkGuide details p,' +
    'body.hk-night #hkGuide details p,body.hkp-night #hkGuide details p{color:#C7D6DB}' +
    'html[data-theme="night"] #hkGuide h3,html[data-theme="forest"] #hkGuide h3,' +
    'body.hk-night #hkGuide h3,body.hkp-night #hkGuide h3{color:#7FD8D2}' +
    'html[data-theme="night"] #hkGuide .hkg-close,html[data-theme="forest"] #hkGuide .hkg-close,' +
    'body.hk-night #hkGuide .hkg-close,body.hkp-night #hkGuide .hkg-close{background:#24363F;color:#FFF8EF;border-color:#3A4A52}' +
    'html[data-theme="night"] #hkGuideEntry button,html[data-theme="forest"] #hkGuideEntry button,' +
    'body.hk-night #hkGuideEntry button,body.hkp-night #hkGuideEntry button{border-color:#33454F;border-bottom-color:#0B7C7C}' +
    '@media (min-width:700px){#hkGuide{align-items:center;padding:18px}#hkGuide .hkg-sheet{border-radius:26px}}';
  var st = document.createElement('style');
  st.id = 'hkGuideCSS'; st.textContent = CSS;
  document.head.appendChild(st);

  /* كل ميزة: أيقونة + عنوان + سطر أو سطرين بصوت حكّاوي */
  var FEATURES = [
    ['📚', 'القصص المتدرجة', 'افتح قصة من مستواك واقرا فصل فصل، الصورة والكلمات الجديدة هيساعدوك تفهم من السياق. مش لازم تفهم كل كلمة، افهم الحكاية الأول.'],
    ['👆', 'دوس على أي كلمة', 'دوس على أي كلمة في القصة تسمع نطقها وتشوف معناها بالعربي، وتقدر تحفظها عشان تراجعها بعدين.'],
    ['🌐', 'زرار الترجمة', 'زرار «الترجمة» في القارئ بيظهر ويخفي الترجمة العربية لكل جملة. جرّب تقرا الأول من غيرها، وبعدين اتأكد.'],
    ['🎧', 'اسمع بس (من غير نص)', 'وضع الاستماع بيخفي النص ويخلي ودنك تشتغل، مع أزرار تشغيل والجملة اللي فاتت واللي بعدها تحت. السرعة بتتظبط على مستواك لوحدها، ودوس عليها لو عايز تغيّرها.'],
    ['✏️', 'تمارين بعد كل قصة', '٨ أنواع تمارين من كلمات قصتك نفسها: مفردات واستماع وإملاء وترتيب كلمات ومطابقة وكتابة. من غير قلوب ولا وقت يخلص، غلط براحتك واتعلم.'],
    ['🔁', 'قائمة أخطائي', 'أي تمرين تغلط فيه بيتحفظ ويرجعلك في «أخطائي المستحقة» الجلسة اللي بعدها، لحد ما يثبت. دي أسرع طريقة تصلّح نقط ضعفك.'],
    ['🎭', 'مثّل محادثة', 'مشاهد من الحياة اليومية (كافيه، دكتور، مقابلة…) اختار ردك والشخصية ترد عليك بصوتها. هتلاقيها في «مهام النهاردة».'],
    ['🎤', 'اتكلم وقلّد', 'اسمع الجملة وبعدين انطقها وراها، وهنلوّن لك كل كلمة قلتها صح. وضع التقليد (shadowing) بيخليك تسمع وتقلّد وتقارن، جملة ورا جملة.'],
    ['📐', 'قواعد بالعربي', 'بطاقات قواعد مشروحة بالعربي وبأمثلة مسموعة وفحص صغير، مربوطة بمستواك وبقصصك. قاعدة واحدة في المرة تكفي.'],
    ['✍️', 'اكتب بنفسك', 'موضوعات كتابة لكل مستوى، كتابتك بتتحفظ على جهازك تلقائيًا، وفيه قائمة مراجعة وإجابة نموذجية تظهر بعد ما تخلص.'],
    ['🧭', 'اختبار تحديد المستوى', 'من «جلسة النهاردة» في الرئيسية: أسئلة بتتظبط على إجاباتك وتقولك مستواك الحقيقي وتبدأ منين. فيه اختيار «مش عارف» فمتخمّنش.'],
    ['🃏', 'فلاش كاردز ومراجعة', 'الكلمات اللي حفظتها بترجعلك في وقتها قبل ما تنساها، من زرار «راجع كلماتك» في جلسة النهاردة. خمس دقايق مراجعة تعمل فرق كبير.'],
    ['🎯', 'مهام النهاردة', '٣ مهام صغيرة كل يوم: اقرا، راجع، العب مطابقة. من غير ضغط أيام متتالية ولا عقاب لو فوّت يوم، أنا هنا أشجعك بس.'],
    ['🎧', 'بودكاست حكايات', 'حلقات استماع اختيارية من قصصنا نفسها، حسب مستواك وبسرعته، مع نص وترجمة ومؤقّت نوم. الاستماع مش شرط عشان تكمّل مستواك أبدًا — هو متعة إضافية لو حابب. هتلاقيه في «مهام النهاردة».'],
    ['🏅', 'شهادة مستواك', 'شهادة حلوة بمستواك وعدد قصصك تقدر تطبعها أو تحفظها PDF مجانًا، من زرار «شهادة مستواي» في مهام النهاردة أو من تحت هنا.']
  ];
  var FAQ = [
    ['بجد مجاني؟', 'بجد. كل القصص والتمارين والشهادة مجانية بالكامل — القصص بتتفتح مستوى مستوى مع تقدمك — من غير إعلانات ولا قلوب ولا طاقة تخلص وتوقفك.'],
    ['بيشتغل أوفلاين؟', 'أيوه. افتحه مرة واحدة والنت شغال عشان ينزّل ملفاته، وبعد كده اقرا وراجع من غير نت. صوت كل قصة بيتنزّل أول مرة تفتحها، وبعدها بيشتغل أوفلاين.'],
    ['يعني إيه مستوى A1 لحد C2؟', 'دي مستويات عالمية لتعلم اللغات: A1 بداية خالص، A2 أساسي، B1 متوسط تقدر تتصرف، B2 فوق المتوسط، وC1 وC2 متقدم جدًا. مستوى كل قصة عندنا متقاس بمدقق، مش مكتوب وخلاص.'],
    ['لازم أعمل حساب؟', 'لأ خالص، الحساب اختياري لغرف الشات بس. تقدمك وكلماتك محفوظين على جهازك، وتقدر تنزّل نسخة احتياطية من «جلسة النهاردة» لو هتغيّر موبايلك.'],
    ['الصوت سريع أو بطيء عليّا؟', 'السرعة بتتظبط على مستوى القصة لوحدها (A1 أهدى حاجة وC2 أسرع حاجة). دوس على زر السرعة في القارئ تغيّرها، واختيارك بيتحفظ لكل مستوى لوحده.'],
    ['الصوت مش شغال عندي؟', 'بعض المتصفحات مفيهاش نطق صوتي، ساعتها التظليل هيمشي على الكلمات بالتوقيت عشان تقرا معاه. جرّب متصفح تاني أو حدّث متصفحك وغالبًا هيشتغل.']
  ];

  var lastFocus = null;
  function close() {
    var el = $('hkGuide');
    if (window.HKA11Y && el) HKA11Y.release(el);
    if (el) el.remove();
    document.removeEventListener('keydown', onKey);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  function onKey(e) { if (e.key === 'Escape') close(); }

  /* أزرار «جرّب دلوقتي»: بتظهر بس لو الميزة موجودة فعلًا */
  function actionsHTML() {
    var a = [];
    if (window.HKRoleplay) a.push(['role', '🎭 مثّل محادثة', '']);
    if (window.HKSpeaking) a.push(['speak', '🎤 اتكلم وقلّد', 'alt']);
    if (window.HKGrammarPro) a.push(['gram', '📐 قواعد بالعربي', '']);
    if (window.HKWritingPro) a.push(['write', '✍️ اكتب بنفسك', 'alt']);
    if ($('hkpPlace')) a.push(['place', '🧭 اختبار المستوى', '']);
    a.push(['cert', '🏅 شهادتي القابلة للطباعة', 'alt']);
    return '<div class="hkg-actions">' + a.map(function (x) {
      return '<button type="button" data-hkg="' + x[0] + '"' + (x[2] ? ' class="' + x[2] + '"' : '') + '>' + x[1] + '</button>';
    }).join('') + '</div>';
  }
  function runAction(kind) {
    close();
    if (kind === 'role' && window.HKRoleplay) HKRoleplay.open();
    else if (kind === 'speak' && window.HKSpeaking) HKSpeaking.open();
    else if (kind === 'gram' && window.HKGrammarPro) HKGrammarPro.open();
    else if (kind === 'write' && window.HKWritingPro) HKWritingPro.open();
    else if (kind === 'place' && $('hkpPlace')) $('hkpPlace').click();
    else if (kind === 'cert') {
      /* الشهادة الأصلية من hk-quests، ولو مش محمّلة دوس زرارها في المهام */
      if (window.HKQuests && HKQuests.certificate) HKQuests.certificate();
      else if ($('hkqCert')) $('hkqCert').click();
      else if (typeof toast === 'function') toast('افتح «مهام النهاردة» في الرئيسية وهتلاقي زرار الشهادة 🏅');
    }
  }

  function open() {
    close();
    lastFocus = document.activeElement;
    var el = document.createElement('div');
    el.id = 'hkGuide'; el.dir = 'rtl';
    el.innerHTML =
      '<div class="hkg-sheet" role="dialog" aria-modal="true" aria-label="دليل حكّاوي لاستخدام حكايات">' +
      '<div class="hkg-head">' +
      '<img src="brand/mascot-welcome.svg" alt="حكّاوي" onerror="this.src=\'mascot/fox-happy.svg\'">' +
      '<div><h2>أهلاً بيك، أنا حكّاوي 🦊</h2>' +
      '<p class="hkg-intro">هوريك كل حاجة في حكايات بتشتغل إزاي، في دقيقة واحدة. ' +
      'القاعدة الذهبية: قصة صغيرة كل يوم أحسن من مجهود كبير مرة واحدة.</p></div>' +
      '<button type="button" class="hkg-close" id="hkGuideClose" aria-label="اقفل الدليل">✕</button>' +
      '</div>' +
      '<h3>إزاي تستفيد من كل ميزة؟</h3>' +
      FEATURES.map(function (f) {
        return '<div class="hkg-feat"><span class="hkg-ic" aria-hidden="true">' + f[0] + '</span>' +
          '<div><b>' + f[1] + '</b><p>' + f[2] + '</p></div></div>';
      }).join('') +
      '<h3>جرّب دلوقتي</h3>' + actionsHTML() +
      '<h3>أسئلة بتتسأل كتير</h3>' +
      FAQ.map(function (q) {
        return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>';
      }).join('') +
      '<p class="hkg-intro" style="margin-top:18px">يلا بينا نكمل الحكاية؟ أنا متحمس أشوفك بتتقدم، حكاية ورا حكاية 🦊📚</p>' +
      '</div>';
    document.body.appendChild(el);
    el.addEventListener('click', function (e) { if (e.target === el) close(); });
    $('hkGuideClose').onclick = close;
    el.querySelectorAll('[data-hkg]').forEach(function (b) {
      b.onclick = function () { runAction(b.getAttribute('data-hkg')); };
    });
    document.addEventListener('keydown', onKey);
    var c = $('hkGuideClose');
    if (c && c.focus) c.focus();
    /* Phase8 a11y: حبس تركيز (Escape/رجوع التركيز كانوا موجودين) */
    if (window.HKA11Y) HKA11Y.trap(el, { close: close });
  }

  /* الزرار في الرئيسية: تحت مهام النهاردة لو موجودة، وإلا تحت جلسة النهاردة */
  function render() {
    var anchor = $('hkQuests') || $('hkpSession');
    if (!anchor || !anchor.parentNode) return;
    var entry = $('hkGuideEntry');
    if (!entry) {
      entry = document.createElement('div');
      entry.id = 'hkGuideEntry'; entry.dir = 'rtl';
      entry.innerHTML = '<button type="button" id="hkGuideBtn">🦊 دليل حكّاوي — إزاي أستفيد من حكايات؟' +
        '<small>كل ميزة في سطرين: قصص، استماع، نطق، قواعد، شهادة…</small></button>';
    }
    if (entry.previousElementSibling !== anchor) {
      anchor.parentNode.insertBefore(entry, anchor.nextSibling);
    }
    var btn = $('hkGuideBtn');
    if (btn && !btn.__hkg) { btn.__hkg = 1; btn.onclick = open; }
  }
  render();
  /* جلسة/مهام النهاردة ممكن يظهروا بعدنا أو يترتبوا من جديد */
  setInterval(render, 1500);

  window.HKGuidePro = { open: open, close: close, render: render };
})();
