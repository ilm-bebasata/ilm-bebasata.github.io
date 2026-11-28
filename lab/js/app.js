// منطق التطبيق: التنقل + الأصوات + الاختبارات + اللعبة
(function(){
var app=document.getElementById('app');
var viewer=null; // العارض الحالي
var store=JSON.parse(localStorage.getItem('ilm3d')||'{}');
function save(){localStorage.setItem('ilm3d',JSON.stringify(store));}
function esc(s){return s;}

/* ---------- الأصوات (WebAudio بدون ملفات) ---------- */
var AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
 if(AC&&AC.state==='suspended')AC.resume();return AC;}
function tone(f,t,dur,type,vol){var c=ac();if(!c)return;
 var o=c.createOscillator(),g=c.createGain();
 o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,c.currentTime);
 g.gain.linearRampToValueAtTime(vol||0.15,c.currentTime+0.01);
 g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+dur);
 o.connect(g).connect(c.destination);o.start(c.currentTime+(t||0));o.stop(c.currentTime+(t||0)+dur);}
var sfx={
 click:function(){tone(600,0,0.08,'triangle',0.08);},
 ok:function(){tone(523,0,0.12,'sine',0.15);tone(659,0.09,0.12,'sine',0.15);tone(784,0.18,0.2,'sine',0.15);},
 bad:function(){tone(220,0,0.2,'sawtooth',0.10);tone(160,0.12,0.3,'sawtooth',0.10);},
 win:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*0.13,0.25,'triangle',0.14);});},
 pop:function(){tone(880,0,0.06,'square',0.05);}
};
document.addEventListener('pointerdown',function(){ac();},{once:true});

/* ---------- التنقل ---------- */
function go(fn){try{if(viewer){viewer.dispose();viewer=null;}window.scrollTo(0,0);fn();}catch(e){showErr(e);}}
window.go=go;
function showErr(e){var d=document.createElement('div');
 d.style.cssText='position:fixed;bottom:16px;left:16px;right:16px;background:#5c1f1f;border:1px solid #ef4444;color:#fff;padding:12px 16px;border-radius:12px;z-index:99;font-size:14px;text-align:center';
 d.textContent='حصل خطأ في التحميل. جرّب تحديث الصفحة';
 document.body.appendChild(d);setTimeout(function(){d.remove();},5000);console.error(e);}
function topbar(title,sub,backFn){
 return '<div class="topbar">'+(backFn?'<button class="back-btn" onclick="'+backFn+'">→ رجوع</button>':'<div class="logo">ع</div>')
 +'<div><h1>'+title+'</h1><p>'+sub+'</p></div></div>';}
window.home=home;window.molList=molList;window.molView=molView;window.atomsScreen=atomsScreen;
window.quizList=quizList;window.startQuiz=startQuiz;window.gameScreen=gameScreen;

/* ---------- الرئيسية ---------- */
function home(){
 var gb=store.gameBest||0;
 app.innerHTML=topbar('مختبر الكيمياء 3D','علم ببساطة • مجاناً ويعمل بدون إنترنت')
 +'<div class="hero"><div class="big">🧪</div><h2>شوف الكيمياء بعينك</h2>'
 +'<p>جزيئات وذرات ثلاثية الأبعاد تقدر تلفها بإيدك، ولعبة تحدي، واختبارات على منهجك</p></div>'
 +'<div class="menu-grid">'
 +'<div class="menu-card" onclick="sfx.click();go(molList)"><span class="ic">🧬</span><h2>استكشف الجزيئات</h2><p>12 جزيء ثلاثي الأبعاد بأشكاله الحقيقية</p></div>'
 +'<div class="menu-card" onclick="sfx.click();go(atomsScreen)"><span class="ic">⚛️</span><h2>الذرة والعناصر</h2><p>نموذج بور لأول 20 عنصر مع توزيع الإلكترونات</p></div>'
 +'<div class="menu-card" onclick="sfx.click();go(gameScreen)"><span class="ic">🎮</span><h2>تحدي الجزيئات</h2><p>خمّن الجزيء قبل انتهاء قلوبك • رقمك القياسي: '+gb+'</p></div>'
 +'<div class="menu-card" onclick="sfx.click();go(quizList)"><span class="ic">📝</span><h2>اختبر نفسك</h2><p>40 سؤال على منهج علوم تانية إعدادي</p></div>'
 +'</div>'
 +'<div class="stats-row"><div class="stat"><b>12</b><span>جزيء 3D</span></div>'
 +'<div class="stat"><b>20</b><span>عنصر</span></div><div class="stat"><b>40</b><span>سؤال</span></div></div>'
 +'<p class="footer-note">صُنع ب❤️ لقناة <a href="https://www.youtube.com/channel/UCBEDYjiVG8zaeQUxx0h9KBg" target="_blank" rel="noopener" style="color:#fbbf24;text-decoration:none;font-weight:700">علم ببساطة على يوتيوب</a></p>';
}

