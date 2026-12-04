// Advanced Q7 — two rectangles filled with linear gradients
const ctx = document.getElementById("canvas").getContext("2d");

const g1 = ctx.createLinearGradient(20, 0, 200, 0);     // horizontal
g1.addColorStop(0, "#ff7e5f");
g1.addColorStop(1, "#feb47b");
ctx.fillStyle = g1;
ctx.fillRect(20, 30, 180, 140);

const g2 = ctx.createLinearGradient(0, 30, 0, 170);     // vertical
g2.addColorStop(0, "#3a4fb8");
g2.addColorStop(0.5, "#0b6e4f");
g2.addColorStop(1, "#9be3c4");
ctx.fillStyle = g2;
ctx.fillRect(220, 30, 180, 140);
