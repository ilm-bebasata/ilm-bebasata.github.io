/* ============ الدرس: مقدمة → تمارين → قصة → كويز ============ */
var LES={story:null, ex:[], qi:0, correct:0, wrong:[], phase:"ex"};

function lessonOf(id){
  var s=STORIES.filter(function(x){return x.id===id;})[0];
  return (s && s.lesson) ? s.lesson : null;
}
/* البداية: من كارت القصة */
function openStory(id){
  var st=STORIES.filter(function(x){return x.id===id;})[0];
  if(!st) return;
  var les=lessonOf(id);
  if(les){ LES.story=st; renderIntro(les); go("s-intro"); }
  else { startStory(id); }
}
function startStory(id){
  R.story=STORIES.filter(function(s){return s.id===id;})[0];
  R.ch=Math.min(S.pos[id]||0,R.story.chapters.length-1);
  R.showAr=false; R.rate=1; R.playing=false;
  renderChapter(); go("s-read");
}

/* ---------- 1) مقدمة الدرس ---------- */
function renderIntro(les){
  var st=LES.story;
  var words=Object.keys(st.gloss).filter(function(w){
    return st.key.some(function(k){return k.w===w;});
  });
  var listHtml="";
  st.key.forEach(function(k){
    var syn=(les.synonyms && les.synonyms[k.w]) ? les.synonyms[k.w] : [];
    listHtml+='<div class="card rowcard vrow">'+
      '<div style="flex:1;min-width:0"><div class="en">'+k.w+'</div>'+
      '<div class="ar">'+k.ar+(syn.length?' · <span class="syn">مرادفات: '+syn.join(' / ')+'</span>':'')+'</div></div>'+
      '<button class="spk" onclick="speak(\''+k.w+'\',\'en-US\',0.8)">🔊</button></div>';
  });
  var gHtml="";
  (les.grammar||[]).forEach(function(g){
    gHtml+='<div class="card gram"><div class="gt">'+g.t+'</div><div class="gb">'+g.b+'</div></div>';
  });
  document.getElementById("introTitle").textContent=st.titleAr;
  var hasEx = !!(les.ex && les.ex.length);
  document.getElementById("introBody").innerHTML=
    (hasEx ? '<div class="lessonstep">الخطوة 1 من 3 · قبل القصة</div>' : '<div class="lessonstep">قبل القصة</div>')+
    '<div class="sec-title" style="margin-top:6px">كلمات الدرس</div>'+listHtml+
    '<div class="sec-title">قواعد الدرس</div>'+gHtml+
    (hasEx ? '<div class="chapnav" style="padding:16px 0 4px"><button class="primary" id="startEx">ابدأ التمارين ›</button></div>' : '');
  var exBtn=document.getElementById("startEx");
  if(exBtn){ exBtn.onclick=function(){startExercises(les.ex,"ex");}; }
}

