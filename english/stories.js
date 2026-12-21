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
  key:[{w:"ticket",ar:"تذكرة"},{w:"station",ar:"محطة"},{w:"midnight",ar:"نص الليل"},{w:"desert",ar:"صحرا"},{w:"calm",ar:"هادية"},{w:"arrive",ar:"توصل"}],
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
 gloss:{rania:"رانيا (اسم)",is:"يكون",his:"بتاعه",had:"كان (فعل مساعد للماضي التام)",not:"مش",seen:"شافت",her:"بتاعها / ـها",father:"أبوها",for:"لمدة",two:"اتنين",years:"سنين",when:"لما",she:"هي",finally:"أخيرًا",got:"خدت",ticket:"تذكرة",the:"أداة تعريف (الـ)",night:"ليلي",train:"قطر",packed:"حزمت",a:"أداة نكرة",small:"صغير",bag:"شنطة",and:"و",left:"سابت / غادرت",office:"مكتب",early:"بدري",station:"محطة",was:"كان",crowded:"زحمة",air:"هوا",smelled:"ريحته",of:"من",coffee:"قهوة",diesel:"سولار",found:"لقيت",seat:"مكان / كرسي",beside:"جنب",an:"أداة نكرة",old:"كبير في السن",man:"راجل",who:"اللي",reading:"بيقرأ",newspaper:"جريدة",asked:"سأل",where:"فين",going:"رايحة",to:"إلى",alexandria:"إسكندرية",my:"بتاعي",sick:"عيان / مريض",nodded:"يومأ براسه",nothing:"ولا حاجة",more:"أكتر",at:"في / الساعة",midnight:"نص الليل",stopped:"وقف",in:"في",middle:"وسط",desert:"صحرا",everyone:"كل الناس",woke:"صحّوا",up:"فوق",looked:"بصّوا",out:"برا",windows:"شبابيك",lights:"أنوار",village:"قرية",were:"كانوا",shining:"بتنوّر / لامعة",far:"بعيد",away:"بعيد",felt:"حسّت",calm:"هادية",been:"كان (had been)",afraid:"خايفة",this:"ده / دي",trip:"رحلة",months:"شهور",but:"بس / لكن",now:"دلوقتي",only:"بس / فقط",wanted:"عايزة",arrive:"توصل",morning:"صبح",sea:"بحر",appeared:"ظهر",waiting:"مستني",gate:"بوابة",thinner:"أرفع / أنحف",than:"من",remembered:"فاكرة",smiled:"ابتسم",opened:"فتح",arms:"دراعاته",he:"هو",said:"قال"}
},

