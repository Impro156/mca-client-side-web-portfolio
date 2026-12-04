// Q1 — Online examination: build questions, run a timer, score the answers
const questions = [
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Mode Language"], answer: 0 },
  { q: "Which tag creates the largest heading?", options: ["<h6>", "<head>", "<h1>"], answer: 2 },
  { q: "Which CSS property changes text colour?", options: ["font-color", "color", "text-color"], answer: 1 },
  { q: "Which keyword declares a block-scoped constant in JavaScript?", options: ["var", "let", "const"], answer: 2 },
  { q: "Which method selects an element by its id?", options: ["getElementById()", "getElementsByName()", "querySelectorAll()"], answer: 0 },
];

const list = document.getElementById("ex-questions");
const form = document.getElementById("exam");
const result = document.getElementById("ex-result");
const timerEl = document.getElementById("ex-timer");

questions.forEach((item, i) => {
  const li = document.createElement("li");
  li.className = "q-item";
  const fs = document.createElement("fieldset");
  const lg = document.createElement("legend");
  lg.textContent = item.q;
  fs.append(lg);
  item.options.forEach((opt, j) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "q" + i;
    radio.value = j;
    label.append(radio, " " + opt);
    fs.append(label);
  });
  li.append(fs);
  list.append(li);
});

let secondsLeft = 300;
const timer = setInterval(() => {
  secondsLeft--;
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  timerEl.textContent = m + ":" + s;
  if (secondsLeft <= 0) { clearInterval(timer); grade(true); }
}, 1000);

function grade(timeUp) {
  const name = document.getElementById("ex-name").value.trim();
  const seat = document.getElementById("ex-seat");
  if (!timeUp) {
    if (!name || !seat.checkValidity()) {
      result.textContent = "Please enter your name and a valid seat number (4–10 capital letters/digits).";
      return;
    }
    const unanswered = questions.filter((_, i) => !form.querySelector('input[name="q' + i + '"]:checked'));
    if (unanswered.length) {
      result.textContent = "Please answer all questions. Unanswered: " + unanswered.length;
      return;
    }
  }
  clearInterval(timer);
  let score = 0;
  questions.forEach((item, i) => {
    const chosen = form.querySelector('input[name="q' + i + '"]:checked');
    const li = list.children[i];
    const right = chosen && Number(chosen.value) === item.answer;
    if (right) score++;
    li.classList.toggle("correct", right);
    li.classList.toggle("wrong", !right);
  });
  form.querySelectorAll("input, button[type=submit]").forEach((el) => { el.disabled = true; });
  const pct = (score / questions.length) * 100;
  result.textContent = (timeUp ? "Time is up!\n" : "") +
    "Candidate: " + (name || "(not entered)") + "  |  Seat: " + (seat.value || "-") +
    "\nScore: " + score + " / " + questions.length + " (" + pct + "%)" +
    "\nResult: " + (pct >= 40 ? "PASS" : "FAIL");
}

form.addEventListener("submit", (e) => { e.preventDefault(); grade(false); });
form.addEventListener("reset", () => {
  list.querySelectorAll(".q-item").forEach((li) => li.classList.remove("correct", "wrong"));
  result.textContent = "";
});
