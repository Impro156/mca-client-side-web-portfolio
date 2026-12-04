// Advanced Q6 — house: rectangle body, triangle roof, square window
const ctx = document.getElementById("canvas").getContext("2d");

ctx.fillStyle = "#cfe8f7";            // sky
ctx.fillRect(0, 0, 360, 300);
ctx.fillStyle = "#7fb069";            // grass
ctx.fillRect(0, 250, 360, 50);

ctx.fillStyle = "#e8c39e";            // house body (rectangle)
ctx.fillRect(80, 140, 200, 110);

ctx.beginPath();                      // roof (triangle)
ctx.moveTo(60, 140);
ctx.lineTo(180, 50);
ctx.lineTo(300, 140);
ctx.closePath();
ctx.fillStyle = "#b4441b";
ctx.fill();

ctx.fillStyle = "#6b4423";            // door
ctx.fillRect(160, 190, 40, 60);

ctx.fillStyle = "#ffffff";            // window (square) with frame
ctx.fillRect(100, 165, 40, 40);
ctx.strokeStyle = "#333";
ctx.lineWidth = 2;
ctx.strokeRect(100, 165, 40, 40);
ctx.beginPath();
ctx.moveTo(120, 165); ctx.lineTo(120, 205);
ctx.moveTo(100, 185); ctx.lineTo(140, 185);
ctx.stroke();
