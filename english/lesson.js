/* ============ الدرس: مقدمة → تمارين → قصة → كويز ============ */
var LES={story:null, ex:[], qi:0, correct:0, wrong:[], phase:"ex"};

/* تقدّم خطوات المسار لكل قصة: 0 مفيش · 1 الكلمات · 2 القصة · 3 اختبار الكلمات · 4 الفهم */
function hkStepMark(id,n){
  try{
    if(!id) return;
    S.step=S.step||{};
    if((S.step[id]||0)<n){ S.step[id]=n; if(typeof save==='function') save(); }
    if(typeof renderPath==='function') renderPath();
  }catch(e){}
}
function hkStepOf(id){
  try{ if(S.read&&S.read[id]) return 4; return (S.step&&S.step[id])||0; }catch(e){ return 0; }
}

function lessonOf(id){
  var s=STORIES.filter(function(x){return x.id===id;})[0];
  return (s && s.lesson) ? s.lesson : null;
}
/* البداية: من كارت القصة */
function openStory(id){
  var st=STORIES.filter(function(x){return x.id===id;})[0];
  if(!st) return;
  var les=lessonOf(id);
  /* لو القصة ليها موضع محفوظ، ندخل القارئ على طول من الموضع ده
     بدل ما نعيد مقدمة الدرس كل مرة (كانت بتخلي المستخدم يفتح القصة مرتين). */
  var hasPos=false;
  try{
    var rp=JSON.parse(localStorage.getItem("hk_rpos_v1")||"{}")[id];
    if(rp && Object.keys(rp).length) hasPos=true;
  }catch(e){}
  try{ if(window.S && S.pos && S.pos[id]>0) hasPos=true; }catch(e){}
  if(les && !hasPos){ LES.story=st; renderIntro(les); go("s-intro"); }
  else { if(les) LES.story=st; startStory(id); }
}
function startStory(id){
  /* نفس الـid ممكن يتكرر: نسخة ميتا من غير فصول ونسخة فيها الفصول.
     نختار اللي فيها فصول فعلًا، ولو مفيش نخرج بهدوء بدل ما نكسر الشاشة. */
  var _cand=STORIES.filter(function(s){return s && s.id===id;});
  var _pick=null, _i;
  for(_i=0;_i<_cand.length;_i++){
    if(_cand[_i].chapters && _cand[_i].chapters.length){ _pick=_cand[_i]; break; }
  }
  if(!_pick){ _pick=_cand[0]; }
  R.story=_pick;
  if(!R.story || !R.story.chapters || !R.story.chapters.length){ return; }
  R.ch=Math.min(S.pos[id]||0,R.story.chapters.length-1);
  R.showAr=false; R.rate=1; R.playing=false;
  renderChapter(); go("s-read");
}

/* ---------- 1) مقدمة الدرس ---------- */
/* عزل الاتجاه: أي مقطع لاتيني جوّه سطر عربي بيتلف حواليه ويقلب الأقواس
   والترتيب. بنلفّه في <bdi dir="ltr"> عشان يفضل مكانه زي ما هو مكتوب. */