{
 id:"key", level:"A1", levelAr:"مبتدئ", minutes:2, art:"door",
 title:"The Missing Key", titleAr:"المفتاح الضايع",
 chapters:[
  {title:"الفصل الأول · عند الباب", sentences:[
   {en:"Omar comes home after a long day.", ar:"عمر رجع البيت بعد يوم طويل."},
   {en:"He looks in his bag, but the key is not there.", ar:"بص في شنطته، بس المفتاح مش موجود."},
   {en:"He waits outside the door and thinks.", ar:"استنى برا الباب وفكّر."},
   {en:"Then he remembers: his mother has a key.", ar:"بعدها افتكر: مامته عندها مفتاح."}
  ]},
  {title:"الفصل التاني · كوباية شاي", sentences:[
   {en:"He calls her, and she is happy to help.", ar:"كلّمها، وهي بقت مبسوطة إنها تساعد."},
   {en:"She comes with the key and a cup of tea.", ar:"جت بالمفتاح وكوباية شاي."},
   {en:"They sit in the kitchen and talk about the day.", ar:"قعدوا في المطبخ واتكلموا عن اليوم."},
   {en:"Omar is tired, but he is not sad anymore.", ar:"عمر تعبان، بس مش زعلان خلاص."}
  ]}
 ],
 gloss:{omar:"عمر (اسم)",comes:"يجي / يرجع",home:"بيت",after:"بعد",a:"أداة نكرة",long:"طويل",day:"يوم",he:"هو",looks:"يبص",in:"في / جوه",his:"بتاعه",bag:"شنطة",but:"بس / لكن",the:"أداة تعريف (الـ)",key:"مفتاح",is:"يكون",not:"مش",there:"هناك / موجود",waits:"يستنى",outside:"برا",door:"باب",and:"و",thinks:"يفكر",then:"بعدها",remembers:"يفتكر",mother:"أم / ماما",has:"عنده",calls:"يكلم / يتصل",her:"بتاعها / ـها",she:"هي",happy:"مبسوط",to:"عشان / لـ",help:"يساعد",with:"مع",cup:"كوباية",of:"من / بتاع",tea:"شاي",they:"هم",sit:"يقعدوا",kitchen:"مطبخ",talk:"يتكلموا",about:"عن",tired:"تعبان",sad:"زعلان",anymore:"خلاص / بعد كده"},
 key:[{w:"missing",ar:"ضايع / ناقص"},{w:"remembers",ar:"يفتكر"},{w:"waits",ar:"يستنى"},{w:"outside",ar:"برا"},{w:"tired",ar:"تعبان"}]
},
{
 id:"seat", level:"A1", levelAr:"مبتدئ", minutes:2, art:"bus",
 title:"A Small Kindness", titleAr:"طِيبة صغيرة",
 chapters:[
  {title:"الفصل الأول · في الأتوبيس", sentences:[
   {en:"Sara is on the bus when an old woman gets on.", ar:"سارة في الأتوبيس لما ست كبيرة طلعت."},
   {en:"The bus is full, and the woman has no seat.", ar:"الأتوبيس مليان، والست مفيش مكان تقعد فيه."},
   {en:"Sara stands up and gives her a place.", ar:"سارة وقفت وإدتها مكانها."},
   {en:"The woman smiles and says thank you.", ar:"الست ابتسمت وقالت شكرًا."}
  ]},
  {title:"الفصل التاني · اليوم اتغير", sentences:[
   {en:"Sara is tired, but she feels good.", ar:"سارة تعبانة، بس حاسة إنها كويسة."},
   {en:"A boy sees her and gives his seat to another man.", ar:"ولد شافها وإدى مكانه لراجل تاني."},
   {en:"Small things change a day.", ar:"حاجات صغيرة بتغيّر اليوم."}
  ]}
 ],
 gloss:{sara:"سارة (اسم)",is:"يكون",on:"على / في",the:"أداة تعريف (الـ)",bus:"أتوبيس",when:"لما",an:"أداة نكرة",old:"كبير في السن",woman:"ست",gets:"تطلع / توصل",full:"مليان",and:"و",has:"عنده",no:"لا / مفيش",seat:"مكان / كرسي",stands:"تقف",up:"فوق",gives:"تدي",her:"بتاعها / ـها",a:"أداة نكرة",place:"مكان",smiles:"تبتسم",says:"تقول",thank:"شكرًا",you:"أنت",tired:"تعبانة",but:"بس",she:"هي",feels:"تحس",good:"كويس",boy:"ولد",sees:"يشوف",his:"بتاعه",to:"لـ",another:"تاني",man:"راجل",small:"صغير",things:"حاجات",change:"تغيّر",day:"يوم"},
 key:[{w:"seat",ar:"مكان / كرسي"},{w:"full",ar:"مليان"},{w:"kindness",ar:"طِيبة"},{w:"change",ar:"يغيّر"},{w:"tired",ar:"تعبان"}]
}
,
{
 id:"neighbor", level:"A1", levelAr:"مبتدئ", minutes:2, art:"door",
 title:"Tea with the Neighbor", titleAr:"شاي مع الجار",
 chapters:[
  {title:"الفصل الأول · الراجل اللي جنبنا", sentences:[
   {en:"The man next door is old and quiet.", ar:"الراجل اللي جنبنا كبير في السن وهادي."},
   {en:"Every evening, he sits alone by the window.", ar:"كل مسا، بيقعد لوحده جنب الشباك."},
   {en:"One day, Sara knocks on his door with a cake.", ar:"في يوم، سارة خبطت على بابه بكيكة."}
  ]},
  {title:"الفصل التاني · شاي", sentences:[
   {en:"He opens the door and smiles.", ar:"فتح الباب وابتسم."},
   {en:"They drink tea and talk about the city.", ar:"شربوا شاي واتكلموا عن المدينة."},
   {en:"Now he is not alone anymore.", ar:"دلوقتي هو مش لوحده خلاص."},
   {en:"A small visit can change a week.", ar:"زيارة صغيرة تقدر تغيّر أسبوع."}
  ]}
 ],
 gloss:{the:"أداة تعريف (الـ)",man:"راجل",next:"اللي جنب",door:"باب",is:"يكون",old:"كبير في السن",and:"و",quiet:"هادي",every:"كل",evening:"مسا",he:"هو",sits:"يقعد",alone:"لوحده",by:"جنب",window:"شباك",one:"واحد",day:"يوم",sara:"سارة (اسم)",knocks:"يخبط",on:"على",his:"بتاعه",with:"مع",a:"أداة نكرة",cake:"كيكة",opens:"يفتح",smiles:"يبتسم",they:"هم",drink:"يشربوا",tea:"شاي",talk:"يتكلموا",about:"عن",city:"مدينة",now:"دلوقتي",not:"مش",anymore:"خلاص",small:"صغير",visit:"زيارة",can:"تقدر",change:"تغيّر",week:"أسبوع"},
 key:[{w:"neighbor",ar:"جار"},{w:"quiet",ar:"هادي"},{w:"alone",ar:"لوحده"},{w:"visit",ar:"زيارة"},{w:"change",ar:"يغيّر"}]
},
{
 id:"lastbus", level:"A1", levelAr:"مبتدئ", minutes:2, art:"bus",
 title:"The Last Bus Home", titleAr:"آخر أتوبيس",
 chapters:[
  {title:"الفصل الأول · في الشارع", sentences:[
   {en:"Ali works late and runs to the bus stop.", ar:"علي بيشتغل لحد متأخر وبيركض على موقف الأتوبيس."},
   {en:"The street is dark and quiet.", ar:"الشارع ضلمة وهادي."},
   {en:"The last bus is waiting, but the door is closed.", ar:"آخر أتوبيس مستني، بس الباب مقفول."}
  ]},
  {title:"الفصل التاني · السواق", sentences:[
   {en:"He knocks, and the driver opens it.", ar:"خبط، والسواق فتحله."},
   {en:"Ali has no money for a ticket.", ar:"علي معاه فلوس قليلة، مش كفاية لتذكرة."},
   {en:"The driver smiles and says: sit down.", ar:"السواق ابتسم وقال: اقعد."},
   {en:"Ali says thank you and sits near the window.", ar:"علي قال شكرًا وقعد جنب الشباك."}
  ]}
 ],
 gloss:{ali:"علي (اسم)",works:"يشتغل",late:"متأخر",and:"و",runs:"يجري",to:"على / لـ",the:"أداة تعريف (الـ)",bus:"أتوبيس",stop:"موقف / يقف",street:"شارع",is:"يكون",dark:"ضلمة",quiet:"هادي",last:"آخر",waiting:"مستني",but:"بس",door:"باب",closed:"مقفول",he:"هو",knocks:"يخبط",driver:"سواق",opens:"يفتح",it:"ـه",has:"عنده",no:"مفيش",money:"فلوس",for:"عشان / لـ",a:"أداة نكرة",ticket:"تذكرة",smiles:"يبتسم",says:"يقول",sit:"يقعد",down:"تحت",says2:"يقول",thank:"شكرًا",you:"أنت",sits:"يقعد",near:"جنب",window:"شباك"},
 key:[{w:"last",ar:"آخر"},{w:"waiting",ar:"مستني"},{w:"closed",ar:"مقفول"},{w:"driver",ar:"سواق"},{w:"ticket",ar:"تذكرة"}]
}
,
{
 id:"rain", level:"A1", levelAr:"مبتدئ", minutes:2, art:"cat",
 title:"Rain on the Window", titleAr:"مطر على الشباك",
 chapters:[
  {title:"الفصل الأول · يوم مطر", sentences:[
   {en:"It rains all day, and Sara stays at home.", ar:"الدنيا بتمطر طول اليوم، وسارة قاعدة في البيت."},
   {en:"She sits by the window with a book and a cup of tea.", ar:"بتقعد جنب الشباك بكتاب وكوباية شاي."},
   {en:"The cat sleeps on the chair, and the room is quiet.", ar:"القطة نايمة على الكرسي، والأوضة هادية."}
  ]},
  {title:"الفصل التاني · الشمس", sentences:[
   {en:"At six, the rain stops and the sun comes out.", ar:"الساعة ستة، المطر وقف والشمس طلعت."},
   {en:"Sara opens the window and feels the cold air.", ar:"سارة فتحت الشباك وحسّت بالهوا البارد."},
   {en:"She smiles and says: a good day.", ar:"ابتسمت وقالت: يوم كويس."}
  ]}
 ],
 gloss:{it:"هو (للجو)",rains:"بتمطر",rain:"مطر",all:"كل",day:"يوم",and:"و",sara:"سارة (اسم)",stays:"تقعد / تفضل",at:"في",home:"بيت",she:"هي",sits:"تقعد",by:"جنب",the:"أداة تعريف (الـ)",window:"شباك",with:"مع",a:"أداة نكرة",book:"كتاب",cup:"كوباية",of:"من / بتاع",tea:"شاي",cat:"قطة",sleeps:"بتنام",on:"على",chair:"كرسي",room:"أوضة",is:"يكون",quiet:"هادي",six:"ستة",stops:"يقف",sun:"شمس",comes:"تطلع / تيجي",out:"برا",opens:"تفتح",feels:"تحس",cold:"بارد",air:"هوا",smiles:"تبتسم",says:"تقول",good:"كويس"},
 key:[{w:"rains",ar:"بتمطر"},{w:"quiet",ar:"هادي"},{w:"stops",ar:"يقف"},{w:"cold",ar:"بارد"},{w:"air",ar:"هوا"}]
},
{
 id:"shop", level:"A1", levelAr:"مبتدئ", minutes:2, art:"door",
 title:"The Shop on the Corner", titleAr:"المحل اللي على الناصية",
 chapters:[
  {title:"الفصل الأول · كل يوم", sentences:[
   {en:"There is a small shop on the corner of our street.", ar:"فيه محل صغير على ناصية شارعنا."},
   {en:"The old man sells bread, milk and fruit.", ar:"الراجل الكبير بيبيع عيش ولبن وفاكهة."},
   {en:"He knows every child and every name.", ar:"بيعرف كل طفل وكل اسم."}
  ]},
  {title:"الفصل التاني · الباب المقفول", sentences:[
   {en:"One morning, the shop is closed.", ar:"في صباح، المحل كان مقفول."},
   {en:"The people wait outside and talk.", ar:"الناس استنت برا واتكلموا."},
   {en:"At nine, the man opens the door and says sorry.", ar:"الساعة تسعة، الراجل فتح الباب وقال آسف."},
   {en:"He was sick, but now he is well.", ar:"كان عيان، بس دلوقتي بقى كويس."}
  ]}
 ],
 gloss:{there:"فيه",is:"يكون",a:"أداة نكرة",small:"صغير",shop:"محل",on:"على",corner:"ناصية",of:"من / بتاع",our:"بتاعنا",street:"شارع",the:"أداة تعريف (الـ)",old:"كبير في السن",man:"راجل",sells:"يبيع",bread:"عيش",milk:"لبن",and:"و",fruit:"فاكهة",he:"هو",knows:"يعرف",every:"كل",child:"طفل",name:"اسم",one:"واحد",morning:"صباح",closed:"مقفول",people:"ناس",wait:"يستنوا",outside:"برا",talk:"يتكلموا",at:"الساعة",nine:"تسعة",opens:"يفتح",door:"باب",says:"يقول",sorry:"آسف",was:"كان",sick:"عيان",but:"بس",now:"دلوقتي",well:"كويس"},
 key:[{w:"shop",ar:"محل"},{w:"corner",ar:"ناصية"},{w:"sells",ar:"يبيع"},{w:"closed",ar:"مقفول"},{w:"sick",ar:"عيان"}]
},
{
 id:"letter", level:"A1", levelAr:"مبتدئ", minutes:2, art:"door",
 title:"A Letter for Sara", titleAr:"جواب لسارة",
 chapters:[
  {title:"الفصل الأول · تحت الباب", sentences:[
   {en:"Sara finds a letter under her door.", ar:"سارة لقت جواب تحت بابها."},
   {en:"The letter is from her friend in another city.", ar:"الجواب من صاحبتها في مدينة تانية."},
   {en:"She opens it and reads the words slowly.", ar:"فتحته وقرت الكلام ببطء."}
  ]},
  {title:"الفصل التاني · زيارة", sentences:[
   {en:"Her friend writes: I miss you and I want to visit.", ar:"صاحبتها كتبت: وحشتيني وعايزة أزورك."},
   {en:"Sara answers with a short letter and a photo.", ar:"سارة ردت بجواب قصير وصورة."},
   {en:"Two weeks later, her friend comes to the door.", ar:"بعد أسبوعين، صاحبتها جت على الباب."},
   {en:"They drink tea and talk for hours.", ar:"شربوا شاي واتكلموا لساعات."}
  ]}
 ],
 gloss:{sara:"سارة (اسم)",finds:"تلاقي",a:"أداة نكرة",letter:"جواب",under:"تحت",her:"بتاعها",door:"باب",the:"أداة تعريف (الـ)",is:"يكون",from:"من",friend:"صاحب / صاحبة",in:"في",another:"تاني",city:"مدينة",she:"هي",opens:"تفتح",it:"ـه",and:"و",reads:"تقرأ",words:"كلام / كلمات",slowly:"ببطء",writes:"تكتب",i:"أنا",miss:"أفتقد",you:"أنت",want:"عايزة",to:"عشان",visit:"أزور",answers:"ترد",with:"بـ",short:"قصير",photo:"صورة",two:"اتنين",weeks:"أسابيع",later:"بعد كده",comes:"تيجي",they:"هم",drink:"يشربوا",tea:"شاي",talk:"يتكلموا",for:"لمدة",hours:"ساعات"},
 key:[{w:"letter",ar:"جواب"},{w:"finds",ar:"تلاقي"},{w:"under",ar:"تحت"},{w:"slowly",ar:"ببطء"},{w:"visit",ar:"يزور"}]
}
,
{
 id:"interview", level:"B1", levelAr:"متوسط", minutes:4, art:"door",
 title:"The Interview", titleAr:"المقابلة",
 chapters:[
  {title:"الفصل الأول · الصبح", sentences:[
   {en:"Hana had prepared for the interview for two weeks.", ar:"هنا كانت جهزت للمقابلة لمدة أسبوعين."},
   {en:"She woke up early, but she still felt nervous.", ar:"صحيت بدري، بس لسه كانت حاسة بالتوتر."},
   {en:"Her mother made breakfast and told her to be confident.", ar:"مامتها عملتلها فطار وقالتلها خليكي واثقة."},
   {en:"Hana took a deep breath and left the house.", ar:"هنا خدت نفس عميق وخرجت من البيت."}
  ]},
  {title:"الفصل التاني · المكتب", sentences:[
   {en:"The office was small, but the people were kind.", ar:"المكتب كان صغير، بس الناس كانوا طيبين."},
   {en:"The manager asked about her experience and her goals.", ar:"المدير سأل عن خبرتها وأهدافها."},
   {en:"She explained her work slowly and clearly.", ar:"شرحت شغلها بهدوء ووضوح."},
   {en:"She did not pretend to know everything.", ar:"وهي ماتظاهرتش إنها عارفة كل حاجة."}
  ]},
  {title:"الفصل التالت · القرار", sentences:[
   {en:"Two days later, the phone rang.", ar:"بعد يومين، التليفون رن."},
   {en:"They offered her the job, and she accepted it immediately.", ar:"عرضوا عليها الشغل، وهي وافقت فورًا."},
   {en:"She felt proud, but also a little afraid.", ar:"حسّت بالفخر، بس كمان بخوف شوية."},
   {en:"Her mother smiled and said: you deserve it.", ar:"مامتها ابتسمت وقالت: إنتِ تستاهلي."}
  ]}
 ],
 gloss:{hana:"هنا (اسم)",had:"كان (فعل مساعد)",prepared:"جهّزت",for:"لمدة",the:"أداة تعريف (الـ)",interview:"مقابلة",two:"اتنين",weeks:"أسابيع",she:"هي",woke:"صحيت",up:"فوق",early:"بدري",but:"بس",still:"لسه",felt:"حسّت",nervous:"متوترة",her:"بتاعها / ـها",mother:"مامتها",made:"عملت",breakfast:"فطار",and:"و",told:"قالتلها",to:"إنها",be:"تكون",confident:"واثقة",took:"خدت",a:"أداة نكرة",deep:"عميق",breath:"نفس",left:"خرجت / سابت",house:"بيت",office:"مكتب",was:"كان",small:"صغير",people:"ناس",were:"كانوا",kind:"طيبين",manager:"مدير",asked:"سأل",about:"عن",experience:"خبرة",goals:"أهداف",explained:"شرحت",work:"شغل",slowly:"بهدوء",clearly:"بوضوح",did:"فعل مساعد للنفي",not:"مش",pretend:"تتظاهر",know:"تعرف",everything:"كل حاجة",days:"أيام",later:"بعد كده",phone:"تليفون",rang:"رن",they:"هم",offered:"عرضوا",job:"شغل",accepted:"وافقت",it:"ـه",immediately:"فورًا",proud:"فخورة",also:"كمان",little:"شوية",afraid:"خايفة",smiled:"ابتسمت",said:"قالت",you:"إنتِ",deserve:"تستاهلي"},
 key:[{w:"interview",ar:"مقابلة"},{w:"nervous",ar:"متوتر"},{w:"confident",ar:"واثق"},{w:"experience",ar:"خبرة"},{w:"accept",ar:"يوافق / يقبل"},{w:"deserve",ar:"يستحق"}]
}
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
 cat:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde3b8"/><stop offset="0.45" stop-color="#ffc48d"/><stop offset="1" stop-color="#f79f6b"/></linearGradient><linearGradient id="flr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a63"/><stop offset="1" stop-color="#a86a48"/></linearGradient><radialGradient id="sun1"><stop offset="0" stop-color="#fff7e0"/><stop offset="1" stop-color="#ffe1a8" stop-opacity="0.1"/></radialGradient></defs><rect width="400" height="200" fill="url(#sky1)"/><circle cx="300" cy="62" r="52" fill="url(#sun1)"/><circle cx="300" cy="62" r="22" fill="#fff8e6"/><g fill="#e98d63" opacity="0.35"><rect x="0" y="118" width="52" height="82"/><rect x="58" y="98" width="38" height="102"/><rect x="102" y="128" width="44" height="72"/><rect x="152" y="110" width="30" height="90"/></g><g fill="#d8794f" opacity="0.45"><rect x="330" y="104" width="40" height="96"/><rect x="374" y="126" width="26" height="74"/></g><g fill="#f7d9a8" opacity="0.55"><rect x="64" y="108" width="9" height="11"/><rect x="80" y="108" width="9" height="11"/><rect x="64" y="128" width="9" height="11"/><rect x="80" y="128" width="9" height="11"/><rect x="340" y="116" width="9" height="11"/><rect x="356" y="116" width="9" height="11"/><rect x="340" y="136" width="9" height="11"/></g><rect x="0" y="150" width="400" height="50" fill="url(#flr1)"/><g stroke="#8d573a" stroke-width="1" opacity="0.5"><line x1="0" y1="168" x2="400" y2="168"/><line x1="60" y1="150" x2="60" y2="200"/><line x1="140" y1="150" x2="140" y2="200"/><line x1="220" y1="150" x2="220" y2="200"/><line x1="300" y1="150" x2="300" y2="200"/></g><ellipse cx="205" cy="158" rx="70" ry="12" fill="#7d4a33" opacity="0.28"/><rect x="0" y="150" width="400" height="9" fill="#b57a55"/><g stroke="#7d4a33" stroke-width="6" stroke-linecap="round"><line x1="18" y1="96" x2="18" y2="152"/><line x1="72" y1="96" x2="72" y2="152"/><line x1="126" y1="96" x2="126" y2="152"/><line x1="180" y1="96" x2="180" y2="152"/><line x1="234" y1="96" x2="234" y2="152"/><line x1="288" y1="96" x2="288" y2="152"/><line x1="342" y1="96" x2="342" y2="152"/><line x1="392" y1="96" x2="392" y2="152"/></g><rect x="0" y="92" width="400" height="10" rx="5" fill="#8d573a"/><g><rect x="150" y="120" width="42" height="32" rx="5" fill="#fdf3e4"/><path d="M192,126 q13,6 0,14" stroke="#fdf3e4" stroke-width="5" fill="none"/><ellipse cx="171" cy="120" rx="21" ry="5" fill="#e9d3b6"/><path d="M164,112 q4,-8 9,0 M176,112 q4,-8 9,0" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/></g><ellipse cx="238" cy="152" rx="20" ry="5" fill="#e9d3b6"/><ellipse cx="238" cy="150" rx="15" ry="4" fill="#fffaf0"/><g transform="translate(215,104)"><ellipse cx="0" cy="34" rx="26" ry="18" fill="#4a3b52"/><circle cx="-2" cy="12" r="15" fill="#4a3b52"/><path d="M-15,3 L-12,-14 L-3,-2 Z" fill="#4a3b52"/><path d="M11,3 L8,-14 L-1,-2 Z" fill="#4a3b52"/><path d="M-15,3 L-12,-9 L-6,-1 Z" fill="#e88f9a"/><path d="M11,3 L8,-9 L2,-1 Z" fill="#e88f9a"/><circle cx="-7" cy="9" r="2.2" fill="#ffe9a8"/><circle cx="3" cy="9" r="2.2" fill="#ffe9a8"/><path d="M-2,15 q3,2 6,0" stroke="#e8b3b8" stroke-width="1.6" fill="none"/><path d="M24,40 q22,-4 18,-24" stroke="#4a3b52" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="-14" cy="50" rx="7" ry="4" fill="#5d4b66"/><ellipse cx="10" cy="50" rx="7" ry="4" fill="#5d4b66"/></g><g stroke="#e9b06f" stroke-width="3" stroke-linecap="round" opacity="0.8"><path d="M160,104 q6,-10 0,-18"/><path d="M172,102 q6,-10 0,-18"/></g></svg>',
 bus:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a3f"/><stop offset="0.65" stop-color="#26336e"/><stop offset="1" stop-color="#3a4478"/></linearGradient><linearGradient id="road2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2148"/><stop offset="1" stop-color="#0d1330"/></linearGradient><linearGradient id="lamp2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.5"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient></defs><rect width="400" height="200" fill="url(#sky2)"/><g fill="#fff" opacity="0.75"><circle cx="34" cy="26" r="1.6"/><circle cx="86" cy="44" r="1.3"/><circle cx="140" cy="18" r="1.7"/><circle cx="196" cy="36" r="1.2"/><circle cx="250" cy="22" r="1.5"/><circle cx="330" cy="34" r="1.4"/><circle cx="372" cy="60" r="1.2"/></g><circle cx="322" cy="44" r="15" fill="#f4e7c3"/><circle cx="322" cy="44" r="26" fill="#f4e7c3" opacity="0.12"/><g fill="#141c40"><rect x="0" y="104" width="46" height="52"/><rect x="52" y="88" width="34" height="68"/><rect x="92" y="110" width="30" height="46"/></g><g fill="#ffe08a" opacity="0.75"><rect x="10" y="116" width="7" height="8"/><rect x="24" y="116" width="7" height="8"/><rect x="60" y="100" width="7" height="8"/><rect x="74" y="100" width="7" height="8"/><rect x="60" y="118" width="7" height="8"/></g><rect x="0" y="156" width="400" height="44" fill="url(#road2)"/><rect x="0" y="156" width="400" height="3" fill="#39406e"/><g fill="#ffe9a8" opacity="0.18"><rect x="30" y="170" width="44" height="4" rx="2"/><rect x="120" y="176" width="60" height="4" rx="2"/><rect x="240" y="172" width="52" height="4" rx="2"/></g><polygon points="76,54 160,156 20,156 0,60 0,54" fill="url(#lamp2)"/><rect x="72" y="52" width="5" height="104" fill="#2c3559"/><circle cx="74" cy="50" r="8" fill="#ffe9a8"/><circle cx="74" cy="50" r="15" fill="#ffe9a8" opacity="0.22"/><g transform="translate(214,92)"><rect x="0" y="0" width="152" height="64" rx="11" fill="#f0a03c"/><rect x="0" y="30" width="152" height="34" rx="9" fill="#dd8b27"/><rect x="4" y="6" width="144" height="26" rx="6" fill="#f7b658"/><g fill="#ffeec2"><rect x="12" y="11" width="26" height="17" rx="3"/><rect x="46" y="11" width="26" height="17" rx="3"/><rect x="80" y="11" width="26" height="17" rx="3"/><rect x="114" y="11" width="26" height="17" rx="3"/></g><rect x="0" y="46" width="152" height="4" fill="#c97c1f"/><circle cx="32" cy="66" r="11" fill="#141c40"/><circle cx="32" cy="66" r="4" fill="#6a739f"/><circle cx="120" cy="66" r="11" fill="#141c40"/><circle cx="120" cy="66" r="4" fill="#6a739f"/><rect x="150" y="34" width="7" height="11" rx="3" fill="#fff6cc"/><polygon points="157,34 196,24 196,52 157,44" fill="#fff6cc" opacity="0.16"/></g><g transform="translate(126,96)"><ellipse cx="0" cy="58" rx="17" ry="4" fill="#0b1130" opacity="0.5"/><path d="M-9,-6 h18 l4,40 h-26 z" fill="#1b2450"/><path d="M-9,-6 l-7,22" stroke="#1b2450" stroke-width="6" stroke-linecap="round"/><path d="M9,-6 l8,18" stroke="#1b2450" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-18" r="10" fill="#1b2450"/><circle cx="-14" cy="18" r="5" fill="#ffe0a8"/><path d="M-22,58 h16 M4,58 h16" stroke="#1b2450" stroke-width="6" stroke-linecap="round"/></g></svg>',
 door:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2452"/><stop offset="1" stop-color="#3d3f74"/></linearGradient><linearGradient id="door4" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4b32"/><stop offset="1" stop-color="#5c3623"/></linearGradient><radialGradient id="glow4"><stop offset="0" stop-color="#ffe3a6" stop-opacity="0.9"/><stop offset="1" stop-color="#ffe3a6" stop-opacity="0"/></radialGradient></defs><rect width="400" height="200" fill="url(#sky4)"/><g fill="#fff" opacity="0.6"><circle cx="40" cy="26" r="1.5"/><circle cx="120" cy="18" r="1.2"/><circle cx="300" cy="30" r="1.4"/><circle cx="356" cy="52" r="1.1"/></g><rect x="0" y="150" width="400" height="50" fill="#2a2b52"/><rect x="96" y="60" width="120" height="102" rx="6" fill="#4a2f1f"/><rect x="104" y="68" width="104" height="94" rx="4" fill="url(#door4)"/><rect x="112" y="78" width="88" height="34" rx="3" fill="#3f2517" opacity="0.6"/><circle cx="196" cy="120" r="5" fill="#ffcf6b"/><circle cx="196" cy="120" r="11" fill="url(#glow4)" opacity="0.6"/><rect x="86" y="52" width="140" height="10" rx="4" fill="#3b2415"/><circle cx="120" cy="52" r="9" fill="#ffe3a6" opacity="0.55"/><ellipse cx="272" cy="160" rx="40" ry="6" fill="#171a3a" opacity="0.5"/><g transform="translate(272,96)"><circle cx="0" cy="-6" r="12" fill="#20264a"/><path d="M-12,6 h24 l4,48 h-32 z" fill="#20264a"/><path d="M-12,8 l-10,26" stroke="#20264a" stroke-width="7" stroke-linecap="round"/><path d="M12,8 l12,22" stroke="#20264a" stroke-width="7" stroke-linecap="round"/><rect x="18" y="18" width="26" height="20" rx="4" fill="#8a5a3a"/><path d="M18,24 h-6" stroke="#8a5a3a" stroke-width="4"/><path d="M-24,54 h14 M8,54 h14" stroke="#20264a" stroke-width="7" stroke-linecap="round"/></g><g transform="translate(150,120)"><ellipse cx="0" cy="16" rx="18" ry="4" fill="#171a3a" opacity="0.4"/><ellipse cx="0" cy="10" rx="16" ry="6" fill="#fdf3e4"/><rect x="-9" y="-2" width="18" height="12" rx="3" fill="#fdf3e4"/><path d="M9,2 q8,4 0,8" stroke="#fdf3e4" stroke-width="4" fill="none"/><path d="M-4,-6 q4,-8 8,0" stroke="#fff" stroke-width="2" fill="none" opacity="0.7"/></g><g transform="translate(226,120)"><circle cx="0" cy="0" r="9" fill="none" stroke="#ffcf6b" stroke-width="4"/><path d="M7,7 l14,14" stroke="#ffcf6b" stroke-width="4" stroke-linecap="round"/><path d="M17,20 l5,-4 M21,24 l5,-4" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/></g></svg>',
