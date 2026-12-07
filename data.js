// Platforma ikki kishi uchun: har birining ma'lumoti alohida saqlanadi.
const PROFILES = {
  qobiljon: { name: "Qobiljon", major: "Computer Science", year: "3", grad: "2028", track: "" },
  barkamol: { name: "Barkamol", major: "Artificial Intelligence", year: "", grad: "", track: "ai" }
};
const USER_ID = (() => {
  const u = new URLSearchParams(location.search).get("u");
  try {
    if (PROFILES[u]) { localStorage.setItem("ky_user", u); return u; }
    const s = localStorage.getItem("ky_user");
    if (PROFILES[s]) return s;
  } catch (e) { if (PROFILES[u]) return u; }
  return "";
})();
const P = PROFILES[USER_ID] || { name: "", major: "", year: "", grad: "", track: "" };
const OWNER = P.name;
// Barcha ma'lumotlar shu faylda. Yangi kurs, vakansiya sayti yoki grant qo'shish uchun
// shu ro'yxatlarga yangi qator qo'shish kifoya.

const START_STEPS = [
  { id: "s0", t: "\"Men haqimda\" savolnomasini to'ldirish", page: "me" },
  { id: "s00", t: "Agentlar bilan tanishib, Bosh murabbiydan haftalik reja olish", page: "agents" },
  { id: "s1", t: "Yo'l xaritasida yo'nalish tanlash", page: "roadmap" },
  { id: "s2", t: "GitHub akkaunt ochish va GitHub Student Developer Pack olish", url: "https://education.github.com/pack" },
  { id: "s3", t: "CS50x kursini boshlash (yoki tugatish)", url: "https://cs50.harvard.edu/x/" },
  { id: "s4", t: "LinkedIn profilini to'ldirish", page: "linkedin" },
  { id: "s5", t: "Portfolio bo'limida ma'lumotlarni kiritish", page: "portfolio" },
  { id: "s6", t: "IELTS uchun tayyorgarlik rejasini tuzish (maqsad: 6.5–7.0)", page: "grants" },
  { id: "s7", t: "Birinchi 5 ta amaliyot (internship) vakansiyasiga ariza yuborish", page: "jobs" }
];

const FOUNDATION = {
  id: "base", name: "Asos — har qanday yo'nalish uchun",
  stages: [
    { title: "1. Dasturlash asoslari", items: [
      { t: "CS50x — Garvardning bepul kirish kursi", url: "https://cs50.harvard.edu/x/" },
      { t: "Bitta tilni chuqur o'rganish (Python yoki JavaScript)", url: "https://cs50.harvard.edu/python/" },
      { t: "Git va GitHub: har bir loyihani GitHub'ga joylash", url: "https://docs.github.com/en/get-started" },
      { t: "Terminal va asboblar — MIT Missing Semester", url: "https://missing.csail.mit.edu" }
    ]},
    { title: "2. Algoritmlar va suhbatga tayyorgarlik", items: [
      { t: "Ma'lumotlar tuzilmalari va algoritmlar — NeetCode yo'l xaritasi", url: "https://neetcode.io/roadmap" },
      { t: "LeetCode'da 50 ta Easy masala", url: "https://leetcode.com/problemset/" },
      { t: "LeetCode'da 50 ta Medium masala", url: "https://leetcode.com/problemset/" },
      { t: "SQL asoslari — SQLBolt", url: "https://sqlbolt.com" }
    ]},
    { title: "3. Ingliz tili", items: [
      { t: "Texnik hujjatlarni inglizcha o'qishni odat qilish" },
      { t: "IELTS sinov testi topshirib, hozirgi darajani aniqlash" },
      { t: "IELTS 6.5+ (grantlar uchun 7.0 afzal)" }
    ]},
    { title: "4. Ko'rinadigan bo'lish", items: [
      { t: "GitHub profiliga README yozish" },
      { t: "LinkedIn profilini to'liq to'ldirish" },
      { t: "Kamida 3 ta tugallangan loyiha (jonli havola bilan)" },
      { t: "Portfolio saytni internetga joylash (GitHub Pages)", url: "https://pages.github.com" }
    ]}
  ]
};

