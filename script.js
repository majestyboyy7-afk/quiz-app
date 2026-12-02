const questions = [
    {
        question: 'What does the "H" in HTML stand for?',
        answers: [
            { text: "A. Home", correct: false },
            { text: "B. Hyper", correct: true },
            { text: "C. Highlight", correct: false },
            { text: "D. High", correct: false }
        ]
    },

    {
        question: "2**5 in programming means?",
        answers: [
            { text: "A. 2 x 5", correct: false },
            { text: "B. 2 >= 5", correct: false },
            { text: "C. 2^5", correct: true },
            { text: "D. 2 / 5", correct: false }
        ]
    },

    {
        question: "CSS is used for...?",
        answers: [
            { text: "A. Styling", correct: true },
            { text: "B. Inserting image", correct: false },
            { text: "C. All of the above", correct: false },
            { text: "D. None of the above", correct: false }
        ]
    },

    {
        question: "Which language makes a website interactive?",
        answers: [
            { text: "CSS", correct: false },
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: true },
            { text: "SQL", correct: false }
        ]
    },

    {
        question: "Which symbol is used for strict equality in JavaScript?",
        answers: [
            { text: "=", correct: false },
            { text: "==", correct: false },
            { text: "===", correct: true },
            { text: "!=", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

// Display question
function showQuestion() {

    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.textContent =
        `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);

    });
}

// Reset previous answers
function resetState() {

    nextButton.style.display = "none";

    answerButtons.innerHTML = "";

}

// Select answer
function selectAnswer(e) {

    const selectedButton = e.target;

    const correct = selectedButton.dataset.correct === "true";

    if (correct) {
        selectedButton.classList.add("correct");
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(button => {

        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;

    });

    nextButton.style.display = "block";

}

// Next question
function showNextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

}

// Display final score
function showResult() {

    quiz.classList.add("hidden");
    result.classList.remove("hidden");

    scoreElement.textContent =
        `You scored ${score} out of ${questions.length}`;

}

// Restart quiz
function restartQuiz() {

    currentQuestionIndex = 0;
    score = 0;

    result.classList.add("hidden");
    quiz.classList.remove("hidden");

    showQuestion();

}

// Next button event
nextButton.addEventListener("click", showNextQuestion);

// Start quiz
showQuestion();