// Advanced Q8 — bouncing ball using requestAnimationFrame
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const ball = { x: 60, y: 60, r: 18, dx: 3, dy: 2.4 };
let running = true;

function frame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "#b4441b";
  ctx.fill();

  if (ball.x + ball.r >= canvas.width || ball.x - ball.r <= 0) ball.dx *= -1;
  if (ball.y + ball.r >= canvas.height || ball.y - ball.r <= 0) ball.dy *= -1;
  ball.x += ball.dx;
  ball.y += ball.dy;

  if (running) requestAnimationFrame(frame);
}

document.getElementById("toggle").addEventListener("click", (e) => {
  running = !running;
  e.target.textContent = running ? "Pause" : "Play";
  if (running) requestAnimationFrame(frame);
});

// Respect users who ask for less motion: start paused
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  running = false;
  document.getElementById("toggle").textContent = "Play";
}
requestAnimationFrame(frame);
