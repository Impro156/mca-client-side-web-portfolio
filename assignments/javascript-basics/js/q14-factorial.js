// Q14 — factorial using a loop (BigInt keeps the result exact)
function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) {
    result *= i;
  }
  return result;
}

document.getElementById("fact").addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = document.getElementById("n").value;
  const n = Number(raw);
  const out = document.getElementById("fact-out");
  if (raw === "" || !Number.isInteger(n) || n < 0 || n > 170) {
    out.textContent = "Please enter a whole number between 0 and 170.";
    return;
  }
  const f = factorial(n).toString();
  out.textContent = n + "! = " + f + (f.length > 15 ? "\n(" + f.length + " digits)" : "");
});
