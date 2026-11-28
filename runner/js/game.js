// ممر الزجاج - لعبة ركض نيون لا نهائية (بلا أي مكتبات خارجية)
(function(){
'use strict';
function $(id){return document.getElementById(id);}
function err(m){var e=$('errBox');if(!e){e=document.createElement('div');e.id='errBox';
 e.style.cssText='position:fixed;bottom:60px;right:12px;left:12px;background:#7f1d1d;color:#fff;padding:10px 14px;border-radius:12px;font-size:13px;z-index:99;text-align:center';
 document.body.appendChild(e);}e.textContent=m;e.style.display='block';setTimeout(function(){e.style.display='none';},5000);}
window.onerror=function(m){err('حصلت مشكلة: '+m);};

// ====== الأصوات (WebAudio) ======
var AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
 if(AC&&AC.state==='suspended')AC.resume();return AC;}
function tone(f,d,type,v,f2){var a=ac();if(!a)return;try{
 var o=a.createOscillator(),g=a.createGain(),t=a.currentTime;
 o.type=type||'sine';o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(v||0.15,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);
 o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d);}catch(e){}}
var sfx={
 click:function(){tone(660,0.06,'square',0.06);},
 coin:function(){tone(880,0.09,'sine',0.14,1320);},
 jump:function(){tone(300,0.18,'sine',0.12,620);},
 slide:function(){tone(500,0.15,'sine',0.10,240);},
 hit:function(){tone(160,0.35,'sawtooth',0.2,70);},
 streak:function(){tone(523,0.1,'sine',0.12);setTimeout(function(){tone(659,0.1,'sine',0.12);},90);setTimeout(function(){tone(784,0.16,'sine',0.14);},180);},
 over:function(){tone(392,0.2,'triangle',0.14,196);}
};

