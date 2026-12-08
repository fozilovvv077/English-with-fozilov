// --- BOSHLANG'ICH MA'LUMOTLAR (LOCALSTORAGE) ---
const DEFAULT_STUDENTS = [
    { id: 1, name: "Ali Valiyev", login: "ali", password: "123", totalScore: 180, completedTests: {} },
    { id: 2, name: "Madina Karimova", login: "madina", password: "123", totalScore: 250, completedTests: {} },
    { id: 3, name: "Sardor Toshmatov", login: "sardor", password: "123", totalScore: 90, completedTests: {} }
];

function getStudents() {
    const data = localStorage.getItem("ewf_students");
    if (!data) {
        localStorage.setItem("ewf_students", JSON.stringify(DEFAULT_STUDENTS));
        return DEFAULT_STUDENTS;
    }
    return JSON.parse(data);
}

function saveStudents(students) {
    localStorage.setItem("ewf_students", JSON.stringify(students));
}

let currentUser = null;
let selectedLevel = null;
let selectedTestNum = null;
let currentExamQuestions = [];

// --- DARAJALAR ---
const LEVELS = [
    { code: "A1", name: "Beginner", desc: "Boshlang‘ich daraja uchun asosiy grammatika va so‘zlar" },
    { code: "A2", name: "Elementary", desc: "Kundalik muloqot va sodda zamonlar" },
    { code: "B1", name: "Intermediate", desc: "O‘rta daraja, murakkabroq gap tuzilishi" },
    { code: "B2", name: "Upper-Intermediate", desc: "Erkin muloqot va akademik tushunchalar" },
    { code: "C1", name: "Advanced", desc: "Yuqori darajadagi professional ingliz tili" }
];

