/* ================================================================
   حكايات · طبقة الشرح بالإنجليزي — B2 / C1 / C2
   English-only explanation layer for the reader.
   ملف واحد، ES5، بدون مكتبات، بدون شبكة، بدون أصول خارجية.
   لا يلمس index.html ولا محتوى القصص: يضيف زر «؟» بجانب كل جملة
   عندها شرح، ويفتح نافذة داكنة فيها الجملة + شرح مبسّط بالإنجليزي.
   ================================================================ */
(function () {
  'use strict';

  var LKEY = 'hk_lang_v1';

  /* ---------------- البيانات ----------------
     DATA[storyId]["chapterIndex.sentenceIndex"] = explanation
     المفاتيح بالفصل + رقم الجملة لأن أرقام الجمل بتتكرر في كل فصل. */
  var DATA = {"b2-lastleaf":{"0.0":"The two women lived together in a small apartment high up in an old building.","0.1":"Their building was in a New York area full of artists and writers.","0.2":"From their window they could only see a brick wall and an old climbing plant.","0.3":"A serious illness spread through the city that autumn and Johnsy caught it.","0.5":"The doctor said her body was healthy, but she had lost hope of living.","0.6":"He meant that medicine cannot help someone who has given up on life.","1.1":"She believed her own life would end when the plant lost its last leaf.","1.4":"He was an old man who drank heavily and had failed as a painter.","1.5":"He promised to paint one great work someday, but the younger artists mocked him.","2.5":"After three days she wanted to eat again, which was a good sign.","2.6":"The doctor said she would recover because she had decided to live.","2.7":"Sue delayed the sad news about Behrman until later that day.","3.0":"The old painter died in hospital that week from a serious lung illness.","3.1":"The building guard found him soaked and cold, his hands still covered in paint.","3.2":"Sue asked her to look at the leaf very carefully this time.","3.3":"What she saw was only a painted leaf on the brick wall.","3.4":"He went out in the bad weather to paint it before she woke.","3.6":"In the end the old painter created the great work he always promised.","3.7":"His one painted leaf was the great work, and it kept Johnsy alive."},"b2-openwindow":{"0.0":"Framton came to a quiet country place because his nerves were bad.","0.1":"She gave him introductions to people she knew long ago in that area.","0.3":"A teenage girl answered the door and went to fetch her aunt.","0.4":"She was fifteen but she talked like a much older, more confident woman.","0.5":"He admitted he knew almost no one in that part of the country.","0.6":"He knew nothing about the aunt except her name.","0.7":"Vera said something very sad had happened to her aunt three years before.","1.1":"Her aunt left the window open every day and hoped someone would return.","1.2":"Her husband and brothers left home to shoot birds three years ago.","1.3":"They crossed the wet fields and none of them returned.","1.4":"The three men disappeared in the wet, soft ground and their bodies were never found.","1.5":"She keeps hoping they are alive and speaks about them often.","1.6":"He felt pity for her and also feared the uncomfortable visit ahead.","2.0":"She spoke about hunting while he pretended to be interested.","2.1":"He wanted to talk about something happier instead of death.","2.2":"She ignored his words and kept looking at the window.","2.3":"She announced that the three missing men had arrived.","2.4":"He looked round and saw three shapes moving over the lawn towards the house.","2.6":"A dog followed them and the aunt greeted the group.","2.7":"He was so frightened that he left the room and ran away.","3.0":"She did not understand his sudden exit and why he left.","3.1":"Vera suggested the visitor had run away from the animal.","3.2":"She said the men had come back earlier that day, before eating.","3.5":"Vera invented a new false story while looking out of the window.","3.7":"He left without knowing that the sad story was completely made up."},"b2-silkstockings":{"0.0":"She checked the money again and again because it mattered so much.","0.1":"The money was for the family, not for her own pleasure.","0.3":"She had spent two days deciding what the family needed most.","0.4":"She had to buy shoes for the children and fuel to heat the home.","0.6":"She was very tired and the duty of spending carefully felt heavy.","1.2":"Fine thin stockings made of silk were lying right in front of her.","1.4":"She had never before owned something so expensive and beautiful.","1.6":"She put her cheap old stockings away and felt like another woman.","1.7":"She stopped thinking about her duties and walked out of the shop.","2.0":"After buying the stockings, the same street felt brighter to her.","2.3":"She was spending quickly but could not make herself stop.","2.6":"She felt like a tourist, not a poor local woman, that afternoon.","3.3":"She could feel the expensive stockings and how light her empty purse was.","3.4":"Real life and her duties came back into her mind on the bus.","3.5":"For a few hours she had lived like a rich lady.","3.6":"The journey ended and she got up without wanting to.","3.7":"She wished the journey would never end, because home meant her old life."},"c1-necklace":{"0.0":"She was beautiful and felt she deserved a much richer life than hers.","0.1":"Her husband had a small office job and she was disappointed with him.","0.2":"She imagined a rich home with fine furniture and expensive meals.","0.4":"His workplace invited them to a formal evening party later that month.","0.5":"She was not pleased at all and showed it by staying silent.","0.6":"She complained about having no good dress and started crying.","0.7":"He used the money he had saved for himself to buy her a dress.","0.8":"Even with the new dress she was unhappy when she saw herself.","0.9":"Without any jewels she felt she would seem poor next to rich guests.","1.1":"She visited a rich school friend who owned lots of expensive jewels.","1.3":"She picked up a diamond necklace and her hands trembled with excitement.","1.4":"She took the necklace home, pressing the box to her coat as she went.","1.6":"Everyone wanted to know her and even the minister asked her to dance.","1.7":"On the way home she put her hand to her neck to feel the necklace.","1.8":"The jewellery had disappeared and was no longer around her neck.","2.0":"They searched her dress, the taxi and the streets but the necklace was lost.","2.2":"They said the necklace lock was broken, which bought them time.","2.3":"They found a nearly identical necklace in a shop and had to buy it.","2.5":"They took loans from friends and strangers and promised to pay it back.","2.6":"They gave up their comfortable home and their maid to save money.","2.7":"She did hard housework and fought over prices to pay the debt.","2.8":"He took extra evening work copying documents for very little money.","3.0":"Ten years of hard work made her look much older than she was.","3.1":"Hard work and little money had changed her body and her voice.","3.3":"Now that everything was paid she felt free to explain the truth.","3.4":"She explained the loss, the replacement and the hard years that followed.","3.6":"Her friend said the borrowed necklace was a cheap copy, not diamonds.","3.8":"She remembered all the years of hard work that had been pointless."},"c1-monkeyspaw":{"0.2":"An old friend who had lived in India for a long time came to visit.","0.3":"He carried a dried animal foot that he seemed unwilling to display.","0.4":"He said magic had been put on it and it could grant three wishes.","0.5":"He picked up the paw and said he did not believe in magic.","0.6":"Morris wanted it burned because it was dangerous, but he kept it.","0.7":"He asked the magic paw for money and felt it twist in his fingers.","1.1":"Herbert died in an accident at work with a machine.","1.2":"His employers denied blame but paid the family exactly the wished amount.","1.3":"The parents were so shocked that they showed no feeling.","1.5":"Nobody spoke for days and the magic paw lay untouched.","1.6":"She woke suddenly in the middle of the night with an idea.","1.7":"She remembered that the magic paw still had two wishes to give.","1.8":"He believed the wish had caused the death and wanted no more.","2.0":"She asked to use a wish to bring their dead son home.","2.1":"He reminded her that their son was already buried.","2.2":"She refused to accept reason and made him use the paw.","2.3":"The magic paw moved and the flame suddenly went dark.","3.0":"She was too nervous to open the heavy lock on the door.","3.1":"She stood on a chair to reach the lock while he begged her not to.","3.3":"He used the last wish and the sound at the door ended suddenly.","3.4":"There was nobody outside when she finally got the door open.","3.5":"The street was completely empty with no sign of anyone.","3.6":"She waited at the open door while her husband stayed away from her.","3.8":"They climbed the stairs in silence and left the paw behind."},"c1-regret":{"0.0":"She was a single woman of forty who lived without a husband.","0.1":"Her only company was a dog and some cows.","0.2":"She dressed like a man and did hard farm work all day.","0.3":"She claimed she was happy without children of her own.","0.5":"He needed her to look after his children while his wife was sick.","0.6":"She agreed quickly without thinking, and then he drove away.","0.7":"The four children waited outside and stared at her silently.","0.8":"The little boy kept his bread without eating, as if he felt shy.","1.0":"The children were different ages, from ten down to a very small child.","1.4":"The small boy held her hand without saying anything first.","1.5":"She was not used to kindness, so she simply kept holding his hand.","1.9":"The children slept in her bed while she watched over them all night.","1.10":"The girl showed love but the woman was too shy to accept it.","2.0":"Two days later their father returned to collect them.","2.4":"She watched the cart until it disappeared down the road.","2.5":"Nothing in the house had changed, yet everything felt different to her.","2.7":"She ignored the dog and sat down without taking off her hat.","3.0":"Tears came without her understanding the reason at first.","3.1":"Her sadness was not about those children, because they were not her own.","3.2":"She wept for a life she never had and never noticed was missing.","3.3":"Work had filled her years and stopped her from feeling lonely.","3.4":"She finally understood that what she lacked was love and family.","3.6":"She still had daily work to do on the farm.","3.8":"In the silence she waited to hear children's voices that never came.","3.9":"She kept her sadness secret and the neighbours never saw any change."},"c2-bet":{"0.0":"A rich banker had a few guests in his private work room.","0.1":"One of the guests was a clever young lawyer who spoke softly.","0.2":"They began to discuss the death penalty and the banker said killing is fairer.","0.3":"The lawyer said any life, even in a prison cell, beats death.","0.4":"The banker offered two million if the lawyer could stay locked up five years.","0.5":"He accepted at once but made the stay in prison much longer.","0.6":"The banker thought it was crazy; the lawyer wanted to prove a point.","0.7":"They wrote the rules of the bet that night and he signed calmly.","1.0":"They built a small separate building in the garden for his prison.","1.1":"His cell was comfortable: he had music, reading, drink and letters.","1.2":"He studied foreign languages and mastered six in twelve months.","1.3":"He changed his interests from music to poetry and the study of money.","1.4":"He returned to music and the banker could hear him from the house.","1.5":"He read very slowly and this change made the banker nervous.","1.6":"His letters sounded odd and showed deep, controlled anger inside him.","1.7":"He wanted to quit once but the banker said no because of pride.","1.9":"From his window the banker saw how old and thin the prisoner looked.","2.1":"He had lost most of his money and paying the bet would ruin him.","2.2":"In the middle of the night he went quietly to the prisoner's building.","2.4":"He stood outside and considered the easiest way to escape the debt.","2.5":"He told himself that killing the lawyer would cause no trouble.","2.6":"Inside, the light showed a room completely covered in books and papers.","2.8":"The prisoner was terribly thin, like a dead body, and he moved back.","3.0":"A letter written in very small, neat writing lay on the table.","3.2":"He described fifteen years of complete loneliness with no other people.","3.3":"He said his learning was deeper than anything busy people ever gain.","3.4":"He said he now hated freedom, life and health and all normal joys.","3.5":"He wanted only to leave and refused the money he had won.","3.6":"He wrote that he no longer wanted anything, which he called freedom.","3.8":"The banker felt weak and deeply ashamed compared with the prisoner.","3.9":"The guard reported that the lawyer escaped just before the time was over.","3.10":"He hid the letter in a strong box and kept the secret for ever."},"c2-owlcreek":{"0.0":"A prisoner was standing on a board over a bridge, unable to move.","0.1":"Fast water ran under the bridge and the sky looked cold and clear.","0.4":"He was a farmer with a family, not a fighting man at all.","0.5":"He tried to escape fear by thinking of simple everyday things.","0.8":"The officer shut his book and the board under the prisoner moved.","1.0":"This man had always wanted to be a soldier but was never accepted.","1.1":"He came from a respected family and supported the war completely.","1.2":"The grey uniform suggested the man was on Farquhar's side.","1.3":"The soldier said enemy troops were near and the bridge could burn easily.","1.4":"He suggested that destroying the bridge would greatly help their side.","1.5":"Farquhar asked for details about burning it, then the man departed.","1.6":"He went out secretly that night without telling his wife his plan.","1.7":"He arrived at the bridge at night and other men were already there.","1.8":"The visitor had actually been an enemy soldier tricking him.","2.0":"As he dropped, everything around him turned into bright noise and light.","2.1":"He hit the cold river and the rope pulled hard at his throat.","2.2":"Under the water he used his mouth to grab the rope around his neck.","2.3":"He got his hands loose, removed the rope and could breathe again.","2.5":"Soldiers were shooting at him and bullets were hitting the water.","2.6":"He let the river carry him away from the bridge and the troops.","2.7":"After a long swim he finally reached the thick trees on the shore.","3.1":"He walked a long way without noticing the road beneath him.","3.5":"Everything went bright and loud, and then his experience ended.","3.6":"In reality he had been hanged; the escape was only in his mind."},"c2-ladyortiger":{"0.0":"This king was partly wild and cruel and partly thoughtful and modern.","0.1":"He was stubborn, and his decisions affected everyone in the kingdom.","0.2":"He created a big open space where trials happened in front of the people.","0.3":"Two doors that looked exactly the same stood side by side.","0.4":"One door hid a wild, dangerous animal waiting to attack.","0.5":"The other door hid a suitable young woman picked for the accused man.","0.6":"The prisoner had to choose a door without any information.","0.7":"A tiger meant guilt, and the animal would kill him publicly.","0.8":"A lady meant innocence, and he had to marry her immediately.","0.9":"People enjoyed both results and the king believed this system was fair.","1.0":"His daughter had emotions as powerful as her father's stubbornness.","1.1":"She fell in love with a poor, unimportant young man at court.","1.2":"They had a secret relationship in the garden for many months.","1.3":"When he discovered them he applied his own cruel system.","1.4":"He was arrested and a date was set for his public trial.","1.5":"She had her father's nature and also knew things nobody expected.","1.6":"She had paid someone secretly to learn where the tiger was.","1.7":"She knew the other woman, a girl who once smiled at her lover.","2.1":"He entered looking weak and white, and people felt sorry for him.","2.4":"He hoped for fear in her face but found a cold choice instead.","2.6":"He silently asked her which door, but she gave no sign.","2.8":"He went straight to the right door while everyone waited silently.","3.0":"The story ends before we learn what he found behind it.","3.1":"The author refuses to describe the result of his choice.","3.3":"Was her love strong enough to let him marry someone else?","3.4":"Or was she too jealous and cruel to let him live happily?","3.5":"She was young, proud and always allowed to have her way.","3.6":"Imagine her spending many nights imagining both doors and both results.","3.7":"The lady door meant life, happiness and another woman's love.","3.8":"He would have a long happy life with somebody else.","3.9":"The tiger kills fast, so that door ends everything immediately.","3.10":"The writer leaves the ending open on purpose and lets you decide."},"diary7":{"0.1":"All the food names on the menu look long and unfamiliar to me.","0.2":"He chose the priciest dish, which is typical of him.","1.1":"We disagree about the order because I pointed at the wrong picture.","1.2":"His laughter was so loud that strangers turned to stare.","1.3":"Dad tells us to stay polite, then eats my food himself.","1.4":"He shares his costly meal with me and I feel glad for him.","2.0":"The bill lists food that we never asked for.","2.1":"I panic because I believe we may have to wash dishes.","2.2":"Dad stays calm and quietly shows the waiter the wrong item.","2.3":"The waiter sees the error and explains that it belongs to other customers.","2.4":"The corrected bill costs less and Dad looks pleased at last.","3.0":"He leaves additional money for the waiter and teaches us the word.","3.1":"I wonder why we give extra money after his errors.","3.2":"The extra money rewards good service, not the errors.","3.3":"I think this is the wisest idea I have heard recently."},"diary8":{"0.1":"His alarm failed, so we left the house in a rush.","0.2":"We arrived just as the train was leaving and Dad shoved us in.","1.0":"When the sea came into view, everybody stopped talking to look.","1.1":"It was his first time at the sea and he acted like a child.","1.2":"The beach had few people and the sand was freezing under my feet.","1.3":"The wind blew his paper map into the sea before he could use it.","1.4":"We saw the map drift off and Dad said we did not need it.","2.0":"A bird stole my food the moment I put it down.","2.1":"I ran after the bird but it escaped with my food.","2.2":"He repeats the joke about the faster bird several times.","2.3":"The sea looked rougher than he imagined, so he stayed out.","2.4":"The freezing water made me swear and Dad ignored it.","3.0":"Later he refuses to leave the water even when called.","3.2":"As a boy he lost his shoes here and his father was angry.","3.3":"He jokes that we are naturally good at losing things at the beach.","4.0":"We found out too late that no transport was left.","4.1":"We walked in darkness and Dad paid with small change.","4.2":"I slept on my brother and he will tease me about it."},"diary9":{"0.0":"All week I told people I was prepared for the exam.","0.1":"Really I only repeated the easy questions I could already do.","0.3":"The easy start made me feel smart for a while.","1.0":"A note came across the floor and stopped at my shoe.","1.1":"I knew the small writing belonged to my classmate Tarek.","1.2":"The boy in front gave me quiet signals to notice him.","1.3":"I knew he wanted the note returned secretly.","2.0":"I thought about reading it since the final question was valuable.","2.1":"Cheating would have given me a higher mark with no risk.","2.2":"I had also told myself all week that I would change.","2.3":"I hid the note under my foot and looked at my own paper.","3.0":"The teacher noticed the whispering but stayed completely silent.","3.1":"At the end I had done what I could and skipped one question.","3.2":"After the exam he asked why I ignored his note.","3.3":"He acted as if I had done something small and mean.","4.0":"The results showed the fair mark for my honest work.","4.1":"His copied answers were old, so his result was worse than mine.","4.2":"He was angry with me, though my honesty had actually helped him.","4.3":"The teacher wrote that leaving a question blank can be the right choice.","5.0":"I often remember it when cheating seems easier than working.","5.1":"He says habits matter more than exam results, and I agree.","5.2":"The cheat note is no longer something I have to carry.","5.3":"I wrote this diary honestly, without copying anyone else's words."},"diary10":{"0.1":"I noticed a dark object lying partly beneath a car.","0.3":"Only one person was visible, far off with shopping.","1.0":"The wallet held a lot of cash, a card and a family photo.","1.1":"That money is huge for a schoolboy with almost no income.","1.2":"I must admit my first thought was about buying a bike, not helping.","1.3":"Then I imagined my father's serious look when people talk about honesty.","1.4":"The decision felt long, but really only a few minutes passed.","2.0":"I chose to stay and watch for the owner without knowing why.","2.1":"Standing still makes you think about what is right.","2.2":"The man with the bag looked like someone searching for a lost thing.","3.0":"When I said the word, he stopped and looked suddenly relieved.","3.1":"I returned it without checking the cash, to avoid seeming greedy.","3.2":"He sighed deeply, releasing the worry he had carried.","3.3":"He offered me money as thanks for saving him trouble.","4.0":"I said no because I did not want the money anyway.","4.1":"His strange laughter after hearing my name confused me.","4.2":"His son once brought home someone else's coat with food inside.","4.3":"The coat was mine, and we both laughed at the strange luck.","5.0":"The man ran the local bookshop and gave me a free book.","5.1":"I picked a used book on the same subject and ignored the humour.","5.2":"I think honesty means choosing stories you can tell without shame.","5.3":"I am buying the bike with my own slow savings."}};

  var TXT = {
    ar: { title: 'شرح مبسّط بالإنجليزي', close: 'إغلاق', open: 'شرح مبسّط بالإنجليزي' },
    en: { title: 'In simple English', close: 'Close', open: 'Simple English explanation' }
  };

  var CSS = [
    '.hkx-b{display:inline-block;vertical-align:top;margin:2px 2px 0 6px;padding:0;',
    'width:22px;height:22px;border-radius:50%;background:#202F36;border:1px solid #3E5260;',
    'color:#C3D2DC;font:800 12px/20px "Cairo",system-ui,sans-serif;text-align:center;',
    'cursor:pointer;direction:ltr;flex:0 0 auto}',
    '.hkx-b:hover{background:#273B44;color:#EAF3F8;border-color:#5B7382}',
    '.hkx-b:active{transform:scale(.94)}',
    '.hkx-b:focus{outline:2px solid #7FD8F5;outline-offset:2px}',
    '.hkx-ov{position:fixed;top:0;left:0;right:0;bottom:0;z-index:900;',
    'background:rgba(6,12,16,.76);display:flex;align-items:center;justify-content:center;',
    'padding:18px;direction:ltr}',
    '.hkx-pop{position:relative;width:100%;max-width:430px;background:#16232A;',
    'border:1px solid #3E5260;border-radius:18px;padding:18px 16px 18px;',
    'box-shadow:0 18px 50px rgba(0,0,0,.6);color:#E6F0F5;',
    'font-family:"Cairo",system-ui,-apple-system,sans-serif;max-height:80vh;overflow:auto}',
    '.hkx-pop:focus{outline:none}',
    '.hkx-lab{font-size:11px;font-weight:800;letter-spacing:.7px;color:#A9BCC7;margin:0 0 10px;padding:6px 44px 0 0;line-height:1.5}',
    '.hkx-sen{margin:0 0 12px;padding:0 0 12px;border-bottom:1px solid #2E4048;',
    'font-family:"Lora",Georgia,serif;font-size:17px;line-height:1.6;color:#EAF3F8}',
    '.hkx-exp{margin:0;font-size:16px;line-height:1.65;color:#DCE6ED}',
    '.hkx-rtl .hkx-lab{padding:6px 0 0 44px}',
    '.hkx-rtl .hkx-x{right:auto;left:8px}',
    '.hkx-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:10px;',
    'background:#1E2E36;border:1px solid #3E5260;color:#DCE6ED;font:400 18px/1 "Cairo",system-ui,sans-serif;',
    'cursor:pointer}',
    '.hkx-x:hover{background:#273B44;color:#EAF3F8}',
    '.hkx-x:focus{outline:2px solid #7FD8F5;outline-offset:2px}'
  ].join('');

  function lang() {
    try { return localStorage.getItem(LKEY) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  }

  function injectCSS() {
    if (document.getElementById('hkxStyle')) return;
    var st = document.createElement('style');
    st.id = 'hkxStyle';
    st.type = 'text/css';
    if (st.styleSheet) st.styleSheet.cssText = CSS;
    else st.appendChild(document.createTextNode(CSS));
    (document.head || document.getElementsByTagName('head')[0]).appendChild(st);
  }

  /* ---------------- النافذة ---------------- */
  var ov = null, lastFocus = null;

  function onKey(e) {
    var k = e.key || '';
    if (k === 'Escape' || k === 'Esc' || e.keyCode === 27) {
      if (e.preventDefault) e.preventDefault();
      if (e.stopPropagation) e.stopPropagation();
      closePop();
    }
  }

  function closePop() {
    if (!ov) return;
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    ov = null;
    document.removeEventListener('keydown', onKey, true);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }

  function openPop(btn, sentence, explanation) {
    closePop();
    var L = lang(), t = TXT[L] || TXT.ar;
    lastFocus = btn;

    ov = document.createElement('div');
    ov.className = 'hkx-ov';
    ov.setAttribute('data-hk-keep', '1');

    var pop = document.createElement('div');
    pop.className = 'hkx-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-modal', 'true');
    pop.setAttribute('tabindex', '-1');
    pop.setAttribute('data-hk-keep', '1');
    if (L === 'ar') pop.className = 'hkx-pop hkx-rtl';

    var x = document.createElement('button');
    x.type = 'button';
    x.className = 'hkx-x';
    x.setAttribute('aria-label', t.close);
    x.appendChild(document.createTextNode('\u00d7'));

    var lab = document.createElement('div');
    lab.className = 'hkx-lab';
    lab.setAttribute('dir', L === 'ar' ? 'rtl' : 'ltr');
    lab.textContent = t.title;

    var p1 = document.createElement('p');
    p1.className = 'hkx-sen';
    p1.setAttribute('dir', 'ltr');
    p1.textContent = sentence;

    var p2 = document.createElement('p');
    p2.className = 'hkx-exp';
    p2.setAttribute('dir', 'ltr');
    p2.textContent = explanation;

    pop.appendChild(x);
    pop.appendChild(lab);
    pop.appendChild(p1);
    pop.appendChild(p2);
    ov.appendChild(pop);

    x.onclick = function (e) {
      if (e.preventDefault) e.preventDefault();
      if (e.stopPropagation) e.stopPropagation();
      closePop();
    };
    ov.onclick = function (e) {
      if (e.target === ov) closePop();
    };

    document.body.appendChild(ov);
    document.addEventListener('keydown', onKey, true);
    try { pop.focus(); } catch (e) {}
  }

  /* ---------------- تركيب الأزرار ---------------- */
  function chapterIndex() {
    if (window.R && typeof window.R.ch === 'number') return window.R.ch;
    return 0;
  }

  function enhance() {
    var box = document.getElementById('rText');
    if (!box) return;
    var st = (window.R && window.R.story) ? window.R.story : null;
    if (!st || !st.chapters) return;
    var ci = chapterIndex();
    var ch = st.chapters[ci];
    if (!ch || !ch.sentences) return;
    var map = DATA[st.id] || null;
    var t = TXT[lang()] || TXT.ar;

    var sents = box.getElementsByTagName('span');
    var list = [];
    for (var i = 0; i < sents.length; i++) {
      if ((' ' + sents[i].className + ' ').indexOf(' sent ') > -1) list.push(sents[i]);
    }

    for (var j = 0; j < list.length; j++) {
      var s = list[j];
      if (s.getAttribute('data-hkx') === '1') continue;
      s.setAttribute('data-hkx', '1');
      var si = parseInt(s.getAttribute('data-s'), 10);
      if (isNaN(si)) continue;
      var key = ci + '.' + si;
      var exp = map ? map[key] : null;
      if (!exp) continue;
      var sen = ch.sentences[si];
      if (!sen || !sen.en) continue;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hkx-b';
      btn.setAttribute('data-hkx-b', key);
      btn.setAttribute('aria-label', t.open);
      btn.appendChild(document.createTextNode('?'));
      btn.onclick = (function (senText, explanation) {
        return function (e) {
          if (e.preventDefault) e.preventDefault();
          if (e.stopPropagation) e.stopPropagation();
          openPop(this, senText, explanation);
        };
      })(sen.en, exp);

      /* نحط الزرار قبل سطر الترجمة العربي (ممكن يكون ملفوف في .hkr-ar) */
      var ar = null, kids = s.childNodes, k;
      for (k = kids.length - 1; k >= 0; k--) {
        if (kids[k].nodeType === 1 && kids[k].className === 'ar') { ar = kids[k]; break; }
      }
      if (!ar) {
        var nested = s.querySelector ? s.querySelector('.ar') : null;
        while (nested && nested.parentNode && nested.parentNode !== s) nested = nested.parentNode;
        if (nested && nested.parentNode === s) ar = nested;
      }
      if (ar) s.insertBefore(btn, ar); else s.appendChild(btn);
    }
  }

  /* ---------------- التشغيل ---------------- */
  function boot() {
    injectCSS();
    var box = document.getElementById('rText');
    if (box && window.MutationObserver) {
      var mo = new MutationObserver(function () {
        try { enhance(); } catch (e) {}
      });
      mo.observe(box, { childList: true });
    }
    try { enhance(); } catch (e) {}
    setTimeout(function () { try { enhance(); } catch (e) {} }, 350);
    setTimeout(function () { try { enhance(); } catch (e) {} }, 1400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* واجهة صغيرة للتشخيص والاختبار */
  var n = 0, id;
  for (id in DATA) { if (Object.prototype.hasOwnProperty.call(DATA, id)) n += countKeys(DATA[id]); }
  function countKeys(o) { var c = 0, k; for (k in o) { if (Object.prototype.hasOwnProperty.call(o, k)) c++; } return c; }
  window.HKEXPLAIN = {
    version: '1.0',
    stories: (function () { var c = 0, k; for (k in DATA) { if (Object.prototype.hasOwnProperty.call(DATA, k)) c++; } return c; })(),
    count: n,
    data: DATA,
    enhance: enhance,
    close: closePop,
    isOpen: function () { return !!ov; }
  };
})();
