// Q9 — calculator with immediate-execution logic (no eval)
const display = document.getElementById("calc-display");
let current = "0", previous = null, operator = null, fresh = false;

function show() { display.textContent = current; }

function compute(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? NaN : a / b;
  }
  return b;
}

function inputDigit(d) {
  if (fresh) { current = "0"; fresh = false; }
  if (d === "." && current.includes(".")) return;
  current = current === "0" && d !== "." ? d : current + d;
  show();
}

function chooseOp(op) {
  if (operator && !fresh) {
    current = String(+compute(Number(previous), Number(current), operator).toFixed(10));
  }
  previous = current;
  operator = op;
  fresh = true;
  show();
}

function equals() {
  if (!operator) return;
  const r = compute(Number(previous), Number(current), operator);
  current = Number.isNaN(r) ? "Cannot divide by 0" : String(+r.toFixed(10));
  operator = null; previous = null; fresh = true;
  show();
}

function clearAll() { current = "0"; previous = null; operator = null; fresh = false; show(); }
function back() { current = current.length > 1 && !fresh ? current.slice(0, -1) : "0"; show(); }

document.querySelector(".calc-keys").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.num) inputDigit(b.dataset.num);
  else if (b.dataset.op) chooseOp(b.dataset.op);
  else if (b.dataset.action === "equals") equals();
  else if (b.dataset.action === "clear") clearAll();
  else if (b.dataset.action === "back") back();
});

document.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea")) return;
  if (/^[0-9.]$/.test(e.key)) inputDigit(e.key);
  else if ("+-*/".includes(e.key)) chooseOp(e.key);
  else if (e.key === "Enter" || e.key === "=") { e.preventDefault(); equals(); }
  else if (e.key === "Backspace") back();
  else if (e.key === "Escape") clearAll();
});