/* ---------- قائمة الجزيئات ---------- */
function molList(){
 var h=topbar('استكشف الجزيئات','اضغط على أي جزيء وشوفه ثلاثي الأبعاد','sfx.click();go(home)');
 MOLECULES.forEach(function(m,i){
  h+='<div class="list-item" onclick="sfx.click();go(function(){molView('+i+')})">'
  +'<div class="fi">⚗️</div><div><h3>'+m.name+'</h3><div class="sub">'+m.formula+' • '+m.state+'</div></div>'
  +'<div class="chev">‹</div></div>';});
 app.innerHTML=h;
}

/* ---------- عارض الجزيء ---------- */
function molView(i){
 var m=MOLECULES[i];
 var els={},legend='';
 m.atoms.forEach(function(a){els[a[0]]=1;});
 Object.keys(els).forEach(function(k){var info=ELEMENT_INFO[k];
  legend+='<span><i class="dot" style="background:#'+info.color.toString(16).padStart(6,'0')+'"></i>'+info.name+'</span>';});
 var prev=(i-1+MOLECULES.length)%MOLECULES.length,next=(i+1)%MOLECULES.length;
 app.innerHTML=topbar(m.name,'جزيء '+(i+1)+' من '+MOLECULES.length,'sfx.click();go(molList)')
 +'<div class="stage" id="stage"><div class="badge">'+m.formula+'</div><div class="hint">اسحب للتدوير • قرّب بإصبعيك</div></div>'
 +'<div class="viewer-bar">'
 +'<button class="chip" onclick="sfx.click();go(function(){molView('+prev+')})">‹ السابق</button>'
 +'<button class="chip on" id="rotBtn" onclick="sfx.click();toggleRot(this)">⏸ إيقاف الدوران</button>'
 +'<button class="chip" onclick="sfx.click();go(function(){molView('+next+')})">التالي ›</button></div>'
 +'<div class="info-card"><h3>'+m.name+' <span class="formula">'+m.formula+'</span></h3>'
 +'<p>الكتلة المولية: '+m.mw+' جم/مول • الحالة: '+m.state+'</p><p>'+m.desc+'</p>'
 +'<div class="legend">'+legend+'</div></div>'
 +'<p class="footer-note">الأشكال مبنية على الأطوال والزوايا الحقيقية للروابط</p>';
 if(!window.makeViewer){showErr(new Error('3D lib missing'));return;}
 var stage=document.getElementById('stage');
 viewer=makeViewer(stage,{dist:5});
 viewer.setModel(buildMolecule(m));
}
window.toggleRot=function(btn){if(!viewer)return;
 if(btn.classList.contains('on')){viewer.setAuto(false);btn.classList.remove('on');btn.textContent='▶ تشغيل الدوران';}
 else{viewer.setAuto(true);btn.classList.add('on');btn.textContent='⏸ إيقاف الدوران';}};

