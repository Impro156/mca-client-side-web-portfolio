// Q17 — append the selected number to the text box, at most 10 numbers
const MAX = 10;
const select = document.getElementById("dd");
const box = document.getElementById("dd-box");
const addBtn = document.getElementById("dd-add");
const msg = document.getElementById("dd-msg");
const chosen = [];

for (let i = 1; i <= 20; i++) {
  select.add(new Option(i, i));
}

function render() {
  box.value = chosen.join(", ");
  addBtn.disabled = chosen.length >= MAX;
  msg.className = chosen.length >= MAX ? "msg-error" : "";
  msg.textContent = chosen.length >= MAX
    ? "Maximum of " + MAX + " numbers reached."
    : chosen.length + " of " + MAX + " numbers added.";
}

addBtn.addEventListener("click", () => {
  if (chosen.length >= MAX) return;
  chosen.push(select.value);
  render();
});
document.getElementById("dd-clear").addEventListener("click", () => {
  chosen.length = 0;
  render();
});
render();
