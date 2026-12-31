// Quizzes, one per lesson. `lessonId` must match an id in lessons.js.
// `answer` is the position of the correct option, counting from 0.
window.QUIZZES = [
  { lessonId: "five-pillars", questions: [
    { q: "How many pillars does Islam have?", options: ["Four", "Five", "Six", "Seven"], answer: 1, why: "Islam is built upon five (Bukhari 8)." },
    { q: "Which pillar is the obligatory charity?", options: ["Sawm", "Hajj", "Zakah", "Salah"], answer: 2, why: "Zakah is the obligatory charity from qualifying wealth." },
    { q: "Hajj is obligatory once in a lifetime for whom?", options: ["Every Muslim without exception", "Whoever is able", "Only scholars", "Only people of Makkah"], answer: 1, why: "It is a duty on those able to make the journey (3:97)." }
  ]},
  { lessonId: "articles-of-faith", questions: [
    { q: "Who asked the Prophet ﷺ about Islam, iman and ihsan?", options: ["Abu Bakr", "Jibril", "Musa", "Bilal"], answer: 1, why: "Jibril came in human form to teach the companions their religion (Muslim 8)." },
    { q: "Which of these is an article of faith?", options: ["Belief in the angels", "Fasting", "Making wudu", "Paying zakah"], answer: 0, why: "The others are acts of worship." },
    { q: "What does al-qadar mean?", options: ["The Last Day", "The divine decree", "The scriptures", "The pilgrimage"], answer: 1, why: "Al-qadar is Allah's decree." }
  ]},
  { lessonId: "wudu", questions: [
    { q: "How many times is the head wiped in the steps shown?", options: ["Once", "Twice", "Three times", "Seven times"], answer: 0, why: "The head is wiped once, followed by the ears." },
    { q: "Which part is washed last?", options: ["Face", "Arms", "Feet", "Mouth"], answer: 2, why: "Wudu ends with washing the right foot, then the left." },
    { q: "Which verse describes wudu?", options: ["2:183", "5:6", "1:5", "97:3"], answer: 1, why: "Surah al-Ma'idah 5:6 lists the obligatory parts." }
  ]},
  { lessonId: "salah", questions: [
    { q: "How many obligatory rak'ahs are in Maghrib?", options: ["Two", "Three", "Four", "Five"], answer: 1, why: "Maghrib has three rak'ahs." },
    { q: "Which prayer is performed before sunrise?", options: ["Fajr", "Dhuhr", "Asr", "Isha"], answer: 0, why: "Fajr is from true dawn until sunrise." },
    { q: "What is the qiblah?", options: ["The call to prayer", "The direction of the Ka'bah", "The prayer mat", "The Friday sermon"], answer: 1, why: "Muslims face the Ka'bah in Makkah." }
  ]},
  { lessonId: "al-fatihah", questions: [
    { q: "How many verses does al-Fatihah have?", options: ["Five", "Six", "Seven", "Ten"], answer: 2, why: "It has seven verses." },
    { q: "What do we ask for in \"Ihdina as-sirat al-mustaqim\"?", options: ["Wealth", "Guidance to the straight path", "Long life", "Rain"], answer: 1, why: "It means \"Guide us along the straight path\"." }
  ]},
  { lessonId: "ramadan", questions: [
    { q: "What is the goal of fasting named in 2:183?", options: ["Taqwa", "Weight loss", "Fame", "Rest"], answer: 0, why: "\"So that you may become mindful of Allah.\"" },
    { q: "The daily fast ends at which time?", options: ["Asr", "Sunset", "Midnight", "Dawn"], answer: 1, why: "The fast runs from true dawn until sunset." },
    { q: "Laylat al-Qadr is better than what?", options: ["A hundred days", "A year", "A thousand months", "A hundred years"], answer: 2, why: "Surah al-Qadr 97:3." }
  ]},
  { lessonId: "zakah", questions: [
    { q: "What is the rate of zakah on money?", options: ["1%", "2.5%", "5%", "10%"], answer: 1, why: "It is 2.5% of qualifying wealth." },
    { q: "How many categories of recipients are in 9:60?", options: ["Four", "Six", "Eight", "Ten"], answer: 2, why: "The verse names eight categories." },
    { q: "What is the nisab?", options: ["The minimum wealth for zakah", "A type of prayer", "The zakah collector", "A voluntary gift"], answer: 0, why: "Zakah is due only when wealth reaches this amount." }
  ]},
  { lessonId: "seerah", questions: [
    { q: "Where did the first revelation come?", options: ["Cave of Thawr", "Cave of Hira", "Badr", "Madinah"], answer: 1, why: "It came in the cave of Hira in 610 CE." },
    { q: "Which event marks year 1 of the Islamic calendar?", options: ["The Prophet's birth", "The first revelation", "The Hijrah", "The battle of Badr"], answer: 2, why: "The calendar counts from the Hijrah in 622 CE." },
    { q: "What does al-Amin mean?", options: ["The trustworthy", "The strong", "The traveller", "The judge"], answer: 0, why: "He was known for honesty before prophethood." }
  ]},
  { lessonId: "manners", questions: [
    { q: "\"Actions are only by ...\"", options: ["results", "intentions", "words", "wealth"], answer: 1, why: "Bukhari 1 and Muslim 1907." },
    { q: "Which word does 17:23 forbid saying to parents?", options: ["Uff", "Salam", "Amin", "Bismillah"], answer: 0, why: "Even this small sound of annoyance is forbidden." }
  ]}
];
