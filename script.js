// =====================================================
// Task 3 - Quiz, API fetch and layout indicator
// =====================================================

// ---------- 1. Interactive quiz ----------
const questions = [
  {
    q: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"],
    answer: 0
  },
  {
    q: "Which CSS property changes the text color?",
    options: ["font-style", "color", "text-color", "background-color"],
    answer: 1
  },
  {
    q: "Which method adds a click handler to an element in JavaScript?",
    options: ["element.onHover()", "element.addEventListener('click', fn)", "element.listen('click')", "element.attach('click')"],
    answer: 1
  },
  {
    q: "Which CSS layout system is best for a two-dimensional grid of rows and columns?",
    options: ["Float", "Flexbox", "CSS Grid", "Inline-block"],
    answer: 2
  },
  {
    q: "Which symbol is used to start a media query?",
    options: ["#media", "@media", "$media", "&media"],
    answer: 1
  },
  {
    q: "What does the fetch() function return?",
    options: ["A string", "A Promise", "An array", "A DOM element"],
    answer: 1
  }
];

const startBox = document.getElementById("quizStart");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("quizResult");
const qCounter = document.getElementById("qCounter");
const qScore = document.getElementById("qScore");
const qText = document.getElementById("qText");
const optionsEl = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");

let current = 0;
let score = 0;

function showQuestion() {
  const item = questions[current];
  qCounter.textContent = "Question " + (current + 1) + " of " + questions.length;
  qScore.textContent = "Score: " + score;
  qText.textContent = item.q;
  progressBar.style.width = (current / questions.length) * 100 + "%";
  feedback.textContent = "";
  feedback.className = "feedback";
  nextBtn.hidden = true;
  optionsEl.innerHTML = "";

  item.options.forEach(function (text, index) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.textContent = text;
    btn.addEventListener("click", function () { selectAnswer(index); });
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  const correct = questions[current].answer;
  const buttons = optionsEl.querySelectorAll(".option");

  buttons.forEach(function (btn, i) {
    btn.disabled = true;
    if (i === correct) btn.classList.add("correct");
  });

  if (index === correct) {
    score++;
    feedback.textContent = "✅ Correct!";
    feedback.className = "feedback ok";
  } else {
    buttons[index].classList.add("wrong");
    feedback.textContent = "❌ Wrong. The right answer is highlighted.";
    feedback.className = "feedback bad";
  }

  qScore.textContent = "Score: " + score;
  nextBtn.textContent = current === questions.length - 1 ? "See Result" : "Next Question";
  nextBtn.hidden = false;
}

function showResult() {
  quizBox.hidden = true;
  resultBox.hidden = false;
  document.getElementById("finalScore").textContent = score + " / " + questions.length;

  let msg;
  if (score === questions.length) msg = "Perfect score! Excellent work. 🏆";
  else if (score >= 4) msg = "Great job! You know your web basics. 👏";
  else if (score >= 2) msg = "Good try. A little more practice and you'll get there. 💪";
  else msg = "Keep learning, you'll improve with practice. 📚";
  document.getElementById("resultMsg").textContent = msg;
}

function startQuiz() {
  current = 0;
  score = 0;
  startBox.hidden = true;
  resultBox.hidden = true;
  quizBox.hidden = false;
  showQuestion();
}

document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("restartBtn").addEventListener("click", startQuiz);

nextBtn.addEventListener("click", function () {
  current++;
  if (current < questions.length) showQuestion();
  else showResult();
});

// ---------- 2. Fetch data from a public API ----------
const jokeBtn = document.getElementById("jokeBtn");
const jokeBox = document.getElementById("jokeBox");
const JOKE_URL = "https://official-joke-api.appspot.com/random_joke";

async function loadJoke() {
  jokeBtn.disabled = true;
  jokeBtn.textContent = "Loading...";
  jokeBox.innerHTML = '<p class="muted">Fetching a joke...</p>';

  try {
    const response = await fetch(JOKE_URL);
    if (!response.ok) throw new Error("Server returned " + response.status);
    const data = await response.json();
    if (!data.setup || !data.punchline) throw new Error("Unexpected data");

    jokeBox.innerHTML = "";
    const setup = document.createElement("p");
    setup.className = "joke-setup";
    setup.textContent = data.setup;
    const punch = document.createElement("p");
    punch.className = "joke-punch";
    punch.textContent = data.punchline;
    jokeBox.append(setup, punch);
  } catch (error) {
    jokeBox.innerHTML = "";
    const err = document.createElement("p");
    err.className = "joke-error";
    err.textContent = "Could not load a joke. Please check your internet and try again.";
    jokeBox.appendChild(err);
  } finally {
    jokeBtn.disabled = false;
    jokeBtn.textContent = "Get Another Joke";
  }
}

jokeBtn.addEventListener("click", loadJoke);

// ---------- 3. Show which responsive layout is active ----------
const layoutName = document.getElementById("layoutName");

function updateLayoutName() {
  const w = window.innerWidth;
  if (w <= 600) layoutName.textContent = "Mobile (" + w + "px)";
  else if (w <= 900) layoutName.textContent = "Tablet (" + w + "px)";
  else layoutName.textContent = "Desktop (" + w + "px)";
}

window.addEventListener("resize", updateLayoutName);
updateLayoutName();
