
/* ============ الحالة والتخزين ============ */
var LS="ilm_hakayat_v1";
function loadState(){var d={words:{},read:{},pos:{},streak:{last:"",n:0}};try{var o=JSON.parse(localStorage.getItem(LS)||"{}");for(var k in d){if(!(k in o))o[k]=d[k];}return o;}catch(e){return d;}}
var S=loadState();
function save(){try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}}
function pad(n){return n<10?"0"+n:""+n;}
function dstr(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());}
function touchStreak(){
  var today=new Date(), t=dstr(today), y=new Date(today.getTime()-86400000), ys=dstr(y);
  if(S.streak.last===t) return;
  S.streak.n = (S.streak.last===ys) ? (S.streak.n||0)+1 : 1;
  S.streak.last=t; save();
}
function toast(msg){var el=document.getElementById("toast");el.textContent=msg;el.classList.add("on");clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove("on");},1900);}

/* ============ التنقل ============ */
var SCREENS=["s-levels","s-lib","s-intro","s-ex","s-read","s-quiz","s-result","s-words","s-vocab","s-mine","s-cards","s-about"];
var NAVMAP={"s-levels":"s-levels","s-lib":"s-levels","s-vocab":"s-vocab","s-mine":"s-mine","s-cards":"s-cards","s-about":"s-levels"};
function go(id){
  if(current==="s-read" && id!=="s-read") stopPlay();
  SCREENS.forEach(function(s){var el=document.getElementById(s);if(el)el.classList.toggle("on",s===id);});
  current=id;
  var nav=NAVMAP[id]||"s-levels";
  document.querySelectorAll(".nav button").forEach(function(b){b.classList.toggle("on",b.dataset.nav===nav);});
  var hideNav=(id==="s-read"||id==="s-words"||id==="s-lib"||id==="s-intro"||id==="s-ex"||id==="s-quiz"||id==="s-result");
  var nb=document.querySelector(".nav");
  if(nb)nb.style.display=hideNav?"none":"flex";
  document.body.style.paddingBottom=hideNav?"0px":"86px";
  window.scrollTo(0,0);
}
var current="s-levels";

/* ============ الأصوات ============ */
var synth=window.speechSynthesis||null;
var voiceUS=null,voiceGB=null;
function pickVoices(){
  if(!synth) return;
  var vs=synth.getVoices()||[];
  voiceUS=vs.filter(function(v){return /en[-_]US/i.test(v.lang);})[0]||vs.filter(function(v){return /^en/i.test(v.lang);})[0]||null;
  voiceGB=vs.filter(function(v){return /en[-_]GB/i.test(v.lang);})[0]||voiceUS;
}
if(synth){pickVoices();synth.onvoiceschanged=pickVoices;}
function speak(text,accent,rate,cb){
  if(!synth){toast("الصوت مش مدعوم في المتصفح ده");return;}
  try{synth.cancel();}catch(e){}
  var u=new SpeechSynthesisUtterance(text);
  u.lang=(accent||"en-US");
  u.voice=(accent==="en-GB"?voiceGB:voiceUS);
  u.rate=rate||1; u.pitch=1;
  if(cb)u.onend=cb;
  synth.speak(u);
}

/* ============ الرئيسية ============ */
function dayIndex(){var n=new Date();var start=new Date(n.getFullYear(),0,0);return Math.floor((n-start)/86400000);}
function renderHome(){
  document.getElementById("streakN").textContent=S.streak.n||0;
  var nw=Object.keys(S.words).length, nr=Object.keys(S.read).length;
  document.getElementById("stWords").textContent=nw;
  document.getElementById("stStories").textContent=nr;
  var lv="—";
  if(nr>0||Object.keys(S.pos).length>0){
    var hasB1=STORIES.some(function(st){return st.level==="B1"&&(S.read[st.id]||S.pos[st.id]>0);});
    lv=hasB1?"B1":"A1";
  }
  renderLevels();
  var cov=levelCoverage(libLevel);
  var cel=document.getElementById("stCover");
  if(cel) cel.textContent=(cov.total?Math.round(cov.learned/cov.total*100):0)+"%";
  var w=WOD[dayIndex()%WOD.length];
  document.getElementById("wodEn").textContent=w.en;
  document.getElementById("wodAr").textContent=w.ar;
  document.getElementById("wodEx").textContent=w.ex;
  document.getElementById("wodPlay").onclick=function(){speak(w.en,"en-US",0.9);};
}

