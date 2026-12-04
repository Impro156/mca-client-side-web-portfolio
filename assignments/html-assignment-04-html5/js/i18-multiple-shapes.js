// Intermediate Q18 — circle, rectangle and line on one canvas
const ctx = document.getElementById("canvas").getContext("2d");

ctx.fillStyle = "#3a4fb8";            // rectangle
ctx.fillRect(20, 40, 120, 90);

ctx.beginPath();                      // circle
ctx.arc(220, 85, 50, 0, Math.PI * 2);
ctx.fillStyle = "#f2c14e";
ctx.fill();

ctx.beginPath();                      // line
ctx.moveTo(300, 30);
ctx.lineTo(380, 190);
ctx.strokeStyle = "#b4441b";
ctx.lineWidth = 5;
ctx.stroke();
