// Intermediate Q16 — diagonal from top-left (0,0) to bottom-right (width,height)
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
ctx.beginPath();
ctx.moveTo(0, 0);
ctx.lineTo(canvas.width, canvas.height);
ctx.lineWidth = 3;
ctx.strokeStyle = "#1d1c1a";
ctx.stroke();
