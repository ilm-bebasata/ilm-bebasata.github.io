// مغامرة الحروف والأرقام - منطق اللعبة (بلا إعلانات، بلا جمع بيانات)
(function(){
'use strict';
function $(id){return document.getElementById(id);}
window.onerror=function(m){var p=$('promptTxt');if(p)p.textContent='حصلت مشكلة، جرب تاني';};

// ====== أصوات ======
var AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
 if(AC&&AC.state==='suspended')AC.resume();return AC;}
function tone(f,d,type,v,f2,when){var a=ac();if(!a)return;try{
 var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(when||0);
 o.type=type||'sine';o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(v||0.12,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d);}catch(e){}}
var sfx={
 click:function(){tone(600,0.06,'square',0.05);},
 right:function(){tone(523,0.12,'sine',0.14);tone(659,0.12,'sine',0.14,null,0.1);tone(784,0.22,'sine',0.16,null,0.2);},
 wrong:function(){tone(220,0.25,'sawtooth',0.08,180);},
 cheer:function(){var n=[523,587,659,784,1047];for(var i=0;i<n.length;i++)tone(n[i],0.16,'triangle',0.13,null,i*0.09);},
 star:function(){tone(1319,0.12,'sine',0.1);tone(1760,0.2,'sine',0.1,null,0.08);}
};

// ====== تخزين النجوم ======
var store={
 get:function(k,d){try{var v=localStorage.getItem('kg_'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},
 set:function(k,v){try{localStorage.setItem('kg_'+k,JSON.stringify(v));}catch(e){}}
};
var totalStars=store.get('stars',0);
function refreshStars(){$('menuStars').textContent=totalStars;$('starTxt').textContent=totalStars;}

// ====== المحتوى ======
var LETTERS=['أ','ب','ت','ث','ج','ح','خ','د','ذ','ر','ز','س','ش','ص','ض','ط','ظ','ع','غ','ف','ق','ك','ل','م','ن','هـ','و','ي'];
var LETTER_NAMES={'أ':'الألف','ب':'الباء','ت':'التاء','ث':'الثاء','ج':'الجيم','ح':'الحاء','خ':'الخاء','د':'الدال','ذ':'الذال','ر':'الراء','ز':'الزاي','س':'السين','ش':'الشين','ص':'الصاد','ض':'الضاد','ط':'الطاء','ظ':'الظاء','ع':'العين','غ':'الغين','ف':'الفاء','ق':'القاف','ك':'الكاف','ل':'اللام','م':'الميم','ن':'النون','هـ':'الهاء','و':'الواو','ي':'الياء'};
var ANIMALS=[['🦁','الأسد'],['🐘','الفيل'],['🦒','الزرافة'],['🐱','القطة'],['🐶','الكلب'],['🐰','الأرنب'],['🐫','الجمل'],['🐔','الدجاجة'],['🐟','السمكة'],['🐴','الحصان'],['🐑','الخروف'],['🦆','البطة']];
var SHAPES=[['🔴','الدائرة'],['⬛','المربع'],['🔺','المثلث'],['⭐','النجمة'],['❤️','القلب'],['🟦','المستطيل'],['🌙','الهلال'],['💎','المعين']];
var COLORS=[['#ff4d4d','الأحمر'],['#3b82f6','الأزرق'],['#22c55e','الأخضر'],['#facc15','الأصفر'],['#f97316','البرتقالي'],['#a855f7','البنفسجي']];
var COUNT_EM=['🍎','⚽','🎈','🐥','🌸','🍓','🚗','🐠'];
var PRAISE=['برافو! 🎉','ممتاز! ⭐','عظيم يا بطل! 💪','أحسنت! 🌟','رائع! 🎈'];
var TRY_AGAIN=['حاول تاني يا بطل!','قريب! جرب مرة كمان','مش مشكلة، فكر تاني'];

// ====== أدوات ======
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pick(a,n){return shuffle(a).slice(0,n);}
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
function show(id){$(id).classList.remove('hidden');}
function hide(id){$(id).classList.add('hidden');}

// ====== بناء الجولات لكل جزيرة ======
function roundsLetters(){
 var rounds=[];
 var set=pick(LETTERS,16);
 for(var i=0;i<8;i++){
  var L=set[i];
  if(i%2===0){
   // اختار الحرف من اسمه
   var wrong=pick(LETTERS.filter(function(x){return x!==L;}),3);
   rounds.push({prompt:'دوس على حرف <b style="color:var(--yel)">'+LETTER_NAMES[L]+'</b>',
    choices:shuffle([L].concat(wrong)),answer:L,type:'text'});
  }else{
   // اختار اسم الحرف المعروض
   var wrongN=pick(LETTERS.filter(function(x){return x!==L;}),3).map(function(x){return LETTER_NAMES[x];});
   rounds.push({prompt:'ده حرف إيه؟<div class="big-prompt">'+L+'</div>',
    choices:shuffle([LETTER_NAMES[L]].concat(wrongN)),answer:LETTER_NAMES[L],type:'text',small:true});
  }
 }
 return rounds;
}
function roundsNumbers(){
 var rounds=[];
 for(var i=0;i<8;i++){
  var n=1+Math.floor(Math.random()*9); // 1-9
  var em=rnd(COUNT_EM);
  var emStr='';for(var k=0;k<n;k++)emStr+=em;
  var opts=[n];while(opts.length<4){var o=1+Math.floor(Math.random()*9);if(opts.indexOf(o)<0)opts.push(o);}
  rounds.push({prompt:'عد معايا... كام حاجة شايف؟<div class="big-prompt" style="font-size:38px;letter-spacing:2px">'+emStr+'</div>',
   choices:shuffle(opts).map(String),answer:String(n),type:'text'});
 }
 return rounds;
}
function roundsAnimals(){
 var set=pick(ANIMALS,8);
 return set.map(function(a){
  var wrong=pick(ANIMALS.filter(function(x){return x[1]!==a[1];}),3).map(function(x){return x[1];});
  return {prompt:'إيه اسم الحيوان ده؟<div class="big-prompt">'+a[0]+'</div>',
   choices:shuffle([a[1]].concat(wrong)),answer:a[1],type:'text',small:true};
 });
}
function roundsShapes(){
 var rounds=[];
 var setS=pick(SHAPES,5),setC=pick(COLORS,4);
 for(var i=0;i<5;i++){
  var sh=setS[i];
  var wrong=pick(SHAPES.filter(function(x){return x[1]!==sh[1];}),3).map(function(x){return x[1];});
  rounds.push({prompt:'إيه اسم الشكل ده؟<div class="big-prompt">'+sh[0]+'</div>',
   choices:shuffle([sh[1]].concat(wrong)),answer:sh[1],type:'text',small:true});
 }
 for(var j=0;j<3;j++){
  var c=setC[j];
  var wrongC=pick(COLORS.filter(function(x){return x[1]!==c[1];}),3);
  rounds.push({prompt:'دوس على اللون <b style="color:var(--yel)">'+c[1]+'</b>',
   choices:shuffle([c].concat(wrongC)),answer:c[1],type:'color'});
 }
 return shuffle(rounds);
}
var ISLANDS={letters:{f:roundsLetters,name:'جزيرة الحروف'},
 numbers:{f:roundsNumbers,name:'جزيرة الأرقام'},
 animals:{f:roundsAnimals,name:'جزيرة الحيوانات'},
 shapes:{f:roundsShapes,name:'جزيرة الأشكال'}};

// ====== إدارة الجلسة ======
var cur={island:null,rounds:[],idx:0,got:0,tries:0,lock:false};

function startIsland(key){
 sfx.click();
 cur={island:key,rounds:ISLANDS[key].f(),idx:0,got:0,tries:0,lock:false};
 hide('menu');hide('reward');show('play');
 renderRound();
}
function renderRound(){
 var r=cur.rounds[cur.idx];
 $('roundTxt').textContent=(cur.idx+1)+' / '+cur.rounds.length;
 $('promptTxt').innerHTML=r.prompt;
 var box=$('choices');box.innerHTML='';cur.tries=0;cur.lock=false;
 r.choices.forEach(function(ch){
  var b=document.createElement('button');b.className='choice';
  if(r.type==='color'){
   b.innerHTML='<span style="display:inline-block;width:56px;height:56px;border-radius:50%;background:'+ch[0]+';box-shadow:inset -4px -6px 0 rgba(0,0,0,.15)"></span>';
   b.dataset.val=ch[1];
  }else{
   b.textContent=ch;
   if(r.small)b.style.fontSize='22px';
   b.dataset.val=ch;
  }
  b.addEventListener('click',function(){answer(b,r);});
  box.appendChild(b);
 });
}
function answer(btn,r){
 if(cur.lock)return;
 if(btn.dataset.val===r.answer){
  cur.lock=true;
  btn.classList.add('right');
  if(cur.tries===0){cur.got++;totalStars++;store.set('stars',totalStars);refreshStars();sfx.star();}
  sfx.right();
  setTimeout(function(){
   cur.idx++;
   if(cur.idx>=cur.rounds.length)finishIsland();
   else renderRound();
  },900);
 }else{
  cur.tries++;
  btn.classList.add('wrong');
  sfx.wrong();
  $('promptTxt').innerHTML=r.prompt+'<div style="font-size:16px;color:var(--yel)">'+rnd(TRY_AGAIN)+'</div>';
  setTimeout(function(){btn.classList.remove('wrong');},400);
 }
}
function confetti(){
 var cols=['#ffc93c','#ff8a3c','#4ade80','#38bdf8','#f472b6','#ff6b6b'];
 for(var i=0;i<40;i++){
  var c=document.createElement('div');c.className='confetti';
  c.style.left=Math.random()*100+'vw';
  c.style.background=cols[i%cols.length];
  c.style.animationDuration=(1.6+Math.random()*1.4)+'s';
  c.style.animationDelay=(Math.random()*0.5)+'s';
  c.style.width=c.style.height=(8+Math.random()*8)+'px';
  document.body.appendChild(c);
  setTimeout(function(el){return function(){el.remove();};}(c),3500);
 }
}
function finishIsland(){
 hide('play');
 var pct=cur.got/cur.rounds.length;
 var em=pct>=0.9?'🏆':(pct>=0.6?'🎉':'💪');
 $('rewardEmoji').textContent=em;
 $('rewardTitle').textContent=pct>=0.6?rnd(PRAISE):'محاولة كويسة!';
 $('rewardSub').textContent='خلصت '+ISLANDS[cur.island].name+' • جاوبت صح '+cur.got+' من '+cur.rounds.length;
 var st='';for(var i=0;i<3;i++)st+=i<Math.round(pct*3)?'⭐':'☆';
 $('rewardStars').textContent=st;
 show('reward');
 if(pct>=0.6){confetti();sfx.cheer();}
}

// ====== ربط الأزرار ======
Array.prototype.forEach.call(document.querySelectorAll('.island'),function(b){
 b.addEventListener('click',function(){ac();startIsland(b.dataset.go);});
});
$('backBtn').addEventListener('click',function(){sfx.click();hide('play');show('menu');});
$('againBtn').addEventListener('click',function(){startIsland(cur.island);});
$('homeBtn').addEventListener('click',function(){sfx.click();hide('reward');show('menu');});
refreshStars();
})();
