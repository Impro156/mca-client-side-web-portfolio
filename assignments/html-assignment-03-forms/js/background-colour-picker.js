// Intermediate Q19 — let the user set the page background colour
const picker = document.getElementById("bg");
const label = document.getElementById("bg-label");
const demo = document.getElementById("solution");
const initial = picker.value;

function apply(colour) {
  demo.style.backgroundColor = colour;
  label.innerHTML = "Current colour: <code>" + colour + "</code>";
}
picker.addEventListener("input", () => apply(picker.value));
document.getElementById("bg-reset").addEventListener("click", () => {
  picker.value = initial;
  apply(initial);
});
apply(initial);
