/* ============ حصيلتي: تغطية حصيلة الكلمات لكل مستوى ============ */
var vocabLevel="A1";

function vocabList(code){
  var arr=(typeof VOCAB!=="undefined" && VOCAB[code]) ? VOCAB[code] : [];
  return arr.map(function(p){return {w:p[0], ar:p[1], key:norm(p[0])};});
}
function levelCoverage(code){
  var list=vocabList(code), learned=0;
  list.forEach(function(it){ if(S.words[it.key]) learned++; });
  return {total:list.length, learned:learned, left:Math.max(0,list.length-learned)};
}
function storyCoverage(code){
  var txt=STORIES.filter(function(s){return s.level===code;}).map(function(s){
    return s.chapters.map(function(c){return c.sentences.map(function(x){return x.en;}).join(" ");}).join(" ");
  }).join(" ").toLowerCase();
  var set={}, m=txt.match(/[a-z']+/g)||[];
  m.forEach(function(w){set[w]=1;});
  var hit=0, list=vocabList(code);
  list.forEach(function(it){ if(set[it.key] || set[it.key+"s"]) hit++; });
  return {covered:hit, total:list.length, stories:STORIES.filter(function(s){return s.level===code;}).length};
}
function renderVocab(){
  var box=document.getElementById("vocabLevels");
  if(!box) return;
  if(!vocabList(vocabLevel).length) vocabLevel=LEVELS[0].code;
  var chips="";
  LEVELS.forEach(function(L){
    var c=levelCoverage(L.code);
    var pct=c.total?Math.round(c.learned/c.total*100):0;
    chips+='<button class="lvchip'+(L.code===vocabLevel?" on":"")+'" onclick="setVocabLevel(\''+L.code+'\')">'+L.code+' · '+L.name+'<b>'+pct+'%</b></button>';
  });
  box.innerHTML=chips;

  var cov=levelCoverage(vocabLevel), sc=storyCoverage(vocabLevel);
  var pct=cov.total?Math.round(cov.learned/cov.total*100):0;
  document.getElementById("vocabSub").textContent="حصيلة "+vocabLevel+" · "+cov.total+" كلمة أساسية";
  document.getElementById("vocabCard").innerHTML=
    '<div class="ringwrap"><div class="ring" style="--p:'+pct+'"><span>'+pct+'%</span></div>'+
    '<div class="ringtxt"><b>'+cov.learned+'</b> من '+cov.total+' كلمة اتعلمتها<div class="muted">فاضل '+cov.left+' كلمة توصل لتغطية كاملة</div></div></div>'+
    '<div class="covline">📚 قصص المستوى ('+sc.stories+' قصة) بتغطي <b>'+sc.covered+'</b> كلمة من الحصيلة</div>'+
    '<div class="covbtns"><button class="play" onclick="openLevel(\''+vocabLevel+'\')">اقرأ قصة</button>'+
    '<button class="ghost" onclick="startCards()">راجع كلماتك 🃏</button></div>';
  renderVocabList();
}
function setVocabLevel(code){vocabLevel=code;vocabShown=VOCAB_PAGE;renderVocab();}
var VOCAB_PAGE=30, vocabShown=30, vocabLastQ="";
function renderVocabList(){
  var box=document.getElementById("vocabList");
  if(!box) return;
  var qEl=document.getElementById("vocabSearch");
  var q=((qEl||{}).value||"").trim().toLowerCase();
  if(q!==vocabLastQ){ vocabLastQ=q; vocabShown=VOCAB_PAGE; }
  var list=vocabList(vocabLevel).filter(function(it){
    return !q || it.key.indexOf(q)>-1 || (it.ar||"").indexOf(q)>-1;
  });
  if(!list.length){box.innerHTML='<div class="card empty">مفيش كلمة بالبحث ده</div>';return;}
  var html="";
  /* 608 كلمة في قايمة واحدة = 65 شاشة سكرول. 30 في المرة + «شوف المزيد» */
  if(vocabShown<=0) vocabShown=VOCAB_PAGE;
  var shownList=list.slice(0,vocabShown);
  shownList.forEach(function(it){
    var saved=!!S.words[it.key];
    html+='<div class="card rowcard vrow'+(saved?" saved":"")+'">'+
      '<div style="flex:1;min-width:0"><div class="en">'+it.w+'</div><div class="ar">'+it.ar+'</div></div>'+
      '<button class="spk" onclick="speak(\''+it.w.replace(/'/g,"")+'\',\'en-US\',0.8)">🔊</button>'+
      '<button class="spk'+(saved?" on":"")+'" onclick="toggleVocabWord(\''+it.key+'\',\''+it.w.replace(/'/g,"")+'\',this)">'+(saved?"✓":"＋")+'</button>'+
    '</div>';
  });
  if(list.length>shownList.length){
    html+='<button class="ghost" style="width:100%;margin:10px 0 4px" onclick="vocabMore()">شوف المزيد ('+leftWords(list.length-shownList.length)+')</button>';
  }
  box.innerHTML=html;
}
function vocabMore(){ vocabShown+=VOCAB_PAGE; renderVocabList(); }
function leftWords(n){
  if(n===1) return 'كلمة واحدة فاضلة';
  if(n===2) return 'كلمتين فاضلتين';
  if(n>=3&&n<=10) return n+' كلمات فاضلة';
  return n+' كلمة فاضلة';
}
function toggleVocabWord(key,en,btn){
  if(S.words[key]){
    var _snap=JSON.parse(JSON.stringify(S.words[key]));
    delete S.words[key];
    if(typeof hkUndoBar==="function") hkUndoBar('اتشالت «'+(_snap.en||key)+'»',function(){ S.words[key]=_snap; save(); try{renderVocab();}catch(e){} try{renderMine();}catch(e){} try{renderHome();}catch(e){} });
    else toast("اتشالت من مكتبتك");
  }
  else{S.words[key]={en:en,ar:(VOCAB[vocabLevel]||[]).filter(function(p){return norm(p[0])===key;}).map(function(p){return p[1];})[0]||"",story:"",ctx:"",ts:Date.now()};toast("اتضافت لمكتبتك ✓");}
  save();renderVocab();renderHome();renderMine();
}
