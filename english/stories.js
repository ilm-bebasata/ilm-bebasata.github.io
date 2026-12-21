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
 gloss:{rania:"رانيا (اسم)",is:"يكون",his:"بتاعه",had:"كان (فعل مساعد للماضي التام)",not:"مش",seen:"شافت",her:"بتاعها / ـها",father:"أبوها",for:"لمدة",two:"اتنين",years:"سنين",when:"لما",she:"هي",finally:"أخيرًا",got:"خدت",ticket:"تذكرة",the:"أداة تعريف (الـ)",night:"ليلي",train:"قطر",packed:"حزمت",a:"أداة نكرة",small:"صغير",bag:"شنطة",and:"و",left:"سابت / غادرت",office:"مكتب",early:"بدري",station:"محطة",was:"كان",crowded:"زحمة",air:"هوا",smelled:"ريحته",of:"من",coffee:"قهوة",diesel:"سولار",found:"لقيت",seat:"مكان / كرسي",beside:"جنب",an:"أداة نكرة",old:"كبير في السن",man:"راجل",who:"اللي",reading:"بيقرأ",newspaper:"جريدة",asked:"سأل",where:"فين",going:"رايحة",to:"إلى",alexandria:"إسكندرية",my:"بتاعي",sick:"عيان / مريض",nodded:"يومأ براسه",nothing:"ولا حاجة",more:"أكتر",at:"في / الساعة",midnight:"نص الليل",stopped:"وقف",in:"في",middle:"وسط",desert:"صحرا",everyone:"كل الناس",woke:"صحّوا",up:"فوق",looked:"بصّوا",out:"برا",windows:"شبابيك",lights:"أنوار",village:"قرية",were:"كانوا",shining:"بتنوّر / لامعة",far:"بعيد",away:"بعيد",felt:"حسّت",calm:"هادية",been:"كان (had been)",afraid:"خايفة",this:"ده / دي",trip:"رحلة",months:"شهور",but:"بس / لكن",now:"دلوقتي",only:"بس / فقط",wanted:"عايزة",arrive:"توصل",morning:"صبح",sea:"بحر",appeared:"ظهر",waiting:"مستني",gate:"بوابة",thinner:"أرفع / أنحف",than:"من",remembered:"فاكرة",smiled:"ابتسم",opened:"فتح",arms:"دراعاته",he:"هو",said:"قال"}
},

