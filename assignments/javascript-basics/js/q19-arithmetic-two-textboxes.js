// Q19 — separate functions for each arithmetic operation
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? null : a / b; }

const symbols = { add: "+", subtract: "−", multiply: "×", divide: "÷" };
const ops = { add, subtract, multiply, divide };

function calculate(operation) {
  const out = document.getElementById("ar-out");
  const a = parseFloat(document.getElementById("a1").value);
  const b = parseFloat(document.getElementById("a2").value);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    out.textContent = "Enter valid numbers in both boxes.";
    return;
  }
  const result = ops[operation](a, b);
  out.textContent = result === null
    ? "Division by zero is not allowed."
    : a + " " + symbols[operation] + " " + b + " = " + +result.toFixed(10);
}
