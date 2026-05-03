// Banca de întrebări (30 de întrebări)
const questionBank = [
    { question: "Cine a câștigat prima Cupă Mondială în 1930?", answers: ["Brazilia", "Uruguay", "Argentina", "Italia"], correct: 1 },
    { question: "Care jucător deține recordul pentru cele mai multe Baloane de Aur?", answers: ["C. Ronaldo", "Pele", "Lionel Messi", "Cruyff"], correct: 2 },
    { question: "În ce an a câștigat Steaua București Cupa Campionilor Europeni?", answers: ["1984", "1986", "1989", "1990"], correct: 1 },
    { question: "Ce echipă are cele mai multe trofee UEFA Champions League?", answers: ["AC Milan", "Barcelona", "Real Madrid", "Bayern"], correct: 2 },
    { question: "Câte goluri a marcat Messi în anul său record (2012)?", answers: ["85", "91", "73", "95"], correct: 1 },
    { question: "Cine este cel mai bun marcator din istoria Cupelor Mondiale?", answers: ["Miroslav Klose", "Ronaldo Nazario", "Gerd Muller", "Just Fontaine"], correct: 0 },
    { question: "În ce an a avut loc 'Tragedia de pe Heysel'?", answers: ["1982", "1985", "1989", "1994"], correct: 1 },
    { question: "Care este singura țară care a participat la toate edițiile Cupei Mondiale?", answers: ["Germania", "Italia", "Argentina", "Brazilia"], correct: 3 },
    { question: "Cine a antrenat România la World Cup 1994?", answers: ["Emeric Ienei", "Anghel Iordănescu", "Gică Hagi", "Mircea Lucescu"], correct: 1 },
    { question: "Ce jucător este supranumit 'Regele'?", answers: ["Maradona", "Eusebio", "Pele", "Cruyff"], correct: 2 },
    { question: "Câte minute durează oficial o repriză de fotbal?", answers: ["40", "50", "45", "35"], correct: 2 },
    { question: "Ce stadion este cunoscut drept 'Templul Fotbalului'?", answers: ["Old Trafford", "Wembley", "Maracana", "Camp Nou"], correct: 1 },
    { question: "În ce oraș s-a jucat finala UCL câștigată de Steaua în '86?", answers: ["Barcelona", "Madrid", "Sevilla", "Valencia"], correct: 2 },
    { question: "Câte echipe participau la turneul final Euro 2024?", answers: ["16", "24", "32", "20"], correct: 1 },
    { question: "Cine a câștigat Euro 2004 (marea surpriză)?", answers: ["Portugalia", "Cehia", "Grecia", "Olanda"], correct: 2 },
    { question: "Ce jucător român a fost supranumit 'Maradona din Carpați'?", answers: ["Ilie Balaci", "Gheorghe Hagi", "Nicolae Dobrin", "Marius Lăcătuș"], correct: 1 },
    { question: "Cine deține recordul pentru cele mai multe goluri în Champions League?", answers: ["Messi", "Lewandowski", "C. Ronaldo", "Benzema"], correct: 2 },
    { question: "Ce națională este supranumită 'La Furia Roja'?", answers: ["Portugalia", "Spania", "Belgia", "Chile"], correct: 1 },
    { question: "Câte Cupe Mondiale a câștigat Pelé?", answers: ["1", "2", "3", "4"], correct: 2 },
    { question: "Unde s-a inventat fotbalul modern?", answers: ["Franța", "Italia", "Anglia", "Brazilia"], correct: 2 },
    { question: "Care este distanța de la punctul de var la poartă (penalty)?", answers: ["9 metri", "11 metri", "10 metri", "12 metri"], correct: 1 },
    { question: "Ce echipă a câștigat Premier League fără nicio înfrângere în 2004?", answers: ["Man. United", "Chelsea", "Liverpool", "Arsenal"], correct: 3 },
    { question: "Câte Baloane de Aur a câștigat Cristiano Ronaldo?", answers: ["3", "4", "5", "6"], correct: 2 },
    { question: "Cine a marcat golul victoriei Germaniei în finala CM 2014?", answers: ["Muller", "Gotze", "Klose", "Ozil"], correct: 1 },
    { question: "Ce club este supranumit 'Bătrâna Doamnă'?", answers: ["AC Milan", "Juventus", "AS Roma", "Lazio"], correct: 1 },
    { question: "Ce tehnologie ajută la verificarea golurilor dubioase?", answers: ["VAR", "Hawk-Eye", "Goal-Line Technology", "GPS"], correct: 2 },
    { question: "Care este cel mai mare stadion din Europa?", answers: ["Santiago Bernabeu", "Wembley", "Camp Nou", "San Siro"], correct: 2 },
    { question: "Cine a câștigat Balonul de Aur în 2023?", answers: ["Haaland", "Mbappe", "Messi", "Rodri"], correct: 2 },
    { question: "Ce națională are porecla 'Squadra Azzurra'?", answers: ["Franța", "Italia", "Grecia", "Argentina"], correct: 1 },
    { question: "Câte schimbări sunt permise în timpul regulamentar (standard actual)?", answers: ["3", "4", "5", "6"], correct: 2 }
];

let selectedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// Elementele DOM
const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const progressText = document.getElementById("progress");
const questionArea = document.getElementById("question-area");
const resultArea = document.getElementById("result-area");

function initQuiz() {
    // 1. Amestecăm banca de întrebări
    const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
    // 2. Alegem primele 10 întrebări din cele amestecate (ca să nu fie prea lung)
    selectedQuestions = shuffled.slice(0, 10);
    
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

function loadQuestion() {
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    progressText.innerText = `Întrebarea ${currentQuestionIndex + 1} din ${selectedQuestions.length}`;
    
    answerButtons.innerHTML = "";
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerText = answer;
        button.classList.add("answer-btn");
        button.onclick = () => checkAnswer(index);
        answerButtons.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (selectedIndex === selectedQuestions[currentQuestionIndex].correct) {
        score++;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < selectedQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    questionArea.classList.add("hidden");
    resultArea.classList.remove("hidden");
    document.getElementById("score-val").innerText = score;
    document.getElementById("total-val").innerText = selectedQuestions.length;
}

// Pornim quiz-ul
initQuiz();