/* ---------- الذرة والعناصر ---------- */
var curAtom=6;
function atomsScreen(){
 var a=ATOMS[curAtom-1];
 var h=topbar('الذرة والعناصر','نموذج بور: النواة ومستويات الطاقة','sfx.click();go(home)')
 +'<div class="stage" id="stage"><div class="badge">'+a.sym+'</div><div class="hint">اسحب للتدوير • قرّب بإصبعيك</div></div>'
 +'<div class="info-card"><h3>'+a.name+' <span class="formula">'+a.sym+'</span></h3>'
 +'<p>العدد الذري: '+a.z+' • الكتلة الذرية: '+a.mass+' • التوزيع الإلكتروني: <bdo dir="ltr">'+a.shells.join(' , ')+'</bdo></p>'
 +'<p>'+a.fact+'</p>'
 +'<div class="legend"><span><i class="dot" style="background:#ff5a4e"></i>بروتون</span>'
 +'<span><i class="dot" style="background:#c9d2e0"></i>نيوترون</span>'
 +'<span><i class="dot" style="background:#4fc3f7"></i>إلكترون</span></div></div>'
 +'<div class="el-pick" style="margin-top:12px">';
 ATOMS.forEach(function(el){
  h+='<div class="el-cell" '+(el.z===curAtom?'style="border-color:#f97316;background:#2a1a0a"':'')+' onclick="sfx.pop();pickAtom('+el.z+')">'
  +'<i>'+el.z+'</i><b>'+el.sym+'</b><span>'+el.name+'</span></div>';});
 h+='</div><p class="footer-note">الأحجام والمسافات توضيحية وليست بمقياس حقيقي</p>';
 app.innerHTML=h;
 if(!window.makeViewer){showErr(new Error('3D lib missing'));return;}
 var stage=document.getElementById('stage');
 viewer=makeViewer(stage,{dist:6.5});
 var built=buildAtom(a);
 viewer.setModel(built.group);
 viewer.onTick(function(t){built.electrons.forEach(function(e){
  var ang=t*0.001*e.speed+e.phase;
  e.mesh.position.set(Math.cos(ang)*e.R,0,Math.sin(ang)*e.R);});});
}
window.pickAtom=function(z){curAtom=z;go(atomsScreen);};

