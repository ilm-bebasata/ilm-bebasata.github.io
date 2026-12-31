/* ============================================================================
   azkar.js — أذكار + عدّاد «صلّ على النبي ﷺ» لتطبيق «حكايات»
   ilm-bebasata.github.io/english  ·  ES5 · single file · no libraries
   no external assets · no network · localStorage (hk_ prefix) only
   النصوص من «حصن المسلم» (سعيد بن علي بن وهف القحطاني)، وكل ذكر معه تخريجه.
   ========================================================================== */
(function () {
  "use strict";

  var LANG_KEY = "hk_lang_v1";        /* مفتاح لغة الواجهة في التطبيق */
  var STATE_KEY = "hk_azkar_v1";      /* عدّادات الأذكار */
  var SAL_KEY = "hk_azkar_salawat_v1";/* عدّاد الصلاة على النبي ﷺ */

  /* ---------------------------------------------------------------- state */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }

  function lang() { return lsGet(LANG_KEY) === "en" ? "en" : "ar"; }
  function T(ar, en) { return lang() === "en" ? en : ar; }

  var state = { c: {} };
  function loadState() {
    var raw = lsGet(STATE_KEY), o = null;
    try { o = raw ? JSON.parse(raw) : null; } catch (e) { o = null; }
    state = (o && typeof o === "object" && o.c && typeof o.c === "object") ? o : { c: {} };
  }
  function saveState() { lsSet(STATE_KEY, JSON.stringify(state)); }

  function salawat() { var n = parseInt(lsGet(SAL_KEY), 10); return isNaN(n) || n < 0 ? 0 : n; }
  function setSalawat(n) { lsSet(SAL_KEY, String(n)); }

  var AR_D = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  function num(n) {
    var s = String(n), out = "", i;
    if (lang() === "en") return s;
    for (i = 0; i < s.length; i++) out += AR_D[s.charAt(i)] || s.charAt(i);
    return out;
  }

  /* ----------------------------------------------------------------- data
     n = العدد المطلوب. n = 0 يعني: الحديث لم يحدد عددًا، فالعدّاد يعدّ تصاعديًا.
     sa / sn = سطر المصدر كما هو (سورة/آية أو رواه البخاري ورقمه).
  ------------------------------------------------------------------------ */
  var DATA = [
    {
      id: "morning", t: "أذكار الصباح", e: "Morning adhkar",
      items: [
        {
          id: "m01", n: 1,
          ar: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُودُهُ حِفْظُهُمَا، وَهُوَ الْعَلِيُّ الْعَظِيمُ",
          en: "Allah: there is no god but He, the Ever-Living, the Sustainer. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and the earth. Who could intercede with Him except by His permission? He knows what is before them and what is behind them, and they encompass nothing of His knowledge except what He wills. His Kursi extends over the heavens and the earth, and preserving them does not tire Him. He is the Most High, the Most Great.",
          sa: "سورة البقرة، الآية ٢٥٥",
          sn: "Al-Baqarah 2:255"
        },
        {
          id: "m02", n: 3,
          ar: "قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِنْ شَرِّ مَا خَلَقَ، وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَهِ النَّاسِ، مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ.",
          en: "Say: He is Allah, the One; Allah, the Eternal Refuge; He neither begets nor is born, and there is nothing comparable to Him.\nSay: I seek refuge in the Lord of the daybreak from the evil of what He created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies.\nSay: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer who whispers into the hearts of mankind, from among jinn and mankind.",
          sa: "رواه أبو داود ٥٠٨٢، والترمذي ٣٥٧٥",
          sn: "Abu Dawud 5082 · Tirmidhi 3575"
        },
        {
          id: "m03", n: 1,
          ar: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
          en: "We have entered the morning and the dominion belongs to Allah. Praise be to Allah. There is no god but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things. My Lord, I ask You for the good of this day and the good after it, and I seek refuge in You from the evil of this day and the evil after it. My Lord, I seek refuge in You from laziness and the frailty of old age. My Lord, I seek refuge in You from punishment in the Fire and punishment in the grave.",
          sa: "رواه مسلم ٢٧٢٣",
          sn: "Muslim 2723"
        },
        {
          id: "m04", n: 1,
          ar: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
          en: "O Allah, by You we enter the morning, by You we enter the evening, by You we live and by You we die, and to You is the rising.",
          sa: "رواه أبو داود ٥٠٦٨، والترمذي ٣٣٩١",
          sn: "Abu Dawud 5068 · Tirmidhi 3391"
        },
        {
          id: "m05", n: 1,
          ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
          en: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I keep Your covenant and promise as much as I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.",
          sa: "رواه البخاري ٦٣٠٦",
          sn: "Bukhari 6306"
        },
        {
          id: "m06", n: 3,
          ar: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
          en: "O Allah, grant me health in my body; O Allah, grant me health in my hearing; O Allah, grant me health in my sight. There is no god but You. O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. There is no god but You.",
          sa: "رواه أبو داود ٥٠٩٠",
          sn: "Abu Dawud 5090"
        },
        {
          id: "m07", n: 1,
          ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
          en: "O Allah, I ask You for pardon and wellbeing in this world and the next. O Allah, I ask You for pardon and wellbeing in my religion, my worldly life, my family and my wealth. O Allah, conceal my faults and calm my fears. O Allah, guard me from in front of me and behind me, from my right and my left, and from above me, and I seek refuge in Your greatness from being taken away from beneath me.",
          sa: "رواه أبو داود ٥٠٧٤",
          sn: "Abu Dawud 5074"
        },
        {
          id: "m08", n: 1,
          ar: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
          en: "O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything: I bear witness that there is no god but You. I seek refuge in You from the evil of my own self, from the evil of Satan and his ascribing partners to Allah, and from bringing harm upon myself or bringing it to a Muslim.",
          sa: "رواه أبو داود ٥٠٦٧، والترمذي ٣٣٩٢",
          sn: "Abu Dawud 5067 · Tirmidhi 3392"
        },
        {
          id: "m09", n: 3,
          ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ",
          en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
          sa: "رواه أبو داود ٥٠٨٨",
          sn: "Abu Dawud 5088"
        },
        {
          id: "m10", n: 3,
          ar: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
          en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my prophet.",
          sa: "رواه ابن ماجه ٣٨٧٠، وحسّنه الألباني",
          sn: "Ibn Majah 3870 (hasan)"
        },
        {
          id: "m11", n: 100,
          ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
          en: "Glory to Allah and praise be to Him.",
          sa: "رواه مسلم ٢٦٩٢",
          sn: "Muslim 2692"
        },
        {
          id: "m12", n: 100,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
          en: "There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He is able to do all things.",
          sa: "رواه البخاري ٣٢٩٣، ومسلم ٢٦٩١",
          sn: "Bukhari 3293 · Muslim 2691"
        },
        {
          id: "m13", n: 3,
          ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
          en: "Glory to Allah and praise be to Him, as much as the number of His creation, as much as pleases Him, as much as the weight of His Throne, and as much as the ink of His words.",
          sa: "رواه مسلم ٢٧٢٦",
          sn: "Muslim 2726"
        },
        {
          id: "m14", n: 1,
          ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",
          en: "O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds.",
          sa: "رواه ابن ماجه ٩٢٥",
          sn: "Ibn Majah 925"
        },
        {
          id: "m15", n: 100,
          ar: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
          en: "I seek Allah's forgiveness and turn to Him in repentance.",
          sa: "رواه البخاري ٦٣٠٧، ومسلم ٢٧٠٢",
          sn: "Bukhari 6307 · Muslim 2702"
        },
        {
          id: "m16", n: 4,
          ar: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
          en: "O Allah, I call You to witness, and I call the bearers of Your Throne, Your angels and all Your creation to witness that You are Allah, there is no god but You alone, with no partner, and that Muhammad is Your servant and messenger. (Four times.)",
          sa: "رواه أبو داود",
          sn: "Abu Dawud"
        },
        {
          id: "m17", n: 1,
          ar: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
          en: "O Allah, whatever blessing I or any of Your creation have this morning comes from You alone, with no partner. To You belongs all praise and all thanks.",
          sa: "رواه أبو داود",
          sn: "Abu Dawud"
        },
        {
          id: "m18", n: 7,
          ar: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
          en: "Allah is enough for me; there is no god but Him. In Him I put my trust, and He is the Lord of the mighty Throne. (Seven times.)",
          sa: "رواه أبو داود",
          sn: "Abu Dawud"
        },
        {
          id: "m19", n: 1,
          ar: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ",
          en: "O Ever-Living, O Sustainer, by Your mercy I seek help. Set all my affairs right and do not leave me to myself for even a blink.",
          sa: "رواه النسائي والحاكم",
          sn: "Nasa'i · Hakim"
        },
        {
          id: "m20", n: 1,
          ar: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
          en: "We have entered the morning upon the natural faith of Islam, upon the word of sincere devotion, upon the religion of our prophet Muhammad ﷺ, and upon the way of our father Ibrahim, a monotheist who submitted, and he was not of those who associate others with Allah.",
          sa: "رواه أحمد",
          sn: "Ahmad"
        },
        {
          id: "m21", n: 10,
          ar: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
          en: "O Allah, send blessings and peace upon our prophet Muhammad. (Ten times.)",
          sa: "رواه الطبراني وحسّنه الألباني",
          sn: "Tabarani (hasan by al-Albani)"
        }
      ]
    },
    {
      id: "evening", t: "أذكار المساء", e: "Evening adhkar",
      items: [
        {
          id: "e01", n: 1,
          ar: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ، لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ، لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ، مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ، يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ، وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ، وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ، وَلَا يَؤُودُهُ حِفْظُهُمَا، وَهُوَ الْعَلِيُّ الْعَظِيمُ",
          en: "Allah: there is no god but He, the Ever-Living, the Sustainer. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and the earth. Who could intercede with Him except by His permission? He knows what is before them and what is behind them, and they encompass nothing of His knowledge except what He wills. His Kursi extends over the heavens and the earth, and preserving them does not tire Him. He is the Most High, the Most Great.",
          sa: "سورة البقرة، الآية ٢٥٥",
          sn: "Al-Baqarah 2:255"
        },
        {
          id: "e02", n: 3,
          ar: "قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، مِنْ شَرِّ مَا خَلَقَ، وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ، وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ، وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ.\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ، مَلِكِ النَّاسِ، إِلَهِ النَّاسِ، مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ، الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ، مِنَ الْجِنَّةِ وَالنَّاسِ.",
          en: "Say: He is Allah, the One; Allah, the Eternal Refuge; He neither begets nor is born, and there is nothing comparable to Him.\nSay: I seek refuge in the Lord of the daybreak from the evil of what He created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies.\nSay: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer who whispers into the hearts of mankind, from among jinn and mankind.",
          sa: "رواه أبو داود ٥٠٨٢، والترمذي ٣٥٧٥",
          sn: "Abu Dawud 5082 · Tirmidhi 3575"
        },
        {
          id: "e03", n: 1,
          ar: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
          en: "We have entered the evening and the dominion belongs to Allah. Praise be to Allah. There is no god but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things. My Lord, I ask You for the good of this night and the good after it, and I seek refuge in You from the evil of this night and the evil after it. My Lord, I seek refuge in You from laziness and the frailty of old age. My Lord, I seek refuge in You from punishment in the Fire and punishment in the grave.",
          sa: "رواه مسلم ٢٧٢٣",
          sn: "Muslim 2723"
        },
        {
          id: "e04", n: 1,
          ar: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
          en: "O Allah, by You we enter the evening, by You we enter the morning, by You we live and by You we die, and to You is the final return.",
          sa: "رواه أبو داود ٥٠٦٨، والترمذي ٣٣٩١",
          sn: "Abu Dawud 5068 · Tirmidhi 3391"
        },
        {
          id: "e05", n: 1,
          ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
          en: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I keep Your covenant and promise as much as I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.",
          sa: "رواه البخاري ٦٣٠٦",
          sn: "Bukhari 6306"
        },
        {
          id: "e06", n: 3,
          ar: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
          en: "O Allah, grant me health in my body; O Allah, grant me health in my hearing; O Allah, grant me health in my sight. There is no god but You. O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. There is no god but You.",
          sa: "رواه أبو داود ٥٠٩٠",
          sn: "Abu Dawud 5090"
        },
        {
          id: "e07", n: 1,
          ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
          en: "O Allah, I ask You for pardon and wellbeing in this world and the next. O Allah, I ask You for pardon and wellbeing in my religion, my worldly life, my family and my wealth. O Allah, conceal my faults and calm my fears. O Allah, guard me from in front of me and behind me, from my right and my left, and from above me, and I seek refuge in Your greatness from being taken away from beneath me.",
          sa: "رواه أبو داود ٥٠٧٤",
          sn: "Abu Dawud 5074"
        },
        {
          id: "e08", n: 1,
          ar: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",
          en: "O Allah, Knower of the unseen and the seen, Originator of the heavens and the earth, Lord and Sovereign of everything: I bear witness that there is no god but You. I seek refuge in You from the evil of my own self, from the evil of Satan and his ascribing partners to Allah, and from bringing harm upon myself or bringing it to a Muslim.",
          sa: "رواه أبو داود ٥٠٦٧، والترمذي ٣٣٩٢",
          sn: "Abu Dawud 5067 · Tirmidhi 3392"
        },
        {
          id: "e09", n: 3,
          ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ",
          en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
          sa: "رواه أبو داود ٥٠٨٨",
          sn: "Abu Dawud 5088"
        },
        {
          id: "e10", n: 3,
          ar: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
          en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my prophet.",
          sa: "رواه ابن ماجه ٣٨٧٠، وحسّنه الألباني",
          sn: "Ibn Majah 3870 (hasan)"
        },
        {
          id: "e11", n: 100,
          ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
          en: "Glory to Allah and praise be to Him.",
          sa: "رواه مسلم ٢٦٩٢",
          sn: "Muslim 2692"
        },
        {
          id: "e12", n: 100,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
          en: "There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He is able to do all things.",
          sa: "رواه البخاري ٣٢٩٣، ومسلم ٢٦٩١",
          sn: "Bukhari 3293 · Muslim 2691"
        },
        {
          id: "e13", n: 100,
          ar: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
          en: "I seek Allah's forgiveness and turn to Him in repentance.",
          sa: "رواه البخاري ٦٣٠٧، ومسلم ٢٧٠٢",
          sn: "Bukhari 6307 · Muslim 2702"
        },
        {
          id: "e14", n: 4,
          ar: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
          en: "O Allah, I call You to witness, and I call the bearers of Your Throne, Your angels and all Your creation to witness that You are Allah, there is no god but You alone, with no partner, and that Muhammad is Your servant and messenger. (Four times.)",
          sa: "رواه أبو داود",
          sn: "Abu Dawud"
        },
        {
          id: "e15", n: 1,
          ar: "اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",
          en: "O Allah, whatever blessing I or any of Your creation have this evening comes from You alone, with no partner. To You belongs all praise and all thanks.",
          sa: "رواه أبو داود",
          sn: "Abu Dawud"
        },
        {
          id: "e16", n: 7,
          ar: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
          en: "Allah is enough for me; there is no god but Him. In Him I put my trust, and He is the Lord of the mighty Throne. (Seven times.)",
          sa: "رواه أبو داود",
          sn: "Abu Dawud"
        },
        {
          id: "e17", n: 1,
          ar: "يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ",
          en: "O Ever-Living, O Sustainer, by Your mercy I seek help. Set all my affairs right and do not leave me to myself for even a blink.",
          sa: "رواه النسائي والحاكم",
          sn: "Nasa'i · Hakim"
        },
        {
          id: "e18", n: 1,
          ar: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا، وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
          en: "We have entered the evening upon the natural faith of Islam, upon the word of sincere devotion, upon the religion of our prophet Muhammad ﷺ, and upon the way of our father Ibrahim, a monotheist who submitted, and he was not of those who associate others with Allah.",
          sa: "رواه أحمد",
          sn: "Ahmad"
        },
        {
          id: "e19", n: 3,
          ar: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
          en: "I seek refuge in the perfect words of Allah from the evil of what He has created. (Three times.)",
          sa: "رواه مسلم والترمذي",
          sn: "Muslim · Tirmidhi"
        },
        {
          id: "e20", n: 10,
          ar: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
          en: "O Allah, send blessings and peace upon our prophet Muhammad. (Ten times.)",
          sa: "رواه الطبراني وحسّنه الألباني",
          sn: "Tabarani (hasan by al-Albani)"
        }
      ]
    },
    {
      id: "prayer", t: "أذكار بعد الصلاة", e: "After the prayer",
      items: [
        {
          id: "p01", n: 3,
          ar: "أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ، أَسْتَغْفِرُ اللَّهَ. اللَّهُمَّ أَنْتَ السَّلَامُ، وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
          en: "I seek Allah's forgiveness (three times). O Allah, You are Peace and from You comes peace; blessed are You, O Possessor of majesty and honour.",
          sa: "رواه مسلم ٥٩١",
          sn: "Muslim 591"
        },
        {
          id: "p02", n: 1,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
          en: "There is no god but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things. O Allah, none can withhold what You give, and none can give what You withhold, and no wealth or fortune can benefit anyone against You.",
          sa: "رواه البخاري ٨٤٤، ومسلم ٥٩٣",
          sn: "Bukhari 844 · Muslim 593"
        },
        {
          id: "p03", n: 1,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ",
          en: "There is no god but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things. There is no might and no power except with Allah. There is no god but Allah, and we worship none but Him. His is the favour, His is the bounty, and His is the finest praise. There is no god but Allah, sincere in devotion to Him, even if the disbelievers dislike it.",
          sa: "رواه مسلم ٥٩٤",
          sn: "Muslim 594"
        },
        {
          id: "p04", n: 33,
          ar: "سُبْحَانَ اللَّهِ (ثلاثًا وثلاثين)، وَالْحَمْدُ لِلَّهِ (ثلاثًا وثلاثين)، وَاللَّهُ أَكْبَرُ (ثلاثًا وثلاثين)، ثُمَّ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
          en: "Glory to Allah, praise to Allah, Allah is the Greatest (each thirty-three times), then: there is no god but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things.",
          sa: "رواه مسلم ٥٩٧",
          sn: "Muslim 597"
        },
        {
          id: "p05", n: 1,
          ar: "قُلْ هُوَ اللَّهُ أَحَدٌ … وَقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ … وَقُلْ أَعُوذُ بِرَبِّ النَّاسِ … (المعوذات كاملةً بعد كل صلاة)",
          en: "Recite the three surahs al-Ikhlas, al-Falaq and an-Nas after every prayer (full text is in the morning section).",
          sa: "رواه أبو داود ١٥٢٣",
          sn: "Abu Dawud 1523"
        },
        {
          id: "p06", n: 1,
          ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا (بعد سلام الفجر)",
          en: "O Allah, I ask You for beneficial knowledge, good provision, and accepted deeds. (After the dawn prayer.)",
          sa: "رواه ابن ماجه ٩٢٥",
          sn: "Ibn Majah 925"
        },
        {
          id: "p07", n: 10,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، يُحْيِي وَيُمِيتُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ (عشر مرات بعد المغرب والفجر)",
          en: "There is no god but Allah alone, with no partner; His is the dominion and His is the praise; He gives life and causes death, and He is able to do all things. (Ten times after sunset and dawn prayers.)",
          sa: "رواه الترمذي ٣٤٧٤، وحسّنه",
          sn: "Tirmidhi 3474 (hasan)"
        },
        {
          id: "p08", n: 1,
          ar: "آيَةُ الْكُرْسِيِّ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
          en: "Ayat al-Kursi: Allah, there is no god but He, the Ever-Living, the Sustainer; neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and the earth. Who could intercede with Him except by His permission? He knows what is before them and what is behind them, and they encompass nothing of His knowledge except what He wills. His Kursi extends over the heavens and the earth, and preserving them does not tire Him. He is the Most High, the Most Great.",
          sa: "رواه النسائي وصححه الألباني",
          sn: "Nasa'i (sahih by al-Albani)"
        },
        {
          id: "p09", n: 1,
          ar: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ",
          en: "O Allah, help me to remember You, to thank You, and to worship You well.",
          sa: "رواه أبو داود والنسائي",
          sn: "Abu Dawud · Nasa'i"
        }
      ]
    },
    {
      id: "sleep", t: "أذكار النوم", e: "Before sleep",
      items: [
        {
          id: "s01", n: 3,
          ar: "يَجْمَعُ كَفَّيْهِ ثُمَّ يَنْفُثُ فِيهِمَا، فَيَقْرَأُ: قُلْ هُوَ اللَّهُ أَحَدٌ … وَقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ … وَقُلْ أَعُوذُ بِرَبِّ النَّاسِ … ثُمَّ يَمْسَحُ بِهِمَا مَا اسْتَطَاعَ مِنْ جَسَدِهِ، يَبْدَأُ بِهِمَا عَلَى رَأْسِهِ وَوَجْهِهِ وَمَا أَقْبَلَ مِنْ جَسَدِهِ",
          en: "He cups his hands together, blows in them, recites al-Ikhlas, al-Falaq and an-Nas, then wipes with them whatever he can of his body, starting with his head, his face and the front of his body. (Three times.)",
          sa: "رواه البخاري ٥٠١٧، ومسلم ٢١٩٢",
          sn: "Bukhari 5017 · Muslim 2192"
        },
        {
          id: "s02", n: 1,
          ar: "آيَةُ الْكُرْسِيِّ: اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ … (إلى آخر الآية، البقرة ٢٥٥)",
          en: "Ayat al-Kursi: Allah, there is no god but He, the Ever-Living, the Sustainer … (to the end of the verse; full text in the morning section).",
          sa: "رواه البخاري ٢٣١١",
          sn: "Bukhari 2311"
        },
        {
          id: "s03", n: 1,
          ar: "آمَنَ الرَّسُولُ بِمَا أُنْزِلَ إِلَيْهِ مِنْ رَبِّهِ وَالْمُؤْمِنُونَ، كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ، لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِنْ رُسُلِهِ، وَقَالُوا سَمِعْنَا وَأَطَعْنَا، غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ. لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا، لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ، رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا، رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِنْ قَبْلِنَا، رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ، وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا، أَنْتَ مَوْلَانَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
          en: "The Messenger has believed in what was revealed to him from his Lord, and so have the believers. All of them have believed in Allah and His angels and His books and His messengers: We make no distinction between any of His messengers. And they say: We hear and we obey. We seek Your forgiveness, our Lord, and to You is the final destination. Allah does not charge a soul except within its capacity. It has what good it has gained and bears what evil it has earned. Our Lord, do not hold us accountable if we forget or err. Our Lord, lay not on us a burden like that which You laid on those before us. Our Lord, burden us not with what we have no strength to bear. Pardon us, forgive us, and have mercy on us. You are our protector, so give us victory over the disbelieving people.",
          sa: "سورة البقرة، الآيتان ٢٨٥–٢٨٦ · رواه البخاري ٤٠٠٨، ومسلم ٨٠٧",
          sn: "Al-Baqarah 2:285-286 · Bukhari 4008 · Muslim 807"
        },
        {
          id: "s04", n: 1,
          ar: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا، بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
          en: "In Your name, my Lord, I lay my side down, and by You I raise it. If You take my soul, have mercy on it; and if You return it, protect it as You protect Your righteous servants.",
          sa: "رواه البخاري ٦٣٢٠، ومسلم ٢٧١٤",
          sn: "Bukhari 6320 · Muslim 2714"
        },
        {
          id: "s05", n: 1,
          ar: "اللَّهُمَّ إِنَّكَ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا. اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ",
          en: "O Allah, You created my soul and You take it; Yours is its death and its life. If You keep it alive, protect it; and if You cause it to die, forgive it. O Allah, I ask You for wellbeing.",
          sa: "رواه مسلم ٢٧١٢",
          sn: "Muslim 2712"
        },
        {
          id: "s06", n: 3,
          ar: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
          en: "O Allah, protect me from Your punishment on the day You raise Your servants.",
          sa: "رواه الترمذي ٣٣٩٨، وأبو داود ٥٠٤٥",
          sn: "Tirmidhi 3398 · Abu Dawud 5045"
        },
        {
          id: "s07", n: 1,
          ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
          en: "In Your name, O Allah, I die and I live.",
          sa: "رواه البخاري ٦٣٢٤، ومسلم ٢٧١١",
          sn: "Bukhari 6324 · Muslim 2711"
        },
        {
          id: "s08", n: 33,
          ar: "سُبْحَانَ اللَّهِ (ثلاثًا وثلاثين)، وَالْحَمْدُ لِلَّهِ (ثلاثًا وثلاثين)، وَاللَّهُ أَكْبَرُ (أربعًا وثلاثين)",
          en: "Glory to Allah (thirty-three), praise to Allah (thirty-three), Allah is the Greatest (thirty-four).",
          sa: "رواه البخاري ٣٧٠٥، ومسلم ٢٧٢٧",
          sn: "Bukhari 3705 · Muslim 2727"
        },
        {
          id: "s09", n: 1,
          ar: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ",
          en: "All praise is for Allah who fed us, gave us drink, provided for us and gave us shelter. How many have no provider and no shelter.",
          sa: "رواه مسلم",
          sn: "Muslim"
        },
        {
          id: "s10", n: 1,
          ar: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ © 2026 أذكار المسلم · athkar-almuslim.org",
          en: "O Allah, I submit myself to You, I turn my face to You, I entrust my affairs to You, and I lean my back on You, in hope and in fear of You. There is no refuge and no escape from You except to You. I believe in Your book which You sent down, and in Your prophet whom You sent.",
          sa: "رواه البخاري ومسلم",
          sn: "Bukhari · Muslim"
        }
      ]
    },
    {
      id: "waking", t: "أذكار الاستيقاظ", e: "When you wake up",
      items: [
        {
          id: "w01", n: 1,
          ar: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
          en: "All praise is for Allah who gave us life after death, and to Him is the return.",
          sa: "رواه البخاري",
          sn: "Bukhari"
        },
        {
          id: "w02", n: 1,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ اغْفِرْ لِي",
          en: "There is no god but Allah alone, with no partner; His is the dominion and His is the praise, and He is able to do all things. Praise be to Allah, glory be to Allah, there is no god but Allah, Allah is the Greatest, and there is no might and no power except with Allah. O Allah, forgive me.",
          sa: "رواه البخاري",
          sn: "Bukhari"
        },
        {
          id: "w03", n: 1,
          ar: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ © 2026 أذكار المسلم · athkar-almuslim.org",
          en: "All praise is for Allah who gave my body health, returned my soul to me, and allowed me to remember Him.",
          sa: "رواه الترمذي",
          sn: "Tirmidhi"
        }
      ]
    },
    {
      id: "istighfar", t: "الاستغفار والتسبيح", e: "Istighfar and tasbih",
      items: [
        {
          id: "i01", n: 1,
          ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
          en: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I keep Your covenant and promise as much as I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.",
          sa: "رواه البخاري ٦٣٠٦",
          sn: "Bukhari 6306"
        },
        {
          id: "i02", n: 100,
          ar: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
          en: "I seek Allah's forgiveness and turn to Him in repentance.",
          sa: "رواه البخاري ٦٣٠٧، ومسلم ٢٧٠٢",
          sn: "Bukhari 6307 · Muslim 2702"
        },
        {
          id: "i03", n: 100,
          ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
          en: "Glory to Allah and praise be to Him.",
          sa: "رواه مسلم ٢٦٩٢",
          sn: "Muslim 2692"
        },
        {
          id: "i04", n: 0,
          ar: "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
          en: "Two phrases light on the tongue, heavy on the scales, dear to the Most Merciful: Glory to Allah and praise be to Him; Glory to Allah, the Mighty.",
          sa: "رواه البخاري ٦٤٠٦ و٦٦٨٢، ومسلم ٢٦٩٤ (بغير عدد محدود)",
          sn: "Bukhari 6406, 6682 · Muslim 2694 (no fixed count)"
        },
        {
          id: "i05", n: 100,
          ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
          en: "There is no god but Allah alone, with no partner. His is the dominion and His is the praise, and He is able to do all things.",
          sa: "رواه البخاري ٣٢٩٣، ومسلم ٢٦٩١",
          sn: "Bukhari 3293 · Muslim 2691"
        },
        {
          id: "i06", n: 100,
          ar: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ، إِنَّكَ أَنْتَ التَّوَّابُ الْغَفُورُ",
          en: "My Lord, forgive me and accept my repentance; You are the Oft-Returning, the Most Forgiving.",
          sa: "رواه أبو داود ١٥١٦، والترمذي ٣٤٣٤",
          sn: "Abu Dawud 1516 · Tirmidhi 3434"
        },
        {
          id: "i07", n: 0,
          ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
          en: "O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. You are Praiseworthy, Most Glorious. O Allah, bless Muhammad and the family of Muhammad, as You blessed Ibrahim and the family of Ibrahim. You are Praiseworthy, Most Glorious.",
          sa: "رواه البخاري ٣٣٧٠",
          sn: "Bukhari 3370"
        },
        {
          id: "i08", n: 0,
          ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
          en: "All praise is for Allah, Lord of the worlds.",
          sa: "سورة الفاتحة، الآية ٢",
          sn: "Al-Fatihah 1:2"
        }
      ]
    },
  ];

  /* ------------------------------------------------------------------ css */
  var CSS = [
    ".hkaz{background:#131F24;color:#F1F7FB;min-height:100vh;padding-bottom:30px}",
    ".hkaz *{box-sizing:border-box}",
    ".hkaz-top{position:sticky;top:0;z-index:30;background:rgba(19,31,36,.97);border-bottom:1px solid #37464F;padding:10px 12px 8px}",
    ".hkaz-row{display:flex;align-items:center;gap:10px}",
    ".hkaz-back{width:38px;height:38px;border-radius:12px;background:#1B2A31;border:1px solid #37464F;color:#F1F7FB;font-size:19px;font-weight:800;line-height:1;display:grid;place-items:center;flex:0 0 auto}",
    ".hkaz-ttl{font-size:17px;font-weight:800;color:#F1F7FB}",
    ".hkaz-note{font-size:11.5px;color:#9BB0BA;font-weight:700;margin-top:2px;line-height:1.5}",
    ".hkaz-sal{width:100%;margin-top:9px;display:flex;align-items:center;justify-content:center;gap:9px;background:#1B2A31;border:1px solid #37464F;border-radius:14px;padding:10px 12px;color:#F1F7FB;font-family:inherit;font-size:15px;font-weight:800}",
    ".hkaz-sal b{color:#58CC02;font-size:15px;font-weight:900}",
    ".hkaz-sal:active{transform:scale(.995)}",
    ".hkaz-salsrc{text-align:center;font-size:11px;font-weight:700;color:#9BB0BA;margin-top:6px}",
    ".hkaz-tabs{display:flex;gap:8px;overflow-x:auto;padding:10px 12px 4px;-webkit-overflow-scrolling:touch}",
    ".hkaz-tabs::-webkit-scrollbar{display:none}",
    ".hkaz-tab{flex:0 0 auto;background:#1B2A31;border:1px solid #37464F;color:#C9D8E0;border-radius:999px;padding:8px 13px;font-family:inherit;font-size:13px;font-weight:800;white-space:nowrap}",
    ".hkaz-tab.on{background:#16301E;border-color:#58CC02;color:#B8F397}",
    ".hkaz-list{padding:8px 12px 22px;display:flex;flex-direction:column;gap:10px}",
    ".hkaz-card{background:#1B2A31;border:1px solid #37464F;border-radius:16px;padding:14px}",
    ".hkaz-ar{direction:rtl;text-align:right;font-family:\"Cairo\",\"Segoe UI\",Tahoma,sans-serif;font-size:19px;line-height:2.05;color:#F1F7FB;white-space:pre-line;word-break:break-word}",
    ".hkaz-en{direction:ltr;text-align:left;font-family:system-ui,-apple-system,\"Segoe UI\",sans-serif;font-size:13.5px;line-height:1.65;color:#C9D8E0;margin-top:9px;padding-top:9px;border-top:1px dashed #37464F;white-space:pre-line}",
    ".hkaz-enlbl{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:.4px;text-transform:uppercase;color:#9BB0BA;margin-bottom:5px}",
    ".hkaz-meta{display:flex;align-items:center;gap:8px;margin-top:12px;flex-wrap:wrap}",
    ".hkaz-src{font-size:11.5px;font-weight:700;color:#9BB0BA;flex:1 1 auto;min-width:120px;line-height:1.5}",
    ".hkaz-cnt{display:inline-flex;align-items:center;justify-content:center;gap:6px;background:#131F24;border:1px solid #58CC02;color:#B8F397;border-radius:999px;padding:8px 14px;font-family:inherit;font-size:14px;font-weight:800;min-width:76px}",
    ".hkaz-cnt:active{transform:scale(.97)}",
    ".hkaz-cnt.done{background:#16301E;border-color:#58CC02;color:#B8F397}",
    ".hkaz-cnt.up{border-color:#37464F;color:#F1F7FB}",
    ".hkaz-meaning{background:transparent;border:1px solid #37464F;color:#9BB0BA;border-radius:999px;padding:7px 11px;font-family:inherit;font-size:11.5px;font-weight:800}",
    ".hkaz-sechd{padding:12px 14px 0;display:flex;justify-content:space-between;align-items:center;gap:8px}",
    ".hkaz-prog{font-size:12px;font-weight:800;color:#9BB0BA}",
    ".hkaz-reset{background:none;border:0;color:#9BB0BA;font-family:inherit;font-size:12px;font-weight:800;text-decoration:underline;padding:4px}",
    ".hkaz-home{display:inline-flex;align-items:center;gap:5px;background:#1B2A31;border:1px solid #37464F;color:#F1F7FB;border-radius:12px;padding:6px 11px;font-family:inherit;font-weight:900;font-size:13px;direction:rtl;line-height:1.2}",
    ".hkaz-home:active{transform:scale(.97)}"
  ].join("\n");

  /* -------------------------------------------------------------- helpers */
  function styleOnce() {
    if (document.getElementById("hkazCSS")) return;
    var s = document.createElement("style");
    s.id = "hkazCSS";
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  function up(el, attr) {
    while (el && el !== document.body) {
      if (el.getAttribute && el.getAttribute(attr) !== null) return el;
      el = el.parentNode;
    }
    return null;
  }

  function remaining(it) {
    var v = state.c[it.id];
    if (typeof v !== "number" || isNaN(v)) return it.n;
    return v;
  }

  function sectionById(id) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return DATA[i];
    return null;
  }

  /* ---------------------------------------------------------------- build */
  var root = null, listEl = null, tabsEl = null, salNum = null, titleEl = null, noteEl = null;
  var curSec = 0;
  var openEn = {};   /* معاني مفتوحة يدويًا في الوضع العربي */

  function build() {
    if (root) return;
    styleOnce();
    var host = document.querySelector(".app") || document.body;
    root = document.createElement("section");
    root.id = "s-azkar";
    root.className = "screen hkaz";
    root.setAttribute("dir", "rtl");
    root.setAttribute("data-hk-keep", "");
    root.innerHTML =
      '<div class="hkaz-top">' +
        '<div class="hkaz-row">' +
          '<button class="hkaz-back" type="button" data-back="1" aria-label="back">\u203a</button>' +
          '<div><div class="hkaz-ttl" data-ttl></div><div class="hkaz-note" data-note></div></div>' +
        '</div>' +
        '<button class="hkaz-sal" type="button" data-sal="1">' +
          '<span data-saltxt></span><b data-salnum>0</b>' +
        '</button>' +
        '<div class="hkaz-salsrc" data-salsrc></div>' +
        '<div class="hkaz-tabs" data-tabs></div>' +
      '</div>' +
      '<div data-list></div>';
    host.appendChild(root);
    listEl = root.querySelector("[data-list]");
    tabsEl = root.querySelector("[data-tabs]");
    salNum = root.querySelector("[data-salnum]");
    titleEl = root.querySelector("[data-ttl]");
    noteEl = root.querySelector("[data-note]");
    root.addEventListener("click", onClick, false);
  }

  function cardHTML(it) {
    var L = lang();
    var showEn = (L === "en") || !!openEn[it.id];
    var h = '<article class="hkaz-card" data-card="' + it.id + '">';
    h += '<div class="hkaz-ar">' + it.ar + '</div>';
    if (showEn) {
      h += '<div class="hkaz-en"><span class="hkaz-enlbl">' +
           (L === "en" ? "English meaning (approximate)" : "ترجمة المعنى (تقريبية)") +
           '</span><br>' + it.en + '</div>';
    }
    h += '<div class="hkaz-meta">';
    h += '<span class="hkaz-src">' + (L === "en" ? "Source: " + it.sn : "المصدر: " + it.sa) + '</span>';
    h += '<button class="hkaz-meaning" type="button" data-meaning="' + it.id + '">' +
         (showEn ? (L === "en" ? "Hide meaning" : "إخفاء المعنى") : (L === "en" ? "English meaning" : "ترجمة المعنى")) +
         '</button>';
    h += cntHTML(it);
    h += '</div></article>';
    return h;
  }

  function cntHTML(it) {
    var rem = remaining(it);
    var cls = "hkaz-cnt";
    var label;
    if (it.n === 0) {
      cls += " up";
      label = num(rem);
      return '<button class="' + cls + '" type="button" data-cnt="' + it.id + '" aria-label="count">' + label + '</button>';
    }
    if (rem <= 0) { cls += " done"; label = lang() === "en" ? "\u2713 done" : "\u2713 تم"; }
    else label = num(rem) + (lang() === "en" ? "\u00d7" : " مرة");
    return '<button class="' + cls + '" type="button" data-cnt="' + it.id + '" aria-label="count">' + label + '</button>';
  }

  function renderAll() {
    if (!root) return;
    var L = lang();
    var i, sec, h = "";
    root.setAttribute("dir", L === "en" ? "ltr" : "rtl");
    var sal = salawat();
    salNum.textContent = num(sal);
    root.querySelector("[data-saltxt]").textContent = L === "en" ? "Blessings on the Prophet \uFDFA" : "\u0635\u0644\u0651 \u0639\u0644\u0649 \u0627\u0644\u0646\u0628\u064a \uFDFA";
    var ssrc = root.querySelector("[data-salsrc]");
    if (ssrc) ssrc.textContent = L === "en" ? "Quran 33:56 · Muslim 408" : "قرآن ٣٣:٥٦ · مسلم ٤٠٨";
    titleEl.textContent = L === "en" ? "Azkar" : "أذكار";
    noteEl.textContent = L === "en" ? "Texts from Hisn al-Muslim, each with its source" : "النصوص من حصن المسلم، ومع كل ذكر تخريجه";
    h = "";
    for (i = 0; i < DATA.length; i++) {
      h += '<button class="hkaz-tab' + (i === curSec ? " on" : "") + '" type="button" data-tab="' + i + '">' +
           (L === "en" ? DATA[i].e : DATA[i].t) + '</button>';
    }
    tabsEl.innerHTML = h;
    sec = DATA[curSec] || DATA[0];
    var done = 0, total = sec.items.length, j;
    for (j = 0; j < total; j++) if (sec.items[j].n > 0 && remaining(sec.items[j]) <= 0) done++;
    h = '<div class="hkaz-sechd"><span class="hkaz-prog" dir="' + (L === "en" ? "ltr" : "rtl") + '">' +
        (L === "en" ? done + " of " + total + " done" : num(done) + " من " + num(total) + " خلصت") +
        '</span><button class="hkaz-reset" type="button" data-reset="1">' +
        (L === "en" ? "Reset section" : "تصفير القسم") + '</button></div>';
    h += '<div class="hkaz-list">';
    for (j = 0; j < total; j++) h += cardHTML(sec.items[j]);
    h += '</div>';
    listEl.innerHTML = h;
  }

  function refreshCard(id) {
    var it = null, sec = DATA[curSec], i;
    for (i = 0; i < sec.items.length; i++) if (sec.items[i].id === id) { it = sec.items[i]; break; }
    if (!it || !root) return;
    var card = root.querySelector('[data-card="' + id + '"]');
    if (!card) return;
    var btn = card.querySelector("[data-cnt]");
    if (btn) {
      var tmp = document.createElement("div");
      tmp.innerHTML = cntHTML(it);
      btn.parentNode.replaceChild(tmp.firstChild, btn);
    }
    var prog = root.querySelector(".hkaz-prog");
    if (prog) {
      var done = 0, j;
      for (j = 0; j < sec.items.length; j++) if (sec.items[j].n > 0 && remaining(sec.items[j]) <= 0) done++;
      prog.textContent = lang() === "en" ? done + " of " + sec.items.length + " done"
                                          : num(done) + " من " + num(sec.items.length) + " خلصت";
    }
  }

  function tapCount(id) {
    var sec = DATA[curSec], it = null, i;
    for (i = 0; i < sec.items.length; i++) if (sec.items[i].id === id) { it = sec.items[i]; break; }
    if (!it) return;
    var rem = remaining(it);
    if (it.n === 0) state.c[id] = rem + 1;
    else { if (rem <= 0) { return; } state.c[id] = rem - 1; }   /* خلص خلاص: دوسة زيادة ما ترجّعوش للصفر */
    saveState();
    refreshCard(id);
  }

  function resetSection() {
    var sec = DATA[curSec], i;
    for (i = 0; i < sec.items.length; i++) state.c[sec.items[i].id] = sec.items[i].n;
    saveState();
    renderAll();
  }

  function onClick(e) {
    var t = e.target, el;
    el = up(t, "data-back"); if (el) { close(); return; }
    el = up(t, "data-sal");
    if (el) {
      var n = salawat() + 1;
      setSalawat(n);
      if (salNum) salNum.textContent = num(n);
      return;
    }
    el = up(t, "data-tab");
    if (el) { curSec = parseInt(el.getAttribute("data-tab"), 10) || 0; renderAll(); return; }
    el = up(t, "data-reset"); if (el) { resetSection(); return; }
    el = up(t, "data-cnt"); if (el) { tapCount(el.getAttribute("data-cnt")); return; }
    el = up(t, "data-meaning");
    if (el) {
      var id = el.getAttribute("data-meaning");
      openEn[id] = !openEn[id];
      var card = root.querySelector('[data-card="' + id + '"]');
      var sec = DATA[curSec], it = null, i;
      for (i = 0; i < sec.items.length; i++) if (sec.items[i].id === id) { it = sec.items[i]; break; }
      if (card && it) {
        var tmp = document.createElement("div");
        tmp.innerHTML = cardHTML(it);
        card.parentNode.replaceChild(tmp.firstChild, card);
      }
    }
  }

  /* ------------------------------------------------------------ open/close */
  var prevScreen = "s-path";

  function currentScreenId() {
    var els = document.querySelectorAll(".screen.on"), i;
    for (i = 0; i < els.length; i++) if (els[i].id !== "s-azkar") return els[i].id;
    return "s-path";
  }

  function open() {
    build();
    prevScreen = currentScreenId();
    var all = document.querySelectorAll(".screen"), i;
    for (i = 0; i < all.length; i++) all[i].classList.remove("on");
    root.classList.add("on");
    var nb = document.querySelector(".nav");
    if (nb) nb.style.display = "none";
    /* زرار «تدريب» العايم كان بيغطي نص الذكر — بنخبّيه مع الشاشة */
    hideFabs(true);
    document.body.style.paddingBottom = "0px";
    renderAll();
    window.scrollTo(0, 0);
  }

  function close() {
    if (root) root.classList.remove("on");
    hideFabs(false);
    if (typeof window.go === "function") { window.go(prevScreen || "s-path"); return; }
    var p = document.getElementById(prevScreen || "s-path");
    if (p) p.classList.add("on");
    var nb = document.querySelector(".nav");
    if (nb) nb.style.display = "flex";
    hideFabs(false);
  }

  /* الأزرار العايمة (تدريب/المزيد) بتتقفل جوه الأذكار وترجع بعدها */
  var fabHidden = null;
  function hideFabs(on) {
    var ids = ["hkpFab", "hkFab", "hkpPathBtn"], i, el;
    if (on) {
      if (fabHidden) { return; }
      fabHidden = [];
      for (i = 0; i < ids.length; i++) {
        el = document.getElementById(ids[i]);
        if (el) { fabHidden.push([el, el.style.display]); el.style.display = "none"; }
      }
      return;
    }
    if (!fabHidden) { return; }
    for (i = 0; i < fabHidden.length; i++) { fabHidden[i][0].style.display = fabHidden[i][1]; }
    fabHidden = null;
  }

  /* ------------------------------------------------------------ home button */
  function homeLabel() {
    var b = document.getElementById("hkazHome");
    if (!b) return;
    b.innerHTML = '<span aria-hidden="true">\u263e</span><span>' +
                  (lang() === "en" ? "Azkar" : "أذكار") + '</span>';
  }

  function ensureHome() {
    var ptop = document.querySelector("#s-path .ptop");
    if (!ptop) return;
    if (document.getElementById("hkazHome")) return;
    var b = document.createElement("button");
    b.id = "hkazHome";
    b.type = "button";
    b.className = "hkaz-home";
    b.setAttribute("aria-label", "Azkar");
    b.onclick = function () { open(); };
    ptop.appendChild(b);
    homeLabel();
  }

  /* ------------------------------------------------------------------ boot */
  var lastLang = lang();

  function boot() {
    styleOnce();
    loadState();
    ensureHome();
    setInterval(function () {
      ensureHome();
      if (lang() !== lastLang) {
        lastLang = lang();
        homeLabel();
        if (root && root.classList.contains("on")) renderAll();
      }
    }, 1500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  window.HKAzkar = {
    open: open,
    close: close,
    sections: function () { return DATA; },
    salawat: salawat
  };
})();
