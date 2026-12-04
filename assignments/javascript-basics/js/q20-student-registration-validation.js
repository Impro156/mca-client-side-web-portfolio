// Q20 — validate required fields, email and mobile number
const form = document.getElementById("sr");
const errorList = document.getElementById("sr-errors");
const ok = document.getElementById("sr-ok");

const rules = [
  { id: "sr-name",   test: (v) => v !== "",                                 msg: "Full name is required." },
  { id: "sr-name",   test: (v) => v === "" || /^[A-Za-z .]{3,}$/.test(v),   msg: "Name must have at least 3 letters." },
  { id: "sr-email",  test: (v) => v !== "",                                 msg: "Email is required." },
  { id: "sr-email",  test: (v) => v === "" || /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v), msg: "Email address is not valid." },
  { id: "sr-mobile", test: (v) => v !== "",                                 msg: "Mobile number is required." },
  { id: "sr-mobile", test: (v) => v === "" || /^[6-9][0-9]{9}$/.test(v),     msg: "Mobile must be 10 digits starting with 6, 7, 8 or 9." },
  { id: "sr-course", test: (v) => v !== "",                                 msg: "Please select a course." },
];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorList.replaceChildren();
  ok.textContent = "";
  form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  let firstBad = null;
  rules.forEach((r) => {
    const field = document.getElementById(r.id);
    if (!r.test(field.value.trim())) {
      const li = document.createElement("li");
      li.textContent = r.msg;
      errorList.append(li);
      field.setAttribute("aria-invalid", "true");
      if (!firstBad) firstBad = field;
    }
  });
  if (firstBad) firstBad.focus();
  else ok.textContent = "Registration successful for " + document.getElementById("sr-name").value.trim() + ".";
});
form.addEventListener("reset", () => { errorList.replaceChildren(); ok.textContent = ""; });