/* ---------- محرك الأسئلة المشترك ---------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
// تشغيل جولة أسئلة: cfg={questions:[{q,o,c,e}],lives:null|number,onScore(fn per round),title,back,onEnd(result)}
function runRound(cfg,idx,state,wrong){
 idx=idx||0;state=state||{score:0,lives:cfg.lives||null,streak:0};wrong=wrong||[];
 if(idx>=cfg.questions.length||(state.lives!==null&&state.lives<=0)){cfg.onEnd(state,wrong);return;}
 var Q=cfg.questions[idx];
 var order=shuffle(Q.o.map(function(_,i){return i;}));
 var head='';
 if(state.lives!==null)head='<span class="lives">'+'♥'.repeat(state.lives)+'♡'.repeat(Math.max(0,(cfg.lives)-state.lives))+'</span>'
   +'<span class="streak">🔥 '+state.streak+'</span>';
 else head='<span>سؤال '+(idx+1)+' من '+cfg.questions.length+'</span><span class="streak">النقاط: '+state.score+'</span>';
 var h=topbar(cfg.title,'',cfg.back)
 +'<div class="qmeta">'+head+'</div>'
 +'<div class="progress"><div style="width:'+(idx/cfg.questions.length*100)+'%"></div></div>'
 +(cfg.stageHtml||'')
 +'<div class="question">'+Q.q+'</div><div id="opts">';
 order.forEach(function(oi){
  h+='<button class="opt" data-i="'+oi+'" onclick="answerOpt(this)">'+Q.o[oi]+'</button>';});
 h+='</div><div id="exBox"></div>'
 +'<button class="btn" id="nextBtn" style="display:none" onclick="nextRound()">'+(cfg.nextLabel||(idx+1>=cfg.questions.length?'عرض النتيجة':'التالي'))+'</button>';
 app.innerHTML=h;
 if(cfg.stageMount)cfg.stageMount();
 window._round={cfg:cfg,idx:idx,state:state,wrong:wrong,Q:Q};
}
window.answerOpt=function(btn){
 var R=window._round;if(!R||btn.disabled)return;
 var picked=parseInt(btn.dataset.i,10),ok=picked===R.Q.c;
 var opts=document.querySelectorAll('.opt');
 opts.forEach(function(o){o.disabled=true;
  var oi=parseInt(o.dataset.i,10);
  if(oi===R.Q.c)o.classList.add('correct');
  else if(oi===picked)o.classList.add('wrong');
  else o.classList.add('dim');});
 if(ok){sfx.ok();R.state.streak++;var gain=R.state.lives!==null?(10+Math.min(R.state.streak*2,10)):1;R.state.score+=gain;}
 else{sfx.bad();R.state.streak=0;if(R.state.lives!==null)R.state.lives--;
  R.wrong.push({q:R.Q.q,a:R.Q.o[R.Q.c],y:R.Q.o[picked]});}
 var ex=document.getElementById('exBox');
 if(R.Q.e)ex.innerHTML='<div class="explain">💡 '+R.Q.e+'</div>';
 document.getElementById('nextBtn').style.display='block';
 window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
};
window.nextRound=function(){var R=window._round;sfx.click();
 if(viewer){viewer.dispose();viewer=null;}
 runRound(R.cfg,R.idx+1,R.state,R.wrong);};

/* ---------- اختبر نفسك ---------- */
function quizList(){
 var h=topbar('اختبر نفسك','علوم الصف الثاني الإعدادي • الترم الأول','sfx.click();go(home)');
 QUIZ_UNITS.forEach(function(u){
  var best=store['best_'+u.id],stars=best?Math.round(best/100*3):0;
  h+='<div class="list-item" onclick="sfx.click();go(function(){startQuiz(\''+u.id+'\')})">'
  +'<div class="fi">'+u.icon+'</div><div><h3>'+u.title+'</h3><div class="sub">'
  +(best!=null?'<span class="stars">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</span> أفضل نتيجة: '+best+'%':'لم تُختبر بعد • '+u.questions.length+' أسئلة')
  +'</div></div><div class="chev">‹</div></div>';});
 app.innerHTML=h;
}
function startQuiz(uid){
 var u=QUIZ_UNITS.filter(function(x){return x.id===uid;})[0];
 var qs=shuffle(u.questions.slice());
 runRound({title:u.title,questions:qs,lives:null,
  back:'sfx.click();go(quizList)',
  onEnd:function(state,wrong){
   var pct=Math.round(state.score/u.questions.length*100);
   var prev=store['best_'+u.id]||0;if(pct>prev){store['best_'+u.id]=pct;save();}
   var stars=Math.round(pct/100*3);
   var v=pct>=90?'ممتاز! أنت نجم 🌟':pct>=70?'أحسنت! مستوى قوي 💪':pct>=50?'كويس، راجع أخطاءك وحاول تاني 📖':'محتاج مراجعة، جرب تاني بعد المذاكرة 💪';
   var h=topbar(u.title,'انتهى الاختبار','sfx.click();go(quizList)')
   +'<div class="score-big">'+pct+'%</div><div class="score-label">'+state.score+' من '+u.questions.length+' إجابة صحيحة</div>'
   +'<div class="verdict"><span class="stars">'+'★'.repeat(stars)+'☆'.repeat(3-stars)+'</span><br>'+v+'</div>'
   +'<button class="btn" onclick="sfx.click();go(function(){startQuiz(\''+u.id+'\')})">🔄 إعادة الاختبار</button>'
   +'<button class="btn ghost" onclick="sfx.click();go(quizList)">كل الاختبارات</button>';
   if(wrong.length){h+='<div class="info-card" style="margin-top:14px"><h3>راجع أخطاءك ('+wrong.length+')</h3>';
    wrong.forEach(function(w){h+='<div class="review-q"><div class="q">'+w.q+'</div>'
     +'<div class="y">إجابتك: '+w.y+'</div><div class="a">الصحيح: '+w.a+'</div></div>';});
    h+='</div>';}
   app.innerHTML=h;
   if(pct>=70)sfx.win();else sfx.bad();
  }});
}

