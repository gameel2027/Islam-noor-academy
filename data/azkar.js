// Azkar. Titles, notes and sources are { en, ar }. `ar` is the zikr itself and `en` its meaning.
// `count` is how many times each one is said.
(function () {
  const kursi = "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ";
  const kursiEn = "Allah, there is no god but Him, the Ever-Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and the earth. Who could intercede with Him except by His permission? He knows what is before them and what is behind them, and they grasp nothing of His knowledge except what He wills. His Kursi extends over the heavens and the earth, and preserving them does not tire Him. He is the Most High, the Most Great.";
  const ayatKursi = (id, source) => ({ id, title: { en: "Ayat al-Kursi", ar: "آية الكرسي" }, ar: kursi, en: kursiEn, count: 1, source });

  const quls = (id, source) => [
    { id: id + "-ikhlas", title: { en: "Surah al-Ikhlas", ar: "سورة الإخلاص" }, count: 3, source,
      ar: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ",
      en: "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor was He begotten, and there is none comparable to Him." },
    { id: id + "-falaq", title: { en: "Surah al-Falaq", ar: "سورة الفلق" }, count: 3, source,
      ar: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ",
      en: "Say: I seek refuge in the Lord of the daybreak, from the evil of what He created, from the evil of darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies." },
    { id: id + "-nas", title: { en: "Surah an-Nas", ar: "سورة الناس" }, count: 3, source,
      ar: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
      en: "Say: I seek refuge in the Lord of mankind, the King of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers into the hearts of mankind, from among jinn and mankind." }
  ];

  const sayyid = (id) => ({ id, title: { en: "Sayyid al-Istighfar", ar: "سيد الاستغفار" }, count: 1, source: { en: "Sahih al-Bukhari 6306", ar: "صحيح البخاري 6306" },
    ar: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    en: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I keep Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You." });

  const noHarm = (id) => ({ id, title: { en: "Protection from harm", ar: "الحفظ من الضرر" }, count: 3, source: { en: "Sunan Abi Dawud 5088, Jami' at-Tirmidhi 3388", ar: "سنن أبي داود 5088، جامع الترمذي 3388" },
    ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    en: "In the name of Allah, with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing." });

  const glory = (id) => ({ id, title: { en: "Glorifying Allah", ar: "تسبيح الله وحمده" }, count: 100, source: { en: "Sahih Muslim 2692", ar: "صحيح مسلم 2692" },
    ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", en: "Glory and praise be to Allah." });

  const tasbih = (id, takbirs, source) => [
    { id: id + "-subhan", title: { en: "Tasbih", ar: "التسبيح" }, count: 33, source, ar: "سُبْحَانَ اللَّهِ", en: "Glory be to Allah." },
    { id: id + "-hamd", title: { en: "Tahmid", ar: "التحميد" }, count: 33, source, ar: "الْحَمْدُ لِلَّهِ", en: "All praise is for Allah." },
    { id: id + "-akbar", title: { en: "Takbir", ar: "التكبير" }, count: takbirs, source, ar: "اللَّهُ أَكْبَرُ", en: "Allah is the Greatest." }
  ];

  const qulSource = { en: "Sunan Abi Dawud 5082, Jami' at-Tirmidhi 3575", ar: "سنن أبي داود 5082، جامع الترمذي 3575" };

  window.AZKAR = [
    { id: "morning", title: { en: "Morning", ar: "الصباح" }, note: { en: "After Fajr", ar: "بعد الفجر" }, items: [
      ayatKursi("m-kursi", { en: "Surah al-Baqarah 2:255", ar: "سورة البقرة: 255" }),
      ...quls("m", qulSource),
      { id: "m-asbahna", title: { en: "Entering the morning", ar: "دعاء الصباح" }, count: 1, source: { en: "Jami' at-Tirmidhi 3391, Sunan Abi Dawud 5068", ar: "جامع الترمذي 3391، سنن أبي داود 5068" },
        ar: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
        en: "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection." },
      sayyid("m-sayyid"), noHarm("m-harm"), glory("m-glory")
    ]},
    { id: "evening", title: { en: "Evening", ar: "المساء" }, note: { en: "After Asr or Maghrib", ar: "بعد العصر أو المغرب" }, items: [
      ayatKursi("e-kursi", { en: "Surah al-Baqarah 2:255", ar: "سورة البقرة: 255" }),
      ...quls("e", qulSource),
      { id: "e-amsayna", title: { en: "Entering the evening", ar: "دعاء المساء" }, count: 1, source: { en: "Jami' at-Tirmidhi 3391", ar: "جامع الترمذي 3391" },
        ar: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
        en: "O Allah, by You we enter the evening and by You we enter the morning, by You we live and by You we die, and to You is the return." },
      sayyid("e-sayyid"), noHarm("e-harm"),
      { id: "e-kalimat", title: { en: "Seeking refuge", ar: "الاستعاذة" }, count: 3, source: { en: "Sahih Muslim 2709, Jami' at-Tirmidhi 3604", ar: "صحيح مسلم 2709، جامع الترمذي 3604" },
        ar: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        en: "I seek refuge in the perfect words of Allah from the evil of what He has created." },
      glory("e-glory")
    ]},
    { id: "after-prayer", title: { en: "After prayer", ar: "بعد الصلاة" }, note: { en: "After each obligatory prayer", ar: "بعد كل صلاة مفروضة" }, items: [
      { id: "p-istighfar", title: { en: "Seeking forgiveness", ar: "الاستغفار" }, count: 3, source: { en: "Sahih Muslim 591", ar: "صحيح مسلم 591" },
        ar: "أَسْتَغْفِرُ اللَّهَ", en: "I seek the forgiveness of Allah." },
      { id: "p-salam", title: { en: "You are Peace", ar: "أنت السلام" }, count: 1, source: { en: "Sahih Muslim 591", ar: "صحيح مسلم 591" },
        ar: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        en: "O Allah, You are Peace and from You is peace. Blessed are You, Possessor of majesty and honour." },
      ...tasbih("p", 33, { en: "Sahih Muslim 597", ar: "صحيح مسلم 597" }),
      { id: "p-tahlil", title: { en: "Completing the hundred", ar: "تمام المئة" }, count: 1, source: { en: "Sahih Muslim 597", ar: "صحيح مسلم 597" },
        ar: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        en: "There is no god but Allah alone, without partner. To Him belongs the dominion and all praise, and He has power over all things." },
      ayatKursi("p-kursi", { en: "Sunan an-Nasa'i al-Kubra 9928", ar: "السنن الكبرى للنسائي 9928" })
    ]},
    { id: "sleep", title: { en: "Before sleep", ar: "قبل النوم" }, note: { en: "When lying down at night", ar: "عند الاضطجاع ليلًا" }, items: [
      ayatKursi("s-kursi", { en: "Sahih al-Bukhari 2311", ar: "صحيح البخاري 2311" }),
      ...quls("s", { en: "Sahih al-Bukhari 5017", ar: "صحيح البخاري 5017" }),
      ...tasbih("s", 34, { en: "Sahih al-Bukhari 5362, Sahih Muslim 2727", ar: "صحيح البخاري 5362، صحيح مسلم 2727" }),
      { id: "s-bismika", title: { en: "In Your name", ar: "باسمك اللهم" }, count: 1, source: { en: "Sahih al-Bukhari 6324", ar: "صحيح البخاري 6324" },
        ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", en: "In Your name, O Allah, I die and I live." }
    ]},
    { id: "waking", title: { en: "On waking", ar: "عند الاستيقاظ" }, note: { en: "When you wake up", ar: "حين تستيقظ من النوم" }, items: [
      { id: "w-ahyana", title: { en: "Praise on waking", ar: "الحمد عند الاستيقاظ" }, count: 1, source: { en: "Sahih al-Bukhari 6312", ar: "صحيح البخاري 6312" },
        ar: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        en: "All praise is for Allah, who gave us life after causing us to die, and to Him is the resurrection." }
    ]}
  ];
})();
