// Q16 (page 2) — read the number of terms from the URL and show the series
function fibonacci(count) {
  const series = [];
  let a = 0, b = 1;
  for (let i = 0; i < count; i++) {
    series.push(a);
    [a, b] = [b, a + b];
  }
  return series;
}
const params = new URLSearchParams(window.location.search);
const count = Math.min(50, Math.max(1, parseInt(params.get("terms"), 10) || 10));
document.getElementById("fib-box").value = fibonacci(count).join(", ");
document.getElementById("fib-count").textContent = count;
document.getElementById("back").addEventListener("click", () => {
  if (document.referrer && history.length > 1) history.back();
  else window.location.href = "q16-fibonacci-two-pages.html";
});