const TRACKS = [
  { id: "web", name: "Veb dasturlash", icon: "🌐",
    fit: "Natijani tez ko'rishni yoqtiradiganlar uchun. O'zbekistonda va masofaviy ishlarda eng ko'p vakansiya shu yo'nalishda.",
    stages: [
      { title: "Frontend", items: [
        { t: "HTML va CSS — freeCodeCamp Responsive Web Design", url: "https://www.freecodecamp.org/learn" },
        { t: "JavaScript — javascript.info", url: "https://javascript.info" },
        { t: "React — rasmiy qo'llanma", url: "https://react.dev/learn" },
        { t: "TypeScript asoslari", url: "https://www.typescriptlang.org/docs/handbook/intro.html" }
      ]},
      { title: "Backend", items: [
        { t: "Full Stack Open (Xelsinki universiteti) — Node.js, REST, test", url: "https://fullstackopen.com/en/" },
        { t: "PostgreSQL bilan ishlash" },
        { t: "Autentifikatsiya va xavfsizlik asoslari" },
        { t: "Docker asoslari", url: "https://docs.docker.com/get-started/" }
      ]},
      { title: "Loyihalar", items: [
        { t: "1-loyiha: shaxsiy portfolio sayt" },
        { t: "2-loyiha: to'liq ilova (ro'yxatdan o'tish, ma'lumotlar bazasi, deploy)" },
        { t: "3-loyiha: haqiqiy mijoz yoki jamoa bilan ishlangan loyiha" },
        { t: "Loyihalarni Vercel yoki Render'ga joylash", url: "https://vercel.com" }
      ]}
    ]},
  { id: "mobile", name: "Mobil dasturlash", icon: "📱",
    fit: "Telefon ilovalari yaratishni xohlaydiganlar uchun. Vakansiya kamroq, lekin raqobat ham kamroq.",
    stages: [
      { title: "Platforma tanlash", items: [
        { t: "Android: Kotlin + Jetpack Compose (Google'ning bepul kursi)", url: "https://developer.android.com/courses/android-basics-compose/course" },
        { t: "yoki Flutter: bitta kod bilan Android va iOS", url: "https://docs.flutter.dev" },
        { t: "yoki iOS: 100 Days of SwiftUI (Mac kerak)", url: "https://www.hackingwithswift.com/100/swiftui" }
      ]},
      { title: "Chuqurlashish", items: [
        { t: "API bilan ishlash (REST, JSON)" },
        { t: "Lokal ma'lumotlar bazasi va holat boshqaruvi" },
        { t: "Firebase: autentifikatsiya, bildirishnomalar", url: "https://firebase.google.com/docs" }
      ]},
      { title: "Loyihalar", items: [
        { t: "1-loyiha: oddiy ilova (vazifalar ro'yxati, ob-havo)" },
        { t: "2-loyiha: API va ro'yxatdan o'tishli ilova" },
        { t: "Ilovani Google Play'ga chiqarish" }
      ]}
    ]},
  { id: "ai", name: "AI / Data Science", icon: "🤖",
    fit: "Matematika va tadqiqotni yoqtiradiganlar uchun. Magistratura va grantlar uchun eng kuchli yo'nalish.",
    stages: [
      { title: "Asos", items: [
        { t: "Python, NumPy, pandas — Kaggle Learn", url: "https://www.kaggle.com/learn" },
        { t: "Chiziqli algebra va ehtimollar — 3Blue1Brown, Khan Academy", url: "https://www.3blue1brown.com" },
        { t: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }
      ]},
      { title: "Machine Learning va Deep Learning", items: [
        { t: "Andrew Ng — Machine Learning Specialization (Coursera, bepul tinglash)", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
        { t: "fast.ai — Practical Deep Learning", url: "https://course.fast.ai" },
        { t: "Hugging Face kurslari (LLM, NLP)", url: "https://huggingface.co/learn" }
      ]},
      { title: "Amaliyot", items: [
        { t: "Kaggle'da 2 ta musobaqada qatnashish", url: "https://www.kaggle.com/competitions" },
        { t: "O'z ma'lumotlari bilan loyiha (masalan, o'zbek tili uchun model)" },
        { t: "Universitetda professor bilan tadqiqot loyihasiga qo'shilish" },
        { t: "Ilmiy maqola yoki konferensiya tezisi (grant uchun katta ustunlik)" }
      ]}
    ]}
];

const COURSE_CATS = ["Hammasi", "Asos", "Veb", "Mobil", "AI / Data", "Algoritmlar", "Bulut / DevOps", "Ingliz tili", "Platformalar"];

const COURSES = [
  { n: "CS50x: Introduction to Computer Science", o: "Harvard", c: "Asos", u: "https://cs50.harvard.edu/x/", d: "Dunyodagi eng mashhur kirish kursi. Bepul sertifikat beradi." },
  { n: "CS50 Python", o: "Harvard", c: "Asos", u: "https://cs50.harvard.edu/python/", d: "Python tilini noldan o'rgatadi." },
  { n: "Missing Semester", o: "MIT", c: "Asos", u: "https://missing.csail.mit.edu", d: "Terminal, Git, muharrirlar — universitetda o'rgatilmaydigan asboblar." },
  { n: "Teach Yourself Computer Science", o: "Ochiq manba", c: "Asos", u: "https://teachyourselfcs.com", d: "CS fanlari bo'yicha eng yaxshi kitob va videolar ro'yxati." },
  { n: "MIT OpenCourseWare", o: "MIT", c: "Asos", u: "https://ocw.mit.edu", d: "MIT'ning barcha kurslari bepul: algoritmlar, tizimlar, matematika." },
  { n: "roadmap.sh", o: "Ochiq manba", c: "Asos", u: "https://roadmap.sh", d: "Har bir kasb uchun bosqichma-bosqich yo'l xaritalari." },
  { n: "freeCodeCamp", o: "freeCodeCamp", c: "Veb", u: "https://www.freecodecamp.org/learn", d: "Veb dasturlash bo'yicha to'liq bepul dastur va sertifikatlar." },
  { n: "The Odin Project", o: "Ochiq manba", c: "Veb", u: "https://www.theodinproject.com", d: "Loyihalar orqali full-stack dasturchi bo'lish." },
  { n: "Full Stack Open", o: "Xelsinki universiteti", c: "Veb", u: "https://fullstackopen.com/en/", d: "React, Node.js, TypeScript, test, CI/CD. Sertifikat bepul." },
  { n: "javascript.info", o: "Ochiq manba", c: "Veb", u: "https://javascript.info", d: "JavaScript bo'yicha eng yaxshi darslik." },
  { n: "CS50 Web", o: "Harvard", c: "Veb", u: "https://cs50.harvard.edu/web/", d: "Django, SQL, JavaScript bilan veb dasturlash." },
  { n: "Android Basics with Compose", o: "Google", c: "Mobil", u: "https://developer.android.com/courses/android-basics-compose/course", d: "Google'ning rasmiy Android kursi." },
  { n: "Flutter hujjatlari va codelab'lar", o: "Google", c: "Mobil", u: "https://docs.flutter.dev", d: "Bitta kod bilan Android va iOS ilovalar." },
  { n: "100 Days of SwiftUI", o: "Hacking with Swift", c: "Mobil", u: "https://www.hackingwithswift.com/100/swiftui", d: "iOS dasturlash bo'yicha 100 kunlik bepul kurs." },
  { n: "Kaggle Learn", o: "Kaggle", c: "AI / Data", u: "https://www.kaggle.com/learn", d: "Python, pandas, ML bo'yicha qisqa amaliy kurslar va sertifikat." },
  { n: "Machine Learning Crash Course", o: "Google", c: "AI / Data", u: "https://developers.google.com/machine-learning/crash-course", d: "ML asoslari, amaliy mashqlar bilan." },
  { n: "Machine Learning Specialization", o: "Stanford / DeepLearning.AI", c: "AI / Data", u: "https://www.coursera.org/specializations/machine-learning-introduction", d: "Andrew Ng kursi. Bepul tinglash yoki moliyaviy yordam so'rash mumkin." },
  { n: "Practical Deep Learning", o: "fast.ai", c: "AI / Data", u: "https://course.fast.ai", d: "Deep learning'ni amaliyotdan boshlab o'rgatadi." },
  { n: "Hugging Face Learn", o: "Hugging Face", c: "AI / Data", u: "https://huggingface.co/learn", d: "LLM, NLP, agentlar bo'yicha bepul kurslar." },
  { n: "CS50 AI", o: "Harvard", c: "AI / Data", u: "https://cs50.harvard.edu/ai/", d: "Sun'iy intellekt asoslari Python bilan." },
  { n: "DeepLearning.AI qisqa kurslari", o: "DeepLearning.AI", c: "AI / Data", u: "https://www.deeplearning.ai/short-courses/", d: "1–2 soatlik zamonaviy AI mavzulari." },
  { n: "NeetCode", o: "NeetCode", c: "Algoritmlar", u: "https://neetcode.io/roadmap", d: "Suhbat masalalari uchun tartibli yo'l xaritasi." },
  { n: "LeetCode", o: "LeetCode", c: "Algoritmlar", u: "https://leetcode.com", d: "Texnik suhbat masalalari to'plami." },
  { n: "Codeforces", o: "Codeforces", c: "Algoritmlar", u: "https://codeforces.com", d: "Sport dasturlash musobaqalari." },
  { n: "Exercism", o: "Exercism", c: "Algoritmlar", u: "https://exercism.org", d: "70+ tilda mashqlar va bepul mentorlik." },
  { n: "Docker — Get Started", o: "Docker", c: "Bulut / DevOps", u: "https://docs.docker.com/get-started/", d: "Konteynerlar bilan ishlash asoslari." },
  { n: "AWS Skill Builder", o: "Amazon", c: "Bulut / DevOps", u: "https://skillbuilder.aws", d: "AWS bo'yicha yuzlab bepul kurslar." },
  { n: "Microsoft Learn", o: "Microsoft", c: "Bulut / DevOps", u: "https://learn.microsoft.com/training/", d: "Azure, GitHub, .NET bo'yicha bepul yo'nalishlar." },
  { n: "Google Cloud Skills Boost", o: "Google", c: "Bulut / DevOps", u: "https://www.cloudskillsboost.google", d: "Google Cloud laboratoriyalari (bir qismi bepul)." },
  { n: "BBC Learning English", o: "BBC", c: "Ingliz tili", u: "https://www.bbc.co.uk/learningenglish", d: "Kundalik bepul ingliz tili darslari." },
  { n: "IELTS rasmiy tayyorgarlik materiallari", o: "IELTS", c: "Ingliz tili", u: "https://ielts.org/take-a-test/preparation-resources", d: "Rasmiy namunaviy testlar." },
  { n: "Cambridge Write & Improve", o: "Cambridge", c: "Ingliz tili", u: "https://writeandimprove.com", d: "Insholarni avtomatik tekshirib, baho beradi." },
  { n: "GitHub Student Developer Pack", o: "GitHub", c: "Platformalar", u: "https://education.github.com/pack", d: "Talabalar uchun bepul domen, hosting, Copilot va boshqa pullik xizmatlar." },
  { n: "Coursera — moliyaviy yordam", o: "Coursera", c: "Platformalar", u: "https://www.coursera.org", d: "Har bir pullik kursda Financial Aid so'rab, bepul sertifikat olish mumkin." },
  { n: "edX", o: "edX", c: "Platformalar", u: "https://www.edx.org", d: "Dunyo universitetlari kurslari, bepul tinglash rejimi bor." },
  { n: "EPAM Campus", o: "EPAM", c: "Platformalar", u: "https://training.epam.com", d: "EPAM'ning bepul o'quv dasturlari — yaxshi bitirganlar ishga taklif qilinadi." },
  { n: "Bir million o'zbek dasturchi", o: "O'zbekiston", c: "Platformalar", u: "https://uzbekcoders.uz", d: "O'zbek tilidagi bepul kurslar." }
];

const JOB_GROUPS = [
  { title: "O'zbekistonda ish va amaliyot", links: [
    { n: "hh.uz", u: "https://hh.uz", d: "O'zbekistondagi eng katta vakansiyalar sayti." },
    { n: "IT Park", u: "https://it-park.uz", d: "Rezident kompaniyalar ro'yxati — ularning saytidan to'g'ridan-to'g'ri ariza yuborish mumkin." },
    { n: "EPAM Uzbekistan", u: "https://www.epam.com/careers", d: "Talabalar uchun amaliyot va junior dasturlar." },
    { n: "Universitet Career Center", u: "https://inha.uz", d: "Inha universitetining karyera markazi va bitiruvchilar tarmog'idan foydalaning." }
  ]},
  { title: "Xalqaro amaliyot va ochiq manba dasturlari (stipendiya to'laydi)", links: [
    { n: "Google Summer of Code", u: "https://summerofcode.withgoogle.com", d: "Ochiq manba loyihasida 3 oy masofaviy ishlash, stipendiya bilan. Ariza: odatda mart–aprel." },
    { n: "MLH Fellowship", u: "https://fellowship.mlh.io", d: "12 haftalik masofaviy amaliyot dasturi." },
    { n: "Outreachy", u: "https://www.outreachy.org", d: "Ochiq manba loyihalarida pullik masofaviy amaliyot." },
    { n: "LFX Mentorship", u: "https://mentorship.lfx.linuxfoundation.org", d: "Linux Foundation loyihalarida mentorlik va stipendiya." }
  ]},
  { title: "Masofaviy ish", links: [
    { n: "We Work Remotely", u: "https://weworkremotely.com", d: "Masofaviy vakansiyalar." },
    { n: "Remote OK", u: "https://remoteok.com", d: "Masofaviy dasturchi vakansiyalari." },
    { n: "Wellfound", u: "https://wellfound.com/jobs", d: "Startaplardagi ishlar, ko'pi masofaviy." }
  ]},
  { title: "Frilans va qo'shimcha daromad", links: [
    { n: "Upwork", u: "https://www.upwork.com", d: "Eng katta frilans birjasi. Kichik buyurtmalardan boshlab reyting yig'ing." },
    { n: "Fiverr", u: "https://www.fiverr.com", d: "Tayyor xizmat sotish (sayt, bot, skript)." },
    { n: "Contra", u: "https://contra.com", d: "Komissiyasiz frilans platformasi." },
    { n: "Kaggle musobaqalari", u: "https://www.kaggle.com/competitions", d: "Pul mukofotli ma'lumotlar tahlili musobaqalari." },
    { n: "Devpost xakatonlari", u: "https://devpost.com/hackathons", d: "Onlayn xakatonlar — mukofot va rezyume uchun loyiha." },
    { n: "HackerOne", u: "https://www.hackerone.com", d: "Xavfsizlik zaifliklarini topib mukofot olish (bug bounty)." }
  ]}
];

const JOB_TIPS = [
  "Telegram botlar yozish — O'zbekistonda talaba uchun eng tez topiladigan buyurtma.",
  "Kichik bizneslar uchun sayt yoki CRM qilib berish — tanishlardan boshlang.",
  "Maktab o'quvchilariga dasturlashdan repetitorlik qilish.",
  "Universitetda laborant yoki teaching assistant bo'lish — grant arizasida ham foyda beradi.",
  "Har bir bajarilgan buyurtmani portfolioga qo'shing."
];

const GRANT_REGIONS = ["Hammasi", "Yaponiya", "Janubiy Koreya", "Yevropa", "Avstraliya", "Boshqalar"];

const GRANTS = [
  { n: "MEXT — universitet tavsiyasi yo'li", r: "Yaponiya", u: "https://www.studyinjapan.go.jp/en/",
    cover: "MEXT bilan bir xil: o'qish, oylik stipendiya, aviachipta",
    when: "Universitetga qarab, odatda kuz–qish",
    need: "Yaponiyadagi professorning roziligi va universitet tavsiyasi, yuqori GPA, tadqiqot rejasi",
    tip: "Elchixona yo'lidan alohida imkoniyat. Tokyo, Kyoto, Osaka, Tohoku, Science Tokyo universitetlarining inglizcha dasturlarini ko'ring." },
  { n: "OIST (Okinava) — 5 yillik PhD dasturi", r: "Yaponiya", u: "https://www.oist.jp/admissions",
    cover: "Barcha talabalarga: o'qish, yashashga yetarli stipendiya, turar joy yordami",
    when: "Yiliga bir necha marta qabul (saytda e'lon qilinadi)",
    need: "Bakalavr diplomi yetarli, ingliz tili, tadqiqotga kuchli qiziqish, tavsiyanomalar",
    tip: "Magistratura emas, lekin bakalavrdan keyin to'g'ridan-to'g'ri kiriladi va to'liq inglizcha. Bakalavr talabalari uchun pullik tadqiqot amaliyoti ham bor." },
  { n: "ADB–Japan Scholarship Program", r: "Yaponiya", u: "https://www.adb.org/work-with-us/careers/japan-scholarship-program",
    cover: "O'qish, yashash, kitoblar, sug'urta, aviachipta — to'liq",
    when: "Hamkor universitetga qarab, odatda qabuldan 6 oy oldin",
    need: "Osiyo taraqqiyot banki a'zosi bo'lgan davlat fuqarosi, kamida 2 yil ish tajribasi",
    tip: "Ish tajribasi talab qilinadi — bitirgach 2 yil ishlab topshirish uchun zaxira reja." },
  { n: "Research Training Program (RTP)", r: "Avstraliya", u: "https://www.education.gov.au/research-block-grants/research-training-program",
    cover: "O'qish puli to'liq, yillik yashash stipendiyasi, ba'zan sug'urta",
    when: "Universitetga qarab; xalqaro talabalar uchun asosiy tur odatda avgust–oktabr",
    need: "Tadqiqot magistraturasi (MPhil / Master by Research) yoki PhD ga qabul, yuqori GPA, tadqiqot tajribasi, ilmiy rahbar roziligi",
    tip: "Avstraliyada 100% grant deyarli faqat tadqiqot dasturlariga beriladi. Oddiy (coursework) magistraturada to'liq grant juda kam." },
  { n: "Avstraliya universitetlarining tadqiqot grantlari", r: "Avstraliya", u: "https://www.studyaustralia.gov.au",
    cover: "Melbourne, Monash, UNSW, ANU, Sydney, Queensland: o'qish puli va stipendiya",
    when: "Har bir universitetda o'z muddati (yiliga 1–2 tur)",
    need: "Ilmiy rahbar topish, tadqiqot taklifi, IELTS 6.5–7.0, yuqori baholar",
    tip: "Avval professorga xat yozib rozilik oling, keyin universitet arizasida grantga ham nomzod bo'lasiz." },
  { n: "Eiffel Excellence Scholarship (Fransiya)", r: "Yevropa", u: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence",
    cover: "Oylik stipendiya, aviachipta, sug'urta (davlat universitetlarida o'qish puli past)",
    when: "Ariza universitet orqali: odatda oktabr – yanvar boshi",
    need: "Fransiya universiteti sizni nomzod qilib ko'rsatishi kerak, 25 yoshgacha (magistratura)",
    tip: "O'zingiz topshira olmaysiz — avval universitetga yozib, Eiffel'ga nomzod qilishlarini so'rang." },
  { n: "Global Korea Scholarship (GKS)", r: "Janubiy Koreya", u: "https://www.studyinkorea.go.kr",
    cover: "O'qish, yashash stipendiyasi, aviachipta, sug'urta, 1 yil koreys tili kursi",
    when: "Odatda fevral–mart (elchixona yoki universitet orqali)",
    need: "Yuqori GPA (80%+), tavsiyanomalar, o'qish rejasi. Til sertifikati ustunlik beradi.",
    tip: "Ikki yo'l bor: elchixona kvotasi va universitet kvotasi. Faqat bittasini tanlash mumkin." },
  { n: "KAIST / POSTECH / UNIST / GIST", r: "Janubiy Koreya", u: "https://admission.kaist.ac.kr/intl-graduate",
    cover: "Ilmiy-texnik universitetlar magistrlarga o'qish puli va oylik stipendiya beradi",
    when: "Yiliga ikki marta qabul (bahor va kuz semestri uchun)",
    need: "GPA, ingliz tili (IELTS/TOEFL), tadqiqot rejasi, tavsiyanomalar",
    tip: "Oldindan professorga xat yozib, laboratoriyasiga qabul qilishini so'rash imkoniyatni keskin oshiradi." },
  { n: "Erasmus Mundus Joint Masters", r: "Yevropa", u: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
    cover: "O'qish, oylik stipendiya, yo'l xarajatlari. 2–3 ta Yevropa davlatida o'qiladi.",
    when: "Odatda oktabr–yanvar (har bir dasturda o'z muddati)",
    need: "Bakalavr diplomi (yoki oxirgi kurs), IELTS 6.5+, motivatsion xat, tavsiyanomalar",
    tip: "Bir yilda bir nechta dasturga topshirish mumkin. Katalogdan CS/AI/Data dasturlarini tanlang." },
  { n: "DAAD (Germaniya)", r: "Yevropa", u: "https://www.daad.de/en/",
    cover: "Oylik stipendiya, sug'urta, yo'l puli. Davlat universitetlarida o'qish deyarli bepul.",
    when: "Dasturga qarab, ko'pincha avgust–noyabr",
    need: "Diplom, til sertifikati (ingliz yoki nemis), motivatsion xat",
    tip: "Grantsiz ham Germaniyada o'qish arzon — talaba sifatida yarim stavka ishlash mumkin." },
  { n: "Stipendium Hungaricum (Vengriya)", r: "Yevropa", u: "https://stipendiumhungaricum.hu",
    cover: "O'qish, oylik stipendiya, yotoqxona, sug'urta",
    when: "Odatda noyabr – yanvar o'rtasi",
    need: "Diplom, til sertifikati, motivatsion xat. O'zbekistonda vazirlik orqali nomzodlik kerak.",
    tip: "Raqobat boshqa grantlarga qaraganda pastroq — zaxira varianti sifatida yaxshi." },
  { n: "Italiya: DSU hududiy grantlari", r: "Yevropa", u: "https://www.universitaly.it",
    cover: "O'qish puli bekor qilinadi, yillik stipendiya, ba'zan yotoqxona va ovqat",
    when: "Universitetga qabul: qish–bahor; grant arizasi: yoz",
    need: "Oilaning daromadi haqidagi hujjatlar, universitetga qabul",
    tip: "Grant bahoga emas, oila daromadiga qarab beriladi. Polimi, Sapienza, Padova, Bolonya kuchli." },
  { n: "ETH Zurich Excellence Scholarship", r: "Yevropa", u: "https://ethz.ch/en/studies/financial/scholarships/excellencescholarship.html",
    cover: "O'qish va yashash xarajatlari",
    when: "Odatda noyabr–dekabr",
    need: "Juda yuqori GPA, tadqiqot taklifi",
    tip: "Dunyodagi eng kuchli CS universitetlaridan biri. Raqobat juda yuqori." },
  { n: "Fulbright Foreign Student Program", r: "Boshqalar", u: "https://uz.usembassy.gov",
    cover: "O'qish, yashash, aviachipta, sug'urta — to'liq",
    when: "O'zbekiston uchun odatda bahor–yoz (elchixona saytida e'lon qilinadi)",
    need: "Bakalavr diplomi, TOEFL/IELTS, insholar, tavsiyanomalar. O'qishdan so'ng 2 yil vatanga qaytish sharti.",
    tip: "Bitirgandan keyin topshiriladi. Jamoat ishlari va liderlik tajribasi katta rol o'ynaydi." },
  { n: "AQSh / Kanada universitetlari: assistentlik (TA/RA)", r: "Boshqalar", u: "https://csrankings.org",
    cover: "O'qish puli bekor qilinadi va oylik maosh (ayniqsa tezisli MS va PhD dasturlarida)",
    when: "Kuzgi qabul uchun: dekabr–fevral",
    need: "Yuqori GPA, tadqiqot tajribasi, kuchli tavsiyanomalar, ba'zan GRE",
    tip: "CS yo'nalishida bakalavrdan to'g'ridan-to'g'ri PhD ga topshirish mumkin — PhD deyarli doim to'liq moliyalashtiriladi." },
  { n: "Chevening (Buyuk Britaniya)", r: "Yevropa", u: "https://www.chevening.org",
    cover: "1 yillik magistratura: o'qish, yashash, aviachipta — to'liq",
    when: "Odatda avgust – noyabr boshi",
    need: "Kamida 2 yil (2800 soat) ish tajribasi, liderlik insholari, 2 yil vatanga qaytish sharti",
    tip: "Yarim stavka ish, amaliyot va ko'ngillilik ham ish tajribasiga kiradi — hozirdan hisobini yuriting." },
  { n: "Gates Cambridge / Knight-Hennessy (Stanford)", r: "Boshqalar", u: "https://www.gatescambridge.org",
    cover: "To'liq moliyalashtirish",
    when: "Odatda oktabr–dekabr",
    need: "A'lo akademik natijalar, liderlik, jamiyatga foyda keltirish maqsadi",
    tip: "Eng nufuzli grantlar. Knight-Hennessy: knight-hennessy.stanford.edu" },
  { n: "MEXT (Yaponiya hukumati granti)", r: "Yaponiya", u: "https://www.studyinjapan.go.jp/en/",
    cover: "O'qish, oylik stipendiya, aviachipta",
    when: "Elchixona orqali: odatda aprel–may",
    need: "Diplom, tadqiqot rejasi, yozma imtihon va suhbat",
    tip: "Avval tadqiqotchi talaba bo'lib boriladi, keyin magistraturaga o'tiladi." },
  { n: "Xitoy hukumati granti (CSC)", r: "Boshqalar", u: "https://www.campuschina.org",
    cover: "O'qish, yotoqxona, oylik stipendiya, sug'urta",
    when: "Odatda yanvar–aprel",
    need: "Diplom, o'qish rejasi, tavsiyanomalar; professor taklifnomasi ustunlik beradi",
    tip: "Tsinghua, Peking, Zhejiang, SJTU — CS bo'yicha dunyo reytingida yuqori. Inglizcha dasturlar bor." },
  { n: "Türkiye Bursları", r: "Boshqalar", u: "https://www.turkiyeburslari.gov.tr",
    cover: "O'qish, oylik stipendiya, yotoqxona, aviachipta, 1 yil turk tili kursi",
    when: "Odatda 10-yanvar – 20-fevral",
    need: "GPA 75%+, 30 yoshgacha (magistratura)",
    tip: "Ariza to'liq onlayn va bepul. ODTÜ, Boğaziçi, Bilkent kuchli." },
  { n: "KAUST (Saudiya Arabistoni)", r: "Boshqalar", u: "https://www.kaust.edu.sa/en/study",
    cover: "Barcha qabul qilinganlarga: o'qish, yuqori stipendiya, uy, sug'urta",
    when: "Yil davomida qabul, erta topshirgan ma'qul",
    need: "Yuqori GPA, IELTS/TOEFL, tavsiyanomalar, tadqiqotga qiziqish",
    tip: "Ariza bepul. Bakalavr talabalari uchun yozgi pullik tadqiqot amaliyoti (VSRP) ham bor." },
  { n: "\"El-yurt umidi\" jamg'armasi", r: "Boshqalar", u: "https://eyuf.uz",
    cover: "Dunyoning yetakchi universitetlarida magistratura: o'qish va yashash xarajatlari",
    when: "Yilda bir marta tanlov e'lon qilinadi (saytni kuzating)",
    need: "O'zbekiston fuqarosi, top universitetga qabul, til sertifikati; o'qishdan so'ng O'zbekistonda ishlab berish majburiyati",
    tip: "Avval universitetga qabul qilinib, keyin jamg'armaga topshiriladi." },
  { n: "Schwarzman Scholars (Tsinghua)", r: "Boshqalar", u: "https://www.schwarzmanscholars.org",
    cover: "1 yillik magistratura — to'liq moliyalashtirish",
    when: "Odatda aprel–sentabr",
    need: "Liderlik tajribasi, kuchli insholar, 18–28 yosh",
    tip: "Texnik emas, liderlik dasturi — lekin CS bitiruvchilari ham ko'p." }
];

function grantTimeline(G) {
  const prev = G ? `${G - 1} yil` : "Bitirishdan oldingi yil";
  const last = G ? `${G} yil` : "Bitirish yili";
  return [
    { when: `Hozir – ${prev} yozi`, what: "GPA ni maksimal ko'tarish. IELTS ga tayyorlanish. 2–3 ta kuchli loyiha. Professor bilan tadqiqotga qo'shilish. Ko'ngillilik va liderlik tajribasi yig'ish." },
    { when: `${prev} yoz`, what: "IELTS topshirish (maqsad 7.0). Davlat va universitetlar ro'yxatini tuzish (10–15 ta). Amaliyot o'tash. Tavsiyanoma yozadigan 2–3 ustozni aniqlash." },
    { when: `${prev} sentabr – dekabr (oxirgi kurs boshi)`, what: "Motivatsion xat va CV yozish. Erasmus Mundus, Chevening, DAAD, ETH, AQSh universitetlariga topshirish. Avstraliya RTP turiga topshirish. Koreya, Yaponiya va Avstraliyadagi professorlarga xat yozish." },
    { when: `${last} yanvar – aprel`, what: "Türkiye Bursları, Stipendium Hungaricum, GKS, MEXT (elchixona) ga topshirish. Suhbatlarga tayyorlanish." },
    { when: `${last} may – avgust`, what: "Natijalar, diplom olish, viza hujjatlari. Italiya DSU granti arizasi. \"El-yurt umidi\" tanlovini kuzatish." }
  ];
}

const GRANT_DOCS = [
  "Xalqaro pasport (muddati kamida 2 yil qolgan)",
  "Transkript (baholar ro'yxati) — inglizcha, universitet muhri bilan",
  "IELTS yoki TOEFL sertifikati",
  "CV / rezyume (1–2 sahifa, inglizcha)",
  "Motivatsion xat (har bir dastur uchun alohida moslashtirilgan)",
  "2–3 ta tavsiyanoma (professor yoki ish beruvchidan)",
  "Tadqiqot rejasi yoki o'qish rejasi (Koreya, Yaponiya, Xitoy uchun)",
  "Sertifikatlar: olimpiada, xakaton, kurslar, ko'ngillilik",
  "Diplom yoki bitirish haqida ma'lumotnoma (apostil bilan)"
];

const LINKEDIN_CHECK = [
  "Professional rasm (yorug' fon, yuz aniq ko'rinadi)",
  "Sarlavha (headline): shunchaki \"Student\" emas, yo'nalish va ko'nikmalar",
  "About bo'limi: 3–4 jumla — kimman, nima qila olaman, nima izlayapman",
  "Education: Inha University in Tashkent, yo'nalish, yillar, GPA (yuqori bo'lsa)",
  "Projects: har bir loyiha uchun tavsif va GitHub / jonli havola",
  "Skills: kamida 10 ta ko'nikma, eng muhim 3 tasi tepada",
  "Sertifikatlar: CS50, freeCodeCamp va boshqalar",
  "Profil manzilini qisqartirish: linkedin.com/in/ism-familiya",
  "\"Open to work\" ni yoqish (Internship, Junior, Remote)",
  "100+ aloqa: kursdoshlar, o'qituvchilar, bitiruvchilar, rekruterlar",
  "Haftada 1 ta post: o'rgangan narsa yoki tugatgan loyiha haqida",
  "Qiziqqan kompaniyalarni kuzatish va vakansiya ogohlantirishlarini yoqish"
];

const LINKEDIN_TEMPLATES = [
  { title: "Sarlavha (headline) namunalari", text:
"Computer Science Student at Inha University in Tashkent | Frontend Developer | React, TypeScript\n\nCS Undergraduate | Aspiring ML Engineer | Python, PyTorch | Open to Internships\n\nSoftware Engineering Student | Backend (Node.js, PostgreSQL) | Seeking Summer 2027 Internship" },
  { title: "About bo'limi namunasi", text:
"I am a third-year Computer Science student at Inha University in Tashkent with a strong interest in [web development / machine learning / mobile apps].\n\nI have built [number] projects, including [project name] — [one sentence about what it does and the result].\n\nTech stack: [Python, JavaScript, React, SQL, Git].\n\nI am currently looking for an internship or junior position where I can contribute to real products and grow as an engineer. Feel free to reach out: [email]." },
  { title: "Rekruterga xabar", text:
"Hi [Name],\n\nI am a third-year Computer Science student at Inha University in Tashkent. I saw the [position] opening at [company] and I am very interested.\n\nI have experience with [skills] and recently built [project] ([link]).\n\nCould you tell me more about the application process? I would be glad to share my CV.\n\nThank you for your time!\n[Your name]" },
  { title: "Bitiruvchi yoki muhandisga maslahat so'rab xabar", text:
"Hi [Name],\n\nI am a CS student at Inha University in Tashkent and I noticed you work as a [role] at [company]. I am hoping to follow a similar path.\n\nWould you be open to a 10–15 minute chat? I would love to hear how you got started and what you would recommend I focus on.\n\nThank you!\n[Your name]" },
  { title: "Professorga xat (magistratura / laboratoriya uchun)", text:
"Subject: Prospective MS student — interest in [research topic]\n\nDear Professor [Surname],\n\nMy name is [Name], and I am a final-year Computer Science student at Inha University in Tashkent (GPA [x]/4.5). I read your paper \"[paper title]\" and was particularly interested in [specific detail].\n\nI have worked on [related project or research], where I [what you did and the result]. I would like to pursue a Master's degree in your lab starting [semester, year].\n\nI have attached my CV and transcript. Would you be accepting new students for that term?\n\nThank you for your consideration.\n\nSincerely,\n[Name]" }
];
