// Q16 (page 1) — nothing to compute here; the form sends terms=10 to page 2.
// This script only makes sure the value is always 10, as the question requires.
document.getElementById("fib-form").addEventListener("submit", () => {
  document.getElementById("terms").value = "10";
});