// --- KENGAYTIRILGAN SAVOLLAR BAZASI ---
const QUESTION_BANK = {
    A1: {
        grammar: [
            { q: "She ___ a student at English with Fozilov.", options: ["am", "is", "are", "be"], ans: 1 },
            { q: "They ___ from Uzbekistan.", options: ["is", "am", "are", "was"], ans: 2 },
            { q: "I ___ got two brothers.", options: ["has", "have", "am", "is"], ans: 1 },
            { q: "What ___ your name?", options: ["are", "am", "is", "do"], ans: 2 },
            { q: "He ___ to school every day.", options: ["go", "going", "goes", "gone"], ans: 2 },
            { q: "We ___ watching TV now.", options: ["is", "am", "are", "be"], ans: 2 },
            { q: "There ___ a book on the table.", options: ["are", "is", "were", "am"], ans: 1 },
            { q: "My father ___ a doctor.", options: ["are", "is", "am", "were"], ans: 1 },
            { q: "Do you ___ coffee?", options: ["likes", "liking", "like", "liked"], ans: 2 },
            { q: "She ___ not speak French.", options: ["do", "does", "is", "are"], ans: 1 },
            { q: "How old ___ you?", options: ["is", "am", "are", "have"], ans: 2 },
            { q: "These ___ my friends.", options: ["is", "am", "are", "was"], ans: 2 },
            { q: "I usually wake up ___ 7 o'clock.", options: ["in", "on", "at", "to"], ans: 2 },
            { q: "Give ___ the pen, please.", options: ["I", "my", "me", "mine"], ans: 2 },
            { q: "___ there any apples in the fridge?", options: ["Is", "Are", "Am", "Do"], ans: 1 }
        ],
        listening: [
            { audio: "Hello! My name is Fozilov and I am an English teacher in Tashkent.", q: "What is Fozilov's job?", options: ["Doctor", "English teacher", "Driver", "Engineer"], ans: 1 },
            { audio: "I wake up at seven o'clock every morning and drink a cup of tea.", q: "What time does the speaker wake up?", options: ["6:00", "8:00", "7:00", "9:00"], ans: 2 },
            { audio: "My favorite color is blue and I have a small white cat.", q: "What pet does the speaker have?", options: ["A dog", "A bird", "A white cat", "A fish"], ans: 2 },
            { audio: "Today is Monday. Tomorrow we have an English exam.", q: "When is the English exam?", options: ["Monday", "Tuesday", "Sunday", "Friday"], ans: 1 },
            { audio: "Sarah lives in a big house with her parents and two sisters.", q: "How many sisters does Sarah have?", options: ["One", "Two", "Three", "None"], ans: 1 },
            { audio: "I go to the library on Saturdays to read interesting books.", q: "Where does the speaker go on Saturdays?", options: ["To the park", "To the cinema", "To the library", "To the gym"], ans: 2 },
            { audio: "It is raining outside, so don't forget to take your umbrella.", q: "What is the weather like?", options: ["Sunny", "Snowy", "Raining", "Windy"], ans: 2 },
            { audio: "Tom likes playing football, but he doesn't like swimming.", q: "What sport does Tom like?", options: ["Swimming", "Tennis", "Football", "Basketball"], ans: 2 }
        ],
        writing: [
            { q: "Tarjima qiling (Ingliz tilida yozing): 'Men ingliz tilini yaxshi ko‘raman.'", keywords: ["love", "english", "like"] },
            { q: "O‘zingiz haqingizda 1 ta to‘liq gap yozing (Masalan: My name is... / I am ... years old).", keywords: ["my", "i", "am", "name", "is"] },
            { q: "Oilangiz haqida 1 ta oddiy gap yozing (Masalan: I have a big family).", keywords: ["family", "mother", "father", "brother", "sister", "have"] },
            { q: "Sevimli rangingiz yoki taomingiz haqida 1 ta gap yozing.", keywords: ["favorite", "like", "love", "color", "food", "is"] },
            { q: "Tarjima qiling: 'Mening uyim juda katta va chiroyli.'", keywords: ["house", "home", "big", "beautiful", "nice"] }
        ]
    },
    A2: {
        grammar: [
            { q: "Yesterday we ___ to Samarkand by train.", options: ["go", "went", "gone", "going"], ans: 1 },
            { q: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting", "interest"], ans: 1 },
            { q: "Have you ___ been to London?", options: ["ever", "never", "yet", "yesterday"], ans: 0 },
            { q: "She didn't ___ the homework last night.", options: ["finished", "finishing", "finish", "finishes"], ans: 2 },
            { q: "While I was sleeping, the phone ___.", options: ["ring", "rang", "rung", "ringing"], ans: 1 },
            { q: "Mount Everest is the ___ mountain in the world.", options: ["high", "higher", "highest", "most high"], ans: 2 },
            { q: "We ___ going to visit our grandparents tomorrow.", options: ["is", "am", "are", "was"], ans: 2 },
            { q: "How ___ money do you need?", options: ["many", "much", "few", "a lot"], ans: 1 },
            { q: "I have known him ___ five years.", options: ["since", "for", "from", "ago"], ans: 1 },
            { q: "You ___ smoke in the hospital.", options: ["mustn't", "don't have to", "should", "can"], ans: 0 },
            { q: "She sings very ___.", options: ["beautiful", "beautifully", "beauty", "more beautiful"], ans: 1 },
            { q: "Did you ___ the football match yesterday?", options: ["watched", "watch", "watching", "watches"], ans: 1 }
        ],
        listening: [
            { audio: "Last summer, our family visited Bukhara. The weather was very sunny and warm.", q: "How was the weather in Bukhara?", options: ["Cold and rainy", "Sunny and warm", "Snowy", "Windy"], ans: 1 },
            { audio: "Please buy two kilos of apples and one bottle of milk from the supermarket.", q: "How many apples should be bought?", options: ["One kilo", "Three kilos", "Two kilos", "Half a kilo"], ans: 2 },
            { audio: "The train to London leaves from platform number four at half past ten.", q: "Which platform does the train leave from?", options: ["Platform 2", "Platform 4", "Platform 10", "Platform 5"], ans: 1 },
            { audio: "John couldn't come to the party because he had a terrible headache.", q: "Why didn't John come to the party?", options: ["He was busy", "He had a headache", "He missed the bus", "He forgot"], ans: 1 },
            { audio: "Our new English course starts next Monday at three o'clock in the afternoon.", q: "When does the new course start?", options: ["Next Friday", "Next Monday", "Tomorrow morning", "This Sunday"], ans: 1 },
            { audio: "Emma is taller than her brother, but her father is the tallest in the family.", q: "Who is the tallest in the family?", options: ["Emma", "Her brother", "Her mother", "Her father"], ans: 3 }
        ],
        writing: [
            { q: "Kecha nima qilganingiz haqida 1 ta o‘tgan zamon (Past Simple) gap yozing.", keywords: ["yesterday", "went", "played", "studied", "watched", "did", "was", "were"] },
            { q: "Ingliz tilida 'Mening sevimli faslim bahor' jumlasini yozing.", keywords: ["favorite", "season", "spring"] },
            { q: "Dam olish kunlari nima qilishni yoqtirishingiz haqida 1 ta gap yozing.", keywords: ["weekend", "weekends", "like", "enjoy", "play", "read", "visit"] },
            { q: "Shahringiz yoki qishlog‘ingiz haqida 1 ta tavsiflovchi gap yozing.", keywords: ["city", "town", "village", "live", "beautiful", "clean", "modern"] }
        ]
    },
    B1: {
        grammar: [
            { q: "If it ___ tomorrow, we will cancel the picnic.", options: ["rained", "rains", "will rain", "raining"], ans: 1 },
            { q: "The letter ___ by the manager yesterday.", options: ["was signed", "signed", "is signed", "has signed"], ans: 0 },
            { q: "I have lived in this city ___ 2018.", options: ["for", "since", "from", "during"], ans: 1 },
            { q: "You ___ wear a seatbelt when driving; it's the law.", options: ["might", "must", "could", "would"], ans: 1 },
            { q: "She asked me where I ___ from.", options: ["am", "was", "were", "be"], ans: 1 },
            { q: "I enjoy ___ books in my free time.", options: ["read", "to read", "reading", "reads"], ans: 2 },
            { q: "He is the man ___ helped me carry my bags.", options: ["which", "who", "whose", "where"], ans: 1 },
            { q: "We ___ dinner when the lights went out.", options: ["were having", "had", "are having", "have"], ans: 0 },
            { q: "She hasn't finished her project ___.", options: ["already", "just", "yet", "ever"], ans: 2 },
            { q: "If I ___ you, I would accept that job offer.", options: ["am", "was", "were", "be"], ans: 2 },
            { q: "This bridge ___ built in 1995.", options: ["is", "was", "has", "were"], ans: 1 }
        ],
        listening: [
            { audio: "Learning a foreign language requires daily practice, patience, and listening to native speakers.", q: "What does learning a language require according to the speaker?", options: ["Only reading books", "Daily practice and patience", "Sleeping more", "Traveling abroad"], ans: 1 },
            { audio: "Due to heavy traffic on the main road, the morning meeting has been delayed by thirty minutes.", q: "Why was the meeting delayed?", options: ["The manager was ill", "Heavy traffic", "Power outage", "Bad weather"], ans: 1 },
            { audio: "Online education allows students to study from anywhere in the world at their own pace.", q: "What is the main advantage mentioned?", options: ["Free laptops", "Study from anywhere at own pace", "No exams", "Shorter courses"], ans: 1 },
            { audio: "Recycling plastic and paper is one of the easiest ways to protect our local environment.", q: "How can we protect the environment according to the audio?", options: ["By driving more", "By recycling plastic and paper", "By cutting trees", "By building factories"], ans: 1 },
            { audio: "Although the hotel was quite expensive, the view of the ocean from our balcony was unforgettable.", q: "What did the speaker like about the hotel?", options: ["The cheap price", "The ocean view", "The swimming pool", "The breakfast"], ans: 1 }
        ],
        writing: [
            { q: "Kelajakdagi maqsadingiz haqida kamida 6 ta so‘zdan iborat inglizcha gap yozing.", keywords: ["want", "will", "future", "become", "study", "goal", "plan", "to"] },
            { q: "Nima uchun ingliz tilini o‘rganish muhim? Qisqacha fikringizni ingliz tilida yozing.", keywords: ["because", "important", "english", "language", "world", "job", "travel"] },
            { q: "Sog‘lom turmush tarzi (sport yoki to‘g‘ri ovqatlanish) haqida 1-2 ta gap yozing.", keywords: ["health", "healthy", "sport", "exercise", "food", "water", "good"] },
            { q: "Kitob o‘qishning foydalari haqida ingliz tilida qisqa fikr yozing.", keywords: ["reading", "books", "knowledge", "mind", "learn", "helps", "useful"] }
        ]
    },
    B2: {
        grammar: [
            { q: "If I ___ known about the traffic, I would have left earlier.", options: ["have", "had", "would", "was"], ans: 1 },
            { q: "By next year, she ___ her university degree.", options: ["will complete", "will have completed", "completes", "completed"], ans: 1 },
            { q: "Not only ___ late, but he also forgot his presentation.", options: ["he was", "was he", "he is", "did he"], ans: 1 },
            { q: "I wish I ___ speak five languages fluently.", options: ["can", "could", "will", "may"], ans: 1 },
            { q: "The project, ___ was launched last month, is already profitable.", options: ["who", "where", "which", "what"], ans: 2 },
            { q: "She suggested ___ a short break before continuing the meeting.", options: ["to take", "taking", "take", "took"], ans: 1 },
            { q: "He denied ___ any confidential information to competitors.", options: ["to give", "giving", "give", "gave"], ans: 1 },
            { q: "No sooner ___ arrived at the station than the train left.", options: ["we had", "had we", "we have", "did we"], ans: 1 },
            { q: "You had better ___ now if you don't want to miss the flight.", options: ["leaving", "to leave", "leave", "left"], ans: 2 },
            { q: "Despite ___ very tired, she finished writing the report.", options: ["she was", "being", "of being", "to be"], ans: 1 }
        ],
        listening: [
            { audio: "Artificial intelligence is rapidly transforming industries, yet human creativity remains irreplaceable.", q: "What remains irreplaceable according to the audio?", options: ["Data entry", "Human creativity", "Factory machines", "Old software"], ans: 1 },
            { audio: "Despite facing numerous financial setbacks, the startup eventually became a market leader.", q: "How did the startup perform eventually?", options: ["It went bankrupt", "It became a market leader", "It stayed small", "It was closed"], ans: 1 },
            { audio: "Researchers emphasize that consistent sleep schedules significantly improve cognitive performance.", q: "What improves cognitive performance?", options: ["Drinking coffee", "Consistent sleep schedules", "Working late", "Skipping meals"], ans: 1 },
            { audio: "Effective time management is not about doing more things, but about prioritizing what truly matters.", q: "What is effective time management about?", options: ["Working 15 hours a day", "Prioritizing what truly matters", "Doing everything at once", "Avoiding deadlines"], ans: 1 },
            { audio: "Renewable energy sources like solar and wind are becoming increasingly cost-effective worldwide.", q: "What is happening to renewable energy sources?", options: ["They are disappearing", "They are becoming more cost-effective", "They are banned", "They are too expensive to use"], ans: 1 }
        ],
        writing: [
            { q: "Texnologiyalarning ta'limga ta'siri haqida 1-2 ta akademik gap yozing.", keywords: ["technology", "education", "students", "learning", "modern", "access", "improve"] },
            { q: "'Although' yoki 'However' bog‘lovchisidan foydalanib murakkab gap tuzing.", keywords: ["although", "however"] },
            { q: "Masofaviy ish (remote work) ning afzalliklari haqida 1-2 ta gap yozing.", keywords: ["remote", "work", "home", "flexible", "time", "save", "productivity"] }
        ]
    },
    C1: {
        grammar: [
            { q: "Had it not been for your timely intervention, the deal ___.", options: ["would collapse", "would have collapsed", "will collapse", "collapsed"], ans: 1 },
            { q: "Scarcely ___ the room when the phone started ringing.", options: ["had she entered", "she had entered", "she entered", "did she entered"], ans: 0 },
            { q: "It is imperative that every candidate ___ on time.", options: ["arrives", "arrive", "arrived", "will arrive"], ans: 1 },
            { q: "The CEO's speech was ___ ambiguous, leaving investors uncertain.", options: ["deliberately", "deliberate", "deliberation", "deliberating"], ans: 0 },
            { q: "Seldom ___ such a compelling argument in a debate.", options: ["I have heard", "have I heard", "I heard", "heard I"], ans: 1 },
            { q: "Were the government ___ taxes, consumer spending would likely rise.", options: ["reduce", "to reduce", "reducing", "reduced"], ans: 1 },
            { q: "Little ___ that this small discovery would revolutionize medicine.", options: ["they knew", "did they know", "they did know", "known they"], ans: 1 },
            { q: "The report is believed ___ leaked by an insider.", options: ["to have been", "having been", "to be", "was"], ans: 0 },
            { q: "Under no circumstances ___ this password be shared with third parties.", options: ["should", "it should", "you should", "mustn't"], ans: 0 },
            { q: "She spoke with such eloquence ___ the entire audience was captivated.", options: ["so", "that", "as", "which"], ans: 1 }
        ],
        listening: [
            { audio: "Economic resilience depends not merely on resource abundance, but on institutional adaptability and innovation.", q: "What does economic resilience depend on?", options: ["Natural resources only", "Institutional adaptability and innovation", "Population size", "Strict isolation"], ans: 1 },
            { audio: "The phenomenon of cognitive dissonance occurs when individuals hold two contradictory beliefs simultaneously.", q: "When does cognitive dissonance occur?", options: ["During deep sleep", "Holding two contradictory beliefs", "While learning math", "When agreeing with others"], ans: 1 },
            { audio: "Sustainable urban planning seeks to mitigate environmental degradation while fostering social equity.", q: "What is the goal of sustainable urban planning?", options: ["Building taller skyscrapers", "Mitigating environmental degradation and fostering equity", "Increasing car traffic", "Reducing public parks"], ans: 1 },
            { audio: "Critical thinking entails evaluating evidence objectively rather than succumbing to confirmation bias.", q: "What does critical thinking entail?", options: ["Accepting all opinions", "Evaluating evidence objectively", "Following the majority", "Ignoring counterarguments"], ans: 1 },
            { audio: "Linguistic relativity suggests that the structure of a language subtly shapes its speakers' perception of reality.", q: "What does linguistic relativity suggest?", options: ["All languages are identical", "Language structure shapes perception of reality", "Grammar is unnecessary", "Translation is impossible"], ans: 1 }
        ],
        writing: [
            { q: "Globallashuvning madaniyatga ta'siri haqida yuqori darajadagi (C1) fikr bildiring.", keywords: ["globalization", "culture", "cultural", "society", "diversity", "identity", "impact"] },
            { q: "Inversiya (masalan: 'Not only...', 'Never have I...') ishlatib 1 ta gap yozing.", keywords: ["not only", "never", "seldom", "rarely", "had"] },
            { q: "Sun'iy intellekt va axloqiy me'yorlar (AI ethics) haqida akademik gap yozing.", keywords: ["artificial", "intelligence", "ethics", "ethical", "regulation", "human", "society"] }
        ]
    }
};

// --- MASSIVNI TASODIFIY ARALASHTIRISH FUNKSIYASI (FISHER-YATES SHUFFLE) ---
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Variantlarni ham aralashtirib, to'g'ri javob indeksini yangilash
function shuffleQuestionOptions(questionObj) {
    const correctOptionText = questionObj.options[questionObj.ans];
    const shuffledOptions = shuffleArray(questionObj.options);
    const newAnsIndex = shuffledOptions.indexOf(correctOptionText);
    return {
        ...questionObj,
        options: shuffledOptions,
        ans: newAnsIndex
    };
}

// Har safar har xil savollar to'plamini tuzish
function generateExamQuestions(level, testNum) {
    const bank = QUESTION_BANK[level];
    const questions = [];

    // 1-5: Grammar (bazadan tasodifiy 5 tasini oladi va variantlarini aralashtiradi)
    const selectedGrammar = shuffleArray(bank.grammar).slice(0, 5);
    selectedGrammar.forEach((rawItem, idx) => {
        const item = shuffleQuestionOptions(rawItem);
        questions.push({
            num: idx + 1,
            type: "grammar",
            q: item.q,
            options: item.options,
            ans: item.ans
        });
    });

    // 6-8: Listening (bazadan tasodifiy 3 tasini oladi va variantlarini aralashtiradi)
    const selectedListening = shuffleArray(bank.listening).slice(0, 3);
    selectedListening.forEach((rawItem, idx) => {
        const item = shuffleQuestionOptions(rawItem);
        questions.push({
            num: idx + 6,
            type: "listening",
            audio: item.audio,
            q: item.q,
            options: item.options,
            ans: item.ans
        });
    });

    // 9-10: Writing (bazadan tasodifiy 2 tasini oladi)
    const selectedWriting = shuffleArray(bank.writing).slice(0, 2);
    selectedWriting.forEach((item, idx) => {
        questions.push({
            num: idx + 9,
            type: "writing",
            q: item.q,
            keywords: item.keywords
        });
    });

    return questions;
}

// --- OVOZLI O'QISH (WEB SPEECH API - LISTENING UCHUN) ---
function playAudioText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.92;
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Brauzeringiz ovozli o‘qishni qo‘llab-quvvatlamaydi. Matn: " + text);
    }
}

