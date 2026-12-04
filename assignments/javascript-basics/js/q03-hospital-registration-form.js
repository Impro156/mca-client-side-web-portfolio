// Q3 — Hospital registration: validate, then print a registration slip
const form = document.getElementById("hosp");
const errors = document.getElementById("h-errors");
const slip = document.getElementById("h-slip");
let counter = 1;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = (id) => document.getElementById(id).value.trim();
  const gender = form.querySelector('input[name="h-gender"]:checked');
  const problems = [];
  if (!v("h-name")) problems.push("patient name");
  const age = Number(v("h-age"));
  if (v("h-age") === "" || !Number.isInteger(age) || age < 0 || age > 120) problems.push("valid age (0–120)");
  if (!gender) problems.push("gender");
  if (!v("h-blood")) problems.push("blood group");
  if (!/^[6-9][0-9]{9}$/.test(v("h-phone"))) problems.push("10-digit mobile number");
  if (!v("h-dept")) problems.push("department");

  if (problems.length) {
    errors.textContent = "Please provide: " + problems.join(", ") + ".";
    slip.textContent = "";
    return;
  }
  errors.textContent = "";
  const id = "CCH-" + new Date().getFullYear() + "-" + String(counter++).padStart(4, "0");
  slip.textContent =
    "REGISTRATION SLIP\n" +
    "Patient ID : " + id + "\n" +
    "Name       : " + v("h-name") + "\n" +
    "Age/Gender : " + age + " / " + gender.value + "\n" +
    "Blood group: " + v("h-blood") + "\n" +
    "Mobile     : " + v("h-phone") + "\n" +
    "Department : " + v("h-dept") + "\n" +
    "Symptoms   : " + (v("h-symptoms") || "-") + "\n" +
    "Registered : " + new Date().toLocaleString("en-IN");
});
form.addEventListener("reset", () => { errors.textContent = ""; slip.textContent = ""; });
