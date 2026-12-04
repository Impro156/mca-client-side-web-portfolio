// Advanced Q6 — Submit stays disabled until every required field is valid
const form = document.getElementById("de-form");
const btn = document.getElementById("de-submit");
const hint = document.getElementById("de-hint");

function update() {
  const ok = form.checkValidity();
  btn.disabled = !ok;
  hint.hidden = ok;
}
form.addEventListener("input", update);
form.addEventListener("reset", () => setTimeout(update, 0));
update();