// --- LOGIN VA LOGOUT ---
document.getElementById("student-login-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const loginVal = document.getElementById("login-username").value.trim();
    const passVal = document.getElementById("login-password").value.trim();
    const students = getStudents();

    const found = students.find(s => s.login === loginVal && s.password === passVal);
    if (found) {
        currentUser = found;
        document.getElementById("login-error").textContent = "";
        openMainApp();
    } else {
        document.getElementById("login-error").textContent = "Login yoki parol noto‘g‘ri!";
    }
});

document.getElementById("logout-btn").addEventListener("click", () => {
    currentUser = null;
    document.getElementById("main-app").classList.remove("active");
    document.getElementById("login-screen").classList.add("active");
    document.getElementById("student-login-form").reset();
});

function openMainApp() {
    document.getElementById("login-screen").classList.remove("active");
    document.getElementById("main-app").classList.add("active");
    updateHeaderUser();
    renderLevels();
    renderLeaderboard();
}

function updateHeaderUser() {
    const students = getStudents();
    currentUser = students.find(s => s.id === currentUser.id) || currentUser;
    document.getElementById("current-user-name").textContent = currentUser.name;
    document.getElementById("current-user-score").textContent = `${currentUser.totalScore} ball`;
}

// --- TABLAR NAVIGATSIYASI ---
document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const target = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-content").forEach(tc => tc.classList.remove("active"));
        document.getElementById(target).classList.add("active");

        if (target === "leaderboard-tab") renderLeaderboard();
    });
});

