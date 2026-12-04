// Q8 — multiplication tables from 1 to 30
const container = document.getElementById("tables");
for (let n = 1; n <= 30; n++) {
  const table = document.createElement("table");
  const caption = table.createCaption();
  caption.textContent = "Table of " + n;
  const tbody = table.createTBody();
  for (let i = 1; i <= 10; i++) {
    const row = tbody.insertRow();
    row.insertCell().textContent = n + " × " + i;
    row.insertCell().textContent = "= " + n * i;
  }
  container.appendChild(table);
}
