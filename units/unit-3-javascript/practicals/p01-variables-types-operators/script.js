// Unit 3 · Practical 1 — variables, data types and operators
const out = document.getElementById("ti-out");

function describe(value) {
  let kind = typeof value;
  if (value === null) kind = "null (typeof says \"object\" — a famous quirk)";
  else if (Array.isArray(value)) kind = "object (Array)";
  return [
    "value        : " + JSON.stringify(value),
    "typeof       : " + kind,
    "Number(v)    : " + Number(value),
    "String(v)    : " + JSON.stringify(String(value)),
    "Boolean(v)   : " + Boolean(value) + (Boolean(value) ? "  (truthy)" : "  (falsy)"),
  ].join("\n");
}

document.getElementById("ti").addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = document.getElementById("ti-in").value.trim();
  try {
    out.textContent = describe(JSON.parse(raw));
  } catch {
    out.textContent = "Not a JSON literal, so it is treated as a string:\n\n" + describe(raw);
  }
});

function runOperators() {
  const a = Number(document.getElementById("op-a").value);
  const b = Number(document.getElementById("op-b").value);
  const rows = [
    ["a + b", a + b], ["a - b", a - b], ["a * b", a * b], ["a / b", a / b],
    ["a % b", a % b], ["a ** b", a ** b],
    ["a > b", a > b], ["a === b", a === b], ["a != b", a != b],
    ["'5' == 5", "5" == 5], ["'5' === 5", "5" === 5],
    ["a > 0 && b > 0", a > 0 && b > 0], ["a > 0 || b > 0", a > 0 || b > 0], ["!(a > b)", !(a > b)],
    ["null ?? 'default'", null ?? "default"], ["'a' + a + b", "a" + a + b], ["a + b + 'a'", a + b + "a"],
  ];
  const tbody = document.querySelector("#op-table tbody");
  tbody.replaceChildren(...rows.map(([expr, val]) => {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    const td2 = document.createElement("td");
    td1.innerHTML = "<code></code>";
    td1.firstChild.textContent = expr;
    td2.textContent = JSON.stringify(val);
    tr.append(td1, td2);
    return tr;
  }));
}
document.getElementById("op-run").addEventListener("click", runOperators);
runOperators();

const course = "MCA";            // const: cannot be reassigned
let semester = 1;                // let: block-scoped, can change
semester = semester + 1;
var legacy = "function-scoped";  // var: avoid in modern code
const student = { name: "Riya", marks: [78, 85] };
student.marks.push(90);          // const object: contents can still change
document.getElementById("decl").textContent =
  "const course   = " + JSON.stringify(course) + "\n" +
  "let semester   = " + semester + "  (after semester = semester + 1)\n" +
  "var legacy     = " + JSON.stringify(legacy) + "\n" +
  "const student  = " + JSON.stringify(student) + "  (push() still allowed)\n" +
  "template literal → `${course} semester ${semester}` = " + `${course} semester ${semester}`;
