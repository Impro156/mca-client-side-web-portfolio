// Advanced Q10 — animated bar graph that grows into place
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const values = [42, 55, 38, 60, 51, 24];
const max = 70, pad = 40;
let progress = 0;

document.getElementById("peak").textContent = days[values.indexOf(Math.max(...values))] + " (" + Math.max(...values) + ")";
document.getElementById("avg").textContent = (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);

function draw() {
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = "#999";
  ctx.beginPath();
  ctx.moveTo(pad, 10); ctx.lineTo(pad, h - pad); ctx.lineTo(w - 10, h - pad);
  ctx.stroke();

  const slot = (w - pad - 20) / values.length;
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  values.forEach((v, i) => {
    const barH = ((h - pad - 20) * v / max) * progress;
    const x = pad + 10 + i * slot;
    ctx.fillStyle = "#0b6e4f";
    ctx.fillRect(x, h - pad - barH, slot * 0.6, barH);
    ctx.fillStyle = "#222";
    ctx.fillText(days[i], x + slot * 0.3, h - pad + 16);
    if (progress === 1) ctx.fillText(v, x + slot * 0.3, h - pad - barH - 6);
  });
}

function animate() {
  progress = Math.min(1, progress + 0.02);
  draw();
  if (progress < 1) requestAnimationFrame(animate);
}

document.getElementById("replay").addEventListener("click", () => { progress = 0; animate(); });
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { progress = 1; draw(); } else { animate(); }
