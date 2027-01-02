/* حكايات · hk-exit-test.js · Phase 7 — اختبار نهاية المستوى + الشهادة
   12 سؤالًا أصليًا لكل مستوى A1–C2 (3 مفردات + 3 قواعد + 3 قراءة + 3 استماع)،
   بنفس أنماط hk-placement-pro (بنك I()، خلط اختيارات، شرح عربي لكل سؤال)،
   والاستماع بسرعة المستوى من hk-voice (A1 0.78× … C2 1.10×).
   النجاح من 9/12، وإعادة الاختبار متاحة دايمًا من غير أي عقاب.
   عند النجاح بيفتح زر الشهادة القابلة للطباعة الموجودة أصلًا:
   HKQuests.certificate(level) من hk-quests.js (الوسيط جاهز لليوم اللي
   الشهادة تقبل فيه مستوى صريح — حاليًا بتقرأ مستوى اختبار تحديد المستوى،
   ولو hk-quests مش محمّل بنطبع شهادة بديلة بنفس الشكل والمستوى الصح).
   ملحوظة: hk-level-exam.js موجود (اختبار مستوى 20 سؤال من قصص المستوى
   وبيفتح المستوى اللي بعده) — ده اختبار خروج قصير مربوط بالشهادة، مكمّل له.
   ES5 · مستقل · localStorage بس (hk_exit_test_v1) · window.HKExitTest */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window
    : (typeof globalThis !== 'undefined' ? globalThis : this);
  if (root.HKExitTest && root.HKExitTest.__v >= 1) { return; }

  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var LVAR = { A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط', B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان' };
  var SKILLS = ['vocab', 'grammar', 'reading', 'listening'];
  var SKILL_AR = { vocab: 'المفردات', grammar: 'القواعد', reading: 'القراءة', listening: 'الاستماع' };
  var TOTAL = 12, PASS = 9; /* 75% */
  var K = 'hk_exit_test_v1';
  var RATES = { A1: 0.78, A2: 0.85, B1: 0.92, B2: 1.0, C1: 1.05, C2: 1.1 };

  function I(level, skill, q, options, answer, why, say) {
    var it = { level: level, skill: skill, q: q, options: options, answer: answer, why: why };
    if (say) { it.say = say; }
    return it;
  }

  /* بنك الأسئلة — أصلي بالكامل لهذا الملف. مواضع الإجابة الصحيحة متوازنة
     في كل مستوى (كل موضع 3 مرات من 12)، والواجهة بتخلط الاختيارات كمان. */
  var BANK = [
    /* ================= A1 ================= */
    I('A1', 'vocab', 'The opposite of "big" is ___.', ['small', 'hot', 'fast', 'happy'], 0, 'عكس big (كبير) هو small (صغير).'),
    I('A1', 'vocab', 'I drink ___ every morning.', ['bread', 'water', 'a book', 'a chair'], 1, 'بنشرّب مية: water.'),
    I('A1', 'vocab', 'The sky is ___.', ['green', 'red', 'blue', 'black'], 2, 'لون السما أزرق: blue.'),
    I('A1', 'grammar', 'She ___ a teacher.', ['am', 'are', 'be', 'is'], 3, 'مع she بنستخدم is.'),
    I('A1', 'grammar', 'They ___ football on Friday.', ['play', 'plays', 'playing', 'played yesterday'], 0, 'مع they الفعل من غير s: play.'),
    I('A1', 'grammar', 'I have ___ apple.', ['a', 'an', 'the red', 'some apples'], 1, 'apple بتبدأ بصوت متحرك فبنقول an.'),
    I('A1', 'reading', 'Mona has a small white cat. At night, the cat sleeps under her bed.\nWhere does the cat sleep?', ['on the chair', 'in the kitchen', 'under the bed', 'near the door'], 2, 'النص بيقول: sleeps under her bed.'),
    I('A1', 'reading', 'Omar leaves home at seven. He goes to school by bus every day.\nHow does Omar go to school?', ['by car', 'on foot', 'by train', 'by bus'], 3, 'النص بيقول: by bus.'),
    I('A1', 'reading', 'Sara likes apples very much. She eats two apples every day.\nHow many apples does Sara eat every day?', ['two', 'one', 'three', 'ten'], 0, 'النص بيقول: two apples every day.'),
    I('A1', 'listening', 'Where is the book?', ['under the chair', 'on the table', 'in the bag', 'near the window'], 1, 'سمعنا: The book is on the table.', 'The book is on the table.'),
    I('A1', 'listening', 'What does the speaker want?', ['some water', 'a cup of tea', 'some bread', 'an apple'], 2, 'سمعنا: I want some bread.', 'I am hungry. I want some bread.'),
    I('A1', 'listening', 'How old is Adam?', ['nine', 'eleven', 'twelve', 'ten'], 3, 'سمعنا: I am ten years old.', 'My name is Adam. I am ten years old.'),

    /* ================= A2 ================= */
    I('A2', 'vocab', 'The opposite of "cheap" is ___.', ['expensive', 'easy', 'empty', 'early'], 0, 'عكس cheap (رخيص) هو expensive (غالي).'),
    I('A2', 'vocab', 'You buy medicine at a ___.', ['bakery', 'pharmacy', 'library', 'station'], 1, 'الدواء من الصيدلية: pharmacy.'),
    I('A2', 'vocab', 'She did not sleep last night, so she is very ___ today.', ['hungry', 'ready', 'tired', 'quiet'], 2, 'ما نامتش فهي تعبانة: tired.'),
    I('A2', 'grammar', 'Yesterday we ___ to the market and bought bread.', ['go', 'goes', 'going', 'went'], 3, 'ماضي go هو went، وyesterday بتأكد الماضي.'),
    I('A2', 'grammar', 'My sister is ___ than me.', ['taller', 'tall', 'tallest', 'more tall'], 0, 'المقارنة بصفة قصيرة + er: taller.'),
    I('A2', 'grammar', 'I have lived in this town ___ 2020.', ['for', 'since', 'from to', 'until yesterday'], 1, 'مع نقطة بداية محددة (2020) بنستخدم since.'),
    I('A2', 'reading', 'The train was late, so Hany missed the first lesson. He explained everything to his teacher, and she was not angry.\nWhy was the teacher not angry?', ['Hany was early', 'The lesson was easy', 'Hany explained what happened', 'The train was fast'], 2, 'النص بيقول إنه شرح كل حاجة للمدرّسة.'),
    I('A2', 'reading', 'Nour usually walks to work, but today it is raining hard. She is taking a taxi instead.\nWhy is Nour taking a taxi today?', ['Her car is broken', 'She is late for a party', 'The road is closed', 'It is raining hard'], 3, 'النص بيقول: today it is raining hard.'),
    I('A2', 'reading', 'Dear Layla, I arrived in Alexandria on Monday. The sea is beautiful, and I swim every morning before breakfast.\nWhen does the writer swim?', ['before breakfast', 'after dinner', 'at night', 'on Monday only'], 0, 'النص بيقول: swim every morning before breakfast.'),
    I('A2', 'listening', 'When does the meeting start?', ['at three o’clock', 'at half past three', 'at four o’clock', 'at half past four'], 1, 'سمعنا: half past three يعني 3:30.', 'Please remember: the meeting starts at half past three.'),
    I('A2', 'listening', 'What should you do at the bank?', ['turn right', 'stop and wait', 'turn left', 'cross the street'], 2, 'سمعنا: Turn left at the bank.', 'Go straight, turn left at the bank, then walk for two minutes.'),
    I('A2', 'listening', 'Who is the red bag for?', ['the speaker’s sister', 'the speaker', 'a friend', 'the speaker’s mother'], 3, 'سمعنا: a red bag for my mother.', 'I bought a red bag for my mother yesterday.'),

    /* ================= B1 ================= */
    I('B1', 'vocab', '"We had to postpone the trip" means we had to ___ it.', ['delay', 'cancel forever', 'enjoy', 'prepare'], 0, 'postpone يعني نأجّل: delay.'),
    I('B1', 'vocab', 'He gave up smoking last year. He ___ smoking.', ['started', 'stopped', 'enjoyed', 'tried'], 1, 'give up يعني يبطّل/يستسلم عن عادة: stopped.'),
    I('B1', 'vocab', 'The price includes breakfast, so breakfast is ___ the price.', ['cheaper than', 'separate from', 'part of', 'instead of'], 2, 'includes يعني شامل: الفطار جزء من السعر.'),
    I('B1', 'grammar', 'If it rains tomorrow, we ___ at home.', ['stay yesterday', 'would stayed', 'stays', 'will stay'], 3, 'شرط مستقبل محتمل: If + present, will + verb.'),
    I('B1', 'grammar', 'The report ___ yesterday by the manager.', ['was written', 'wrote', 'is write', 'has write'], 0, 'مبني للمجهول في الماضي: was written.'),
    I('B1', 'grammar', 'She asked me where I ___.', ['live now yesterday', 'lived', 'lives', 'living'], 1, 'في الكلام المنقول بنرجع زمن لورا: lived.'),
    I('B1', 'reading', 'When the library announced it would close on Fridays, students complained. The library listened and decided to open on Friday mornings instead.\nWhat happened in the end?', ['The library closed every day', 'Students stopped coming', 'The library opened on Friday mornings', 'Nobody complained'], 2, 'النص بيقول إن المكتبة قررت تفتح صباح الجمعة بدل القفل.'),
    I('B1', 'reading', 'Karim used to hate running. Then a friend invited him to a short morning run, and now he runs three times a week and feels stronger.\nHow did Karim change?', ['He runs less than before', 'He still hates running', 'He stopped exercising', 'He now enjoys regular running'], 3, 'كان بيكره الجري ودلوقتي بيجري 3 مرات أسبوعيًا.'),
    I('B1', 'reading', 'The new bridge will take two years to build. While it is being built, drivers must use the old road, which is often crowded.\nWhat problem will drivers have during the building?', ['The old road is often crowded', 'The bridge is too short', 'There are no drivers', 'The river is dry'], 0, 'النص بيقول الطريق القديم غالبًا زحمة.'),
    I('B1', 'listening', 'What is the announcement about?', ['a new book', 'the library closing early on Friday', 'a school trip', 'free coffee'], 1, 'سمعنا إن المكتبة هتقفل بدري يوم الجمعة.', 'Attention, please. The library will close at four o’clock this Friday instead of eight.'),
    I('B1', 'listening', 'Why is the woman calling?', ['to book a hotel', 'to order food', 'to change her dentist appointment', 'to ask for a job'], 2, 'هي بتتصل عشان تغيّر معاد الدكتور.', 'Hello, this is Dina. I am calling to move my dentist appointment from Tuesday to Thursday, please.'),
    I('B1', 'listening', 'What should you take with you?', ['sunglasses', 'a warm coat', 'a camera', 'an umbrella'], 3, 'المطر متوقع بعد الضهر فخد شمسية.', 'It will be sunny in the morning, but heavy rain is expected in the afternoon, so take an umbrella.'),

    /* ================= B2 ================= */
    I('B2', 'vocab', 'She was reluctant to speak in public, so she ___ before agreeing.', ['hesitated', 'rushed', 'celebrated', 'insisted'], 0, 'reluctant يعني متردد/مش عايز: فترددت قبل ما توافق.'),
    I('B2', 'vocab', 'There has been a significant increase in prices. The increase is ___.', ['tiny', 'important and noticeable', 'temporary only', 'secret'], 1, 'significant يعني ملحوظ ومهم.'),
    I('B2', 'vocab', 'With all that practice, he is bound to succeed. He is ___ to succeed.', ['unlikely', 'afraid', 'certain', 'refusing'], 2, 'bound to يعني أكيد هيحصل: certain.'),
    I('B2', 'grammar', 'By the time we arrived, the film ___.', ['starts', 'will start', 'is start', 'had already started'], 3, 'حدث خلص قبل حدث ماضي: past perfect — had started.'),
    I('B2', 'grammar', 'I’d rather you ___ smoke in here.', ['didn’t', 'don’t yesterday', 'not to', 'won’t to'], 0, 'would rather + فاعل + ماضي بسيط: didn’t smoke.'),
    I('B2', 'grammar', 'Hardly ___ down when the phone rang.', ['I had sat', 'had I sat', 'I sit', 'did I sat'], 1, 'بعد Hardly في أول الجملة بنقلب الفاعل والفعل المساعد.'),
    I('B2', 'reading', 'Working from home saves commuting time, yet some employees miss the quick conversations that solve small problems before they grow. The company therefore keeps two office days a week.\nWhy does the company keep two office days?', ['To increase commuting', 'Because home internet is banned', 'To preserve useful informal communication', 'Because nobody works at home'], 2, 'النص بيربط أيام المكتب بالمحادثات السريعة اللي بتحل المشاكل الصغيرة.'),
    I('B2', 'reading', 'The old lighthouse had guided ships for a century. When its lamp finally failed, the town repaired it within a week — not because ships still needed it, but because the town needed it.\nWhat does the last sentence suggest?', ['Ships still depended on the lamp', 'The repair was too expensive', 'The lamp could not be fixed', 'The lighthouse mattered to the town’s identity'], 3, 'البلد احتاجته لذاته/هويتها مش للسفن.'),
    I('B2', 'reading', 'Refunds are available within 30 days, provided the item is unused and accompanied by the receipt. Sale items, however, cannot be returned.\nWhich item can be refunded?', ['An unused full-price item with its receipt, after 10 days', 'A sale item with its receipt', 'A used item after 5 days', 'An unused item after 60 days'], 0, 'الشروط: خلال 30 يوم + غير مستخدم + إيصال + مش تخفيضات.'),
    I('B2', 'listening', 'What is the speaker’s main point?', ['Sleep is a waste of time', 'Regular sleep improves memory and learning', 'Students should study all night', 'Coffee replaces sleep'], 1, 'النقطة الأساسية: النوم المنتظم بيحسّن الذاكرة والتعلم.', 'Research shows that students who sleep regularly remember new vocabulary far better than those who study all night.'),
    I('B2', 'listening', 'What does the man imply?', ['The report is finished', 'He loves extra work', 'The deadline may be difficult to meet', 'The meeting is cancelled'], 2, 'بيقول لو البيانات وصلت الجمعة بالكاد يلحقوا الاثنين — الموعد صعب.', 'If the data arrives on Friday, we might just meet Monday’s deadline — but it will be tight.'),
    I('B2', 'listening', 'What must visitors do first?', ['buy a ticket online', 'leave their bags outside', 'take photographs', 'register at the front desk'], 3, 'أول خطوة: التسجيل في الاستقبال.', 'Before entering the laboratory, all visitors must register at the front desk and wear a badge.'),

    /* ================= C1 ================= */
    I('C1', 'vocab', 'A meticulous editor checks every detail. She is ___.', ['extremely careful', 'rather careless', 'very fast', 'easily bored'], 0, 'meticulous يعني دقيق جدًا في التفاصيل.'),
    I('C1', 'vocab', 'Constant criticism can undermine a child’s confidence. It can ___ it.', ['strengthen', 'weaken gradually', 'measure', 'hide'], 1, 'undermine يعني يضعف تدريجيًا من الأساس.'),
    I('C1', 'vocab', 'Water is a scarce resource in the desert. It is ___.', ['plentiful', 'polluted', 'in short supply', 'expensive to store'], 2, 'scarce يعني نادر/قليل: in short supply.'),
    I('C1', 'grammar', '___ the bad weather, the outdoor concert went ahead.', ['Because', 'Unless', 'Although of', 'Despite'], 3, 'Despite + اسم/عبارة اسمية: Despite the bad weather.'),
    I('C1', 'grammar', 'She suggested that he ___ earlier to avoid the traffic.', ['leave', 'leaves yesterday', 'left already', 'leaving'], 0, 'بعد suggest that بنستخدم صيغة المصدر (subjunctive): leave.'),
    I('C1', 'grammar', 'Not until midnight ___ return home.', ['he did', 'did he', 'he does yesterday', 'returned he'], 1, 'بعد Not until في أول الجملة بيحصل قلب: did he return.'),
    I('C1', 'reading', 'The novel’s narrator insists he remembers everything, yet his dates contradict each other and he quietly revises earlier claims. The reader is meant to trust the story, but not entirely the storyteller.\nWhat technique is the author using?', ['A perfectly reliable narrator', 'Direct address to the reader', 'An unreliable narrator', 'A story told backwards'], 2, 'راوي بيتناقض وبيعدّل كلامه = unreliable narrator.'),
    I('C1', 'reading', 'Cities that planted trees along their hottest streets recorded lower afternoon temperatures within five years, though the effect was modest where buildings already provided shade.\nWhere was the effect of the trees smallest?', ['On the hottest streets', 'In newer cities', 'After five years', 'Where buildings already gave shade'], 3, 'النص بيقول التأثير كان متواضع حيث المباني بتوفر ضل أصلًا.'),
    I('C1', 'reading', 'He praised the proposal warmly, then spent twenty minutes explaining why each part of it would fail. His colleagues left unsure whether they had been encouraged or warned.\nWhat best describes his speech?', ['Ambiguous — praise mixed with detailed objections', 'Purely supportive', 'Brief and decisive', 'Entirely about the budget'], 0, 'مدح دافئ وبعده اعتراضات مفصلة = رسالة ملتبسة.'),
    I('C1', 'listening', 'What is the interviewee’s attitude to remote work?', ['She rejects it completely', 'She values it but misses spontaneous collaboration', 'She has never tried it', 'She wants it banned'], 1, 'بتقدّره لكن وحشها التعاون العفوي.', 'I love the focus remote work gives me, though I do miss those unplanned conversations that used to spark ideas.'),
    I('C1', 'listening', 'According to the lecture, why do languages borrow words?', ['Because speakers are lazy', 'Because grammar requires it', 'To name new objects and ideas', 'To sound fashionable only'], 2, 'السبب المذكور: تسمية أشياء وأفكار جديدة.', 'Languages borrow words chiefly when a new object or idea arrives without a name of its own.'),
    I('C1', 'listening', 'What does the woman imply about the plan?', ['It is perfect', 'It has already succeeded', 'It needs no budget', 'It sounds good but may fail in practice'], 3, 'بتقول يبدو رائع على الورق — تلميح إنه عمليًا ممكن يفشل.', 'It sounds wonderful on paper. Whether it survives contact with reality is another question.'),

    /* ================= C2 ================= */
    I('C2', 'vocab', 'Fame can be ephemeral. It may be ___.', ['short-lived', 'well deserved', 'dangerous', 'inherited'], 0, 'ephemeral يعني زائل/قصير العمر.'),
    I('C2', 'vocab', 'Two witnesses corroborated her account. They ___ it.', ['contradicted', 'confirmed with evidence', 'ignored', 'exaggerated'], 1, 'corroborate يعني يؤكد بدليل.'),
    I('C2', 'vocab', 'His candid remark surprised everyone. It was ___.', ['rude and false', 'carefully rehearsed', 'frank and honest', 'barely audible'], 2, 'candid يعني صريح وصادق.'),
    I('C2', 'grammar', 'Had she known about the delay, she ___ differently.', ['will act', 'acts', 'would act yesterday', 'would have acted'], 3, 'شرط ماضي مستحيل: Had she known… would have acted.'),
    I('C2', 'grammar', 'Little ___ he realize how much the decision would cost him.', ['did', 'does yesterday', 'had do', 'was'], 0, 'بعد Little في أول الجملة قلب: Little did he realize.'),
    I('C2', 'grammar', 'The committee insisted that the report ___ published in full.', ['is', 'be', 'was yesterday', 'been'], 1, 'بعد insist that بنستخدم صيغة المصدر (subjunctive): be published.'),
    I('C2', 'reading', 'The memoir presents its author as a reluctant hero, yet every chapter ends with applause. Whether this is vanity or simply the shape memory gives a life, the reader must decide.\nWhat question does the passage raise?', ['Whether the events happened at all', 'Whether the book was published', 'Whether the self-portrait is vanity or how memory works', 'Whether heroes exist'], 2, 'النص بيطرح: غرور ولا طبيعة الذاكرة؟'),
    I('C2', 'reading', 'To call the policy a failure because it did not solve everything is to mistake a partial remedy for a broken promise. It reduced the problem; it never claimed to abolish it.\nWhat is the writer arguing?', ['The policy solved everything', 'The policy was a broken promise', 'Partial remedies are useless', 'Judging the policy as a total failure is unfair'], 3, 'الكاتب بيدافع: قللت المشكلة ولم تدّعِ إلغاءها.'),
    I('C2', 'reading', 'Her prose is deceptively plain: short sentences, common words — and yet each paragraph lands like a verdict. Simplicity, here, is not the absence of craft but its disguise.\nWhat does the writer praise?', ['The length of the sentences', 'The use of rare words', 'The absence of paragraphs', 'Craft hidden behind apparent simplicity'], 3, 'الإشادة بالحرفة المتخفية وراء بساطة ظاهرية.'),
    I('C2', 'listening', 'How does the speaker feel about the new exhibition?', ['Bored', 'Impressed but with reservations', 'Angry', 'Indifferent'], 1, 'معجب لكن عنده تحفظات على ترتيب الأعمال.', 'The paintings themselves are superb; it is the cramped hanging that lets the exhibition down.'),
    I('C2', 'listening', 'What does "the ball is in your court" mean here?', ['It is your turn to act', 'You have lost the game', 'You must buy a ball', 'The meeting is outside'], 0, 'تعبير اصطلاحي: الدور عليك تتصرف.', 'We have made our offer, so now the ball is in your court.'),
    I('C2', 'listening', 'What conclusion does the lecturer draw?', ['Evidence is irrelevant', 'The theory is certainly false', 'More data is needed before judging', 'The experiment should stop'], 2, 'الخلاصة: محتاجين بيانات أكتر قبل الحكم.', 'The results are intriguing but inconclusive; until larger samples are tested, judgement must wait.')
  ];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function bankFor(level) {
    return BANK.filter(function (it) { return it.level === level; });
  }
  /* ترتيب العرض: خلط المهارات بالتناوب (مش 3 مفردات ورا بعض) + خلط اختيارات */
  function buildTest(level, rand) {
    rand = rand || Math.random;
    var bySkill = {};
    SKILLS.forEach(function (s) {
      bySkill[s] = bankFor(level).filter(function (it) { return it.skill === s; });
    });
    var items = [], round;
    for (round = 0; round < 3; round++) {
      SKILLS.forEach(function (s) { if (bySkill[s][round]) { items.push(bySkill[s][round]); } });
    }
    return items.map(function (it) {
      var order = it.options.map(function (_, i) { return i; });
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(rand() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t;
      }
      return {
        level: it.level, skill: it.skill, q: it.q, say: it.say || null, why: it.why,
        options: order.map(function (i) { return it.options[i]; }),
        answer: order.indexOf(it.answer)
      };
    });
  }
  /* الاستماع اختياري: تخطيه (pick = -1) بيخرجه من المقام ومن حد النجاح،
     والشهادة بتتاخد من غيره. النجاح 75% من اللي اتجاوب فعلًا. */
  function scoreTest(items, picks) {
    var bySkill = {}, correct = 0, answered = 0, skippedListening = 0;
    SKILLS.forEach(function (s) { bySkill[s] = { ok: 0, total: 0, skipped: 0 }; });
    items.forEach(function (it, i) {
      var skipped = it.skill === 'listening' && (picks[i] == null || picks[i] < 0);
      if (skipped) { skippedListening++; bySkill[it.skill].skipped++; return; }
      answered++;
      bySkill[it.skill].total++;
      if (picks[i] === it.answer) { correct++; bySkill[it.skill].ok++; }
    });
    var need = Math.ceil(answered * 0.75);
    return {
      correct: correct, total: answered, answered: answered,
      skippedListening: skippedListening, need: need, bySkill: bySkill,
      passed: answered > 0 && correct >= need
    };
  }

  /* ---------- التخزين ---------- */
  function loadAll() {
    try {
      var v = JSON.parse(localStorage.getItem(K) || 'null');
      return (v && typeof v === 'object' && !Array.isArray(v)) ? v : {};
    } catch (e) { return {}; }
  }
  function saveResult(level, result) {
    var all = loadAll();
    var prev = (all[level] && typeof all[level] === 'object' && !Array.isArray(all[level]))
      ? all[level] : {};
    /* Phase8 QA: شكل قديم (أرقام نصية/أفضل أكبر من الكلي/نجاح نصي) بيتنضف،
       ورجوع الساعة مش بيرجّع تاريخ آخر محاولة، وامتلاء التخزين بيتحذّر بصدق */
    var total = Math.max(1, Math.floor(Number(result.total)) || TOTAL);
    var correct = Math.min(total, Math.max(0, Math.floor(Number(result.correct)) || 0));
    var prevBest = Math.min(total, Math.max(0, Math.floor(Number(prev.best)) || 0));
    var nowIso = new Date().toISOString();
    var prevAt = (typeof prev.at === 'string' && prev.at > nowIso) ? prev.at : nowIso;
    all[level] = {
      best: Math.max(prevBest, correct),
      last: correct, total: total,
      passed: prev.passed === true || (Number(prev.total) >= TOTAL && prevBest >= PASS) || !!result.passed,
      attempts: Math.max(0, Math.floor(Number(prev.attempts)) || 0) + 1,
      at: prevAt
    };
    var saved = true;
    try { localStorage.setItem(K, JSON.stringify(all)); }
    catch (e) {
      saved = false;
      if (typeof root.toast === 'function') {
        root.toast('مساحة الجهاز مليانة — نتيجة الاختبار مش هتتحفظ، فضّي شوية وجرّب تاني');
      }
    }
    var out = {}; for (var k in all[level]) { out[k] = all[level][k]; }
    out.saved = saved;
    return out;
  }
  function curLevel() {
    try {
      /* Phase8 QA: قيمة جديدة تالفة مش بتحجب القديمة السليمة */
      var l = localStorage.getItem('hk_level_v1');
      if (LEVELS.indexOf(l) >= 0) { return l; }
      l = localStorage.getItem('hkLevel');
      if (LEVELS.indexOf(l) >= 0) { return l; }
    } catch (e) {}
    return 'A1';
  }

  /* ---------- الصوت بسرعة المستوى (hk-voice) ---------- */
  function rateFor(level) {
    try {
      if (root.HKVoice && typeof root.HKVoice.rateFor === 'function') {
        var r = root.HKVoice.rateFor(level);
        if (r > 0) { return r; }
      }
      if (root.HKVoice && root.HKVoice.LEVEL_RATE && root.HKVoice.LEVEL_RATE[level]) {
        return root.HKVoice.LEVEL_RATE[level];
      }
    } catch (e) {}
    return RATES[level] || 0.9;
  }
  function speakSay(text, level, slow) {
    var rate = rateFor(level) * (slow ? 0.65 : 1);
    var accent = 'en-US';
    try { accent = localStorage.getItem('hkAccent') || 'en-US'; } catch (e) {}
    if (typeof root.speak === 'function') { root.speak(text, accent, rate); return true; }
    try {
      if (!root.speechSynthesis || !root.SpeechSynthesisUtterance) { return false; }
      root.speechSynthesis.cancel();
      var u = new root.SpeechSynthesisUtterance(text);
      u.lang = accent; u.rate = rate;
      if (root.HKVoice && root.HKVoice.best) { u.voice = root.HKVoice.best(accent); }
      root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  /* ---------- الشهادة ---------- */
  function openCertificate(level) {
    if (root.HKQuests && typeof root.HKQuests.certificate === 'function') {
      root.HKQuests.certificate(level); /* الوسيط جاهز؛ الحالي بيتجاهله */
      return 'hk-quests';
    }
    /* بديل لو hk-quests مش محمّل: نفس شكل الشهادة وبالمستوى الصح */
    var name = '';
    try {
      var n = JSON.parse(localStorage.getItem('hkLearnerName') || '""');
      if (typeof n === 'string') { name = n; }
    } catch (e) {}
    var w = (typeof window !== 'undefined') ? window.open('', '_blank') : null;
    if (!w) {
      if (typeof root.toast === 'function') { root.toast('المتصفح منع نافذة الشهادة — اسمح بالنوافذ المنبثقة وجرّب تاني 🦊'); }
      return null;
    }
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<title>شهادة حكايات</title><style>@media print{@page{size:A4;margin:12mm}' +
      'body{background:#fff!important;min-height:auto!important}button{display:none!important}}</style></head>' +
      '<body style="font-family:sans-serif;background:#FFF8EF;display:flex;align-items:center;' +
      'justify-content:center;min-height:100vh;margin:0">' +
      '<div style="border:6px solid #0FA3A3;border-radius:28px;padding:44px 54px;text-align:center;' +
      'background:#fff;max-width:640px"><div style="font-size:56px">🦊</div>' +
      '<h1 style="color:#C24E12;margin:6px">شهادة حكايات</h1>' +
      '<p style="font-size:19px;line-height:2">نشهد إن <b>' + esc(name || 'بطل حكايات') +
      '</b> عدّى اختبار نهاية مستوى <b>' + esc(level) + '</b> (' + esc(LVAR[level] || '') + ')' +
      '<br>اتعلم إنجليزي… حكاية ورا حكاية</p>' +
      '<p style="color:#5A6B73">' + new Date().toLocaleDateString('ar-EG') +
      ' · حكايات — مجاني بالكامل</p>' +
      '<button onclick="print()" style="background:#F77F36;color:#22303A;border:0;border-radius:12px;' +
      'padding:12px 26px;font-weight:900;cursor:pointer;min-height:48px">اطبع / احفظ PDF</button>' +
      '</div></body></html>');
    w.document.close();
    return 'fallback';
  }

  /* ---------- الواجهة ---------- */
  var CSS =
    '#hkExitTest{position:fixed;inset:0;z-index:1260;background:rgba(24,32,38,.72);' +
    'display:flex;align-items:flex-end;justify-content:center}' +
    '#hkExitTest .hket-sheet{background:var(--ds-bg,#FFF8EF);color:var(--ds-ink,#22303A);' +
    'width:100%;max-width:680px;max-height:94vh;overflow-y:auto;border-radius:26px 26px 0 0;' +
    'padding:20px 18px calc(22px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}' +
    '#hkExitTest h2{margin:0 0 4px;font-size:23px}' +
    '#hkExitTest .hket-sub{margin:0 0 12px;line-height:1.9;color:var(--ds-ink-2,#43555F)}' +
    '#hkExitTest .hket-head{display:flex;gap:12px;align-items:flex-start}' +
    '#hkExitTest .hket-x{margin-inline-start:auto;min-width:48px;min-height:48px;' +
    'border:2px solid var(--ds-border,#E3CDB2);background:var(--ds-raised,#fff);color:inherit;' +
    'border-radius:14px;font-size:19px;font-weight:900;cursor:pointer;flex:0 0 auto}' +
    '#hkExitTest .hket-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}' +
    '#hkExitTest .hket-chip{min-height:48px;min-width:56px;padding:10px 16px;border-radius:999px;' +
    'border:2px solid var(--ds-border,#F0E2D0);background:var(--ds-raised,#fff);color:inherit;' +
    'font-weight:900;font-size:16px;cursor:pointer}' +
    '#hkExitTest .hket-chip.on{background:#0FA3A3;border-color:#0B7C7C;color:#fff}' +
    '#hkExitTest .hket-main{width:100%;min-height:56px;border:0;border-bottom:5px solid #C24E12;' +
    'background:#F77F36;color:#fff;border-radius:18px;padding:14px 18px;font-weight:900;' +
    'font-size:18px;cursor:pointer;margin:8px 0}' +
    '#hkExitTest .hket-alt{width:100%;min-height:52px;border:0;border-bottom:4px solid #0B7C7C;' +
    'background:#0FA3A3;color:#fff;border-radius:16px;padding:12px 18px;font-weight:900;' +
    'font-size:16.5px;cursor:pointer;margin:6px 0}' +
    '#hkExitTest .hket-ghost{width:100%;min-height:52px;border:2px solid var(--ds-border,#E3CDB2);' +
    'background:var(--ds-raised,#fff);color:inherit;border-radius:16px;padding:12px 18px;' +
    'font-weight:900;font-size:16px;cursor:pointer;margin:6px 0}' +
    '#hkExitTest .hket-bar{height:12px;border-radius:999px;background:var(--ds-border,#F0E2D0);' +
    'overflow:hidden;margin:10px 0}' +
    '#hkExitTest .hket-bar i{display:block;height:100%;background:#0FA3A3;border-radius:999px;' +
    'transition:width .25s}' +
    '#hkExitTest .hket-meta{font-weight:800;color:var(--ds-ink-2,#43555F);margin-bottom:8px}' +
    '#hkExitTest .hket-q{direction:ltr;text-align:left;font-size:18.5px;line-height:1.75;' +
    'white-space:pre-line;overflow-wrap:break-word;margin:10px 0}' +
    '#hkExitTest .hket-opt{display:block;width:100%;min-height:54px;text-align:left;direction:ltr;' +
    'background:var(--ds-raised,#fff);color:inherit;border:2px solid var(--ds-border,#F0E2D0);' +
    'border-bottom-width:4px;border-radius:14px;padding:12px 16px;margin:8px 0;' +
    'font-weight:800;font-size:16.5px;cursor:pointer;overflow-wrap:break-word}' +
    '#hkExitTest .hket-opt.ok{border-color:#23A55B;background:#E4F6E9}' +
    '#hkExitTest .hket-opt.bad{border-color:#E58A8A;background:#FDECEC}' +
    '#hkExitTest .hket-fb{line-height:1.95;border-radius:14px;padding:12px 14px;margin:12px 0;' +
    'background:#EAF7F5;border:2px solid #BFE6E2}' +
    '#hkExitTest .hket-fb.bad{background:#FFF3E4;border-color:#F3D9B8}' +
    '#hkExitTest .hket-skills{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}' +
    '#hkExitTest .hket-skill{background:var(--ds-raised,#fff);border:2px solid var(--ds-border,#F0E2D0);' +
    'border-radius:14px;padding:10px 14px;font-weight:800}' +
    'body.hk-night #hkExitTest .hket-sheet,body.hkp-night #hkExitTest .hket-sheet' +
    '{background:#1D2A31;color:#FFF8EF}' +
    'body.hk-night #hkExitTest .hket-opt,body.hkp-night #hkExitTest .hket-opt,' +
    'body.hk-night #hkExitTest .hket-chip,body.hkp-night #hkExitTest .hket-chip,' +
    'body.hk-night #hkExitTest .hket-skill,body.hkp-night #hkExitTest .hket-skill,' +
    'body.hk-night #hkExitTest .hket-ghost,body.hkp-night #hkExitTest .hket-ghost,' +
    'body.hk-night #hkExitTest .hket-x,body.hkp-night #hkExitTest .hket-x' +
    '{background:#24363F;color:#FFF8EF;border-color:#3A4A52}' +
    'body.hk-night #hkExitTest .hket-opt.ok,body.hkp-night #hkExitTest .hket-opt.ok{background:#173A26}' +
    'body.hk-night #hkExitTest .hket-opt.bad,body.hkp-night #hkExitTest .hket-opt.bad{background:#3A2020}' +
    'body.hk-night #hkExitTest .hket-fb,body.hkp-night #hkExitTest .hket-fb' +
    '{background:#17333A;border-color:#24525B}';

  var rootEl = null, session = null;

  function injectCss() {
    if (typeof document === 'undefined' || document.getElementById('hket-css')) { return; }
    var st = document.createElement('style');
    st.id = 'hket-css'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  function close() {
    try { if (root.speechSynthesis) { root.speechSynthesis.cancel(); } } catch (e) {}
    if (typeof window !== 'undefined' && window.HKA11Y && rootEl) { HKA11Y.release(rootEl); }
    if (rootEl) { rootEl.remove(); rootEl = null; }
    session = null;
  }
  function sheet(inner) {
    rootEl.innerHTML = '<div class="hket-sheet" role="dialog" aria-modal="true" aria-label="اختبار نهاية المستوى">' +
      inner + '</div>';
    var x = rootEl.querySelector('.hket-x');
    if (x) { x.onclick = close; }
  }
  function headHtml(title, sub) {
    return '<div class="hket-head"><div><h2>' + title + '</h2>' +
      '<p class="hket-sub">' + sub + '</p></div>' +
      '<button type="button" class="hket-x" aria-label="إغلاق">✕</button></div>';
  }

  function viewIntro(level) {
    var all = loadAll(), saved = all[level];
    var chips = LEVELS.map(function (l) {
      var mark = all[l] && all[l].passed ? ' 🏅' : '';
      return '<button type="button" class="hket-chip' + (l === level ? ' on' : '') +
        '" data-lv="' + l + '" aria-pressed="' + (l === level) + '">' + l + mark + '</button>';
    }).join('');
    sheet(
      headHtml('🏁 اختبار نهاية المستوى',
        '12 سؤالًا قصيرًا: مفردات وقواعد وقراءة، واستماع اختياري تقدر تتخطاه. النجاح 75% من اللي تجاوبه — والشهادة بتتاخد من غير استماع. ولو ما عدّيتش المرة دي، عادي جدًا: راجع وارجع وقت ما تحب، مفيش قلوب ولا عقاب 🦊') +
      '<div class="hket-row" role="group" aria-label="المستوى">' + chips + '</div>' +
      (saved
        ? '<p class="hket-sub">آخر نتيجة في ' + esc(level) + ': <b>' + saved.last + '/' + saved.total +
          '</b> · الأفضل: <b>' + saved.best + '/' + saved.total + '</b>' +
          (saved.passed ? ' · عدّيت المستوى ده 🏅' : '') + '</p>'
        : '<p class="hket-sub">مستوى ' + esc(level) + ' (' + esc(LVAR[level]) +
          ') — جاهز تثبت لنفسك إنك خلصته؟</p>') +
      '<button type="button" class="hket-main" data-start="1">ابدأ اختبار ' + esc(level) + '</button>' +
      (saved && saved.passed
        ? '<button type="button" class="hket-alt" data-cert="1">🏅 شهادة مستوى ' + esc(level) +
          ' — اطبع / احفظ PDF</button>' : '')
    );
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-lv]'), function (b) {
      b.onclick = function () { viewIntro(b.getAttribute('data-lv')); };
    });
    rootEl.querySelector('[data-start]').onclick = function () { start(level); };
    var cert = rootEl.querySelector('[data-cert]');
    if (cert) { cert.onclick = function () { openCertificate(level); }; }
  }

  function start(level) {
    session = { level: level, items: buildTest(level), idx: 0, picks: [], answered: false };
    viewQuestion();
  }
  function viewQuestion() {
    var it = session.items[session.idx];
    session.answered = false;
    sheet(
      headHtml('🏁 اختبار ' + esc(session.level),
        'سؤال ' + (session.idx + 1) + ' من ' + session.items.length +
        ' · ' + esc(SKILL_AR[it.skill]) + ' — على مهلك، مفيش وقت بيجري وراك') +
      '<div class="hket-bar"><i style="width:' +
      Math.round(session.idx / session.items.length * 100) + '%"></i></div>' +
      (it.say
        ? '<div class="hket-row"><button type="button" class="hket-chip" data-say="1">🔊 اسمع (' +
          rateFor(session.level).toFixed(2) + '×)</button>' +
          '<button type="button" class="hket-chip" data-slow="1">🐢 بالراحة</button></div>'
        : '') +
      '<p class="hket-q" dir="ltr" lang="en">' + esc(it.q) + '</p>' +
      (it.skill === 'listening'
        ? '<button type="button" class="hket-ghost" data-skip="1">تخطي — الاستماع اختياري 💛</button>' : '') +
      '<div data-opts="1">' + it.options.map(function (o, i) {
        return '<button type="button" class="hket-opt" data-opt="' + i +
          '" dir="ltr" lang="en">' + esc(o) + '</button>';
      }).join('') + '</div><div data-fb="1" aria-live="polite" aria-atomic="true"></div>'
    );
    if (it.say) {
      rootEl.querySelector('[data-say]').onclick = function () { speakSay(it.say, session.level, false); };
      rootEl.querySelector('[data-slow]').onclick = function () { speakSay(it.say, session.level, true); };
      setTimeout(function () {
        if (session && session.items[session.idx] === it && !session.answered) {
          speakSay(it.say, session.level, false);
        }
      }, 300);
    }
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-opt]'), function (b) {
      b.onclick = function () { answer(+b.getAttribute('data-opt')); };
    });
    var skipB = rootEl.querySelector('[data-skip]');
    if (skipB) { skipB.onclick = function () { skipListening(); }; }
  }
  function skipListening() {
    if (!session || session.answered) { return; }
    session.answered = true;
    session.picks[session.idx] = -1; /* متخطي: برّه المقام وحد النجاح */
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
    var last = session.idx + 1 >= session.items.length;
    if (last) { finish(); } else { session.idx++; viewQuestion(); }
  }
  function answer(pick) {
    if (!session || session.answered) { return; }
    session.answered = true;
    var it = session.items[session.idx];
    session.picks[session.idx] = pick;
    var ok = pick === it.answer;
    Array.prototype.forEach.call(rootEl.querySelectorAll('[data-opt]'), function (b, i) {
      b.disabled = true;
      if (i === it.answer) { b.classList.add('ok'); }
      else if (i === pick) { b.classList.add('bad'); }
    });
    var last = session.idx + 1 >= session.items.length;
    rootEl.querySelector('[data-fb]').innerHTML =
      '<div class="hket-fb' + (ok ? '' : ' bad') + '">' +
      (ok ? '✅ صح! شغل جميل 🦊' : '💛 مش دي — عادي، الغلطة دي درس صغير:') +
      '<br>' + esc(it.why) + '</div>' +
      '<button type="button" class="hket-main" data-next="1">' +
      (last ? 'شوف النتيجة 🎉' : 'السؤال اللي بعده ›') + '</button>';
    rootEl.querySelector('[data-next]').onclick = function () {
      if (last) { finish(); } else { session.idx++; viewQuestion(); }
    };
  }
  function finish() {
    var result = scoreTest(session.items, session.picks);
    var saved = saveResult(session.level, result);
    var level = session.level;
    var missed = session.items.filter(function (it, i) { return session.picks[i] != null && session.picks[i] >= 0 && session.picks[i] !== it.answer; });
    var skillsHtml = SKILLS.map(function (s) {
      var b = result.bySkill[s];
      return '<div class="hket-skill">' + esc(SKILL_AR[s]) + ': ' +
        (b.total ? b.ok + '/' + b.total : 'اختياري — اتخطى 💛') +
        (b.total && b.ok === b.total ? ' 🌟' : '') + '</div>';
    }).join('');
    var msg = result.passed
      ? '🎉 عدّيت مستوى ' + level + '! حكّاوي فخور بيك — شهادتك جاهزة تحت.'
      : result.correct >= result.need - 2
        ? '💪 قريب أوي! راجع اللي فاتك تحت وجرّب تاني وقت ما تحب — إنت على بعد خطوة.'
        : '🦊 بداية شجاعة! اللي فاتك تحت هو خطة مراجعتك، والاختبار موجود دايمًا لما تجهز.';
    sheet(
      headHtml('🏁 نتيجة اختبار ' + esc(level),
        '<b>' + result.correct + ' / ' + result.total + '</b> · ' + esc(msg)) +
      '<div class="hket-skills">' + skillsHtml + '</div>' +
      (missed.length
        ? '<p class="hket-sub"><b>راجع اللي فاتك (' + missed.length + '):</b></p>' +
          missed.map(function (it) {
            return '<div class="hket-fb bad"><span dir="ltr" lang="en">' +
              esc(it.say ? '🎧 ' + it.say + ' — ' + it.q : it.q) + '</span><br>' +
              'الصح: <b dir="ltr" lang="en">' + esc(it.options[it.answer]) + '</b><br>' +
              esc(it.why) + '</div>';
          }).join('')
        : '<p class="hket-sub">🌟 مجموعة كاملة من غير ولا غلطة!</p>') +
      (saved.passed
        ? '<button type="button" class="hket-main" data-cert="1">🏅 افتح شهادتي — اطبع / احفظ PDF</button>'
        : '') +
      '<button type="button" class="' + (saved.passed ? 'hket-alt' : 'hket-main') +
      '" data-again="1">↻ أعد الاختبار</button>' +
      '<button type="button" class="hket-ghost" data-home="1">تمام، اقفل</button>'
    );
    var cert = rootEl.querySelector('[data-cert]');
    if (cert) { cert.onclick = function () { openCertificate(level); }; }
    rootEl.querySelector('[data-again]').onclick = function () { start(level); };
    rootEl.querySelector('[data-home]').onclick = close;
    session = null;
  }

  function open(level) {
    if (typeof document === 'undefined') { return; }
    injectCss(); close();
    rootEl = document.createElement('div');
    rootEl.id = 'hkExitTest'; rootEl.dir = 'rtl';
    document.body.appendChild(rootEl);
    if (typeof window !== 'undefined' && window.HKA11Y) { HKA11Y.trap(rootEl, { close: close }); } /* Phase8 a11y */
    rootEl.addEventListener('click', function (e) { if (e.target === rootEl) { close(); } });
    viewIntro(LEVELS.indexOf(level) >= 0 ? level : curLevel());
  }

  root.HKExitTest = {
    __v: 1, open: open, close: close,
    bank: BANK, bankFor: bankFor, buildTest: buildTest, scoreTest: scoreTest,
    results: loadAll, saveResult: saveResult, openCertificate: openCertificate,
    levels: LEVELS.slice(), skills: SKILLS.slice(),
    TOTAL: TOTAL, PASS: PASS, key: K
  };
})();