// --- DARAJALAR VA TESTLARNI CHIZISH ---
function renderLevels() {
    showLevelView("levels-view");
    const grid = document.getElementById("levels-grid");
    grid.innerHTML = "";

    LEVELS.forEach(lvl => {
        const card = document.createElement("div");
        card.className = "level-card animate-pop";
        card.innerHTML = `
            <div class="level-badge">${lvl.code}</div>
            <h3>${lvl.name}</h3>
            <p>${lvl.desc}</p>
            <div style="margin-top:14px; font-size:0.8rem; color:#67e8f9;">10 ta imtihon testi →</div>
        `;
        card.onclick = () => openLevelTests(lvl.code);
        grid.appendChild(card);
    });
}

function openLevelTests(levelCode) {
    selectedLevel = levelCode;
    showLevelView("tests-list-view");
    document.getElementById("selected-level-title").textContent = `${levelCode} Daraja — 10 ta Imtihon Testi`;

    const grid = document.getElementById("tests-grid");
    grid.innerHTML = "";

    for (let i = 1; i <= 10; i++) {
        const testKey = `${levelCode}_${i}`;
        const prevScore = currentUser.completedTests ? currentUser.completedTests[testKey] : undefined;

        let statusBadge = `<span class="test-status status-new">Ishlanmagan</span>`;
        if (prevScore !== undefined) {
            statusBadge = prevScore >= 60 
                ? `<span class="test-status status-passed">O‘tgan: ${prevScore} ball</span>`
                : `<span class="test-status status-failed">Yiqilgan: ${prevScore} ball</span>`;
        }

        const card = document.createElement("div");
        card.className = "test-item-card animate-pop";
        card.innerHTML = `
            <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <strong>Imtihon #${i}</strong>
                    ${statusBadge}
                </div>
                <small style="color:#94a3b8;">1-5 Grammar | 6-8 Listening | 9-10 Writing</small>
            </div>
            <button class="btn btn-primary btn-sm w-100">Testni boshlash</button>
        `;
        card.querySelector("button").onclick = () => startExam(levelCode, i);
        grid.appendChild(card);
    }
}

