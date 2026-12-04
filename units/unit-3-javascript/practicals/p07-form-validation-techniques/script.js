// Unit 3 · Practical 7 — validation with the Constraint Validation API + custom rules
const form = document.getElementById("fv");
const fields = ["fv-user", "fv-email", "fv-pass", "fv-age"].map((id) => document.getElementById(id));

function messageFor(input) {
  const v = input.validity;
  if (v.valueMissing) return "This field is required.";
  if (v.tooShort) return "Use at least " + input.minLength + " characters.";
  if (v.tooLong) return "Use at most " + input.maxLength + " characters.";
  if (v.typeMismatch) return "Enter a valid email address.";
  if (v.patternMismatch) return "Only lowercase letters, digits and _ are allowed.";
  if (v.rangeUnderflow) return "Must be at least " + input.min + ".";
  if (v.rangeOverflow) return "Must be at most " + input.max + ".";
  if (v.customError) return input.validationMessage;
  return "";
}

function strength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function check(input) {
  if (input.id === "fv-pass") {
    const s = strength(input.value);
    document.getElementById("fv-meter").value = s;
    document.getElementById("fv-meter-label").textContent = "Strength: " + ["–", "weak", "fair", "good", "strong"][s];
    // custom rule on top of HTML5: need a number and a capital letter
    input.setCustomValidity(input.value && s < 3 ? "Add a capital letter and a number." : "");
  }
  const msg = messageFor(input);
  document.getElementById(input.id + "-err").textContent = msg;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}

fields.forEach((f) => {
  f.addEventListener("blur", () => check(f));                     // validate when leaving a field
  f.addEventListener("input", () => { if (f.getAttribute("aria-invalid")) check(f); });  // re-check while fixing
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = fields.map(check);
  const result = document.getElementById("fv-result");
  if (results.every(Boolean)) {
    result.className = "msg-ok";
    result.textContent = "All checks passed — form.checkValidity() is " + form.checkValidity() + ".";
  } else {
    result.className = "msg-error";
    result.textContent = "Please fix " + results.filter((r) => !r).length + " field(s).";
    fields[results.indexOf(false)].focus();
  }
});
