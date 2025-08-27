const questions = [
  {
    question: "What is GitHub?",
    options: [
      "A programming language",
      "A code hosting platform for version control",
      "An operating system",
      "A database system"
    ],
    answer: 1
  },
  {
    question: "Which command initializes a new Git repository?",
    options: ["git start", "git init", "git create", "git new"],
    answer: 1
  },
  {
    question: "Which command stages changes for commit?",
    options: ["git add", "git commit", "git push", "git status"],
    answer: 0
  },
  {
    question: "Which file is used to ignore files in Git?",
    options: [".gitconfig", "gitignore.txt", ".gitignore", "ignore.git"],
    answer: 2
  },
  {
    question: "Which command uploads local commits to GitHub?",
    options: ["git push", "git upload", "git send", "git commit"],
    answer: 0
  }
];

let currentQuestionIndex = 0;
let score = 0;
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("result");

function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;
  optionsElement.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add("option");
    button.addEventListener("click", () => selectAnswer(index));
    optionsElement.appendChild(button);
  });

  nextButton.style.display = "none";
}

function selectAnswer(selectedIndex) {
  const currentQuestion = questions[currentQuestionIndex];
  const options = document.querySelectorAll(".option");
  if (selectedIndex === currentQuestion.answer) {
    options[selectedIndex].classList.add("correct");
    score++;
  } else {
    options[selectedIndex].classList.add("wrong");
    options[currentQuestion.answer].classList.add("correct");
  }
  disableOptions();
}

function disableOptions() {
  const options = document.querySelectorAll(".option");
  options.forEach((option) => (option.disabled = true));
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("result");
  scoreElement.classList.remove("result");
  scoreElement.innerHTML = `
    <h2>Result</h2>
    <p id="score">Your score: ${score}</p>
    <button onclick="quizReload()">Restart Quiz</button>
  `;
}

function quizReload() {
  currentQuestionIndex = 0;
  score = 0;
  scoreElement.classList.add("result");
  document.getElementById("quiz").classList.remove("result");
  loadQuestion();
}

loadQuestion();
