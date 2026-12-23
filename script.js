const questions = [
  {
    topic: "HTML",
    question: "Which HTML element creates a hyperlink?",
    options: ["<a>", "<p>", "<img>", "<h1>"],
    answer: 0,
    explanation: "The anchor element uses href to link to another location."
  },
  {
    topic: "CSS",
    question: "Which CSS property changes the text color?",
    options: ["font-style", "color", "background", "padding"],
    answer: 1,
    explanation: "The color property sets the foreground color of text."
  },
  {
    topic: "Python",
    question: "What does len([4, 8, 12]) return?",
    options: ["12", "2", "3", "24"],
    answer: 2,
    explanation: "len() returns the number of items in the list."
  },
  {
    topic: "JavaScript",
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["const", "return", "function", "let"],
    answer: 3,
    explanation: "let declares a block-scoped variable that can be reassigned."
  },
  {
    topic: "Git",
    question: "Which command creates a local commit from staged changes?",
    options: ["git commit", "git clone", "git pull", "git status"],
    answer: 0,
    explanation: "git commit records staged changes in the local repository."
  },
  {
    topic: "Python",
    question: "Which value represents a Boolean in Python?",
    options: ["true", "True", "'False'", "1.5"],
    answer: 1,
    explanation: "Python's Boolean values are True and False, with capital letters."
  },
  {
    topic: "HTML",
    question: "Which element is commonly used for the main page heading?",
    options: ["<footer>", "<span>", "<h1>", "<br>"],
    answer: 2,
    explanation: "<h1> is the highest-level heading."
  },
  {
    topic: "JavaScript",
    question: "Which array method adds an item to the end?",
    options: ["pop()", "shift()", "slice()", "push()"],
    answer: 3,
    explanation: "push() adds one or more items to the end of an array."
  }
];

const byId = (id) => document.getElementById(id);
let current = 0;
let score = 0;
let answers = [];
let answered = false;

function showSection(id) {
  ["intro", "quiz", "result"].forEach((section) => {
    byId(section).hidden = section !== id;
  });
}

function showQuestion() {
  answered = false;
  const item = questions[current];
  byId("step").textContent = `Question ${current + 1} of ${questions.length}`;
  byId("score").textContent = `Score: ${score}`;
  byId("progress").max = questions.length;
  byId("progress").value = current;
  byId("topic").textContent = item.topic;
  byId("question").textContent = item.question;
  byId("feedback").textContent = "";
  byId("next").disabled = true;
  byId("next").textContent = current === questions.length - 1 ? "See results →" : "Next question →";
  byId("options").replaceChildren();
  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => selectAnswer(index));
    byId("options").append(button);
  });
  byId("question").focus();
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  const correct = index === item.answer;
  if (correct) score += 1;
  answers.push(index);
  [...byId("options").children].forEach((button, i) => {
    button.disabled = true;
    if (i === item.answer) button.classList.add("correct");
    if (i === index && !correct) button.classList.add("incorrect");
  });
  byId("score").textContent = `Score: ${score}`;
  byId("progress").value = current + 1;
  byId("feedback").textContent = `${correct ? "Correct!" : "Not quite."} ${item.explanation}`;
  byId("next").disabled = false;
  byId("next").focus();
}

function showResults() {
  showSection("result");
  byId("final-score").textContent = `${score} / ${questions.length}`;
  byId("summary").textContent = score === questions.length
    ? "Excellent work! You answered every question correctly."
    : "Review the answers below and try again whenever you like.";
  byId("review").replaceChildren();
  questions.forEach((item, i) => {
    const row = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${i + 1}. ${item.question}`;
    const detail = document.createElement("p");
    detail.textContent = `${answers[i] === item.answer ? "Correct" : "Incorrect"} · Answer: ${item.options[item.answer]}`;
    row.append(title, detail);
    byId("review").append(row);
  });
  byId("result-title").focus();
}

function startQuiz() {
  current = 0;
  score = 0;
  answers = [];
  showSection("quiz");
  showQuestion();
}

byId("start").addEventListener("click", startQuiz);
byId("restart").addEventListener("click", startQuiz);
byId("next").addEventListener("click", () => {
  if (!answered) return;
  current += 1;
  if (current < questions.length) showQuestion();
  else showResults();
});
