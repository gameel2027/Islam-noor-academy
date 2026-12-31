// Lessons. Each section has a heading plus `text`, `list` (bullets) or `steps` (numbered).
// `quote` holds an optional Arabic text with its meaning and source.
// To add a lesson, copy a block and give it a new unique `id`.
window.LESSONS = [
  {
    id: "five-pillars", category: "Foundations", minutes: 4,
    title: "The Five Pillars of Islam",
    summary: "The five acts of worship on which a Muslim's life is built.",
    quote: {
      ar: "بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ",
      en: "Islam is built upon five.",
      source: "Sahih al-Bukhari 8, Sahih Muslim 16"
    },
    sections: [
      { heading: "The pillars", steps: [
        "Shahadah: testifying that none has the right to be worshipped except Allah, and that Muhammad is the Messenger of Allah.",
        "Salah: performing the five daily prayers.",
        "Zakah: giving the obligatory charity from qualifying wealth.",
        "Sawm: fasting the month of Ramadan.",
        "Hajj: pilgrimage to the House of Allah in Makkah, once in a lifetime for whoever is able."
      ]},
      { heading: "Why they are called pillars", text: "A building stands on its pillars. In the same way, these acts support the rest of a Muslim's worship, character and dealings with people." }
    ]
  },
  {
    id: "articles-of-faith", category: "Foundations", minutes: 5,
    title: "The Six Articles of Faith",
    summary: "What a Muslim believes, as taught in the hadith of Jibril.",
    quote: {
      ar: "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
      en: "That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the decree, its good and its bad.",
      source: "Sahih Muslim 8"
    },
    sections: [
      { heading: "The six articles", steps: [
        "Belief in Allah, alone and without partner.",
        "Belief in the angels, who obey Allah and carry out His commands.",
        "Belief in the revealed books, including the Tawrah, Zabur, Injil and the Quran.",
        "Belief in the messengers, the last of whom is Muhammad ﷺ.",
        "Belief in the Last Day, when all people are raised and judged.",
        "Belief in the divine decree (al-qadar)."
      ]},
      { heading: "Islam, iman and ihsan", text: "In the same hadith, Jibril also asked about Islam (the five pillars) and ihsan: to worship Allah as though you see Him, and though you do not see Him, He sees you." }
    ]
  },
  {
    id: "wudu", category: "Worship", minutes: 5,
    title: "How to Make Wudu",
    summary: "The steps of ablution before prayer.",
    quote: {
      ar: "لَا تُقْبَلُ صَلَاةٌ بِغَيْرِ طُهُورٍ",
      en: "Prayer is not accepted without purification.",
      source: "Sahih Muslim 224"
    },
    sections: [
      { heading: "Step by step", steps: [
        "Make the intention in your heart and say \"Bismillah\".",
        "Wash both hands to the wrists three times.",
        "Rinse the mouth and nose three times.",
        "Wash the whole face three times.",
        "Wash the right arm up to and including the elbow three times, then the left.",
        "Wipe the head with wet hands once, then wipe the ears.",
        "Wash the right foot up to and including the ankle three times, then the left."
      ]},
      { heading: "The obligatory parts", text: "Surah al-Ma'idah 5:6 names washing the face, washing the arms to the elbows, wiping the head and washing the feet to the ankles. Washing three times is sunnah; once is enough if it covers the whole area." },
      { heading: "What breaks wudu", list: [
        "Using the toilet or passing wind.",
        "Deep sleep or loss of consciousness.",
        "The schools of law differ on some other matters, so follow your teacher on those."
      ]}
    ]
  },
  {
    id: "salah", category: "Worship", minutes: 5,
    title: "The Five Daily Prayers",
    summary: "Names, times and number of obligatory rak'ahs.",
    quote: {
      ar: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا",
      en: "Prayer has been prescribed for the believers at fixed times.",
      source: "Surah an-Nisa 4:103"
    },
    sections: [
      { heading: "The prayers", list: [
        "Fajr: 2 rak'ahs, from true dawn until sunrise.",
        "Dhuhr: 4 rak'ahs, from just after the sun passes its highest point until Asr begins.",
        "Asr: 4 rak'ahs, from the afternoon until sunset.",
        "Maghrib: 3 rak'ahs, from sunset until twilight fades.",
        "Isha: 4 rak'ahs, from when twilight fades into the night."
      ]},
      { heading: "Before you pray", list: [
        "The time of the prayer has begun.",
        "You are in a state of purity.",
        "Your body, clothes and place of prayer are clean.",
        "You are properly covered.",
        "You are facing the qiblah, the direction of the Ka'bah in Makkah."
      ]}
    ]
  },
  {
    id: "al-fatihah", category: "Quran", minutes: 4,
    title: "Understanding Surah al-Fatihah",
    summary: "The opening surah, recited in every rak'ah.",
    quote: {
      ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      en: "In the name of Allah, the Most Compassionate, the Most Merciful. All praise is for Allah, Lord of all worlds, the Most Compassionate, the Most Merciful, Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us along the straight path, the path of those You have blessed, not of those who earned anger, nor of those who went astray.",
      source: "Surah al-Fatihah 1:1-7"
    },
    sections: [
      { heading: "Its place", text: "Al-Fatihah is the first surah in the order of the Quran and has seven verses. The Prophet ﷺ said there is no prayer for the one who does not recite it (Sahih al-Bukhari 756)." },
      { heading: "Its themes", list: [
        "Praise: Allah is Lord of everything, and His mercy is mentioned first.",
        "Accountability: He is Master of the Day of Judgement.",
        "Devotion: worship and reliance are for Him alone.",
        "Supplication: we ask for guidance, the greatest need we have."
      ]}
    ]
  },
  {
    id: "ramadan", category: "Worship", minutes: 4,
    title: "Fasting in Ramadan",
    summary: "The purpose of fasting, who fasts and who is excused.",
    quote: {
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
      en: "O you who believe, fasting is prescribed for you as it was prescribed for those before you, so that you may become mindful of Allah.",
      source: "Surah al-Baqarah 2:183"
    },
    sections: [
      { heading: "What fasting is", text: "Fasting means staying away from food, drink and marital relations from true dawn (Fajr) until sunset (Maghrib), with the intention of worship. Its goal is taqwa, so we guard the tongue and behaviour as well." },
      { heading: "Who may delay the fast", text: "The Quran permits the sick and the traveller to make up the days later (2:185). Women do not fast during menstruation and make up the days afterwards. Anyone with a health condition should ask a doctor and a scholar." },
      { heading: "The month of the Quran", text: "The Quran was sent down in Ramadan (2:185). Laylat al-Qadr, better than a thousand months (97:3), is sought in the odd nights of the last ten." }
    ]
  },
  {
    id: "zakah", category: "Worship", minutes: 4,
    title: "Zakah and Charity",
    summary: "The obligatory charity and who receives it.",
    quote: {
      ar: "خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا",
      en: "Take from their wealth a charity by which you cleanse them and purify them.",
      source: "Surah at-Tawbah 9:103"
    },
    sections: [
      { heading: "When it is due", text: "Zakah on money, gold and silver is 2.5%, due when wealth reaches a minimum called the nisab and a full lunar year has passed. The nisab is commonly given as about 85 g of gold or 595 g of silver. Other kinds of wealth, such as crops and livestock, have their own rules." },
      { heading: "Who receives it (9:60)", list: [
        "The poor", "The needy", "Those who collect and distribute it", "Those whose hearts are to be reconciled",
        "Freeing those in bondage", "People in debt", "In the cause of Allah", "The stranded traveller"
      ]},
      { heading: "Sadaqah", text: "Sadaqah is voluntary and has no minimum. Even smiling at your brother is charity (Jami' at-Tirmidhi 1956)." }
    ]
  },
  {
    id: "seerah", category: "Seerah", minutes: 6,
    title: "The Life of the Prophet ﷺ",
    summary: "Key events from Makkah to Madinah.",
    quote: {
      ar: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ",
      en: "We have not sent you except as a mercy to all worlds.",
      source: "Surah al-Anbiya 21:107"
    },
    sections: [
      { heading: "Timeline", list: [
        "About 570 CE: born in Makkah. His father Abdullah had already died, and his mother Aminah died when he was about six.",
        "About 595: marries Khadijah, may Allah be pleased with her.",
        "610: receives the first revelation in the cave of Hira, beginning with \"Read\" (96:1).",
        "622: the Hijrah, his migration to Madinah. It marks year 1 of the Islamic calendar.",
        "624 (2 AH): the battle of Badr.",
        "630 (8 AH): Makkah is opened, and he grants a general pardon to its people.",
        "632 (11 AH): he passes away in Madinah, soon after the Farewell Pilgrimage."
      ]},
      { heading: "His character", text: "Before prophethood he was known as al-Amin, the trustworthy. When Aishah, may Allah be pleased with her, was asked about his character, she said that his character was the Quran (Sahih Muslim 746)." }
    ]
  },
  {
    id: "manners", category: "Character", minutes: 4,
    title: "Good Character and Manners",
    summary: "Intention, kindness and honouring parents.",
    quote: {
      ar: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
      en: "Actions are only by intentions.",
      source: "Sahih al-Bukhari 1, Sahih Muslim 1907"
    },
    sections: [
      { heading: "Begin with intention", text: "Everyday acts such as studying, working or helping at home can become worship when done sincerely for Allah." },
      { heading: "Honour your parents", text: "Allah commands worship of Him alone and, right beside it, good treatment of parents: do not even say \"uff\" to them, and speak to them with respect (17:23)." },
      { heading: "Daily habits", list: [
        "Greet others with \"As-salamu alaykum\".",
        "Say \"Bismillah\" before eating, and eat with the right hand.",
        "Speak good or remain silent (Sahih al-Bukhari 6018).",
        "Love for your brother what you love for yourself (Sahih al-Bukhari 13)."
      ]}
    ]
  }
];
