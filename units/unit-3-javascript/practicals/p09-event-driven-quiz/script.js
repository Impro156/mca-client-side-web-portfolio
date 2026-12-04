// Unit 3 · Practical 9 — event-driven quiz application
const QUESTIONS = [
  { q: "Which element holds the main content of a page?", a: ["<section>", "<main>", "<body>", "<article>"], c: 1 },
  { q: "Which CSS property makes a flex container's items wrap?", a: ["flex-flow: column", "wrap: true", "flex-wrap: wrap", "overflow: wrap"], c: 2 },
  { q: "Which value of box-sizing includes padding and border in the width?", a: ["content-box", "padding-box", "border-box", "margin-box"], c: 2 },
  { q: "What does document.querySelectorAll() return?", a: ["An Array", "A NodeList", "The first element", "A string"], c: 1 },
  { q: "Which event fires on every keystroke in a text input?", a: ["change", "submit", "input", "blur"], c: 2 },
  { q: "Which method stops a form from submitting?", a: ["event.stopPropagation()", "event.preventDefault()", "form.reset()", "return true"], c: 1 },
];
const SECONDS = 15;

const state = { index: 0, score: 0, answered: false, timer: null, left: SECONDS };
const el = (id) => document.getElementById(id);
const qText = el("qz-question"), opts = el("qz-options"), feedback = el("qz-feedback");
const startBtn = el("qz-start"), nextBtn = el("qz-next"), timerEl = el("qz-timer"), progress = el("qz-progress");

function showQuestion() {
  const item = QUESTIONS[state.index];
  state.answered = false;
  state.left = SECONDS;
  progress.textContent = "Question " + (state.index + 1) + " of " + QUESTIONS.length;
  qText.textContent = item.q;
  feedback.textContent = "";
  nextBtn.hidden = true;
  opts.replaceChildren(...item.a.map((text, i) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.i = i;
    b.textContent = text;
    li.append(b);
    return li;
  }));
  opts.querySelector("button").focus();
  clearInterval(state.timer);
  timerEl.textContent = state.left + " s";
  state.timer = setInterval(tick, 1000);
}

function tick() {
  state.left--;
  timerEl.textContent = state.left + " s";
  if (state.left <= 0) answer(-1);
}

function answer(i) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);
  const correct = QUESTIONS[state.index].c;
  const buttons = opts.querySelectorAll("button");
  buttons.forEach((b, j) => {
    b.disabled = true;
    if (j === correct) b.classList.add("right");
    else if (j === i) b.classList.add("wrong");
  });
  if (i === correct) { state.score++; feedback.textContent = "Correct!"; }
  else feedback.textContent = (i === -1 ? "Time's up! " : "Not quite. ") + "Answer: " + QUESTIONS[state.index].a[correct];
  nextBtn.hidden = false;
  nextBtn.textContent = state.index === QUESTIONS.length - 1 ? "See result" : "Next →";
  nextBtn.focus();
}

function finish() {
  const pct = Math.round((state.score / QUESTIONS.length) * 100);
  progress.textContent = "Finished";
  timerEl.textContent = "";
  qText.textContent = "You scored " + state.score + " / " + QUESTIONS.length + " (" + pct + "%)";
  opts.replaceChildren();
  feedback.textContent = pct >= 80 ? "Excellent work!" : pct >= 50 ? "Good — review the ones you missed." : "Keep practising and try again.";
  nextBtn.hidden = true;
  startBtn.hidden = false;
  startBtn.textContent = "Play again";
}

startBtn.addEventListener("click", () => {
  state.index = 0; state.score = 0;
  startBtn.hidden = true;
  showQuestion();
});
nextBtn.addEventListener("click", () => {
  if (state.index < QUESTIONS.length - 1) { state.index++; showQuestion(); } else finish();
});
opts.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-i]");
  if (b) answer(Number(b.dataset.i));
});
document.addEventListener("keydown", (e) => {
  if (startBtn.hidden && !state.answered && /^[1-4]$/.test(e.key)) answer(Number(e.key) - 1);
  else if (e.key === "Enter" && !nextBtn.hidden && document.activeElement !== nextBtn) nextBtn.click();
});
