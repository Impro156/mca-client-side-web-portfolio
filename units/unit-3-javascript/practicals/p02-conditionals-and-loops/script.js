// Unit 3 · Practical 2 — conditionals and loops
document.getElementById("gc").addEventListener("submit", (e) => {
  e.preventDefault();
  const m = Number(document.getElementById("gc-m").value);
  let grade;
  if (m >= 90) grade = "O (Outstanding)";
  else if (m >= 75) grade = "A+ (Distinction)";
  else if (m >= 60) grade = "A (First class)";
  else if (m >= 50) grade = "B (Second class)";
  else if (m >= 40) grade = "C (Pass)";
  else grade = "F (Fail)";
  const status = m >= 40 ? "PASS" : "FAIL";          // ternary operator
  document.getElementById("gc-out").textContent = m + " marks → Grade " + grade + " — " + status;
});

const day = document.getElementById("day");
function plan() {
  let msg;
  switch (day.value) {
    case "Monday":
    case "Wednesday":
      msg = "Theory lectures + Web Development lab";
      break;
    case "Tuesday":
    case "Thursday":
      msg = "Java and Python labs";
      break;
    case "Friday":
      msg = "DBMS lab and library hour";
      break;
    case "Saturday":
      msg = "Seminar / guest lecture";
      break;
    default:
      msg = "Holiday — revise and rest!";
  }
  document.getElementById("day-out").textContent = day.value + ": " + msg;
}
day.addEventListener("change", plan);
plan();

const out = document.getElementById("lp-out");
const loops = {
  for(n) {
    const parts = [];
    for (let i = 1; i <= n; i++) parts.push(i);
    return "for (let i = 1; i <= " + n + "; i++)\n→ " + parts.join(" ");
  },
  while(n) {
    let x = n * n, digits = [];
    while (x > 0) { digits.unshift(x % 10); x = Math.floor(x / 10); }
    return "while (x > 0) — digits of " + n * n + "\n→ " + digits.join(", ");
  },
  dowhile(n) {
    let x = n, steps = [];
    do { steps.push(x); x = Math.floor(x / 2); } while (x > 0);
    return "do { … } while (x > 0) — runs at least once\n→ " + steps.join(" → ");
  },
  forof() {
    const subjects = ["Java", "DBMS", "COA", "Web", "Python"];
    let s = "";
    for (const sub of subjects) s += sub.toUpperCase() + " ";
    return "for (const sub of subjects)\n→ " + s;
  },
  forin() {
    const student = { name: "Riya", roll: 12, course: "MCA" };
    const lines = [];
    for (const key in student) lines.push(key + ": " + student[key]);
    return "for (const key in student)\n→ " + lines.join(" | ");
  },
  break(n) {
    const kept = [];
    for (let i = 1; i <= 50; i++) {
      if (i % 3 === 0) continue;   // skip multiples of 3
      if (i > n) break;            // stop after n
      kept.push(i);
    }
    return "continue skips multiples of 3, break stops after " + n + "\n→ " + kept.join(" ");
  },
};
document.querySelectorAll("[data-loop]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const n = Math.max(1, Math.min(50, parseInt(document.getElementById("lp-n").value, 10) || 10));
    out.textContent = loops[btn.dataset.loop](n);
  });
});
