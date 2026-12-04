// Intermediate Q17 — filled blue circle
const ctx = document.getElementById("canvas").getContext("2d");
ctx.beginPath();
ctx.arc(110, 110, 80, 0, Math.PI * 2);
ctx.fillStyle = "blue";
ctx.fill();
