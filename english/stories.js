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

/* ============ كلمات اليوم ============ */
var WOD=[
 {en:"whisper",ar:"يهمس",ex:"She whispered so the baby would not wake up."},
 {en:"brave",ar:"شجاع",ex:"It was a brave decision, and he did not regret it."},
 {en:"crowded",ar:"زحمة / مليان ناس",ex:"The metro was crowded at eight in the morning."},
 {en:"borrow",ar:"يستلف",ex:"Can I borrow your pen for a minute?"},
 {en:"promise",ar:"يوعد / وعد",ex:"He promised to call her when he arrived."},
 {en:"shy",ar:"خجول",ex:"He is shy, so he does not talk much in meetings."},
 {en:"hurry",ar:"يستعجل",ex:"We had to hurry to catch the last bus."},
 {en:"quiet",ar:"هادي",ex:"The street was quiet after midnight."},
 {en:"proud",ar:"فخور",ex:"Her mother was proud of her results."},
 {en:"decide",ar:"يقرر",ex:"She decided to study one hour every night."},
 {en:"notice",ar:"يلاحظ",ex:"I did not notice the sign on the door."},
 {en:"kindness",ar:"طِيبة",ex:"A small kindness can change someone's whole day."},
 {en:"prepare",ar:"يجهّز",ex:"He prepared his bag the night before the trip."},
 {en:"lonely",ar:"وحيد",ex:"The old man felt lonely in the big house."},
 {en:"improve",ar:"يحسّن",ex:"Reading stories every day will improve your English."},
 {en:"almost",ar:"تقريبًا",ex:"I almost forgot my keys at home."},
 {en:"careful",ar:"حريص / حذر",ex:"Be careful with the hot water."},
 {en:"explain",ar:"يشرح",ex:"Can you explain this word to me?"},
 {en:"wait",ar:"يستنى",ex:"We waited for the doctor for an hour."},
 {en:"worry",ar:"يقلق",ex:"Do not worry, there is still time."}
];

