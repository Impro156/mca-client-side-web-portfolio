// Q11 — mouseup, onclick, dblclick and mouseover
const box = document.getElementById("ev-box");
const log = document.getElementById("ev-log");

// used by the inline onclick="" attribute in the HTML
function logEvent(name) {
  const li = document.createElement("li");
  li.textContent = new Date().toLocaleTimeString() + " — " + name;
  log.prepend(li);
}

box.addEventListener("mouseover", () => {
  box.style.background = "#fff4cc";
  logEvent("mouseover");
});
box.addEventListener("mouseout", () => { box.style.background = ""; });
box.addEventListener("mouseup", (e) => logEvent("mouseup (button " + e.button + ")"));
box.addEventListener("dblclick", () => {
  box.style.background = "#d7f3e3";
  logEvent("dblclick");
});
document.getElementById("ev-clear").addEventListener("click", () => log.replaceChildren());
