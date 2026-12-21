/* ============ المستويات ============ */
var LEVELS=[
 {code:"A1",name:"مبتدئ",desc:"جمل قصيرة وكلمات أساسية"},
 {code:"B1",name:"متوسط",desc:"قصة أطول وجمل مركبة"}
];
/* ============ بيانات القصص (محتوى أصلي لـ علم ببساطة) ============ */
var STORIES=[
{
 id:"cat", level:"A1", levelAr:"مبتدئ", minutes:2, art:"cat",
 title:"The Cat on the Balcony", titleAr:"قطة على البلكونة",
 chapters:[
  {title:"الفصل الأول · الصبح", sentences:[
   {en:"Every morning, Sara sits on her balcony with a cup of tea.", ar:"كل صباح، سارة بتقعد على البلكونة بكوباية شاي."},
   {en:"One day, a small cat jumps onto the wall.", ar:"في يوم، قطة صغيرة نطّت على الحيطة."},
   {en:"The cat is thin and wet from the rain.", ar:"القطة رفيعة ومبلولة من المطر."},
   {en:"Sara gives it some milk, and the cat drinks quickly.", ar:"سارة إدتها شوية لبن، والقطة شربت بسرعة."}
  ]},
  {title:"الفصل التاني · كل يوم", sentences:[
   {en:"Then it sleeps on her chair for two hours.", ar:"بعد كده نامت على كرسيها لمدة ساعتين."},
   {en:"Now the cat comes every day.", ar:"دلوقتي القطة بتيجي كل يوم."},
   {en:"Sara calls her Nour.", ar:"سارة سمّتها نور."},
   {en:"Nour is not a guest anymore. She is family.", ar:"نور مش ضيفة خلاص. هي بقت من العيلة."}
  ]}
 ],
 gloss:{every:"كل",morning:"صباح",sara:"سارة (اسم)",sits:"بتقعد / بتجلس",on:"على",her:"بتاعها / ـها",balcony:"بلكونة / شرفة",with:"مع",a:"أداة نكرة (واحد)",cup:"كوباية / فنجان",of:"من / بتاع",tea:"شاي",one:"واحد",day:"يوم",small:"صغير",cat:"قطة",jumps:"بتنط / تقفز",onto:"على / فوق",the:"أداة تعريف (الـ)",wall:"حيطة / سور",is:"يكون / هو",thin:"رفيع / نحيف",and:"و",wet:"مبلول",from:"من",rain:"مطر",gives:"بتدي",it:"ـه (لغير العاقل)",some:"شوية",milk:"لبن",drinks:"بيشرب",quickly:"بسرعة",then:"بعد كده",sleeps:"بينام",chair:"كرسي",for:"لمدة",two:"اتنين",hours:"ساعات",now:"دلوقتي",comes:"بييجي",calls:"بتنادي / بتسمّي",nour:"نور (اسم)",not:"مش / لا",guest:"ضيف",anymore:"بعد كده / خلاص",she:"هي",family:"عيلة"},
 key:[{w:"balcony",ar:"بلكونة / شرفة"},{w:"thin",ar:"رفيع / نحيف"},{w:"wet",ar:"مبلول"},{w:"quickly",ar:"بسرعة"},{w:"guest",ar:"ضيف"},{w:"family",ar:"عيلة"}]
},
{
 id:"bus", level:"A1", levelAr:"مبتدئ", minutes:3, art:"bus",
 title:"The Bus Was Late", titleAr:"الأتوبيس اتأخر",
 chapters:[
  {title:"الفصل الأول · الاستنى", sentences:[
   {en:"Yesterday, Ali waited for the bus for a long time.", ar:"امبارح، علي استنى الأتوبيس وقت طويل."},
   {en:"The bus was late, and he looked at his watch.", ar:"الأتوبيس كان متأخر، وبصّ على ساعته."},
   {en:"His exam started at nine, and he felt worried.", ar:"امتحانه كان بيبدأ الساعة تسعة، وحسّ إنه قلقان."},
   {en:"Then a man in a small car stopped next to him.", ar:"بعدها راجل في عربية صغيرة وقف جنبه."}
  ]},
  {title:"الفصل التاني · الطريق", sentences:[
   {en:"\"I can take you,\" the man said.", ar:"\"أنا أقدر أوصّلك\"، الراجل قال."},
   {en:"Ali was afraid, but he said yes.", ar:"علي كان خايف، بس قال أيوه."},
   {en:"They arrived at eight forty, and Ali ran to his class.", ar:"وصلوا الساعة تمانية وأربعين، وعلي جري على فصله."},
   {en:"The man did not take any money.", ar:"الراجل مخدش أي فلوس."},
   {en:"Some people are kind.", ar:"فيه ناس طيبين."}
  ]}
 ],
 gloss:{yesterday:"امبارح",ali:"علي (اسم)",waited:"استنى",for:"لمدة",the:"أداة تعريف (الـ)",bus:"أتوبيس",long:"طويل",time:"وقت",was:"كان",late:"متأخر",and:"و",he:"هو",looked:"بصّ",at:"على / في",his:"بتاعه",watch:"ساعة (يد)",exam:"امتحان",started:"بدأ",nine:"تسعة",felt:"حسّ",worried:"قلقان",then:"بعدها",a:"أداة نكرة (واحد)",man:"راجل",in:"في / جوه",small:"صغير",car:"عربية",stopped:"وقف",next:"جنب",to:"لـ / على",him:"ـه / ليه",i:"أنا",can:"أقدر",take:"آخد / أوصّل",you:"أنت / ـك",said:"قال",afraid:"خايف",but:"بس / لكن",yes:"أيوه",they:"هم",arrived:"وصلوا",eight:"تمانية",forty:"أربعين",ran:"جري",his2:"بتاعه",class:"فصل / محاضرة",did:"فعل مساعد للماضي (نفي)",not:"مش",any:"أي",money:"فلوس",some:"فيه / بعض",people:"ناس",are:"بيبقوا / بيكونوا",kind:"طيبين"},
 key:[{w:"waited",ar:"استنى"},{w:"late",ar:"متأخر"},{w:"worried",ar:"قلقان"},{w:"afraid",ar:"خايف"},{w:"arrived",ar:"وصل"},{w:"kind",ar:"طيب"}]
},
{
 id:"train", level:"B1", levelAr:"متوسط", minutes:5, art:"train",
 title:"The Night Train to Alexandria", titleAr:"قطر الليل لإسكندرية",
 chapters:[
  {title:"الفصل الأول · التذكرة", sentences:[
   {en:"Rania had not seen her father for two years.", ar:"رانيا ماشافتش أبوها من سنتين."},
   {en:"When she finally got a ticket for the night train, she packed a small bag and left the office early.", ar:"لما أخيرًا خدت تذكرة قطر الليل، حزمت شنطة صغيرة وسابت المكتب بدري."},
   {en:"The station was crowded, and the air smelled of coffee and diesel.", ar:"المحطة كانت زحمة، والهوا ريحته قهوة وسولار."},
   {en:"She found her seat beside an old man who was reading a newspaper.", ar:"لقيت مكانها جنب راجل كبير كان بيقرأ جريدة."},
   {en:"He asked her where she was going.", ar:"سألها رايحة فين."}
  ]},
  {title:"الفصل التاني · نص الليل", sentences:[
   {en:"\"To Alexandria,\" she said. \"My father is sick.\"", ar:"\"إسكندرية\"، قالت. \"أبويا عيان.\""},
   {en:"The man nodded and said nothing more.", ar:"الراجل يومأ براسه ومقالش حاجة تانية."},
   {en:"At midnight, the train stopped in the middle of the desert.", ar:"نص الليل، القطر وقف في وسط الصحرا."},
   {en:"Everyone woke up and looked out of the windows.", ar:"كل الناس صحّوا وبصّوا من الشبابيك."},
   {en:"The lights of a village were shining far away.", ar:"أنوار قرية بعيدة كانت بتنوّر."}
  ]},
  {title:"الفصل التالت · الصبح", sentences:[
   {en:"Rania felt calm.", ar:"رانيا حسّت بهدوء."},
   {en:"She had been afraid of this trip for months, but now she only wanted to arrive.", ar:"كانت خايفة من الرحلة دي لشهور، بس دلوقتي هي عايزة توصل وبس."},
   {en:"In the morning, the sea appeared.", ar:"الصبح، البحر ظهر."},
   {en:"Her father was waiting at the gate, thinner than she remembered.", ar:"أبوها كان مستني عند البوابة، أرفع من اللي هي فاكراه."},
   {en:"He smiled and opened his arms.", ar:"ابتسم وفتح دراعاته."}
  ]}
 ],
 gloss:{rania:"رانيا (اسم)",had:"كان (فعل مساعد للماضي التام)",not:"مش",seen:"شافت",her:"بتاعها / ـها",father:"أبوها",for:"لمدة",two:"اتنين",years:"سنين",when:"لما",she:"هي",finally:"أخيرًا",got:"خدت",ticket:"تذكرة",the:"أداة تعريف (الـ)",night:"ليلي",train:"قطر",packed:"حزمت",a:"أداة نكرة",small:"صغير",bag:"شنطة",and:"و",left:"سابت / غادرت",office:"مكتب",early:"بدري",station:"محطة",was:"كان",crowded:"زحمة",air:"هوا",smelled:"ريحته",of:"من",coffee:"قهوة",diesel:"سولار",found:"لقيت",seat:"مكان / كرسي",beside:"جنب",an:"أداة نكرة",old:"كبير في السن",man:"راجل",who:"اللي",reading:"بيقرأ",newspaper:"جريدة",asked:"سأل",where:"فين",going:"رايحة",to:"إلى",alexandria:"إسكندرية",my:"بتاعي",sick:"عيان / مريض",nodded:"يومأ براسه",nothing:"ولا حاجة",more:"أكتر",at:"في / الساعة",midnight:"نص الليل",stopped:"وقف",in:"في",middle:"وسط",desert:"صحرا",everyone:"كل الناس",woke:"صحّوا",up:"فوق",looked:"بصّوا",out:"برا",windows:"شبابيك",lights:"أنوار",village:"قرية",were:"كانوا",shining:"بتنوّر / لامعة",far:"بعيد",away:"بعيد",felt:"حسّت",calm:"هادية",been:"كان (had been)",afraid:"خايفة",this:"ده / دي",trip:"رحلة",months:"شهور",but:"بس / لكن",now:"دلوقتي",only:"بس / فقط",wanted:"عايزة",arrive:"توصل",morning:"صبح",sea:"بحر",appeared:"ظهر",waiting:"مستني",gate:"بوابة",thinner:"أرفع / أنحف",than:"من",remembered:"فاكرة",smiled:"ابتسم",opened:"فتح",arms:"دراعاته",he:"هو",said:"قال"}
},
];
