// Lessons. Each section has a heading plus `text`, `list` (bullets) or `steps` (numbered).
// Every text is { en, ar }. A plain string also works and shows in both languages.
// `quote` holds an optional Arabic text with its meaning and source.
// To add a lesson, copy a block and give it a new unique `id`.
// Optional: add video: "https://youtu.be/VIDEO_ID" to show a YouTube video.
window.LESSONS = [
  {
    id: "five-pillars", category: { en: "Foundations", ar: "الأسس" }, minutes: 4,
    title: { en: "The Five Pillars of Islam", ar: "أركان الإسلام الخمسة" },
    summary: {
      en: "The five acts of worship on which a Muslim's life is built.",
      ar: "العبادات الخمس التي تقوم عليها حياة المسلم." },
    quote: {
      ar: "بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ",
      en: "Islam is built upon five.",
      source: { en: "Sahih al-Bukhari 8, Sahih Muslim 16", ar: "صحيح البخاري 8، صحيح مسلم 16" }
    },
    sections: [
      { heading: { en: "The pillars", ar: "الأركان" }, steps: [
        {
          en: "Shahadah: testifying that none has the right to be worshipped except Allah, and that Muhammad is the Messenger of Allah.",
          ar: "الشهادة: أن تشهد أن لا إله إلا الله وأن محمدًا رسول الله." },
        { en: "Salah: performing the five daily prayers.", ar: "الصلاة: أداء الصلوات الخمس كل يوم." },
        {
          en: "Zakah: giving the obligatory charity from qualifying wealth.",
          ar: "الزكاة: إخراج الصدقة الواجبة من المال الذي بلغ النصاب." },
        { en: "Sawm: fasting the month of Ramadan.", ar: "الصوم: صيام شهر رمضان." },
        {
          en: "Hajj: pilgrimage to the House of Allah in Makkah, once in a lifetime for whoever is able.",
          ar: "الحج: قصد بيت الله الحرام في مكة مرة في العمر لمن استطاع." }
      ]},
      { heading: { en: "Why they are called pillars", ar: "لماذا سُمّيت أركانًا" }, text: {
        en: "A building stands on its pillars. In the same way, these acts support the rest of a Muslim's worship, character and dealings with people.",
        ar: "يقوم البناء على أركانه، وكذلك تقوم على هذه العبادات سائر عبادة المسلم وأخلاقه ومعاملته للناس." } }
    ]
  },
  {
    id: "articles-of-faith", category: { en: "Foundations", ar: "الأسس" }, minutes: 5,
    title: { en: "The Six Articles of Faith", ar: "أركان الإيمان الستة" },
    summary: {
      en: "What a Muslim believes, as taught in the hadith of Jibril.",
      ar: "ما يؤمن به المسلم كما ورد في حديث جبريل." },
    quote: {
      ar: "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
      en: "That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the decree, its good and its bad.",
      source: { en: "Sahih Muslim 8", ar: "صحيح مسلم 8" }
    },
    sections: [
      { heading: { en: "The six articles", ar: "الأركان الستة" }, steps: [
        { en: "Belief in Allah, alone and without partner.", ar: "الإيمان بالله وحده لا شريك له." },
        {
          en: "Belief in the angels, who obey Allah and carry out His commands.",
          ar: "الإيمان بالملائكة الذين يطيعون الله وينفذون أمره." },
        {
          en: "Belief in the revealed books, including the Tawrah, Zabur, Injil and the Quran.",
          ar: "الإيمان بالكتب المنزلة، ومنها التوراة والزبور والإنجيل والقرآن." },
        {
          en: "Belief in the messengers, the last of whom is Muhammad ﷺ.",
          ar: "الإيمان بالرسل، وخاتمهم محمد ﷺ." },
        {
          en: "Belief in the Last Day, when all people are raised and judged.",
          ar: "الإيمان باليوم الآخر، يوم يُبعث الناس ويُحاسبون." },
        { en: "Belief in the divine decree (al-qadar).", ar: "الإيمان بالقدر خيره وشره." }
      ]},
      { heading: { en: "Islam, iman and ihsan", ar: "الإسلام والإيمان والإحسان" }, text: {
        en: "In the same hadith, Jibril also asked about Islam (the five pillars) and ihsan: to worship Allah as though you see Him, and though you do not see Him, He sees you.",
        ar: "سأل جبريل في الحديث نفسه عن الإسلام (وهو الأركان الخمسة)، وعن الإحسان، وهو أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك." } }
    ]
  },
  {
    id: "wudu", category: { en: "Worship", ar: "العبادات" }, minutes: 5,
    title: { en: "How to Make Wudu", ar: "كيفية الوضوء" },
    summary: { en: "The steps of ablution before prayer.", ar: "خطوات الوضوء قبل الصلاة." },
    quote: {
      ar: "لَا تُقْبَلُ صَلَاةٌ بِغَيْرِ طُهُورٍ",
      en: "Prayer is not accepted without purification.",
      source: { en: "Sahih Muslim 224", ar: "صحيح مسلم 224" }
    },
    sections: [
      { heading: { en: "Step by step", ar: "خطوة بخطوة" }, steps: [
        {
          en: "Make the intention in your heart and say \"Bismillah\".",
          ar: "انوِ الوضوء بقلبك وقل: «بسم الله»." },
        { en: "Wash both hands to the wrists three times.", ar: "اغسل الكفين إلى الرسغين ثلاث مرات." },
        { en: "Rinse the mouth and nose three times.", ar: "تمضمض واستنشق ثلاث مرات." },
        { en: "Wash the whole face three times.", ar: "اغسل الوجه كله ثلاث مرات." },
        {
          en: "Wash the right arm up to and including the elbow three times, then the left.",
          ar: "اغسل اليد اليمنى مع المرفق ثلاث مرات، ثم اليسرى." },
        {
          en: "Wipe the head with wet hands once, then wipe the ears.",
          ar: "امسح الرأس بيدين مبللتين مرة واحدة، ثم امسح الأذنين." },
        {
          en: "Wash the right foot up to and including the ankle three times, then the left.",
          ar: "اغسل القدم اليمنى مع الكعبين ثلاث مرات، ثم اليسرى." }
      ]},
      { heading: { en: "The obligatory parts", ar: "الأعضاء الواجبة" }, text: {
        en: "Surah al-Ma'idah 5:6 names washing the face, washing the arms to the elbows, wiping the head and washing the feet to the ankles. Washing three times is sunnah; once is enough if it covers the whole area.",
        ar: "ذكرت الآية 6 من سورة المائدة غسل الوجه، وغسل اليدين إلى المرفقين، ومسح الرأس، وغسل الرجلين إلى الكعبين. والغسل ثلاثًا سنة، وتكفي المرة الواحدة إذا عمّت العضو كله." } },
      { heading: { en: "What breaks wudu", ar: "نواقض الوضوء" }, list: [
        { en: "Using the toilet or passing wind.", ar: "قضاء الحاجة أو خروج الريح." },
        { en: "Deep sleep or loss of consciousness.", ar: "النوم العميق أو زوال العقل." },
        {
          en: "The schools of law differ on some other matters, so follow your teacher on those.",
          ar: "اختلفت المذاهب في مسائل أخرى، فاتبع فيها معلمك." }
      ]}
    ]
  },
  {
    id: "salah", category: { en: "Worship", ar: "العبادات" }, minutes: 5,
    title: { en: "The Five Daily Prayers", ar: "الصلوات الخمس" },
    summary: { en: "Names, times and number of obligatory rak'ahs.", ar: "أسماؤها وأوقاتها وعدد ركعاتها المفروضة." },
    quote: {
      ar: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَوْقُوتًا",
      en: "Prayer has been prescribed for the believers at fixed times.",
      source: { en: "Surah an-Nisa 4:103", ar: "سورة النساء: 103" }
    },
    sections: [
      { heading: { en: "The prayers", ar: "الصلوات" }, list: [
        {
          en: "Fajr: 2 rak'ahs, from true dawn until sunrise.",
          ar: "الفجر: ركعتان، من طلوع الفجر الصادق إلى شروق الشمس." },
        {
          en: "Dhuhr: 4 rak'ahs, from just after the sun passes its highest point until Asr begins.",
          ar: "الظهر: 4 ركعات، من زوال الشمس إلى دخول وقت العصر." },
        {
          en: "Asr: 4 rak'ahs, from the afternoon until sunset.",
          ar: "العصر: 4 ركعات، من دخول وقت العصر إلى غروب الشمس." },
        {
          en: "Maghrib: 3 rak'ahs, from sunset until twilight fades.",
          ar: "المغرب: 3 ركعات، من غروب الشمس إلى مغيب الشفق." },
        {
          en: "Isha: 4 rak'ahs, from when twilight fades into the night.",
          ar: "العشاء: 4 ركعات، من مغيب الشفق إلى الليل." }
      ]},
      { heading: { en: "Before you pray", ar: "قبل أن تصلي" }, list: [
        { en: "The time of the prayer has begun.", ar: "دخول وقت الصلاة." },
        { en: "You are in a state of purity.", ar: "أن تكون على طهارة." },
        { en: "Your body, clothes and place of prayer are clean.", ar: "طهارة البدن والثوب والمكان." },
        { en: "You are properly covered.", ar: "ستر العورة." },
        {
          en: "You are facing the qiblah, the direction of the Ka'bah in Makkah.",
          ar: "استقبال القبلة، وهي جهة الكعبة في مكة." }
      ]}
    ]
  },
  {
    id: "al-fatihah", category: { en: "Quran", ar: "القرآن" }, minutes: 4,
    title: { en: "Understanding Surah al-Fatihah", ar: "فهم سورة الفاتحة" },
    summary: { en: "The opening surah, recited in every rak'ah.", ar: "السورة الأولى التي تُقرأ في كل ركعة." },
    quote: {
      ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      en: "In the name of Allah, the Most Compassionate, the Most Merciful. All praise is for Allah, Lord of all worlds, the Most Compassionate, the Most Merciful, Master of the Day of Judgement. You alone we worship and You alone we ask for help. Guide us along the straight path, the path of those You have blessed, not of those who earned anger, nor of those who went astray.",
      source: { en: "Surah al-Fatihah 1:1-7", ar: "سورة الفاتحة: 1-7" }
    },
    sections: [
      { heading: { en: "Its place", ar: "مكانتها" }, text: {
        en: "Al-Fatihah is the first surah in the order of the Quran and has seven verses. The Prophet ﷺ said there is no prayer for the one who does not recite it (Sahih al-Bukhari 756).",
        ar: "الفاتحة أول سورة في ترتيب المصحف، وآياتها سبع. وقد بيّن النبي ﷺ أنه لا صلاة لمن لم يقرأ بها (صحيح البخاري 756)." } },
      { heading: { en: "Its themes", ar: "موضوعاتها" }, list: [
        {
          en: "Praise: Allah is Lord of everything, and His mercy is mentioned first.",
          ar: "الثناء: الله رب كل شيء، وتأتي رحمته في أول السورة." },
        { en: "Accountability: He is Master of the Day of Judgement.", ar: "الحساب: هو مالك يوم الدين." },
        { en: "Devotion: worship and reliance are for Him alone.", ar: "الإخلاص: العبادة والاستعانة به وحده." },
        {
          en: "Supplication: we ask for guidance, the greatest need we have.",
          ar: "الدعاء: نسأله الهداية، وهي أعظم ما نحتاج إليه." }
      ]}
    ]
  },
  {
    id: "ramadan", category: { en: "Worship", ar: "العبادات" }, minutes: 4,
    title: { en: "Fasting in Ramadan", ar: "صيام رمضان" },
    summary: {
      en: "The purpose of fasting, who fasts and who is excused.",
      ar: "الغاية من الصيام، ومن يصوم، ومن يُعذر." },
    quote: {
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِنْ قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ",
      en: "O you who believe, fasting is prescribed for you as it was prescribed for those before you, so that you may become mindful of Allah.",
      source: { en: "Surah al-Baqarah 2:183", ar: "سورة البقرة: 183" }
    },
    sections: [
      { heading: { en: "What fasting is", ar: "ما هو الصيام" }, text: {
        en: "Fasting means staying away from food, drink and marital relations from true dawn (Fajr) until sunset (Maghrib), with the intention of worship. Its goal is taqwa, so we guard the tongue and behaviour as well.",
        ar: "الصيام هو الإمساك عن الطعام والشراب والجماع من طلوع الفجر إلى غروب الشمس بنية العبادة. وغايته التقوى، ولذلك نحفظ ألسنتنا وسلوكنا أيضًا." } },
      { heading: { en: "Who may delay the fast", ar: "من يجوز له تأخير الصيام" }, text: {
        en: "The Quran permits the sick and the traveller to make up the days later (2:185). Women do not fast during menstruation and make up the days afterwards. Anyone with a health condition should ask a doctor and a scholar.",
        ar: "رخّص القرآن للمريض والمسافر أن يقضيا في أيام أخرى (البقرة: 185). ولا تصوم المرأة أيام الحيض وتقضيها بعد ذلك. ومن كانت لديه حالة صحية فليسأل طبيبًا وعالمًا." } },
      { heading: { en: "The month of the Quran", ar: "شهر القرآن" }, text: {
        en: "The Quran was sent down in Ramadan (2:185). Laylat al-Qadr, better than a thousand months (97:3), is sought in the odd nights of the last ten.",
        ar: "أُنزل القرآن في رمضان (البقرة: 185). وليلة القدر خير من ألف شهر (القدر: 3)، وتُلتمس في الليالي الوتر من العشر الأواخر." } }
    ]
  },
  {
    id: "zakah", category: { en: "Worship", ar: "العبادات" }, minutes: 4,
    title: { en: "Zakah and Charity", ar: "الزكاة والصدقة" },
    summary: { en: "The obligatory charity and who receives it.", ar: "الصدقة الواجبة ومن يستحقها." },
    quote: {
      ar: "خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا",
      en: "Take from their wealth a charity by which you cleanse them and purify them.",
      source: { en: "Surah at-Tawbah 9:103", ar: "سورة التوبة: 103" }
    },
    sections: [
      { heading: { en: "When it is due", ar: "متى تجب" }, text: {
        en: "Zakah on money, gold and silver is 2.5%, due when wealth reaches a minimum called the nisab and a full lunar year has passed. The nisab is commonly given as about 85 g of gold or 595 g of silver. Other kinds of wealth, such as crops and livestock, have their own rules.",
        ar: "زكاة النقود والذهب والفضة 2.5%، وتجب إذا بلغ المال حدًّا أدنى يسمى النصاب ومرّ عليه عام هجري كامل. ويُقدَّر النصاب عادة بنحو 85 غرامًا من الذهب أو 595 غرامًا من الفضة. وللأموال الأخرى كالزروع والأنعام أحكامها الخاصة." } },
      { heading: { en: "Who receives it (9:60)", ar: "مستحقو الزكاة (التوبة: 60)" }, list: [
        { en: "The poor", ar: "الفقراء" }, { en: "The needy", ar: "المساكين" }, { en: "Those who collect and distribute it", ar: "العاملون عليها" }, { en: "Those whose hearts are to be reconciled", ar: "المؤلفة قلوبهم" },
        { en: "Freeing those in bondage", ar: "في الرقاب" }, { en: "People in debt", ar: "الغارمون" }, { en: "In the cause of Allah", ar: "في سبيل الله" }, { en: "The stranded traveller", ar: "ابن السبيل" }
      ]},
      { heading: { en: "Sadaqah", ar: "الصدقة" }, text: {
        en: "Sadaqah is voluntary and has no minimum. Even smiling at your brother is charity (Jami' at-Tirmidhi 1956).",
        ar: "الصدقة تطوّع لا حد أدنى لها، حتى تبسّمك في وجه أخيك صدقة (جامع الترمذي 1956)." } }
    ]
  },
  {
    id: "seerah", category: { en: "Seerah", ar: "السيرة" }, minutes: 6,
    title: { en: "The Life of the Prophet ﷺ", ar: "حياة النبي ﷺ" },
    summary: { en: "Key events from Makkah to Madinah.", ar: "أبرز الأحداث من مكة إلى المدينة." },
    quote: {
      ar: "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ",
      en: "We have not sent you except as a mercy to all worlds.",
      source: { en: "Surah al-Anbiya 21:107", ar: "سورة الأنبياء: 107" }
    },
    sections: [
      { heading: { en: "Timeline", ar: "التسلسل الزمني" }, list: [
        {
          en: "About 570 CE: born in Makkah. His father Abdullah had already died, and his mother Aminah died when he was about six.",
          ar: "نحو 570م: وُلد في مكة. وكان أبوه عبد الله قد توفي قبل مولده، وتوفيت أمه آمنة وهو في نحو السادسة من عمره." },
        {
          en: "About 595: marries Khadijah, may Allah be pleased with her.",
          ar: "نحو 595م: تزوج خديجة رضي الله عنها." },
        {
          en: "610: receives the first revelation in the cave of Hira, beginning with \"Read\" (96:1).",
          ar: "610م: نزل عليه الوحي أول مرة في غار حراء، وبدأ بقوله تعالى: ﴿اقرأ﴾ (العلق: 1)." },
        {
          en: "622: the Hijrah, his migration to Madinah. It marks year 1 of the Islamic calendar.",
          ar: "622م: الهجرة إلى المدينة، وبها يبدأ التقويم الهجري." },
        { en: "624 (2 AH): the battle of Badr.", ar: "624م (2هـ): غزوة بدر." },
        {
          en: "630 (8 AH): Makkah is opened, and he grants a general pardon to its people.",
          ar: "630م (8هـ): فتح مكة، وعفا فيه عن أهلها عفوًا عامًا." },
        {
          en: "632 (11 AH): he passes away in Madinah, soon after the Farewell Pilgrimage.",
          ar: "632م (11هـ): توفي في المدينة بعد حجة الوداع بمدة قصيرة." }
      ]},
      { heading: { en: "His character", ar: "أخلاقه" }, text: {
        en: "Before prophethood he was known as al-Amin, the trustworthy. When Aishah, may Allah be pleased with her, was asked about his character, she said that his character was the Quran (Sahih Muslim 746).",
        ar: "كان يُعرف قبل النبوة بالأمين. ولما سُئلت عائشة رضي الله عنها عن خلقه، أخبرت أن خلقه كان القرآن (صحيح مسلم 746)." } }
    ]
  },
  {
    id: "manners", category: { en: "Character", ar: "الأخلاق" }, minutes: 4,
    title: { en: "Good Character and Manners", ar: "حسن الخلق والآداب" },
    summary: { en: "Intention, kindness and honouring parents.", ar: "النية واللطف وبر الوالدين." },
    quote: {
      ar: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
      en: "Actions are only by intentions.",
      source: { en: "Sahih al-Bukhari 1, Sahih Muslim 1907", ar: "صحيح البخاري 1، صحيح مسلم 1907" }
    },
    sections: [
      { heading: { en: "Begin with intention", ar: "ابدأ بالنية" }, text: {
        en: "Everyday acts such as studying, working or helping at home can become worship when done sincerely for Allah.",
        ar: "الأعمال اليومية كالدراسة والعمل والمساعدة في البيت تصير عبادة إذا أُديت بإخلاص لله." } },
      { heading: { en: "Honour your parents", ar: "برّ والديك" }, text: {
        en: "Allah commands worship of Him alone and, right beside it, good treatment of parents: do not even say \"uff\" to them, and speak to them with respect (17:23).",
        ar: "أمر الله بعبادته وحده، وقرن بها الإحسان إلى الوالدين، فنهى عن أن يقال لهما «أف»، وأمر أن يُخاطبا بقول كريم (الإسراء: 23)." } },
      { heading: { en: "Daily habits", ar: "عادات يومية" }, list: [
        { en: "Greet others with \"As-salamu alaykum\".", ar: "سلّم على الناس بقولك: «السلام عليكم»." },
        {
          en: "Say \"Bismillah\" before eating, and eat with the right hand.",
          ar: "قل: «بسم الله» قبل الأكل، وكُل بيمينك." },
        {
          en: "Speak good or remain silent (Sahih al-Bukhari 6018).",
          ar: "قل خيرًا أو اصمت (صحيح البخاري 6018)." },
        {
          en: "Love for your brother what you love for yourself (Sahih al-Bukhari 13).",
          ar: "أحبّ لأخيك ما تحب لنفسك (صحيح البخاري 13)." }
      ]}
    ]
  },
  {
    id: "niyyah", category: { en: "Fiqh", ar: "الفقه" }, minutes: 2,
    title: { en: "Intention Before Worship (Niyyah)", ar: "النية قبل العبادة" },
    summary: { en: "What niyyah is, and why it belongs in the heart.", ar: "ما هي النية، ولماذا محلها القلب." },
    quote: {
      ar: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      en: "Actions are only by intentions.",
      source: { en: "Sahih al-Bukhari 1, Sahih Muslim 1907 (opening of the hadith)", ar: "صحيح البخاري 1، صحيح مسلم 1907 (أول الحديث)" }
    },
    sections: [
      { heading: { en: "What niyyah is", ar: "ما هي النية" }, text: {
        en: "Niyyah is a sincere intention in the heart to do an act for Allah.",
        ar: "النية قصد صادق في القلب لأداء العمل لله." } },
      { heading: { en: "When to make it", ar: "متى تنوي" }, list: [
        { en: "Before prayer: know in your heart which prayer you are about to pray, and that it is for Allah.", ar: "قبل الصلاة: اعلم بقلبك أي صلاة ستصلي، وأنها لله." },
        { en: "Before wudu: intend to purify yourself for worship.", ar: "قبل الوضوء: اقصد التطهر للعبادة." },
        { en: "Before seeking knowledge: intend to learn for the sake of Allah.", ar: "قبل طلب العلم: اقصد أن تتعلم لوجه الله." }
      ]},
      { heading: { en: "Do I need to say it out loud?", ar: "هل يلزم أن أجهر بها؟" }, text: {
        en: "No. The place of intention is the heart, so you do not need to repeat it loudly. Being aware of what you are doing, and doing it for Allah, is enough.",
        ar: "لا. محل النية القلب، فلا تحتاج إلى تكرارها بصوت عالٍ. ويكفي أن تدرك ما تفعله وأن تفعله لله." } }
    ]
  }
];