document.getElementById("back-to-levels").onclick = renderLevels;

function showLevelView(viewId) {
    ["levels-view", "tests-list-view", "exam-view", "result-view"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });
    document.getElementById(viewId).classList.remove("hidden");
}

// --- IMTIHON JARAYONI ---
function startExam(levelCode, testNum) {
    selectedTestNum = testNum;
    currentExamQuestions = generateExamQuestions(levelCode, testNum);
    showLevelView("exam-view");
    document.getElementById("exam-title").textContent = `${levelCode} Daraja — Imtihon #${testNum}`;

    const container = document.getElementById("questions-container");
    container.innerHTML = "";

    currentExamQuestions.forEach((item, idx) => {
        const block = document.createElement("div");
        block.className = "question-block";

        let tagHtml = "";
        let extraHtml = "";
        let answerAreaHtml = "";

        if (item.type === "grammar") {
            tagHtml = `<span class="q-tag tag-grammar">${item.num}-savol • Grammar (10 ball)</span>`;
        } else if (item.type === "listening") {
            tagHtml = `<span class="q-tag tag-listening">${item.num}-savol • Listening (10 ball)</span>`;
            extraHtml = `<div><button type="button" class="audio-btn" onclick="playAudioText('${item.audio.replace(/'/g, "\\'")}')">🔊 Audioni tinglash</button></div>`;
        } else {
            tagHtml = `<span class="q-tag tag-writing">${item.num}-savol • Writing (10 ball)</span>`;
        }

        if (item.type === "grammar" || item.type === "listening") {
            answerAreaHtml = `<div class="options-list">` + item.options.map((opt, oIdx) => `
                <label class="option-label">
                    <input type="radio" name="q_${idx}" value="${oIdx}">
                    <span>${opt}</span>
                </label>
            `).join("") + `</div>`;
        } else {
            answerAreaHtml = `
                <textarea class="writing-input" id="writing_${idx}" rows="3" placeholder="Javobingizni ingliz tilida yozing..."></textarea>
            `;
        }

        block.innerHTML = `
            ${tagHtml}
            ${extraHtml}
            <div class="q-text">${item.q}</div>
            ${answerAreaHtml}
        `;
        container.appendChild(block);
    });
}

