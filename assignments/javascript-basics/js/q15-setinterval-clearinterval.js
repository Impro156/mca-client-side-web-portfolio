// Q15 — setInterval() starts a repeating timer, clearInterval() stops it
let clockId = null;
let countdownId = null;
const clock = document.getElementById("clock");

function tick() { clock.textContent = new Date().toLocaleTimeString("en-IN"); }

document.getElementById("start").addEventListener("click", () => {
  if (clockId !== null) return;            // already running
  tick();
  clockId = setInterval(tick, 1000);
});
document.getElementById("stop").addEventListener("click", () => {
  clearInterval(clockId);
  clockId = null;
});

const out = document.getElementById("cd-out");
document.getElementById("cd-start").addEventListener("click", () => {
  clearInterval(countdownId);
  let left = Math.max(1, Math.min(600, parseInt(document.getElementById("secs").value, 10) || 10));
  out.textContent = left + " s remaining";
  countdownId = setInterval(() => {
    left--;
    if (left <= 0) {
      clearInterval(countdownId);
      out.textContent = "Time's up! clearInterval() stopped the timer.";
    } else {
      out.textContent = left + " s remaining";
    }
  }, 1000);
});
document.getElementById("cd-stop").addEventListener("click", () => {
  clearInterval(countdownId);
  out.textContent = "Countdown cancelled with clearInterval().";
});
