

const questions = [
    {
        question: 'Какой язык отвечает за стили сайта?',
        answers: ['HTML', 'CSS', 'JavaScript', 'Python'],
        correct: 1
    },
    {
        question: 'С какого индекса начинается массив?',
        answers: ['1', '2', '0', '-1'],
        correct: 2
    },
    {
        question: 'Какой тег является заголовком?',
        answers: ['<p>', '<h1>', '<a>', '<li>'],
        correct: 1
    },
    {
        question: "Какой метод добавляет элемент в конец массива?",
        answers: ["pop()", "push()", "shift()", "slice()"],
        correct: 1
    },
    {
        question: "Как объявить переменную, которую нельзя переназначить?",
        answers: ["let", "var", "const", "function"],
        correct: 2
    },
];



const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const resultScreen = document.querySelector("#result-screen");
const startBtn = document.querySelector("#start-btn");
const questionElement = document.querySelector("#question");
const answersElement = document.querySelector("#answers");
const questionNumber = document.querySelector("#question-number");
const scoreElement = document.querySelector("#score");
const timerElement = document.querySelector("#timer");
const messageElement = document.querySelector("#message");
const finalScore = document.querySelector("#final-score");
const percent = document.querySelector("#percent");
const totalTime = document.querySelector("#total-time");
const restartBtn = document.querySelector("#restart-btn");

let currentQuestion = 0;
let score = 0;
let time = 10;
let timer;
let startTime;

function startGame() {
    clearInterval(timer);
    currentQuestion = 0;
    score = 0;
    startTime = Date.now();
    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}


function showQuestion() {
    const current = questions[currentQuestion];
    questionElement.textContent = current.question;
    questionNumber.textContent = currentQuestion + 1;
    scoreElement.textContent = score;
    answersElement.innerHTML = "";
    messageElement.textContent = "";
    time = 10;
    timerElement.textContent = time;

    for (let i = 0; i < current.answers.length; i++) {
        const button = document.createElement("button");
        button.textContent = current.answers[i];
        button.addEventListener("click", function() {
            checkAnswer(i, button);
        });
        answersElement.append(button);
    }
    startTimer();
}


function checkAnswer(answer, button) {
    clearInterval(timer);
    const current = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll("button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }
    if (answer === current.correct) {
        score++;
        button.classList.add("correct");
        messageElement.textContent = "Правильный ответ!";
    } else {
        button.classList.add("wrong");
        messageElement.textContent = "Неправильный ответ!";
    }
    scoreElement.textContent = score;
    setTimeout(nextQuestion, 1000);
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

function startTimer() {
    timer = setInterval(function() {
        time--;
        timerElement.textContent = time;

        if (time === 0) {
            clearInterval(timer);
            messageElement.textContent = "Время вышло!";
            const buttons = answersElement.querySelectorAll("button");

            for (let i = 0; i < buttons.length; i++) {
                buttons[i].disabled = true;
            }
            setTimeout(nextQuestion, 1000);
        }
    }, 1000);
}


function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timer);
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");
    let result = Math.round(score / questions.length * 100);
    finalScore.textContent = score + " / " + questions.length;
    percent.textContent = result;
    let endTime = Date.now();
    let total = Math.round((endTime - startTime) / 1000);
    totalTime.textContent = total;
}



