// Quizzes, one per lesson. `lessonId` must match an id in lessons.js.
// Every text is { en, ar }; options keep the same order in both languages.
// `answer` is the position of the correct option, counting from 0.
window.QUIZZES = [
  { lessonId: "five-pillars", questions: [
    {
      q: { en: "How many pillars does Islam have?", ar: "كم عدد أركان الإسلام؟" },
      options: [
        { en: "Four", ar: "أربعة" },
        { en: "Five", ar: "خمسة" },
        { en: "Six", ar: "ستة" },
        { en: "Seven", ar: "سبعة" }
      ],
      answer: 1,
      why: { en: "Islam is built upon five (Bukhari 8).", ar: "بُني الإسلام على خمس (البخاري 8)." }
    },
    {
      q: { en: "Which pillar is the obligatory charity?", ar: "أي ركن هو الصدقة الواجبة؟" },
      options: [
        { en: "Sawm", ar: "الصوم" },
        { en: "Hajj", ar: "الحج" },
        { en: "Zakah", ar: "الزكاة" },
        { en: "Salah", ar: "الصلاة" }
      ],
      answer: 2,
      why: { en: "Zakah is the obligatory charity from qualifying wealth.", ar: "الزكاة هي الصدقة الواجبة في المال الذي بلغ النصاب." }
    },
    {
      q: { en: "Hajj is obligatory once in a lifetime for whom?", ar: "على من يجب الحج مرة في العمر؟" },
      options: [
        { en: "Every Muslim without exception", ar: "كل مسلم بلا استثناء" },
        { en: "Whoever is able", ar: "من استطاع" },
        { en: "Only scholars", ar: "العلماء فقط" },
        { en: "Only people of Makkah", ar: "أهل مكة فقط" }
      ],
      answer: 1,
      why: { en: "It is a duty on those able to make the journey (3:97).", ar: "يجب على من استطاع إليه سبيلًا (آل عمران: 97)." }
    }
  ]},
  { lessonId: "articles-of-faith", questions: [
    {
      q: { en: "Who asked the Prophet ﷺ about Islam, iman and ihsan?", ar: "من سأل النبي ﷺ عن الإسلام والإيمان والإحسان؟" },
      options: [
        { en: "Abu Bakr", ar: "أبو بكر" },
        { en: "Jibril", ar: "جبريل" },
        { en: "Musa", ar: "موسى" },
        { en: "Bilal", ar: "بلال" }
      ],
      answer: 1,
      why: { en: "Jibril came in human form to teach the companions their religion (Muslim 8).", ar: "جاء جبريل في صورة رجل ليعلّم الصحابة دينهم (مسلم 8)." }
    },
    {
      q: { en: "Which of these is an article of faith?", ar: "أي مما يلي من أركان الإيمان؟" },
      options: [
        { en: "Belief in the angels", ar: "الإيمان بالملائكة" },
        { en: "Fasting", ar: "الصيام" },
        { en: "Making wudu", ar: "الوضوء" },
        { en: "Paying zakah", ar: "إخراج الزكاة" }
      ],
      answer: 0,
      why: { en: "The others are acts of worship.", ar: "البقية من العبادات العملية." }
    },
    {
      q: { en: "What does al-qadar mean?", ar: "ما معنى القدر؟" },
      options: [
        { en: "The Last Day", ar: "اليوم الآخر" },
        { en: "The divine decree", ar: "تقدير الله" },
        { en: "The scriptures", ar: "الكتب المنزلة" },
        { en: "The pilgrimage", ar: "الحج" }
      ],
      answer: 1,
      why: { en: "Al-qadar is Allah's decree.", ar: "القدر هو تقدير الله للأشياء." }
    }
  ]},
  { lessonId: "wudu", questions: [
    {
      q: { en: "How many times is the head wiped in the steps shown?", ar: "كم مرة يُمسح الرأس في الخطوات المذكورة؟" },
      options: [
        { en: "Once", ar: "مرة واحدة" },
        { en: "Twice", ar: "مرتين" },
        { en: "Three times", ar: "ثلاث مرات" },
        { en: "Seven times", ar: "سبع مرات" }
      ],
      answer: 0,
      why: { en: "The head is wiped once, followed by the ears.", ar: "يُمسح الرأس مرة واحدة ثم تُمسح الأذنان." }
    },
    {
      q: { en: "Which part is washed last?", ar: "أي عضو يُغسل أخيرًا؟" },
      options: [
        { en: "Face", ar: "الوجه" },
        { en: "Arms", ar: "اليدان" },
        { en: "Feet", ar: "القدمان" },
        { en: "Mouth", ar: "الفم" }
      ],
      answer: 2,
      why: { en: "Wudu ends with washing the right foot, then the left.", ar: "يُختم الوضوء بغسل القدم اليمنى ثم اليسرى." }
    },
    {
      q: { en: "Which verse describes wudu?", ar: "أي آية تصف الوضوء؟" },
      options: [
        { en: "2:183", ar: "البقرة: 183" },
        { en: "5:6", ar: "المائدة: 6" },
        { en: "1:5", ar: "الفاتحة: 5" },
        { en: "97:3", ar: "القدر: 3" }
      ],
      answer: 1,
      why: { en: "Surah al-Ma'idah 5:6 lists the obligatory parts.", ar: "ذكرت الآية 6 من سورة المائدة الأعضاء الواجبة." }
    }
  ]},
  { lessonId: "salah", questions: [
    {
      q: { en: "How many obligatory rak'ahs are in Maghrib?", ar: "كم ركعة في فرض المغرب؟" },
      options: [
        { en: "Two", ar: "ركعتان" },
        { en: "Three", ar: "ثلاث" },
        { en: "Four", ar: "أربع" },
        { en: "Five", ar: "خمس" }
      ],
      answer: 1,
      why: { en: "Maghrib has three rak'ahs.", ar: "صلاة المغرب ثلاث ركعات." }
    },
    {
      q: { en: "Which prayer is performed before sunrise?", ar: "أي صلاة تؤدى قبل شروق الشمس؟" },
      options: [
        { en: "Fajr", ar: "الفجر" },
        { en: "Dhuhr", ar: "الظهر" },
        { en: "Asr", ar: "العصر" },
        { en: "Isha", ar: "العشاء" }
      ],
      answer: 0,
      why: { en: "Fajr is from true dawn until sunrise.", ar: "وقت الفجر من طلوع الفجر الصادق إلى الشروق." }
    },
    {
      q: { en: "What is the qiblah?", ar: "ما هي القبلة؟" },
      options: [
        { en: "The call to prayer", ar: "الأذان" },
        { en: "The direction of the Ka'bah", ar: "جهة الكعبة" },
        { en: "The prayer mat", ar: "سجادة الصلاة" },
        { en: "The Friday sermon", ar: "خطبة الجمعة" }
      ],
      answer: 1,
      why: { en: "Muslims face the Ka'bah in Makkah.", ar: "يستقبل المسلمون الكعبة في مكة." }
    }
  ]},
  { lessonId: "al-fatihah", questions: [
    {
      q: { en: "How many verses does al-Fatihah have?", ar: "كم عدد آيات سورة الفاتحة؟" },
      options: [
        { en: "Five", ar: "خمس" },
        { en: "Six", ar: "ست" },
        { en: "Seven", ar: "سبع" },
        { en: "Ten", ar: "عشر" }
      ],
      answer: 2,
      why: { en: "It has seven verses.", ar: "آياتها سبع." }
    },
    {
      q: { en: "What do we ask for in \"Ihdina as-sirat al-mustaqim\"?", ar: "ماذا نسأل الله في ﴿اهدنا الصراط المستقيم﴾؟" },
      options: [
        { en: "Wealth", ar: "المال" },
        { en: "Guidance to the straight path", ar: "الهداية إلى الطريق المستقيم" },
        { en: "Long life", ar: "طول العمر" },
        { en: "Rain", ar: "المطر" }
      ],
      answer: 1,
      why: { en: "It means \"Guide us along the straight path\".", ar: "نسأله أن يهدينا إلى الطريق المستقيم." }
    }
  ]},
  { lessonId: "ramadan", questions: [
    {
      q: { en: "What is the goal of fasting named in 2:183?", ar: "ما غاية الصيام المذكورة في الآية 183 من سورة البقرة؟" },
      options: [
        { en: "Taqwa", ar: "التقوى" },
        { en: "Weight loss", ar: "إنقاص الوزن" },
        { en: "Fame", ar: "الشهرة" },
        { en: "Rest", ar: "الراحة" }
      ],
      answer: 0,
      why: { en: "\"So that you may become mindful of Allah.\"", ar: "قال تعالى: ﴿لعلكم تتقون﴾." }
    },
    {
      q: { en: "The daily fast ends at which time?", ar: "متى ينتهي صيام اليوم؟" },
      options: [
        { en: "Asr", ar: "العصر" },
        { en: "Sunset", ar: "غروب الشمس" },
        { en: "Midnight", ar: "منتصف الليل" },
        { en: "Dawn", ar: "الفجر" }
      ],
      answer: 1,
      why: { en: "The fast runs from true dawn until sunset.", ar: "الصيام من طلوع الفجر إلى غروب الشمس." }
    },
    {
      q: { en: "Laylat al-Qadr is better than what?", ar: "ليلة القدر خير من ماذا؟" },
      options: [
        { en: "A hundred days", ar: "مئة يوم" },
        { en: "A year", ar: "سنة" },
        { en: "A thousand months", ar: "ألف شهر" },
        { en: "A hundred years", ar: "مئة سنة" }
      ],
      answer: 2,
      why: { en: "Surah al-Qadr 97:3.", ar: "سورة القدر: 3." }
    }
  ]},
  { lessonId: "zakah", questions: [
    {
      q: { en: "What is the rate of zakah on money?", ar: "ما مقدار زكاة النقود؟" },
      options: [
        { en: "1%", ar: "1%" },
        { en: "2.5%", ar: "2.5%" },
        { en: "5%", ar: "5%" },
        { en: "10%", ar: "10%" }
      ],
      answer: 1,
      why: { en: "It is 2.5% of qualifying wealth.", ar: "المقدار 2.5% من المال الذي بلغ النصاب." }
    },
    {
      q: { en: "How many categories of recipients are in 9:60?", ar: "كم صنفًا من المستحقين في الآية 60 من سورة التوبة؟" },
      options: [
        { en: "Four", ar: "أربعة" },
        { en: "Six", ar: "ستة" },
        { en: "Eight", ar: "ثمانية" },
        { en: "Ten", ar: "عشرة" }
      ],
      answer: 2,
      why: { en: "The verse names eight categories.", ar: "ذكرت الآية ثمانية أصناف." }
    },
    {
      q: { en: "What is the nisab?", ar: "ما هو النصاب؟" },
      options: [
        { en: "The minimum wealth for zakah", ar: "الحد الأدنى لوجوب الزكاة" },
        { en: "A type of prayer", ar: "نوع من الصلاة" },
        { en: "The zakah collector", ar: "جامع الزكاة" },
        { en: "A voluntary gift", ar: "هدية تطوعية" }
      ],
      answer: 0,
      why: { en: "Zakah is due only when wealth reaches this amount.", ar: "لا تجب الزكاة إلا إذا بلغ المال هذا المقدار." }
    }
  ]},
  { lessonId: "seerah", questions: [
    {
      q: { en: "Where did the first revelation come?", ar: "أين نزل الوحي أول مرة؟" },
      options: [
        { en: "Cave of Thawr", ar: "غار ثور" },
        { en: "Cave of Hira", ar: "غار حراء" },
        { en: "Badr", ar: "بدر" },
        { en: "Madinah", ar: "المدينة" }
      ],
      answer: 1,
      why: { en: "It came in the cave of Hira in 610 CE.", ar: "نزل في غار حراء سنة 610م." }
    },
    {
      q: { en: "Which event marks year 1 of the Islamic calendar?", ar: "أي حدث يبدأ به التقويم الهجري؟" },
      options: [
        { en: "The Prophet's birth", ar: "مولد النبي" },
        { en: "The first revelation", ar: "نزول الوحي" },
        { en: "The Hijrah", ar: "الهجرة" },
        { en: "The battle of Badr", ar: "غزوة بدر" }
      ],
      answer: 2,
      why: { en: "The calendar counts from the Hijrah in 622 CE.", ar: "يبدأ التقويم من سنة الهجرة، 622م." }
    },
    {
      q: { en: "What does al-Amin mean?", ar: "ما معنى لقب «الأمين»؟" },
      options: [
        { en: "The trustworthy", ar: "الموثوق به" },
        { en: "The strong", ar: "القوي" },
        { en: "The traveller", ar: "المسافر" },
        { en: "The judge", ar: "القاضي" }
      ],
      answer: 0,
      why: { en: "He was known for honesty before prophethood.", ar: "عُرف بالأمانة قبل النبوة." }
    }
  ]},
  { lessonId: "manners", questions: [
    {
      q: { en: "\"Actions are only by ...\"", ar: "أكمل الحديث: «إنما الأعمال بـ...»" },
      options: [
        { en: "results", ar: "النتائج" },
        { en: "intentions", ar: "النيات" },
        { en: "words", ar: "الأقوال" },
        { en: "wealth", ar: "الأموال" }
      ],
      answer: 1,
      why: { en: "Bukhari 1 and Muslim 1907.", ar: "البخاري 1 ومسلم 1907." }
    },
    {
      q: { en: "Which word does 17:23 forbid saying to parents?", ar: "أي كلمة نهت الآية 23 من سورة الإسراء عن قولها للوالدين؟" },
      options: [
        { en: "Uff", ar: "أف" },
        { en: "Salam", ar: "سلام" },
        { en: "Amin", ar: "آمين" },
        { en: "Bismillah", ar: "بسم الله" }
      ],
      answer: 0,
      why: { en: "Even this small sound of annoyance is forbidden.", ar: "نُهي حتى عن هذه الكلمة اليسيرة الدالة على الضجر." }
    }
  ]},
  { lessonId: "niyyah", questions: [
    {
      q: { en: "What is niyyah?", ar: "ما هي النية؟" },
      options: [
        { en: "A loud announcement", ar: "إعلان بصوت عالٍ" },
        { en: "A type of charity", ar: "نوع من الصدقة" },
        { en: "A sincere intention in the heart", ar: "قصد صادق في القلب" },
        { en: "A time of prayer", ar: "وقت من أوقات الصلاة" }
      ],
      answer: 2,
      why: { en: "Niyyah is a sincere intention in the heart to do an act for Allah.", ar: "النية قصد صادق في القلب لأداء العمل لله." }
    },
    {
      q: { en: "Where is the place of niyyah?", ar: "أين محل النية؟" },
      options: [
        { en: "The heart", ar: "القلب" },
        { en: "The tongue", ar: "اللسان" },
        { en: "The hands", ar: "اليدان" },
        { en: "The eyes", ar: "العينان" }
      ],
      answer: 0,
      why: { en: "Intention belongs in the heart.", ar: "محل النية القلب." }
    },
    {
      q: { en: "Do you need to repeat your intention loudly before praying?", ar: "هل تحتاج إلى تكرار النية بصوت عالٍ قبل الصلاة؟" },
      options: [
        { en: "Yes, three times", ar: "نعم، ثلاث مرات" },
        { en: "Yes, once", ar: "نعم، مرة واحدة" },
        { en: "Only at Fajr", ar: "في الفجر فقط" },
        { en: "No, the intention in the heart is enough", ar: "لا، تكفي نية القلب" }
      ],
      answer: 3,
      why: { en: "You do not need to say it out loud.", ar: "لا يلزم أن تجهر بها." }
    },
    {
      q: { en: "For whom should an act of worship be intended?", ar: "لمن تكون نية العبادة؟" },
      options: [
        { en: "For people's praise", ar: "لمدح الناس" },
        { en: "For Allah", ar: "لله" },
        { en: "For a reward from friends", ar: "لمكافأة من الأصدقاء" },
        { en: "For no one", ar: "لا لأحد" }
      ],
      answer: 1,
      why: { en: "A sincere intention is for Allah.", ar: "النية الصادقة تكون لله." }
    },
    {
      q: { en: "What does the hadith in this lesson teach?", ar: "ماذا يعلّمنا الحديث في هذا الدرس؟" },
      options: [
        { en: "Actions are only by their number", ar: "الأعمال بعددها" },
        { en: "Actions are only by wealth", ar: "الأعمال بالمال" },
        { en: "Actions are only by intentions", ar: "الأعمال بالنيات" },
        { en: "Actions are only by strength", ar: "الأعمال بالقوة" }
      ],
      answer: 2,
      why: { en: "This is the opening of the hadith in Bukhari 1 and Muslim 1907.", ar: "هذا أول الحديث في البخاري 1 ومسلم 1907." }
    }
  ]}
];