// ====== التخزين ======
var store={
 get:function(k,d){try{var v=localStorage.getItem('gr_'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}},
 set:function(k,v){try{localStorage.setItem('gr_'+k,JSON.stringify(v));}catch(e){}}
};
var best=store.get('best',0),bank=store.get('bank',0);
var achv=store.get('achv',[]);

// ====== المشهد ======
var canvas=document.createElement('canvas');
canvas.style.cssText='width:100%;height:100%;display:block';
$('game').appendChild(canvas);
var R=null;
try{R=window.N3?N3(canvas):null;}catch(e){err('الجرافيك مش شغال على الجهاز ده');}
if(!R){err('المتصفح ده مش بيدعم WebGL');}

var LANES=[-2.2,0,2.2];
var nodes=[];
function add(n){nodes.push(n);return n;}
var C={cyan:[0.13,0.83,0.93],pink:[0.96,0.45,0.71],gold:[0.98,0.75,0.14],
       glass:[0.35,0.55,0.95],white:[0.9,0.93,1.0],dim:[0.16,0.21,0.38],red:[0.95,0.3,0.35]};

// الأرضية: شبكتان متناوبتان + قضبان جانبية
var GRID_LEN=44,grids=[];
(function(){
 // شبكة أرضية ثابتة طويلة تغطي كل المدى المرئي
 var pts=[];
 for(var i=0;i<=8;i++){var x=-3.3+i*(6.6/8);pts.push(x,0,2, x,0,-95);}
 for(var z=2;z>=-95;z-=4){pts.push(-3.3,0,z, 3.3,0,z);}
 var n=R?R.segs(new Float32Array(pts),C.dim):null;
 if(n){add(n);grids.push(n);}
 // قضبان نيون جانبية متقطعة تتحرك مع السرعة (إحساس بالحركة)
 for(var k=0;k<2;k++){
  var dp=[];
  for(var z2=0;z2>-96;z2-=8){dp.push(-3.3,0.05,z2, -3.3,0.05,z2-3, 3.3,0.05,z2, 3.3,0.05,z2-3);}
  var d=R?R.segs(new Float32Array(dp),C.cyan):null;if(d){d.glow=1;add(d);grids.push(d);}
 }
})();
function gridScroll(off){
 // القضبان المتقطعة تلف عشان تحس بالسرعة
 for(var g=1;g<grids.length;g++){
  var base=(off+g*8)%8;
  grids[g].model=R.m4t(0,0,base);
 }
}

// اللاعب
var player={};
(function(){
 if(!R)return;
 player.body=add(R.sphere(C.cyan,R.m4place(0,1,0,0.42,0.42,0.42)));player.body.glow=1;
 player.core=add(R.sphere(C.white,R.m4place(0,1,0,0.2,0.2,0.2)));player.core.glow=1;
 player.ring=add(R.ring(0.62,C.pink));player.ring.glow=1;
 player.shad=add(R.sphere([0.05,0.07,0.14],R.m4place(0,0.02,0,0.5,0.02,0.5)));
})();

// حمّالات العوائق والعملات ( pools )
var OB_POOL=26,obstacles=[],CO_POOL=42,coins=[],PT_POOL=30,parts=[];
(function(){
 if(!R)return;
 for(var i=0;i<OB_POOL;i++){var b=add(R.box(C.glass,R.m4place(0,-50,0,1,1,1)));b.hide=true;
  obstacles.push({n:b,on:false,lane:0,z:0,type:'block',hit:false});}
 for(var j=0;j<CO_POOL;j++){var c=add(R.sphere(C.gold,R.m4place(0,-50,0,0.26,0.26,0.26)));c.glow=1;c.hide=true;
  coins.push({n:c,on:false,lane:0,z:0,y:1,taken:false});}
 for(var k=0;k<PT_POOL;k++){var p=add(R.sphere(C.gold,R.m4place(0,-50,0,0.08,0.08,0.08)));p.glow=1;p.hide=true;
  parts.push({n:p,on:false,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0});}
})();

// ====== حالة اللعبة ======
var state='menu',dist=0,speed=10,coinRun=0,mult=1,multStreak=0;
var pLane=1,pX=0,pY=0,pVY=0,sliding=0,jumping=false,lean=0,runT=0;
var spawnNext=18,hitFlash=0;
var GRAV=26,JUMP_V=9.5;

function resetRun(){
 dist=0;speed=10;coinRun=0;mult=1;multStreak=0;pLane=1;pX=0;pY=0;pVY=0;sliding=0;jumping=false;runT=0;
 spawnNext=18;hitFlash=0;
 obstacles.forEach(function(o){o.on=false;o.n.hide=true;});
 coins.forEach(function(c){c.on=false;c.n.hide=true;});
 parts.forEach(function(p){p.on=false;p.n.hide=true;});
}

// ====== توليد المسار ======
function spawnRow(){
 var z=-95;
 var r=Math.random();
 // اختار نوع الصف: عائق أو عملات أو خليط
 var busyLane=-1;
 if(r<0.62){
  // عائق واحد أو اتنين (لازم يفضل مسار مفتوح)
  var type=r<0.24?'block':(r<0.44?'bar':'wall');
  var lane=Math.floor(Math.random()*3);
  placeObstacle(lane,z,type);
  busyLane=lane;
  if(Math.random()<0.35&&speed>13){
   var l2=(lane+1+Math.floor(Math.random()*2))%3;
   placeObstacle(l2,z,type==='wall'?'block':type);
   busyLane=l2;
  }
  // عملات فوق العائق القافز
  if(type==='block'&&Math.random()<0.6){for(var i=0;i<3;i++)placeCoin(lane,z+2-i*2,1.9);}
 }else{
  // صف عملات في مسار عشوائي
  var cl=Math.floor(Math.random()*3);
  for(var k=0;k<5;k++)placeCoin(cl,z-k*2.2,1);
 }
 spawnNext=dist+Math.max(9,15-speed*0.25)+Math.random()*6;
}
function placeObstacle(lane,z,type){
 for(var i=0;i<obstacles.length;i++){var o=obstacles[i];
  if(!o.on){o.on=true;o.lane=lane;o.z=z;o.type=type;o.hit=false;o.n.hide=false;
   if(type==='block'){o.n.color=C.glass;o.n.glow=0.35;}
   else if(type==='bar'){o.n.color=C.pink;o.n.glow=0.55;}
   else{o.n.color=C.red;o.n.glow=0.4;}
   return;}
 }
}
function placeCoin(lane,z,y){
 for(var i=0;i<coins.length;i++){var c=coins[i];
  if(!c.on){c.on=true;c.lane=lane;c.z=z;c.y=y;c.taken=false;c.n.hide=false;return;}
 }
}
function burst(x,y,z,col,n){
 var made=0;
 for(var i=0;i<parts.length&&made<n;i++){var p=parts[i];
  if(!p.on){p.on=true;p.n.hide=false;p.n.color=col;
   p.x=x;p.y=y;p.z=z;
   p.vx=(Math.random()-0.5)*4;p.vy=Math.random()*4+1;p.vz=(Math.random()-0.5)*3;
   p.life=0.5+Math.random()*0.3;made++;}
 }
}

// ====== إظهار/إخفاء الواجهات ======
function show(id){var e=$(id);e.classList.remove('hidden');e.style.display='flex';}
function hide(id){var e=$(id);e.classList.add('hidden');e.style.display='none';}
function banner(txt,ms){var b=$('streakBanner');b.textContent=txt;b.classList.add('show');
 setTimeout(function(){b.classList.remove('show');},ms||1600);}

// ====== السلسلة اليومية ======
function dayStr(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dailyCheck(){
 var today=dayStr(new Date()),last=store.get('last',''),st=store.get('streak',0);
 if(last===today)return st;
 var y=new Date();y.setDate(y.getDate()-1);
 if(last===dayStr(y)){st+=1;}else{st=1;}
 store.set('streak',st);store.set('last',today);
 var bonus=st*5;bank+=bonus;store.set('bank',bank);
 if(st>1){banner('🔥 '+st+' أيام متتالية! مكافأة '+bonus+' عملة',2400);sfx.streak();}
 return st;
}
function refreshMenu(){
 $('bestTxt').textContent=best;
 $('coinBankTxt').textContent=bank;
 $('dayStreakTxt').textContent=store.get('streak',0);
}

// ====== الإنجازات ======
var ACHV={run1:'أول جولة! 🎉',m500:'وصلت 500 متر 🏅',m1000:'وصلت 1000 متر 🏆',
 c50:'جمعت 50 عملة في جولة 💰',x5:'مضاعف ×5 ⚡',s3:'3 أيام متتالية 🔥'};
function unlock(id){
 if(achv.indexOf(id)>=0)return;achv.push(id);store.set('achv',achv);
 banner('إنجاز جديد: '+ACHV[id],2200);sfx.streak();
}

// ====== بدء وإنهاء ======
function startGame(){
 sfx.click();resetRun();
 hide('menu');hide('over');
 var h=$('hud');h.classList.remove('hidden');h.style.display='flex';
 state='play';
}
function endGame(){
 state='over';sfx.hit();sfx.over();hitFlash=1;
 burst(pX,1.2,0,C.cyan,14);
 var score=Math.floor(dist)+coinRun*10*1;
 setTimeout(function(){
  var h=$('hud');h.classList.add('hidden');h.style.display='none';
  $('finalScore').textContent=score;
  $('finalCoins').textContent=coinRun;
  $('finalDist').textContent=Math.floor(dist);
  bank+=coinRun;store.set('bank',bank);
  var nb='';
  if(score>best){best=score;store.set('best',best);nb='<div class="newbest">🏆 رقم قياسي جديد!</div>';}
  $('newBestTag').innerHTML=nb;
  $('rewardTag').textContent='اتضافت '+coinRun+' عملة لرصيدك • الإجمالي: '+bank;
  show('over');
  unlock('run1');
  if(dist>=500)unlock('m500');
  if(dist>=1000)unlock('m1000');
  if(coinRun>=50)unlock('c50');
  if(store.get('streak',0)>=3)unlock('s3');
 },650);
}

// ====== الإدخال ======
var tsX=0,tsY=0,tsOn=false;
function onSwipe(dx,dy){
 if(state!=='play')return;
 if(Math.abs(dx)>Math.abs(dy)){
  if(dx>24&&pLane>0){pLane--;sfx.click();}
  else if(dx<-24&&pLane<2){pLane++;sfx.click();}
 }else{
  if(dy>24)doJump();
  else if(dy<-24)doSlide();
 }
}
// الشاشة RTL لكن الاتجاهات الفيزيائية ثابتة: سحب يمين = مسار يمين اللاعب
canvas.addEventListener('touchstart',function(e){var t=e.changedTouches[0];tsX=t.clientX;tsY=t.clientY;tsOn=true;ac();},{passive:true});
canvas.addEventListener('touchend',function(e){if(!tsOn)return;tsOn=false;
 var t=e.changedTouches[0];onSwipe(t.clientX-tsX,t.clientY-tsY);},{passive:true});
var mX=0,mY=0,mOn=false;
canvas.addEventListener('mousedown',function(e){mX=e.clientX;mY=e.clientY;mOn=true;});
canvas.addEventListener('mouseup',function(e){if(!mOn)return;mOn=false;onSwipe(e.clientX-mX,e.clientY-mY);});
document.addEventListener('keydown',function(e){
 if(state!=='play'){if(e.key===' '||e.key==='Enter')startGame();return;}
 if(e.key==='ArrowLeft'||e.key==='a'){if(pLane>0){pLane--;sfx.click();}}
 else if(e.key==='ArrowRight'||e.key==='d'){if(pLane<2){pLane++;sfx.click();}}
 else if(e.key==='ArrowUp'||e.key==='w'||e.key===' '){doJump();}
 else if(e.key==='ArrowDown'||e.key==='s'){doSlide();}
});
// ملحوظة: في الاتجاه البصري للاعب، يسار المسار = x أصغر
function doJump(){if(!jumping&&sliding<=0){jumping=true;pVY=JUMP_V;sfx.jump();}}
function doSlide(){if(!jumping){sliding=0.55;sfx.slide();}}

// ====== حلقة اللعب ======
var lastT=0,coinSpin=0;
function frame(t){
 requestAnimationFrame(frame);
 if(!R)return;
 var dt=Math.min(0.05,(t-lastT)/1000||0.016);lastT=t;
 runT+=dt;coinSpin+=dt*3;

 if(state==='play'){
  speed=Math.min(26,10+dist*0.012);
  dist+=speed*dt;
  // حركة اللاعب
  var targetX=LANES[pLane];
  pX+=(targetX-pX)*Math.min(1,dt*10);
  lean=(targetX-pX)*0.3;
  if(jumping){pY+=pVY*dt;pVY-=GRAV*dt;
   if(pY<=0){pY=0;jumping=false;burst(pX,0.3,0,C.cyan,4);}}
  if(sliding>0)sliding-=dt;
  // توليد
  if(dist>=spawnNext)spawnRow();
  // تحريك العوائق والعملات والتصادم
  obstacles.forEach(function(o){
   if(!o.on)return;
   o.z+=speed*dt;
   var h=0.6,base=0.6;
   if(o.type==='block'){h=0.55;base=0.55;}
   else if(o.type==='bar'){h=0.35;base=1.75;}
   else{h=1.6;base=1.6;}
   o.n.model=R.m4place(LANES[o.lane],base,o.z,0.95,h,0.5);
   if(o.z>4){o.on=false;o.n.hide=true;return;}
   if(!o.hit&&Math.abs(o.z)<0.85&&o.lane===pLane){
    var crash=false;
    if(o.type==='block'&&pY<0.95)crash=true;
    else if(o.type==='bar'&&sliding<=0)crash=true;
    else if(o.type==='wall')crash=true;
    if(crash){o.hit=true;endGame();}
   }
  });
  coins.forEach(function(c){
   if(!c.on)return;
   c.z+=speed*dt;
   var bob=Math.sin(coinSpin*2+c.z)*0.08;
   c.n.model=R.m4mul(R.m4t(LANES[c.lane],c.y+bob,c.z),R.m4rotY(coinSpin));
   c.n.model=R.m4mul(c.n.model,R.m4place(0,0,0,0.26,0.26,0.1));
   if(c.z>4){c.on=false;c.n.hide=true;return;}
   if(!c.taken&&Math.abs(c.z)<1&&c.lane===pLane&&Math.abs((c.y+bob)-(1+pY))<0.9){
    c.taken=true;c.on=false;c.n.hide=true;
    coinRun++;multStreak++;
    if(multStreak>=10&&mult<5){mult++;multStreak=0;banner('⚡ مضاعف ×'+mult,900);if(mult>=5)unlock('x5');}
    bank+=0; // العملات تضاف للبنك عند نهاية الجولة
    sfx.coin();burst(LANES[c.lane],1.2,0,C.gold,5);
   }
  });
  $('scoreTxt').textContent=Math.floor(dist)+coinRun*10;
  $('coinTxt').textContent=coinRun;
  $('multTxt').textContent=mult>1?('×'+mult):'';
 }

 // جسيمات
 parts.forEach(function(p){
  if(!p.on)return;
  p.life-=dt;p.vy-=12*dt;
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt+(state==='play'?speed*dt*0.6:0);
  var s=Math.max(0.01,p.life*0.16);
  p.n.model=R.m4place(p.x,p.y,p.z,s,s,s);
  if(p.life<=0||p.y<0){p.on=false;p.n.hide=true;}
 });

 // اللاعب: موديل
 var squash=sliding>0?0.55:1;
 var bob=(!jumping&&sliding<=0&&state==='play')?Math.abs(Math.sin(runT*11))*0.09:0;
 var spin=jumping?(1-(pVY/JUMP_V))*0.9:0;
 if(player.body){
  var pm=R.m4mul(R.m4t(pX,1+pY+bob,0),R.m4mul(R.m4rotZ(lean*2),R.m4rotX(spin)));
  player.body.model=R.m4mul(pm,R.m4place(0,0,0,0.42,0.42*squash,0.42));
  player.core.model=R.m4mul(pm,R.m4place(0,0,0,0.18,0.18*squash,0.18));
  player.ring.model=R.m4mul(R.m4t(pX,1+pY+bob,0),R.m4mul(R.m4rotY(coinSpin),R.m4rotX(Math.PI/2)));
  player.ring.model=R.m4mul(player.ring.model,R.m4place(0,0,0,0.62*squash,1,0.62*squash));
  player.shad.model=R.m4place(pX,0.03,0,0.5*Math.max(0.2,1-pY*0.35),0.02,0.5*Math.max(0.2,1-pY*0.35));
 }

 // الكاميرا تتبع اللاعب بنعومة
 var camX=pX*0.55;
 var world=R.m4mul(R.m4rotX(0.33),R.m4t(-camX,-3.1,2.7));
 gridScroll(dist);
 R.render(nodes,world,10.4);
}
requestAnimationFrame(frame);

// ====== أزرار ======
$('playBtn').addEventListener('click',function(){ac();startGame();});
$('retryBtn').addEventListener('click',function(){ac();startGame();});
$('menuBtn').addEventListener('click',function(){sfx.click();hide('over');refreshMenu();show('menu');state='menu';});
var shareBtn=$('shareBtn');
if(shareBtn)shareBtn.addEventListener('click',function(){
 sfx.click();
 var score=$('finalScore').textContent;
 var txt='جبت '+score+' نقطة في ممر الزجاج 🏃‍♂️⚡ تقدر تكسر رقمي؟ '+location.href;
 function done(){banner('اتنسخت! ابعتها لصحابك 📤',1800);}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,done);}
 else{var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy');}catch(e){}document.body.removeChild(ta);done();}
});

// ====== تمهيد ======
dailyCheck();
refreshMenu();
})();
