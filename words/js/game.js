// كلمة السر 60 - منطق اللعبة
(function(){
'use strict';
function $(id){return document.getElementById(id);}
window.onerror=function(){var f=$('feedback');if(f){f.textContent='حصلت مشكلة، كمل لعب';f.style.color='#f87171';}};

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
 tap:function(){tone(700,0.05,'square',0.05);},
 good:function(){tone(523,0.1,'sine',0.13);tone(659,0.1,'sine',0.13,null,0.08);tone(784,0.18,'sine',0.15,null,0.16);},
 bad:function(){tone(200,0.22,'sawtooth',0.09,150);},
 combo:function(){tone(880,0.08,'sine',0.12);tone(1175,0.14,'sine',0.12,null,0.07);},
 tick:function(){tone(1000,0.05,'square',0.06);},
 over:function(){var n=[523,494,440,392];for(var i=0;i<n.length;i++)tone(n[i],0.18,'triangle',0.12,null,i*0.13);}
};

// ====== تخزين ======
var store={
 get:function(k,d){try{var v=localStorage.getItem('w60_'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},
 set:function(k,v){try{localStorage.setItem('w60_'+k,JSON.stringify(v));}catch(e){}}
};

// ====== القاموس ======
var DICT={};
(WORDS_RAW||[]).forEach(function(w){
 if(w.length>=3&&!DICT[w])DICT[w]=true;
});
var COMMON='ابتدرسلمنوعكحجخذفقيغ'.split('');

// ====== مولد عشوائي مزروع (للتحدي اليومي) ======
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function dateSeed(){var d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();}
function shuffle(a,rng){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rng()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

// ====== بناء الجولة ======
function buildPuzzle(rng){
 var base=(BASE_WORDS||['معلومات'])[Math.floor(rng()*BASE_WORDS.length)];
 var tiles=base.split('');
 while(tiles.length<9)tiles.push(COMMON[Math.floor(rng()*COMMON.length)]);
 tiles=tiles.slice(0,9);
 tiles=shuffle(tiles,rng);
 return {base:base,tiles:tiles};
}
function countMap(w){var m={};w.split('').forEach(function(ch){m[ch]=(m[ch]||0)+1;});return m;}
function possibleWords(tiles){
 var tm=countMap(tiles.join('')),out=[];
 for(var w in DICT){
  var wm=countMap(w),ok=true;
  for(var ch in wm)if(!tm[ch]||tm[ch]<wm[ch]){ok=false;break;}
  if(ok)out.push(w);
 }
 return out;
}
function wordScore(w){var l=w.length;return l<=3?3:(l===4?5:(l===5?8:(l===6?12:(l===7?18:25))));}

// ====== حالة اللعب ======
var cur={tiles:[],possible:[],found:{},score:0,combo:0,lastGood:0,sel:[],timeLeft:60,timer:null,mode:'daily',on:false};

function refreshMenu(){
 $('bestTxt').textContent=store.get('best',0);
 $('gamesTxt').textContent=store.get('games',0);
 $('dayStreakTxt').textContent=store.get('streak',0);
 var doneDaily=store.get('daily','');
 $('dailyBtn').textContent=(doneDaily===String(dateSeed()))?'🗓️ تحدي اليوم (اتلعب ✓)':'🗓️ تحدي اليوم';
}
function dayStr(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dailyStreak(){
 var today=dayStr(new Date()),last=store.get('last','');
 if(last===today)return;
 var y=new Date();y.setDate(y.getDate()-1);
 var st=(last===dayStr(y))?store.get('streak',0)+1:1;
 store.set('streak',st);store.set('last',today);
}

function show(id){$(id).classList.remove('hidden');}
function hide(id){$(id).classList.add('hidden');}

function startGame(mode){
 ac();sfx.tap();
 var rng=mode==='daily'?mulberry32(dateSeed()):mulberry32((Math.random()*1e9)|0);
 window.__debugTiles=null;
 var p=buildPuzzle(rng);
 cur={tiles:p.tiles,possible:possibleWords(p.tiles),found:{},score:0,combo:0,lastGood:0,sel:[],timeLeft:(location.hash==='#test'?8:60),timer:null,mode:mode,on:true};
 hide('menu');hide('over');show('play');
 $('scoreTxt').textContent='0';
 $('found').innerHTML='';
 $('feedback').textContent='';
 renderTiles();renderCurrent();
 $('timeTxt').textContent='60';$('tbar').style.width='100%';
 dailyStreak();
 if(location.hash==='#test'){window.__possible=cur.possible;window.__tiles=cur.tiles;}
 cur.timer=setInterval(tick,1000);
}
function renderTiles(){
 var box=$('tiles');box.innerHTML='';
 cur.tiles.forEach(function(ch,i){
  var b=document.createElement('button');b.className='tile';b.textContent=ch;
  if(cur.sel.indexOf(i)>=0)b.classList.add('used');
  b.addEventListener('click',function(){
   if(cur.sel.indexOf(i)>=0)return;
   cur.sel.push(i);sfx.tap();renderTiles();renderCurrent();
  });
  box.appendChild(b);
 });
}
function renderCurrent(){
 var box=$('current');box.innerHTML='';box.className='';
 cur.sel.forEach(function(i){
  var s=document.createElement('span');s.className='cl';s.textContent=cur.tiles[i];box.appendChild(s);
 });
}
function currentWord(){return cur.sel.map(function(i){return cur.tiles[i];}).join('');}
function submit(){
 if(!cur.on)return;
 var w=currentWord();
 if(w.length<3){flash('الكلمة لازم 3 حروف على الأقل','#fbbf24');return;}
 if(cur.found[w]){flash('جبتها قبل كده!','#fbbf24');return;}
 var tm=countMap(cur.tiles.join('')),wm=countMap(w),ok=true;
 for(var ch in wm)if(!tm[ch]||tm[ch]<wm[ch]){ok=false;break;}
 if(ok&&DICT[w]){
  var pts=wordScore(w),now=Date.now();
  if(now-cur.lastGood<5000)cur.combo++;else cur.combo=0;
  cur.lastGood=now;
  var bonus=cur.combo>=1?Math.min(cur.combo*2,8):0;
  cur.found[w]=pts+bonus;cur.score+=pts+bonus;
  $('scoreTxt').textContent=cur.score;
  var li=document.createElement('span');li.innerHTML='<b>+'+(pts+bonus)+' </b> '+w;
  $('found').prepend(li);
  if(bonus>0){flash('كومبو ×'+(cur.combo+1)+'! +'+(pts+bonus),'#4ade80');sfx.combo();}
  else{flash('صح! +'+pts,'#4ade80');sfx.good();}
  var box=$('current');box.className='good';
  setTimeout(function(){cur.sel=[];renderTiles();renderCurrent();},300);
 }else{
  sfx.bad();
  flash(ok?'مش في القاموس':'الحروف مش متاحة','#f87171');
  var b2=$('current');b2.classList.add('bad');
  setTimeout(function(){b2.classList.remove('bad');},400);
 }
}
function flash(t,c){var f=$('feedback');f.textContent=t;f.style.color=c;}
function tick(){
 if(!cur.on)return;
 cur.timeLeft--;
 $('timeTxt').textContent=cur.timeLeft;
 $('tbar').style.width=(cur.timeLeft/60*100)+'%';
 if(cur.timeLeft<=10)sfx.tick();
 if(cur.timeLeft<=0)endGame();
}
function endGame(){
 cur.on=false;clearInterval(cur.timer);sfx.over();
 var words=Object.keys(cur.found);
 var games=store.get('games',0)+1;store.set('games',games);
 if(cur.mode==='daily')store.set('daily',String(dateSeed()));
 var nb='';
 if(cur.score>store.get('best',0)){store.set('best',cur.score);nb='<div class="newbest">🏆 رقم قياسي جديد!</div>';}
 $('finalScore').textContent=cur.score;
 $('finalWords').textContent=words.length;
 var longest=words.sort(function(a,b){return b.length-a.length;})[0]||'-';
 $('finalLong').textContent=longest;
 $('newBestTag').innerHTML=nb;
 var all=cur.possible.slice().sort(function(a,b){return b.length-a.length;});
 var html='';
 all.forEach(function(w){
  html+='<span class="'+(cur.found[w]?'':'miss')+'">'+w+'</span>';
 });
 $('allWords').innerHTML=html||'<span>مفيش</span>';
 hide('play');show('over');
}

// ====== أزرار ======
$('dailyBtn').addEventListener('click',function(){startGame('daily');});
$('randomBtn').addEventListener('click',function(){startGame('random');});
$('clearBtn').addEventListener('click',function(){sfx.tap();cur.sel=[];renderTiles();renderCurrent();});
$('shuffleBtn').addEventListener('click',function(){
 sfx.tap();
 var rng=mulberry32((Math.random()*1e9)|0);
 cur.tiles=shuffle(cur.tiles,rng);cur.sel=[];renderTiles();renderCurrent();
});
$('submitBtn').addEventListener('click',submit);
$('retryBtn').addEventListener('click',function(){startGame(cur.mode);});
$('menuBtn').addEventListener('click',function(){sfx.tap();hide('over');refreshMenu();show('menu');});
$('shareBtn').addEventListener('click',function(){
 sfx.tap();
 var txt='جبت '+cur.score+' نقطة في كلمة السر 60 ('+Object.keys(cur.found).length+' كلمة)! تقدر تغلبني؟ '+location.href;
 function done(){flashShare();}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,done);}
 else{var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}
});
function flashShare(){var b=$('shareBtn');var o=b.textContent;b.textContent='اتنسخت ✓';setTimeout(function(){b.textContent=o;},1500);}
document.addEventListener('keydown',function(e){
 if(e.key==='Enter')submit();
 else if(e.key==='Backspace'){cur.sel.pop();renderTiles();renderCurrent();}
});
refreshMenu();
})();
