/* ================================================================
   حكايات · وضع المستوى: شرح بالإنجليزي بدل الترجمة (B2 / C1 / C2)
   hk-lv-explain.js · ES5 · بدون مكتبات · بدون شبكة
   الفكرة (زي iStoria): لحد B1 الترجمة العربية تحت السطر زي ما هي.
   من B2 وطالع: العربي بيتشال من تحت السطر، وبداله شرح مبسّط بالإنجليزي
   للجملة (اضغط الجملة أو زر «؟»)، وتعريف إنجليزي مبسّط للكلمة الصعبة.
   المستخدم يقدر يرجّع العربي بزر واحد لو حب.
   ================================================================ */
(function () {
  'use strict';
  if (window.HKLV) return;

  var SENT = {"b2-lastleaf|0.4":"He also said that medicine cannot help a patient who has given up hope.","b2-lastleaf|1.0":"Johnsy was watching the leaves on the plant outside and believed she would die when the last one fell.","b2-lastleaf|1.2":"An old painter called Behrman lived downstairs; he was sixty, drank a lot and had painted nothing good for years.","b2-lastleaf|1.3":"He promised to paint a great picture one day, and the younger painters laughed at him.","b2-lastleaf|2.0":"It rained hard and the wind shook the window all night; in the morning Johnsy asked Sue to open the curtain.","b2-lastleaf|2.1":"One dark green leaf was still on the wall, and Johnsy stared at it for a long time without speaking.","b2-lastleaf|2.2":"The leaf was still there the following morning, and the morning after that.","b2-lastleaf|2.3":"Three days later she wanted soup, and the doctor smiled and said she would get better.","b2-lastleaf|2.4":"He told Sue that Johnsy had beaten her own hopeless thoughts.","b2-lastleaf|3.5":"That winter Behrman painted the great work he had always promised: a single leaf on a wall, and it saved Johnsy's life.","b2-openwindow|0.2":"The girl was called Vera, and she talked like someone much older than fifteen.","b2-openwindow|1.0":"She showed him a big window left open on a cold October day and said her aunt kept it open every day, waiting for someone.","b2-openwindow|3.3":"She claimed the visitor had talked about his bad nerves all afternoon.","b2-openwindow|3.4":"Then she looked out of the window and invented another false story.","b2-openwindow|3.6":"Framton left without ever knowing that the whole sad story was made up in a minute.","b2-silkstockings|0.2":"She had spent two days deciding how to use the money, because the children needed shoes and the flat needed coal for winter.","b2-silkstockings|0.5":"She went into a shop to rest and sat by a table of stockings; a soft, light pair of silk stockings lay right in front of her.","b2-silkstockings|1.0":"She touched the silk stockings and read the price: one dollar and ninety-eight cents.","b2-silkstockings|1.1":"She had never owned anything so fine and expensive in her whole life.","b2-silkstockings|1.3":"She felt like a different woman, forgot the shopping list and the children's shoes, and walked out of the shop.","b2-silkstockings|1.5":"She bought gloves, two magazines and a small bottle of perfume; the money was going fast but she did not stop.","b2-silkstockings|2.1":"She ate alone and slowly, read her magazine and watched people, feeling like a visitor in her own city.","b2-silkstockings|2.2":"Then she bought a theatre ticket and sat in the dark watching the play.","b2-silkstockings|3.0":"The play finished at eleven o'clock and the street was quieter then.","b2-silkstockings|3.1":"She got on the bus and rested her bag on her knees.","b2-silkstockings|3.2":"A man beside her said something about the weather and she answered, while she felt the silk on her legs and how light her empty purse was.","c1-necklace|0.3":"One evening her husband came home holding a big envelope and looking proud and excited.","c1-necklace|1.0":"He suggested buying flowers instead, and one look from her ended the discussion.","c1-necklace|1.2":"Her friend opened a jewellery box and told her to pick something; Mathilde found a diamond necklace and her hands trembled.","c1-necklace|1.5":"She got home at four in the morning and, touching her neck in the street, understood that the necklace was gone.","c1-necklace|2.1":"Her husband searched the same streets until midday while she sat by the window with the empty box in her lap.","c1-necklace|2.4":"They borrowed from everyone they knew, signed papers they did not understand, and moved into a small flat under the roof.","c1-necklace|3.2":"One Sunday she saw her friend walking in the park with a child and decided to speak to her, now that the debt was finally paid.","c1-necklace|3.5":"If she had told her friend the truth that night, those ten hard years would never have happened.","c1-necklace|3.7":"She laughed once, and then she walked home by herself.","c1-monkeyspaw|0.0":"Mr White and his son Herbert were playing chess in the small sitting room while it was cold and wet outside.","c1-monkeyspaw|0.1":"There was nobody on the road outside the house.","c1-monkeyspaw|0.8":"Herbert joked that he could not see any money, nothing happened, and the family went to bed.","c1-monkeyspaw|1.0":"The next morning a man came to the door from the company where Herbert worked.","c1-monkeyspaw|1.4":"They buried their son in the village ground, and the house stayed silent for a week.","c1-monkeyspaw|2.4":"First they heard only wind and rain, and then a knock at the door downstairs.","c1-monkeyspaw|2.5":"The knocking came again and again, louder each time, and Mrs White ran downstairs with her husband behind her.","c1-monkeyspaw|3.2":"He said the third wish out loud, and the knocking stopped immediately.","c1-regret|0.4":"His wife was sick, so he asked her to look after the children for two days, and she agreed without thinking.","c1-regret|1.1":"The children were scared of the dog, and the dog was scared of the children.","c1-regret|1.2":"She gave them bread and milk, and they ate standing up while they watched her.","c1-regret|1.3":"In the afternoon she took them to the field to see the cows.","c1-regret|1.6":"The girl asked for a story, and she said she did not know any.","c1-regret|1.7":"Then she told them about a fox she saw as a child, and they fell asleep on her bed while she watched from a chair.","c1-regret|1.8":"In the morning the girl kissed her hand and she pulled it back, not used to affection.","c1-regret|2.1":"The girl kissed her cheek, the boy said thank you, and the cart turned and drove away.","c1-regret|2.2":"She stood in the yard watching until the cart disappeared.","c1-regret|2.3":"Nothing in the house had changed, and yet everything felt different.","c1-regret|3.5":"She dried her face on her sleeve and got up, because the cows needed milking and the fire needed feeding.","c1-regret|3.7":"She kept it to herself, and no one in the village noticed anything.","c2-bet|2.0":"On the last night the banker could not sleep: he had wasted his money for years and knew that paying the two million would ruin him.","c2-bet|2.3":"He opened the door slowly, and his candle showed a small room full of papers.","c2-bet|3.1":"The lawyer wrote that in fifteen years without seeing a face he had learned more than busy people learn in a whole life.","c2-owlcreek|0.2":"A captain stood at the end of the bridge holding a book and waiting; the man standing on the board was no soldier.","c2-owlcreek|0.3":"He was a thirty-five-year-old farmer with a wife and children; he stared at the water and tried to think of small everyday things.","c2-owlcreek|2.4":"He swam with the current, left the bridge and the soldiers behind, and finally reached the thick, almost solid forest on the bank.","c2-owlcreek|3.0":"The road was wide and straight, and birds filled the trees on both sides.","c2-owlcreek|3.2":"She stood in the sun with open arms and a smile, and he walked towards her, about to hold her.","c2-owlcreek|3.3":"Then came a white flash, a sound like a cannon, and then nothing.","c2-owlcreek|3.4":"Peyton Farquhar was dead, hanging from the bridge with a broken neck, while the water rushed below and the empty sky was blue.","c2-ladyortiger|2.0":"On the day of the trial the arena was full, and the king sat above the crowd like a judge.","c2-ladyortiger|2.2":"He bowed to the king, then looked at the princess on the left, her face white and motionless.","c2-ladyortiger|2.3":"He expected fear on her face; instead he saw something worse, a decision already made.","c2-ladyortiger|2.5":"She raised her hand slightly and moved it to the right; he turned and walked to the right door without stopping, and the crowd stopped breathing.","c2-ladyortiger|3.2":"The real question is what came out of the door the princess pointed to.","diary7|0.0":"Dad takes us to a small restaurant near the station to celebrate Karim finally passing his maths exam.","diary7|0.3":"I point at a picture of chicken with rice; the waiter nods and writes something down.","diary7|1.0":"Twenty minutes later he puts a big plate of fish in front of me with a very serious face.","diary7|4.0":"On the way home Karim says I should order in English next time, and I agree with him.","diary7|4.1":"At the door Dad asks what I learned tonight, and I answer: ask politely and look at the picture carefully.","diary7|4.2":"He laughs and says that lesson is worth more than any exam, and I think he is right.","diary7|4.3":"I write it in my diary in red pen, because some lessons deserve to be remembered.","diary8|0.0":"On Friday we get up at five in the morning because Dad wants to catch the first train to the sea.","diary8|0.3":"An old man says we are lucky, and Karim says we are also very tired.","diary8|3.1":"We eat lunch on the sand while Dad tells us about his first trip to this beach.","diary8|4.3":"I write in my diary that this was the best day of the year.","diary9|0.2":"Mr Fahmy gave out the exam papers, warned us not to talk, and sat by the window with a book.","diary10|0.0":"It was a Tuesday afternoon in October and I was walking home the long way, past the bakery.","diary10|0.2":"It was a wallet: brown, thick, and clearly full of something.","diary10|5.4":"The bike is still in the shop window, and I am saving for it honestly, one home-made lunch at a time.","street-s4-b2-interview|0.0":"Thanks for coming. Was it easy to find our office?","street-s4-b2-interview|0.1":"Yes, no problem at all. Your directions were clear.","street-s4-b2-interview|0.2":"Good. Tell me briefly about your current job.","street-s4-b2-interview|0.3":"I lead a small support team and I have worked there for three years.","street-s4-b2-interview|0.4":"And why do you want to leave your current job?","street-s4-b2-interview|0.5":"I have gone as far as I can there. I want a bigger challenge.","street-s4-b2-interview|1.0":"That is fair. What would you add to this job?","street-s4-b2-interview|1.1":"Practical experience, and I do not avoid difficult decisions.","street-s4-b2-interview|1.2":"Can you give me an example of that?","street-s4-b2-interview|1.3":"Last year we did not have enough staff, so I did two jobs for a month.","street-s4-b2-interview|1.4":"That counts for something. We will contact you by Friday.","street-s4-b2-interview|1.5":"Thanks for your time. I will watch my inbox.","street-s5-c1-meeting|0.0":"Salem, before we move to the next point, I would point out the timeline problem if I were you.","street-s5-c1-meeting|0.1":"Point it out how? What exactly is the problem?","street-s5-c1-meeting|0.2":"I say this politely, but the numbers do not really add up.","street-s5-c1-meeting|0.3":"They do add up if you read the small note at the bottom.","street-s5-c1-meeting|0.4":"I read it, and that is exactly why I brought it up.","street-s5-c1-meeting|0.5":"So what exactly are you telling me?","street-s5-c1-meeting|1.0":"I am saying we may need to look at the assumptions again. That is all.","street-s5-c1-meeting|1.1":"That is a polite way of saying the plan is wrong.","street-s5-c1-meeting|1.2":"Let us just say I have seen this fail before.","street-s5-c1-meeting|1.3":"Fair enough. Can we leave the timeline for now and return to it on Friday?","street-s5-c1-meeting|1.4":"That is fine with me, but let us not ignore the problem.","street-s5-c1-meeting|1.5":"Agreed. I will check it again tonight.","street-s6-c2-football|0.0":"That was definitely not a penalty. The referee was tricked.","street-s6-c2-football|0.1":"Stop it. He fell down as if he had been shot.","street-s6-c2-football|0.2":"He was kicked lightly, and you cannot blame him for exaggerating it.","street-s6-c2-football|0.3":"Exaggerating? He rolled on the ground for five minutes. And football has become too soft.","street-s6-c2-football|1.0":"Soft? You are only angry because you lost.","street-s6-c2-football|1.1":"I am not angry, I am realistic. We were cheated out of the result.","street-s6-c2-football|1.2":"Cheated? You had one shot on goal. Just one.","street-s6-c2-football|1.3":"And your team were barely holding on at the end.","street-s6-c2-football|1.4":"Barely holding on? We were winning easily.","street-s6-c2-football|1.5":"Never mind. Next week we will beat you easily at our ground.","street-s6-c2-football|1.6":"Keep dreaming. That will never happen.","street-b2-airport|0.0":"Hello, I want to check in for the 6:40 flight to Rome.","street-b2-airport|0.1":"Your passport, please. Do you have bags to put in the hold?","street-b2-airport|0.2":"Only one bag. And I would like a seat by the aisle if one is available.","street-b2-airport|0.3":"I will try. Your bag is two kilos too heavy.","street-b2-airport|0.4":"Really? Can I move something into my hand luggage?","street-b2-airport|0.5":"Please do. There is a table behind you.","street-b2-airport|1.0":"Good, that is done. Could you weigh it again?","street-b2-airport|1.1":"Exactly right now. Do you want it sent all the way to your final destination?","street-b2-airport|1.2":"Yes please. I have a connecting flight in Athens.","street-b2-airport|1.3":"Then it will go straight there. The gate closes twenty minutes before the plane leaves.","street-b2-airport|1.4":"How much time do I have?","street-b2-airport|1.5":"Plenty of time. Boarding begins at six.","street-b2-bank|0.0":"Good afternoon, City Bank. How can I help you?","street-b2-bank|0.1":"Hello. My card was refused twice this morning and I cannot understand why.","street-b2-bank|0.2":"I am sorry about that. Can you give me your account number?","street-b2-bank|0.3":"Wait a moment, it is in the app.","street-b2-bank|0.4":"There is no rush.","street-b2-bank|0.5":"The number is four-seven-two.","street-b2-bank|0.6":"Thank you. I see the card is blocked. It looks like a security warning.","street-b2-bank|1.0":"A warning? I have used this card for years.","street-b2-bank|1.1":"It was probably caused by the payment to that travel website.","street-b2-bank|1.2":"So what should I do now? I am supposed to fly on Thursday.","street-b2-bank|1.3":"I will remove the block now. The payment should work within an hour.","street-b2-bank|1.4":"Great. If it does not work, I will call again.","street-b2-restaurant-complaint|0.0":"Excuse me. I think my order has been confused with someone else's.","street-b2-restaurant-complaint|0.1":"I am sorry about that. What did you order?","street-b2-restaurant-complaint|0.2":"I ordered the grilled chicken, but you brought fish.","street-b2-restaurant-complaint|0.3":"You are right. I will fix it immediately.","street-b2-restaurant-complaint|0.4":"Thanks. Honestly, we have been waiting for half an hour.","street-b2-restaurant-complaint|0.5":"That is our fault and it is free. The chicken will come in ten minutes.","street-b2-restaurant-complaint|1.0":"I would prefer not to wait ten more minutes.","street-b2-restaurant-complaint|1.1":"I understand. Would you like something while you wait? It is free.","street-b2-restaurant-complaint|1.2":"A soup would be nice right now.","street-b2-restaurant-complaint|1.3":"It is coming now. And I will remove the fish from the bill.","street-b2-restaurant-complaint|1.4":"That is fair. Thank you for fixing it.","street-b2-restaurant-complaint|1.5":"It is the smallest thing I can do for you.","street-b2-doctor|0.0":"Come in and sit down. What is the problem today?","street-b2-doctor|0.1":"I have had pain in my side for about a week. It appears and disappears.","street-b2-doctor|0.2":"Do you have other signs of illness? A high temperature, feeling sick?","street-b2-doctor|0.3":"I feel a little sick after eating, but nothing serious.","street-b2-doctor|0.4":"I want to do two tests to rule out the unlikely causes.","street-b2-doctor|0.5":"Should I stop eating before the blood test?","street-b2-doctor|1.0":"Yes, from midnight. And drink less coffee for a few days.","street-b2-doctor|1.1":"That will be the difficult part for me.","street-b2-doctor|1.2":"You will survive it. It is not serious.","street-b2-doctor|1.3":"When will the results be ready?","street-b2-doctor|1.4":"In two days at most. If the pain gets worse, do not wait, come in immediately.","street-b2-doctor|1.5":"That is fine. Thank you, doctor.","street-c1-videocall|0.0":"Tamer! It is so good to see you. How long has it been since we met?","street-c1-videocall|0.1":"About two years, more or less. You look exactly the same.","street-c1-videocall|0.2":"You have changed. Your accent now sounds completely local.","street-c1-videocall|0.3":"Ha! Everyone says that. Honestly, I still dream in Arabic.","street-c1-videocall|0.4":"Do you miss home, or is life there perfect?","street-c1-videocall|0.5":"Honestly, it is not as good as people say.","street-c1-videocall|1.0":"Tell me. What is the hidden problem?","street-c1-videocall|1.1":"The pay is good, but the working hours are terrible. I am exhausted with work.","street-c1-videocall|1.2":"That is what you pay for it, I suppose. Will you come back at any point?","street-c1-videocall|1.3":"In the summer, hopefully. I have it planned provisionally.","street-c1-videocall|1.4":"Then we will have a proper long meal together. I am paying.","street-c1-videocall|1.5":"Deal. Do not disappoint me.","street-c1-raise|0.0":"Thank you for finding the time. I wanted to discuss my pay and benefits.","street-c1-raise|0.1":"Continue. I am listening.","street-c1-raise|0.2":"I will say it directly. I do two jobs but I am paid for one.","street-c1-raise|0.3":"That is a reasonable point, but there is little money in the budget this quarter.","street-c1-raise|0.4":"I understand that. I am not asking for something impossible, only to be paid what others pay for this job.","street-c1-raise|0.5":"What number were you thinking of?","street-c1-raise|1.0":"A fifteen per cent rise, and I want it in writing before the next review.","street-c1-raise|1.1":"That is a large request in the present situation.","street-c1-raise|1.2":"It is. But hiring someone new to replace me would cost more than that.","street-c1-raise|1.3":"You are right. Let me raise it with the board and see what they decide.","street-c1-raise|1.4":"I would prefer a real answer by Friday instead of a promise.","street-c1-raise|1.5":"You will get one. And privately, between us, your argument is strong.","street-c2-handover|0.0":"So what situation am I really joining?","street-c2-handover|0.1":"Officially? A team that runs perfectly smoothly.","street-c2-handover|0.2":"And in reality, off the record?","street-c2-handover|0.3":"It only works because of quick fixes and good intentions.","street-c2-handover|0.4":"Wonderful. And what is the boss like?","street-c2-handover|0.5":"He loves fast results that nobody has worked out the cost of.","street-c2-handover|1.0":"So I should just agree and keep working.","street-c2-handover|1.1":"Agree, smile, and keep your CV ready for a new job.","street-c2-handover|1.2":"Is it really that bad?","street-c2-handover|1.3":"Let us say the weather is not the reason I am leaving.","street-c2-handover|1.4":"Understood. Is there anything else I should know?","street-c2-handover|1.5":"Read every email twice. He says one thing but means something different.","street-c2-mechanic|0.0":"So the bill is twice the price you told me.","street-c2-mechanic|0.1":"The parts became more expensive. I cannot change that.","street-c2-mechanic|0.2":"That is strange: the parts became dearer on the very day you did the work.","street-c2-mechanic|0.3":"Are you saying I am lying?","street-c2-mechanic|0.4":"I am saying the bill does not make sense.","street-c2-mechanic|0.5":"Listen, I did the work. You saw the old pump.","street-c2-mechanic|1.0":"I saw a box. I did not see the new part inside it.","street-c2-mechanic|1.1":"So what do you want me to do about it?","street-c2-mechanic|1.2":"Remove the labour charge and we will say we are settled.","street-c2-mechanic|1.3":"I cannot do that. I have a business to keep going.","street-c2-mechanic|1.4":"And I have a car that will come back here next month, if you are lucky.","street-c2-mechanic|1.5":"Fine, no labour charge. But do not complain to me when it breaks again."};
  var WORD = {"a big ask":"a request that is difficult for the other person to accept","a big fan of":"someone who likes something very much","a sight for sore eyes":"a person or thing you are very happy to see after a long time","a strong case":"strong reasons that are hard to argue against","accent":"the way a person's speech sounds because of where they come from","accused":"the person said to have done something wrong in a trial","aisle":"the narrow space between rows of seats on a plane","all the way through":"from the start of a journey to the final destination","aloud":"so that other people can hear it, not silently","apologizes":"says sorry for something","arena":"a large open space with seats around it where public events happen","ashamed":"feeling bad and embarrassed about something you did","asking for the moon":"asking for something impossible or far too much","assumptions":"things you accept as true without checking them","banker":"a person who works with money in a bank, especially a senior one","barbarian":"a rough, wild person without education or manners","basin":"a round open bowl, or a small pool of water","bet":"an agreement in which someone wins money if they are right","bill":"the paper showing how much you must pay for a meal or service","bitter":"angry and upset because of a loss or unfair treatment","blood test":"a medical test that checks a small amount of your blood","bog":"soft, wet ground that you can sink into","bolt":"a metal bar that locks a door, or to run away suddenly","budgets":"the money a company or person plans to spend","call it even":"agree that neither person owes the other anything now","call me a liar":"say that I am not telling the truth","cannon":"a large old gun that fires heavy metal balls","clasp":"to hold something tightly with your hand or arms","come back to it":"return to a subject later","come crying":"come to complain after things go wrong, after refusing advice","come off it":"stop saying that, I do not believe you","come straight in":"enter immediately without waiting","comes and goes":"appears for a while, then disappears, then returns","connection":"a second flight or train you must take to continue a journey","conscience":"the inner sense that tells you what is right and wrong","considered":"thought about carefully","cracked up to be":"as good as people claim it is","cruising":"winning easily and without effort","cut down on":"do something less often or in smaller amounts","declined":"refused by the bank or the machine, so the payment did not work","departure":"the time a plane or train leaves","despised":"hated strongly","doesn't add up":"does not make sense when you check the numbers","don't let me down":"do not disappoint me, keep your promise","dream on":"that will never happen, keep hoping if you like","fair enough":"I accept that, it is reasonable","fever":"a body temperature higher than normal because of illness","fierce":"very strong and violent","figure":"a number, or the shape of a person's body","figure out":"understand or solve something after thinking","figures":"numbers, especially in accounts or reports","flag":"to point out a problem so others notice it","footnote":"a small note at the bottom of a page that explains something","francs":"an old French currency used before the euro","funny, that":"that is strange and suspicious","get on with it":"continue doing what you were doing","go ahead":"please do it, I give you permission","go through":"be accepted and work, for a payment or a plan","gone native":"started to live and speak like the local people","gone soft":"become less strict or less tough than before","guilty":"having done the wrong thing","hands-on experience":"practical experience of doing the work yourself","hang on":"wait a moment","hanging on":"only just managing to stay in the game or the situation","heads in the sand":"refusing to see a problem that is clearly there","held together with tape":"still working only because of quick temporary fixes","hesitating":"waiting before acting because you are not sure","hunt":"to chase and kill animals for food or sport","if there's one going":"if one is still available","if you're lucky":"only if things happen to go your way","ill":"not healthy, sick","in charge of":"responsible for leading or controlling something","in line with the market":"at the same level as other companies pay or charge","in touch":"in contact, communicating with someone","in writing":"written down in a document or email, not only spoken","innocent":"not guilty of the thing you are accused of","insisted":"said firmly that something must happen","intentions":"what a person plans and means to do","invented":"made up, not true","invoice":"a document listing the work done and the money to pay","it's the least i can do":"it is a small thing to do after what happened, I want to help more","ivy":"a green climbing plant that grows up walls","jewellery":"rings, necklaces and other objects worn as decoration","justice":"fair treatment according to what is right","keep an eye on":"watch something carefully","keep your cv warm":"keep your CV ready because you may need a new job soon","knock off":"take an amount off a price","knocking":"the sound of someone hitting a door","labour":"the charge for the worker's time, separate from the parts","lift the block":"remove the restriction so the card works again","lodge":"a small house on a large property, or to stay somewhere","make time":"find free time in a busy day for someone","making the most of it":"getting the greatest advantage from a small thing","mark":"a score or grade given for work","masterpiece":"the greatest work an artist produces","medicine":"something you take to treat an illness","mix-up":"a mistake in which things or people are confused with each other","move on":"leave your present job or situation and go to a new one","my treat":"I am paying for this, it is my gift","nausea":"the feeling that you are going to vomit","necklace":"a piece of jewellery worn around the neck","nerves":"the feeling of being anxious and easily upset","noted":"I have heard and understood that","nothing major":"nothing serious or important","numbers":"the figures that show how much money is involved","off the bill":"removed from the amount you must pay","off the record":"said privately and not to be repeated officially","on target":"going towards the goal, not missing it","on the house":"free, paid by the restaurant or business","one shot":"one attempt, with no second chance","package":"the total pay and benefits of a job","parts":"the pieces used to repair a machine or vehicle","patient":"a person receiving medical care","pavement":"the raised path beside a road where people walk","penalty":"a free kick or shot given after a rule is broken in football","pencilled in":"planned for now but not yet fixed for certain","perfume":"a liquid with a pleasant smell that you put on your skin","pity":"the feeling of being sorry for someone's suffering","plank":"a long flat piece of wood","planter":"a farmer who owns or runs a large farm","plenty":"more than enough","pneumonia":"a serious illness of the lungs that makes breathing hard","politely":"in a respectful and well-mannered way","prisoner":"someone kept in a prison or held by an enemy","proud":"pleased about something you or someone close has done","punishment":"something done to a person because they broke a rule","purse":"a small bag for money, usually used by women","quick wins":"fast results that look good but are often not checked","quoted me":"told me the price before doing the work","ref":"the referee, the official who controls a football match","released":"let go, set free","responsibility":"a duty you must take care of","revisit":"look at or discuss something again","reward":"something good given to you for what you did","rolling about":"rolling on the ground, often to make it look worse","rosy":"happy, comfortable and full of good things","rule things out":"remove possibilities so you can find the real cause","run off my feet":"extremely busy, moving all the time","say one thing and mean another":"not mean what you say","secondhand":"owned by someone before, then sold again","security":"protection against danger, crime or fraud","sensible":"showing good judgement","sergeant":"a middle-ranking officer in the army or police","servant":"a person employed to work in someone's house","short-staffed":"not having enough workers","shortcut":"a quicker way that avoids part of the normal route","shy away from":"avoid something because it is difficult or frightening","skeleton":"the bones of a body","sleeve":"the part of a shirt that covers your arm","sorry to hear that":"I feel bad about what happened to you","sort it out":"fix a problem or a mistake","sorted":"fixed and arranged properly","spell":"to say or write the letters of a word in order","spill":"to tell a secret, or to let liquid fall out","spot on":"exactly right","stack up":"make sense when the numbers are added and checked","stockings":"thin tight clothing for the legs and feet","storm":"very bad weather with strong wind and rain","straight to the point":"saying the important thing at once, without extra words","symptoms":"the signs in your body that show you are ill","take another look":"check something again","talent":"a natural ability to do something well","terms":"the conditions of an agreement, such as pay and hours","thanks for your time":"thank you for giving me your attention","that's on us":"the mistake is ours and we will not charge you","theatre":"a building where plays are performed","tied":"connected or linked to something","tip":"extra money given for good service","to be honest":"I am telling you the truth even if it is not pleasant","tragedy":"a very sad event, especially one involving death","twisted":"turned or bent out of its normal shape","two kilos over":"two kilograms heavier than the allowed limit","unease":"a feeling that something is not right","wagon":"a vehicle with four wheels pulled by animals","wallet":"a small flat case for money and cards","we were robbed":"we were cheated and the result was unfair","well-oiled machine":"a team or system that works smoothly without problems","what brings you in today?":"what problem made you come to see me today?","with the greatest respect":"a polite phrase used before disagreeing with someone","within the hour":"in less than one hour","worth":"having a value or being important enough"};
  var K_MODE = 'hk_lv_ar_v1';   /* لو المستخدم دوس «عربي» بنحفظ اختياره */

  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.appendChild(document.createTextNode(txt)); return e; }

  function curStory() { return (window.R && R.story) ? R.story : null; }
  function curCh() { return (window.R && typeof R.ch === 'number') ? R.ch : 0; }
  function level() { var st = curStory(); return st && st.level ? String(st.level).toUpperCase() : ''; }
  function isPlus(l) { return l === 'B2' || l === 'C1' || l === 'C2'; }
  function inReader() { var s = document.getElementById('s-read'); return !!(s && /(^|\s)on(\s|$)/.test(s.className)); }

  /* هل الوضع الإنجليزي شغال دلوقتي؟ */
  function enMode() {
    var l = level();
    if (!isPlus(l)) return false;
    if (lsGet(K_MODE, 'en') === 'ar') return false;
    return true;
  }

  /* دمج شرحنا مع شرح explain.js الموجود (لو اتحمّل قبله) */
  function allSent() {
    var out = {};
    var ext = window.HKEXPLAIN && HKEXPLAIN.data;
    if (ext) for (var k in ext) if (ext.hasOwnProperty(k)) out[k] = ext[k];
    for (var k2 in SENT) if (SENT.hasOwnProperty(k2)) out[k2] = SENT[k2];
    return out;
  }
  var MERGED = null;
  function sentMap() { if (!MERGED) MERGED = allSent(); return MERGED; }

  function sentFor(storyId, ci, si) {
    var m = sentMap();
    return m[storyId + '|' + ci + '.' + si] || m[storyId] && null;
  }
  function explanation(storyId, ci, si) {
    var m = sentMap();
    var v = m[storyId + '|' + ci + '.' + si];
    if (v) return v;
    /* توافق مع صيغة explain.js القديمة: DATA[storyId]["ci.si"] */
    var byId = window.HKEXPLAIN && HKEXPLAIN.data && HKEXPLAIN.data[storyId];
    if (byId && byId[ci + '.' + si]) return byId[ci + '.' + si];
    return null;
  }

  /* ---------------- CSS ---------------- */
  var CSS = [
    'body.hkl-en #rText .sent .ar{display:none!important}',
    'body.hkl-en #rText .sent{padding-bottom:2px}',
    '.hkl-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 4px;direction:rtl}',
    '.hkl-bar .hkl-ttl{font:800 12px/1.4 "Cairo",system-ui,sans-serif;color:#9FB4C0}',
    '.hkl-bar button{font:800 12.5px/1 "Cairo",system-ui,sans-serif;border-radius:11px;padding:8px 12px;',
    'border:1px solid #37464F;background:#1B2A31;color:#DCE6ED;cursor:pointer;min-height:34px}',
    '.hkl-bar button.on{background:#93D333;color:#0B1A10;border-color:#93D333}',
    '.hkl-b{display:inline-block;vertical-align:top;margin:2px 2px 0 6px;padding:0;width:22px;height:22px;',
    'border-radius:50%;background:#202F36;border:1px solid #3E5260;color:#C3D2DC;',
    'font:800 12px/20px "Cairo",system-ui,sans-serif;text-align:center;cursor:pointer;direction:ltr}',
    '.hkl-b:hover{background:#273B44;color:#EAF3F8}',
    '.hkl-ov{position:fixed;top:0;left:0;right:0;bottom:0;z-index:950;background:rgba(6,12,16,.78);',
    'display:flex;align-items:center;justify-content:center;padding:16px;direction:ltr}',
    '.hkl-pop{position:relative;width:100%;max-width:440px;background:#16232A;border:1px solid #3E5260;',
    'border-radius:18px;padding:18px 16px;color:#E6F0F5;font-family:"Cairo",system-ui,sans-serif;',
    'max-height:82vh;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.6)}',
    '.hkl-pop .hkl-lab{font-size:11px;font-weight:800;letter-spacing:.6px;color:#A9BCC7;margin:0 0 10px;padding-right:40px}',
    '.hkl-pop .hkl-word{font-family:"Lora",Georgia,serif;font-size:24px;font-weight:600;margin:0 0 4px;color:#EAF3F8}',
    '.hkl-pop .hkl-sen{font-family:"Lora",Georgia,serif;font-size:16.5px;line-height:1.65;color:#EAF3F8;',
    'margin:0 0 12px;padding:0 0 12px;border-bottom:1px solid #2E4048}',
    '.hkl-pop .hkl-exp{font-size:16px;line-height:1.7;color:#DCE6ED;margin:0}',
    '.hkl-pop .hkl-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:10px;',
    'background:#1E2E36;border:1px solid #3E5260;color:#DCE6ED;font:400 18px/1 "Cairo",sans-serif;cursor:pointer}',
    '.hkl-pop .hkl-play{margin-top:14px;background:#1B2A31;border:1px solid #37464F;color:#DCE6ED;',
    'border-radius:11px;padding:9px 13px;font:800 12.5px/1 "Cairo",system-ui,sans-serif;cursor:pointer}',
    '.hkl-pop .hkl-more{margin-top:10px;font-size:12.5px;color:#9FB4C0;line-height:1.6}'
  ].join('');

  function injectCSS() {
    if (document.getElementById('hklStyle')) return;
    var st = document.createElement('style');
    st.id = 'hklStyle';
    st.appendChild(document.createTextNode(CSS));
    (document.head || document.body).appendChild(st);
  }

  /* ---------------- نافذة الشرح ---------------- */
  var ov = null;
  function closePop() {
    if (!ov) return;
    if (ov.parentNode) ov.parentNode.removeChild(ov);
    ov = null;
  }
  function speak(txt) {
    try {
      if (!window.speechSynthesis) return;
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(txt));
      u.lang = 'en-US'; u.rate = 0.9;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function popup(opts) {
    closePop();
    ov = el('div', 'hkl-ov');
    ov.setAttribute('data-hk-keep', '1');
    var pop = el('div', 'hkl-pop');
    pop.setAttribute('role', 'dialog');
    var x = el('button', 'hkl-x', '\u00d7');
    x.setAttribute('aria-label', 'إغلاق');
    pop.appendChild(x);
    var lab = el('div', 'hkl-lab', opts.label || 'IN SIMPLE ENGLISH');
    pop.appendChild(lab);
    if (opts.word) pop.appendChild(el('div', 'hkl-word', opts.word));
    if (opts.sentence) pop.appendChild(el('div', 'hkl-sen', opts.sentence));
    pop.appendChild(el('div', 'hkl-exp', opts.text || ''));
    var play = el('button', 'hkl-play', '\uD83D\uDD0A اسمع بالإنجليزي');
    play.onclick = function (e) { if (e && e.preventDefault) e.preventDefault(); speak(opts.speak || opts.sentence || opts.word || ''); };
    pop.appendChild(play);
    if (opts.more) pop.appendChild(el('div', 'hkl-more', opts.more));
    ov.appendChild(pop);
    x.onclick = function (e) { if (e && e.preventDefault) e.preventDefault(); closePop(); };
    ov.onclick = function (e) { if (e.target === ov) closePop(); };
    document.body.appendChild(ov);
    return pop;
  }

  /* ---------------- الشريط ---------------- */
  function ensureBar() {
    var txt = document.getElementById('rText');
    if (!txt || !txt.parentNode) return;
    if (!isPlus(level())) { var old = document.getElementById('hklBar'); if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (document.getElementById('hklBar')) { paintBar(); return; }
    var bar = el('div', 'hkl-bar');
    bar.id = 'hklBar';
    bar.appendChild(el('span', 'hkl-ttl', 'مستوى ' + level() + ' · شرح بالإنجليزي'));
    var bEn = el('button', 'hkl-en', 'English only');
    var bAr = el('button', 'hkl-ar', 'عربي');
    bEn.onclick = function () { lsSet(K_MODE, 'en'); apply(); };
    bAr.onclick = function () { lsSet(K_MODE, 'ar'); apply(); };
    bar.appendChild(bEn); bar.appendChild(bAr);
    txt.parentNode.insertBefore(bar, txt);
    paintBar();
  }
  function paintBar() {
    var bar = document.getElementById('hklBar');
    if (!bar) return;
    var on = enMode();
    var be = bar.querySelector('.hkl-en'), ba = bar.querySelector('.hkl-ar');
    if (be) be.className = 'hkl-en' + (on ? ' on' : '');
    if (ba) ba.className = 'hkl-ar' + (on ? '' : ' on');
  }

  /* ---------------- أزرار «؟» على الجمل اللي ليها شرح ---------------- */
  function addButtons() {
    var box = document.getElementById('rText');
    if (!box || !enMode()) return;
    var st = curStory(), ci = curCh();
    if (!st || !st.chapters || !st.chapters[ci]) return;
    var sents = box.querySelectorAll('.sent');
    for (var i = 0; i < sents.length; i++) {
      var s = sents[i];
      if (s.getAttribute('data-hkl') === '1') continue;
      s.setAttribute('data-hkl', '1');
      var si = parseInt(s.getAttribute('data-s'), 10);
      if (isNaN(si)) continue;
      var exp = explanation(st.id, ci, si);
      if (!exp) continue;
      s.setAttribute('data-hkx', '1');            /* نمنع explain.js إنه يكرر الزر */
      var dup = s.querySelector('.hkx-b');
      if (dup && dup.parentNode) dup.parentNode.removeChild(dup);
      var sen = st.chapters[ci].sentences[si];
      var b = el('button', 'hkl-b', '?');
      b.type = 'button';
      b.setAttribute('aria-label', 'Simple English');
      b.onclick = (function (senText, text) {
        return function (e) {
          if (e && e.preventDefault) e.preventDefault();
          if (e && e.stopPropagation) e.stopPropagation();
          popup({ sentence: senText, text: text, label: 'IN SIMPLE ENGLISH' });
        };
      })(sen && sen.en ? sen.en : '', exp);
      s.appendChild(b);
    }
  }

  /* ---------------- الضغط على الجملة / الكلمة ---------------- */
  function onTap(e) {
    if (!enMode() || !inReader()) return;
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.hkl-ov')) return;
    var w = t.closest('#rText .w');
    if (w) {
      var raw = String(w.textContent || '');
      var word = raw.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
      if (!word) return;
      var key = word.toLowerCase();
      var def = WORD[key];
      var st = curStory(), ci = curCh();
      var si = parseInt(w.getAttribute('data-s'), 10);
      var sen = (st && st.chapters[ci] && st.chapters[ci].sentences[si]) ? st.chapters[ci].sentences[si].en : '';
      if (def) {
        e.preventDefault(); e.stopPropagation();
        popup({ word: word, sentence: sen, label: 'WORD IN SIMPLE ENGLISH', text: def, speak: word });
        return;
      }
      if (/^[A-Z]/.test(word)) {
        e.preventDefault(); e.stopPropagation();
        popup({ word: word, sentence: sen, label: 'NAME IN THIS STORY', text: 'A proper name — the name of a person or place in this story. It is not a word you need to learn.', speak: word });
        return;
      }
      /* مفيش تعريف حقيقي: منعرضش نافذة فاضية ولا نص افتراضي */
      e.preventDefault(); e.stopPropagation();
      return;
    }
    var s = t.closest('#rText .sent');
    if (s) {
      var si2 = parseInt(s.getAttribute('data-s'), 10);
      if (isNaN(si2)) return;
      var st2 = curStory(); if (!st2) return;
      var exp = explanation(st2.id, curCh(), si2);
      if (!exp) return;
      e.preventDefault(); e.stopPropagation();
      var senEl = st2.chapters[curCh()].sentences[si2];
      popup({ sentence: senEl.en, text: exp, label: 'IN SIMPLE ENGLISH' });
    }
  }

  /* ---------------- التشغيل ---------------- */
  function apply() {
    var body = document.body;
    var on = enMode() && inReader();
    if (on) { if (body.className.indexOf('hkl-en') < 0) body.className += ' hkl-en'; }
    else body.className = body.className.replace(/\s*hkl-en\b/g, '');
    ensureBar();
    addButtons();
    paintBar();
  }

  function boot() {
    injectCSS();
    document.addEventListener('click', onTap, true);
    document.addEventListener('keydown', function (e) {
      if (e && (e.key === 'Escape' || e.keyCode === 27)) closePop();
    }, true);
    var rc = window.renderChapter;
    if (typeof rc === 'function' && !rc._hkLv) {
      var wrapped = function () {
        var r = rc.apply(this, arguments);
        try { apply(); } catch (e) {}
        return r;
      };
      wrapped._hkLv = 1;
      window.renderChapter = wrapped;
    }
    setInterval(function () { try { if (inReader()) apply(); } catch (e) {} }, 1200);
    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.HKLV = {
    version: '1.0',
    sentences: (function () { var n = 0, k; for (k in SENT) if (SENT.hasOwnProperty(k)) n++; return n; })(),
    words: (function () { var n = 0, k; for (k in WORD) if (WORD.hasOwnProperty(k)) n++; return n; })(),
    enMode: enMode,
    explanation: explanation,
    def: function (w) { var k = String(w || '').toLowerCase(); return WORD[k] || null; },
    apply: apply
  };
})();