{
 id:"key", level:"A1", levelAr:"مبتدئ", minutes:2, art:"keys",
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
 id:"seat", level:"A1", levelAr:"مبتدئ", minutes:2, art:"seat",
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
 id:"neighbor", level:"A1", levelAr:"مبتدئ", minutes:2, art:"cake",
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
 id:"lastbus", level:"A1", levelAr:"مبتدئ", minutes:2, art:"lastbus",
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
 id:"rain", level:"A1", levelAr:"مبتدئ", minutes:2, art:"window",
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
 id:"shop", level:"A1", levelAr:"مبتدئ", minutes:2, art:"shopfront",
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
 id:"letter", level:"A1", levelAr:"مبتدئ", minutes:2, art:"envelope",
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
 id:"interview", level:"B1", levelAr:"متوسط", minutes:4, art:"office",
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
  ]},
  {title:"الفصل الرابع · بعد شهور", sentences:[
   {en:"After six months, she had developed new skills and made friends.", ar:"بعد ست شهور، طوّرت مهارات جديدة وعملت صحاب."},
   {en:"Her manager said she could achieve more if she studied at night.", ar:"مديرها قال إنها تقدر تحقق أكتر لو درست بالليل."},
   {en:"She did not want to lose the chance, so she applied for a course.", ar:"مكانتش عايزة تخسر الفرصة، فقدمت في كورس."},
   {en:"It was difficult, but she believed the effort was worth it.", ar:"كان صعب، بس كانت مصدقة إن المجهود يستاهل."}
  ]}
 ],
 gloss:{new:"جديدة",at:"في",after:"بعد",six:"ستة",months:"شهور",developed:"طوّرت",skills:"مهارات",made:"عملت",friends:"صحاب",manager:"مديرها",could:"تقدر",achieve:"تحقق",more:"أكتر",if:"لو",studied:"درست",night:"بالليل",want:"عايزة",lose:"تخسر",chance:"الفرصة",so:"فـ",applied:"قدمت",course:"كورس",difficult:"صعب",believed:"مصدقة",effort:"مجهود",worth:"يستاهل",hana:"هنا (اسم)",had:"كان (فعل مساعد)",prepared:"جهّزت",for:"لمدة",the:"أداة تعريف (الـ)",interview:"مقابلة",two:"اتنين",weeks:"أسابيع",she:"هي",woke:"صحيت",up:"فوق",early:"بدري",but:"بس",still:"لسه",felt:"حسّت",nervous:"متوترة",her:"بتاعها / ـها",mother:"مامتها",made:"عملت",breakfast:"فطار",and:"و",told:"قالتلها",to:"إنها",be:"تكون",confident:"واثقة",took:"خدت",a:"أداة نكرة",deep:"عميق",breath:"نفس",left:"خرجت / سابت",house:"بيت",office:"مكتب",was:"كان",small:"صغير",people:"ناس",were:"كانوا",kind:"طيبين",manager:"مدير",asked:"سأل",about:"عن",experience:"خبرة",goals:"أهداف",explained:"شرحت",work:"شغل",slowly:"بهدوء",clearly:"بوضوح",did:"فعل مساعد للنفي",not:"مش",pretend:"تتظاهر",know:"تعرف",everything:"كل حاجة",days:"أيام",later:"بعد كده",phone:"تليفون",rang:"رن",they:"هم",offered:"عرضوا",job:"شغل",accepted:"وافقت",it:"ـه",immediately:"فورًا",proud:"فخورة",also:"كمان",little:"شوية",afraid:"خايفة",smiled:"ابتسمت",said:"قالت",you:"إنتِ",deserve:"تستاهلي"},
 key:[{w:"interview",ar:"مقابلة"},{w:"nervous",ar:"متوتر"},{w:"confident",ar:"واثق"},{w:"experience",ar:"خبرة"},{w:"accept",ar:"يوافق / يقبل"},{w:"deserve",ar:"يستحق"}]
}
,
{
 id:"market", level:"A1", levelAr:"مبتدئ", minutes:2, art:"market",
 title:"At the Market", titleAr:"في السوق",
 chapters:[
  {title:"الفصل الأول · الصبح", sentences:[
   {en:"On Friday, Mona goes to the market early.", ar:"يوم الجمعة، منى بتروح السوق بدري."},
   {en:"She wants to buy bread, eggs and fruit for the week.", ar:"عايزة تشتري عيش وبيض وفاكهة للأسبوع."},
   {en:"The apples are cheap today, so she takes six.", ar:"التفاح رخيص النهاردة، فخدت ستة."},
   {en:"An old woman sells milk and juice near the door.", ar:"ست كبيرة بتشتغل بتبيع لبن وعصير جنب الباب."}
  ]},
  {title:"الفصل التاني · البيت", sentences:[
   {en:"Mona pays and puts everything in her bag.", ar:"منى دفعت وحطت كل حاجة في شنطتها."},
   {en:"The bag is heavy, but she is happy.", ar:"الشنطة تقيلة، بس هي مبسوطة."},
   {en:"At home, she makes breakfast for her family.", ar:"في البيت، عملت فطار لعيلتها."},
   {en:"Fresh food makes a good morning.", ar:"الأكل الطازة بيعمل صباح حلو."}
  ]}
 ],
 gloss:{on:"في (يوم)",friday:"الجمعة",mona:"منى (اسم)",goes:"تروح",to:"لـ",the:"أداة تعريف (الـ)",market:"سوق",early:"بدري",she:"هي",wants:"عايزة",buy:"تشتري",bread:"عيش",eggs:"بيض",and:"و",fruit:"فاكهة",for:"عشان / لـ",week:"أسبوع",apples:"تفاح",are:"بيكونوا",cheap:"رخيص",today:"النهاردة",so:"فـ",takes:"تاخد",six:"ستة",an:"أداة نكرة",old:"كبيرة في السن",woman:"ست",sells:"تبيع",milk:"لبن",juice:"عصير",near:"جنب",door:"باب",pays:"تدفع",puts:"تحط",everything:"كل حاجة",in:"في",her:"بتاعتها",bag:"شنطة",is:"يكون",heavy:"تقيل",but:"بس",happy:"مبسوطة",at:"في",home:"بيت",makes:"تعمل",breakfast:"فطار",family:"عيلة",fresh:"طازة",food:"أكل",a:"أداة نكرة",good:"حلو / كويس",morning:"صباح"},
 key:[{w:"market",ar:"سوق"},{w:"cheap",ar:"رخيص"},{w:"heavy",ar:"تقيل"},{w:"fresh",ar:"طازة"},{w:"pays",ar:"يدفع"}]
},
{
 id:"sea", level:"A1", levelAr:"مبتدئ", minutes:3, art:"sea",
 title:"The Train to the Sea", titleAr:"القطر للبحر",
 chapters:[
  {title:"الفصل الأول · الرحلة", sentences:[
   {en:"Last summer, we took a train to the sea.", ar:"الصيف اللي فات، خدنا قطر للبحر."},
   {en:"The journey was long, but the weather was beautiful.", ar:"الرحلة كانت طويلة، بس الجو كان جميل."},
   {en:"From the window, we saw mountains, rivers and small villages.", ar:"من الشباك شفنا جبال وأنهار وقرى صغيرة."}
  ]},
  {title:"الفصل التاني · الشط", sentences:[
   {en:"At the beach, the sand was hot and the water was cold.", ar:"على الشط، الرملة كانت سخنة والمية ساقعة."},
   {en:"My brother swam, and I read a book under a tree.", ar:"أخويا عوّم، وأنا قريت كتاب تحت شجرة."},
   {en:"In the evening, we ate fish in a small restaurant.", ar:"بالليل، أكلنا سمك في مطعم صغير."},
   {en:"My sister danced to the music, and everyone laughed.", ar:"أختي رقصت على الموسيقى، وكل الناس ضحكوا."},
   {en:"We came home tired, but very happy.", ar:"رجعنا البيت تعبانين، بس مبسوطين جدًا."}
  ]}
 ],
 gloss:{last:"اللي فات",summer:"صيف",we:"احنا",took:"خدنا",a:"أداة نكرة",train:"قطر",to:"لـ",the:"أداة تعريف (الـ)",sea:"بحر",journey:"رحلة",was:"كان",long:"طويل",but:"بس",weather:"جو",beautiful:"جميل",from:"من",window:"شباك",saw:"شفنا",mountains:"جبال",rivers:"أنهار",and:"و",small:"صغير",villages:"قرى",at:"على",beach:"شط",sand:"رملة",hot:"سخن",water:"مية",cold:"ساقع",my:"بتاعي",brother:"أخويا",swam:"عوّم",i:"أنا",read:"قريت",book:"كتاب",under:"تحت",tree:"شجرة",in:"في",evening:"بالليل",ate:"أكلنا",fish:"سمك",restaurant:"مطعم",sister:"أختي",danced:"رقصت",music:"موسيقى",everyone:"كل الناس",laughed:"ضحكوا",came:"رجعنا",home:"بيت",tired:"تعبانين",very:"جدًا",happy:"مبسوطين"},
 key:[{w:"journey",ar:"رحلة"},{w:"weather",ar:"جو"},{w:"beach",ar:"شط"},{w:"sand",ar:"رملة"},{w:"swam",ar:"يعوم"},{w:"restaurant",ar:"مطعم"}]
},
{
 id:"garden", level:"A1", levelAr:"مبتدئ", minutes:2, art:"garden",
 title:"The Neighbor's Garden", titleAr:"جنينة الجيران",
 chapters:[
  {title:"الفصل الأول · الجنينة", sentences:[
   {en:"Our neighbor has a small garden behind the house.", ar:"جارنا عنده جنينة صغيرة ورا البيت."},
   {en:"Every morning, she waters the flowers before work.", ar:"كل صباح، بتروي الزرع قبل الشغل."},
   {en:"In spring, the garden is full of green leaves and birds.", ar:"في الربيع، الجنينة مليانة ورق أخضر وعصافير."}
  ]},
  {title:"الفصل التاني · الطماطم", sentences:[
   {en:"She grows tomatoes, and she gives some to us.", ar:"بتزرع طماطم، وبتدينا منها شوية."},
   {en:"My mother says her garden is the most beautiful on our street.", ar:"مامتي بتقول جنينتها أحلى واحدة في شارعنا."},
   {en:"Last week, I helped her plant a small tree.", ar:"الأسبوع اللي فات، ساعدتها تزرع شجرة صغيرة."},
   {en:"Now I understand why she loves this place.", ar:"دلوقتي فهمت ليه هي بتحب المكان ده."},
   {en:"A garden is hard work, but it is also fun.", ar:"الجنينة شغل صعب، بس كمان ممتعة."}
  ]}
 ],
 gloss:{our:"بتاعنا",neighbor:"جار",has:"عنده",a:"أداة نكرة",small:"صغير",garden:"جنينة",behind:"ورا",the:"أداة تعريف (الـ)",house:"بيت",every:"كل",morning:"صباح",she:"هي",waters:"تروي",flowers:"زرع / زهور",before:"قبل",work:"شغل",in:"في",spring:"ربيع",is:"يكون",full:"مليان",of:"من",green:"أخضر",leaves:"ورق شجر",and:"و",birds:"عصافير",grows:"تزرع",tomatoes:"طماطم",gives:"تدي",some:"شوية",to:"لـ",us:"احنا",my:"بتاعتي",mother:"مامتي",says:"بتقول",her:"بتاعتها",most:"أكتر",beautiful:"جميل / حلو",on:"في",street:"شارع",last:"اللي فات",week:"أسبوع",i:"أنا",helped:"ساعدت",plant:"تزرع",tree:"شجرة",now:"دلوقتي",understand:"فهمت",why:"ليه",loves:"بتحب",this:"ده",place:"مكان",hard:"صعب",but:"بس",it:"هو",also:"كمان",fun:"ممتع"},
 key:[{w:"garden",ar:"جنينة"},{w:"neighbor",ar:"جار"},{w:"waters",ar:"يروي"},{w:"grows",ar:"يزرع"},{w:"leaves",ar:"ورق شجر"}]
}
,
{
 id:"lesson", level:"A1", levelAr:"مبتدئ", minutes:2, art:"classroom",
 title:"The English Lesson", titleAr:"درس الإنجليزي",
 chapters:[
  {title:"الفصل الأول · الدرس", sentences:[
   {en:"Every Monday, Karim goes to an English lesson after work.", ar:"كل يوم اتنين، كريم بيروح درس إنجليزي بعد الشغل."},
   {en:"His teacher writes new words on the board and explains them.", ar:"مدرسه بيكتب كلمات جديدة على السبورة ويشرحها."},
   {en:"Karim keeps a small notebook in his bag.", ar:"كريم بيحتفظ بنوتة صغيرة في شنطته."},
   {en:"He draws a picture next to every difficult word.", ar:"بيرسم صورة جنب كل كلمة صعبة."}
  ]},
  {title:"الفصل التاني · الأحد", sentences:[
   {en:"On Sunday, he studies at the library for two hours.", ar:"يوم الحد، بيدرس في المكتبة لمدة ساعتين."},
   {en:"He reads short stories and answers the questions.", ar:"بيقرأ قصص قصيرة ويجاوب على الأسئلة."},
   {en:"His English is better now, and his job is easier.", ar:"إنجليزيته بقت أحسن، وشغله بقى أسهل."},
   {en:"Learning a language takes time, but it is possible.", ar:"تعلم لغة بياخد وقت، بس ممكن."}
  ]}
 ],
 gloss:{every:"كل",monday:"الاتنين",karim:"كريم (اسم)",goes:"يروح",to:"لـ",an:"أداة نكرة",english:"إنجليزي",lesson:"درس",after:"بعد",work:"شغل",his:"بتاعه",teacher:"مدرس",writes:"يكتب",new:"جديد",words:"كلمات",on:"على",the:"أداة تعريف (الـ)",board:"سبورة",and:"و",explains:"يشرح",them:"هم / ـهم",keeps:"يحتفظ",a:"أداة نكرة",small:"صغير",notebook:"نوتة",in:"في",bag:"شنطة",he:"هو",draws:"يرسم",picture:"صورة",next:"جنب",difficult:"صعب",word:"كلمة",sunday:"الحد",studies:"يدرس",at:"في",library:"مكتبة",for:"لمدة",two:"اتنين",hours:"ساعات",reads:"يقرأ",short:"قصير",stories:"قصص",answers:"يجاوب",questions:"أسئلة",is:"يكون",better:"أحسن",now:"دلوقتي",job:"شغل",easier:"أسهل",learning:"تعلم",language:"لغة",takes:"ياخد",time:"وقت",but:"بس",it:"هو",possible:"ممكن"},
 key:[{w:"lesson",ar:"درس"},{w:"teacher",ar:"مدرس"},{w:"library",ar:"مكتبة"},{w:"difficult",ar:"صعب"},{w:"language",ar:"لغة"},{w:"possible",ar:"ممكن"}]
}
,
{
 id:"cold", level:"A1", levelAr:"مبتدئ", minutes:2, art:"winter",
 title:"A Cold Morning", titleAr:"صباح بارد",
 chapters:[
  {title:"الفصل الأول · قبل الشغل", sentences:[
   {en:"The morning is cold, so Ahmed wears a coat and a hat.", ar:"الصبح بارد، فأحمد لبس بالطو وطاقية."},
   {en:"His sister puts on her new clothes and a red dress.", ar:"أخته لبست هدومها الجديدة وفستان أحمر."},
   {en:"They drink coffee and wait for the bus.", ar:"شربوا قهوة واستنوا الأتوبيس."},
   {en:"The sky is grey, and a cloud covers the sun.", ar:"السما رمادي، وسحابة غطت الشمس."}
  ]},
  {title:"الفصل التاني · المكتب", sentences:[
   {en:"At the office, the room is warm and the light is good.", ar:"في المكتب، الأوضة دافية والنور كويس."},
   {en:"Ahmed is busy, but he is not angry.", ar:"أحمد مشغول، بس مش غضبان."},
   {en:"He finishes his work early and goes home.", ar:"خلص شغله بدري وراح البيت."}
  ]}
 ],
 gloss:{the:"أداة تعريف (الـ)",morning:"صباح",is:"يكون",cold:"بارد",so:"فـ",ahmed:"أحمد (اسم)",wears:"يلبس",a:"أداة نكرة",coat:"بالطو",and:"و",hat:"طاقية",his:"بتاعه",sister:"أخته",puts:"تلبس",on:"على",her:"بتاعتها",new:"جديد",clothes:"هدوم",red:"أحمر",dress:"فستان",they:"هم",drink:"يشربوا",coffee:"قهوة",wait:"يستنوا",for:"على",bus:"أتوبيس",sky:"سما",grey:"رمادي",cloud:"سحابة",covers:"تغطي",sun:"شمس",at:"في",office:"مكتب",room:"أوضة",warm:"دافي",light:"نور",good:"كويس",busy:"مشغول",but:"بس",he:"هو",not:"مش",angry:"غضبان",finishes:"يخلص",work:"شغل",early:"بدري",goes:"يروح",home:"بيت"},
 key:[{w:"cold",ar:"بارد"},{w:"coat",ar:"بالطو"},{w:"cloud",ar:"سحابة"},{w:"busy",ar:"مشغول"},{w:"angry",ar:"غضبان"}]
}
,
{
 id:"wallet", level:"B1", levelAr:"متوسط", minutes:4, art:"wallet",
 title:"The Lost Wallet", titleAr:"المحفظة الضايعة",
 chapters:[
  {title:"الفصل الأول · في الأتوبيس", sentences:[
   {en:"On his way to work, Tarek found a wallet on the bus.", ar:"في طريقه للشغل، طارق لاقى محفظة في الأتوبيس."},
   {en:"There was money inside, and a photo of a small girl.", ar:"كان فيها فلوس، وصورة بنت صغيرة."},
   {en:"He could keep the money, but he knew it was wrong.", ar:"كان يقدر ياخد الفلوس، بس عارف إن ده غلط."},
   {en:"He searched for a name or an address.", ar:"دوّر على اسم أو عنوان."}
  ]},
  {title:"الفصل التاني · صاحب المحفظة", sentences:[
   {en:"Finally, he found a card with a phone number.", ar:"أخيرًا لاقى كارت فيه رقم تليفون."},
   {en:"The owner answered and sounded worried.", ar:"صاحبها رد وصوته كان قلقان."},
   {en:"They met at the station, and the man thanked him.", ar:"اتقابلوا في المحطة، والراجل شكره."},
   {en:"Tarek was late for work, but he felt calm.", ar:"طارق اتأخر على الشغل، بس حسّ براحة."}
  ]},
  {title:"الفصل التالت · المكافأة", sentences:[
   {en:"The man wanted to give him a reward, but Tarek refused.", ar:"الراجل كان عايز يديه مكافأة، بس طارق رفض."},
   {en:"He said he only did his duty and did not expect anything.", ar:"قال إنه عمل واجبه بس ومكانش متوقع حاجة."},
   {en:"The man respected that and asked for his address.", ar:"الراجل احترم ده وطلب عنوانه."},
   {en:"A week later, a letter arrived with a short thank-you note.", ar:"بعد أسبوع، وصل جواب فيه كلمة شكر قصيرة."}
  ]}
 ],
 gloss:{wanted:"عايز",give:"يديه",said:"قال",did:"فعل مساعد",not:"مش",anything:"حاجة",that:"ده",asked:"طلب",week:"أسبوع",later:"بعد",you:"شكرًا لك",reward:"مكافأة",refused:"رفض",only:"بس",did2:"فعل مساعد",duty:"واجب",expect:"يتوقع",respected:"احترم",asked2:"طلب",address2:"عنوانه",letter:"جواب",arrived:"وصل",short:"قصيرة",thank:"شكر",note:"كلمة / ملاحظة",an:"أداة نكرة",on:"في",his:"بتاعه",way:"طريق",to:"لـ",work:"شغل",tarek:"طارق (اسم)",found:"لاقى",a:"أداة نكرة",wallet:"محفظة",the:"أداة تعريف (الـ)",bus:"أتوبيس",there:"فيه",was:"كان",money:"فلوس",inside:"جوه",and:"و",photo:"صورة",of:"بتاع",small:"صغيرة",girl:"بنت",he:"هو",could:"كان يقدر",keep:"ياخد / يحتفظ",but:"بس",knew:"عارف",it:"ده",wrong:"غلط",searched:"دوّر",for:"على",name:"اسم",or:"أو",address:"عنوان",finally:"أخيرًا",card:"كارت",with:"فيه",phone:"تليفون",number:"رقم",owner:"صاحبها",answered:"رد",sounded:"صوته بان",worried:"قلقان",they:"هم",met:"اتقابلوا",at:"في",station:"محطة",man:"راجل",thanked:"شكره",him:"ـه",late:"متأخر",felt:"حسّ",calm:"راحة / هدوء"},
 key:[{w:"wallet",ar:"محفظة"},{w:"owner",ar:"صاحب"},{w:"searched",ar:"يبحث"},{w:"worried",ar:"قلقان"},{w:"calm",ar:"هادي"}]
},
{
 id:"plans", level:"B1", levelAr:"متوسط", minutes:4, art:"station",
 title:"A Change of Plans", titleAr:"تغيير في الخطة",
 chapters:[
  {title:"الفصل الأول · المحطة", sentences:[
   {en:"Nour had planned to travel on Friday morning.", ar:"نور كانت خططت إنها تسافر صباح الجمعة."},
   {en:"At the station, she discovered that her train was cancelled.", ar:"في المحطة اكتشفت إن قطرها اتلغى."},
   {en:"She had an important meeting in the afternoon.", ar:"كان عندها اجتماع مهم بعد الظهر."},
   {en:"She asked the staff for another way.", ar:"سألت الموظفين عن طريقة تانية."}
  ]},
  {title:"الفصل التاني · في العربية", sentences:[
   {en:"A man offered her a seat in his car.", ar:"راجل عرض عليها مكان في عربيته."},
   {en:"She hesitated, then accepted.", ar:"ترددت، بعدها وافقت."},
   {en:"They arrived on time, and the meeting went well.", ar:"وصلوا في الوقت، والاجتماع مشي كويس."},
   {en:"Sometimes a problem brings a new friend.", ar:"أحيانًا المشكلة بتجيب صاحب جديد."}
  ]},
  {title:"الفصل التالت · درس", sentences:[
   {en:"Later, she learned that the delay was caused by an emergency.", ar:"بعد كده عرفت إن التأخير كان سببه حالة طارئة."},
   {en:"She decided to leave earlier next time and to check the news.", ar:"قررت تسافر بدري المرة الجاية وتتابع الأخبار."},
   {en:"She also prepared a plan B, just in case.", ar:"وكمان جهزت خطة بديلة، احتياطي."},
   {en:"It was a small lesson, but she would not forget it.", ar:"كان درس صغير، بس مش هتنساه."}
  ]}
 ],
 gloss:{by:"بسبب",b:"ب (خطة ب)",it:"ـه",small:"صغير",lesson:"درس",but:"بس",not:"مش",later:"بعد كده",learned:"عرفت",delay:"التأخير",caused:"سببه",emergency:"حالة طارئة",decided:"قررت",leave:"تسافر",earlier:"بدري",next:"الجاية",check:"تتابع",news:"الأخبار",also:"كمان",prepared:"جهزت",plan:"خطة",just:"احتياطي",case:"حالة",would:"كانت هـ",forget:"تنساه",nour:"نور (اسم)",had:"كان (فعل مساعد)",planned:"خططت",to:"إنها",travel:"تسافر",on:"في",friday:"الجمعة",morning:"صباح",at:"في",the:"أداة تعريف (الـ)",station:"محطة",she:"هي",discovered:"اكتشفت",that:"إن",her:"بتاعها",train:"قطر",was:"كان",cancelled:"اتلغى",an:"أداة نكرة",important:"مهم",meeting:"اجتماع",in:"في",afternoon:"بعد الظهر",asked:"سألت",staff:"الموظفين",for:"عن",another:"تانية",way:"طريقة",a:"أداة نكرة",man:"راجل",offered:"عرض",seat:"مكان",his:"بتاعته",car:"عربية",hesitated:"ترددت",then:"بعدها",accepted:"وافقت",they:"هم",arrived:"وصلوا",time:"وقت",and:"و",went:"مشي",well:"كويس",sometimes:"أحيانًا",problem:"مشكلة",brings:"بتجيب",new:"جديد",friend:"صاحب"},
 key:[{w:"planned",ar:"خطط"},{w:"discovered",ar:"اكتشف"},{w:"cancelled",ar:"ملغي"},{w:"hesitated",ar:"تردد"},{w:"accepted",ar:"وافق"}]
}
,
{
 id:"phone", level:"B1", levelAr:"متوسط", minutes:4, art:"phonetable",
 title:"A Phone Call at Midnight", titleAr:"مكالمة نص الليل",
 chapters:[
  {title:"الفصل الأول · الرنة", sentences:[
   {en:"The phone rang at midnight, and Salma woke up immediately.", ar:"التليفون رن نص الليل، وسلمى صحيت فورًا."},
   {en:"Her brother was calling from the hospital.", ar:"أخوها كان بيتصل من المستشفى."},
   {en:"Their father had fallen, but he was not in danger.", ar:"أبوهم وقع، بس مكانش في خطر."},
   {en:"She listened carefully and wrote down the room number.", ar:"سمعت بتركيز وكتبت رقم الأوضة."}
  ]},
  {title:"الفصل التاني · الطريق", sentences:[
   {en:"She could not find a taxi at that hour.", ar:"معرفتش تلاقي تاكسي في الوقت ده."},
   {en:"She called her neighbour, who drove her to the hospital.", ar:"كلمت جارها، وهو وصّلها المستشفى."},
   {en:"Her father was sitting up and smiling.", ar:"أبوها كان قاعد ومبتسم."},
   {en:"She stayed with him until morning, then went to work.", ar:"فضلت معاه لحد الصبح، وبعدها راحت الشغل."}
  ]},
  {title:"الفصل التالت · بعد كام يوم", sentences:[
   {en:"A few days later, the doctor allowed him to go home.", ar:"بعد كام يوم، الدكتور سمح له يروح البيت."},
   {en:"Salma arranged the medicine and asked her brother to stay with him.", ar:"سلمى رتبت الدوا وطلبت من أخوها يفضل معاه."},
   {en:"She felt tired, but also grateful for the help she received.", ar:"حست إنها تعبانة، بس ممتنة للمساعدة اللي وصلتها."},
   {en:"She promised herself to visit more often.", ar:"وعدت نفسها إنها تزورهم أكتر."}
  ]}
 ],
 gloss:{days:"أيام",later:"بعد كده",go:"يروح",home:"بيت",asked:"طلبت",stay:"يفضل",felt:"حست",tired:"تعبانة",also:"كمان",for:"على",visit:"يزور",few:"كام",doctor:"الدكتور",allowed:"سمح",arranged:"رتبت",medicine:"الدوا",grateful:"ممتنة",help:"مساعدة",received:"وصلتها",promised:"وعدت",herself:"نفسها",more:"أكتر",often:"كتير",the:"أداة تعريف (الـ)",phone:"تليفون",rang:"رن",at:"في",midnight:"نص الليل",and:"و",salma:"سلمى (اسم)",woke:"صحيت",up:"فوق",immediately:"فورًا",her:"بتاعها",brother:"أخوها",was:"كان",calling:"بيتصل",from:"من",hospital:"مستشفى",their:"بتاعهم",father:"أبوهم",had:"كان (مساعد)",fallen:"وقع",but:"بس",he:"هو",not:"مش",in:"في",danger:"خطر",she:"هي",listened:"سمعت",carefully:"بتركيز",wrote:"كتبت",down:"ـ",room:"أوضة",number:"رقم",could:"كانت تقدر",find:"تلاقي",a:"أداة نكرة",taxi:"تاكسي",that:"ده",hour:"ساعة",called:"كلمت",neighbour:"جارها",who:"اللي",drove:"وصّلها",to:"لـ",sitting:"قاعد",smiling:"مبتسم",stayed:"فضلت",with:"مع",him:"ـه",until:"لحد",morning:"الصبح",then:"بعدها",went:"راحت",work:"شغل"},
 key:[{w:"midnight",ar:"نص الليل"},{w:"hospital",ar:"مستشفى"},{w:"danger",ar:"خطر"},{w:"carefully",ar:"بتركيز"},{w:"neighbour",ar:"جار"}]
},
{
 id:"exam", level:"B1", levelAr:"متوسط", minutes:4, art:"exampaper",
 title:"The Exam She Failed", titleAr:"الامتحان اللي سقطت فيه",
 chapters:[
  {title:"الفصل الأول · النتيجة", sentences:[
   {en:"Layla checked the results online and saw that she had failed.", ar:"ليلى شافت النتيجة أونلاين ولقت إنها سقطت."},
   {en:"She had studied for months, and she felt terrible.", ar:"كانت درست لشهور، وحست إنها في حالة وحشة."},
   {en:"For two days, she did not want to talk to anyone.", ar:"لمدة يومين، مكانتش عايزة تكلم حد."},
   {en:"Her friend told her: one exam does not decide your life.", ar:"صاحبتها قالتلها: امتحان واحد مش بيقرر حياتك."}
  ]},
  {title:"الفصل التاني · المحاولة التانية", sentences:[
   {en:"Layla asked her teacher for advice.", ar:"ليلى سألت مدرسها عن نصيحة."},
   {en:"He explained what went wrong and helped her plan again.", ar:"شرحلها إيه اللي غلط وساعدها تخطط تاني."},
   {en:"She practised every day and learned from her mistakes.", ar:"اتمرنت كل يوم واتعلمت من غلطها."},
   {en:"Three months later, she passed with a good result.", ar:"بعد تلات شهور، نجحت بنتيجة كويسة."}
  ]},
  {title:"الفصل التالت · السنة الجديدة", sentences:[
   {en:"The next year, she chose a different subject.", ar:"السنة اللي بعدها، اختارت تخصص تاني."},
   {en:"She became more confident and less afraid of failure.", ar:"بقت أكتر ثقة وأقل خوف من الفشل."},
   {en:"Her teacher said she had improved a lot.", ar:"مدرسها قال إنها اتقدمت كتير."},
   {en:"She understood that one bad day does not decide a whole life.", ar:"فهمت إن يوم وحش مش بيقرر حياة كاملة."}
  ]}
 ],
 gloss:{year:"سنة",more:"أكتر",afraid:"خوف",of:"من",said:"قال",next:"اللي بعدها",chose:"اختارت",different:"تاني",subject:"تخصص",became:"بقت",confident:"ثقة",less:"أقل",failure:"الفشل",improved:"اتقدمت",lot:"كتير",understood:"فهمت",bad:"وحش",whole:"كاملة",a:"أداة نكرة",with:"مع",for:"لمدة",layla:"ليلى (اسم)",checked:"شافت / راجعت",the:"أداة تعريف (الـ)",results:"النتيجة",online:"أونلاين",and:"و",saw:"شافت",that:"إن",she:"هي",had:"كان",failed:"سقطت",studied:"درست",for:"لمدة",months:"شهور",felt:"حست",terrible:"وحش جدًا",two:"اتنين",days:"أيام",did:"فعل مساعد",not:"مش",want:"عايزة",to:"إنها",talk:"تكلم",anyone:"حد",her:"بتاعتها",friend:"صاحبتها",told:"قالتلها",one:"واحد",exam:"امتحان",does:"فعل مساعد",decide:"يقرر",your:"بتاعتك",life:"حياة",asked:"سألت",teacher:"مدرسها",advice:"نصيحة",he:"هو",explained:"شرحلها",what:"إيه",went:"مشي",wrong:"غلط",helped:"ساعدها",plan:"تخطط",again:"تاني",practised:"اتمرنت",every:"كل",day:"يوم",learned:"اتعلمت",from:"من",mistakes:"غلطها",three:"تلاتة",later:"بعد",passed:"نجحت",good:"كويسة",result:"نتيجة"},
 key:[{w:"failed",ar:"سقط / فشل"},{w:"terrible",ar:"فظيع"},{w:"advice",ar:"نصيحة"},{w:"mistakes",ar:"أخطاء"},{w:"practised",ar:"تمرن"}]
}
,
{
 id:"shopkeeper", level:"B1", levelAr:"متوسط", minutes:4, art:"bookshop",
 title:"The Shopkeeper's Promise", titleAr:"وعد صاحب المحل",
 chapters:[
  {title:"الفصل الأول · الطلب", sentences:[
   {en:"The shopkeeper promised to keep a book for Yara until Friday.", ar:"صاحب المحل وعد يحتفظ بكتاب ليارة لحد الجمعة."},
   {en:"She came on Friday, but the book was already sold.", ar:"جت يوم الجمعة، بس الكتاب كان اتباع خلاص."},
   {en:"She was disappointed, but she did not complain.", ar:"اتضايقت، بس ماشتكيتش."},
   {en:"The shopkeeper felt bad and offered to order another copy.", ar:"صاحب المحل حسّ وحش وعرض يطلب نسخة تانية."}
  ]},
  {title:"الفصل التاني · بعد أسبوع", sentences:[
   {en:"A week later, the book arrived, and he called her.", ar:"بعد أسبوع، الكتاب وصل، فكلمها."},
   {en:"He did not charge her for the delivery.", ar:"ماخدش منها فلوس التوصيل."},
   {en:"Yara was surprised and told her friends about the shop.", ar:"يارا اتفاجئت وحكت لصحابها عن المحل."},
   {en:"A small promise can build trust for years.", ar:"وعد صغير يبني ثقة لسنين."}
  ]},
  {title:"الفصل التالت · المحل بيكبر", sentences:[
   {en:"More people started to visit the shop after that.", ar:"ناس أكتر بدأت تزور المحل بعد كده."},
   {en:"The owner decided to add a small corner for children's books.", ar:"صاحب المحل قرر يضيف ركن صغير لكتب الأطفال."},
   {en:"He also offered a discount for students.", ar:"وكمان عمل خصم للطلبة."},
   {en:"He said the profit was less, but the shop had become a place people love.", ar:"قال إن المكسب قل، بس المحل بقى مكان الناس بتحبه."}
  ]}
 ],
 gloss:{"children's":"الأطفال",more:"أكتر",people:"ناس",visit:"يزور",after:"بعد",that:"ده",owner:"صاحب",decided:"قرر",corner:"ركن",children:"الأطفال",books:"كتب",also:"كمان",said:"قال",less:"قل",had:"بقى",place:"مكان",started:"بدأت",visit2:"تزور",decided2:"قرر",add:"يضيف",corner2:"ركن",children:"الأطفال",discount:"خصم",students:"الطلبة",profit:"المكسب",less2:"قل",become:"بقى",love:"بتحبه",the:"أداة تعريف (الـ)",shopkeeper:"صاحب المحل",promised:"وعد",to:"إنه",keep:"يحتفظ",a:"أداة نكرة",book:"كتاب",for:"لـ",yara:"يارا (اسم)",until:"لحد",friday:"الجمعة",she:"هي",came:"جت",on:"في",but:"بس",was:"كان",already:"خلاص",sold:"اتباع",disappointed:"متضايقة",did:"فعل مساعد",not:"مش",complain:"تشتكي",felt:"حسّ",bad:"وحش",and:"و",offered:"عرض",order:"يطلب",another:"تانية",copy:"نسخة",week:"أسبوع",later:"بعد",arrived:"وصل",he:"هو",called:"كلمها",her:"ـها",charge:"يحاسب",delivery:"توصيل",surprised:"متفاجئة",told:"حكت",friends:"صحابها",about:"عن",shop:"محل",small:"صغير",promise:"وعد",can:"يقدر",build:"يبني",trust:"ثقة",years:"سنين"},
 key:[{w:"promised",ar:"وعد"},{w:"disappointed",ar:"متضايق"},{w:"complain",ar:"يشتكي"},{w:"delivery",ar:"توصيل"},{w:"trust",ar:"ثقة"}]
},
{
 id:"power", level:"B1", levelAr:"متوسط", minutes:4, art:"candle",
 title:"The Night the Power Went Out", titleAr:"ليلة ما النور قطع",
 chapters:[
  {title:"الفصل الأول · الضلمة", sentences:[
   {en:"The power went out at eight, and the whole street became dark.", ar:"النور قطع الساعة تمانية، والشارع كله بقى ضلمة."},
   {en:"Hana looked for candles in the kitchen.", ar:"هنا دورت على شمع في المطبخ."},
   {en:"Her children were afraid of the silence.", ar:"عيالها كانوا خايفين من السكوت."},
   {en:"She sat with them and told them a funny story.", ar:"قعدت معاهم وحكتلهم قصة مضحكة."}
  ]},
  {title:"الفصل التاني · الجيران", sentences:[
   {en:"The neighbours came outside with chairs and tea.", ar:"الجيران نزلوا برا بكراسي وشاي."},
   {en:"Everyone talked and laughed in the street.", ar:"كل الناس اتكلموا وضحكوا في الشارع."},
   {en:"When the lights returned, nobody wanted to go home.", ar:"لما النور رجع، محدش كان عايز يروح."},
   {en:"Sometimes a difficult night brings people together.", ar:"أحيانًا الليلة الصعبة بتجمع الناس."}
  ]}
 ],
 gloss:{to:"إنه",the:"أداة تعريف (الـ)",power:"نور / كهربا",went:"راح / قطع",out:"برا",at:"الساعة",eight:"تمانية",and:"و",whole:"كله",street:"شارع",became:"بقى",dark:"ضلمة",hana:"هنا (اسم)",looked:"دورت",for:"على",candles:"شمع",in:"في",kitchen:"مطبخ",her:"بتاعتها",children:"عيالها",were:"كانوا",afraid:"خايفين",of:"من",silence:"سكوت",she:"هي",sat:"قعدت",with:"مع",them:"هم",told:"حكتلهم",a:"أداة نكرة",funny:"مضحكة",story:"قصة",neighbours:"الجيران",came:"نزلوا",outside:"برا",chairs:"كراسي",tea:"شاي",everyone:"كل الناس",talked:"اتكلموا",laughed:"ضحكوا",when:"لما",lights:"النور",returned:"رجع",nobody:"محدش",wanted:"عايز",go:"يروح",home:"بيت",sometimes:"أحيانًا",difficult:"صعبة",night:"ليلة",brings:"بتجمع",people:"ناس",together:"مع بعض"},
 key:[{w:"power",ar:"كهربا / نور"},{w:"candles",ar:"شمع"},{w:"silence",ar:"سكوت"},{w:"neighbours",ar:"جيران"},{w:"together",ar:"مع بعض"}]
}
,
{
 id:"offer", level:"B1", levelAr:"متوسط", minutes:4, art:"decision",
 title:"A Difficult Decision", titleAr:"قرار صعب",
 chapters:[
  {title:"الفصل الأول · العرض", sentences:[
   {en:"When the company offered Omar a new position, he did not answer at once.", ar:"لما الشركة عرضت على عمر وظيفة جديدة، مردش على طول."},
   {en:"The salary was better, but the office was in another city.", ar:"المرتب كان أحسن، بس المكتب في مدينة تانية."},
   {en:"He had to consider his family and the cost of moving.", ar:"كان لازم يفكر في عيلته وتكلفة الانتقال."},
   {en:"His boss told him to take his time.", ar:"مديره قاله خد وقتك."}
  ]},
  {title:"الفصل التاني · القرار", sentences:[
   {en:"That evening, he discussed it with his wife.", ar:"بالليل، ناقش الموضوع مع مراته."},
   {en:"She said the decision belonged to him, but she looked worried.", ar:"قالت إن القرار قراره، بس شكلها كان قلقان."},
   {en:"In the end, he refused the offer and stayed.", ar:"في الآخر، رفض العرض وفضل مكانه."},
   {en:"He knew it was the honest choice for his family.", ar:"كان عارف إن ده الاختيار الأمين لعيلته."}
  ]}
 ],
 gloss:{when:"لما",the:"أداة تعريف (الـ)",company:"شركة",offered:"عرضت",omar:"عمر (اسم)",a:"أداة نكرة",new:"جديدة",position:"وظيفة / منصب",he:"هو",did:"فعل مساعد",not:"مش",answer:"يرد",at:"في",once:"على طول",salary:"مرتب",was:"كان",better:"أحسن",but:"بس",office:"مكتب",in:"في",another:"تانية",city:"مدينة",had:"كان",to:"إنه",consider:"يفكر في",his:"بتاعه",family:"عيلة",and:"و",cost:"تكلفة",of:"بتاع",moving:"الانتقال",boss:"مدير",told:"قاله",him:"ـه",take:"خد",time:"وقت",that:"ده",evening:"بالليل",discussed:"ناقش",it:"الموضوع",with:"مع",wife:"مراته",she:"هي",said:"قالت",decision:"قرار",belonged:"ملك",looked:"شكلها كان",worried:"قلقان",end:"الآخر",refused:"رفض",offer:"العرض",stayed:"فضل",knew:"عارف",honest:"أمين",choice:"اختيار",for:"لـ"},
 key:[{w:"position",ar:"وظيفة / منصب"},{w:"salary",ar:"مرتب"},{w:"consider",ar:"يفكر في"},{w:"refused",ar:"رفض"},{w:"honest",ar:"أمين"}]
},
{
 id:"broken", level:"B1", levelAr:"متوسط", minutes:4, art:"school",
 title:"The Broken Window", titleAr:"الشباك المكسور",
 chapters:[
  {title:"الفصل الأول · الصبح", sentences:[
   {en:"Someone broke a window in the old school during the night.", ar:"حد كسر شباك في المدرسة القديمة بالليل."},
   {en:"In the morning, the head teacher called the police.", ar:"الصبح، الناظر كلم الشرطة."},
   {en:"Nobody had seen anything, and nobody wanted to speak.", ar:"محدش كان شاف حاجة، ومحدش كان عايز يتكلم."},
   {en:"A boy from the last class finally admitted it.", ar:"ولد من الفصل الأخير اعترف في الآخر."}
  ]},
  {title:"الفصل التاني · الإصلاح", sentences:[
   {en:"He said he had been playing and did not mean to damage anything.", ar:"قال إنه كان بيلعب ومكانش قصده يبوّظ حاجة."},
   {en:"The school did not punish him; they asked him to repair it.", ar:"المدرسة ماعاقبتوش؛ طلبوا منه يصلّحه."},
   {en:"He worked with the workers for a week and learned a skill.", ar:"اشتغل مع الصنايعية أسبوع واتعلم مهارة."},
   {en:"The teacher said: a mistake can teach more than a rule.", ar:"المدرس قال: الغلطة تقدر تعلّم أكتر من القاعدة."}
  ]}
 ],
 gloss:{someone:"حد",broke:"كسر",a:"أداة نكرة",window:"شباك",in:"في",the:"أداة تعريف (الـ)",old:"قديمة",school:"مدرسة",during:"خلال",night:"الليل",morning:"الصبح",head:"رئيس",teacher:"مدرس",called:"كلم",police:"شرطة",nobody:"محدش",had:"كان",seen:"شاف",anything:"أي حاجة",and:"و",wanted:"عايز",to:"إنه",speak:"يتكلم",boy:"ولد",from:"من",last:"الأخير",class:"فصل",finally:"في الآخر",admitted:"اعترف",it:"بيه",he:"هو",said:"قال",been:"كان",playing:"بيلعب",did:"فعل مساعد",not:"مش",mean:"قصده",damage:"يبوّظ",punish:"يعاقب",him:"ـه",they:"هم",asked:"طلبوا",repair:"يصلّح",worked:"اشتغل",with:"مع",workers:"الصنايعية",for:"لمدة",week:"أسبوع",learned:"اتعلم",skill:"مهارة",mistake:"غلطة",can:"تقدر",teach:"تعلّم",more:"أكتر",than:"من",rule:"قاعدة"},
 key:[{w:"broke",ar:"كسر"},{w:"admitted",ar:"اعترف"},{w:"punish",ar:"يعاقب"},{w:"repair",ar:"يصلح"},{w:"skill",ar:"مهارة"},{w:"mistake",ar:"غلطة"}]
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

/* الرسومات في art.js */