/* ============ المكتبة ============ */
var libLevel="A1";
function renderLevels(){
  var box=document.getElementById("levelsList");
  if(!box) return;
  var html="";
  LEVELS.forEach(function(L){
    var arr=STORIES.filter(function(s){return s.level===L.code;});
    var cov=levelCoverage(L.code);
    var pct=cov.total?Math.round(cov.learned/cov.total*100):0;
    html+='<button class="card lvl '+L.code.toLowerCase()+'" onclick="openLevel(\''+L.code+'\')">'+
      '<div class="badge">'+L.code+'</div>'+
      '<div style="flex:1;min-width:0">'+
        '<h3>'+L.name+'</h3>'+
        '<p>'+L.desc+' · '+arr.length+' قصة</p>'+
        '<div class="bar"><i style="width:'+pct+'%"></i></div>'+
        '<div class="lvlmeta">'+cov.learned+' من '+cov.total+' كلمة · '+pct+'%</div>'+
      '</div>'+
      '<div class="arrow">›</div></button>';
  });
  box.innerHTML=html;
}
function openLevel(code){libLevel=code;renderLib();go("s-lib");}
function renderLib(){
  var arr=STORIES.filter(function(s){return s.level===libLevel;});
  var LV=LEVELS.filter(function(x){return x.code===libLevel;})[0]||{name:"",desc:""};
  document.getElementById("libTitle").textContent="قصص "+LV.name;
  document.getElementById("libSub").textContent=libLevel+" · "+LV.name+" · "+arr.length+" قصة";
  var html="";
  arr.forEach(function(s){
    var pos=S.pos[s.id]||0, tot=s.chapters.length;
    var pct=S.read[s.id]?100:Math.round(pos/tot*100);
    var words=s.chapters.reduce(function(a,c){return a+c.sentences.length;},0);
    html+='<button class="card story" onclick="openStory(\''+s.id+'\')">'+
      '<div class="cover">'+ART[s.art]+
        '<div class="chip">'+s.level+'</div>'+
        (s.source?'<div class="srcchip">'+(s.source.audio?'🔊 ':'')+'VOA · ملك عام</div>':'')+
        (S.read[s.id]?'<div class="done">✓ تمت</div>':'')+
      '</div>'+
      '<div class="body">'+
        '<h3>'+s.title+'</h3>'+
        '<div class="sub">'+s.titleAr+'</div>'+
        '<div class="meta"><span>⏱ '+s.minutes+' دقيقة</span><span>📖 '+tot+' فصول</span><span>💬 '+words+' جملة</span></div>'+
        '<div class="pbar"><i style="width:'+pct+'%"></i></div>'+
      '</div></button>';
  });
  document.getElementById("libList").innerHTML=html;
}

