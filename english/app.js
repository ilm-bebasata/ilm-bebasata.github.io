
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
var SCREENS=["s-levels","s-lib","s-read","s-words","s-vocab","s-mine","s-cards"];
var NAVMAP={"s-levels":"s-levels","s-lib":"s-levels","s-vocab":"s-vocab","s-mine":"s-mine","s-cards":"s-cards"};
function go(id){
  if(current==="s-read" && id!=="s-read") stopPlay();
  SCREENS.forEach(function(s){var el=document.getElementById(s);if(el)el.classList.toggle("on",s===id);});
  current=id;
  var nav=NAVMAP[id]||"s-levels";
  document.querySelectorAll(".nav button").forEach(function(b){b.classList.toggle("on",b.dataset.nav===nav);});
  var hideNav=(id==="s-read"||id==="s-words"||id==="s-lib");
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
  document.getElementById("stLevel").textContent=lv;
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
  var L=libLevel==="A1"?"مبتدئ · A1":"متوسط · B1";
  document.getElementById("libTitle").textContent=libLevel==="A1"?"قصص المبتدئ":"قصص المتوسط";
  document.getElementById("libSub").textContent=L+" · "+arr.length+" قصة";
  var html="";
  arr.forEach(function(s){
    var pos=S.pos[s.id]||0, tot=s.chapters.length;
    var pct=S.read[s.id]?100:Math.round(pos/tot*100);
    var words=s.chapters.reduce(function(a,c){return a+c.sentences.length;},0);
    html+='<button class="card story" onclick="openStory(\''+s.id+'\')">'+
      '<div class="cover">'+ART[s.art]+
        '<div class="chip">'+s.level+'</div>'+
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
function renderChapter(){
  var st=R.story,ch=st.chapters[R.ch];
  document.getElementById("rTitle").textContent=st.title;
  document.getElementById("rChap").textContent=ch.title;
  document.getElementById("rProg").style.width=Math.round((R.ch+1)/st.chapters.length*100)+"%";
  document.getElementById("rArt").innerHTML=ART[st.art];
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
  document.getElementById("rNext").textContent=(R.ch===st.chapters.length-1)?"كلمات القصة ›":"الفصل اللي بعده ›";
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
  if(R.ch===R.story.chapters.length-1){openWords(R.story.id);return;}
  R.ch++; S.pos[R.story.id]=Math.max(S.pos[R.story.id]||0,R.ch); save();
  renderChapter(); window.scrollTo(0,0);
});
document.getElementById("rText").addEventListener("click",function(e){
  var el=e.target.closest(".w"); if(!el)return;
  var si=+el.dataset.s, wi=+el.dataset.w;
  var sen=R.story.chapters[R.ch].sentences[si].en;
  openSheet(el.textContent,si,sen);
});
