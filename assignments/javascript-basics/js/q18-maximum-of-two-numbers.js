// Q18 — maximum of two numbers
document.getElementById("max-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const a = document.getElementById("m1").value.trim();
  const b = document.getElementById("m2").value.trim();
  const out = document.getElementById("max-out");
  const x = Number(a), y = Number(b);
  if (a === "" || b === "" || Number.isNaN(x) || Number.isNaN(y)) {
    out.textContent = "Please enter two valid numbers.";
  } else if (x === y) {
    out.textContent = "Both numbers are equal (" + x + ").";
  } else {
    out.textContent = "Maximum of " + x + " and " + y + " is " + (x > y ? x : y) + ".";
  }
});
