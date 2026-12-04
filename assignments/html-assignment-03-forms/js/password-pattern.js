// Advanced Q2 — live checklist for the password pattern
const input = document.getElementById("pp");
const rules = {
  length: (v) => v.length >= 8,
  upper: (v) => /[A-Z]/.test(v),
  digit: (v) => /[0-9]/.test(v),
};
input.addEventListener("input", () => {
  document.querySelectorAll("#pp-rules li").forEach((li) => {
    li.classList.toggle("ok", rules[li.dataset.rule](input.value));
  });
});