document.getElementById("quit-exam-btn").onclick = () => openLevelTests(selectedLevel);

// --- IMTIHONNI TEKSHIRISH VA BALL HISOBLASH ---
document.getElementById("submit-exam-btn").onclick = function() {
    let score = 0;
    let detailsHtml = "";

    currentExamQuestions.forEach((item, idx) => {
        let isCorrect = false;

        if (item.type === "grammar" || item.type === "listening") {
            const chosen = document.querySelector(`input[name="q_${idx}"]:checked`);
            if (chosen && parseInt(chosen.value) === item.ans) {
                isCorrect = true;
            }
        } else {
            const text = document.getElementById(`writing_${idx}`).value.trim().toLowerCase();
            const wordCount = text.split(/\s+/).filter(Boolean).length;
            const hasKeyword = item.keywords.some(kw => text.includes(kw));
            if (wordCount >= 2 && hasKeyword) {
                isCorrect = true;
            }
        }

        if (isCorrect) {
            score += 10;
            detailsHtml += `<div class="detail-row" style="color:#34d399;">✅ ${item.num}-savol (${item.type}): To‘g‘ri (+10 ball)</div>`;
        } else {
            detailsHtml += `<div class="detail-row" style="color:#f87171;">❌ ${item.num}-savol (${item.type}): Noto‘g‘ri (0 ball)</div>`;
        }
    });

    const students = getStudents();
    const sIndex = students.findIndex(s => s.id === currentUser.id);
    if (sIndex !== -1) {
        if (!students[sIndex].completedTests) students[sIndex].completedTests = {};
        const testKey = `${selectedLevel}_${selectedTestNum}`;
        const oldScore = students[sIndex].completedTests[testKey] || 0;

        if (score > oldScore) {
            students[sIndex].totalScore += (score - oldScore);
            students[sIndex].completedTests[testKey] = score;
        } else if (students[sIndex].completedTests[testKey] === undefined) {
            students[sIndex].completedTests[testKey] = score;
        }
        saveStudents(students);
        updateHeaderUser();
    }

    showLevelView("result-view");
    const passed = score >= 60;
    document.getElementById("result-icon").textContent = passed ? "🎉" : "😔";
    document.getElementById("result-status").textContent = passed ? "Tabriklaymiz! Imtihondan o‘tdingiz!" : "Afsuski, imtihondan yiqildingiz!";
    document.getElementById("result-status").style.color = passed ? "#34d399" : "#f87171";
    document.getElementById("result-score").textContent = score;
    document.getElementById("result-message").textContent = passed 
        ? "Siz 60 balldan yuqori natija ko‘rsatdingiz. Ballaringiz reytingga qo‘shildi!" 
        : "O‘tish bali kamida 60 ball. Qayta urinib ko‘ring!";
    document.getElementById("result-details").innerHTML = detailsHtml;
};

