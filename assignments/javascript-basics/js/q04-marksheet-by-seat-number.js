// Q4 — look up a student by seat number and build the marksheet table
const students = [
  { seat: "1001", name: "Aarav Sharma",  marks: { "OOP using Java": 78, "Applied DBMS": 82, "Computer Organization": 69, "Client-Side Web Dev": 91, "Python Programming": 85 } },
  { seat: "1002", name: "Ananya Patil",  marks: { "OOP using Java": 88, "Applied DBMS": 79, "Computer Organization": 74, "Client-Side Web Dev": 95, "Python Programming": 90 } },
  { seat: "1003", name: "Rohan Mehta",   marks: { "OOP using Java": 45, "Applied DBMS": 38, "Computer Organization": 52, "Client-Side Web Dev": 61, "Python Programming": 49 } },
  { seat: "1004", name: "Sneha Joshi",   marks: { "OOP using Java": 67, "Applied DBMS": 71, "Computer Organization": 80, "Client-Side Web Dev": 84, "Python Programming": 77 } },
];
const PASS = 40;

function grade(p) {
  if (p >= 75) return "Distinction";
  if (p >= 60) return "First Class";
  if (p >= 50) return "Second Class";
  if (p >= 40) return "Pass Class";
  return "Fail";
}

document.getElementById("ms-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const seat = document.getElementById("seat").value.trim();
  const out = document.getElementById("ms-out");
  const s = students.find((st) => st.seat === seat);
  out.replaceChildren();
  if (!s) {
    const p = document.createElement("p");
    p.className = "msg-error";
    p.textContent = "No student found with seat number " + seat + ".";
    out.append(p);
    return;
  }
  const subjects = Object.entries(s.marks);
  const total = subjects.reduce((sum, [, m]) => sum + m, 0);
  const pct = total / subjects.length;
  const failed = subjects.some(([, m]) => m < PASS);

  const table = document.createElement("table");
  table.innerHTML =
    "<caption>Marksheet — MCA Semester I</caption>" +
    "<thead><tr><th scope='col'>Subject</th><th scope='col'>Max</th><th scope='col'>Obtained</th><th scope='col'>Status</th></tr></thead>";
  const tbody = document.createElement("tbody");
  subjects.forEach(([sub, m]) => {
    const tr = document.createElement("tr");
    [sub, 100, m, m >= PASS ? "Pass" : "Fail"].forEach((val, i) => {
      const cell = document.createElement(i === 0 ? "th" : "td");
      if (i === 0) cell.scope = "row";
      cell.textContent = val;
      tr.append(cell);
    });
    tbody.append(tr);
  });
  table.append(tbody);
  const tfoot = document.createElement("tfoot");
  tfoot.innerHTML = "<tr><th scope='row'>Total</th><td>" + subjects.length * 100 + "</td><td>" + total +
    "</td><td>" + pct.toFixed(2) + "%</td></tr>";
  table.append(tfoot);

  const info = document.createElement("p");
  info.innerHTML = "<strong>Seat no:</strong> " + s.seat + " &nbsp; <strong>Name:</strong> " + s.name;
  const res = document.createElement("p");
  res.innerHTML = "<strong>Result:</strong> " + (failed ? "FAIL (ATKT)" : grade(pct));
  const wrap = document.createElement("div");
  wrap.className = "table-scroll";
  wrap.append(table);
  out.append(info, wrap, res);
});
