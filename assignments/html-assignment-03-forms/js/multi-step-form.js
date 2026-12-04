// Advanced Q3 — three-step form; each step is validated before moving on
const form = document.getElementById("ms-form");
const steps = Array.from(form.querySelectorAll(".step"));
const progress = document.getElementById("ms-progress");
const review = document.getElementById("ms-review");
let current = 0;

function show(index) {
  steps.forEach((s, i) => { s.hidden = i !== index; });
  current = index;
  progress.innerHTML = "<strong>Step " + (index + 1) + " of " + steps.length + "</strong>";
  if (index === steps.length - 1) buildReview();
  const first = steps[index].querySelector("input, select, textarea, button");
  if (first) first.focus();
}

function stepIsValid(step) {
  const fields = step.querySelectorAll("input, select, textarea");
  for (const f of fields) {
    if (!f.checkValidity()) { f.reportValidity(); return false; }
  }
  return true;
}

function buildReview() {
  review.replaceChildren();
  new FormData(form).forEach((value, name) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = name;
    dd.textContent = value;
    review.append(dt, dd);
  });
}

form.addEventListener("click", (e) => {
  if (e.target.matches("[data-next]") && stepIsValid(steps[current])) show(current + 1);
  if (e.target.matches("[data-back]")) show(current - 1);
});
