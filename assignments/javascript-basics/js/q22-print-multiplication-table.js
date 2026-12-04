// Q22 — print the table in a textarea; invalid input turns the background red
const input = document.getElementById("pt-num");
const area = document.getElementById("pt-area");

document.getElementById("pt-btn").addEventListener("click", () => {
  const raw = input.value.trim();
  const n = Number(raw);
  if (raw === "" || Number.isNaN(n)) {
    document.body.style.backgroundColor = "red";   // page background
    input.style.backgroundColor = "red";           // and the offending text box
    input.style.color = "#fff";
    area.value = "";
    alert("Please enter a valid number.");
    input.focus();
    return;
  }
  document.body.style.backgroundColor = "";
  input.style.backgroundColor = "";
  input.style.color = "";
  let lines = "";
  for (let i = 1; i <= 10; i++) {
    lines += n + " x " + i + " = " + n * i + "\n";
  }
  area.value = lines;
});
