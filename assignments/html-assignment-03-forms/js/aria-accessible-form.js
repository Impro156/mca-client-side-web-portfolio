// Advanced Q7 — announce validation errors to assistive technology
const form = document.getElementById("ac-form");
const email = document.getElementById("ac-email");
const err = document.getElementById("ac-email-err");
const name = document.getElementById("ac-name");

form.addEventListener("submit", (e) => {
  let firstBad = null;
  [name, email].forEach((field) => {
    const bad = !field.checkValidity();
    field.setAttribute("aria-invalid", String(bad));
    if (bad && !firstBad) firstBad = field;
  });
  err.textContent = email.checkValidity() ? "" : "Please enter a valid email address.";
  if (firstBad) {
    e.preventDefault();
    e.stopImmediatePropagation();
    firstBad.focus();
  }
}, true);