/* ============ رسومات القصص (SVG) ============ */
var ART={
 cat:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="0.55" stop-color="#ffb877"/><stop offset="1" stop-color="#f79a5e"/></linearGradient></defs><rect width="400" height="200" fill="url(#sky1)"/><circle cx="312" cy="58" r="30" fill="#fff3d6" opacity="0.95"/><circle cx="312" cy="58" r="44" fill="#fff3d6" opacity="0.25"/><g fill="#e8865a" opacity="0.55"><rect x="0" y="120" width="46" height="80"/><rect x="52" y="100" width="34" height="100"/><rect x="92" y="132" width="40" height="68"/><rect x="330" y="112" width="38" height="88"/><rect x="372" y="134" width="28" height="66"/></g><rect x="140" y="96" width="120" height="104" fill="#c9704a" opacity="0.75"/><g fill="#a9583a" opacity="0.5"><rect x="150" y="108" width="18" height="22" rx="3"/><rect x="178" y="108" width="18" height="22" rx="3"/><rect x="206" y="108" width="18" height="22" rx="3"/></g><rect x="120" y="150" width="160" height="10" rx="4" fill="#7d4a33"/><g stroke="#7d4a33" stroke-width="5" stroke-linecap="round"><line x1="126" y1="160" x2="126" y2="200"/><line x1="274" y1="160" x2="274" y2="200"/><line x1="200" y1="160" x2="200" y2="200"/></g><g stroke="#7d4a33" stroke-width="4" opacity="0.85"><line x1="122" y1="176" x2="278" y2="176"/></g><g transform="translate(196,126)"><ellipse cx="0" cy="12" rx="24" ry="15" fill="#4a3b52"/><circle cx="0" cy="-4" r="13" fill="#4a3b52"/><path d="M-12,-12 L-9,-26 L-2,-15 Z" fill="#4a3b52"/><path d="M12,-12 L9,-26 L2,-15 Z" fill="#4a3b52"/><path d="M22,14 q16,-6 12,-22" stroke="#4a3b52" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-5" cy="-6" r="2" fill="#ffd9a8"/><circle cx="5" cy="-6" r="2" fill="#ffd9a8"/></g><g transform="translate(150,132)"><rect x="-12" y="0" width="24" height="16" rx="4" fill="#fff" opacity="0.95"/><path d="M12,4 q10,4 0,9" stroke="#fff" stroke-width="4" fill="none"/><ellipse cx="0" cy="0" rx="12" ry="4" fill="#f4e6d2"/></g></svg>',
 bus:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22306b"/><stop offset="1" stop-color="#5a4a86"/></linearGradient><linearGradient id="glow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></linearGradient></defs><rect width="400" height="200" fill="url(#sky2)"/><g fill="#fff" opacity="0.7"><circle cx="40" cy="30" r="2"/><circle cx="90" cy="18" r="1.6"/><circle cx="150" cy="34" r="1.8"/><circle cx="230" cy="22" r="1.5"/><circle cx="300" cy="40" r="2"/><circle cx="356" cy="26" r="1.6"/></g><rect x="0" y="150" width="400" height="50" fill="#1b2350"/><path d="M0,150 h400" stroke="#39406e" stroke-width="3"/><polygon points="60,60 150,150 0,150 0,60" fill="url(#glow2)"/><g><rect x="58" y="52" width="6" height="98" fill="#39406e"/><circle cx="61" cy="52" r="9" fill="#ffe6a8"/><circle cx="61" cy="52" r="16" fill="#ffe6a8" opacity="0.25"/></g><g transform="translate(196,86)"><rect x="0" y="0" width="150" height="66" rx="12" fill="#f0a03c"/><rect x="0" y="34" width="150" height="32" rx="8" fill="#e08a28"/><g fill="#ffe6b0"><rect x="12" y="10" width="28" height="20" rx="4"/><rect x="48" y="10" width="28" height="20" rx="4"/><rect x="84" y="10" width="28" height="20" rx="4"/><rect x="120" y="10" width="20" height="20" rx="4"/></g><circle cx="34" cy="68" r="11" fill="#232b55"/><circle cx="34" cy="68" r="4" fill="#8b93bd"/><circle cx="118" cy="68" r="11" fill="#232b55"/><circle cx="118" cy="68" r="4" fill="#8b93bd"/><rect x="146" y="40" width="6" height="10" rx="3" fill="#fff3c4"/></g><g transform="translate(112,96)"><circle cx="0" cy="-26" r="9" fill="#2b3160"/><path d="M-8,-16 h16 l3,26 h-22 z" fill="#2b3160"/><path d="M-9,-14 l-6,16" stroke="#2b3160" stroke-width="5" stroke-linecap="round"/><path d="M9,-14 l7,14" stroke="#2b3160" stroke-width="5" stroke-linecap="round"/><circle cx="-16" cy="-2" r="5" fill="#ffd9a8"/></g></svg>',
 train:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1330"/><stop offset="0.6" stop-color="#1b2551"/><stop offset="1" stop-color="#2a3468"/></linearGradient><linearGradient id="warm3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffc35c"/></linearGradient><radialGradient id="glow3"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="200" fill="url(#sky3)"/><circle cx="318" cy="44" r="18" fill="#f4e7c3"/><circle cx="318" cy="44" r="30" fill="#f4e7c3" opacity="0.12"/><g fill="#fff" opacity="0.8"><circle cx="36" cy="28" r="1.7"/><circle cx="92" cy="46" r="1.4"/><circle cx="146" cy="22" r="1.6"/><circle cx="204" cy="38" r="1.3"/><circle cx="262" cy="26" r="1.5"/><circle cx="372" cy="92" r="1.4"/><circle cx="60" cy="66" r="1.2"/></g><path d="M0,150 q60,-24 140,-8 q80,16 150,-6 q60,-18 110,-2 v66 H0 Z" fill="#161f45"/><path d="M0,164 q90,-12 180,2 q100,14 220,-6 v40 H0 Z" fill="#101736"/><rect x="0" y="168" width="400" height="4" fill="#3b4675"/><rect x="0" y="176" width="400" height="3" fill="#2c3559"/><g fill="#2c3559"><rect x="14" y="168" width="5" height="10"/><rect x="44" y="168" width="5" height="10"/><rect x="74" y="168" width="5" height="10"/><rect x="104" y="168" width="5" height="10"/><rect x="134" y="168" width="5" height="10"/><rect x="164" y="168" width="5" height="10"/><rect x="194" y="168" width="5" height="10"/><rect x="224" y="168" width="5" height="10"/><rect x="254" y="168" width="5" height="10"/><rect x="284" y="168" width="5" height="10"/><rect x="314" y="168" width="5" height="10"/><rect x="344" y="168" width="5" height="10"/><rect x="374" y="168" width="5" height="10"/></g><ellipse cx="150" cy="150" rx="120" ry="26" fill="url(#glow3)"/><g><rect x="18" y="112" width="196" height="48" rx="9" fill="#2f6ea8"/><rect x="18" y="112" width="196" height="10" rx="5" fill="#3b81c1"/><rect x="24" y="146" width="184" height="10" rx="4" fill="#255a8d"/><g fill="url(#warm3)"><rect x="32" y="124" width="26" height="18" rx="3"/><rect x="66" y="124" width="26" height="18" rx="3"/><rect x="100" y="124" width="26" height="18" rx="3"/><rect x="134" y="124" width="26" height="18" rx="3"/><rect x="168" y="124" width="26" height="18" rx="3"/></g><rect x="14" y="118" width="6" height="40" rx="3" fill="#1d3f63"/><circle cx="52" cy="162" r="9" fill="#0d1430"/><circle cx="52" cy="162" r="3" fill="#5a6499"/><circle cx="112" cy="162" r="9" fill="#0d1430"/><circle cx="112" cy="162" r="3" fill="#5a6499"/><circle cx="172" cy="162" r="9" fill="#0d1430"/><circle cx="172" cy="162" r="3" fill="#5a6499"/></g><g><rect x="222" y="100" width="122" height="60" rx="8" fill="#356f9f"/><rect x="222" y="100" width="122" height="9" rx="4" fill="#4587bd"/><rect x="252" y="78" width="52" height="26" rx="5" fill="#2f6ea8"/><rect x="258" y="84" width="40" height="14" rx="3" fill="url(#warm3)"/><rect x="300" y="66" width="14" height="36" rx="4" fill="#1d3f63"/><rect x="296" y="62" width="22" height="8" rx="3" fill="#1d3f63"/><circle cx="352" cy="120" r="10" fill="#ffe9a8" opacity="0.95"/><circle cx="352" cy="120" r="18" fill="#ffe9a8" opacity="0.25"/><polygon points="362,112 400,96 400,146 362,128" fill="#ffe9a8" opacity="0.22"/><rect x="330" y="140" width="16" height="10" rx="2" fill="#1d3f63"/><circle cx="248" cy="162" r="10" fill="#0d1430"/><circle cx="248" cy="162" r="3.5" fill="#5a6499"/><circle cx="296" cy="162" r="10" fill="#0d1430"/><circle cx="296" cy="162" r="3.5" fill="#5a6499"/><circle cx="336" cy="162" r="10" fill="#0d1430"/><circle cx="336" cy="162" r="3.5" fill="#5a6499"/></g><g fill="#ffd98a"><circle cx="120" cy="104" r="1.6" opacity="0.7"/><circle cx="200" cy="96" r="1.3" opacity="0.6"/></g></svg>'
};
