/* ============================================================
   حكايات · عائلات القواعد لكروت الدروس (مؤلَّف بإيد — مش متولّد)
   190 عنوان قاعدة مختلف في الداتا بيتلموا هنا لعائلات نحوية.
   كل عائلة: id · t (regex على عنوان القاعدة + شرحها) · pattern (القالب الإنجليزي
   اللي بيتعرض في الكارت) · formula (سطر عربي قصير) · test (نوع المختبر في gen.js)
   الترتيب مهم: الأخص الأول.
   ============================================================ */
module.exports = [

  /* ---------- الماضي التام والمبني للمجهول التام (لازم قبل الماضي/المجهول) ---------- */
  {
    id: 'past_perf_cont',
    t: [/الماضي التام المستمر/, /had been \+ ?-?ing/i, /had been afraid/i],
    pattern: 'He had been ___ing for hours before the bus came.',
    formula: 'had been + الفعل + ing = حاجة كانت مستمرة قبل حاجة تانية',
    test: 'ing_after_been'
  },
  {
    id: 'passive_perfect',
    t: [/المبني للمجهول التام/, /البناء للمجهول التام/, /had been (delivered|borrowed|removed|made|given|sold|sent)/i],
    pattern: 'The letter had been ___ before I arrived.',
    formula: 'had been + التصريف التالت = حاجة اتعملت لحد قبل حاجة تانية',
    test: 'pp_after_been'
  },
  {
    id: 'passive',
    t: [/المبني للمجهول/, /البناء للمجهول/, /passive/i],
    pattern: 'The door was ___ by the guard.',
    formula: 'المبني للمجهول = be (is / was / were) + التصريف التالت',
    test: 'passive'
  },

  /* ---------- الأزمنة التامة ---------- */
  {
    id: 'pres_perf',
    t: [/المضارع التام/],
    pattern: 'He has ___ already.',
    formula: 'has / have + التصريف التالت',
    test: 'pp_after_have'
  },
  {
    id: 'past_perf',
    t: [/الماضي التام/],
    pattern: 'He had ___ before I arrived.',
    formula: 'had + التصريف التالت = حاجة حصلت قبل حاجة تانية في الماضي',
    test: 'pp_after_had'
  },

  /* ---------- المستمر ---------- */
  {
    id: 'pres_cont',
    t: [/المضارع المستمر/],
    pattern: 'He is ___ now.',
    formula: 'am / is / are + الفعل + ing',
    test: 'ing_after_be'
  },
  {
    id: 'past_cont',
    t: [/الماضي المستمر/],
    pattern: 'He was ___ when I called.',
    formula: 'was / were + الفعل + ing = كان بيعمل حاجة ولحد دلوقتي حاجة تانية حصلت',
    test: 'ing_after_waswere'
  },

  /* ---------- used to / المستقبل / الشرط ---------- */
  {
    id: 'used_to',
    t: [/used to/i],
    pattern: 'I used to ___, but now I don\u2019t.',
    formula: 'used to + الفعل المجرد = عادة كانت في الماضي وبطلت',
    test: 'used_to'
  },
  {
    id: 'conditional',
    t: [/الشرط/],
    pattern: 'If I had known, I would have ___.',
    formula: 'الشرط: if + ماضي / had + التصريف التالت · والنتيجة would (have) + الفعل',
    test: 'conditional'
  },
  {
    id: 'future_will',
    t: [/will للمستقبل/i, /المستقبل بـ will/i, /المستقبل البسيط/i],
    pattern: 'Tomorrow I will ___ early.',
    formula: 'will + الفعل المجرد',
    test: 'will'
  },
  {
    id: 'would',
    t: [/would/i],
    pattern: 'He said he would ___ later.',
    formula: 'would + الفعل المجرد (مستقبل في الماضي أو طلب مؤدب)',
    test: 'would'
  },

  /* ---------- الماضي والمضارع البسيط ---------- */
  {
    id: 'past_neg',
    t: [/did not|didn't/i, /النفي في الماضي/i],
    pattern: 'He did not ___ the letter.',
    formula: 'did not + الفعل المجرد (من غير ed)',
    test: 'after_not'
  },
  {
    id: 'pres_neg',
    t: [/النفي في المضارع/i, /does not|don't|doesn\u2019t/i, /النفي بـ does/i],
    pattern: 'He does not ___ coffee.',
    formula: 'does not / do not + الفعل المجرد (من غير s)',
    test: 'after_not'
  },
  {
    id: 'past_simple',
    t: [/الماضي البسيط/],
    pattern: 'He ___ yesterday.',
    formula: 'الماضي البسيط: الفعل + ed · والأفعال الشاذة بتتغير (go → went)',
    test: 'past'
  },
  {
    id: 'pres3',
    t: [/المضارع البسيط.*(he|she|it)/i, /he \/ it/i, /بنزود s/i, /مع he و it/i],
    pattern: 'He ___s every day.',
    formula: 'he / she / it ← الفعل بياخد s',
    test: 'pres3'
  },
  {
    id: 'pres_plural',
    t: [/المضارع البسيط.*(they|we)/i, /الحاضر البسيط مع they/i],
    pattern: 'They ___ every day.',
    formula: 'I / we / they / you ← الفعل بيفضل زي ما هو',
    test: 'pres_base'
  },
  {
    id: 'pres_simple',
    t: [/المضارع البسيط/, /الحاضر البسيط/],
    pattern: 'He ___s / They ___ every day.',
    formula: 'he / she / it بياخد s · والباقي بيفضل زي ما هو',
    test: 'pres_any'
  },

  /* ---------- أفعال مساعدة ---------- */
  {
    id: 'modal',
    t: [/can \/ cannot/i, /^can$/i, /must/i, /may \/ might/i, /might/i, /should/i, /be able to/i, /would like/i],
    pattern: 'You can ___ here.',
    formula: 'can / must / may / should + الفعل المجرد',
    test: 'modal'
  },
  {
    id: 'imperative',
    t: [/الأمر/, /Imperative/i, /أمر الفعل/],
    pattern: '___ the door, please.',
    formula: 'الأمر = الفعل المجرد في أول الجملة',
    test: 'imperative'
  },
  {
    id: 'there_be',
    t: [/there is/i, /there are/i],
    pattern: 'There ___ two shops in the street.',
    formula: 'there is + مفرد · there are + جمع',
    test: 'there_be'
  },
  /* ---------- التراكيب ---------- */
  {
    id: 'relative',
    t: [/وصل/i, /relative/i, /which/i, /who /i],
    pattern: 'The man ___ lives next door is a doctor.',
    formula: 'who للناس · which للأشياء · that للاتنين',
    test: 'relative'
  },
  {
    id: 'inversion',
    t: [/التقديم/, /inversion/i],
    pattern: 'Never ___ I seen such a thing.',
    formula: 'بعد Never / Rarely بنقدّم الفعل المساعد على الفاعل',
    test: 'inversion'
  },
  {
    id: 'reported',
    t: [/المنقول/, /reported speech/i, /said that/i],
    pattern: 'He ___ me that he was tired.',
    formula: 'الكلام المنقول: said / told + الجملة بماضي',
    test: 'reported'
  },
  {
    id: 'as_if',
    t: [/as if/i],
    pattern: 'He looked at me as if he ___.',
    formula: 'as if = كأنه — وبعدها ماضي لو الحكاية مش حقيقية',
    test: 'as_if'
  },
  {
    id: 'comparison',
    t: [/المقارنة/, /التفضيل/, /comparative/i, /superlative/i],
    pattern: 'This street is ___ than that one.',
    formula: 'المقارنة: er + than · التفضيل: the + est',
    test: 'comparison'
  },
  {
    id: 'wish',
    t: [/wish/i],
    pattern: 'I wish I ___ more time.',
    formula: 'wish + ماضي = أمنية على حاجة مش موجودة',
    test: 'wish'
  },
  {
    id: 'deduction',
    t: [/الاستنتاج/],
    pattern: 'He must have ___ early.',
    formula: 'must have / might have + التصريف التالت = استنتاج عن حاجة حصلت',
    test: 'pp_after_have'
  },
  {
    id: 'whoever',
    t: [/whoever/i, /whatever/i, /whenever/i],
    pattern: '___ comes first gets the seat.',
    formula: 'whoever / whatever = أي حد / أي حاجة',
    test: 'whoever'
  },

  /* ---------- كلمات وظيفية ---------- */
  {
    id: 'purpose',
    t: [/الغرض/, /so that/i],
    pattern: 'I left early ___ catch the bus.',
    formula: 'الغرض: to + فعل · أو so that + جملة',
    test: 'purpose'
  },
  {
    id: 'reason',
    t: [/because/i, /السبب/],
    pattern: 'He stayed home ___ he was sick.',
    formula: 'because / since / as = عشان',
    test: 'reason'
  },
  {
    id: 'result',
    t: [/so \(/, /so \/ such/i, /so \+/, /النتيجة/],
    pattern: 'It was so cold ___ we stayed inside.',
    formula: 'so / such ... that = للنتيجة',
    test: 'result'
  },
  {
    id: 'concession',
    t: [/though/i, /although/i, /however/i, /الاستدراك/],
    pattern: '___ it was raining, we went out.',
    formula: 'though / although = رغم إن',
    test: 'concession'
  },
  {
    id: 'time_clauses',
    t: [/الظروف الزمنية/, /جمل الوقت/, /before \/ after/i, /while/i, /until/i],
    pattern: 'We left ___ the rain started.',
    formula: 'before / after / when / while / until = روابط وقت',
    test: 'time'
  },
  {
    id: 'adverbs_freq',
    t: [/ظروف التكرار/],
    pattern: 'He ___ walks to work.',
    formula: 'always / often / sometimes / never = قد إيه الحاجة بتتكرر',
    test: 'adverbs'
  },
  {
    id: 'articles',
    t: [/a \/ an \/ the/i, /أداة/],
    pattern: 'She bought ___ apple and a book.',
    formula: 'a قبل الساكن · an قبل المتحرك · the لحاجة معروفة',
    test: 'articles'
  },
  {
    id: 'prep',
    t: [/حروف الجر/, /at \/ in \/ on/i],
    pattern: 'He arrived ___ the morning.',
    formula: 'in / on / at = حروف جر للوقت والمكان',
    test: 'prep'
  },
  {
    id: 'quant',
    t: [/How much/i, /How many/i, /الأعداد والكميات/, /both \/ neither/i, /less than/i, /enough/i],
    pattern: 'How ___ money do you need?',
    formula: 'much للكمية · many للعدد · both / neither للاتنين',
    test: 'quant'
  },
  {
    id: 'possessive',
    t: [/my \/ your/i, /الضمائر/, /him \/ his/i, /its \/ it/i, /himself/i, /الملكية/, /الاسم المركب/],
    pattern: 'This is ___ book. (he)',
    formula: 'my / your / his / her · him / his · himself',
    test: 'possessive'
  },

  /* ---------- عائلات إضافية ---------- */
  {
    id: 'demonstrative',
    t: [/this \/ that/i, /these \/ those/i],
    pattern: '___ books are for young boys.',
    formula: 'this / that للمفرد · these / those للجمع',
    test: 'demonstrative'
  },
  {
    id: 'like_ing',
    t: [/like \/ love \+/, /love \+ الفعل/i],
    pattern: 'He likes ___ football.',
    formula: 'like / love + الفعل + ing',
    test: 'like_ing'
  },
  {
    id: 'want_to',
    t: [/want to/i, /want \+ to/i, /need \+ /i, /promise \+ to/i],
    pattern: 'He wants ___ early.',
    formula: 'want / need / promise + to + الفعل المجرد',
    test: 'want_to'
  },
  {
    id: 'prep_word',
    t: [/^about/i, /^against/i, /عن$/, /^at$/i],
    pattern: 'He talked ___ the problem.',
    formula: 'about / against / of / for = حروف جر',
    test: 'prep_word'
  },
  {
    id: 'pronoun_it',
    t: [/it \/ they/i, /للأشياء/i],
    pattern: 'The keys? I put ___ on the table.',
    formula: 'it للمفرد · they / them للجمع',
    test: 'pronoun_it'
  },
  {
    id: 'one_others',
    t: [/one \/ the others/i, /one \/ others/i],
    pattern: 'One of them left, and the ___ stayed.',
    formula: 'one = واحد · the others = الباقيين',
    test: 'one_others'
  },
  {
    id: 'was_were',
    t: [/was \/ were/i],
    pattern: 'The room ___ quiet last night.',
    formula: 'was مع المفرد · were مع الجمع',
    test: 'was_were'
  },
  {
    id: 'hedge',
    t: [/perhaps/i, /probably/i],
    pattern: 'He is ___ at home now.',
    formula: 'perhaps / probably / maybe = يمكن',
    test: 'hedge'
  },

  {
    id: 'question',
    t: [/السؤال/, /السؤال بـ/, /سؤال/i],
    pattern: '___ you like coffee?',
    formula: 'السؤال: Do / Does / Did في الأول',
    test: 'question'
  },

  /* ---------- مش نحوي: بيتشال ---------- */
  { id: 'skip_nominalisation', skip: true, t: [/الاسم المجرد/, /nominalisation/i] },
  { id: 'skip_style', skip: true, t: [/التراكيب الوصفية/, /participial/i, /الصفة المتقدمة/, /fronted adjective/i] }
];