train:'<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1330"/><stop offset="0.6" stop-color="#1b2551"/><stop offset="1" stop-color="#2a3468"/></linearGradient><linearGradient id="warm3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffc35c"/></linearGradient><radialGradient id="glow3"><stop offset="0" stop-color="#ffe9a8" stop-opacity="0.55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="200" fill="url(#sky3)"/><circle cx="318" cy="44" r="18" fill="#f4e7c3"/><circle cx="318" cy="44" r="30" fill="#f4e7c3" opacity="0.12"/><g fill="#fff" opacity="0.8"><circle cx="36" cy="28" r="1.7"/><circle cx="92" cy="46" r="1.4"/><circle cx="146" cy="22" r="1.6"/><circle cx="204" cy="38" r="1.3"/><circle cx="262" cy="26" r="1.5"/><circle cx="372" cy="92" r="1.4"/><circle cx="60" cy="66" r="1.2"/></g><path d="M0,150 q60,-24 140,-8 q80,16 150,-6 q60,-18 110,-2 v66 H0 Z" fill="#161f45"/><path d="M0,164 q90,-12 180,2 q100,14 220,-6 v40 H0 Z" fill="#101736"/><rect x="0" y="168" width="400" height="4" fill="#3b4675"/><rect x="0" y="176" width="400" height="3" fill="#2c3559"/><g fill="#2c3559"><rect x="14" y="168" width="5" height="10"/><rect x="44" y="168" width="5" height="10"/><rect x="74" y="168" width="5" height="10"/><rect x="104" y="168" width="5" height="10"/><rect x="134" y="168" width="5" height="10"/><rect x="164" y="168" width="5" height="10"/><rect x="194" y="168" width="5" height="10"/><rect x="224" y="168" width="5" height="10"/><rect x="254" y="168" width="5" height="10"/><rect x="284" y="168" width="5" height="10"/><rect x="314" y="168" width="5" height="10"/><rect x="344" y="168" width="5" height="10"/><rect x="374" y="168" width="5" height="10"/></g><ellipse cx="150" cy="150" rx="120" ry="26" fill="url(#glow3)"/><g><rect x="18" y="112" width="196" height="48" rx="9" fill="#2f6ea8"/><rect x="18" y="112" width="196" height="10" rx="5" fill="#3b81c1"/><rect x="24" y="146" width="184" height="10" rx="4" fill="#255a8d"/><g fill="url(#warm3)"><rect x="32" y="124" width="26" height="18" rx="3"/><rect x="66" y="124" width="26" height="18" rx="3"/><rect x="100" y="124" width="26" height="18" rx="3"/><rect x="134" y="124" width="26" height="18" rx="3"/><rect x="168" y="124" width="26" height="18" rx="3"/></g><rect x="14" y="118" width="6" height="40" rx="3" fill="#1d3f63"/><circle cx="52" cy="162" r="9" fill="#0d1430"/><circle cx="52" cy="162" r="3" fill="#5a6499"/><circle cx="112" cy="162" r="9" fill="#0d1430"/><circle cx="112" cy="162" r="3" fill="#5a6499"/><circle cx="172" cy="162" r="9" fill="#0d1430"/><circle cx="172" cy="162" r="3" fill="#5a6499"/></g><g><rect x="222" y="100" width="122" height="60" rx="8" fill="#356f9f"/><rect x="222" y="100" width="122" height="9" rx="4" fill="#4587bd"/><rect x="252" y="78" width="52" height="26" rx="5" fill="#2f6ea8"/><rect x="258" y="84" width="40" height="14" rx="3" fill="url(#warm3)"/><rect x="300" y="66" width="14" height="36" rx="4" fill="#1d3f63"/><rect x="296" y="62" width="22" height="8" rx="3" fill="#1d3f63"/><circle cx="352" cy="120" r="10" fill="#ffe9a8" opacity="0.95"/><circle cx="352" cy="120" r="18" fill="#ffe9a8" opacity="0.25"/><polygon points="362,112 400,96 400,146 362,128" fill="#ffe9a8" opacity="0.22"/><rect x="330" y="140" width="16" height="10" rx="2" fill="#1d3f63"/><circle cx="248" cy="162" r="10" fill="#0d1430"/><circle cx="248" cy="162" r="3.5" fill="#5a6499"/><circle cx="296" cy="162" r="10" fill="#0d1430"/><circle cx="296" cy="162" r="3.5" fill="#5a6499"/><circle cx="336" cy="162" r="10" fill="#0d1430"/><circle cx="336" cy="162" r="3.5" fill="#5a6499"/></g><g fill="#ffd98a"><circle cx="120" cy="104" r="1.6" opacity="0.7"/><circle cx="200" cy="96" r="1.3" opacity="0.6"/></g></svg>'
};
