/* ================================================================
   حكايات · تصريفات الأفعال الشاذة والاختصارات (v1)
   الهدف: تغطية الحصيلة على أهم 4000 كلمة إنجليزي.
   كان ناقص ~250 تصريف شاذ (was, went, took...) و~120 اختصار (gonna, didn't...).
   الملف بيضيفهم على VOCAB بعد ما يتحمّل، بنفس معنى الفعل الأصلي أو بمعنى صريح.
   مفيش أسماء أعلام ومفيش شتائم.
   ================================================================ */
(function () {
  var IRREG = ["be was were been", "go went gone", "have had had", "do did done", "say said said", "get got got", "make made made", "know knew known", "think thought thought", "take took taken", "see saw seen", "come came come", "want wanted wanted", "use used used", "find found found", "give gave given", "tell told told", "work worked worked", "call called called", "try tried tried", "ask asked asked", "need needed needed", "feel felt felt", "become became become", "leave left left", "put put put", "mean meant meant", "keep kept kept", "let let let", "begin began begun", "seem seemed seemed", "help helped helped", "talk talked talked", "turn turned turned", "start started started", "show showed shown", "hear heard heard", "play played played", "run ran run", "move moved moved", "like liked liked", "live lived lived", "believe believed believed", "hold held held", "bring brought brought", "happen happened happened", "write wrote written", "provide provided provided", "sit sat sat", "stand stood stood", "lose lost lost", "pay paid paid", "meet met met", "include included included", "continue continued continued", "set set set", "learn learned learned", "change changed changed", "lead led led", "understand understood understood", "watch watched watched", "follow followed followed", "stop stopped stopped", "create created created", "speak spoke spoken", "read read read", "allow allowed allowed", "add added added", "spend spent spent", "grow grew grown", "open opened opened", "walk walked walked", "win won won", "offer offered offered", "remember remembered remembered", "love loved loved", "consider considered considered", "appear appeared appeared", "buy bought bought", "wait waited waited", "serve served served", "die died died", "send sent sent", "expect expected expected", "build built built", "stay stayed stayed", "fall fell fallen", "cut cut cut", "reach reached reached", "kill killed killed", "remain remained remained", "suggest suggested suggested", "raise raised raised", "pass passed passed", "sell sold sold", "require required required", "report reported reported", "decide decided decided", "pull pulled pulled", "break broke broken", "drive drove driven", "eat ate eaten", "drink drank drunk", "sleep slept slept", "wake woke woken", "wear wore worn", "teach taught taught", "catch caught caught", "throw threw thrown", "fly flew flown", "forget forgot forgotten", "choose chose chosen", "fight fought fought", "seek sought sought", "hide hid hidden", "ride rode ridden", "rise rose risen", "shake shook shaken", "sing sang sung", "swim swam swum", "steal stole stolen", "stick stuck stuck", "strike struck struck", "sweep swept swept", "tear tore torn", "feed fed fed", "flee fled fled", "freeze froze frozen", "hang hung hung", "lead led led", "lie lay lain", "lend lent lent", "light lit lit", "shine shone shone", "shoot shot shot", "shut shut shut", "spread spread spread", "spring sprang sprung", "bite bit bitten", "bleed bled bled", "blow blew blown", "breed bred bred", "deal dealt dealt", "dig dug dug", "draw drew drawn", "dream dreamed dreamed", "fit fit fit", "forbid forbade forbidden", "forgive forgave forgiven", "freeze froze frozen", "kneel knelt knelt", "lay laid laid", "mistake mistook mistaken", "overcome overcame overcome", "prove proved proved", "quit quit quit", "ring rang rung", "seek sought sought", "sink sank sunk", "slide slid slid", "smell smelled smelled", "spill spilled spilled", "spin spun spun", "spit spat spat", "split split split", "spoil spoiled spoiled", "spread spread spread", "sting stung stung", "swear swore sworn", "swing swung swung", "wind wound wound"];
  var CONTRACT = {"gonna": "هيعمل / رايح (going to)","wanna": "عايز (want to)","gotta": "لازم (got to)","gimme": "إديني (give me)","lemme": "سيبني (let me)","kinda": "نوعًا ما (kind of)","sorta": "نوعًا ما (sort of)","dunno": "معرفش (don't know)","ain't": "مش / مانا (am not / is not)","don't": "ما...ش (do not)","doesn't": "ما...ش (does not)","didn't": "ما...ش (did not)","isn't": "مش (is not)","aren't": "مش (are not)","wasn't": "ماكانش (was not)","weren't": "ماكانوش (were not)","haven't": "مانيش / معملتش (have not)","hasn't": "معملش (has not)","hadn't": "ماكانش عمل (had not)","won't": "مش هـ (will not)","wouldn't": "مش هـ (would not)","can't": "مش قادر (cannot)","couldn't": "ماقدرتش (could not)","shouldn't": "ماينفعش (should not)","mustn't": "ممنوع (must not)","needn't": "مش محتاج (need not)","I'm": "أنا (I am)","you're": "انت (you are)","he's": "هو (he is)","she's": "هي (she is)","it's": "هو/هي (it is)","we're": "احنا (we are)","they're": "هم (they are)","I've": "عندي (I have)","you've": "عندك (you have)","we've": "عندنا (we have)","they've": "عندهم (they have)","I'll": "هعمل (I will)","you'll": "هتعمل (you will)","he'll": "هيعمل (he will)","she'll": "هتعمل (she will)","it'll": "هيبقى (it will)","we'll": "هنعمل (we will)","they'll": "هيعملوا (they will)","I'd": "كنت هـ (I would)","you'd": "كنت هـ (you would)","he'd": "كان هـ (he would)","we'd": "كنا هـ (we would)","they'd": "كانوا هـ (they would)","let's": "يلا (let us)","that's": "ده (that is)","what's": "إيه (what is)","there's": "فيه (there is)","here's": "خد (here is)","who's": "مين (who is)","where's": "فين (where is)","how's": "إزاي (how is)","she'd": "كانت هـ (she would)","y'all": "انتوا كلكم (you all)","c'mon": "يلا (come on)","o'clock": "الساعة (of the clock)","ma'am": "يا فندم (madam)","'cause": "عشان (because)","cos": "عشان (because)","cuz": "عشان (because)","gonna be": "هيبقى (going to be)"};

  function run() {
    var V = window.VOCAB;
    if (!V) return;
    var order = ["A1", "A2", "B1", "B2", "C1", "C2"];
    var have = {}, arOf = {}, lvOf = {};
    order.forEach(function (lv) {
      (V[lv] || []).forEach(function (p) {
        if (!p || !p[0]) return;
        var w = String(p[0]).toLowerCase();
        have[w] = 1;
        if (!arOf[w] && p[1]) arOf[w] = String(p[1]);
        if (!lvOf[w]) lvOf[w] = lv;
      });
    });
    var added = 0;
    function push(lv, w, ar) {
      if (!w || have[w] || !ar) return;
      V[lv] = V[lv] || [];
      V[lv].push([w, ar]);
      have[w] = 1;
      added++;
    }
    IRREG.forEach(function (row) {
      var parts = row.split(" ");
      var base = parts[0];
      var lv = lvOf[base] || "A1";
      var ar = arOf[base] || "";
      if (!ar) return;
      for (var i = 1; i < parts.length; i++) {
        var f = parts[i];
        if (!f || f === base) continue;
        push(lv, f, ar + " (" + base + ")");
      }
    });
    Object.keys(CONTRACT).forEach(function (c) {
      push("A2", c, CONTRACT[c]);
    });
    /* جمع شاذ + كلمات أساسية + اختصارات من غير فاصلة عليا (شكل الشات) */
    var EXTRA = {"men": "رجالة (جمع man)", "women": "ستات (جمع woman)", "children": "أطفال (جمع child)", "feet": "أقدام (جمع foot)", "teeth": "سنان (جمع tooth)", "mice": "فيران (جمع mouse)", "geese": "إوز (جمع goose)", "people": "ناس", "am": "أكون (فعل be مع I)", "okay": "تمام / ماشي", "ok": "تمام / ماشي", "mom": "ماما", "mum": "ماما", "dad": "بابا", "yeah": "أيوة", "yep": "أيوة", "nope": "لأ", "oh": "آه / يا", "ah": "آه", "uh": "إمم", "um": "إمم", "huh": "ها؟", "dont": "ما...ش (do not)", "didnt": "ما...ش (did not)", "doesnt": "ما...ش (does not)", "isnt": "مش (is not)", "arent": "مش (are not)", "wasnt": "ماكانش (was not)", "werent": "ماكانوش (were not)", "wouldnt": "مش هـ (would not)", "couldnt": "ماقدرتش (could not)", "shouldnt": "ماينفعش (should not)", "havent": "معملتش (have not)", "hasnt": "معملش (has not)", "wont": "مش هـ (will not)", "cant": "مش قادر (cannot)", "aint": "مش (am not)", "im": "أنا (I am)", "ive": "عندي (I have)", "youre": "انت (you are)", "theyre": "هم (they are)", "thats": "ده (that is)", "whats": "إيه (what is)", "lets": "يلا (let us)", "dont know": "معرفش", "gonna": "هيعمل / رايح (going to)", "gotta": "لازم (got to)", "wanna": "عايز (want to)", "kinda": "نوعًا ما (kind of)"};
    Object.keys(EXTRA).forEach(function (w) {
      push(w.length > 6 ? "A2" : "A1", w, EXTRA[w]);
    });
    try { window.__hkVocabForms = { added: added, version: 1 }; } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
