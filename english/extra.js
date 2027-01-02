/* ============ شيت الكلمة ============ */
var SH={word:"",ar:"",ctx:"",key:""};
function norm(w){return w.replace(/[\u2019]/g,"'").toLowerCase();}
/* نوع الكلمة: من بيانات الدرس، وإلا استنتاج من اللاحقة، وإلا نخفي السطر */
/* النوع من القايمة المعجمية الثابتة (hk-word-pos.js) + السياق للكلمات متعددة الأنواع.
   المصدر: wordset-dictionary (Wiktionary) + الأصناف المغلقة. مفيش تخمين من اللاحقة هنا. */
var POSCODE={n:"noun",v:"verb",a:"adjective",d:"adverb",p:"preposition",c:"conjunction",r:"pronoun",t:"determiner",i:"interjection",m:"numeral"};
function posByContext(codes,word,ctx){
  var c=String(codes||"").split("");
  if(!c.length) return "";
  if(c.length===1) return POSCODE[c[0]]||"";
  var w=String(word||"").toLowerCase().replace(/[^a-z']/g,"");
  if(!w) return POSCODE[c[0]]||"";
  var s=String(ctx||"").toLowerCase().replace(/\s+/g," ");
  var esc=w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  var m=s.match(new RegExp("([a-z']*)\\s*\\b"+esc+"\\b\\s*([a-z']*)","i"))||[];
  var prev=String(m[1]||"").trim(), next=String(m[2]||"").trim();
  var DET={a:1,an:1,the:1,my:1,your:1,his:1,her:1,its:1,our:1,their:1,this:1,that:1,these:1,those:1,some:1,any:1,every:1,each:1,no:1,another:1,much:1,many:1,few:1,little:1};
  var DEG={very:1,so:1,too:1,quite:1,really:1,more:1,most:1,less:1,extremely:1,pretty:1,almost:1,nearly:1};
  var SUBJ={he:1,she:1,it:1,they:1,i:1,we:1,you:1,who:1};
  var AUX={is:1,am:1,are:1,was:1,were:1,be:1,been:1,being:1,have:1,has:1,had:1,do:1,does:1,did:1,will:1,would:1,shall:1,should:1,can:1,could:1,may:1,might:1,must:1,not:1,"n't":1,to:1,never:1,also:1,just:1};
  var has=function(x){return c.indexOf(x)>=0;};
  /* «a small cat»: أداة قبلها + اسم بعدها + الكلمة ينفع صفة → صفة مش اسم */
  try{
    if(prev&&DET[prev]&&has("a")&&has("n")&&next&&window.HK_POS&&(window.HK_POS[next]||"").indexOf("n")>=0) return "adjective";
  }catch(e){}
  if(prev&&DET[prev]&&has("n")) return "noun";
  /* صفة قبل الكلمة + الكلمة ينفع اسم → اسم: «a red rose» مش فعل */
  try{
    if(prev&&has("n")&&window.HK_POS){
      var pc=window.HK_POS[prev]||"";
      if(pc.indexOf("a")>=0) return "noun";
    }
  }catch(e){}
  if(prev==="to"&&has("v")) return "verb";
  if(prev&&DEG[prev]&&has("a")) return "adjective";
  if(prev&&SUBJ[prev]&&has("v")) return "verb";
  if(prev&&AUX[prev]&&has("v")) return "verb";
  if(next&&/^(of|in|on|at|for|with|from|by)$/.test(next)&&has("n")&&!has("v")) return "noun";
  /* بعد حرف جر: لو الكلمة ينفع تكون فعل، الفعل أولى — «look in your bag» فعل،
     والاسم بيتعرف من الأداة اللي قبله (فوق) زي «a look of surprise». */
  if(next&&/^(of|in|on|at|for|with|from|by|into|about|under|over|behind)$/.test(next)&&has("v")) return "verb";
  if(/ly$/.test(w)&&has("d")) return "adverb";
  /* كلمة ليها أكتر من نوع ومفيش إشارة من السياق: نوع غلط أوحش من مفيش نوع
     (قرار محمد، 30 ديسمبر) — «rose» كانت بتطلع «اسم» وهي فعل. */
  if(c.length>1) return "";
  return POSCODE[c[0]]||"";
}
function posAr(word,key){
  var map={noun:"اسم",verb:"فعل",adjective:"صفة",adverb:"حال",pronoun:"ضمير",preposition:"حرف جر",conjunction:"حرف عطف",determiner:"أداة",interjection:"تعجب",numeral:"عدد",propernoun:"اسم علم"};
  var p="";
  /* الأصناف المغلقة أولاً من جدول ثابت: «in» حرف جر، «her» ضمير — مش صفة */
  try{
    var wc=String(word||"").toLowerCase().replace(/[^a-z']/g,"");
    if(window.HK_POS_CLOSED && HK_POS_CLOSED[wc]){ return HK_POS_CLOSED[wc]; }
  }catch(e){}
  /* القايمة المعجمية + السياق أولاً — قبل أي نوع ثابت في بيانات الدرس،
     لأن النوع الثابت مش عارف استخدام الكلمة في الجملة دي. */
  if(window.HK_POS){
    var w2=String(word||"").toLowerCase().replace(/[^a-z']/g,"");
    var codes=window.HK_POS[w2];
    if(!codes && /s$/.test(w2) && w2.length>3) codes=window.HK_POS[w2.slice(0,-1)];
    if(!codes && /(ed|ing)$/.test(w2) && w2.length>4) codes=window.HK_POS[w2.replace(/(ed|ing)$/,"")]||window.HK_POS[w2.replace(/(ed|ing)$/,"")+"e"];
    if(codes) p=String(posByContext(codes,word,SH.ctx)||"").toLowerCase();
    /* فعل أمر في أول الجملة: «Look in your bag» — القايمة بتقول اسم، والسياق يقول فعل */
    try{
      var shown=String((window.SH&&SH.word)||word||"");
      if(codes&&codes.indexOf("v")>=0){
        var ctxs=String((window.SH&&SH.ctx)||"");
        var wEsc=shown.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
        /* الكلمة في أول جملة (أو بعد نقطة/نقطتين/علامة تنصيص) وبعدها حرف جر = فعل أمر */
        var atStart=new RegExp("(^|[.!?\u2026:\"'\u2018\u2019\u201c\u201d\u2014-]\\s*)"+wEsc+"\\b","i").test(ctxs);
        var thenPrep=new RegExp(wEsc+"\\b\\s+(in|on|at|to|into|behind|under|over|for|with|down|up|out|around|through)\\b","i").test(ctxs);
        if(atStart&&thenPrep){ p="verb"; }
        else if(atStart&&/^[A-Z]/.test(shown)){ p="verb"; }
      }
    }catch(e){}
    /* اسم علم: مش في القايمة، وبيظهر بحرف كبير في وسط الجملة */
    if(!p && /^[A-Z]/.test(String(word||"").trim())){
      var ctx=String(SH.ctx||""), ww=String(word||"").trim();
      var mid=new RegExp("\\S\\s+"+ww.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b").test(ctx);
      if(mid) p="propernoun";
    }
  }
  /* نوع ثابت من بيانات الدرس آخر حل — بعد القاموس والسياق */
  if(!p){ try{ if(window.LES&&LES.pos&&LES.pos[key]) p=String(LES.pos[key]).toLowerCase(); }catch(e){} }
  /* الاستنتاج من اللاحقة آخر حل بس — ولو القايمة المعجمية محمّلة، منستخدمهوش
     (نوع غلط أسوأ من مفيش نوع). */
  if(!p && !window.HK_POS){
    var w=String(word||"").toLowerCase();
    if(/(ing|ed)$/.test(w)&&w.length>4) p="verb";
    else if(/ly$/.test(w)&&w.length>4) p="adverb";
    else if(/(ous|ful|able|ible|ive|al|ic|ish|less)$/.test(w)) p="adjective";
    else if(/(tion|sion|ment|ness|ity|ship|ance|ence|er|or|ist)$/.test(w)) p="noun";
  }
  return map[p]||"";
}
var POSCACHE={};
var POSMAP={noun:"اسم",verb:"فعل",adjective:"صفة",adverb:"حال",pronoun:"ضمير",preposition:"حرف جر",conjunction:"حرف عطف"};
function showPos(txt){
  var host=document.getElementById("shWord");
  if(!host) return;
  var el=document.getElementById("shPos");
  if(!txt){ if(el) el.style.display="none"; return; }
  if(!el){
    el=document.createElement("div");
    el.id="shPos";
    el.style.cssText="display:inline-block;margin:2px 0 8px;padding:2px 9px;border-radius:999px;background:rgba(63,212,192,.12);border:1px solid rgba(63,212,192,.35);color:#3FD4C0;font-size:12px;font-weight:800";
    if(host.parentNode) host.parentNode.insertBefore(el, host.nextSibling);
  }
  el.style.display="inline-block";
  el.textContent=txt;
}
/* قاموس مجاني بدون مفتاح — بيسد النوع لما الاستنتاج من اللاحقة يفشل */
function fetchPos(word){
  var w=String(word||"").toLowerCase().trim();
  if(!w || POSCACHE[w]!==undefined) return;
  POSCACHE[w]=null;
  var ctx=String((window.SH&&SH.ctx)||"");
  var esc=w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  var artNoun=new RegExp("\\b(a|an|the|my|your|his|her|their|this|that|some|any)\\s+"+esc+"\\b","i").test(ctx);
  try{
    fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(w))
      .then(function(r){ return r.json(); })
      .then(function(j){
        var m=(j&&j[0]&&j[0].meanings)||[];
        /* مش أول معنى: بنختار النوع اللي له أكبر عدد تعريفات (big → adjective مش noun) */
        var best="", bestN=-1, nounN=0;
        m.forEach(function(x){
          var n=(x.definitions||[]).length;
          if(x.partOfSpeech==="noun") nounN=n;
          if(n>bestN){ bestN=n; best=x.partOfSpeech; }
        });
        /* لو الجملة فيها «a/the + الكلمة» والقاموس بيقول فعل، الاسم أقرب للصح */
        /* القرينة تصلح حالة «فعل» بس (a box) — متغلبش «صفة» زي a big thing */
        if(artNoun && best==="verb" && nounN>=2) best="noun";
        var ar=POSMAP[String(best||"").toLowerCase()]||"";
        POSCACHE[w]=ar;
        var host=document.getElementById("shWord");
        if(ar && host && String(host.textContent||"").trim().toLowerCase()===w) showPos(ar);
      })
      .catch(function(){});
  }catch(e){}
}
function paintPos(word,key){
  var txt=posAr(word,key);
  showPos(txt);
  if(!txt) fetchPos(word);
}
function openSheet(word,si,sentence){
  SH.word=word; SH.key=norm(word);
  SH.ar=R.story?(R.story.gloss[SH.key]||""):"";
  /* مفيش معنى للكلمة المصرّفة؟ نجرّب جذرها (supplied → supply) وبعدين القاموس العام. */
  if(!SH.ar){
    var bases=[];
    if(/ies$/.test(SH.key)) bases.push(SH.key.replace(/ies$/,"y"));
    if(/ied$/.test(SH.key)) bases.push(SH.key.replace(/ied$/,"y"));
    if(/ing$/.test(SH.key)) bases.push(SH.key.replace(/ing$/,""), SH.key.replace(/ing$/,"e"));
    if(/ed$/.test(SH.key)) bases.push(SH.key.replace(/ed$/,""), SH.key.replace(/ed$/,"e"));
    if(/es$/.test(SH.key)) bases.push(SH.key.replace(/es$/,""));
    if(/s$/.test(SH.key)) bases.push(SH.key.replace(/s$/,""));
    if(/ly$/.test(SH.key)) bases.push(SH.key.replace(/ly$/,""));
    for(var bi=0;bi<bases.length;bi++){
      var b2=bases[bi];
      if(b2&&R.story&&R.story.gloss&&R.story.gloss[b2]){SH.ar=R.story.gloss[b2];break;}
      if(b2&&window.HK_MSA&&window.HK_MSA[b2]){SH.ar=window.HK_MSA[b2];break;}
    }
  }
  if(!SH.ar&&window.HK_AR_BASE) SH.ar=window.HK_AR_BASE[SH.key]||"";
  if(!SH.ar&&window.HK_AR_EXTRA) SH.ar=window.HK_AR_EXTRA[SH.key]||"";
  if(!SH.ar&&window.HK_MSA) SH.ar=window.HK_MSA[SH.key]||"";
  if(S.words[SH.key]) SH.ar=S.words[SH.key].ar||SH.ar;
  SH.ctx=sentence||"";
  /* آخر طبقة: محرك المعاني (hk-word-sense) — بيغطي ~5000 كلمة شائعة،
     عشان كلمة زي cat/milk تفتح الشيت حتى لو مش في قاموس القصة. */
  if(!SH.ar){
    try{ if(window.__hkwSenseResolve){ var rv=window.__hkwSenseResolve(SH.key, SH.ctx||""); if(rv) SH.ar=rv; } }catch(e){}
  }
  /* قاعدة محمد: كلمة مالهاش معنى مؤكد متفتحش ليها شيت خالص */
  if(!SH.ar){ return; }
  document.getElementById("shWord").textContent=word;
  try{ paintPos(word, SH.key); }catch(e){}
  document.getElementById("shMean").textContent=SH.ar||"المعنى مش متسجل — أضفها لمكتبتك";
  document.getElementById("shCtx").textContent=SH.ctx;
  var btn=document.getElementById("shAdd");
  if(S.words[SH.key]){btn.textContent="✓ محفوظة في مكتبتك — اضغط للحذف";btn.classList.add("saved");}
  else{btn.textContent="＋ أضف الكلمة للمكتبة";btn.classList.remove("saved");}
  document.getElementById("sheetBg").classList.add("on");
  document.getElementById("sheet").classList.add("on");
  speak(word,"en-US",0.85);
}
function closeSheet(){
  document.getElementById("sheetBg").classList.remove("on");
  document.getElementById("sheet").classList.remove("on");
}
function speakCurrent(accent){ if(SH.word) speak(SH.word,accent,0.8); }
document.getElementById("shAdd").addEventListener("click",function(){
  if(!SH.key)return;
  if(S.words[SH.key]){
    delete S.words[SH.key]; save(); toast("اتشالت من المكتبة");
    this.textContent="＋ أضف الكلمة للمكتبة"; this.classList.remove("saved");
    document.querySelectorAll("#rText .w.saved").forEach(function(el){if(norm(el.textContent)===SH.key)el.classList.remove("saved");});
  } else {
    S.words[SH.key]={en:SH.word,ar:SH.ar,story:R.story?R.story.id:"",ctx:SH.ctx,ts:Date.now()};
    save(); toast("اتضافت لمكتبتك ✓");
    this.textContent="✓ محفوظة في مكتبتك — اضغط للحذف"; this.classList.add("saved");
    document.querySelectorAll("#rText .w").forEach(function(el){if(norm(el.textContent)===SH.key)el.classList.add("saved");});
  }
  renderHome(); renderMine();
});

/* ============ كلمات القصة ============ */
var wordsStory=null;
function openWords(id){
  wordsStory=STORIES.filter(function(s){return s.id===id;})[0];
  stopPlay();
  document.getElementById("wordsSub").textContent=wordsStory.titleAr+" · "+wordsStory.key.length+" كلمة";
  var html="";
  wordsStory.key.forEach(function(k){
    var key=norm(k.w), saved=!!S.words[key];
    html+='<div class="card rowcard">'+
      '<div style="flex:1;min-width:0"><div class="en">'+k.w+'</div><div class="ar">'+k.ar+'</div></div>'+
      '<button class="spk" onclick="speak(\''+k.w+'\',\'en-US\',0.8)">🔊</button>'+
      '<button class="spk" style="'+(saved?'background:#eef7f1;color:#1f9d63':'')+'" onclick="toggleKey(\''+key+'\',\''+k.w+'\',\''+k.ar.replace(/'/g,"")+'\',this)">'+(saved?'✓':'＋')+'</button>'+
    '</div>';
  });
  html+='<div class="chapnav" style="padding:14px 0 6px"><button class="primary" onclick="go(\'s-lib\')">رجوع للمكتبة</button><button onclick="startCards()">راجع كلماتك 🃏</button></div>';
  document.getElementById("wordsList").innerHTML=html;
  go("s-words");
}
function backFromWords(){ go(R.story?"s-read":"s-lib"); }
function toggleKey(key,en,ar,btn){
  if(S.words[key]){delete S.words[key];btn.textContent="＋";btn.style.background="";toast("اتشالت");}
  else{S.words[key]={en:en,ar:ar,story:wordsStory?wordsStory.id:"",ctx:"",ts:Date.now()};btn.textContent="✓";btn.style.background="#eef7f1";btn.style.color="#1f9d63";toast("اتضافت لمكتبتك ✓");}
  save(); renderHome(); renderMine();
}

/* ============ مكتبتي ============ */
function renderMine(){
  var keys=Object.keys(S.words);
  document.getElementById("mineSub").textContent=keys.length?keys.length+" كلمة محفوظة":'لسه مفيش كلمات — اضغط أي كلمة في القصة وأضفها';
  var q=(document.getElementById("mineSearch").value||"").trim().toLowerCase();
  var list=keys.filter(function(k){return !q||k.indexOf(q)>-1||(S.words[k].ar||"").indexOf(q)>-1;});
  var box=document.getElementById("mineList");
  if(!keys.length){
    /* مكتبة فاضية + بحث: لازم يبان إن البحث هو اللي مالقاش، مش إن المكتبة فاضية */
    box.innerHTML = q
      ? '<div class="card empty">مفيش كلمة بالاسم ده</div>'
      : '<div class="card empty"><span class="big">📚</span>مكتبتك فاضية. افتح قصة، اضغط أي كلمة صعبة، واضغط «أضف الكلمة».</div>';
    return;
  }
  if(!list.length){box.innerHTML='<div class="card empty">مفيش كلمة بالبحث ده</div>';return;}
  var html="";
  list.sort().forEach(function(k){
    var w=S.words[k];
    html+='<div class="card rowcard">'+
      '<div style="flex:1;min-width:0"><div class="en">'+(w.en||k)+'</div><div class="ar">'+(w.ar||"—")+'</div></div>'+
      '<button class="spk" onclick="speak(\''+(w.en||k).replace(/'/g,"")+'\',\'en-US\',0.8)">🔊</button>'+
      '<button class="del" onclick="delWord(\''+k.replace(/'/g,"\\'")+'\')">🗑</button>'+
    '</div>';
  });
  box.innerHTML=html;
}
/* حذف بتراجع 5 ثواني: الكلمة تختفي فورًا مع «تراجع» — مفيش حذف نهائي بدوسة واحدة */
function hkUndoBar(msg, undo){
  var old=document.getElementById("hkUndoBar"); if(old&&old.parentNode) old.parentNode.removeChild(old);
  var bar=document.createElement("div"); bar.id="hkUndoBar";
  bar.style.cssText="position:fixed;left:50%;transform:translateX(-50%);bottom:104px;z-index:2147483000;display:flex;align-items:center;gap:12px;max-width:88vw;padding:11px 14px;border-radius:14px;background:#223C45;color:#EAF2F5;font:700 14px/1.4 Cairo,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45);direction:rtl";
  var t=document.createElement("span"); t.textContent=msg;
  var b=document.createElement("button"); b.type="button"; b.textContent="تراجع";
  b.style.cssText="border:0;border-radius:10px;padding:8px 12px;background:#3FD4C0;color:#07201D;font:800 14px/1 inherit;cursor:pointer";
  bar.appendChild(t); bar.appendChild(b); document.body.appendChild(bar);
  var done=false;
  var timer=setTimeout(function(){ done=true; if(bar.parentNode) bar.parentNode.removeChild(bar); },7000);
  b.onclick=function(){ if(done) return; done=true; clearTimeout(timer); if(bar.parentNode) bar.parentNode.removeChild(bar); try{undo();}catch(e){} };
}
function delWord(k){
  var snap=S.words[k]?JSON.parse(JSON.stringify(S.words[k])):null;
  if(!snap){delete S.words[k];save();renderMine();renderHome();return;}
  var name=snap.en||k;
  delete S.words[k];save();renderMine();renderHome();
  hkUndoBar('اتشالت «'+name+'»',function(){
    S.words[k]=snap; save();
    try{renderMine();}catch(e){}
    try{renderHome();}catch(e){}
    try{renderVocab();}catch(e){}
  });
}

/* ============ فلاش كاردز ============ */
var FC={deck:[],i:0,known:0,total:0,flip:false};
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function startCards(){
  var keys=Object.keys(S.words);
  FC={deck:shuffle(keys.slice()),i:0,known:0,total:keys.length,flip:false};
  if(current!=="s-cards"){go("s-cards");}else{renderCards();}
}
function renderCards(){
  var area=document.getElementById("cardsArea");
  document.getElementById("cardsSub").textContent=FC.total?("مراجعة "+FC.total+" كلمة"):"مكتبتك فاضية";
  if(!FC.total){
    area.innerHTML='<div class="card empty"><span class="big">🃏</span>مفيش كلمات للمراجعة لسه.<br>اقرأ قصة وأضف الكلمات الصعبة، وهتلاقيها هنا فلاش كاردز.</div>';
    return;
  }
  if(FC.i>=FC.deck.length){
    area.innerHTML='<div class="card" style="padding:26px 18px;text-align:center">'+
      '<div style="font-size:38px">🎉</div>'+
      '<div style="font-size:18px;font-weight:800;color:var(--navy);margin-top:8px">خلصت المراجعة</div>'+
      '<div style="font-size:13px;color:var(--mut);margin-top:6px">عرفت '+FC.known+' من '+FC.total+' كلمة</div>'+
      '<button class="play" style="margin:18px auto 0;justify-content:center;display:inline-flex" onclick="startCards()">مراجعة تانية</button>'+
    '</div>';
    return;
  }
  var w=S.words[FC.deck[FC.i]];
  var pct=Math.round(FC.i/FC.deck.length*100);
  area.innerHTML=
    '<div class="fcmeta"><span>كارت '+(FC.i+1)+' من '+FC.deck.length+'</span><span>✓ '+FC.known+' عرفتها</span></div>'+
    '<div class="rbar" style="border-radius:99px;overflow:hidden;margin-bottom:14px"><i style="width:'+pct+'%"></i></div>'+
    '<div class="fc'+(FC.flip?" flip":"")+'" id="fcCard" onclick="flipCard()">'+
      '<div class="fc-in">'+
        '<div class="face front"><div class="en">'+(w.en||FC.deck[FC.i])+'</div><div class="hint">اضغط الكارت تشوف المعنى</div></div>'+
        '<div class="face back"><div class="ar">'+(w.ar||"—")+'</div>'+(w.ctx?'<div class="ex">'+w.ctx+'</div>':'')+
          '<button class="spk" style="margin-top:14px;width:44px;height:44px" onclick="event.stopPropagation();speak(\''+(w.en||FC.deck[FC.i]).replace(/'/g,"")+'\',\'en-US\',0.8)">🔊</button>'+
        '</div>'+
      '</div>'+
    '</div>'+
    '<div class="fcbtns"><button class="again" onclick="cardAgain()">راجعها تاني</button><button class="known" onclick="cardKnown()">أعرفها ✓</button></div>'+
    '<p class="hintline">النطق بيشتغل لوحده مع كل كارت جديد.</p>';
  speak(w.en||FC.deck[FC.i],"en-US",0.85);
}
function flipCard(){FC.flip=!FC.flip;var c=document.getElementById("fcCard");if(c)c.classList.toggle("flip",FC.flip);}
function fcMark(known){
  try{
    var key=FC.deck[FC.i];
    if(key&&window.HK_SRS&&HK_SRS.mark){ HK_SRS.mark(key, known); }
  }catch(e){}
}
function cardKnown(){fcMark(true);FC.known++;FC.i++;FC.flip=false;renderCards();}
function cardAgain(){fcMark(false);var k=FC.deck.splice(FC.i,1)[0];FC.deck.push(k);FC.flip=false;renderCards();}

/* ============ تشغيل ============ */
var _go=go;
go=function(id){
  /* شيت الكلمة كان بيفضل مفتوح فوق الشاشة الجديدة بعد التنقل — بيتقفل مع أي انتقال */
  try{closeSheet();}catch(e){}
  _go(id);if(id==="s-vocab")renderVocab();if(id==="s-mine")renderMine();if(id==="s-cards"){if(!FC.deck.length){startCards();}else{renderCards();}}if(id==="s-levels")renderHome();if(id==="s-lib")renderLib();};
touchStreak();
renderHome();renderLib();renderMine();renderVocab();
document.getElementById("sheetBg").addEventListener("click",closeSheet);
window.addEventListener("beforeunload",function(){if(synth){try{synth.cancel();}catch(e){}}});
if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