document.getElementById("finish-result-btn").onclick = () => openLevelTests(selectedLevel);

// --- REYTING (O'RINLAR) ---
function renderLeaderboard() {
    const students = getStudents().sort((a, b) => b.totalScore - a.totalScore);
    const tbody = document.getElementById("leaderboard-body");
    tbody.innerHTML = "";

    students.forEach((st, index) => {
        const rank = index + 1;
        let rankBadge = `${rank}-o‘rin`;
        let rowClass = "";
        if (rank === 1) { rankBadge = "🥇 1-o‘rin"; rowClass = "rank-1"; }
        else if (rank === 2) { rankBadge = "🥈 2-o‘rin"; rowClass = "rank-2"; }
        else if (rank === 3) { rankBadge = "🥉 3-o‘rin"; rowClass = "rank-3"; }

        const testsCount = st.completedTests ? Object.keys(st.completedTests).length : 0;

        const tr = document.createElement("tr");
        tr.className = rowClass;
        tr.innerHTML = `
            <td>${rankBadge}</td>
            <td>${st.name}</td>
            <td>@${st.login}</td>
            <td>${testsCount} ta</td>
            <td><strong>${st.totalScore} ball</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

// --- YASHIRIN ADMIN PANEL (LOGOTIPGA 2 MARTA BOSGANDA) ---
["login-logo", "main-logo"].forEach(id => {
    document.getElementById(id).addEventListener("dblclick", () => {
        document.getElementById("admin-login-modal").classList.add("active");
    });
});

document.getElementById("close-admin-login").onclick = () => {
    document.getElementById("admin-login-modal").classList.remove("active");
};

document.getElementById("admin-login-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const u = document.getElementById("admin-user").value.trim();
    const p = document.getElementById("admin-pass").value.trim();

    if (u === "fozilov" && p === "123") {
        document.getElementById("admin-login-error").textContent = "";
        document.getElementById("admin-login-modal").classList.remove("active");
        document.getElementById("admin-panel-modal").classList.add("active");
        document.getElementById("admin-login-form").reset();
        renderAdminStudents();
    } else {
        document.getElementById("admin-login-error").textContent = "Admin login yoki parol xato!";
    }
});

document.getElementById("close-admin-panel").onclick = () => {
    document.getElementById("admin-panel-modal").classList.remove("active");
};

document.getElementById("create-student-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("new-student-name").value.trim();
    const login = document.getElementById("new-student-login").value.trim();
    const password = document.getElementById("new-student-pass").value.trim();

    const students = getStudents();
    if (students.some(s => s.login === login)) {
        alert("Bu login allaqachon band! Boshqa login tanlang.");
        return;
    }

    students.push({
        id: Date.now(),
        name,
        login,
        password,
        totalScore: 0,
        completedTests: {}
    });

    saveStudents(students);
    renderAdminStudents();
    renderLeaderboard();
    this.reset();

    const msg = document.getElementById("admin-msg");
    msg.textContent = `✅ "${name}" muvaffaqiyatli yaratildi!`;
    setTimeout(() => msg.textContent = "", 3000);
});

function renderAdminStudents() {
    const students = getStudents();
    const tbody = document.getElementById("admin-students-list");
    tbody.innerHTML = "";

    students.forEach(st => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${st.name}</td>
            <td>${st.login}</td>
            <td>${st.password}</td>
            <td>${st.totalScore}</td>
            <td><button class="btn-danger" onclick="deleteStudent(${st.id})">O‘chirish</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function deleteStudent(id) {
    if (!confirm("Rostdan ham bu o‘quvchini o‘chirmoqchimisiz?")) return;
    let students = getStudents().filter(s => s.id !== id);
    saveStudents(students);
    renderAdminStudents();
    renderLeaderboard();
}