function hkIsoLatin(str){
  var t=String(str==null?"":str);
  /* الأقواس والفاصلة كانت بتتشال مع الكلمة الإنجليزية فبتتلخبط في العربي —
     بنعزل حروف/أرقام إنجليزي بس، والعلامات تفضل في سياق العربي. */
  return t.replace(/[A-Za-z0-9][A-Za-z0-9'\u2019.\- ]*[A-Za-z0-9]|[A-Za-z0-9]/g,function(m){return '<bdi dir="ltr">'+m+'</bdi>';});
}

/* النص المخلوط عربي/إنجليزي: أي مصطلح إنجليزي بيطلع في سطر لوحده باتجاهه،
   والعربي (بأقواسه وعلاماته) بيفضل في سطر عربي نضيف — من غير أي قلب. */
function hkEscT(x){
  return String(x==null?"":x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}
function hkSegText(x){
  /* العربي يفضل جملة واحدة زي ما اتكتبت، والمصطلح الإنجليزي القصير
     (s · he/she/it · every morning) يفضل جوّه الجملة بـisolate.
     الجملة الإنجليزية الكاملة (أو اللي بين علامتي تنصيص) تنزل سطر لوحدها تحت. */
  var t=String(x==null?"":x);
  var re=/[A-Za-z0-9][A-Za-z0-9'\u2019\-\/, ]*[A-Za-z0-9.]|[A-Za-z0-9]/g;
  var parts=[], blocks=[], last=0, m;
  function isQuoted(s,i,len){
    var a=s.slice(Math.max(0,i-2),i), b=s.slice(i+len,i+len+2);
    return /[\u00ab"]\s*$/.test(a) || /^\s*[\u00bb"]/.test(b);
  }
  while((m=re.exec(t))!==null){
    var run=m[0].trim();
    var before=t.slice(last,m.index);
    var words=(run.match(/[A-Za-z]{2,}/g)||[]).length;
    var block = isQuoted(t,m.index,m[0].length) || words>=5;
    if(block){
      before=before.replace(/[\u00ab"]\s*$/,'');
      parts.push(before);
      blocks.push(run);
      last=m.index+m[0].length;
      var after=t.slice(last);
      var mm=/^\s*[\u00bb"]?\s*\.?/.exec(after);
      if(mm && mm[0]){ last+=mm[0].length; }
    }else{
      parts.push(before);
      parts.push('\u0001'+run+'\u0001');
      last=m.index+m[0].length;
    }
  }
  parts.push(t.slice(last));
  var body='';
  parts.forEach(function(p){
    if(p.indexOf('\u0001')>=0){
      p.split('\u0001').forEach(function(q,i){
        body += (i%2===1) ? '<span class="hkg-en" dir="ltr">'+hkEscT(q)+'</span>' : hkEscT(q);
      });
    }else{ body+=hkEscT(p); }
  });
  body=body.replace(/\s{2,}/g,' ').replace(/\s+([\u060c.:;\u061b])/g,'$1').trim();
  var out='';
  if(body){ out+='<div class="hkg-line hkg-ar">'+body+'</div>'; }
  blocks.forEach(function(e){
    out+='<div class="hkg-line hkg-en hkg-en-block" dir="ltr">'+hkEscT(e)+'</div>';
  });
  return out;
}
function renderIntro(les){
  var st=LES.story;
  /* دروس مستوردة قديمة ممكن يكون ناقصها gloss/key/grammar — من غير الحمايات دي
     كانت بترمي استثناء، والكارت كان يسكت وميفتحش حاجة. */
  if(st){ st.gloss=st.gloss||{}; st.key=st.key||[]; }
  les=les||{}; les.grammar=les.grammar||[]; les.ex=les.ex||[];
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
    gHtml+='<div class="card gram"><div class="gt">'+hkSegText(g.t)+'</div><div class="gb">'+hkSegText(g.b)+'</div></div>';
  });
  document.getElementById("introTitle").textContent=st.titleAr;
  /* درس مستورد بنص مكسور: نقولها للطالب قبل ما يذاكر */
  try{
    var oldW=document.getElementById("hkImpWarn"); if(oldW) oldW.parentNode.removeChild(oldW);
    if(st.needsReimport){
      var wd=document.createElement("div");
      wd.id="hkImpWarn"; wd.className="card";
      wd.style.cssText="border-color:#ffb4a2;color:#ffb4a2;margin:0 0 10px";
      wd.textContent="النص المستورد من الملف ده فيه جُمل مقطوعة — ارفع الملف تاني من «ارفع كتاب» عشان الدرس يتصلح.";
      var ib=document.getElementById("introBody"); if(ib&&ib.parentNode) ib.parentNode.insertBefore(wd, ib);
    }
  }catch(e){}
  var hasEx = !!(les.ex && les.ex.length);
  /* زر واحد دايماً: بعد المفردات والقواعد ندخل القصة (الاختبار بقى بعد القصة) */
  document.getElementById("introBody").innerHTML=
    (hasEx ? '<div class="lessonstep">الخطوة 1 من 3 · قبل القصة</div>' : '<div class="lessonstep">قبل القصة</div>')+
    '<div class="sec-title" style="margin-top:6px">كلمات الدرس</div>'+listHtml+
    '<div class="sec-title">قواعد الدرس</div>'+gHtml+
    '<div class="chapnav" style="padding:16px 0 4px"><button class="primary" id="startEx">'+(hasEx?"ابدأ القصة ›":"ابدأ القراءة ›")+'</button></div>';
  var exBtn=document.getElementById("startEx");
  if(exBtn){ exBtn.onclick=function(){ hkStepMark(st.id,1); startStory(st.id); }; }
}

/* ---------- 2) محرك التمارين ---------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function startExercises(items,phase){
  LES.ex=items.slice(); LES.qi=0; LES.correct=0; LES.wrong=[]; LES.phase=phase;
  /* اسم الشاشة زي ما هو في التدفق: «تمارين الدرس» ثم «كويز القصة» */
  try{
    var xt=document.getElementById("exTitle");
    if(xt){ xt.textContent = (phase==="quiz") ? "كويز القصة" : "تمارين الدرس"; }
  }catch(e){}
  /* المقام = عدد الأسئلة اللي اتعرضت فعلاً، مش عدد الضغطات */
  LES.phaseTotal=LES.ex.length; LES.counted=false;
  /* مجموع الدرس كله (تمارين + كويز): الأخطاء والدقة بتتحسب على الاتنين،
     مش على الكويز بس — قبل كده 2 غلط في التمارين كانوا بيختفوا. */
  if(phase==="ex" && !(typeof HKREV!=="undefined" && HKREV && HKREV.on)) LES.all={correct:0,total:0,wrong:[]};
  go(phase==="ex"?"s-ex":"s-quiz");
  renderExercise();
}
/* ---------- جولة إعادة الأسئلة الغلط ---------- */
var HKREV={on:false,total:0};
function hkReviewWrong(){
  var items=(LES.wrong||[]).map(function(w){ return w.ex; }).filter(Boolean);
  if(!items.length) return;
  HKREV.on=true; HKREV.total=items.length;
  /* نحفظ نتيجة الدرس الأصلية عشان نرجع لها بعد الجولة */
  HKREV.saved={ex:LES.ex, correct:LES.correct, wrong:LES.wrong};
  LES.ex=items; LES.qi=0; LES.correct=0; LES.wrong=[];
  LES.phase="ex";
  try{ renderExercise(); }catch(e){}
  go("s-ex");
  hkReviewBadge();
}
function hkReviewBadge(){
  if(!HKREV.on) return;
  var box=document.getElementById('exArea');
  if(!box) return;
  var old=box.querySelector('.hkrevbadge');
  if(old) old.parentNode.removeChild(old);
  var d=document.createElement('div');
  d.className='hkrevbadge';
  d.textContent='خطأ سابق';
  box.insertBefore(d, box.firstChild);
}
document.addEventListener('click', function(){ if(HKREV.on) setTimeout(hkReviewBadge, 60); }, true);
function exBar(){
  var n=LES.ex.length, i=LES.qi;
  return '<div class="exbar"><i style="width:'+Math.round(i/n*100)+'%"></i></div>'+
         '<div class="exmeta"><span><bdi dir="ltr">'+(i+1)+' / '+n+'</bdi></span><span>✓ '+LES.correct+'</span></div>';
}
function renderExercise(){
  if(LES.qi>=LES.ex.length){ finishExercises(); return; }
  var it=LES.ex[LES.qi], box=document.getElementById(LES.phase==="ex"?"exArea":"quizArea");
  var head=exBar();
  if(it.type==="mcq"||it.type==="fill"||it.type==="choice"){
    var q=it.q||"";
    /* تمارين القصص بتستخدم type:"choice" والإجابة فيها نص الخيار مش رقمه —
       قبل كده النوع ده مكانش بيتعرض خالص (شاشة فاضية ونتيجة غلط). */
    if(typeof it.answer!=="number" && it.options){ it.answer=it.options.indexOf(it.answer); }
    /* خلط الخيارات: الإجابة الصح كانت أول خيار في 62% من الأسئلة */
    if(it.options && !it.__shuffled){
      var order=it.options.map(function(o,i){return i;});
      for(var si2=order.length-1;si2>0;si2--){var sj=Math.floor(Math.random()*(si2+1));var tmp=order[si2];order[si2]=order[sj];order[sj]=tmp;}
      it.options=order.map(function(i){return it.options[i];});
      it.answer=order.indexOf(it.answer);
      it.__shuffled=1;
    }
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
  } else if(it.type==="open"){
    /* سؤال مفتوح: إجابة الطالب بتتحفظ، وبتتقارن بالنموذجية بكلمات المحتوى،
       وبياخد تقييم (صح / قريب / راجع) ويدخل في العد. */
    var saved=(it.userText||"");
    box.innerHTML=head+'<div class="qtext">'+(it.q||"")+'</div>'+
      '<textarea id="openIn" rows="3" style="width:100%;margin:8px 0;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;font:inherit">'+saved.replace(/</g,'&lt;')+'</textarea>'+
      '<div class="fb" id="fb"></div>'+
      '<button class="checkbtn" id="openCheck">تحقق</button>';
    var ta=box.querySelector('#openIn');
    if(ta){ ta.addEventListener('input',function(){ it.userText=ta.value; }); }
    var ob=box.querySelector('#openCheck');
    ob.onclick=function(){
      var txt=(ta&&ta.value)||"";
      it.userText=txt;
      function words(x){
        var stop={the:1,a:1,an:1,and:1,or:1,but:1,to:1,of:1,in:1,on:1,at:1,by:1,for:1,with:1,from:1,as:1,is:1,are:1,was:1,were:1,be:1,been:1,it:1,its:1,this:1,that:1,he:1,she:1,they:1,we:1,you:1,i:1,his:1,her:1,their:1,our:1,my:1,not:1,no:1,so:1,if:1,when:1,what:1,which:1,who:1,how:1,why:1,because:1,had:1,has:1,have:1,did:1,do:1,does:1,would:1,could:1,should:1,will:1,can:1,may:1,might:1,there:1,then:1,than:1,them:1,him:1,us:1,me:1,about:1,into:1,out:1,up:1,down:1,over:1,after:1,before:1,more:1,most:1,one:1,two:1};
        return String(x||"").toLowerCase().replace(/[^a-z\s']/g," ").split(/\s+/).filter(function(w){ return w && w.length>2 && !stop[w]; });
      }
      var mine=words(txt), model=words(it.answer||"");
      var hit=0;
      mine.forEach(function(w){ if(model.indexOf(w)>=0) hit++; });
      var ratio=model.length? (hit/model.length) : 0;
      var verdict = !mine.length ? "راجع" : (ratio>=0.6 ? "صح" : (ratio>=0.3 ? "قريب" : "راجع"));
      var fb=box.querySelector('#fb');
      fb.className='fb on '+(verdict==="راجع"?"bad":"good");
      fb.style.padding='12px 14px'; fb.style.borderRadius='14px';
      fb.textContent=verdict+" · الإجابة النموذجية: "+(it.answer||"")+" (تشابه "+Math.round(ratio*100)+"%)";
      try{ LES.all=LES.all||{correct:0,total:0,wrong:[]}; LES.all.total++; }catch(e){}
      if(verdict!=="راجع"){ LES.correct++; try{ LES.all.correct++; }catch(e){} }
      else { LES.wrong.push({word:(it.answer||'').slice(0,60), why:'إجابة مفتوحة · تشابه '+Math.round(ratio*100)+'%', ex:it, q:it.q||'', given:txt, correct:it.answer||''}); }
      ob.textContent='كمّل ›';
      ob.onclick=nextExercise;
      if(ta) ta.disabled=false;
    };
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
          var pr=it.pairs[+sel.dataset.i];
          sel.classList.add("ok"); b.classList.add("ok"); sel.disabled=true; b.disabled=true; sel=null; done++;
          /* كان بيعرض «2 من 4» جنب عدّاد الأسئلة «3 / 4» — رقمين مختلفين جنب بعض.
             عدّاد الأسئلة في الشريط فوق كفاية. */
          feedback(true, pr[0]+" = "+pr[1], box);
          if(done>=it.pairs.length){ LES.correct++; try{ LES.all=LES.all||{correct:0,total:0,wrong:[]}; LES.all.total++; LES.all.correct++; }catch(e){} setTimeout(nextExercise,600); }
        } else {
          var pr2=it.pairs[+sel.dataset.i];
          b.classList.add("bad"); setTimeout(function(){b.classList.remove("bad");},600);
          feedback(false, pr2[0]+" = "+pr2[1], box);
          LES.wrong.push({word:pr2[0], why:"توصيل غلط", ex:it, q:"وصّل الكلمة بمعناها", given:pr2[0], correct:pr2[0]+" = "+pr2[1]});
          srsMark(pr2[0]);
        }
      };
    });
  } else if(it.type==="order"){
    /* الكلمات بتتاخد من الإجابة نفسها: أي نقص/زيادة في it.words بيخلّي السؤال
       مستحيل يتحل (كان «on» ناقصة في قصة cat). الإجابة هي المصدر الوحيد. */
    var src=(typeof it.answer==="string"&&it.answer.trim())?it.answer.trim().split(/\s+/):(it.words||[]).slice();
    var words=shuffle(src.slice());
    /* الشيب بيوري كلمة نضيفة من غير علامات ترقيم أو علامات تنصيص، والقيمة
       اللي بتتحسب (data-w) هي الكلمة الأصلية زي ما هي — الجملة نفسها ما بتتلمسش. */
    function chipAttr(x){return String(x).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');}
    function chipLabel(x){
      var t=String(x).replace(/^[\s"'\u2018\u2019\u201c\u201d.,!?;:()\[\]\u2026-]+/,'').replace(/[\s"'\u2018\u2019\u201c\u201d.,!?;:()\[\]\u2026-]+$/,'');
      return t||String(x);
    }
    var chips=words.map(function(w){return '<button class="chip2" data-w="'+chipAttr(w)+'">'+chipAttr(chipLabel(w))+'</button>';}).join('');
    box.innerHTML=head+'<div class="qtext">رتّب الكلمات جملة صحيحة</div><div class="line" id="line"></div><div class="chips">'+chips+'</div><div class="fb" id="fb"></div>'+
      '<button class="checkbtn" id="checkOrder">تحقق</button>';
    var picked=[];
    box.querySelectorAll(".chip2").forEach(function(b){
      b.onclick=function(){ if(b.disabled)return; picked.push(b.dataset.w); b.disabled=true; b.classList.add("used");
        box.querySelector("#line").textContent=picked.join(" "); };
    });
    box.querySelector("#checkOrder").onclick=function(){
      /* مقارنة متسامحة: مسافات زيادة، حروف كبيرة/صغيرة، وعلامات ترقيم —
         الطالب اللي رتّب الجملة صح مش المفروض يتغلّط بسبب فاصلة أو نقطة. */
      function normOrd(x){return String(x||"").toLowerCase().replace(/[.,!?;:"'\u2019\u2018\u201c\u201d()\[\]]/g," ").replace(/\s+/g," ").trim();}
      var ans=normOrd(picked.join(" "));
      var ok;
      try{ ok=(ans===normOrd(it.answer)); }catch(e){ ok=false; }
      try{ feedback(ok, it.why||"", box); }catch(e){}
      try{ LES.all=LES.all||{correct:0,total:0,wrong:[]}; LES.all.total++; }catch(e){}
      if(ok){LES.correct++; try{ LES.all.correct++; }catch(e){}} else {LES.wrong.push({word:it.answer, why:"ترتيب الجملة", ex:it, q:"رتّب الكلمات جملة صحيحة", given:picked.join(" "), correct:it.answer||""});}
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
  try{ LES.all=LES.all||{correct:0,total:0,wrong:[]}; LES.all.total++; }catch(e){}
  if(ok){ LES.correct++; try{ LES.all.correct++; }catch(e){} } else {
    var _op=it.options||[];
    LES.wrong.push({word:it.word||it.q, why:it.why||"", ex:it, q:it.q||"",
      given:(_op[i]!=null?String(_op[i]):""),
      correct:(_op[it.answer]!=null?String(_op[it.answer]):String(it.answer==null?"":it.answer))});
    if(it.word)srsMark(it.word);
  }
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
/* كارت خطأ واحد: السؤال + اللي اخترته + الإجابة الصح + الشرح */
function hkEscX(x){ return String(x==null?"":x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }
/* الكلمة الإنجليزية جوه سؤال عربي لازم تتعزل باتجاهها، وإلا «؟» بتقعد في النص */
function hkEscQ(x){ return hkEscX(x).replace(/[\x21-\x7E](?:[\x20-\x7E]*[\x21-\x7E])?/g, function(m){ return '<bdi dir="ltr">'+m+'</bdi>'; }); }
function hkWrongList(list){
  var seen={}, out=[];
  (list||[]).forEach(function(w){
    if(!w) return;
    var k=String(w.q||w.word||"")+"|"+String(w.correct||"");
    if(seen[k]) return;
    seen[k]=1; out.push(w);
  });
  if(!out.length) return "";
  var h='<div class="sec-title">مراجعة الأخطاء · '+out.length+' سؤال</div>';
  out.forEach(function(w){
    h+='<div class="card" style="margin:0 0 10px;padding:14px">'+
      (w.q?'<div class="qtext" style="font-size:15px;margin:0 0 8px">'+hkEscQ(w.q)+'</div>':
        (w.word?'<div class="en" style="margin:0 0 8px">'+hkEscX(w.word)+'</div>':''))+
      (w.given?'<div class="ar" style="color:#FF9C8B">إجابتك: '+hkEscX(w.given)+'</div>':'')+
      (w.correct?'<div class="en" style="color:#3FD4C0">الصح: '+hkEscX(w.correct)+'</div>':'')+
      (w.why?'<div class="ar" style="opacity:.85;margin-top:4px">الشرح: '+hkEscX(w.why)+'</div>':'')+
      '</div>';
  });
  return h;
}
function finishExercises(){
  /* جولة المراجعة خلصت: نرجّع نتيجة الدرس الأصلية ونقفل الجولة —
     قبل كده كانت الشاشة ترجع لكويز كامل من الأول. */
  if(HKREV && HKREV.on && HKREV.saved){
    HKREV.on=false;
    LES.ex=HKREV.saved.ex; LES.correct=HKREV.saved.correct; LES.wrong=HKREV.saved.wrong;
    HKREV.saved=null;
    go("s-result");
    return;
  }
  /* البوب-أب مش يغطّي شاشة الأونبوردنغ ولا شاشة النتيجة */
  var onbOn = false;
  try { onbOn = !!(window.HKONB && HKONB.active && HKONB.active()); } catch (e) {}
  if(LES.phase==="ex"){
    /* اختبار الكلمات خلص → كويز الفهم آخر القصة */
    /* الأرقام بتتجمع لحظة الإجابة في answerMcq/order/match — مش هنا،
       عشان مايحصلش جمع مزدوج ولا أرقام مش مطابقة لعدد الأسئلة. */
    LES.exRes = { correct: LES.correct, total: (LES.ex || []).length };
    LES.all = LES.all || { correct:0, total:0, wrong:[] };

    /* أخطاء التمارين لازم تتنقل قبل startQuiz — startExercises بتصفّر LES.wrong
       فكانت أخطاء التمارين بتضيع وقايمة الأخطاء تعرض أخطاء الكويز بس. */
    LES.all.wrong = (LES.all.wrong || []).concat(LES.wrong || []);
    hkStepMark(LES.story && LES.story.id,3);
    startQuiz(); return;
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
      S.step = S.step || {}; S.step[LES.story.id] = 4;
      if (typeof renderPath === "function") { try { renderPath(); } catch (e2) {} }
      S.pos[LES.story.id] = LES.story.chapters ? Math.max(0, LES.story.chapters.length - 1) : (S.pos[LES.story.id] || 0);
      if (typeof save === "function") { save(); }
      if (typeof renderHome === "function") { renderHome(); }
      try { if (window.HKSTREAK) { HKSTREAK.mark(); } } catch (e) {}
      try { if (window.HKSTATS) { HKSTATS.add('lesson'); } } catch (e) {}
    }
  } catch (e) {}
  // النتيجة = مجموع التمارين + الكويز
  var _all = LES.all || { correct:0, total:0, wrong:[] };
  /* المقام = عدد أسئلة التمارين المسجّل عند بدايتها + عدد أسئلة الكويز المعروضة.
     حساب مباشر — مفيش تجميع، فمستحيل يتكرر. */
  var total = (((LES.exRes && LES.exRes.total) || 0) + (LES.phaseTotal || LES.ex.length));
  var correctAll = (_all.correct || 0);

  var wrongAll = (LES.all.wrong || []).concat(LES.wrong || []);
  LES.correct = correctAll;
  LES.wrong = wrongAll;
  var pct=total?Math.round(correctAll/total*100):0;
  LES.acc=pct;
  document.getElementById("resultArea").innerHTML=
    '<div class="lessonstep">الخطوة 3 من 3 · نتيجة الدرس</div>'+
    '<div class="card result"><div class="rnum">'+pct+'%</div>'+
    '<div class="rsub">'+LES.correct+' من '+total+' صح · دقة '+pct+'%</div>'+
    '<div class="rtxt">'+(LES.correct===total?"ممتاز! كل الإجابات صح.":(LES.correct>=total*0.7?"كويس جدًا، شوية مراجعة وتوصل.":"محتاج مراجعة تانية، الكلمات الصعبة اتضافت لمكتبتك."))+'</div></div>'+
    hkWrongList(LES.wrong)+
    '<div class="chapnav" style="padding:16px 0">'+
      (LES.wrong.length?'<button class="primary" onclick="hkReviewWrong()">أعد الأسئلة اللي غلطت فيها بس ›</button>':'')+
      '<button onclick="go(\'s-levels\')">رجوع للرئيسية</button><button onclick="startCards()">راجع كلماتك</button></div>'+
    /* الذكر في مكانه المعلن: بلوك بعنوان «ذكر» في آخر الشاشة — مش سطر سايب وسط المحتوى */
    '<div class="dhikrbox"><div class="dhikr-ttl">ذكر</div><div class="dhikr-txt">'+hkDhikr()+'</div></div>';
  /* الاحتفال لازم يظهر مرة في كل درس — كان بيتخطى تماماً */
  try {
    if (typeof window.hkShowCelebrate === "function") { window.hkShowCelebrate(); }
    else { go("s-celebrate"); setTimeout(function () { go("s-result"); }, 1600); }
  } catch (e) { go("s-result"); }
}
/* ---------- 3) اختبار الكلمات (مفردات + قواعد بس) ثم كويز الفهم ---------- */
/* جُمل القصة (رتّب/املا) بتتأجل لآخر القصة — المستخدم ما قراهاش لسه */
function hkSplitEx(les){
  var first=[], carry=[];
  (les.ex||[]).forEach(function(it){
    if(it && (it.type==="order" || it.type==="fill")) carry.push(it); else first.push(it);
  });
  return {first:first, carry:carry};
}
function startWordTest(){
  /* عدّاد واحد للدرس كله (تمارين + كويز) بيتصفّر هنا بالظبط */
  LES.all={correct:0,total:0,wrong:[]};
  var st=LES.story||R.story;
  var les=st?lessonOf(st.id):null;
  if(!les) return false;
  LES.story=st;
  var sp=hkSplitEx(les);
  if(!sp.first.length) return false;
  LES.carry=sp.carry;
  startExercises(sp.first,"ex");
  return true;
}
function startQuiz(){
  var st=LES.story||R.story;
  var les=st?lessonOf(st.id):null;
  if(!les){ go("s-levels"); return; }
  LES.story=st;
  var q=(les.quiz&&les.quiz.length)?les.quiz.slice():[];
  /* لو الدخول للكويز من غير ما التمارين تشتغل، LES.carry فاضية — بنحسبها من الدرس
     عشان أسئلة «رتّب/املا» ماتضيعش من العد. */
  if(!(LES.carry&&LES.carry.length)){ try{ LES.carry=hkSplitEx(les).carry; }catch(e){} }
  q=q.concat(LES.carry||[]);
  if(!q.length){ q=hkSplitEx(les).carry; }
  if(!q.length){ go("s-levels"); return; }
  startExercises(q,"quiz");
}
/* ---------- SRS بسيط ---------- */
function srsMark(word){
  var k=norm(word);
  S.review=S.review||{};
  S.review[k]=(S.review[k]||0)+1;
  try{ if(window.HKSTATS) HKSTATS.add('word'); }catch(e){}
  if(!S.words[k]){
    var st=LES.story, ar=(st&&st.gloss[k])||"";
    S.words[k]={en:word, ar:ar, story:st?st.id:"", ctx:"", ts:Date.now()};
  }
  save();
}
