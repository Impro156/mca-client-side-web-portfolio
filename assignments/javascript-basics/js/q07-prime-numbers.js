// Q7 — prime numbers between 1 and 100
const list = document.getElementById("list");
let count = 0;
function isPrime(n) {
  if (n < 2) return false;
  for (let d = 2; d <= Math.sqrt(n); d++) {
    if (n % d === 0) return false;
  }
  return true;
}
for (let i = 1; i <= 100; i++) {
  if (isPrime(i)) {
    const li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
    count++;
  }
}
document.getElementById("count").textContent = count;
