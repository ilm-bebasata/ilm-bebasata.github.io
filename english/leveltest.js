/*!
 * حكايات — leveltest.js v2
 * وحدة مستقلة: اختبار تحديد المستوى التكيّفي (بلوك لكل مستوى + صعوبة بتتحرك جوه البلوك)
 * + تغيير المستوى من غير مسح أي تقدم + مسح صريح.
 * ES5 · ملف واحد · بدون مكتبات · بدون شبكة · localStorage بمفاتيح hk_
 * لا يعدّل index.html ولا يمسح مفاتيح التطبيق (ilm_hakayat_v1).
 */
(function(){
"use strict";
if (window.HKLevelTest && window.HKLevelTest.__v >= 5) return;

var VERSION = 5;
var ORDER = ["A1","A2","B1","B2","C1","C2"];
var TOTAL = 20; /* 20 سؤال، بلوكات لكل مستوى (BLUEPRINT تحت) */
var START = 0; /* A1: الاختبار بيبدأ من الأسهل */

var K_TEST  = "hk_leveltest_v1";
var K_PROG  = "hk_progress_v1";
var K_LEVEL = "hk_level_v1";
var K_LAST  = "hk_last_level";
var K_LANG  = "hk_lang_v1";
var K_APP   = "ilm_hakayat_v1";

/* ---------- نصوص ---------- */
var T = {
  ar: {
    entryTitle: "مش عارف مستواك؟",
    homeTitle: "مستواك الحقيقي في دقيقتين",
    entrySub: TOTAL + " سؤال · دقيقتين · النتيجة A1–C2",
    entryBtn: "اختبار تحديد المستوى",
    entryCur: "مستواك الحالي: ",
    title: "تحديد المستوى",
    close: "إغلاق",
    back: "رجوع",
    homeBest: "أحسن نتيجة ليك: ",
    homeNone: "لسه معملتش الاختبار",
    start: "ابدأ الاختبار",
    resume: "كمّل الاختبار",
    change: "غيّر مستواي",
    reset: "مسح تقدم الاختبار",
    q: "سؤال",
    of: "من",
    pickHint: "اختار إجابة واحدة",
    next: "التالي",
    correct: "صح",
    wrong: "الإجابة الصح: ",
    reading: "اقرا واختار",
    vocab: "اختار المعنى الصح",
    resultTitle: "نتيجتك",
    yourLevel: "مستواك",
    resultBtn: "ابدأ من مستوى ",
    again: "أعد الاختبار",
    score: "إجابات صح",
    changeTitle: "غيّر مستواك",
    changeHint: "كلماتك وقصصك مش هيتلمسوا. كل مستوى ليه حصيلته لوحده.",
    keepLine: "محفوظ معاك: ",
    word: "كلمة",
    story: "قصة",
    day: "يوم نشاط",
    now: "مستواك الحالي",
    pick: "اختار",
    chosen: "متختار",
    confirmChange: "غيّر لمستوى ",
    changedTo: "المستوى بقى ",
    changedKeep: "كل حاجة محفوظة زي ما هي: ",
    openStories: "افتح قصص ",
    done: "تمام",
    resetTitle: "مسح تقدم الاختبار",
    resetWarn: "ده هيمسح حاجات معينة بس. اقرا القائمة قبل ما تأكد.",
    resetRemoves: "هيمسح:",
    resetKeeps: "مش هيمسح:",
    r1: "نتيجة اختبار المستوى",
    r2: "سجل المحاولات",
    r3: "تقدمك داخل الاختبار (لو لسه مكمّلتوش)",
    r4: "المستوى المختار يرجع A1",
    k1: "الكلمات المحفوظة",
    k2: "القصص اللي خلصتها",
    k3: "سجل نشاطك",
    k4: "مكانك في كل قصة",
    resetGo: "امسح دلوقتي",
    resetSure: "متأكد؟ مفيش رجوع.",
    resetYes: "أيوه، امسح",
    resetNo: "لا، رجعني",
    resetDone: "اتمسح. كلماتك وقصصك زي ما هما.",
    cancel: "إلغاء",
    attempts: "محاولة",
    none: "مفيش",
    saved: "اتحفظ",
    lockNote: "المستويات الأعلى بتتفتح لما تعدّي اختبار المستوى في المسار.",
    lockNoteResult: "مستوى {X} بيتفتح لما تعدّي اختبار المستوى في المسار. مستواك زي ما هو: {Y}."
  },
  en: {
    entryTitle: "Not sure of your level?",
    homeTitle: "Your real level in two minutes",
    entrySub: "12 questions · 2 minutes · A1–C2",
    entryBtn: "Placement test",
    entryCur: "Current level: ",
    title: "Placement test",
    close: "Close",
    back: "Back",
    homeBest: "Best result: ",
    homeNone: "No test yet",
    start: "Start test",
    resume: "Resume test",
    change: "Change my level",
    reset: "Reset test progress",
    q: "Question",
    of: "of",
    pickHint: "Pick one answer",
    next: "Next",
    correct: "Correct",
    wrong: "Answer: ",
    reading: "Read and choose",
    vocab: "Choose the right word",
    resultTitle: "Your result",
    yourLevel: "Your level",
    resultBtn: "Start at ",
    again: "Retake",
    score: "correct",
    changeTitle: "Change your level",
    changeHint: "Your words, stories and streak stay. Each level keeps its own progress.",
    keepLine: "Kept: ",
    word: "words",
    story: "stories",
    day: "day streak",
    now: "current",
    pick: "Choose",
    chosen: "selected",
    confirmChange: "Switch to ",
    changedTo: "Level is now ",
    changedKeep: "Everything is kept: ",
    openStories: "Open ",
    done: "Done",
    resetTitle: "Reset test progress",
    resetWarn: "This removes a few things only. Read the list before you confirm.",
    resetRemoves: "Removes:",
    resetKeeps: "Keeps:",
    r1: "Placement test result",
    r2: "Attempt history",
    r3: "In-progress test (if unfinished)",
    r4: "Chosen level (back to A1)",
    k1: "Saved words",
    k2: "Finished stories",
    k3: "Your streak",
    k4: "Your place in each story",
    resetGo: "Reset now",
    resetSure: "Sure? This cannot be undone.",
    resetYes: "Yes, reset",
    resetNo: "No, take me back",
    resetDone: "Done. Your words, stories and streak are untouched.",
    cancel: "Cancel",
    attempts: "attempts",
    none: "none",
    saved: "Saved",
    lockNote: "Higher levels open when you pass the level exam on the path.",
    lockNoteResult: "{X} opens when you pass the level exam on the path. Your level stays {Y}."
  }
};
function langKey(){
  var v = null;
  try { v = localStorage.getItem(K_LANG); } catch(e){}
  if (v) {
    v = String(v).toLowerCase();
    if (v.indexOf("en") === 0 || v === "english" || v === "ltr") return "en";
  }
  return "ar";
}
function t(k){
  var L = T[langKey()] || T.ar;
  return (L[k] !== undefined) ? L[k] : (T.ar[k] !== undefined ? T.ar[k] : k);
}

/* نصوص الاختبار التكيّفي — برة جدول T عشان تفضل مستقلة */
var AD = {
  ar: {
    homeSub: TOTAL + " سؤال \u00b7 دقيقتين \u00b7 النتيجة A1\u2013C2",
    note: "الأسئلة بتصعب لما تجاوب صح وبتسهل لما تغلط، ومستواك هو أعلى مستوى تعدّيه.",
    why: "مستواك = أعلى مستوى عدّيت فيه 70٪ من أسئلته، والاختبار بيقف عند أول مستوى متعديتوش.",
    blocks: "المستويات",
    passed: "عدّيته",
    notPassed: "متعدّاش",
    untested: "مش متسأل",
    left: "إجابات صح"
  },
  en: {
    homeSub: TOTAL + " questions \u00b7 2 minutes \u00b7 A1\u2013C2",
    note: "Questions get harder when you answer right and easier when you miss. Your level is the highest block you pass.",
    why: "Your level = the highest block where you got 70% or more. The test stops climbing at the first block you miss.",
    blocks: "Blocks",
    passed: "passed",
    notPassed: "not passed",
    untested: "not tested",
    left: "correct"
  }
};
function ad(k){
  var L = AD[langKey()] || AD.ar;
  return (L[k] !== undefined) ? L[k] : (AD.ar[k] !== undefined ? AD.ar[k] : k);
}
/* النص الإنجليزي القديم كان مكتوب فيه 12 سؤال */
try { T.en.entrySub = TOTAL + " questions \u00b7 2 minutes \u00b7 A1\u2013C2"; } catch (e) {}

/* ---------- تخزين آمن ---------- */
function rd(k){
  try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : null; } catch(e){ return null; }
}
function wr(k, o){
  try { localStorage.setItem(k, JSON.stringify(o)); return true; } catch(e){ return false; }
}
function del(k){ try { localStorage.removeItem(k); } catch(e){} }

/* ---------- جسر مع بيانات التطبيق (قراءة فقط) ---------- */
function appState(){
  if (window.S && typeof window.S === "object") return window.S;
  var s = rd(K_APP);
  if (!s || typeof s !== "object") s = {};
  if (!s.words) s.words = {};
  if (!s.read) s.read = {};
  if (!s.pos) s.pos = {};
  if (!s.streak) s.streak = {n:0,last:""};
  return s;
}
function norm(w){ return String(w || "").toLowerCase().replace(/^\s+|\s+$/g, ""); }
function appCounts(){
  var s = appState();
  return {
    words: Object.keys(s.words || {}).length,
    stories: Object.keys(s.read || {}).length,
    streak: (s.streak && s.streak.n) || 0
  };
}
function levelWords(code){
  var s = appState(), v = window.VOCAB, list = (v && v[code]) ? v[code] : [];
  var learned = 0, i;
  for (i = 0; i < list.length; i++) { if (s.words[norm(list[i][0])]) learned++; }
  return { learned: learned, total: list.length };
}
function levelStories(code){
  var arr = window.STORIES || [], read = appState().read || {}, done = 0, total = 0, i;
  for (i = 0; i < arr.length; i++) {
    if (arr[i].level === code) { total++; if (read[arr[i].id]) done++; }
  }
  return { read: done, total: total };
}
function currentLevel(){
  var v = null;
  try { v = localStorage.getItem(K_LEVEL); } catch(e){}
  if (v && ORDER.indexOf(v) >= 0) return v;
  try { v = localStorage.getItem(K_LAST); } catch(e){}
  if (v && ORDER.indexOf(v) >= 0) return v;
  return "A1";
}

/* ---------- القفل: hk_unlocked_v1 هو المصدر الوحيد للحقيقة ---------- */
/* أعلى مستوى اتفتح بنجاح اختبار المستوى في المسار (hk-level-exam.js بيكتبه). */
function unlockedIdx(){
  var v = null;
  try { v = String(localStorage.getItem("hk_unlocked_v1") || "").toUpperCase(); } catch(e){ v = ""; }
  return ORDER.indexOf(v);
}
function hasLevel(){
  var v = null;
  try { v = localStorage.getItem(K_LEVEL); } catch(e){}
  if (v && ORDER.indexOf(v) >= 0) return true;
  try { v = localStorage.getItem(K_LAST); } catch(e){}
  return !!(v && ORDER.indexOf(v) >= 0);
}
/* المستويات المسموح النقل ليها: مستواك الحالي أو أعلى مستوى مفتوح، أيهما أعلى.
   لسه مفيش مستوى محفوظ = اختيار أول، كله متاح (زي شاشة اختيار المستوى). */
function maxAllowedIdx(){
  if (!hasLevel()) return ORDER.length - 1;
  var u = ORDER.indexOf(currentLevel()), un = unlockedIdx();
  return un > u ? un : u;
}
function canGo(code){
  var i = ORDER.indexOf(String(code || "").toUpperCase());
  if (i < 0) return false;
  return i <= maxAllowedIdx();
}

/* ---------- بنك الأسئلة: 6 مفردات + فقرة قراءة لكل مستوى ---------- */
/* k: "v" مفردات/قواعد · "g" فقرة قراءة بفراغ */
var BANK = [
  {id:"A1-1", l:"A1", k:"v", q:"I ___ a student.", o:["am","is","are","be"], a:0},
  {id:"A1-2", l:"A1", k:"v", q:"She ___ two brothers.", o:["have","has","is","are"], a:1},
  {id:"A1-3", l:"A1", k:"v", q:"This is my ___ . He is a doctor.", o:["father","mother","sister","family"], a:0},
  {id:"A1-4", l:"A1", k:"v", q:"I drink ___ every morning.", o:["water","bread","rice","chair"], a:0},
  {id:"A1-5", l:"A1", k:"v", q:"The opposite of \"big\" is ___.", o:["small","tall","long","new"], a:0},
  {id:"A1-6", l:"A1", k:"v", q:"We go to school ___ Monday.", o:["on","in","at","to"], a:0},
  {id:"A1-7", l:"A1", k:"g", q:"Sara is ten years old. She ___ in Cairo with her family. She likes cats.", o:["lives","live","living","lived"], a:0},
  {id:"A1-8", l:"A1", k:"g", q:"My room is small. There ___ two windows and a bed.", o:["is","are","be","am"], a:1},

  {id:"A2-1", l:"A2", k:"v", q:"I'm looking ___ my keys. I can't find them.", o:["after","for","at","up"], a:1},
  {id:"A2-2", l:"A2", k:"v", q:"He ___ to work by bus every day.", o:["go","goes","going","gone"], a:1},
  {id:"A2-3", l:"A2", k:"v", q:"It's very hot today, ___?", o:["is it","isn't it","does it","doesn't it"], a:1},
  {id:"A2-4", l:"A2", k:"v", q:"She has lived here ___ 2019.", o:["for","since","from","at"], a:1},
  {id:"A2-5", l:"A2", k:"v", q:"Could you ___ me the salt, please?", o:["pass","passes","passing","passed"], a:0},
  {id:"A2-6", l:"A2", k:"v", q:"The film was boring, so we ___ early.", o:["left","leave","leaving","leaves"], a:0},
  {id:"A2-7", l:"A2", k:"g", q:"Last weekend we ___ my grandmother. We ate lunch and talked for hours.", o:["visit","visited","visiting","visits"], a:1},
  {id:"A2-8", l:"A2", k:"g", q:"I'd like ___ a ticket to Alexandria, please.", o:["buy","buying","to buy","bought"], a:2},

  {id:"B1-1", l:"B1", k:"v", q:"If I ___ more time, I would learn another language.", o:["have","had","will have","having"], a:1},
  {id:"B1-2", l:"B1", k:"v", q:"The meeting has been put ___ until Thursday.", o:["off","out","up","down"], a:0},
  {id:"B1-3", l:"B1", k:"v", q:"She's the person ___ helped me most.", o:["which","who","whose","whom"], a:1},
  {id:"B1-4", l:"B1", k:"v", q:"I'm used to ___ up early.", o:["get","getting","got","gets"], a:1},
  {id:"B1-5", l:"B1", k:"v", q:"He apologized ___ being late.", o:["of","for","about","with"], a:1},
  {id:"B1-6", l:"B1", k:"v", q:"By the time we arrived, the film ___.", o:["started","has started","had started","starts"], a:2},
  {id:"B1-7", l:"B1", k:"g", q:"When I was a child, my family ___ to the coast every summer.", o:["used to go","use to go","was used to go","used going"], a:0},
  {id:"B1-8", l:"B1", k:"g", q:"She asked me ___ I had finished the report.", o:["that","if","what","which"], a:1},

  {id:"B2-1", l:"B2", k:"v", q:"The evidence ___ that the policy failed.", o:["suggests","insists","announces","mentions"], a:0},
  {id:"B2-2", l:"B2", k:"v", q:"___ the bad weather, the event went ahead.", o:["Despite","Although","However","Whereas"], a:0},
  {id:"B2-3", l:"B2", k:"v", q:"She was ___ to accept the offer, but she had no choice.", o:["reluctant","reluctantly","reluctance","reluct"], a:0},
  {id:"B2-4", l:"B2", k:"v", q:"Hardly ___ the room when the phone rang.", o:["had he entered","he had entered","did he enter","he entered"], a:0},
  {id:"B2-5", l:"B2", k:"v", q:"We need to ___ the costs before we commit.", o:["estimate","estimating","estimation","estimated"], a:0},
  {id:"B2-6", l:"B2", k:"v", q:"The plan was turned ___ by the committee.", o:["down","off","out","away"], a:0},
  {id:"B2-7", l:"B2", k:"g", q:"Although the theory is widely ___ , few researchers can explain it in simple terms.", o:["accepted","accepting","acceptance","accepts"], a:0},
  {id:"B2-8", l:"B2", k:"g", q:"The more you practise, ___ confident you become.", o:["the most","the more","more","most"], a:1},

  {id:"C1-1", l:"C1", k:"v", q:"The findings ___ previous assumptions about memory.", o:["undermine","underlie","undertake","understate"], a:0},
  {id:"C1-2", l:"C1", k:"v", q:"She spoke with a ___ that left no room for doubt.", o:["conviction","convinced","convincingly","convince"], a:0},
  {id:"C1-3", l:"C1", k:"v", q:"The proposal was met with ___ criticism.", o:["scathing","scathed","scathe","scathes"], a:0},
  {id:"C1-4", l:"C1", k:"v", q:"___ on the evidence, the conclusion seems sound.", o:["Based","Basing","Base","To base"], a:0},
  {id:"C1-5", l:"C1", k:"v", q:"He was ___ to admit that he had been wrong.", o:["loath","loathe","loathing","loathsomely"], a:0},
  {id:"C1-6", l:"C1", k:"v", q:"The committee's decision was ___ by public pressure.", o:["prompted","prompting","prompt","prompts"], a:0},
  {id:"C1-7", l:"C1", k:"g", q:"The novel's ending is deliberately ___ , leaving readers to decide what actually happened.", o:["ambiguous","ambiguity","ambiguously","ambiguities"], a:0},
  {id:"C1-8", l:"C1", k:"g", q:"Not until much later ___ how much the mistake had cost.", o:["did we realise","we realised","we did realise","realised we"], a:0},

  {id:"C2-1", l:"C2", k:"v", q:"His argument, however ___ , failed to convince the jury.", o:["cogent","cogency","cogently","cogitate"], a:0},
  {id:"C2-2", l:"C2", k:"v", q:"The government's response was widely seen as ___ , offering no real remedy.", o:["perfunctory","perfume","perfunctorily","perfunctoriness"], a:0},
  {id:"C2-3", l:"C2", k:"v", q:"Such claims are ___ to empirical verification.", o:["amenable","amenity","amenably","amend"], a:0},
  {id:"C2-4", l:"C2", k:"v", q:"The two accounts are ___ ; neither can be fully reconciled.", o:["disparate","disparity","disparately","disparage"], a:0},
  {id:"C2-5", l:"C2", k:"v", q:"She ___ the criticism, dismissing it as irrelevant.", o:["rebuffed","rebuffing","rebuff","rebuffs"], a:0},
  {id:"C2-6", l:"C2", k:"v", q:"The essay is ___ with historical references.", o:["replete","repletion","repletely","repleteful"], a:0},
  {id:"C2-7", l:"C2", k:"g", q:"The committee's findings were ___ by later research, which exposed several methodological flaws.", o:["superseded","supersede","superseding","supersession"], a:0},
  {id:"C2-8", l:"C2", k:"g", q:"___ had she spoken than the room fell silent.", o:["No sooner","Hardly","Scarcely","Barely"], a:0},
  {id:"A1-9", l:"A1", k:"v", q:"My brother ___ a new bike.", o:["has","have","is","are"], a:0},
  {id:"A1-10", l:"A1", k:"g", q:"We go to school ___ bus every morning.", o:["by","on","in","at"], a:0},
  {id:"A2-9", l:"A2", k:"v", q:"I have lived here ___ three years.", o:["for","since","during","from"], a:0},
  {id:"A2-10", l:"A2", k:"g", q:"If it ___ tomorrow, we will stay at home.", o:["rains","rain","will rain","rained"], a:0},
  {id:"B1-9", l:"B1", k:"v", q:"She is looking forward ___ you again.", o:["to seeing","to see","seeing","see"], a:0},
  {id:"B1-10", l:"B1", k:"g", q:"The report ___ by the manager yesterday.", o:["was written","wrote","is written","has written"], a:0},
  {id:"B2-9", l:"B2", k:"v", q:"By the time we arrived, the committee ___ the proposal.", o:["had approved","has approve","approving","approve"], a:0},
  {id:"B2-10", l:"B2", k:"g", q:"Not until the results were published ___ the scale of the problem.", o:["did we realise","we realised","we did realise","had we realise"], a:0},
  {id:"C1-9", l:"C1", k:"v", q:"His argument was so ___ that few dared to challenge it.", o:["compelling","compelled","compel","compulsion"], a:0},
  {id:"C1-10", l:"C1", k:"g", q:"___ the criticism, the policy remained unchanged.", o:["Despite","Although","However","Whereas"], a:0},
  {id:"C2-9", l:"C2", k:"v", q:"The two theories are mutually ___ ; only one of them can be right.", o:["exclusive","exclusion","excluded","excluding"], a:0},
  {id:"C2-10", l:"C2", k:"g", q:"Were it not ___ your help, we would have failed.", o:["for","of","to","with"], a:0},

  /* دفعة إضافية: 4 أسئلة لكل مستوى — بتدّي البلوك مساحة كافية للأسئلة الإضافية
     اللي بتتسأل بعد أول بلوك يتعدّى، من غير ما يتكرر سؤال في نفس الاختبار. */
  {id:"A1-11", l:"A1", k:"v", q:"There ___ a cat under the table.", o:["is","are","have","has"], a:0},
  {id:"A1-12", l:"A1", k:"v", q:"I ___ TV in the evening.", o:["watch","watches","watching","watched"], a:0},
  {id:"A1-13", l:"A1", k:"g", q:"Ali gets up at seven. He ___ breakfast with his family.", o:["eat","eats","eating","ate"], a:1},
  {id:"A1-14", l:"A1", k:"v", q:"How ___ are you? \u2014 I am twenty.", o:["old","big","much","many"], a:0},

  {id:"A2-11", l:"A2", k:"v", q:"Would you like ___ tea?", o:["some","any","a","many"], a:0},
  {id:"A2-12", l:"A2", k:"v", q:"I ___ my homework when the phone rang.", o:["did","was doing","do","have done"], a:1},
  {id:"A2-13", l:"A2", k:"g", q:"My sister is much ___ than me.", o:["taller","tall","tallest","more tall"], a:0},
  {id:"A2-14", l:"A2", k:"v", q:"Tom is interested ___ music.", o:["in","on","at","for"], a:0},

  {id:"B1-11", l:"B1", k:"v", q:"If you ___ hard, you will pass the exam.", o:["study","studied","will study","studying"], a:0},
  {id:"B1-12", l:"B1", k:"v", q:"She made me ___ the bill.", o:["pay","to pay","paying","paid"], a:0},
  {id:"B1-13", l:"B1", k:"g", q:"It is the best film I have ever ___.", o:["seen","saw","see","seeing"], a:0},
  {id:"B1-14", l:"B1", k:"v", q:"We arrived ___ the station at nine.", o:["at","in","on","to"], a:0},

  {id:"B2-11", l:"B2", k:"v", q:"She denied ___ the file.", o:["taking","to take","take","took"], a:0},
  {id:"B2-12", l:"B2", k:"v", q:"The company ___ a new policy last month.", o:["implemented","implementing","implementation","implement"], a:0},
  {id:"B2-13", l:"B2", k:"g", q:"Had we known about the delay, we ___ differently.", o:["would have planned","would plan","will plan","had planned"], a:0},
  {id:"B2-14", l:"B2", k:"v", q:"The results were ___ with the earlier study.", o:["consistent","consist","consistency","consisting"], a:0},

  {id:"C1-11", l:"C1", k:"v", q:"The proposal was rejected on the ___ that it was too costly.", o:["grounds","ground","grounding","grounded"], a:0},
  {id:"C1-12", l:"C1", k:"v", q:"The committee reached a ___ decision; nobody objected.", o:["unanimous","unanimity","unanimously","unanimousness"], a:0},
  {id:"C1-13", l:"C1", k:"g", q:"So convincing ___ his argument that everyone agreed.", o:["was","it was","was it","did"], a:0},
  {id:"C1-14", l:"C1", k:"v", q:"The evidence ___ a clear pattern.", o:["reveals","reveal","revealing","revelation"], a:0},

  {id:"C2-11", l:"C2", k:"v", q:"The minister's statement was ___ with contradictions.", o:["riddled","riddle","riddling","riddles"], a:0},
  {id:"C2-12", l:"C2", k:"v", q:"Her account was ___ by several witnesses.", o:["corroborated","corroborate","corroborating","corroboration"], a:0},
  {id:"C2-13", l:"C2", k:"g", q:"Only after the hearing ___ the full extent of the fraud.", o:["did the public learn","the public learned","the public did learn","learned the public"], a:0},
  {id:"C2-14", l:"C2", k:"v", q:"The paper offers a ___ critique of the methodology.", o:["trenchant","trenchantly","trenchancy","trench"], a:0},
];
function byId(id){
  for (var i = 0; i < BANK.length; i++) if (BANK[i].id === id) return BANK[i];
  return null;
}

/* ---------- شرح النتيجة بالعربي ---------- */
var RESULT_TXT = {
  ar: {
    A1: "إنت في البداية. بتعرف كلمات وجمل قصيرة، وده بداية كويسة. ابدأ من A1: قصص قصيرة جدًا وكل جملة مترجمة، وهتلاقي فرق سريع.",
    A2: "مستواك A2. بتفهم الجمل الأطول شوية والكلام عن يومك، بس لسه محتاج تبني مفردات. ابدأ من A2.",
    B1: "مستواك B1. بتفهم الفكرة الأساسية في القصص والحوارات اليومية. ابدأ من B1 وهتلاقي القصص مناسبة.",
    B2: "مستواك B2. بتقرأ نصوص أطول وتفهم الآراء والأسباب. ابدأ من B2.",
    C1: "مستواك C1. بتفهم النصوص الطويلة والمعاني الدقيقة. ابدأ من C1.",
    C2: "مستواك C2. متقدم جدًا. ابدأ من C2 وركّز على التعبيرات الدقيقة والفروق الصغيرة."
  },
  en: {
    A1: "You are at the start. You know short sentences and basic words, and that is a fine place to begin. Start at A1: very short stories, every sentence translated.",
    A2: "Your level is A2. You follow longer sentences and talk about your day, but you still need vocabulary. Start at A2.",
    B1: "Your level is B1. You get the main idea of everyday stories and dialogues. Start at B1.",
    B2: "Your level is B2. You read longer texts and follow opinions and reasons. Start at B2.",
    C1: "Your level is C1. You understand long texts and fine shades of meaning. Start at C1.",
    C2: "Your level is C2. Very advanced. Start at C2 and focus on precise expressions and small distinctions."
  }
};
function resultText(code){
  var L = RESULT_TXT[langKey()] || RESULT_TXT.ar;
  return L[code] || L.A1;
}

/* ---------- سجل التقدم (لكل مستوى) ---------- */
function prog(){
  var p = rd(K_PROG);
  if (!p || p.v !== 1) p = {v:1, levels:{}, history:[], updatedAt:0};
  if (!p.levels) p.levels = {};
  if (!p.history) p.history = [];
  return p;
}
function saveProg(p){ p.updatedAt = Date.now(); wr(K_PROG, p); }
function levelRec(p, code){
  if (!p.levels[code]) p.levels[code] = {tests:0, best:0, last:0, lastAt:0};
  return p.levels[code];
}

/* ---------- المحرك: بلوك لكل مستوى + تكيّف جوه البلوك ----------
   الاختبار 20 سؤال مقسومين بلوكات: A1 ثم A2 ثم B1 ... (BLUEPRINT تحت).
   جوه البلوك الواحد صعوبة السؤال بتتحرك مع الإجابة: صح = أصعب، غلط = أسهل.
   البلوك بيتحسب عدّى لو الطالب جاب 70٪ أو أكتر من أسئلته.
   أول بلوك يتعدّى بيوقف الصعود، وباقي الأسئلة بتفضل في نفس البلوك (فالاختبار 20 سؤال برضه).
   النتيجة = أعلى بلوك عدّيته، مش مجموع الإجابات الصح. */
var BLUEPRINT = [["A1",4],["A2",5],["B1",5],["B2",2],["C1",2],["C2",2]]; /* 4+5+5+2+2+2 = 20 */
var PASS_RATE = 0.7; /* نسبة عدّي البلوك: 70٪ (بتطلع 75–80٪ على أحجام البلوكات دي) */

function newTest(){
  return {v:2, startedAt:Date.now(), picks:[], answers:[], done:false, result:null,
          pos:buildPositions(TOTAL), fail:-1, ptrB:-1, ptr:0,
          seed:(Math.floor(Math.random() * 90000) + (Date.now() % 997))};
}
function loadTest(){
  var st = rd(K_TEST);
  /* اختبار النسخة القديمة (توزيع ثابت) مبيتعاشرش — بيبدأ من جديد */
  if (!st || st.v !== 2) return null;
  if (!st.picks) st.picks = [];
  if (!st.answers) st.answers = [];
  if (typeof st.fail !== "number") st.fail = -1;
  if (typeof st.ptrB !== "number") st.ptrB = -1;
  if (typeof st.ptr !== "number") st.ptr = 0;
  if (st.done && !st.result) return null;
  return st;
}
function poolFor(lv, kind, used){
  var out = [], i, q;
  for (i = 0; i < BANK.length; i++) {
    q = BANK[i];
    if (used[q.id]) continue;
    if (lv && q.l !== lv) continue;
    if (kind && q.k !== kind) continue;
    out.push(q);
  }
  return out;
}
/* مواضع الإجابة الصح: موزعة بالتساوي ومخلوطة — مفيش موضع بيكسب أكتر من التاني */
function buildPositions(n){
  var pos = [], i, per = Math.ceil(n / 4);
  for (i = 0; i < 4; i++) { for (var k = 0; k < per && pos.length < n; k++) pos.push(i); }
  for (i = pos.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pos[i]; pos[i] = pos[j]; pos[j] = t; }
  return pos;
}
function ordWith(q, target){
  var others = [], ord = [], i, j, t, k = 0;
  for (i = 0; i < q.o.length; i++) { if (i !== q.a) others.push(i); }
  for (i = others.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = others[i]; others[i] = others[j]; others[j] = t; }
  for (i = 0; i < q.o.length; i++) { ord.push(i === target ? q.a : others[k++]); }
  return ord;
}
/* البلوك اللي بيخص رقم السؤال في الخطة الأصلية */
function blockOfSlot(i){
  var acc = 0, b;
  for (b = 0; b < BLUEPRINT.length; b++) { acc += BLUEPRINT[b][1]; if (i < acc) return b; }
  return BLUEPRINT.length - 1;
}
/* البلوك الحالي: أول بلوك فشل بيمسك باقي الأسئلة */
function curBlock(st){
  if (st.fail >= 0) return st.fail;
  return blockOfSlot(st.answers.length);
}
/* الإجابة بتتحسب على البلوك اللي اتسألت فيه، مش على مستوى السؤال */
function blockStat(st, b){
  var lv = BLUEPRINT[b][0], n = 0, ok = 0, i, a, q, ab;
  for (i = 0; i < st.answers.length; i++) {
    a = st.answers[i];
    ab = (typeof a.b === "number") ? a.b : -1;
    if (ab < 0) { q = byId(a.id); ab = q ? ORDER.indexOf(q.l) : -1; }
    if (ab === b) { n++; if (a.ok) ok++; }
  }
  return {l:lv, n:n, ok:ok, need:Math.ceil(PASS_RATE * n)};
}
/* بعد كل إجابة: لو البلوك خلص، بنشوف عدّى ولا لأ. أول فشل بيوقف الصعود. */
function closeBlock(st){
  if (st.fail >= 0) return;
  var acc = 0, b, s;
  for (b = 0; b < BLUEPRINT.length; b++) {
    acc += BLUEPRINT[b][1];
    if (st.answers.length === acc) {
      s = blockStat(st, b);
      if (s.ok < s.need) st.fail = b;
      return;
    }
  }
}
/* جوه البلوك: أقرب سؤال لسه ما اتسألش، ونبدأ من نص المستوى تقريبًا */
function nearestUnused(pool, ptr, used){
  var i, d;
  if (ptr < 0) ptr = 0;
  if (ptr > pool.length - 1) ptr = pool.length - 1;
  for (d = 0; d < pool.length; d++) {
    i = ptr + d;
    if (i >= 0 && i < pool.length && !used[pool[i].id]) return i;
    i = ptr - d;
    if (d && i >= 0 && i < pool.length && !used[pool[i].id]) return i;
  }
  return -1;
}
function nextQuestion(st){
  if (!st.pos || st.pos.length !== TOTAL) st.pos = buildPositions(TOTAL);
  var slot = st.picks.length;
  if (slot >= TOTAL) return null;
  var b = curBlock(st), lv = BLUEPRINT[b][0];
  var used = {}, i;
  for (i = 0; i < st.picks.length; i++) used[st.picks[i].id] = 1;
  /* ترتيب البنك جوه المستوى = من الأسهل للأصعب */
  var pool = poolFor(lv, null, {});
  if (st.ptrB !== b) { st.ptrB = b; st.ptr = Math.floor(pool.length * 0.4); }
  var idx = nearestUnused(pool, st.ptr, used), q;
  if (idx >= 0) { q = pool[idx]; st.ptr = idx; }
  else {
    /* البلوك طويل وخلّص أسئلة مستواه: بنكمّل من المستوى اللي فوقه (أصعب) —
       عمرنا ما بنكمل بأسئلة أسهل عشان مانرفعش مستوى حد بأسئلة مش من مستواه. */
    var up = (b + 1 < BLUEPRINT.length) ? poolFor(BLUEPRINT[b + 1][0], null, used) : [];
    if (up.length) q = up[Math.floor(Math.random() * up.length)];
    else {
      var rest = poolFor(null, null, used);
      if (rest.length) q = rest[Math.floor(Math.random() * rest.length)];
      else {
        /* البنك كله اتسأل (مش بيحصل في 20 سؤال): بنعيد سؤال بترتيب خيارات جديد */
        var lastId = st.picks.length ? st.picks[st.picks.length - 1].id : "", alt = [], j;
        for (j = 0; j < pool.length; j++) if (pool[j].id !== lastId) alt.push(pool[j]);
        if (!alt.length) alt = pool;
        q = alt[Math.floor(Math.random() * alt.length)];
      }
    }
  }
  if (!q) return null;
  var target = (st.pos[slot] || 0) % q.o.length;
  var pick = {id:q.id, ord:ordWith(q, target), b:b};
  st.picks.push(pick);
  wr(K_TEST, st);
  return pick;
}
function correctIndex(pick){
  var q = byId(pick.id), i;
  if (!q) return -1;
  for (i = 0; i < pick.ord.length; i++) if (pick.ord[i] === q.a) return i;
  return -1;
}
function answer(st, ch){
  var pick = st.picks[st.answers.length];
  if (!pick) return false;
  var ci = correctIndex(pick), ok = (ch === ci);
  st.answers.push({id:pick.id, ok:ok ? 1 : 0, ch:ch, b:pick.b});
  /* حركة الصعوبة جوه البلوك: صح = سؤال أصعب، غلط = أسهل */
  st.ptr = st.ptr + (ok ? 1 : -1);
  closeBlock(st);
  if (st.answers.length >= TOTAL) {
    st.done = true;
    st.result = grade(st);
    recordResult(st.result);
  }
  wr(K_TEST, st);
  return ok;
}
/* النتيجة: أعلى بلوك عدّى. البلوكات اللي اتسألت كلها بتترجع في blocks للعرض. */
function grade(st){
  var per = {}, blocks = [], i, a, q, ok = 0, b, s, last = -1, passed = -1, idx, rate = 0;
  for (i = 0; i < st.answers.length; i++) {
    a = st.answers[i]; q = byId(a.id);
    if (!q) continue;
    if (!per[q.l]) per[q.l] = {n:0, ok:0};
    per[q.l].n++;
    if (a.ok) { per[q.l].ok++; ok++; }
  }
  for (b = 0; b < BLUEPRINT.length; b++) {
    s = blockStat(st, b);
    if (s.n === 0) continue;
    s.pass = (s.ok >= s.need) ? 1 : 0;
    blocks.push(s);
    last = b;
  }
  if (last >= 0 && blocks[blocks.length - 1].pass) passed = last;
  else passed = last - 1;
  if (passed < 0) passed = 0;
  idx = passed;
  if (per[BLUEPRINT[idx][0]]) rate = per[BLUEPRINT[idx][0]].ok / per[BLUEPRINT[idx][0]].n;
  return {level:BLUEPRINT[idx][0], ok:ok, total:st.answers.length, per:per, blocks:blocks,
          passed:idx, failed:(st.fail >= 0 ? st.fail : -1),
          ability:Math.round((idx + rate) * 100) / 100, at:Date.now()};
}
function recordResult(res){
  /* نتيجة الاختبار دليل على المستوى: لازم تفتح المستوى اللي وصله،
     وإلا كان القفل بيمنع تطبيق النتيجة فالمستخدم يشوف C2 ومستواه يفضل B1. */
  try {
    var un = unlockedIdx(), ri = ORDER.indexOf(res.level);
    if (ri > un) localStorage.setItem("hk_unlocked_v1", res.level);
  } catch (e) {}
  try { if (ORDER.indexOf(res.level) >= 0) setLevel(res.level, "test"); } catch (e) {}
  var p = prog(), rec = levelRec(p, res.level);
  rec.tests++;
  rec.last = res.ok;
  rec.lastAt = res.at;
  if (res.ok > rec.best) rec.best = res.ok;
  p.history.unshift({at:res.at, kind:"test", level:res.level, ok:res.ok, total:res.total});
  if (p.history.length > 30) p.history.length = 30;
  saveProg(p);
}

/* ---------- تغيير المستوى (من غير أي مسح) ---------- */
function setLevel(code, why){
  code = String(code || "").toUpperCase();
  if (ORDER.indexOf(code) < 0) return null;
  /* قفل: مفيش نقل لمستوى أعلى من المسموح — بيرجع لمستواه بهدوء من غير أي كتابة.
     استثناء: نتيجة اختبار تحديد المستوى بتفتح المستوى بنفسها. */
  if (why !== "test" && !canGo(code)) return null;
  var from = currentLevel();
  var kept = appCounts();
  try { localStorage.setItem(K_LEVEL, code); } catch(e){}
  try { localStorage.setItem(K_LAST, code); } catch(e){}
  var p = prog();
  var rec = levelRec(p, code);
  rec.words = kept.words;
  rec.stories = kept.stories;
  rec.at = Date.now();
  p.history.unshift({at:Date.now(), kind:"level", from:from, to:code, why:why || "manual", kept:kept});
  if (p.history.length > 30) p.history.length = 30;
  saveProg(p);
  if (typeof window.libLevel !== "undefined") window.libLevel = code;
  /* المستوى اتغيّر فعلًا: نطلع كارت المستوى الجديد */
  if (from && from !== code) {
    /* مش بنطلعه فوراً: كان بيغطي نتيجة اختبار المستوى في نفس اللحظة.
       بنحتفظ بيه وبنطلعه بعد ما شاشة الاختبار تقفل. */
    try { window.__hkPendingLevelUp = ORDER.indexOf(code) + 1; } catch (e) {}
  }
  return kept;
}

/* ---------- المسح الصريح (بيانات الاختبار بس) ---------- */
function resetTestProgress(){
  del(K_TEST);
  del(K_PROG);
  try { localStorage.setItem(K_LEVEL, "A1"); } catch(e){}
  try { localStorage.setItem(K_LAST, "A1"); } catch(e){}
  if (typeof window.libLevel !== "undefined") window.libLevel = "A1";
  return appCounts();
}

/* ---------- ستايل (ثيم غامق، مفيش أسطح بيضاء) ---------- */
var CSS = [
"#hklRoot{--bg:#131F24;--bg2:#1B2A31;--card:#1B2A31;--card2:#22323A;--line:#37464F;--ink:#F1F7FB;--mut:#9BB0BA;--org:#58CC02;--orgink:#0B1A10;--ok:#6FDB8B;--bad:#FF8A8A;--gold:#FFC800;",
"position:fixed;inset:0;z-index:100002;background:var(--bg);color:var(--ink);overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Cairo,'Segoe UI',Tahoma,system-ui,sans-serif;line-height:1.6;font-size:16px;}",
"#hklRoot *{box-sizing:border-box;}",
"#hklRoot .hkl-wrap{max-width:560px;margin:0 auto;padding:0 16px 40px;}",
"#hklRoot .hkl-top{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--line);padding:12px 16px;display:flex;align-items:center;gap:10px;}",
"#hklRoot .hkl-top h2{font-size:17px;font-weight:800;margin:0;flex:1;min-width:0;}",
"#hklRoot .hkl-x{width:40px;height:40px;border-radius:12px;background:var(--card2);color:var(--ink);font-size:20px;font-weight:700;display:grid;place-items:center;border:1px solid var(--line);}",
"#hklRoot .hkl-x:active{background:var(--card);}",
"#hklRoot .hkl-back{width:40px;height:40px;border-radius:12px;background:var(--card2);color:var(--ink);font-size:20px;display:grid;place-items:center;border:1px solid var(--line);}",
"#hklRoot .hkl-pad{padding-top:16px;}",
"#hklRoot .hkl-card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin:0 0 12px;}",
"#hklRoot .hkl-h1{font-size:24px;font-weight:800;margin:0 0 6px;color:var(--ink);}",
"#hklRoot .hkl-sub{color:var(--mut);font-size:14px;margin:0 0 14px;}",
"#hklRoot .hkl-mut{color:var(--mut);font-size:13px;}",
"#hklRoot .hkl-btn{display:block;width:100%;min-height:52px;border-radius:14px;background:var(--org);color:var(--orgink);font-size:16px;font-weight:800;border:none;padding:12px 16px;margin:10px 0 0;text-align:center;font-family:inherit;cursor:pointer;}",
"#hklRoot .hkl-btn:active{opacity:.9;}",
"#hklRoot .hkl-btn.ghost{background:var(--card2);color:var(--ink);border:1px solid var(--line);}",
"#hklRoot .hkl-btn.danger{background:transparent;color:var(--bad);border:1px solid #5C333C;font-weight:700;}",
"#hklRoot .hkl-btn.ok{background:var(--ok);color:#04241a;}",
"#hklRoot .hkl-btn[disabled]{opacity:.5;}",
"#hklRoot .hkl-chip{display:inline-flex;align-items:center;gap:6px;background:var(--card2);border:1px solid var(--line);color:var(--ink);border-radius:999px;padding:4px 12px;font-size:13px;font-weight:700;margin:0 0 0 6px;}",
"#hklRoot .hkl-chip b{color:var(--gold);}",
"#hklRoot .hkl-bar{height:8px;border-radius:999px;background:var(--card2);overflow:hidden;margin:14px 0 6px;border:1px solid var(--line);}",
"#hklRoot .hkl-bar i{display:block;height:100%;background:var(--org);width:0;transition:width .25s ease;}",
"#hklRoot .hkl-count{display:flex;justify-content:space-between;color:var(--mut);font-size:12px;font-weight:700;}",
"#hklRoot .hkl-kicker{font-size:12px;font-weight:800;color:var(--org);letter-spacing:.2px;margin:0 0 8px;}",
"#hklRoot .hkl-q{font-size:19px;font-weight:700;line-height:1.75;margin:0 0 16px;color:var(--ink);direction:ltr;text-align:left;}",
"#hklRoot .hkl-q .blk{display:inline-block;width:2.2em;height:1.05em;border-bottom:2px solid var(--mut);vertical-align:-.15em;margin:0 2px;}",
"#hklRoot .hkl-q bdi,#hklRoot .hkl-opt bdi{font-family:Lora,Georgia,serif;font-size:19px;direction:ltr;unicode-bidi:isolate;}",
"#hklRoot .hkl-opt{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;background:var(--card);border:1px solid var(--line);border-radius:14px;color:var(--ink);font-size:17px;font-family:inherit;padding:10px 14px;margin:0 0 10px;text-align:start;cursor:pointer;}",
"#hklRoot .hkl-opt:active{border-color:var(--org);}",
"#hklRoot .hkl-opt .n{flex:0 0 auto;width:26px;height:26px;border-radius:8px;background:var(--card2);color:var(--mut);display:grid;place-items:center;font-size:13px;font-weight:800;}",
"#hklRoot .hkl-opt .tx{flex:1;min-width:0;text-align:start;}",
"#hklRoot .hkl-opt.good{border-color:var(--ok);background:#16301E;}",
"#hklRoot .hkl-opt.bad{border-color:var(--bad);background:#2B1620;}",
"#hklRoot .hkl-opt.good .n{background:var(--ok);color:#04241a;}",
"#hklRoot .hkl-opt.bad .n{background:var(--bad);color:#2b0d0d;}",
"#hklRoot .hkl-fb{font-size:14px;font-weight:700;min-height:22px;margin:6px 0 0;}",
"#hklRoot .hkl-fb.good{color:var(--ok);}",
"#hklRoot .hkl-fb.bad{color:var(--bad);}",
"#hklRoot .hkl-lvl{display:flex;align-items:center;gap:12px;width:100%;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;margin:0 0 10px;color:var(--ink);font-family:inherit;text-align:start;cursor:pointer;}",
"#hklRoot .hkl-lvl .code{flex:0 0 auto;width:46px;height:46px;border-radius:12px;background:var(--card2);border:1px solid var(--line);display:grid;place-items:center;font-weight:800;font-size:15px;color:var(--gold);}",
"#hklRoot .hkl-lvl.on{border-color:var(--org);background:#16301E;}",
"#hklRoot .hkl-lvl.on .code{background:var(--org);color:var(--orgink);}",
"#hklRoot .hkl-lvl .tx{flex:1;min-width:0;}",
"#hklRoot .hkl-lvl .tx b{display:block;font-size:15px;font-weight:800;}",
"#hklRoot .hkl-lvl .tx span{display:block;font-size:12.5px;color:var(--mut);}",
"#hklRoot .hkl-lvl .tick{color:var(--org);font-weight:800;font-size:18px;}",
"#hklRoot .hkl-big{font-size:56px;font-weight:800;color:var(--gold);line-height:1;margin:6px 0 4px;letter-spacing:1px;}",
"#hklRoot .hkl-keep{background:#16301E;border:1px solid #3E7A2A;border-radius:14px;padding:12px 14px;color:#B8F397;font-size:14px;font-weight:700;margin:12px 0 0;}",
"#hklRoot .hkl-list{list-style:none;margin:8px 0 0;padding:0;}",
"#hklRoot .hkl-list li{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line);font-size:14.5px;}",
"#hklRoot .hkl-list li:last-child{border-bottom:0;}",
"#hklRoot .hkl-list .ic{flex:0 0 auto;width:22px;text-align:center;font-weight:800;}",
"#hklRoot .hkl-list.rm .ic{color:var(--bad);}",
"#hklRoot .hkl-list.kp .ic{color:var(--ok);}",
"#hklRoot .hkl-note{color:var(--mut);font-size:12.5px;margin:10px 0 0;}",
"#hklRoot .hkl-toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--card2);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px 16px;font-size:14px;font-weight:700;z-index:3;max-width:90%;text-align:center;}",
"#hklRoot .hkl-row{display:flex;gap:10px;}",
"#hklRoot .hkl-row>*{flex:1;}",
".hkl-entry{background:#1B2A31;border:1px solid #37464F;border-radius:20px;padding:16px;margin:12px 0 0;color:#F1F7FB;font-family:Cairo,'Segoe UI',Tahoma,sans-serif;box-shadow:0 8px 22px rgba(11,26,16,.18);}",
".hkl-entry h3{margin:0 0 4px;font-size:16px;font-weight:800;color:#F1F7FB;}",
".hkl-entry p{margin:0;font-size:12.5px;color:#9BB0BA;}",
".hkl-entry .hkl-ebtn{display:block;width:100%;min-height:48px;margin-top:12px;border:none;border-radius:14px;background:#58CC02;color:#0B1A10;font-family:inherit;font-size:15.5px;font-weight:800;cursor:pointer;box-shadow:0 4px 0 #58A700;}",
".hkl-entry .hkl-elink{display:inline-flex;align-items:center;min-height:40px;margin-top:10px;background:none;border:none;color:#9BB0BA;font-family:inherit;font-size:12.5px;font-weight:700;text-decoration:underline;padding:6px 0;cursor:pointer;}",
".hkl-entry .hkl-elvl{display:inline-block;margin-top:10px;font-size:12.5px;color:#FFC800;font-weight:700;}",
"@media (max-width:360px){#hklRoot{font-size:15px;}#hklRoot .hkl-q{font-size:17px;}}"
].join("");

function injectCSS(){
  if (document.getElementById("hklCSS")) return;
  var s = document.createElement("style");
  s.id = "hklCSS";
  s.appendChild(document.createTextNode(CSS));
  (document.head || document.documentElement).appendChild(s);
}
/* ستايل إضافي منفصل عن CSS الأساسي (عشان تمرير الثيمات ميتعارضش معاه) */
var CSS2 = [
"#hklRoot .hkl-list li.hkl-bok .ic{color:var(--ok);}",
"#hklRoot .hkl-list li.hkl-bno .ic{color:var(--bad);}",
"#hklRoot .hkl-list li.hkl-bok span bdi{color:var(--ok);}",
"#hklRoot .hkl-btn.ghost{background:var(--card2) !important;color:var(--ink) !important;border:1px solid var(--line) !important;}",
"#hklRoot .hkl-btn.danger{background:transparent !important;color:var(--bad) !important;border:1px solid #5C333C !important;}",
"#hklRoot .hkl-btn.ok{background:var(--ok) !important;color:#04241a !important;}"
].join("");
function injectCSS2(){
  if (document.getElementById("hklCSS2")) return;
  var s = document.createElement("style");
  s.id = "hklCSS2";
  s.appendChild(document.createTextNode(CSS2));
  (document.head || document.documentElement).appendChild(s);
}

/* ---------- واجهة ---------- */
var UI = {root:null, body:null, view:"home", test:null, answered:false, chosen:null, resetStep:0, timer:null, prevOverflow:""};

function esc(s){
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function el(tag, cls, html){
  var d = document.createElement(tag);
  if (cls) d.className = cls;
  if (html != null) d.innerHTML = html;
  return d;
}
function plural(n, key){
  if (langKey() === "en") {
    var e = { word:["word","words"], story:["story","stories"], day:["day","days"] }[key];
    if (e) return (n === 1) ? e[0] : e[1];
    return t(key);
  }
  var f = {
    word: ["كلمة","كلمتين","كلمات","كلمة"],
    story: ["قصة","قصتين","قصص","قصة"],
    day: ["يوم","يومين","أيام","يوم"]
  }[key];
  if (!f) return t(key);
  if (n === 1) return f[0];
  if (n === 2) return f[1];
  if (n >= 3 && n <= 10) return f[2];
  return f[3];
}
function keptText(c){
  return c.words + " " + plural(c.words, "word") + " · " + c.stories + " " + plural(c.stories, "story") + " · " + c.streak + " " + plural(c.streak, "day");
}
function keepLine(){
  return t("keepLine") + keptText(appCounts());
}

function ensureRoot(){
  if (UI.root) return UI.root;
  var root = el("div", "");
  root.id = "hklRoot";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("dir", langKey() === "en" ? "ltr" : "rtl");
  root.setAttribute("lang", langKey());
  root.style.display = "none";
  var top = el("div", "hkl-top");
  var back = el("button", "hkl-back", "");
  back.id = "hklBack";
  back.setAttribute("aria-label", t("back"));
  back.style.display = "none";
  back.onclick = function(){ if (UI.view === "test") { UI.view = "home"; } else if (UI.view === "changed") { UI.view = "change"; } else { UI.view = "home"; } render(); };
  var h = el("h2", "", t("title"));
  var x = el("button", "hkl-x", "×");
  x.setAttribute("aria-label", t("close"));
  x.onclick = close;
  top.appendChild(back); top.appendChild(h); top.appendChild(x);
  var wrap = el("div", "hkl-wrap");
  var body = el("div", "hkl-pad");
  body.id = "hklBody";
  wrap.appendChild(body);
  root.appendChild(top); root.appendChild(wrap);
  document.body.appendChild(root);
  UI.root = root; UI.body = body; UI.title = h; UI.back = back;
  return root;
}

/* الأونبوردينج طبقة position:fixed بكامل الشاشة وpointer-events:auto فوق التطبيق كله،
   فلما الاختبار يتفتح من جواه كان بيظهر تحته والمستخدم مش شايف حاجة.
   بنخفي الأونبوردينج مدة الاختبار ونرجّعه زي ما كان لو المستخدم قفل من غير ما يكمّل. */
var _onbSaved = null;
function onbHide(){
  var o = document.getElementById('hkOnb') || document.getElementById('obwrap');
  if (!o || _onbSaved) { return; }
  _onbSaved = { el: o, display: o.style.display, pe: o.style.pointerEvents, vis: o.style.visibility, aria: o.getAttribute('aria-hidden') };
  o.style.display = 'none';
  o.style.pointerEvents = 'none';
  o.setAttribute('aria-hidden', 'true');
}
function onbShow(){
  if (!_onbSaved) { return; }
  var o = _onbSaved.el;
  o.style.display = _onbSaved.display || '';
  o.style.pointerEvents = _onbSaved.pe || '';
  o.style.visibility = _onbSaved.vis || '';
  if (_onbSaved.aria === null) { o.removeAttribute('aria-hidden'); } else { o.setAttribute('aria-hidden', _onbSaved.aria); }
  _onbSaved = null;
}

function open(view){
  ensureRoot();
  onbHide();
  UI.prevOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  UI.root.style.display = "block";
  UI.view = view || "home";
  render();
  UI.root.scrollTop = 0;
  try { UI.root.querySelector(".hkl-x").focus(); } catch(e){}
}
function close(){
  if (UI.timer) { clearTimeout(UI.timer); UI.timer = null; }
  if (UI.root) UI.root.style.display = "none";
  document.body.style.overflow = UI.prevOverflow || "";
  UI.answered = false;
  onbShow();
  /* مودال «وصلت لمستوى X» كان بيطلع فوق نتيجة الاختبار — بقى يطلع بعد الإغلاق */
  try {
    var p = window.__hkPendingLevelUp;
    if (p) {
      window.__hkPendingLevelUp = 0;
      setTimeout(function () {
        try { if (window.CELEBRATE && CELEBRATE.levelUp) { CELEBRATE.levelUp(p); } } catch (e) {}
      }, 420);
    }
  } catch (e) {}
}
function render(){
  if (!UI.root) return;
  if (UI.timer) { clearTimeout(UI.timer); UI.timer = null; }
  var oldToast = document.getElementById("hklToast");
  if (oldToast && oldToast.parentNode) oldToast.parentNode.removeChild(oldToast);
  UI.answered = false;
  UI.root.setAttribute("dir", langKey() === "en" ? "ltr" : "rtl");
  UI.root.setAttribute("lang", langKey());
  if (UI.title) UI.title.textContent = t("title");
  if (UI.back) {
    UI.back.style.display = (UI.view === "home") ? "none" : "grid";
    var rtl = langKey() !== "en";
    UI.back.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:block;transform:scaleX(' + (rtl ? 1 : -1) + ')"><path d="M15 5l-7 7 7 7"/></svg>';
  }
  UI.body.innerHTML = "";
  if (UI.view === "home") viewHome();
  else if (UI.view === "test") viewTest();
  else if (UI.view === "result") viewResult();
  else if (UI.view === "change") viewChange();
  else if (UI.view === "changed") viewChanged();
  else if (UI.view === "reset") viewReset();
  UI.root.scrollTop = 0;
}

/* ---------- الرئيسية ---------- */
function viewHome(){
  var p = prog(), cur = currentLevel(), rec = p.levels[cur];
  var st = loadTest();
  var h = "";
  h += '<h1 class="hkl-h1">' + esc(t("homeTitle")) + '</h1>';
  h += '<p class="hkl-sub">' + esc(ad("homeSub")) + '</p>';
  h += '<div class="hkl-card">';
  h += '<span class="hkl-chip">' + esc(t("entryCur")) + '<b>' + esc(cur) + '</b></span>';
  h += '<p class="hkl-mut" style="margin:10px 0 0">' + (rec && rec.tests ? esc(t("homeBest")) + '<bdi dir="ltr">' + Math.max(rec.best, rec.last) + " / " + TOTAL + '</bdi>' : esc(t("homeNone"))) + '</p>';
  h += '</div>';
  h += '<p class="hkl-note" style="margin:0 0 8px">' + esc(ad("note")) + '</p>';
  h += '<button class="hkl-btn" id="hklStart">' + esc(st && !st.done && st.picks.length ? t("resume") : t("start")) + '</button>';
  h += '<button class="hkl-btn ghost" id="hklChange">' + esc(t("change")) + '</button>';
  h += '<button class="hkl-btn danger" id="hklReset">' + esc(t("reset")) + '</button>';
  h += '<p class="hkl-note"><span data-hk-td-skip>' + esc(keepLine()) + '</span></p>';
  UI.body.innerHTML = h;
  document.getElementById("hklStart").onclick = function(){ startTest(); };
  document.getElementById("hklChange").onclick = function(){ UI.chosen = currentLevel(); UI.view = "change"; render(); };
  document.getElementById("hklReset").onclick = function(){ UI.resetStep = 0; UI.view = "reset"; render(); };
}

function startTest(){
  var st = loadTest();
  if (!st || st.done || st.answers.length >= TOTAL) st = newTest();
  UI.test = st;
  UI.view = "test";
  render();
}

/* ---------- سؤال ---------- */
function viewTest(){
  var st = UI.test || loadTest();
  if (!st) { st = newTest(); }
  UI.test = st;
  if (st.done) { UI.view = "result"; return viewResult(); }
  if (st.answers.length >= TOTAL) { st.done = true; st.result = grade(st); recordResult(st.result); wr(K_TEST, st); UI.view = "result"; return viewResult(); }
  var pick = st.picks[st.answers.length];
  if (!pick) pick = nextQuestion(st);
  if (!pick) { UI.view = "result"; st.done = true; st.result = grade(st); return viewResult(); }
  var q = byId(pick.id);
  var n = st.answers.length + 1;
  var pct = Math.round((st.answers.length / TOTAL) * 100);
  var h = "";
  h += '<div class="hkl-bar"><i style="width:' + pct + '%"></i></div>';
  var okSoFar = 0;
  for (var ai = 0; ai < st.answers.length; ai++) if (st.answers[ai].ok) okSoFar++;
  h += '<div class="hkl-count"><span>' + esc(t("q")) + " " + n + " " + esc(t("of")) + " " + TOTAL + '</span><span>' + (st.answers.length ? '<bdi dir="ltr">' + okSoFar + ' / ' + st.answers.length + '</bdi> ' + esc(ad("left")) : '') + '</span></div>';
  h += '<div class="hkl-card" style="margin-top:14px">';
  h += '<p class="hkl-kicker">' + esc(q.k === "g" ? t("reading") : t("vocab")) + '</p>';
  h += '<p class="hkl-q"><bdi dir="ltr">' + esc(q.q).replace(/_{3,}/g, '<span class="blk"></span>') + '</bdi></p>';
  for (var i = 0; i < pick.ord.length; i++) {
    var txt = q.o[pick.ord[i]];
    h += '<button class="hkl-opt" data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span class="tx"><bdi dir="ltr">' + esc(txt) + '</bdi></span></button>';
  }
  h += '<p class="hkl-fb" id="hklFb" aria-live="polite"></p>';
  h += '</div>';
  h += '<p class="hkl-note">' + esc(t("pickHint")) + '</p>';
  UI.body.innerHTML = h;
  var opts = UI.body.querySelectorAll(".hkl-opt");
  for (var k = 0; k < opts.length; k++) {
    opts[k].onclick = (function(idx){ return function(){ onAnswer(idx); }; })(k);
  }
}

function onAnswer(i){
  var st = UI.test; if (!st || UI.answered) return;
  var pick = st.picks[st.answers.length]; if (!pick) return;
  var ci = correctIndex(pick), q = byId(pick.id);
  UI.answered = true;
  var correct = (i === ci);
  var opts = UI.body.querySelectorAll(".hkl-opt");
  for (var k = 0; k < opts.length; k++) {
    opts[k].disabled = true;
    if (k === ci) opts[k].className += " good";
    if (k === i && !correct) opts[k].className += " bad";
  }
  var fb = document.getElementById("hklFb");
  if (fb) {
    fb.className = "hkl-fb " + (correct ? "good" : "bad");
    fb.innerHTML = correct ? "✓ " + esc(t("correct")) : "✗ " + esc(t("wrong")) + '<bdi dir="ltr">' + esc(q.o[q.a]) + '</bdi>';
  }
  answer(st, i);
  UI.timer = setTimeout(function(){
    UI.timer = null;
    if (st.done) { UI.view = "result"; render(); }
    else { UI.view = "test"; render(); }
  }, 950);
}

/* ---------- النتيجة ---------- */
function viewResult(){
  var st = UI.test || loadTest();
  var res = (st && st.result) ? st.result : null;
  if (!res) { UI.view = "home"; return viewHome(); }
  var cur = currentLevel();
  var h = "";
  h += '<div class="hkl-card" style="text-align:center">';
  h += '<p class="hkl-kicker">' + esc(t("resultTitle")) + '</p>';
  h += '<div class="hkl-big">' + esc(res.level) + '</div>';
  h += '<p class="hkl-mut"><bdi dir="ltr" data-hk-td-skip>' + res.ok + " / " + res.total + '</bdi> · ' + esc(t("score")) + '</p>';
  h += '</div>';
  h += '<div class="hkl-card"><p style="margin:0;font-size:15px">' + esc(resultText(res.level)) + '</p></div>';
  var bl = "", bi, bs;
  for (bi = 0; bi < (res.blocks || []).length; bi++) {
    bs = res.blocks[bi];
    var untested = !bs.n;
    if (untested) {
      /* بلوك مش متسأل: 0/0 مع علامة صح بتتقرا كأن النتيجة غلط، فبنسميه بالاسم */
      bl += '<li class="hkl-bna"><span class="ic" style="color:var(--ink-2)">\u2013</span><span><bdi dir="ltr" data-hk-td-skip>' + esc(bs.l) + '</bdi> \u2014 ' + esc(ad("untested")) + '</span></li>';
    } else {
      bl += '<li class="' + (bs.pass ? "hkl-bok" : "hkl-bno") + '"><span class="ic" style="color:' + (bs.pass ? "var(--ok)" : "var(--bad)") + '">' + (bs.pass ? "\u2713" : "\u2717") + '</span><span><bdi dir="ltr" data-hk-td-skip>' + esc(bs.l) + '</bdi> \u2014 <bdi dir="ltr" data-hk-td-skip>' + bs.ok + "/" + bs.n + '</bdi> \u00b7 ' + esc(bs.pass ? ad("passed") : ad("notPassed")) + '</span></li>';
    }
  }
  if (bl) h += '<div class="hkl-card"><p class="hkl-kicker">' + esc(ad("blocks")) + '</p><ul class="hkl-list">' + bl + '</ul></div>';
  h += '<p class="hkl-note">' + esc(ad("why")) + '</p>';
  h += '<p class="hkl-note"><span data-hk-td-skip>' + esc(keepLine()) + '</span></p>';
  var goOk = canGo(res.level);
  if (goOk) {
    h += '<button class="hkl-btn" id="hklGo">' + esc(t("resultBtn") + res.level) + '</button>';
  } else {
    h += '<p class="hkl-note" id="hklLockNote"><span data-hk-td-skip>' + esc(t("lockNoteResult").replace("{X}", res.level).replace("{Y}", cur)) + '</span></p>';
    h += '<button class="hkl-btn" id="hklGo">' + esc(t("done")) + '</button>';
  }
  h += '<button class="hkl-btn ghost" id="hklAgain">' + esc(t("again")) + '</button>';
  h += '<button class="hkl-btn ghost" id="hklChange2">' + esc(t("change")) + '</button>';
  UI.body.innerHTML = h;
  document.getElementById("hklGo").onclick = function(){
    if (!goOk) { close(); return; }
    if (!setLevel(res.level, "test")) { close(); return; }
    close();
    if (typeof window.openLevel === "function") window.openLevel(res.level);
  };
  document.getElementById("hklAgain").onclick = function(){ UI.test = newTest(); wr(K_TEST, UI.test); UI.view = "test"; render(); };
  document.getElementById("hklChange2").onclick = function(){ UI.chosen = cur; UI.view = "change"; render(); };
}

/* ---------- تغيير المستوى ---------- */
function viewChange(){
  var cur = currentLevel();
  var maxI = maxAllowedIdx();
  if (!UI.chosen || ORDER.indexOf(UI.chosen) < 0 || ORDER.indexOf(UI.chosen) > maxI) UI.chosen = cur;
  var names = {};
  var L = window.LEVELS || [];
  for (var i = 0; i < L.length; i++) names[L[i].code] = L[i].name;
  var h = "";
  h += '<h1 class="hkl-h1">' + esc(t("changeTitle")) + '</h1>';
  h += '<p class="hkl-sub">' + esc(t("changeHint")) + '</p>';
  for (i = 0; i < ORDER.length; i++) {
    if (i > maxI) { break; }                    /* المقفول مبيتعرضش أصلاً */
    var c = ORDER[i], w = levelWords(c), s = levelStories(c);
    h += '<button class="hkl-lvl' + (c === UI.chosen ? " on" : "") + '" data-c="' + c + '">';
    h += '<span class="code">' + c + '</span>';
    h += '<span class="tx"><b>' + esc(names[c] || c) + (c === cur ? " · " + esc(t("now")) : "") + '</b>';
    h += '<span>' + (w.total ? '<bdi dir="ltr">' + w.learned + "/" + w.total + '</bdi> ' + esc(plural(w.total, "word")) : esc(t("none"))) + (s.total ? ' · <bdi dir="ltr">' + s.read + "/" + s.total + '</bdi> ' + esc(plural(s.total, "story")) : "") + '</span></span>';
    h += (c === UI.chosen ? '<span class="tick">✓</span>' : '');
    h += '</button>';
  }
  h += '<div class="hkl-keep"><span data-hk-td-skip>' + esc(keepLine()) + '</span></div>';
  if (maxI < ORDER.length - 1) { h += '<p class="hkl-note" id="hklLockNote">' + esc(t("lockNote")) + '</p>'; }
  h += '<button class="hkl-btn" id="hklConfirm"' + (UI.chosen === cur ? " disabled" : "") + '>' + esc(t("confirmChange") + UI.chosen) + '</button>';
  h += '<button class="hkl-btn ghost" id="hklCancel">' + esc(t("cancel")) + '</button>';
  UI.body.innerHTML = h;
  var btns = UI.body.querySelectorAll(".hkl-lvl");
  for (i = 0; i < btns.length; i++) {
    btns[i].onclick = (function(code){ return function(){ UI.chosen = code; render(); }; })(btns[i].getAttribute("data-c"));
  }
  document.getElementById("hklCancel").onclick = function(){ UI.view = "home"; render(); };
  var cf = document.getElementById("hklConfirm");
  if (cf) cf.onclick = function(){
    var kept = setLevel(UI.chosen, "manual");
    /* اترفض: بنرجع لنفس المستوى من غير أي تغيير */
    if (!kept) { UI.chosen = currentLevel(); render(); return; }
    UI.keptNow = kept;
    UI.view = "changed";
    render();
  };
}

function viewChanged(){
  var code = UI.chosen || currentLevel();
  var c = UI.keptNow || appCounts();
  var h = "";
  h += '<div class="hkl-card" style="text-align:center">';
  h += '<div class="hkl-big" style="font-size:44px">' + esc(code) + '</div>';
  h += '<p style="margin:0;font-weight:800">' + esc(t("changedTo") + code) + '</p>';
  h += '</div>';
  h += '<div class="hkl-keep">' + esc(t("changedKeep") + keptText(c)) + '</div>';
  h += '<button class="hkl-btn" id="hklOpenLvl">' + esc(t("openStories") + code) + '</button>';
  h += '<button class="hkl-btn ghost" id="hklDone">' + esc(t("done")) + '</button>';
  UI.body.innerHTML = h;
  document.getElementById("hklOpenLvl").onclick = function(){
    close();
    if (typeof window.openLevel === "function") window.openLevel(code);
  };
  document.getElementById("hklDone").onclick = function(){ close(); };
}

/* ---------- مسح تقدم الاختبار ---------- */
function viewReset(){
  var p = prog(), c = appCounts();
  var attempts = 0, hi;
  for (hi = 0; hi < p.history.length; hi++) if (p.history[hi].kind === "test") attempts++;
  var hasTest = !!rd(K_TEST);
  var h = "";
  if (UI.resetStep === 0) {
    h += '<h1 class="hkl-h1">' + esc(t("resetTitle")) + '</h1>';
    h += '<p class="hkl-sub">' + esc(t("resetWarn")) + '</p>';
    h += '<div class="hkl-card"><p class="hkl-kicker" style="color:var(--bad)">' + esc(t("resetRemoves")) + '</p><ul class="hkl-list rm">';
    h += '<li><span class="ic">−</span><span>' + esc(t("r1")) + '</span></li>';
    h += '<li><span class="ic">−</span><span>' + esc(t("r2")) + ' (' + attempts + ')</span></li>';
    if (hasTest) h += '<li><span class="ic">−</span><span>' + esc(t("r3")) + '</span></li>';
    h += '<li><span class="ic">−</span><span>' + esc(t("r4")) + '</span></li>';
    h += '</ul></div>';
    h += '<div class="hkl-card"><p class="hkl-kicker" style="color:var(--ok)">' + esc(t("resetKeeps")) + '</p><ul class="hkl-list kp">';
    h += '<li><span class="ic">✓</span><span>' + esc(t("k1")) + ' (' + c.words + ' ' + plural(c.words, "word") + ')</span></li>';
    h += '<li><span class="ic">✓</span><span>' + esc(t("k2")) + ' (' + c.stories + ' ' + plural(c.stories, "story") + ')</span></li>';
    h += '<li><span class="ic">✓</span><span>' + esc(t("k3")) + ' (' + c.streak + ' ' + plural(c.streak, "day") + ')</span></li>';
    h += '<li><span class="ic">✓</span><span>' + esc(t("k4")) + '</span></li>';
    h += '</ul></div>';
    h += '<button class="hkl-btn danger" id="hklR1">' + esc(t("resetGo")) + '</button>';
    h += '<button class="hkl-btn ghost" id="hklR0">' + esc(t("cancel")) + '</button>';
    UI.body.innerHTML = h;
    document.getElementById("hklR1").onclick = function(){ UI.resetStep = 1; render(); };
    document.getElementById("hklR0").onclick = function(){ UI.view = "home"; render(); };
  } else {
    h += '<div class="hkl-card"><p style="margin:0;font-weight:800;font-size:18px">' + esc(t("resetSure")) + '</p>';
    h += '<p class="hkl-mut" style="margin:8px 0 0">' + esc(t("r1") + " · " + t("r2") + " · " + t("r4")) + '</p></div>';
    h += '<button class="hkl-btn danger" id="hklRYes">' + esc(t("resetYes")) + '</button>';
    h += '<button class="hkl-btn ghost" id="hklRNo">' + esc(t("resetNo")) + '</button>';
    UI.body.innerHTML = h;
    document.getElementById("hklRYes").onclick = function(){
      resetTestProgress();
      UI.resetStep = 0;
      UI.view = "home";
      render();
      toast(t("resetDone"));
    };
    document.getElementById("hklRNo").onclick = function(){ UI.resetStep = 0; UI.view = "home"; render(); };
  }
}

function toast(msg){
  if (!UI.root) return;
  var old = document.getElementById("hklToast");
  if (old && old.parentNode) old.parentNode.removeChild(old);
  var d = el("div", "hkl-toast", esc(msg));
  d.id = "hklToast";
  UI.root.appendChild(d);
  setTimeout(function(){ if (d.parentNode) d.parentNode.removeChild(d); }, 2600);
}

/* ---------- بطاقة الدخول جوه شاشة المستويات ---------- */
function mountEntry(){
  if (document.getElementById("hklEntry")) return true;
  var list = document.getElementById("levelsList");
  if (!list || !list.parentNode) return false;
  var cur = currentLevel();
  var card = el("div", "hkl-entry");
  card.id = "hklEntry";
  card.innerHTML =
    '<h3>' + esc(t("entryTitle")) + '</h3>' +
    '<p>' + esc(t("entrySub")) + '</p>' +
    '<button class="hkl-ebtn" id="hklEntryGo">' + esc(t("entryBtn")) + '</button>' +
    '<span class="hkl-elvl">' + esc(t("entryCur")) + esc(cur) + '</span><br>' +
    '<button class="hkl-elink" id="hklEntryChange">' + esc(t("change")) + '</button>';
  list.parentNode.insertBefore(card, list);
  document.getElementById("hklEntryGo").onclick = function(){ open("home"); };
  document.getElementById("hklEntryChange").onclick = function(){ UI.chosen = currentLevel(); open("change"); };
  return true;
}

/* ---------- تشغيل ---------- */
function init(){
  injectCSS();
  injectCSS2();
  var stored = null;
  try { stored = localStorage.getItem(K_LEVEL); } catch(e){}
  if (stored && ORDER.indexOf(stored) >= 0) {
    if (typeof window.libLevel === "string") window.libLevel = stored;
    try { if (typeof window.renderPath === "function" && document.getElementById("s-path")) window.renderPath(); } catch(e){}
  }
  mountEntry();
  var n = 0;
  var iv = setInterval(function(){
    n++;
    if (mountEntry() || n > 30) clearInterval(iv);
  }, 400);
  window.addEventListener("storage", function(e){
    if (e && e.key === K_LANG) { if (UI.root && UI.root.style.display !== "none") render(); mountEntry(); }
  }, false);
  document.addEventListener("keydown", function(e){
    if (e && e.key === "Escape" && UI.root && UI.root.style.display !== "none") close();
  }, false);
}

window.HKLevelTest = {
  __v: VERSION,
  open: open,
  close: close,
  start: startTest,
  changeLevel: setLevel,
  reset: resetTestProgress,
  currentLevel: currentLevel,
  counts: appCounts,
  questions: function(){ return BANK.slice(0); },
  grade: grade,
  /* نقطة اختبار للمراجعة بس — مالهاش أي واجهة في التطبيق */
  _engine: {newTest:newTest, next:nextQuestion, answer:answer, grade:grade, plan:function(){ return BLUEPRINT.slice(0); }}
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, false);
} else {
  init();
}
})();
