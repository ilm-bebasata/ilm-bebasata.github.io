/*!
 * حكايات — hk-placement-pro.js v1
 * اختبار تحديد مستوى تكيّفي متعدد المهارات (مفردات · قواعد · قراءة · استماع).
 * ملف واحد مستقل: بدون مكتبات، بدون شبكة، بدون أي طلبات خارجية.
 * كل الأسئلة أصلية مكتوبة لهذا الملف. الاستماع بيستخدم نطق الجهاز (TTS)
 * أو دالة نطق يمررها التطبيق في opts.speak.
 *
 * الاستخدام:
 *   <script src="hk-placement-pro.js?v=1"></script>
 *   HKPlacementPro.render(document.getElementById('placement'), {
 *     dailyMinutes: 20,
 *     onComplete: function (result) { ... }
 *   });
 */
(function () {
  'use strict';
  var root = (typeof window !== 'undefined') ? window
    : (typeof globalThis !== 'undefined' ? globalThis : this);
  if (root.HKPlacementPro && root.HKPlacementPro.__v >= 1) { return; }

  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var SKILLS = ['vocab', 'grammar', 'reading', 'listening'];
  var SKILL_AR = { vocab: 'المفردات', grammar: 'القواعد', reading: 'القراءة', listening: 'الاستماع' };
  var LEVEL_AR = {
    A1: 'مبتدئ', A2: 'ما قبل المتوسط', B1: 'متوسط',
    B2: 'فوق المتوسط', C1: 'متقدم', C2: 'إتقان'
  };
  var K_HISTORY = 'hk_placement_pro_v1';
  var MIN_ITEMS = 18, MAX_ITEMS = 24;

  /* ---------- بنك الأسئلة (أصلي بالكامل) ----------
     {level, skill, q, options[4], answer (index), why (شرح بالعربي), say? (نص الاستماع)}
     16 سؤالًا لكل مستوى: 4 لكل مهارة. الإجابة الصحيحة موزعة على المواضع
     الأربعة، والواجهة بتخلط ترتيب الاختيارات كمان وقت العرض. */
  function I(level, skill, q, options, answer, why, say) {
    var it = { level: level, skill: skill, q: q, options: options, answer: answer, why: why };
    if (say) { it.say = say; }
    return it;
  }

  var BANK = [
    /* ================= A1 ================= */
    I('A1', 'vocab', 'The opposite of "hot" is ___.', ['big', 'cold', 'fast', 'happy'], 1, 'عكس hot (سخن) هو cold (بارد).'),
    I('A1', 'vocab', 'I need a ___ to write my name.', ['cup', 'door', 'pen', 'shoe'], 2, 'بنكتّب بالقلم: pen.'),
    I('A1', 'vocab', 'Today is Monday. Tomorrow is ___.', ['Sunday', 'Friday', 'Wednesday', 'Tuesday'], 3, 'بعد الاثنين بييجي الثلاثاء: Tuesday.'),
    I('A1', 'vocab', "She is my mother's mother. She is my ___.", ['grandmother', 'aunt', 'sister', 'cousin'], 0, 'أم الأم هي الجدة: grandmother.'),
    I('A1', 'grammar', 'They ___ from Egypt.', ['is', 'are', 'am', 'be'], 1, 'مع They بنستخدم are.'),
    I('A1', 'grammar', '___ you like tea?', ['Does', 'Is', 'Do', 'Are'], 2, 'سؤال في المضارع البسيط مع you بيبدأ بـ Do.'),
    I('A1', 'grammar', 'I have ___ apple in my bag.', ['a', 'two', 'many', 'an'], 3, 'قبل صوت متحرك (apple) بنستخدم an.'),
    I('A1', 'grammar', 'He ___ to school every day.', ['goes', 'go', 'going', 'gone'], 0, 'مع he في المضارع البسيط الفعل بياخد s: goes.'),
    I('A1', 'reading', 'Omar is nine. He has a small dog. The dog is black.\nWhat colour is the dog?', ['white', 'black', 'brown', 'grey'], 1, 'النص بيقول: The dog is black.'),
    I('A1', 'reading', 'Lina gets up at six. She eats bread and cheese, then she walks to school.\nHow does Lina go to school?', ['by bus', 'by car', 'on foot', 'by bike'], 2, 'walks يعني بتمشي على رجليها: on foot.'),
    I('A1', 'reading', 'The shop opens at nine in the morning and closes at ten at night. Milk costs twenty pounds.\nWhen does the shop close?', ['at nine in the morning', 'at noon', 'at six in the evening', 'at ten at night'], 3, 'النص بيقول إن المحل بيقفل الساعة عشرة بالليل: closes at ten at night.'),
    I('A1', 'reading', 'Ahmed has two brothers and one sister.\nHow many children are there in the family, with Ahmed?', ['four', 'three', 'two', 'five'], 0, 'أحمد + أخوين + أخت = أربعة.'),
    I('A1', 'listening', 'Where is Sara from?', ['London', 'Cairo', 'Paris', 'Rome'], 1, 'سمعنا: I am from Cairo.', 'My name is Sara. I am from Cairo.'),
    I('A1', 'listening', 'Where is the book?', ['under the chair', 'in the bag', 'on the table', 'behind the door'], 2, 'سمعنا: The book is on the table.', 'The book is on the table, next to the cup.'),
    I('A1', 'listening', 'How many tickets does the man want?', ['one', 'three', 'four', 'two'], 3, 'سمعنا: two tickets.', 'I would like two tickets, please.'),
    I('A1', 'listening', 'What should you take?', ['an umbrella', 'sunglasses', 'a swimsuit', 'a camera'], 0, 'عشان فيه مطر، خد شمسية: umbrella.', 'It is raining today, so take an umbrella.'),

    /* ================= A2 ================= */
    I('A2', 'vocab', 'The opposite of "expensive" is ___.', ['heavy', 'cheap', 'noisy', 'weak'], 1, 'عكس expensive (غالي) هو cheap (رخيص).'),
    I('A2', 'vocab', "Please speak more ___; I can't hear you.", ['quietly', 'angrily', 'loudly', 'sadly'], 2, 'مش سامعك، فاتكلم بصوت أعلى: loudly.'),
    I('A2', 'vocab', "Can I ___ your pen for a minute? I'll give it back.", ['lend', 'sell', 'lose', 'borrow'], 3, 'borrow يعني تستلف حاجة وترجعها.'),
    I('A2', 'vocab', 'You buy medicine at a ___.', ['pharmacy', 'bakery', 'library', 'station'], 0, 'الدواء بيتباع في الصيدلية: pharmacy.'),
    I('A2', 'grammar', 'Yesterday we ___ to the market.', ['go', 'went', 'goes', 'gone'], 1, 'Yesterday = ماضي، والماضي من go هو went.'),
    I('A2', 'grammar', 'She is taller ___ her sister.', ['then', 'from', 'than', 'as'], 2, 'بعد صفة المقارنة taller بنستخدم than.'),
    I('A2', 'grammar', 'I ___ never been to London.', ['has', 'did', 'am', 'have'], 3, 'مع I في المضارع التام: have never been.'),
    I('A2', 'grammar', 'If it rains tomorrow, we ___ at home.', ['will stay', 'stays', 'stayed', 'staying'], 0, 'شرط مستقبلي: If + مضارع، والنتيجة will + فعل.'),
    I('A2', 'reading', 'Nour missed the bus, so she took a taxi. She still arrived at work ten minutes late.\nWhy was Nour late?', ['Her taxi was slow.', 'She missed the bus.', 'She woke up late.', 'The road was closed.'], 1, 'فاتها الأتوبيس: missed the bus.'),
    I('A2', 'reading', 'A library card is free. You can borrow three books for two weeks. If you return a book late, you pay a small fine.\nHow long can you keep the books?', ['three days', 'one week', 'two weeks', 'one month'], 2, 'النص: borrow three books for two weeks.'),
    I('A2', 'reading', 'Karim used to play football every Friday, but now he works on Fridays, so he plays on Sundays instead.\nWhen does Karim play football now?', ['on Fridays', 'on Saturdays', 'every day', 'on Sundays'], 3, 'instead يعني بدل كده: بيلعب الأحد دلوقتي.'),
    I('A2', 'reading', 'This soup needs a little salt. Also, cook it for ten more minutes before you serve it.\nWhat must you do before serving the soup?', ['cook it for ten more minutes', 'add sugar to it', 'put it in the fridge', 'serve it with bread'], 0, 'لازم تطبخها عشر دقايق كمان قبل التقديم: cook it for ten more minutes.'),
    I('A2', 'listening', 'What time does the train leave?', ['at seven o\'clock', 'at half past seven', 'at eight o\'clock', 'at half past eight'], 1, 'half past seven يعني سبعة ونص.', 'The train to Alexandria leaves at half past seven.'),
    I('A2', 'listening', 'When is the museum closed?', ['on Sundays', 'every morning', 'on Mondays', 'at nine o\'clock'], 2, 'سمعنا: closed on Mondays.', 'Excuse me, the museum is closed on Mondays, but it opens at nine on other days.'),
    I('A2', 'listening', 'What does the man NOT want in his food?', ['chicken', 'rice', 'cheese', 'onions'], 3, 'طلب الفراخ من غير بصل: without onions.', "I'd like the chicken, please, but without onions."),
    I('A2', 'listening', 'Where is the post office?', ['on your right, after the bank', 'next to the station', 'behind the bank', 'on your left, before the bank'], 0, 'لف شمال عند البنك، ومكتب البريد على يمينك.', 'Turn left at the bank, then go straight. The post office is on your right.'),

    /* ================= B1 ================= */
    I('B1', 'vocab', 'The instructions were so confusing that nobody knew what to do first.\n"Confusing" here means ___.', ['very long', 'hard to understand', 'written in Arabic', 'kept secret'], 1, 'confusing = صعب يتفهم، بدليل إن محدش عرف يبدأ منين.'),
    I('B1', 'vocab', 'He was reluctant to speak in front of the class, but he did it anyway.\n"Reluctant" means ___.', ['very happy', 'well prepared', 'not willing', 'not able'], 2, 'reluctant = مش حابب / متردد، بس عملها في الآخر.'),
    I('B1', 'vocab', 'Please ___ me to buy milk; I often forget.', ['remember', 'forget', 'miss', 'remind'], 3, 'remind someone to do something = فكّر حد يعمل حاجة.'),
    I('B1', 'vocab', "The price includes breakfast, so you don't pay extra for it.\n\"Includes\" means ___.", ['has as part of it', 'is higher than', 'is only for', 'changes with'], 0, 'includes = شامل / فيه كجزء منه.'),
    I('B1', 'grammar', 'If I won a lot of money, I ___ travel around the world.', ['will', 'would', 'am', 'have'], 1, 'شرط تخيّلي: If + ماضي، والنتيجة would + فعل.'),
    I('B1', 'grammar', 'This bridge ___ in 1960.', ['is build', 'builds', 'was built', 'building'], 2, 'مبني للمجهول في الماضي: was built.'),
    I('B1', 'grammar', 'She has been working here ___ 2020.', ['for', 'from', 'at', 'since'], 3, 'قبل نقطة بداية (2020) بنستخدم since.'),
    I('B1', 'grammar', 'We ___ wear a uniform at my old school. It was a rule.', ['had to', 'must', 'have to', 'can'], 0, 'إلزام في الماضي: had to.'),
    I('B1', 'reading', 'When the factory closed, many people in the town lost their jobs. Within a year, however, a new company opened in the same building and hired most of them back.\nWhat happened in the end?', ['The town became empty.', 'Most people got their jobs back.', 'The factory moved away.', 'People stopped working.'], 1, 'hired most of them back = شغّلت أغلبهم تاني.'),
    I('B1', 'reading', 'Sara loves her job, but the office is an hour from her home. She is looking for a flat closer to work, even if it is smaller.\nWhat is Sara willing to accept?', ['a longer journey', 'a different job', 'a smaller flat', 'a lower salary'], 2, 'even if it is smaller = حتى لو الشقة أصغر.'),
    I('B1', 'reading', 'The email said the meeting was moved from Tuesday to Thursday because the manager would be travelling on Tuesday.\nWhy was the meeting moved?', ['The room was busy.', 'Nobody could come.', 'The manager was ill.', 'The manager would be travelling.'], 3, 'السبب إن المدير هيسافر يوم الثلاثاء: because the manager would be travelling.'),
    I('B1', 'reading', 'Although the hotel was cheap, the rooms were clean and the staff were friendly. The only problem was the noise from the street at night.\nWhat did the writer NOT like?', ['the noise at night', 'the price', 'the rooms', 'the staff'], 0, 'المشكلة الوحيدة: noise from the street at night.'),
    I('B1', 'listening', 'Why is the woman calling?', ['to book a table', 'to change her appointment', 'to ask about prices', 'to complain about food'], 1, 'هي عايزة تغيّر معادها من الخميس للجمعة.', "Hello, this is Mrs Adel. I have an appointment on Thursday, but something has come up. Could I move it to Friday morning instead?"),
    I('B1', 'listening', 'What will the weather be like tomorrow?', ['sunny all day', 'cold and snowy', 'rainy in the afternoon', 'windy in the morning'], 2, 'الصبح مشمس، والمطر بعد الضهر.', 'Tomorrow will start sunny, but clouds will build up and rain is expected in the afternoon, so take an umbrella if you go out later.'),
    I('B1', 'listening', 'How does the man feel about the film?', ['He loved the ending.', 'He fell asleep.', 'He wants to see it again.', 'He found it too long.'], 3, 'قال إن الفيلم كان ممكن يبقى أقصر بساعة.', 'The acting was great, but honestly the film could have been an hour shorter. By the end I was checking my watch.'),
    I('B1', 'listening', 'What does the woman decide to do?', ['take the job in the other city', 'stay in her current job', 'ask for more money', 'stop working'], 0, 'قررت تقبل الشغل رغم البعد، عشان الفرصة.', "The new job is in another city, which is hard. But it's a great opportunity, so I've decided to take it and move."),

    /* ================= B2 ================= */
    I('B2', 'vocab', 'This medicine can have serious side ___, so read the instructions first.', ['affects', 'effects', 'effecting', 'effected'], 1, 'side effects = آثار جانبية (اسم)، أما affect ففعل.'),
    I('B2', 'vocab', 'She gave a ___ answer, avoiding all the difficult parts of the question.', ['precise', 'detailed', 'vague', 'direct'], 2, 'vague = غامض / مش محدد، وده باين من تجنّبها للأجزاء الصعبة.'),
    I('B2', 'vocab', "The company's profits fell sharply last year.\n\"Sharply\" here means ___.", ['in a clever way', 'with a loud noise', 'very slowly', 'a lot and suddenly'], 3, 'fell sharply = نزلت جامد وبسرعة.'),
    I('B2', 'vocab', 'He is known for his generosity; he often pays for his friends and gives to charity.\n"Generosity" means ___.', ['giving freely to others', 'being very careful', 'working very hard', 'speaking in public'], 0, 'generosity = الكرم والعطاء.'),
    I('B2', 'grammar', 'Rarely ___ such a beautiful voice.', ['I have heard', 'have I heard', 'I heard', 'heard I'], 1, 'بعد Rarely في أول الجملة بيحصل قلب: have I heard.'),
    I('B2', 'grammar', 'If you had told me earlier, I ___ you.', ['will help', 'would help', 'would have helped', 'had helped'], 2, 'شرط ماضي مستحيل: If + had + تصريف تالت، والنتيجة would have + تصريف تالت.'),
    I('B2', 'grammar', 'She suggested ___ earlier to avoid the traffic.', ['to leave', 'leave', 'left', 'leaving'], 3, 'suggest بييجي بعدها فعل + ing: suggested leaving.'),
    I('B2', 'grammar', 'The man ___ car was stolen called the police.', ['whose', 'who', 'which', 'whom'], 0, 'whose للملكية: الراجل اللي عربيته اتسرقت.'),
    I('B2', 'reading', 'Critics praised the novel\'s plot, but several noted that its ending felt rushed, as if the author had run out of pages.\nWhat was the main criticism?', ['The plot was weak.', 'The ending felt rushed.', 'The book was too long.', 'The characters were boring.'], 1, 'its ending felt rushed = النهاية كانت مستعجلة.'),
    I('B2', 'reading', 'Working from home saves commuting time, yet many employees say they miss the informal conversations that often lead to new ideas.\nAccording to the text, what is a disadvantage of working from home?', ['It costs more money.', 'Meetings take longer.', 'People miss informal conversations.', 'Homes are too noisy.'], 2, 'بيفتقدوا المحادثات غير الرسمية اللي بتولّد أفكار جديدة: miss the informal conversations.'),
    I('B2', 'reading', 'The museum charges for entry, but local residents can visit free on the first Sunday of every month.\nWho can enter free, and when?', ['everyone, every Sunday', 'students, on weekdays', 'tourists, on the first Sunday', 'local residents, on the first Sunday of the month'], 3, 'السكان المحليين يدخلوا مجانًا أول أحد من كل شهر: local residents, first Sunday.'),
    I('B2', 'reading', 'Far from discouraging him, the failure made him more determined to succeed.\nHow did the failure affect him?', ['It made him more determined.', 'It discouraged him.', 'It made him change his goal.', 'It had no effect on him.'], 0, 'Far from discouraging = بدل ما يحبطه، زوّد إصراره.'),
    I('B2', 'listening', 'What is the speaker mainly doing?', ['selling a product', 'warning about a risk', 'telling a story', 'giving directions'], 1, 'بيحذّر من مشاركة كلمات السر.', 'Before you share your password with anyone, think twice. Most account thefts happen not through clever hacking, but because people hand over their details willingly.'),
    I('B2', 'listening', 'Why did the company change its policy?', ['To save money on offices.', 'Because staff complained about noise.', 'Because remote work proved productive.', 'To hire more people abroad.'], 2, 'التجربة أثبتت إن الشغل عن بُعد منتج.', 'After a year of remote work, the company found that productivity had actually risen, so it decided to make the policy permanent.'),
    I('B2', 'listening', 'What does the man imply about the restaurant?', ['It is too expensive.', 'The food is excellent.', 'It is hard to find.', 'The service was slow.'], 3, 'الأكل حلو بس استنوا ساعة بين الأطباق.', 'The food was wonderful, I have to say. It is just a pity we waited nearly an hour between courses.'),
    I('B2', 'listening', 'What will the woman probably do next?', ['ask for a refund', 'book another flight', 'wait at the airport', 'call her friend'], 0, 'الرحلة اتلغت، فهتطلب استرداد الفلوس.', "Since the flight has been cancelled and the next one is tomorrow, I think I'll just ask for my money back and travel by train instead."),

    /* ================= C1 ================= */
    I('C1', 'vocab', 'His remarks were ___; nobody was sure what he really meant.', ['blunt', 'ambiguous', 'brief', 'polite'], 1, 'ambiguous = غامض يحتمل أكتر من معنى.'),
    I('C1', 'vocab', 'The evidence is ___; more research is needed before we can be certain.', ['conclusive', 'decisive', 'inconclusive', 'final'], 2, 'inconclusive = غير حاسم، لسه محتاج بحث.'),
    I('C1', 'vocab', 'She has a real ___ for detail; nothing escapes her notice.', ['ear', 'hand', 'nose', 'eye'], 3, 'have an eye for detail = عينها بتلقط التفاصيل.'),
    I('C1', 'vocab', 'The two ideas are not ___; they can both be true at the same time.', ['incompatible', 'identical', 'invisible', 'inseparable'], 0, 'incompatible = متناقضين / مينفعوش مع بعض.'),
    I('C1', 'grammar', 'What surprised me most ___ her calm reaction.', ['were', 'was', 'be', 'are'], 1, 'What surprised me مفرد في المعنى، فبنستخدم was.'),
    I('C1', 'grammar', '___ finished the report, she went home.', ['Have', 'Had', 'Having', 'Being'], 2, 'Having finished = بعد ما خلّصت التقرير.'),
    I('C1', 'grammar', 'If you had saved your money, you ___ rich now.', ['will be', 'would have been', 'were', 'would be'], 3, 'شرط مختلط: ماضي مستحيل ونتيجة حاضرة: would be rich now.'),
    I('C1', 'grammar', 'No sooner had we left the house ___ it started to rain.', ['than', 'when', 'then', 'that'], 0, 'No sooner ... than تركيبة ثابتة.'),
    I('C1', 'reading', 'The author argues that cities should invest in public transport, not because it is cheaper, but because it shapes how people experience time and distance.\nWhat is the author\'s main reason?', ['Public transport is cheaper.', 'It shapes how people experience time and distance.', 'Cars are too slow in cities.', 'People prefer buses to cars.'], 1, 'مش عشان أرخص، لكن عشان بيغيّر إحساس الناس بالوقت والمسافة: it shapes how people experience time and distance.'),
    I('C1', 'reading', 'While the study\'s sample was small, its findings align with larger surveys, lending them a credibility they might otherwise lack.\nWhy are the findings credible despite the small sample?', ['The sample was carefully chosen.', 'The researchers are famous.', 'They align with larger surveys.', 'The study was repeated many times.'], 2, 'align with larger surveys = بتتفق مع دراسات أكبر.'),
    I('C1', 'reading', 'He welcomed the criticism, seeing in it not an attack but a chance to refine his argument.\nHow did he view the criticism?', ['as a personal attack', 'as a waste of time', 'as proof he was right', 'as a chance to improve his argument'], 3, 'a chance to refine his argument = فرصة يطوّر حجته.'),
    I('C1', 'reading', 'The policy, though well-intentioned, ended up penalising precisely those it was designed to help.\nWhat happened?', ['It harmed the people it meant to help.', 'It helped everyone equally.', 'It was never implemented.', 'It was widely praised.'], 0, 'السياسة عاقبت بالظبط الناس اللي اتعملت عشان تساعدهم: penalising precisely those it was designed to help.'),
    I('C1', 'listening', 'What is the lecturer\'s main point?', ['Memory improves with age.', 'Sleep plays a key role in memory.', 'Students should study at night.', 'Dreams have no function.'], 1, 'النوم بيحوّل الذكريات القصيرة لطويلة.', 'During deep sleep, the brain replays the day\'s experiences, transferring fragile memories into long-term storage. Without that process, much of what we learn simply fades.'),
    I('C1', 'listening', 'How does the speaker feel about the proposal?', ['fully supportive', 'completely opposed', 'cautiously in favour', 'uninterested'], 2, 'مع الفكرة بس بحذر وشرط التجربة الأول.', 'I am broadly in favour of the plan, provided we pilot it first and measure the results before rolling it out everywhere.'),
    I('C1', 'listening', 'What does the speaker imply about the old bridge?', ['It was beautiful.', 'It was never used.', 'It will be rebuilt.', 'It was no longer safe.'], 3, 'المهندسين لقوا شروخ خطيرة في الأساس.', 'Engineers found deep cracks in the foundations, and, frankly, it was only a matter of time before something gave way.'),
    I('C1', 'listening', 'Why did the writer change the ending of her novel?', ['Readers found the first ending unconvincing.', 'Her editor demanded a happier ending.', 'She lost the original manuscript.', 'The publisher wanted a shorter book.'], 0, 'القرّاء التجريبيين محبوش النهاية الأولى.', 'My early readers simply did not believe the hero would forgive so easily, so I rewrote the final chapters to earn that moment.'),

    /* ================= C2 ================= */
    I('C2', 'vocab', 'The minister\'s reply was evasive; he answered none of the questions directly.\n"Evasive" means ___.', ['very honest', 'avoiding a direct answer', 'extremely long', 'rather rude'], 1, 'evasive = بيتهرّب من الإجابة المباشرة.'),
    I('C2', 'vocab', 'The novel\'s prose is ___: every sentence is short, plain and direct.', ['ornate', 'florid', 'spare', 'verbose'], 2, 'spare prose = أسلوب مقتضب بسيط من غير زخرفة.'),
    I('C2', 'vocab', 'He made a ___ remark about her work, and she never forgave him.', ['complimentary', 'neutral', 'witty', 'disparaging'], 3, 'disparaging = مهين / بيقلل من قيمة حد.'),
    I('C2', 'vocab', 'The claim is ___; no evidence whatsoever supports it.', ['unfounded', 'well documented', 'widely accepted', 'carefully argued'], 0, 'unfounded = مالوش أساس ولا دليل.'),
    I('C2', 'grammar', 'Were I ___ , I would accept the offer at once.', ['your', 'you', 'yours', 'yourself'], 1, 'Were I you = لو كنت مكانك.'),
    I('C2', 'grammar', 'Little ___ that the letter would change everything.', ['she knew', 'she did know', 'did she know', 'knew she'], 2, 'بعد Little في أول الجملة بيحصل قلب: did she know.'),
    I('C2', 'grammar', 'The committee demanded that the report ___ rewritten.', ['is', 'was', 'has', 'be'], 3, 'بعد demanded that بنستخدم صيغة المصدر المجرد: be rewritten.'),
    I('C2', 'grammar', '___ the cost, the project must continue.', ['Whatever', 'However', 'Whoever', 'Whenever'], 0, 'Whatever the cost = مهما كانت التكلفة.'),
    I('C2', 'reading', 'For all its apparent simplicity, the poem resists any single interpretation; each reading uncovers a further layer of irony.\nWhat does the writer say about the poem?', ['It is simple to understand.', 'It cannot be reduced to one interpretation.', 'Its irony is easy to spot.', 'It has been read too often.'], 1, 'resists any single interpretation = بيقاوم تفسير واحد نهائي.'),
    I('C2', 'reading', 'His apology, though profuse, struck many as calculated: every phrase seemed weighed for its effect rather than offered in sincerity.\nHow did the apology seem?', ['deeply sincere', 'too brief', 'carefully calculated', 'completely unexpected'], 2, 'calculated = محسوب ومقصود تأثيره، مش صادق.'),
    I('C2', 'reading', 'The reforms, far from levelling the playing field, entrenched the advantages of those already well placed to exploit them.\nWhat was the effect of the reforms?', ['They made things fairer.', 'They had no effect.', 'They were quickly reversed.', 'They strengthened existing advantages.'], 3, 'entrenched the advantages = رسّخت مزايا اللي عندهم مزايا أصلًا.'),
    I('C2', 'reading', 'She writes with a detachment that borders on coldness, yet it is precisely this restraint that gives her scenes their quiet power.\nWhat gives her writing its power?', ['her emotional warmth', 'her restraint', 'her detailed descriptions', 'her humour'], 1, 'precisely this restraint = ضبط النفس ده نفسه.'),
    I('C2', 'listening', 'What is the speaker suggesting about the treaty?', ['It solved all the problems.', 'It was signed too late.', 'It postponed rather than resolved the conflict.', 'It was never ratified.'], 2, 'المعاهدة أجّلت الصراع ما حلّتوش.', 'The treaty, for all the celebration surrounding it, merely deferred the underlying dispute; nothing in it addressed the grievances that caused the war.'),
    I('C2', 'listening', 'How does the critic describe the performance?', ['technically flawless but emotionally empty', 'warm and spontaneous', 'uneven but moving', 'quiet and restrained'], 0, 'إتقان تقني من غير إحساس.', 'Every note was impeccably placed, yet one left the hall curiously unmoved, admiring the craft while feeling nothing.'),
    I('C2', 'listening', 'What does the speaker imply about the manager?', ['She was promoted unfairly.', 'She took credit for others\' work.', 'She worked harder than everyone.', 'She resigned unexpectedly.'], 1, 'نسبت نجاح الفريق لنفسها.', 'It was remarkable how, in her account of the project, the team\'s late nights became, somehow, her solitary achievement.'),
    I('C2', 'listening', 'Why, according to the speaker, did the language decline?', ['Its speakers moved abroad.', 'It was banned by the government.', 'Children stopped learning it at home.', 'It had no written form.'], 2, 'الأطفال بطّلوا يتعلموها في البيت.', 'A language does not die in dictionaries; it dies at the kitchen table, when parents cease to pass it to their children.')
  ];

  /* «تقدر تعمل إيه» لكل مستوى — بالعربي، بصياغة صادقة ومحددة */
  var CAN_DO = {
    A1: ['تعرّف بنفسك وتسأل عن الاسم والسكن والشغل', 'تفهم جمل قصيرة وبسيطة عن يومك وعيلتك', 'تقرأ قصص قصيرة جدًا بكلمات أساسية'],
    A2: ['تتكلم عن يومك وخططك القريبة بجمل بسيطة', 'تفهم الفكرة العامة في كلام واضح وبطيء عن مواضيع مألوفة', 'تقرأ نصوص قصيرة عن الحياة اليومية وتفهم أغلبها'],
    B1: ['تحكي عن تجاربك وخططك وأحلامك وتشرح أسبابك', 'تفهم النقط الأساسية في حوار أو قصة عن موضوع مألوف', 'تتعامل مع مواقف السفر والمطعم والشغل اليومية'],
    B2: ['تناقش رأيك وتدافع عنه بأمثلة وأسباب', 'تفهم الأفكار الرئيسية في نصوص معقدة نسبيًا', 'تتكلم بطلاقة معقولة من غير ما تدوّر على كل كلمة'],
    C1: ['تفهم نصوص طويلة وصعبة والمعاني الضمنية فيها', 'تعبّر عن أفكارك بدقة وتربطها ببعض بسلاسة', 'تستخدم اللغة في الشغل والدراسة بمرونة عالية'],
    C2: ['تفهم تقريبًا كل اللي بتقراه أو بتسمعه، حتى الفروق الدقيقة', 'تعبّر عن نفسك بدقة في المواقف المعقدة والحساسة', 'تميّز بين الأساليب والنبرات وتختار التعبير الأنسب']
  };

  /* ساعات تعلّم موجّه تقريبية للوصول لكل مستوى (نطاقات شائعة في أدبيات CEFR).
     بنستخدمها كتقدير صادق بنطاق، مش وعد. */
  var HOURS_TO_REACH = { A1: 90, A2: 190, B1: 375, B2: 550, C1: 750, C2: 1100 };

  /* ---------- تخزين آمن ---------- */
  var memFallback = null;
  function readHistory() {
    try {
      var raw = root.localStorage && root.localStorage.getItem(K_HISTORY);
      if (raw) {
        var v = JSON.parse(raw);
        if (Array.isArray(v)) {
          return v.filter(function (h) { return h && typeof h === 'object' && LEVELS.indexOf(h.level) >= 0; });
        }
      }
    } catch (e) {}
    return memFallback || [];
  }
  function writeHistory(list) {
    memFallback = list;
    try { if (root.localStorage) { root.localStorage.setItem(K_HISTORY, JSON.stringify(list)); } } catch (e) {}
  }
  function saveAttempt(result) {
    var list = readHistory().slice();
    list.unshift({
      at: new Date().toISOString(),
      level: result.level,
      theta: Math.round(result.theta * 100) / 100,
      confidence: result.confidence,
      correct: result.correct,
      total: result.total,
      dontKnow: result.dontKnow,
      skills: result.skills
    });
    if (list.length > 50) { list.length = 50; }
    writeHistory(list);
    return list;
  }

  /* ---------- محرك التكيّف (سلّم صعوبة) ----------
     theta = تقدير القدرة على مقياس المستويات (0=A1 ... 5=C2).
     بنبدأ عند حدود A2/B1 (1.5). صح = نطلع، غلط = ننزل، «مش عارف» = ننزل أقل
     (معلومة أضعف من الغلط، وبتقلل التخمين). الخطوة بتقل كل ما نجمع أدلة. */
  function clamp(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  /* تحويل theta لمستوى: السلّم بيستقر حوالين مستوى أعلى شوية من مستوى
     المتعلم (لأنه بيجرّب أسئلة فوق مستواه)، فالمعايرة بالم floor مش round.
     اتأكدنا من ده بمحاكاة متعلمين احتماليين لكل مستوى (انظر placement-audit.md). */
  function levelIndexOfTheta(theta) { return clamp(Math.floor(theta + 0.1), 0, 5); }
  function distToBoundary(theta) {
    var f = theta - Math.floor(theta);
    return Math.min(f, 1 - f);
  }

  function newState(opts) {
    opts = opts || {};
    var start = (typeof opts.startTheta === 'number' && isFinite(opts.startTheta)) ? opts.startTheta : 1.5;
    var st = {
      theta: clamp(start, 0, 5),
      asked: [],          /* {item, chosen (-1 = مش عارف), ok, dontKnow} */
      used: {},
      skillTheta: {},
      skillAsked: {},
      done: false,
      rng: (typeof opts.rng === 'function') ? opts.rng : Math.random
    };
    SKILLS.forEach(function (s) { st.skillTheta[s] = st.theta; st.skillAsked[s] = 0; });
    return st;
  }

  function pickNext(st) {
    if (st.asked.length >= MAX_ITEMS) { return null; }
    var target = levelIndexOfTheta(st.theta);
    /* جرّب المستوى المستهدف، وبعدين الأقرب ليه */
    var order = [target];
    for (var d = 1; d < 6; d++) {
      if (target + d <= 5) { order.push(target + d); }
      if (target - d >= 0) { order.push(target - d); }
    }
    for (var oi = 0; oi < order.length; oi++) {
      var lv = LEVELS[order[oi]];
      var pool = BANK.filter(function (it) { return it.level === lv && !st.used[BANK.indexOf(it)]; });
      if (!pool.length) { continue; }
      /* المهارة الأقل سؤالًا الأول عشان التوزيع يبقى متوازن */
      var minAsked = Math.min.apply(null, SKILLS.map(function (s) { return st.skillAsked[s]; }));
      var preferred = pool.filter(function (it) { return st.skillAsked[it.skill] === minAsked; });
      var from = preferred.length ? preferred : pool;
      return from[Math.min(from.length - 1, Math.max(0, Math.floor(st.rng() * from.length)))];
    }
    return null;
  }

  function answerItem(st, item, chosen) {
    if (!st || !item || LEVELS.indexOf(item.level) < 0 || SKILLS.indexOf(item.skill) < 0) return false;
    if (chosen !== -1 && chosen !== -2 && chosen !== null && chosen !== undefined &&
        (typeof chosen !== 'number' || chosen < 0 || chosen >= (item.options || []).length)) chosen = -1;
    /* الاستماع اختياري: chosen = -2 تخطي — لا بيحرّك التقدير ولا بيتحسب «مش عارف» */
    if (chosen === -2 && item.skill === 'listening') {
      st.skillAsked[item.skill]++;
      st.used[BANK.indexOf(item)] = 1;
      st.asked.push({ item: item, chosen: -2, ok: false, dontKnow: false, skipped: true });
      return false;
    }
    var dontKnow = (chosen === -1 || chosen === null || chosen === undefined);
    var ok = !dontKnow && chosen === item.answer;
    var itemLevel = LEVELS.indexOf(item.level);
    /* تحديث بأسلوب IRT مبسّط: بنقارن إجابتك بالاحتمال المتوقع لمستواك الحالي،
       فالصح على سؤال سهل بيحرّك التقدير قليل، والصح على سؤال صعب بيحرّكه كتير.
       «مش عارف» بتتحسب دليل سلبي أضعف من الغلط (مفيش تخمين). */
    function expected(theta) {
      /* 0.25 = أرضية التخمين في سؤال من 4 اختيارات */
      return 0.25 + 0.75 / (1 + Math.exp(-1.5 * (theta - (itemLevel + 0.1))));
    }
    var k = Math.max(0.42, 1.05 - st.asked.length * 0.03);
    var outcome = ok ? 1 : 0;
    st.theta = clamp(st.theta + k * (dontKnow ? 0.6 : 1) * (outcome - expected(st.theta)), 0, 5);
    var sk = Math.max(0.4, 0.95 - st.skillAsked[item.skill] * 0.14);
    st.skillTheta[item.skill] = clamp(
      st.skillTheta[item.skill] + sk * (dontKnow ? 0.6 : 1) * (outcome - expected(st.skillTheta[item.skill])), 0, 5);
    st.skillAsked[item.skill]++;

    st.used[BANK.indexOf(item)] = 1;
    st.asked.push({ item: item, chosen: dontKnow ? -1 : chosen, ok: ok, dontKnow: dontKnow });
    return ok;
  }

  function effectiveAsked(st) {
    return st.asked.filter(function (a) { return !a.skipped; }).length;
  }
  function shouldStop(st) {
    var n = effectiveAsked(st);
    if (st.asked.length >= MAX_ITEMS + 8) { return true; } /* سقف أمان مع التخطيات */
    if (n >= MAX_ITEMS) { return true; }
    if (n < MIN_ITEMS) { return false; }
    /* نقف بدري لو التقدير ثابت وبعيد عن حدود مستوى */
    return distToBoundary(st.theta) > 0.22 && confidenceOf(st) >= 78;
  }

  function confidenceOf(st) {
    var n = effectiveAsked(st);
    if (!n) { return 0; }
    var dk = 0, consistent = 0;
    st.asked.forEach(function (a) {
      if (a.skipped) { return; }
      if (a.dontKnow) { dk++; }
      var lv = LEVELS.indexOf(a.item.level);
      /* إجابة «متسقة» لو صح في مستوى <= التقدير أو غلط في مستوى أعلى منه */
      if ((a.ok && lv <= st.theta + 0.5) || (!a.ok && lv >= st.theta - 0.5)) { consistent++; }
    });
    var frac = 0.5 - distToBoundary(st.theta); /* 0.5 = على حد مستوى بالظبط */
    var c = 45
      + Math.min(25, n * 1.1)                 /* أدلة أكتر = ثقة أعلى */
      + (consistent / n) * 22                  /* اتساق الإجابات */
      - frac * 26                              /* القرب من حد مستوى بيقلل الثقة */
      - (dk / n) * 18;                         /* «مش عارف» كتير = صورة أقل وضوحًا */
    return Math.round(clamp(c, 35, 95));
  }

  function estimateWeeks(level, theta, dailyMinutes, daysPerWeek) {
    var idx = LEVELS.indexOf(level);
    if (idx < 0 || idx >= 5) { return null; }
    var mins = clamp(Number(dailyMinutes) || 20, 1, 600);
    var days = clamp(Number(daysPerWeek) || 6, 1, 7);
    if (!isFinite(theta)) theta = idx;
    var from = HOURS_TO_REACH[level];
    var to = HOURS_TO_REACH[LEVELS[idx + 1]];
    /* موقعك جوه المستوى بيقلل اللي فاضل: theta عند الحد الأدنى = المستوى كله فاضل */
    var within = clamp(theta - idx, 0, 1); /* 0 عند بداية المستوى، 1 عند نهايته */
    var hoursLeft = (to - from) * (1 - within * 0.7);
    var weeks = hoursLeft * 60 / (mins * days);
    return {
      nextLevel: LEVELS[idx + 1],
      hoursLeft: Math.round(hoursLeft),
      weeks: Math.round(weeks),
      weeksLow: Math.max(1, Math.round(weeks * 0.7)),
      weeksHigh: Math.round(weeks * 1.4),
      dailyMinutes: mins,
      daysPerWeek: days
    };
  }

  function finish(st, opts) {
    opts = opts || {};
    var idx = levelIndexOfTheta(st.theta);
    var level = LEVELS[idx];
    var conf = confidenceOf(st);
    var correct = 0, dk = 0, skipped = 0;
    var skills = {};
    SKILLS.forEach(function (s) { skills[s] = { asked: 0, correct: 0, dontKnow: 0, skipped: 0, level: null }; });
    st.asked.forEach(function (a) {
      var sk = skills[a.item.skill];
      if (a.skipped) { skipped++; sk.skipped++; return; }
      if (a.ok) { correct++; }
      if (a.dontKnow) { dk++; }
      sk.asked++; if (a.ok) { sk.correct++; } if (a.dontKnow) { sk.dontKnow++; }
    });
    SKILLS.forEach(function (s) {
      /* تقدير المهارة بيبدأ من نفس نقطة البداية وبأسئلة قليلة، فبيتأخر عن
         المستوى العام؛ الإزاحة دي معايرة من المحاكاة عشان يقرب منه. */
      skills[s].level = skills[s].asked ? LEVELS[clamp(Math.floor(st.skillTheta[s] + 0.55), 0, 5)] : null;
    });
    var frac = clamp(st.theta - idx, 0, 1); /* موقعك جوه المستوى: 0 أوله، 1 آخره */
    var borderline = frac > 0.78 || frac < 0.12;
    var result = {
      level: level,
      levelAr: LEVEL_AR[level],
      theta: Math.round(st.theta * 100) / 100,
      confidence: conf,
      confidenceAr: conf >= 80 ? 'ثقة عالية' : (conf >= 62 ? 'ثقة متوسطة' : 'ثقة محدودة — إعادة الاختبار بعد فترة هتدي صورة أوضح'),
      borderline: borderline,
      borderlineNote: borderline
        ? (frac > 0.5
          ? 'إنت قريب من حدود ' + (LEVELS[idx + 1] || level) + ' — بداية ' + level + ' هتبقى مريحة، وأوائل ' + (LEVELS[idx + 1] || level) + ' ممكن تناسبك كمان.'
          : 'إنت في أول ' + level + ' — ابدأ من أول المستوى ومتستعجلش على اللي بعده.')
        : '',
      correct: correct,
      total: effectiveAsked(st),
      skippedListening: skipped,
      dontKnow: dk,
      skills: skills,
      canDo: CAN_DO[level].slice(),
      startLevel: level,
      startNote: 'ابدأ قصص ' + level + ' من أولها. لو أول قصتين سهلين جدًا عليك، جرّب أواخر المستوى أو أول اللي بعده.',
      weeksToNext: estimateWeeks(level, st.theta, opts.dailyMinutes, opts.daysPerWeek),
      review: st.asked.map(function (a) {
        return {
          level: a.item.level, skill: a.item.skill, q: a.item.q, say: a.item.say || null,
          options: a.item.options.slice(), answer: a.item.answer,
          chosen: a.chosen, ok: a.ok, dontKnow: a.dontKnow, skipped: !!a.skipped, why: a.item.why
        };
      }),
      at: new Date().toISOString()
    };
    if (opts.save !== false) { saveAttempt(result); }
    return result;
  }

  /* ---------- واجهة عربية RTL ---------- */
  var CSS = [
    '.hkpp{--bg:#131F24;--card:#1B2A31;--card2:#22323A;--line:#37464F;--ink:#F1F7FB;--mut:#9BB0BA;--acc:#58CC02;--accInk:#0B1A10;--gold:#FFC800;--bad:#FF8A8A;',
    'direction:rtl;text-align:right;background:var(--bg);color:var(--ink);font-family:Cairo,"Segoe UI",Tahoma,system-ui,sans-serif;line-height:1.65;padding:18px 16px 28px;border-radius:18px;}',
    '.hkpp *{box-sizing:border-box;overflow-wrap:break-word;}',
    '.hkpp h2{font-size:22px;font-weight:800;margin:0 0 6px;}',
    '.hkpp .sub{color:var(--mut);font-size:14px;margin:0 0 14px;}',
    '.hkpp .mascot{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px;margin:0 0 14px;}',
    '.hkpp .mascot .face{flex:0 0 auto;width:52px;height:52px;display:grid;place-items:center;}',
    '.hkpp .mascot .face img{max-width:52px;max-height:52px;}',
    '.hkpp .mascot p{margin:0;font-size:14.5px;font-weight:700;}',
    '.hkpp .bar{height:9px;border-radius:999px;background:var(--card2);border:1px solid var(--line);overflow:hidden;margin:0 0 6px;}',
    '.hkpp .bar i{display:block;height:100%;background:var(--acc);width:0;transition:width .35s ease;}',
    '.hkpp .meta{display:flex;justify-content:space-between;color:var(--mut);font-size:12.5px;font-weight:700;margin:0 0 14px;}',
    '.hkpp .card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin:0 0 12px;}',
    '.hkpp .kick{font-size:12px;font-weight:800;color:var(--acc);margin:0 0 8px;}',
    '.hkpp .q{font-size:18px;font-weight:700;line-height:1.8;margin:0 0 16px;white-space:pre-line;}',
    '.hkpp .q .en{direction:ltr;text-align:left;display:block;font-family:Lora,Georgia,serif;}',
    '.hkpp .opt{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;background:var(--card);border:1.5px solid var(--line);border-radius:14px;color:var(--ink);font-family:inherit;font-size:16.5px;font-weight:700;padding:10px 14px;margin:0 0 10px;text-align:start;cursor:pointer;}',
    '.hkpp .opt:hover,.hkpp .opt:focus-visible{border-color:var(--acc);outline:none;}',
    '.hkpp .opt .n{flex:0 0 auto;width:27px;height:27px;border-radius:8px;background:var(--card2);color:var(--mut);display:grid;place-items:center;font-size:13px;font-weight:800;}',
    '.hkpp .opt .tx{flex:1;min-width:0;}',
    '.hkpp .opt .tx.en{direction:ltr;text-align:left;font-family:Lora,Georgia,serif;}',
    '.hkpp .dk{display:block;width:100%;min-height:48px;background:transparent;border:1.5px dashed var(--line);border-radius:14px;color:var(--mut);font-family:inherit;font-size:15px;font-weight:700;cursor:pointer;margin:2px 0 0;}',
    '.hkpp .dk:hover{color:var(--ink);border-color:var(--mut);}',
    '.hkpp .btn{display:block;width:100%;min-height:52px;border:none;border-radius:14px;background:var(--acc);color:var(--accInk);font-family:inherit;font-size:16px;font-weight:800;cursor:pointer;padding:12px 16px;margin:10px 0 0;}',
    '.hkpp .btn.ghost{background:var(--card2);color:var(--ink);border:1px solid var(--line);}',
    '.hkpp .play{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;border:none;border-radius:14px;background:var(--gold);color:#2A1E00;font-family:inherit;font-size:16px;font-weight:800;cursor:pointer;margin:0 0 14px;}',
    '.hkpp .big{font-size:58px;font-weight:800;color:var(--gold);line-height:1;margin:8px 0 4px;direction:ltr;}',
    '.hkpp .skillrow{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--line);font-size:14.5px;}',
    '.hkpp .skillrow:last-child{border-bottom:0;}',
    '.hkpp .skillrow .nm{flex:0 0 86px;font-weight:800;}',
    '.hkpp .skillrow .lv{flex:0 0 44px;font-weight:800;color:var(--gold);direction:ltr;text-align:center;}',
    '.hkpp .skillrow .sc{flex:1;color:var(--mut);font-size:13px;}',
    '.hkpp ul.cando{margin:8px 0 0;padding:0 18px 0 0;}',
    '.hkpp ul.cando li{margin:0 0 6px;font-size:14.5px;}',
    '.hkpp .note{color:var(--mut);font-size:13px;margin:10px 0 0;line-height:1.7;}',
    '.hkpp details{margin-top:12px;}',
    '.hkpp summary{cursor:pointer;font-weight:800;font-size:14.5px;color:var(--acc);}',
    '.hkpp .rev{border-top:1px solid var(--line);padding:10px 0;font-size:14px;}',
    '.hkpp .rev .rq{direction:ltr;text-align:left;font-family:Lora,Georgia,serif;font-weight:700;white-space:pre-line;}',
    '.hkpp .rev .ra{color:#6FDB8B;font-weight:800;}',
    '.hkpp .rev .rw{color:var(--mut);}',
    '@media (prefers-reduced-motion: reduce){.hkpp .bar i{transition:none;}.hkpp *{animation:none!important;transition:none!important;}}',
    '@media (max-width:360px){.hkpp .q{font-size:16.5px;}.hkpp .big{font-size:46px;}}'
  ].join('');

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function injectCSS() {
    if (typeof document === 'undefined' || document.getElementById('hkppCSS')) { return; }
    var s = document.createElement('style');
    s.id = 'hkppCSS';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }
  function reducedMotion() {
    try { return !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches); }
    catch (e) { return false; }
  }
  function speakDefault(text) {
    try {
      if (!root.speechSynthesis || typeof root.SpeechSynthesisUtterance === 'undefined') { return false; }
      root.speechSynthesis.cancel();
      try {
        var auds = document.querySelectorAll('audio');
        for (var i = 0; i < auds.length; i++) auds[i].pause();
      } catch (e) {}
      try { if (typeof root.stopPlay === 'function') root.stopPlay(); } catch (e) {}
      var u = new root.SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.92;
      root.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  var DEFAULT_CHEERS = [
    'يلا بينا! مفيش إجابة غلط بتزعّلنا — كل إجابة بتقرّبنا من مستواك الحقيقي.',
    'برافو، كمّل كده!',
    'نص الطريق تقريبًا — إنت ماشي كويس.',
    'قربنا نخلص، ركّز في اللي جاي.',
    'آخر أسئلة! ادّيها كل تركيزك.'
  ];

  function render(el, opts) {
    if (!el || typeof document === 'undefined') { return null; }
    opts = opts || {};
    injectCSS();
    var dailyMinutes = opts.dailyMinutes || 20;
    var cheers = (opts.encouragements && opts.encouragements.length) ? opts.encouragements : DEFAULT_CHEERS;
    var mascotHTML = opts.mascotHTML || ''; /* مكان صورة/شخصية التطبيق: <img ...> من التطبيق نفسه */
    var st = newState(opts);
    var current = null, currentOrder = null, locked = false, resultShown = false, doneClicked = false;

    el.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'hkpp';
    wrap.setAttribute('dir', 'rtl');
    wrap.setAttribute('lang', 'ar');
    el.appendChild(wrap);

    function mascotLine(text) {
      return '<div class="mascot"><div class="face" aria-hidden="true">' + mascotHTML + '</div><p>' + esc(text) + '</p></div>';
    }
    function shuffleIdx(n) {
      var a = [], i, j, t;
      for (i = 0; i < n; i++) { a.push(i); }
      for (i = n - 1; i > 0; i--) { j = Math.floor(st.rng() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
      return a;
    }
    function isEnglishText(s) { return /[A-Za-z]/.test(s) && !/[\u0600-\u06FF]/.test(s); }

    function viewIntro() {
      var hist = readHistory();
      var last = hist.length ? hist[0] : null;
      var h = '<h2>اختبار تحديد المستوى</h2>';
      h += '<p class="sub">حوالي ' + MIN_ITEMS + '–' + MAX_ITEMS + ' سؤال في المفردات والقواعد والقراءة والاستماع. الأسئلة بتتظبط على إجاباتك: تصعب لما تجاوب صح وتسهل لما تغلط. الاستماع اختياري وتقدر تتخطاه. لو مش عارف، دوس «مش عارف» — ده بيساعدنا نحدد مستواك بدقة أكتر من التخمين.</p>';
      h += mascotLine(cheers[0]);
      if (last) {
        h += '<p class="note">آخر نتيجة ليك: <bdi dir="ltr">' + esc(last.level) + '</bdi> · ' +
          esc(String(last.at || '').slice(0, 10)) + ' · ثقة ' + esc(last.confidence) + '٪</p>';
      }
      h += '<button class="btn" id="hkppStart">ابدأ الاختبار</button>';
      wrap.innerHTML = h;
      wrap.querySelector('#hkppStart').onclick = function () { next(); };
    }

    function next() {
      if (shouldStop(st)) { return viewResult(); }
      current = pickNext(st);
      if (!current) { return viewResult(); }
      currentOrder = shuffleIdx(current.options.length);
      locked = false;
      viewQuestion();
    }

    function viewQuestion() {
      var n = st.asked.length + 1;
      var pct = Math.round(st.asked.length / MAX_ITEMS * 100);
      var cheerIdx = Math.min(cheers.length - 1, Math.floor(st.asked.length / 5));
      var h = '';
      h += '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + MAX_ITEMS +
        '" aria-valuenow="' + st.asked.length + '"><i style="width:' + pct + '%"></i></div>';
      h += '<div class="meta"><span>سؤال ' + n + '</span><span>' + esc(SKILL_AR[current.skill]) + '</span></div>';
      if (st.asked.length % 5 === 0 && st.asked.length > 0) { h += mascotLine(cheers[cheerIdx]); }
      h += '<div class="card">';
      h += '<p class="kick">' + esc(SKILL_AR[current.skill]) + '</p>';
      if (current.skill === 'listening') {
        h += '<button class="play" id="hkppPlay" type="button">▶ اسمع الجملة</button>';
        h += '<p class="note" id="hkppListenNote" style="margin:0 0 12px">تقدر تسمعها أكتر من مرة قبل ما تجاوب.</p>';
      }
      h += '<p class="q"><span class="' + (isEnglishText(current.q) ? 'en' : '') + '">' + esc(current.q) + '</span></p>';
      currentOrder.forEach(function (optIdx, pos) {
        var txt = current.options[optIdx];
        h += '<button class="opt" type="button" data-pos="' + pos + '"><span class="n">' + (pos + 1) +
          '</span><span class="tx' + (isEnglishText(txt) ? ' en' : '') + '">' + esc(txt) + '</span></button>';
      });
      if (current.skill === 'listening') {
        h += '<button class="dk" id="hkppSkipListen" type="button">تخطي — الاستماع اختياري 💛</button>';
      }
      h += '<button class="dk" id="hkppDK" type="button">مش عارف</button>';
      h += '</div>';
      wrap.innerHTML = h;

      if (current.skill === 'listening') {
        var playBtn = wrap.querySelector('#hkppPlay');
        var note = wrap.querySelector('#hkppListenNote');
        var doSpeak = function () {
          var ok = false;
          if (typeof opts.speak === 'function') { try { ok = opts.speak(current.say) !== false; } catch (e) { ok = false; } }
          else { ok = speakDefault(current.say); }
          if (!ok && note) {
            note.innerHTML = 'الصوت مش متاح على الجهاز ده، فاقرا الجملة دي بدل ما تسمعها: <bdi dir="ltr">' + esc(current.say) + '</bdi>';
          }
        };
        playBtn.onclick = doSpeak;
        if (opts.autoplayListening !== false) { doSpeak(); }
      }
      var btns = wrap.querySelectorAll('.opt');
      Array.prototype.forEach.call(btns, function (b) {
        b.onclick = function () {
          if (locked) { return; }
          locked = true;
          var pos = Number(b.getAttribute('data-pos'));
          answerItem(st, current, currentOrder[pos]);
          next();
        };
      });
      var skipBtn = wrap.querySelector('#hkppSkipListen');
      if (skipBtn) {
        skipBtn.onclick = function () {
          if (locked) { return; }
          locked = true;
          try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
          answerItem(st, current, -2);
          next();
        };
      }
      wrap.querySelector('#hkppDK').onclick = function () {
        if (locked) { return; }
        locked = true;
        answerItem(st, current, -1);
        next();
      };
    }

    function viewResult() {
      if (resultShown) return null; /* النتيجة بتتحسب وتتحفظ مرة واحدة بس */
      resultShown = true;
      var result = finish(st, { dailyMinutes: dailyMinutes, daysPerWeek: opts.daysPerWeek });
      var h = '<h2>نتيجتك</h2>';
      h += mascotLine('خلصنا! ده تقديرنا لمستواك دلوقتي — وكل ما تقرا أكتر، المستوى بيتحرك.');
      h += '<div class="card" style="text-align:center">';
      h += '<p class="kick">مستواك التقديري</p>';
      h += '<div class="big">' + esc(result.level) + '</div>';
      h += '<p style="margin:0;font-weight:800">' + esc(result.levelAr) + ' · ' + esc(result.confidenceAr) +
        ' (<bdi dir="ltr">' + result.confidence + '%</bdi>)</p>';
      h += '<p class="note">' + result.correct + ' إجابة صح من ' + result.total +
        (result.dontKnow ? ' · و«مش عارف» ' + result.dontKnow + ' مرة' : '') + '</p>';
      if (result.borderlineNote) { h += '<p class="note">' + esc(result.borderlineNote) + '</p>'; }
      h += '</div>';

      h += '<div class="card"><p class="kick">مهاراتك</p>';
      SKILLS.forEach(function (s) {
        var sk = result.skills[s];
        h += '<div class="skillrow"><span class="nm">' + esc(SKILL_AR[s]) + '</span>' +
          '<span class="lv">' + esc(sk.level || '—') + '</span>' +
          '<span class="sc">' + (sk.asked ? sk.correct + ' صح من ' + sk.asked : 'اختياري — اتخطى 💛') +
          (sk.dontKnow ? ' · مش عارف ' + sk.dontKnow : '') + '</span></div>';
      });
      h += '<p class="note">تقدير كل مهارة لوحدها تقريبي، لأنه مبني على أسئلة قليلة لكل مهارة.</p></div>';

      h += '<div class="card"><p class="kick">في مستوى ' + esc(result.level) + ' تقدر:</p><ul class="cando">';
      result.canDo.forEach(function (c) { h += '<li>' + esc(c) + '</li>'; });
      h += '</ul></div>';

      h += '<div class="card"><p class="kick">تبدأ منين؟</p>';
      h += '<p style="margin:0;font-size:15px">' + esc(result.startNote) + '</p>';
      if (result.weeksToNext) {
        var w = result.weeksToNext;
        h += '<p class="note">للوصول لـ<bdi dir="ltr">' + esc(w.nextLevel) + '</bdi> بمعدل ' + w.dailyMinutes +
          ' دقيقة في اليوم، ' + w.daysPerWeek + ' أيام في الأسبوع: حوالي <b>' + w.weeksLow + '–' + w.weeksHigh +
          ' أسبوع</b> من الممارسة المنتظمة (تقدير تقريبي مبني على ساعات تعلّم معتادة للمستوى، وبيختلف من شخص للتاني).</p>';
      } else {
        h += '<p class="note">إنت في أعلى مستوى عندنا 🎉 الهدف دلوقتي تحافظ على مستواك وتوسّع تعبيراتك الدقيقة.</p>';
      }
      h += '</div>';

      var missed = result.review.filter(function (r) { return !r.ok && !r.skipped; });
      if (missed.length) {
        h += '<div class="card"><details><summary>راجع اللي فاتك (' + missed.length + ')</summary>';
        missed.forEach(function (r) {
          h += '<div class="rev"><div class="rq">' + esc(r.say ? ('🎧 ' + r.say + '\n' + r.q) : r.q) + '</div>' +
            '<div class="ra">الصح: <bdi dir="ltr">' + esc(r.options[r.answer]) + '</bdi></div>' +
            '<div class="rw">' + esc(r.why) + '</div></div>';
        });
        h += '</details></div>';
      }
      h += '<button class="btn" id="hkppDone">تمام، يلا نبدأ</button>';
      h += '<button class="btn ghost" id="hkppAgain">أعد الاختبار</button>';
      wrap.innerHTML = h;
      wrap.querySelector('#hkppDone').onclick = function () {
        if (doneClicked) return;
        doneClicked = true;
        if (typeof opts.onComplete === 'function') { opts.onComplete(result); }
      };
      wrap.querySelector('#hkppAgain').onclick = function () {
        st = newState(opts); resultShown = false; doneClicked = false;
        viewIntro();
      };
      if (typeof opts.onResult === 'function') { opts.onResult(result); }
      return result;
    }

    viewIntro();
    return {
      restart: function () { st = newState(opts); resultShown = false; doneClicked = false; viewIntro(); },
      state: function () { return st; }
    };
  }

  root.HKPlacementPro = {
    __v: 1,
    render: render,
    bank: BANK,
    levels: LEVELS.slice(),
    skills: SKILLS.slice(),
    skillAr: SKILL_AR,
    canDo: CAN_DO,
    history: readHistory,
    clearHistory: function () { writeHistory([]); },
    estimateWeeks: estimateWeeks,
    /* للاختبار والمراجعة، ولإعادة استخدام نفس البنك في اختبارات نهاية الوحدة/المستوى */
    _engine: {
      newState: newState, pickNext: pickNext, answerItem: answerItem,
      shouldStop: shouldStop, finish: finish, confidenceOf: confidenceOf,
      MIN_ITEMS: MIN_ITEMS, MAX_ITEMS: MAX_ITEMS
    }
  };
})();