/* ---------- 2) محرك التمارين ---------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function startExercises(items,phase){
  LES.ex=items.slice(); LES.qi=0; LES.correct=0; LES.wrong=[]; LES.phase=phase;
  go(phase==="ex"?"s-ex":"s-quiz");
  renderExercise();
}
function exBar(){
  var n=LES.ex.length, i=LES.qi;
  return '<div class="exbar"><i style="width:'+Math.round(i/n*100)+'%"></i></div>'+
         '<div class="exmeta"><span><bdi dir="ltr">'+(i+1)+' / '+n+'</bdi></span><span>✓ '+LES.correct+'</span></div>';
}
function renderExercise(){
  if(LES.qi>=LES.ex.length){ finishExercises(); return; }
  var it=LES.ex[LES.qi], box=document.getElementById(LES.phase==="ex"?"exArea":"quizArea");
  var head=exBar();
  if(it.type==="mcq"||it.type==="fill"){
    var q=it.q||"";
    var opts=it.options.map(function(o,i){return '<button class="opt" data-i="'+i+'">'+o+'</button>';}).join('');
    box.innerHTML=head+'<div class="qtext">'+q+'</div><div class="opts">'+opts+'</div><div class="fb" id="fb"></div>'+
      '<button class="checkbtn" id="checkMcq" disabled>تحقق</button>';
    var picked=null;
    box.querySelectorAll(".opt").forEach(function(b){
      b.onclick=function(){
        if(b.disabled) return;
        box.querySelectorAll(".opt").forEach(function(x){x.classList.remove("sel");});
        b.classList.add("sel"); picked=+b.dataset.i;
        var cb=box.querySelector("#checkMcq"); if(cb) cb.disabled=false;
      };
    });
    var cb0=box.querySelector("#checkMcq");
    if(cb0){ cb0.onclick=function(){ if(picked===null) return; answerMcq(it, picked, box); }; }
  } else if(it.type==="match"){
    var left=it.pairs.map(function(p,i){return '<button class="mleft" data-i="'+i+'">'+p[0]+'</button>';}).join('');
    var rights=shuffle(it.pairs.map(function(p,i){return {t:p[1],i:i};}));
    var right=rights.map(function(r){return '<button class="mright" data-i="'+r.i+'">'+r.t+'</button>';}).join('');
    box.innerHTML=head+'<div class="qtext">وصّل الكلمة بمعناها</div><div class="match"><div class="mcol">'+left+'</div><div class="mcol">'+right+'</div></div><div class="fb" id="fb"></div>';
    var sel=null, done=0;
    box.querySelectorAll(".mleft").forEach(function(b){
      b.onclick=function(){ box.querySelectorAll(".mleft").forEach(function(x){x.classList.remove("sel");}); b.classList.add("sel"); sel=b; speak(b.textContent,"en-US",0.85); };
    });
    box.querySelectorAll(".mright").forEach(function(b){
      b.onclick=function(){
        if(!sel) return;
        if(sel.dataset.i===b.dataset.i){
          sel.classList.add("ok"); b.classList.add("ok"); sel.disabled=true; b.disabled=true; sel=null; done++;
          if(done>=it.pairs.length){ LES.correct++; setTimeout(nextExercise,600); }
        } else {
          b.classList.add("bad"); setTimeout(function(){b.classList.remove("bad");},600);
          LES.wrong.push({word:it.pairs[+sel.dataset.i][0], why:"توصيل غلط"});
          srsMark(it.pairs[+sel.dataset.i][0]);
        }
      };
    });
  } else if(it.type==="order"){
    var words=shuffle(it.words.slice());
    var chips=words.map(function(w,i){return '<button class="chip2" data-w="'+w+'">'+w+'</button>';}).join('');
    box.innerHTML=head+'<div class="qtext">رتّب الكلمات جملة صحيحة</div><div class="line" id="line"></div><div class="chips">'+chips+'</div><div class="fb" id="fb"></div>'+
      '<button class="checkbtn" id="checkOrder">تحقق</button>';
    var picked=[];
    box.querySelectorAll(".chip2").forEach(function(b){
      b.onclick=function(){ if(b.disabled)return; picked.push(b.dataset.w); b.disabled=true; b.classList.add("used");
        box.querySelector("#line").textContent=picked.join(" "); };
    });
    box.querySelector("#checkOrder").onclick=function(){
      var ans=picked.join(" ").replace(/\s+/g," ").trim();
      var ok=(ans.toLowerCase()===it.answer.toLowerCase().replace(/\s+/g," ").trim());
      feedback(ok, it.why||"", box);
      if(ok){LES.correct++;} else {LES.wrong.push({word:it.answer, why:"ترتيب الجملة"});}
      continueBtn(box);
    };
  }
}
function answerMcq(it, i, box){
  var ok=(i===it.answer);
  box.querySelectorAll(".opt").forEach(function(b){ b.disabled=true; b.classList.remove("sel"); });
  box.querySelectorAll(".opt")[i].classList.add(ok?"ok":"bad");
  if(!ok) box.querySelectorAll(".opt")[it.answer].classList.add("ok");
  if(it.say) speak(it.say,"en-US",0.85);
  if(ok){ LES.correct++; } else { LES.wrong.push({word:it.word||it.q, why:it.why||""}); if(it.word)srsMark(it.word); }
  feedback(ok, it.why||"", box);
  continueBtn(box);
}
/* زرار «تحقق» بيتحول «كمّل» بعد الإجابة — مفيش تقدّم أوتوماتيك */
function continueBtn(box){
  var b=(box||document).querySelector("#checkMcq")||(box||document).querySelector("#checkOrder");
  if(!b) return;
  b.disabled=false;
  b.textContent="كمّل ›";
  b.onclick=nextExercise;
}
function feedback(ok, why, box){
  try{ if(window.CELEBRATE){ ok?CELEBRATE.correct():CELEBRATE.wrong(); } }catch(e){}
  var f=(box||document).querySelector("#fb"); if(!f)return;
  f.className="fb on "+(ok?"good":"bad");
  f.style.padding="12px 14px";
  f.style.borderRadius="14px";
  f.style.height="auto";
  f.style.overflow="visible";
  f.innerHTML=(ok?"✓ صح. ":"✗ مش صح. ")+(why||"");
}
function nextExercise(){ LES.qi++; renderExercise(); }
function finishExercises(){
  /* البوب-أب مش يغطّي شاشة الأونبوردنغ ولا شاشة النتيجة */
  var onbOn = false;
  try { onbOn = !!(window.HKONB && HKONB.active && HKONB.active()); } catch (e) {}
  if(LES.phase==="ex"){
    /* الـXP يتسجل في المسار بصمت — مفيش بوب-أب على شاشات الدرس */
    go("s-read"); startStory(LES.story.id); return;
  }
  /* كويز النهاية: النتيجة نفسها فيها الأرقام — نقفل أي بوب-أب مفتوح قبل ما نعرضها */
  try {
    var _ce = document.querySelectorAll('.hk-ce, .hk-ce-wrap');
    for (var _i = 0; _i < _ce.length; _i++) { if (_ce[_i].parentNode) { _ce[_i].parentNode.removeChild(_ce[_i]); } }
  } catch (e) {}
  /* خلّص القصة = قرأ الفصول + خلّص الكويز.
     قبل كده العلامة كانت بتتكتب في onChapterFinished() بس، والفصل الأخير مش بيوصلها
     (مكان زرار «الفصل اللي بعده» بيقف مكانه «كويز القصة»)، فالقصة مكانتش بتتعلّم
     إنها خلصت: «قصص خلصتها» تفضل 0 والمسار يفضل واقف على نفس القصة. */
  try {
    if (window.S && LES.story && LES.story.id) {
      S.read[LES.story.id] = true;
      S.pos[LES.story.id] = LES.story.chapters ? LES.story.chapters.length : (S.pos[LES.story.id] || 0);
      if (typeof save === "function") { save(); }
      if (typeof renderHome === "function") { renderHome(); }
    }
  } catch (e) {}
  // نتيجة الكويز
  var total=LES.ex.length;
  document.getElementById("resultArea").innerHTML=
    '<div class="lessonstep">الخطوة 3 من 3 · نتيجة الدرس</div>'+
    '<div class="card result"><div class="rnum">'+LES.correct+' / '+total+'</div>'+
    '<div class="rtxt">'+(LES.correct===total?"ممتاز! كل الإجابات صح.":(LES.correct>=total*0.7?"كويس جدًا، شوية مراجعة وتوصل.":"محتاج مراجعة تانية، الكلمات الصعبة اتضافت لمكتبتك."))+'</div></div>'+
    (LES.wrong.length?'<div class="sec-title">الأخطاء</div>'+LES.wrong.map(function(w){return '<div class="card rowcard"><div style="flex:1"><div class="en">'+w.word+'</div><div class="ar">'+(w.why||"")+'</div></div></div>';}).join(""):"")+
    '<div class="chapnav" style="padding:16px 0"><button class="primary" onclick="go(\'s-levels\')">رجوع للرئيسية</button><button onclick="startCards()">راجع كلماتك</button></div>';
  go("s-result");
}
/* ---------- 3) الكويز آخر القصة ---------- */
function startQuiz(){
  var les=lessonOf(R.story.id);
  if(!les){ go("s-levels"); return; }
  /* كويز القصة لو موجود، وإلا تمارين الدرس — مش نرجع لشاشة المستويات ونسيب المستخدم في نص الطريق */
  if(les.quiz && les.quiz.length){ startExercises(les.quiz,"quiz"); return; }
  /* من غير كويز: نعمل التمارين بطور "quiz" عشان تنتهي بشاشة النتيجة، مش ترجع للقصة تاني */
  if(les.ex && les.ex.length){ startExercises(les.ex,"quiz"); return; }
  go("s-levels");
}
/* ---------- SRS بسيط ---------- */
function srsMark(word){
  var k=norm(word);
  S.review=S.review||{};
  S.review[k]=(S.review[k]||0)+1;
  if(!S.words[k]){
    var st=LES.story, ar=(st&&st.gloss[k])||"";
    S.words[k]={en:word, ar:ar, story:st?st.id:"", ctx:"", ts:Date.now()};
  }
  save();
}
