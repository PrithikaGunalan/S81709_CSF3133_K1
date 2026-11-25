// Questions Array: Stores questions, possible options, and the correct answer
const questions = [
  {
    question: "Which HTML element is used to link an external CSS stylesheet?",
    options: ["<script>", "<link>", "<style>", "<css>"],
    answer: "<link>"
  },
  {
    question: "Which JavaScript method adds one or more elements to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    question: "In CSS, which property controls the layout of items in a flexible one-dimensional row or column?",
    options: ["display: grid", "display: flex", "position: sticky", "float: left"],
    answer: "display: flex"
  },
  {
    question: "Which HTTP status code indicates that a requested resource was not found?",
    options: ["200", "301", "404", "500"],
    answer: "404"
  },
  {
    question: "Which data structure operates on a Last-In, First-Out (LIFO) principle?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    answer: "Stack"
  }
];

const TIME_PER_QUESTION = 15; // seconds

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let answerSubmitted = false;
let timeLeft = TIME_PER_QUESTION;
let timerInterval = null;

// DOM Elements
const questionProgressEl = document.getElementById("question-progress");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackTextEl = document.getElementById("feedback-text");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreDisplayEl = document.getElementById("score-display");

// Randomly shuffles the questions using Fisher-Yates algorithm
function shuffleQuestions() {
  const copy = [...questions];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Sets a countdown timer for answering the current question
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIME_PER_QUESTION;
  timerEl.textContent = `Time Left: ${timeLeft}s`;
  timerEl.classList.remove("warning");

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Time Left: ${timeLeft}s`;

    if (timeLeft <= 5) {
      timerEl.classList.add("warning");
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answerSubmitted) {
        // Auto-evaluate as unanswered / incorrect when time runs out
        checkAnswer(true);
      }
    }
  }, 1000);
}

// Displays the current question and its answer options
function displayQuestion() {
  const currentQ = shuffledQuestions[currentQuestionIndex];
  selectedOption = null;
  answerSubmitted = false;

  questionProgressEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
  questionTextEl.textContent = currentQ.question;
  feedbackTextEl.textContent = "";
  feedbackTextEl.className = "feedback-text";

  optionsContainerEl.innerHTML = "";

  currentQ.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = option;

    btn.addEventListener("click", () => {
      if (answerSubmitted) return;

      document.querySelectorAll(".option-btn").forEach((el) => el.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOption = option;
      submitBtn.disabled = false;
    });

    optionsContainerEl.appendChild(btn);
  });

  submitBtn.disabled = true;
  nextBtn.disabled = true;
  nextBtn.textContent =
    currentQuestionIndex === shuffledQuestions.length - 1 ? "Finish Quiz" : "Next Question";
}

// Checks whether the selected answer is correct and updates the score
function checkAnswer(timedOut = false) {
  if (answerSubmitted) return;

  clearInterval(timerInterval);
  answerSubmitted = true;
  submitBtn.disabled = true;

  const currentQ = shuffledQuestions[currentQuestionIndex];
  const optionButtons = document.querySelectorAll(".option-btn");

  optionButtons.forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === currentQ.answer) {
      btn.classList.add("correct");
    } else if (btn.textContent === selectedOption && selectedOption !== currentQ.answer) {
      btn.classList.add("incorrect");
    }
  });

  if (!timedOut && selectedOption === currentQ.answer) {
    score++;
    feedbackTextEl.textContent = "Correct! Well done.";
    feedbackTextEl.className = "feedback-text correct";
  } else if (timedOut) {
    feedbackTextEl.textContent = `Time's up! The correct answer is: ${currentQ.answer}`;
    feedbackTextEl.className = "feedback-text incorrect";
  } else {
    feedbackTextEl.textContent = `Incorrect. The correct answer is: ${currentQ.answer}`;
    feedbackTextEl.className = "feedback-text incorrect";
  }

  scoreDisplayEl.textContent = `Current Score: ${score} / ${shuffledQuestions.length}`;
  nextBtn.disabled = false;
}

// Moves to the next question, resets the timer, and updates the score display
function nextQuestion() {
  clearInterval(timerInterval);
  scoreDisplayEl.textContent = `Current Score: ${score} / ${shuffledQuestions.length}`;
  currentQuestionIndex++;

  if (currentQuestionIndex < shuffledQuestions.length) {
    displayQuestion();
    startTimer();
  } else {
    showFinalSummary();
  }
}

function showFinalSummary() {
  clearInterval(timerInterval);
  questionProgressEl.textContent = "Quiz Completed";
  timerEl.textContent = "Done";
  timerEl.classList.remove("warning");
  questionTextEl.textContent = `You scored ${score} out of ${shuffledQuestions.length}!`;
  optionsContainerEl.innerHTML = "";

  const percentage = Math.round((score / shuffledQuestions.length) * 100);
  feedbackTextEl.textContent = `Final Accuracy: ${percentage}%`;
  feedbackTextEl.className = percentage >= 60 ? "feedback-text correct" : "feedback-text incorrect";

  submitBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");

  scoreDisplayEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length} (${percentage}%)`;
}

// Starts the quiz by shuffling questions, displaying the first question, and starting the timer
function startQuiz() {
  clearInterval(timerInterval);
  shuffledQuestions = shuffleQuestions();
  currentQuestionIndex = 0;
  score = 0;
  selectedOption = null;
  answerSubmitted = false;

  submitBtn.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  restartBtn.classList.add("hidden");

  scoreDisplayEl.textContent = `Current Score: 0 / ${shuffledQuestions.length}`;

  displayQuestion();
  startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", () => checkAnswer(false));
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize quiz on page load
window.addEventListener("DOMContentLoaded", startQuiz);