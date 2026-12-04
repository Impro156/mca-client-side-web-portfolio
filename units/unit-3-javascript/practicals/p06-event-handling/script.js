// Unit 3 · Practical 6 — event handling
document.getElementById("kb").addEventListener("keydown", (e) => {
  document.getElementById("kb-out").textContent =
    "key: " + JSON.stringify(e.key) + "   code: " + e.code +
    "   ctrl: " + e.ctrlKey + "   shift: " + e.shiftKey + "   alt: " + e.altKey;
});

document.getElementById("live").addEventListener("input", (e) => {
  document.getElementById("live-out").textContent = "Hello, " + (e.target.value.trim() || "stranger") + "!";
});
document.getElementById("size").addEventListener("input", (e) => {
  document.getElementById("size-out").style.fontSize = e.target.value + "px";
});

const bub = document.getElementById("bub-out");
const trail = [];
["outer", "middle", "inner"].forEach((id) => {
  document.getElementById(id).addEventListener("click", (e) => {
    trail.push(id + " (target: " + e.target.id + ")");
    bub.textContent = "Bubbling order:\n" + trail.join("\n→ ");
  });
});
document.getElementById("inner").addEventListener("click", () => { trail.length = 0; }, { capture: true });

// Delegation: one listener on the <ul> handles every <li>, even ones added later
document.getElementById("todo-del").addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li) bub.textContent = "Delegated click on: " + li.textContent.replace("Click a fruit: ", "");
});

document.getElementById("stop-link").addEventListener("click", (e) => {
  e.preventDefault();
  e.target.textContent = "Navigation prevented at " + new Date().toLocaleTimeString();
});

let clicks = 0;
const onceBtn = document.getElementById("once");
function limited() {
  clicks++;
  document.getElementById("once-out").textContent = "Clicked " + clicks + " / 3";
  if (clicks === 3) {
    onceBtn.removeEventListener("click", limited);
    onceBtn.textContent = "Listener removed";
  }
}
onceBtn.addEventListener("click", limited);