/* ---------- لعبة تحدي الجزيئات ---------- */
function gameScreen(){
 var h=topbar('تحدي الجزيئات','خمّن اسم الجزيء من شكله • عندك 3 قلوب','sfx.click();go(home)')
 +'<div class="hero"><div class="big">🎮</div><h2>جاهز؟</h2>'
 +'<p>هيظهر قدامك جزيء حقيقي بيلف في الفراغ... بص كويس على الألوان والأشكال وعدد الذرات، واختار اسمه الصح. كل إجابة صح = 10 نقاط، وكل سلسلة إجابات متتالية تزود نقاطك. غلطة = قلب أقل!</p></div>'
 +'<button class="btn" onclick="sfx.click();startGame()">▶ ابدأ التحدي</button>'
 +(store.gameBest?'<p class="footer-note">رقمك القياسي: '+store.gameBest+' نقطة</p>':'');
 app.innerHTML=h;
}
window.startGame=function(){
 var pool=shuffle(MOLECULES.slice());
 var qs=pool.map(function(m){
  var others=shuffle(MOLECULES.filter(function(x){return x.id!==m.id;})).slice(0,3);
  var opts=shuffle([m.name].concat(others.map(function(x){return x.name;})));
  return {q:'ما اسم هذا الجزيء؟',o:opts,c:opts.indexOf(m.name),
   e:'هذا جزيء '+m.name+' ('+m.formula+'): '+m.desc,mol:m};
 });
 var idx=0;
 var gameState={score:0,lives:3,streak:0};
 var gameWrong=[];
 function playOne(){
  var Q=qs[idx];
  runRound({title:'تحدي الجزيئات',questions:[Q],lives:3,
   stageHtml:'<div class="stage" id="stage" style="margin-bottom:14px"><div class="badge">؟</div><div class="hint">اسحب للتدوير وافحص الجزيء من كل الجهات</div></div>',
   stageMount:function(){var st=document.getElementById('stage');
    if(viewer)viewer.dispose();
    if(!window.makeViewer)return;
    viewer=makeViewer(st,{dist:5});viewer.setModel(buildMolecule(Q.mol));},
   back:'sfx.click();go(gameScreen)',nextLabel:'التالي',
   onEnd:function(state){
    idx++;
    if(state.lives<=0||idx>=qs.length){showGameOver(state);}
    else playOne();
   }},0,gameState,gameWrong);
 }
 function showGameOver(st){
  if(viewer){viewer.dispose();viewer=null;}
  var best=store.gameBest||0,isNew=st.score>best;
  if(isNew){store.gameBest=st.score;save();}
  var h=topbar('تحدي الجزيئات','انتهت الجولة','sfx.click();go(gameScreen)')
  +'<div class="score-big">'+st.score+'</div><div class="score-label">نقطة • وصلت للجزيء '+idx+' من '+qs.length+'</div>'
  +'<div class="verdict">'+(isNew?'🏆 رقم قياسي جديد!':st.score>=80?'مذهل! عينك بقت خبيرة 🧪':st.score>=40?'أداء جميل، جرب تاني توصل 100 💪':'راجع الجزيئات من قسم الاستكشاف وارجع تاني 📖')+'</div>'
  +'<button class="btn" onclick="sfx.click();startGame()">🔄 العب تاني</button>'
  +'<button class="btn ghost" onclick="sfx.click();go(molList)">استكشف الجزيئات</button>';
  if(gameWrong.length){h+='<div class="info-card" style="margin-top:14px"><h3>اللي فاتك ('+gameWrong.length+')</h3>';
   gameWrong.forEach(function(w){h+='<div class="review-q"><div class="q">'+w.a+'</div><div class="y">اخترت: '+w.y+'</div></div>';});
   h+='</div>';}
  app.innerHTML=h;
  if(isNew||st.score>=80)sfx.win();else sfx.bad();
 }
 window._lastWrongCount=0;
 playOne();
};

window.sfx=sfx;
/* ---------- تشغيل ---------- */
go(home);
})();
