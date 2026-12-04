// Q5 — even numbers between 1 and 100
const list = document.getElementById("list");
let count = 0;
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    const li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
    count++;
  }
}
document.getElementById("count").textContent = count;
