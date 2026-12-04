// Unit 3 · Practical 3 — arrays and functions
const START = [72, 45, 88, 91, 38, 66];
let marks = [...START];

const average = (arr) => arr.length ? arr.reduce((sum, m) => sum + m, 0) / arr.length : 0;   // arrow function

function render() {
  document.getElementById("arr-show").textContent = JSON.stringify(marks);
  const rows = [
    ["marks.length", marks.length],
    ["marks.map(m => m + 5)", marks.map((m) => m + 5)],
    ["marks.filter(m => m >= 40)", marks.filter((m) => m >= 40)],
    ["marks.reduce((s, m) => s + m, 0)", marks.reduce((s, m) => s + m, 0)],
    ["average(marks).toFixed(2)", average(marks).toFixed(2)],
    ["[...marks].sort((a, b) => b - a)", [...marks].sort((a, b) => b - a)],
    ["marks.find(m => m > 80)", marks.find((m) => m > 80)],
    ["marks.findIndex(m => m < 40)", marks.findIndex((m) => m < 40)],
    ["marks.includes(91)", marks.includes(91)],
    ["marks.some(m => m < 40)", marks.some((m) => m < 40)],
    ["marks.every(m => m >= 35)", marks.every((m) => m >= 35)],
    ["Math.max(...marks)", marks.length ? Math.max(...marks) : "-"],
    ["marks.slice(0, 3)", marks.slice(0, 3)],
    ["marks.join(' | ')", marks.join(" | ")],
  ];
  const tbody = document.querySelector("#arr-table tbody");
  tbody.replaceChildren();
  rows.forEach(([code, value]) => {
    const tr = tbody.insertRow();
    const c = document.createElement("code");
    c.textContent = code;
    tr.insertCell().append(c);
    tr.insertCell().textContent = JSON.stringify(value);
  });
}

document.getElementById("arr-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("arr-in");
  marks.push(Number(input.value));
  input.value = "";
  render();
});
document.getElementById("arr-pop").addEventListener("click", () => { marks.pop(); render(); });
document.getElementById("arr-reset").addEventListener("click", () => { marks = [...START]; render(); });
render();

// Function styles
function square(n) { return n * n; }                    // declaration (hoisted)
const cube = function (n) { return n * n * n; };        // expression
const half = (n) => n / 2;                              // arrow
function applyTwice(fn, x) { return fn(fn(x)); }        // higher-order
function makeCounter() { let c = 0; return () => ++c; } // closure
const counter = makeCounter();
counter(); counter();

document.getElementById("fn-styles").textContent =
  "square(4)            = " + square(4) + "\n" +
  "cube(3)              = " + cube(3) + "\n" +
  "half(9)              = " + half(9) + "\n" +
  "applyTwice(square,3) = " + applyTwice(square, 3) + "\n" +
  "counter() 3rd call   = " + counter() + "   (closure remembers c)";