/* ============ القارئ ============ */
var R={story:null,ch:0,playing:false,rate:1,showAr:false,cur:null};
function openStory(id){
  R.story=STORIES.filter(function(s){return s.id===id;})[0];
  R.ch=Math.min(S.pos[id]||0,R.story.chapters.length-1);
  R.showAr=false; R.rate=1; R.playing=false;
  renderChapter(); go("s-read");
}
function closeReader(){stopPlay(); if(R.story)renderLib(); go("s-lib");}
function tokenize(text){
  var out=[],re=/[A-Za-z]+(?:['\u2019-][A-Za-z]+)*/g,m,last=0;
  while((m=re.exec(text))){
    if(m.index>last) out.push({t:text.slice(last,m.index),word:false});
    out.push({t:m[0],word:true,start:m.index,end:m.index+m[0].length});
    last=m.index+m[0].length;
  }
  if(last<text.length) out.push({t:text.slice(last),word:false});
  return out;
}
/* ===== مزامنة الكلمة مع صوت القصة الحقيقي =====
   التوقيت تقديري: بنقسم مدة الـMP3 على الجمل بنسبة طول كل جملة،
   وبعدين على الكلمات جوه الجملة. مش محاذاة صوتية دقيقة كلمة بكلمة. */
var AUDM={};
function audMap(st){
  if(AUDM[st.id]) return AUDM[st.id];
  var list=[],total=0;
  st.chapters.forEach(function(c,ci){
    c.sentences.forEach(function(s,si){
      var len=Math.max(10,s.en.replace(/\s+/g," ").length+(/[.!?]$/.test(s.en)?14:0));
      list.push({ch:ci,si:si,len:len});
      total+=len;
    });
  });
  var acc=0;
  list.forEach(function(x){ x.a=acc/total; acc+=x.len; x.b=acc/total; });
  AUDM[st.id]={list:list,total:total};
  return AUDM[st.id];
}
function syncAudio(au,st){
  var hint=document.getElementById("rSync");
  if(!au.duration||!isFinite(au.duration)) return;
  var m=audMap(st),p=au.currentTime/au.duration,cur=null;
  for(var i=0;i<m.list.length;i++){ if(p>=m.list[i].a&&p<m.list[i].b){ cur=m.list[i]; break; } }
  var all=document.querySelectorAll("#rText .w.speaking");
  for(var z=0;z<all.length;z++) all[z].classList.remove("speaking");
  if(!cur) return;
  if(cur.ch!==R.ch){
    if(hint) hint.textContent="الصوت دلوقتي في الفصل "+(cur.ch+1)+" — تقدر تتنقل له من زرار «الفصل اللي بعده»";
    return;
  }
  if(hint) hint.textContent="الكلمة اللي بتتقال بتتظلل مع الصوت";
  var el=document.querySelector('#rText .sent[data-s="'+cur.si+'"]');
  if(!el) return;
  var ws=el.querySelectorAll(".w");
  if(!ws.length) return;
  var local=(p-cur.a)/Math.max(0.0001,cur.b-cur.a);
  var idx=Math.min(ws.length-1,Math.max(0,Math.floor(local*ws.length)));
  ws[idx].classList.add("speaking");
}
/* ===== اسمع الأول: مشهد صوتي قصير قبل القراءة ===== */
var LF={timer:null};
function listenFirst(au,st,btn){
  if(LF.timer){ clearTimeout(LF.timer); LF.timer=null; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  if(au){
    try{ au.pause(); }catch(e){}
    au.currentTime=0;
    au.play().catch(function(){});
    if(btn) btn.textContent="🎧 بسمّعك… ١٠ ثواني";
    LF.timer=setTimeout(function(){
      try{ au.pause(); }catch(e){}
      if(btn) btn.textContent="🎧 اسمع الأول · أول ١٠ ثواني";
      LF.timer=null;
    },10000);
    return;
  }
  // مفيش صوت أصلي: نسمّع أول جملتين بالـTTS
  var ch=st.chapters[R.ch], txt=ch.sentences.slice(0,2).map(function(s){return s.en;}).join(" ");
  if(btn) btn.textContent="🎧 بسمّعك…";
  speak(txt,"en-US",0.85,function(){ if(btn) btn.textContent="🎧 اسمع الأول · أول ١٠ ثواني"; });
}
function renderChapter(){
  var st=R.story,ch=st.chapters[R.ch];
  document.getElementById("rTitle").textContent=st.title;
  document.getElementById("rChap").textContent=ch.title;
  document.getElementById("rProg").style.width=Math.round((R.ch+1)/st.chapters.length*100)+"%";
  document.getElementById("rArt").innerHTML=ART[st.art];
  var ab=document.getElementById("rAudio");
  if(ab){
    if(st.source&&st.source.audio){
      ab.innerHTML='<div class="audwrap"><div class="audttl">🔊 صوت القصة الأصلي · VOA</div>'+
        '<audio id="rAudioEl" controls preload="metadata" src="'+st.source.audio+'"></audio>'+
        '<div class="audsync" id="rSync">شغّل الصوت، والكلمة اللي بتتقال بتتظلل لوحدها</div>'+
        '<div class="audcred">'+st.source.name+' · '+st.source.license+'</div></div>';
      var au=document.getElementById("rAudioEl");
      if(au){
        au.addEventListener("timeupdate",function(){ syncAudio(au,st); });
        au.addEventListener("play",function(){ if(window.speechSynthesis) speechSynthesis.cancel(); });
      }
      ab.innerHTML=ab.innerHTML+'<button class="listenb" id="listenFirst">🎧 اسمع الأول · أول ١٠ ثواني</button>';
      var lb=document.getElementById("listenFirst");
      if(lb) lb.onclick=function(){ listenFirst(au,st,lb); };
    } else {
      ab.innerHTML='<div class="audwrap"><div class="audttl">🎧 اسمع الأول</div>'+
        '<button class="listenb" id="listenFirst">🎧 اسمع الأول · أول جملتين</button>'+
        '<div class="audsync">اسمع قبل ما تقرا، وبعدها اقرا وإنت فاهم.</div></div>';
      var lb2=document.getElementById("listenFirst");
      if(lb2) lb2.onclick=function(){ listenFirst(null,st,lb2); };
    }
  }
  var html="",si=0;
  ch.sentences.forEach(function(sen){
    html+='<span class="sent" data-s="'+si+'">';
    tokenize(sen.en).forEach(function(tk,wi){
      if(tk.word){
        var key=tk.t.replace(/[\u2019]/g,"'").toLowerCase();
        var saved=S.words[key]?' saved':'';
        html+='<span class="w'+saved+'" data-s="'+si+'" data-w="'+wi+'">'+tk.t+'</span>';
      } else {
        html+=tk.t;
      }
    });
    html+='<span class="ar">'+sen.ar+'</span></span>';
    si++;
  });
  var box=document.getElementById("rText");
  box.innerHTML=html;
  box.classList.toggle("showar",R.showAr);
  document.getElementById("rAr").classList.toggle("on",R.showAr);
  document.getElementById("rSpeed").textContent="سرعة "+R.rate+"×";
  document.getElementById("rPlay").textContent="▶ اتكلم";
  document.getElementById("rPrev").disabled=R.ch===0;
  document.getElementById("rPrev").style.opacity=R.ch===0?".4":"1";
  document.getElementById("rNext").textContent=(R.ch===st.chapters.length-1)?(lessonOf(st.id)?"كويز القصة ›":"كلمات القصة ›"):"الفصل اللي بعده ›";
  R.sent=0;
}
function wordsOf(si){
  var els=document.querySelectorAll('#rText .w[data-s="'+si+'"]');
  var sen=R.story.chapters[R.ch].sentences[si].en;
  var toks=tokenize(sen).filter(function(t){return t.word;});
  var out=[];
  els.forEach(function(el,i){out.push({el:el,start:toks[i].start,len:toks[i].t.length,text:toks[i].t});});
  return out;
}
function clearHL(){document.querySelectorAll("#rText .w.on").forEach(function(e){e.classList.remove("on");});}
function setActive(words,i){
  clearHL();
  if(!words[i])return;
  words[i].el.classList.add("on");
  var r=words[i].el.getBoundingClientRect();
  if(r.top<120||r.bottom>window.innerHeight-140){words[i].el.scrollIntoView({block:"center",behavior:"smooth"});}
}
function durOf(t){return (105+58*t.length)/R.rate;}
var playTimers=[];
function clearTimers(){playTimers.forEach(clearTimeout);playTimers=[];}
function stopPlay(){
  R.playing=false;
  clearTimers();
  if(synth){try{synth.cancel();}catch(e){}}
  clearHL();
  var b=document.getElementById("rPlay"); if(b)b.textContent="▶ اتكلم";
}
function startPlay(){
  if(R.playing){stopPlay();return;}
  R.playing=true;
  document.getElementById("rPlay").textContent="⏸ وقف";
  speakSentence(R.sent||0);
}
function speakSentence(i){
  var ch=R.story.chapters[R.ch];
  if(i>=ch.sentences.length){stopPlay();onChapterFinished();return;}
  R.sent=i;
  var sen=ch.sentences[i].en;
  var words=wordsOf(i);
  if(!synth){ // بدون صوت: امشي بالكلمات بالتوقيت
    runTimers(words,i); return;
  }
  var u=new SpeechSynthesisUtterance(sen);
  u.lang="en-US"; u.voice=voiceUS; u.rate=R.rate;
  var usedB=false;
  u.onboundary=function(e){
    if(e.name&&e.name!=="word")return;
    usedB=true; clearTimers();
    var ci=e.charIndex||0,idx=0;
    for(var k=0;k<words.length;k++){if(words[k].start<=ci)idx=k;}
    setActive(words,idx);
  };
  u.onstart=function(){if(!usedB)runTimers(words,i);};
  u.onend=function(){clearTimers();if(R.playing)speakSentence(i+1);};
  u.onerror=function(){clearTimers();if(R.playing){stopPlay();}};
  try{synth.cancel();}catch(e){}
  synth.speak(u);
}
function runTimers(words,i){
  clearTimers();
  var t=0;
  words.forEach(function(w,k){
    playTimers.push(setTimeout(function(){setActive(words,k);},t));
    t+=durOf(w.text);
  });
  playTimers.push(setTimeout(function(){ if(R.playing && !synth) speakSentence(i+1); },t+250));
}
function onChapterFinished(){
  var st=R.story;
  if(R.ch<st.chapters.length-1){
    S.pos[st.id]=R.ch+1; save();
    R.ch++; renderChapter(); toast("الفصل خلص ✓");
    window.scrollTo({top:0,behavior:"smooth"});
  } else {
    S.read[st.id]=true; S.pos[st.id]=st.chapters.length; save();
    renderHome();
    toast("خلصت القصة 🎉");
    setTimeout(function(){openWords(st.id);},700);
  }
}
document.getElementById("rPlay").addEventListener("click",startPlay);
document.getElementById("rSpeed").addEventListener("click",function(){
  R.rate=R.rate===1?0.8:(R.rate===0.8?1.2:1);
  this.textContent="سرعة "+R.rate+"×";
  if(R.playing){stopPlay();startPlay();}
});
document.getElementById("rAr").addEventListener("click",function(){
  R.showAr=!R.showAr;
  document.getElementById("rText").classList.toggle("showar",R.showAr);
  this.classList.toggle("on",R.showAr);
});
document.getElementById("rWords").addEventListener("click",function(){openWords(R.story.id);});
document.getElementById("rPrev").addEventListener("click",function(){
  if(R.ch===0)return; stopPlay(); R.ch--; renderChapter(); window.scrollTo(0,0);
});
document.getElementById("rNext").addEventListener("click",function(){
  stopPlay();
  if(R.ch===R.story.chapters.length-1){
    if(lessonOf(R.story.id)){startQuiz();}else{openWords(R.story.id);}
    return;
  }
  R.ch++; S.pos[R.story.id]=Math.max(S.pos[R.story.id]||0,R.ch); save();
  renderChapter(); window.scrollTo(0,0);
});
document.getElementById("rText").addEventListener("click",function(e){
  var el=e.target.closest(".w"); if(!el)return;
  var si=+el.dataset.s, wi=+el.dataset.w;
  var sen=R.story.chapters[R.ch].sentences[si].en;
  openSheet(el.textContent,si,sen);
});
