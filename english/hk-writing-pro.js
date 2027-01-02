/* حكايات · كتابة موجّهة بنماذج وقائمة مراجعة (Phase 3 + Phase 5)
   اكتب، راجع بنفسك بقائمة واضحة، وقارن بنموذج أصلي لمستواك وموضوعك —
   النموذج بيظهر بعد ما تكتب (أو بطلبك) عشان عينك تتعلم منه مش تنقله.
   الحفظ على جهازك بس، من غير حساب ولا دفع. */
(function () {
  'use strict';
  if (window.HKWritingPro) return;
  var PROMPTS = {
    A1: ['Write about your family. Who are they? What do they do?', 'Write about your day. What do you do in the morning?'],
    A2: ['Write about a trip you took. Where did you go? What happened?', 'Write about your best friend. How did you meet?'],
    B1: ['Write about a problem you solved. What was wrong, and how did you fix it?', 'Do you prefer living in a city or a village? Why?'],
    B2: ['Should students learn online or in classrooms? Give reasons for both sides.', 'Write about a decision that changed your life.'],
    C1: ['To what extent does technology improve education? Discuss.', 'Write a short story opening that creates suspense.'],
    C2: ['Critically evaluate the claim that stories teach language better than rules.', 'Write an opinion piece on the future of reading.']
  };
  /* نماذج أصلية لكل مستوى وموضوع (نفس ترتيب PROMPTS) + ليه النموذج كويس */
  var MODELS = {
    A1: [
      'My family is small. I live with my mother, my father, and my sister. My mother is a teacher. She works in a school near our house. My father works in a shop. My sister is a student. She likes books and music. In the evening, we eat dinner together and talk about our day. I love my family.',
      'I get up at six in the morning. First, I wash my face and drink some water. Then I eat breakfast with my family. I like bread, cheese, and tea. After breakfast, I go to work by bus. The bus is slow, but I listen to English stories on my phone. My morning is simple, but it is a good start.'
    ],
    A2: [
      'Last year, I travelled to Alexandria with my cousins. We went by train early in the morning, and we arrived before lunch. First, we walked by the sea and ate fish in a small restaurant. Then we visited the library, which was bigger than I expected. In the evening, it rained, so we drank tea and watched the waves. It was a short trip, but I still remember the smell of the sea.',
      'My best friend is called Omar. We met at school when we were twelve years old. On the first day, I lost my bag, and Omar helped me look for it. After that, we sat together in every class. He is funny and kind, and he always listens when I have a problem. Now we live in different cities, but we talk every week.'
    ],
    B1: [
      'Last winter, the water pipe in our kitchen broke at night. The floor was wet, and my mother was worried because we could not cook or wash. First, I turned off the main water tap so the problem would not get worse. Then I called a plumber, but he said he could only come in the morning. While we waited, we put towels on the floor and filled two bottles from our neighbour. The next day, the plumber fixed the pipe in an hour. I learned that staying calm and doing the first small step makes a big problem easier.',
      'I prefer living in a city, although I understand why some people love village life. In a city, I can find work, hospitals, and good schools without travelling far. There are also libraries, cinemas, and people from many places, so life never feels boring. However, cities are noisy and expensive, and the air is not always clean. A village is quieter and the people know each other well. For me, the chances in a city are more important, but I still visit my grandmother\u2019s village whenever I need peace.'
    ],
    B2: [
      'Whether students should learn online or in classrooms depends on what they need most. Online learning is flexible: a student who works during the day can study at night, and lessons can be replayed until they are clear. It also removes travel costs, which matters for families with little money. On the other hand, classrooms give students direct feedback, discussion, and the discipline of a fixed timetable. Many learners lose motivation when they study alone for months. In my view, the strongest system mixes both: core teaching face to face, supported by online practice. That way, students keep human contact without losing flexibility.',
      'Three years ago, I made a decision that quietly changed my life: I stopped waiting for the perfect moment to learn English and started with fifteen minutes a day. At first, progress felt embarrassingly slow. I forgot words, and I was afraid to speak. But because the step was small, I rarely skipped a day. After a year, I could read short stories without a dictionary. That gave me confidence to apply for a better job, which I got. The lesson was not really about English. A small decision, repeated daily, can move a whole life.'
    ],
    C1: [
      'Technology has unquestionably widened access to education, yet its benefits are neither automatic nor evenly shared. Recorded lessons allow a student in a remote village to hear the same explanation as one in the capital, and adaptive exercises can target a learner\u2019s exact weaknesses in a way a single teacher, facing forty pupils, rarely can. However, access to a screen is not the same as access to learning. Without guidance, many students skim, multitask, and mistake familiarity for understanding. Moreover, platforms designed to maximise engagement may reward speed over reflection. Technology therefore improves education to the extent that it is subordinated to clear goals and human feedback; treated as a substitute for teaching, it merely digitises old weaknesses.',
      'The letter arrived on the morning of her wedding, in an envelope with no stamp and her childhood nickname written in green ink. Nour stared at it while the hairdresser pinned the last flower into her hair. Nobody alive still called her that name. From the next room came music, laughter, and her mother calling that the photographer had arrived. Nour slipped the envelope into her shoe, where it pressed against her foot with every step, and smiled for the first photograph. Whatever it said, it had waited twenty years. It could wait until she decided whether the past deserved an answer.'
    ],
    C2: [
      'The claim that stories teach language better than rules contains an important truth, but stated absolutely it misleads. Narrative supplies what isolated rules cannot: words embedded in motive, emotion, and consequence, so that a phrase is remembered because it mattered to someone. Graded stories also deliver the sheer volume of comprehensible input that fluency requires, and they do so without the fatigue that drills induce. Yet exposure alone leaves gaps. Learners may comprehend a conditional for years without noticing its form, and fossilised errors can survive extensive reading. Rules, judiciously timed, act as a lens: they make visible what input has already made familiar. The strongest position is therefore not stories instead of rules, but stories first and rules in their service \u2014 narrative providing the experience, explicit knowledge refining it.',
      'Reading is not dying; it is being renegotiated. The printed book survived radio, cinema, and television because it offers something none of them can: a private pace, in which the reader supplies the voices and may pause over a single sentence for as long as it deserves. What has changed is the competition for the first five minutes. A phone promises novelty without effort, whereas a story asks for trust before it pays its rewards. The future of reading will belong to forms that honour both realities \u2014 short, serialised, beautifully designed texts that lower the threshold of beginning without lowering the ceiling of what reading can do. People have not lost the appetite for stories. They have lost patience with friction, and that is a problem design can solve.'
    ]
  };
  var MODEL_NOTES = {
    A1: 'لاحظ: جمل قصيرة وواضحة، كل جملة فكرة واحدة، وكلمات ربط بسيطة (and / then / after).',
    A2: 'لاحظ: ترتيب زمني واضح (first / then / in the evening) وماضي بسيط ثابت طول الحكاية.',
    B1: 'لاحظ: مشكلة ← خطوات الحل ← درس في الآخر، وروابط سبب ونتيجة (because / so / while).',
    B2: 'لاحظ: وجهتين نظر بأمثلة، وبعدين رأي واضح في الآخر من غير ما يلغي الطرف التاني.',
    C1: 'لاحظ: حجة متوازنة بتنازلات (yet / however / moreover) وخاتمة بتحكم مش بتكرر المقدمة.',
    C2: 'لاحظ: موقف دقيق من أول سطر، تفنيد للاعتراض، ولغة نقدية هادية من غير مبالغة.'
  };
  var TARGET_WORDS = { A1: 50, A2: 70, B1: 100, B2: 110, C1: 120, C2: 140 };
  /* قائمة مراجعة عربية: أساسية لكل المستويات + بند خاص بالمستوى */
  var CHECKS = [
    'بدأت بجملة واضحة بتقول الفكرة الرئيسية؟',
    'كل فقرة فيها فكرة واحدة وروابط (because / but / then / however)؟',
    'راجعت زمن الأفعال واتفاق الفاعل والفعل؟',
    'استخدمت 3 كلمات جديدة من قصصك؟',
    'قريتها بصوت عالٍ وصلّحت اللي وقف في بُقك؟'
  ];
  var LEVEL_CHECKS = {
    A1: 'كل جملة بدأت بحرف كبير وخلصت بنقطة؟',
    A2: 'الأحداث اللي فاتت كلها في الماضي (went / was / ate)؟',
    B1: 'استخدمت رابطين على الأقل من (although / while / so that)؟',
    B2: 'عرضت وجهة النظر التانية بإنصاف قبل رأيك؟',
    C1: 'فيه جملة معقدة واحدة على الأقل (which / despite / not only)؟',
    C2: 'كل ادعاء وراه سبب أو مثال، ومفيش تعميم من غير دليل؟'
  };
  function checksFor(lv) { return CHECKS.concat(LEVEL_CHECKS[lv] ? [LEVEL_CHECKS[lv]] : []); }
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function level(){ try{var l=localStorage.getItem('hk_level_v1');if(PROMPTS[l])return l;l=localStorage.getItem('hkLevel');return PROMPTS[l]?l:'A2';}catch(e){return 'A2';} } /* Phase8 QA: التالف مش بيحجب القديم */
  function open(lv, idx) {
    lv = PROMPTS[lv] ? lv : (PROMPTS[level()] ? level() : 'A2');
    var prompts = PROMPTS[lv];
    idx = (typeof idx === 'number' && idx === Math.floor(idx) && prompts[idx]) ? idx
      : Math.floor(Math.random()*prompts.length);
    var prompt = prompts[idx];
    var model = (MODELS[lv] || [])[idx] || '';
    var checks = checksFor(lv);
    var target = TARGET_WORDS[lv] || 80;
    close();
    var saved = '';
    try {
      /* المسودة القديمة العامة للمستوى تخص أول موضوع بس،
         عشان متتلوثش في موضوع تاني وتتخزن فوقه */
      saved = localStorage.getItem('hkWriting_'+lv+'_'+idx) ||
              (idx === 0 ? localStorage.getItem('hkWriting_'+lv) : '') || '';
    } catch(e){}
    var el = document.createElement('div'); el.id='hkWriting';
    el.innerHTML = '<div class="hkw-card" dir="rtl" role="dialog" aria-modal="true" aria-label="كتابة موجهة">' +
      '<h3>✍️ اكتب بنفسك <span class="hkw-lv">'+esc(lv)+'</span></h3>' +
      '<p class="hkw-prompt" dir="ltr">'+esc(prompt)+'</p>' +
      '<p class="hkw-goal">🎯 هدفك حوالي '+target+' كلمة — الجودة أهم من العدد، اكتب براحتك.</p>' +
      '<textarea id="hkwText" dir="ltr" rows="8" aria-label="اكتب هنا بالإنجليزي" placeholder="Write here...">'+esc(saved)+'</textarea>' +
      '<div class="hkw-meta"><span id="hkwCount">0 كلمة</span><span id="hkwSaved"></span></div>' +
      '<h4>🦊 راجع زي المحترفين</h4>' +
      checks.map(function(c,i){return '<label class="hkw-check"><input type="checkbox" data-i="'+i+'"> '+esc(c)+'</label>';}).join('') +
      '<div id="hkwPraise" class="hkw-praise" aria-live="polite" aria-atomic="true"></div>' +
      '<div id="hkwModelBox"></div>' +
      '<button class="hkw-btn teal" id="hkwModel">👀 قارن بنموذج '+esc(lv)+'</button>' +
      '<button class="hkw-btn" id="hkwNew">موضوع تاني</button>' +
      '<button class="hkw-btn alt" id="hkwClose">اقفل</button></div>';
    var st=document.createElement('style'); st.id='hkwCSS';
    st.textContent='#hkWriting{position:fixed;inset:0;z-index:1300;background:rgba(24,32,38,.72);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}' +
      '.hkw-card{background:#FFF8EF;color:#22303A;border-radius:24px;max-width:560px;width:100%;padding:20px;box-sizing:border-box}' +
      'body.hk-night .hkw-card{background:#1D2A31;color:#FFF8EF}' +
      '.hkw-lv{background:#0B7C7C;color:#fff;border-radius:999px;padding:2px 10px;font-size:13px}' +
      '.hkw-prompt{background:#fff;border:2px solid #F3E2CC;border-radius:14px;padding:12px;font-weight:800;text-align:left}' +
      'body.hk-night .hkw-prompt{background:#24363F}' +
      '.hkw-goal{color:#5A6B73;font-weight:800;margin:8px 2px}' +
      '#hkwText{overflow-wrap:break-word;width:100%;border:2px solid #F3E2CC;border-radius:14px;padding:12px;font-size:17px;line-height:1.7;box-sizing:border-box}' +
      '.hkw-meta{display:flex;justify-content:space-between;color:#5A6B73;font-weight:800;margin:6px 2px}' +
      '.hkw-check{display:block;background:#fff;border:2px solid #F3E2CC;border-radius:12px;padding:10px 12px;margin:7px 0;font-weight:700;cursor:pointer}' +
      'body.hk-night .hkw-check{background:#24363F}' +
      '.hkw-praise{font-weight:900;color:#0B7C7C;min-height:24px;margin:8px 0}' +
      '.hkw-model{background:#EAF7F5;border:2px solid #0FA3A3;border-radius:14px;padding:14px;margin:10px 0;line-height:1.9}' +
      'body.hk-night .hkw-model{background:#173A3A}' +
      '.hkw-model .en{text-align:left;font-size:16.5px}' +
      '.hkw-model .note{color:#0B7C7C;font-weight:800;margin-top:8px}' +
      '.hkw-btn{background:#F77F36;color:#22303A;border:0;border-bottom:4px solid #D95F1E;border-radius:12px;padding:11px 18px;font-weight:900;cursor:pointer;margin:4px 2px;font:inherit}' +
      '.hkw-btn.teal{background:#0FA3A3;border-bottom-color:#0B7C7C}' +
      '.hkw-btn.alt{background:#22303A;color:#FFF8EF;border-bottom-color:#10181D}' /* Phase8: كان النص بنفس لون الخلفية */;
    if(!document.getElementById('hkwCSS')) document.head.appendChild(st);
    document.body.appendChild(el);
    var ta=document.getElementById('hkwText');
    function wordCount(){ return ta.value.trim()?ta.value.trim().split(/\s+/).length:0; }
    function count(save){ var n=wordCount();
      document.getElementById('hkwCount').textContent=n+' كلمة من حوالي '+target+
        (n>=target?' ✓ وصلت للهدف':'');
      if(save===false) return; /* الفتح لوحده مش بيخزن/ينسخ مسودة */
      try{localStorage.setItem('hkWriting_'+lv+'_'+idx,ta.value);
        document.getElementById('hkwSaved').textContent='اتحفظ على جهازك ✓';}
      catch(e){ var sv=document.getElementById('hkwSaved');
        if(sv) sv.textContent='⚠️ مساحة الجهاز مليانة — كتابتك مش بتتحفظ دلوقتي، انسخها أو فضّي مساحة'; } }
    ta.addEventListener('input',function(){count();}); count(false);
    el.querySelectorAll('.hkw-check input').forEach(function(cb){
      cb.addEventListener('change',function(){
        var done=el.querySelectorAll('.hkw-check input:checked').length;
        document.getElementById('hkwPraise').textContent =
          done===checks.length ? '🎉 مراجعة كاملة! كده الكتابة بقت أقوى. حكّاوي فخور بيك 🦊' :
          done>=3 ? 'قربت تخلص المراجعة، كمّل يا بطل 💪' : '';
      });
    });
    var modelShown=false;
    document.getElementById('hkwModel').onclick=function(){
      var box=document.getElementById('hkwModelBox');
      if(modelShown){ box.innerHTML=''; modelShown=false; this.textContent='👀 قارن بنموذج '+lv; return; }
      var warn = wordCount()<20 ?
        '<p class="note">🦊 نصيحة حكّاوي: اكتب محاولتك الأول ولو قصيرة، وبعدين قارن — التعلم في المقارنة مش في النقل.</p>' : '';
      box.innerHTML='<div class="hkw-model"><b>نموذج '+esc(lv)+' — نفس الموضوع:</b>'+warn+
        '<p class="en" dir="ltr">'+esc(model)+'</p>'+
        '<p class="note">'+esc(MODEL_NOTES[lv]||'')+'</p>'+
        '<p class="note">دلوقتي ارجع لكتابتك: إيه جملة واحدة تقدر تحسّنها من النموذج؟</p></div>';
      modelShown=true; this.textContent='🙈 اخفي النموذج';
    };
    document.getElementById('hkwNew').onclick=function(){ open(lv,(idx+1)%prompts.length); };
    document.getElementById('hkwClose').onclick=close;
    el.addEventListener('click',function(e){ if(e.target===el) close(); });
    if (window.HKA11Y) HKA11Y.trap(el, { close: close, initial: '#hkwText' }); /* Phase8 a11y */
    ta.focus();
  }
  function close(){ var el=document.getElementById('hkWriting'); if(window.HKA11Y && el) HKA11Y.release(el); if(el) el.remove(); }
  window.HKWritingPro={open:open,close:close,prompts:PROMPTS,models:MODELS,
    modelNotes:MODEL_NOTES,checks:CHECKS,levelChecks:LEVEL_CHECKS,
    checksFor:checksFor,targetWords:TARGET_WORDS};
})();
