/* ================================================================
   حكايات · إعادة اختيار كلمات القصة قبل القراءة (v1)
   المشكلة: قايمة «كلمات الدرس» كانت بتختار كلمات سهلة (small, family, day)
   وسايببة أصعب كلمات القصة. الملف ده بيعيد الاختيار بنفس منطق الاستيراد:
   مستوى الكلمة من VOCAB (Cambridge EVP) → الأصعب الأول، مع استبعاد
   الكلمات السهلة عن مستوى القصة والكلمات اللي ليها معنى أصلاً في القصة.
   مايلمسش أي كلمة مالهاش معنى عربي متأكد منه، ولو الناتج قليل بيرجع للأصل.
   ================================================================ */
(function () {
  var ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
  var LV = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  var STOP = {};
  ("a an the and or but if so to of in on at by for with from as is are was were be been being am do does did " +
   "have has had i you he she it we they me him her us them my your his its our their this that these those there here " +
   "not no yes very just then than when what which who whom whose how why where all any some more most other into over " +
   "under about after before again also because while would could should can will shall may might must one two three " +
   "said say says go going went come came get got make made take took know knew think thought see saw look looked " +
   "day days time now out up down off like well back still even much many").split(/\s+/).forEach(function (w) { if (w) STOP[w] = 1; });

  var lvMap = null, arMap = null;
  function build() {
    if (lvMap) return;
    lvMap = {}; arMap = {};
    var V = window.VOCAB || {};
    ORDER.forEach(function (lv) {
      (V[lv] || []).forEach(function (p) {
        if (!p || !p[0]) return;
        var w = String(p[0]).toLowerCase().trim();
        if (!w) return;
        if (!lvMap[w]) { lvMap[w] = LV[lv]; }
        if (!arMap[w] && p[1]) arMap[w] = String(p[1]).trim();
      });
    });
  }
  function levelOf(w) {
    /* أدنى مستوى في البنك للكلمة أو لجذرها — «minutes» متسجلة C2 في البنك
       لكن «minute» A1، فالمعنى الحقيقي للمستخدم إنها سهلة. */
    var best = lvMap[w] || 0;
    var f = [];
    if (/ies$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) f.push(w.slice(0, -2));
    if (/s$/.test(w)) f.push(w.slice(0, -1));
    if (/ied$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { f.push(w.slice(0, -2)); f.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { f.push(w.slice(0, -3)); f.push(w.slice(0, -3) + "e"); }
    if (/er$/.test(w)) f.push(w.slice(0, -2));
    if (/est$/.test(w)) f.push(w.slice(0, -3));
    for (var i = 0; i < f.length; i++) {
      var l = lvMap[f[i]];
      if (l && (!best || l < best)) best = l;
    }
    return best;
  }
  function arabicOf(w, gloss) {
    if (gloss && gloss[w]) return gloss[w];
    var base = w;
    var forms = [base];
    if (/ies$/.test(w)) forms.push(w.slice(0, -3) + "y");
    if (/s$/.test(w)) forms.push(w.slice(0, -1));
    if (/ed$/.test(w)) { forms.push(w.slice(0, -2)); forms.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { forms.push(w.slice(0, -3)); forms.push(w.slice(0, -3) + "e"); }
    for (var i = 0; i < forms.length; i++) { if (gloss && gloss[forms[i]]) return gloss[forms[i]]; if (arMap[forms[i]]) return arMap[forms[i]]; }
    return "";
  }
  function textOf(st) {
    var out = [];
    (st.chapters || []).forEach(function (ch) {
      (ch.sentences || []).forEach(function (s) { if (s && s.en) out.push(s.en); });
    });
    return out.join(" ");
  }
  /* صعوبة الكلمة: قايمة NGSL 1.01 (أشهر 2000 كلمة إنجليزي) هي المقياس.
     كلمة برّه القايمة = صعبة. جوه القايمة: كل ما رقمها أبعد = أصعب.
     (VOCAB مش مقياس صعوبة موثوق — فيه «minutes» في C2 و«comes» في C1.) */
  var rankMap = null;
  function buildRank() {
    if (rankMap) return rankMap;
    rankMap = {};
    try {
      var w = (window.NGSL && window.NGSL.w) || "";
      w.split(/\s+/).forEach(function (x, i) { if (x && !rankMap[x]) rankMap[x] = i + 1; });
    } catch (e) {}
    return rankMap;
  }
  /* أفعال شاذة + كلمات أساسية: مش في NGSL يعني مش معناها إنها صعبة */
  var IRREG = { gave:"give", given:"give", told:"tell", spoke:"speak", spoken:"speak", found:"find", went:"go", gone:"go",
    came:"come", took:"take", taken:"take", made:"make", said:"say", saw:"see", seen:"see", knew:"know", known:"know",
    thought:"think", brought:"bring", bought:"buy", caught:"catch", taught:"teach", felt:"feel", left:"leave",
    kept:"keep", held:"hold", stood:"stand", sat:"sit", ran:"run", ate:"eat", eaten:"eat", drank:"drink", slept:"sleep",
    wrote:"write", written:"write", read:"read", heard:"hear", lost:"lose", paid:"pay", met:"meet", sent:"send",
    spent:"spend", built:"build", began:"begin", begun:"begin", broke:"break", broken:"break", wore:"wear", won:"win" };
  var BASIC = {};
  ("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty " +
   "thirty forty fifty sixty seventy eighty ninety hundred thousand million first second third fourth fifth " +
   "red blue green yellow black white brown grey gray pink orange purple " +
   "monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december " +
   "mum mom dad mother father sister brother son daughter baby boy girl man woman men women child children " +
   "big small long short good bad new old hot cold warm cool fast slow easy hard happy sad").split(/\s+/).forEach(function (w) { if (w) BASIC[w] = 1; });

  function rankOf(w) {
    var r = buildRank();
    if (BASIC[w]) return 1;
    if (IRREG[w] && r[IRREG[w]]) return r[IRREG[w]];
    if (r[w]) return r[w];
    var f = [];
    if (/ies$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) f.push(w.slice(0, -2));
    if (/s$/.test(w)) f.push(w.slice(0, -1));
    if (/ied$/.test(w)) f.push(w.slice(0, -3) + "y");
    if (/ed$/.test(w)) { f.push(w.slice(0, -2)); f.push(w.slice(0, -1)); }
    if (/ing$/.test(w)) { f.push(w.slice(0, -3)); f.push(w.slice(0, -3) + "e"); }
    for (var i = 0; i < f.length; i++) if (r[f[i]]) return r[f[i]];
    return 0;
  }
  var FLOOR = { A1: 500, A2: 1000, B1: 1500, B2: 2000, C1: 2500, C2: 3000 };
  function pick(st) {
    var text = textOf(st);
    if (!text) return null;
    var freq = {}, lowerSeen = {};
    (text.match(/[A-Za-z']{3,}/g) || []).forEach(function (w) {
      var k = w.toLowerCase().replace(/'s$/, "");
      if (STOP[k]) return;
      freq[k] = (freq[k] || 0) + 1;
      if (/^[a-z]/.test(w)) lowerSeen[k] = 1;
    });
    /* الفلترة على مستوى المستخدم مش مستوى القصة (طلب محمد) */
    var uLv = "";
    try { uLv = (typeof window.currentLevel === "function") ? window.currentLevel() : ""; } catch (e) {}
    if (!uLv) { try { uLv = localStorage.getItem("hk_level_v1") || ""; } catch (e) {} }
    if (!FLOOR[uLv]) uLv = st.level;
    /* أرضية صلبة: أي كلمة من أهم 1000 كلمة إنجليزي تتشال مهما كان مصدرها
       (حتى لو كانت من كلمات الكاتب القديمة) — قرار محمد. */
    var floor = FLOOR[uLv] || 1500;
    /* كلمات المستخدم المحفوظة = عارفها، مبتظهرش */
    var mine = {};
    try { Object.keys((window.S && S.words) || {}).forEach(function (k) { mine[k] = 1; }); } catch (e) {}
    var gloss = st.gloss || {};
    var cands = [];
    Object.keys(freq).forEach(function (w) {
      if (!lowerSeen[w]) return;                 /* أسماء العلم */
      if (mine[w]) return;                       /* المستخدم عارفها */
      var bl = levelOf(w);
      if (bl && bl <= LV[uLv]) return;           /* بنك EVP: ≤ مستوى المستخدم = سهلة، تتشال */
      var rank = rankOf(w);
      if (rank && rank <= floor) return;          /* فلتر مساعد: من أشهر كلمات الإنجليزي */
      var ar = arabicOf(w, gloss);
      if (!ar) return;                           /* مفيش معنى متأكد = مانعرضهاش */
      /* الترتيب: مستوى البنك الأول (الأعلى = أصعب)، وبعده التردد للكلمات اللي مش في البنك */
      var hard = bl ? (7 - bl) * 1000 : (rank ? 600 + (rank / 2000) * 100 : 900);
      var score = hard + Math.min(w.length, 12) + (freq[w] >= 2 ? 8 : 0);
      cands.push({ w: w, ar: ar, s: score });
    });
    cands.sort(function (a, b) { return b.s - a.s; });
    /* الأمان أولًا: كلمات القايمة القديمة اللي لسه صعبة بتفضل زي ما هي
       (كاتبها إنسان)، وبنشيل السهل بس، وبعدين نكمّل من المحسوب.
       لو مفيش بديل كفاية، بنرجّع القديم كله — مانخسرش حاجة. */
    var oldKeys = (st.key || []).map(function (k) { return k && k.w; }).filter(Boolean);
    var gloss = st.gloss || {};
    var kept = [];
    oldKeys.forEach(function (w) {
      if (mine[w]) return;                         /* عارفها = نشيلها */
      var bl2 = levelOf(w);
      if (bl2 && bl2 <= LV[uLv]) return;           /* البنك: ≤ مستوى المستخدم = سهلة */
      var r = rankOf(w);
      if (r && r <= floor) return;                  /* التردد المساعد */
      if (BASIC[w]) return;
      kept.push({ w: w, ar: arabicOf(w, gloss) || "" });
    });
    kept = kept.filter(function (k) { return k.ar; });
    var have = {};
    kept.forEach(function (k) { have[k.w] = 1; });
    var out = kept.slice();
    cands.forEach(function (c) { if (out.length < 10 && !have[c.w]) { out.push({ w: c.w, ar: c.ar }); have[c.w] = 1; } });
    /* مش بنكمّل العدد بكلمات سهلة: لو القصة فيها ٤ كلمات صعبة بس، نعرض ٤.
       (٤ صعبة أنفع من ١٠ نصهم سهل.) بنرجع للقديم بس لو الناتج أقل من ٣. */
    if (!out.length) return null;               /* مفيش ولا كلمة صعبة = نسيب الأصل */
    return out.slice(0, 10);
  }
  function run() {
    build();
    var list = window.STORIES || [];
    var changed = 0;
    list.forEach(function (st) {
      if (!st || st.imported) return;      /* المستورد بيتحسب وقت البناء */
      var picked = pick(st);
      if (!picked || !picked.length) return;
      var old = (st.key || []).map(function (k) { return k && k.w; }).join("|");
      var neu = picked.map(function (p) { return p.w; }).join("|");
      if (old === neu) return;
      st.key = picked.map(function (p) { return { w: p.w, ar: p.ar }; });
      if (st.lesson && st.lesson.key) st.lesson.key = st.key.slice();
      /* المعاني الجديدة تتضاف للقاموس المحلي عشان الدوس على الكلمة يلاقيها */
      st.gloss = st.gloss || {};
      picked.forEach(function (p) { if (!st.gloss[p.w]) st.gloss[p.w] = p.ar; });
      changed++;
    });
    try { window.__hkStoryVocab = { changed: changed, total: list.length, version: 1 }; } catch (e) {}
  }
  try { window.__hkPick = pick; window.__hkLevelOf = levelOf; window.__hkLV = LV; } catch (e) {}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
