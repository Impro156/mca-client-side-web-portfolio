// Q2 — Website registration with per-field error messages
const form = document.getElementById("reg");
const out = document.getElementById("rg-out");
const $ = (id) => document.getElementById(id);

function setError(id, message) {
  form.querySelector('[data-for="' + id + '"]').textContent = message;
  $(id).setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}

function age(dateString) {
  const dob = new Date(dateString);
  const now = new Date();
  let years = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) years--;
  return years;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = $("rg-user").value.trim();
  const email = $("rg-email").value.trim();
  const pass = $("rg-pass").value;
  const cpass = $("rg-cpass").value;
  const dob = $("rg-dob").value;
  let ok = true;

  ok = setError("rg-user", !user ? "Username is required." :
    !/^[A-Za-z0-9_]{4,15}$/.test(user) ? "4–15 letters, digits or underscore." : "") && ok;
  ok = setError("rg-email", !email ? "Email is required." :
    !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email) ? "Enter a valid email address." : "") && ok;
  ok = setError("rg-pass", pass.length < 8 ? "Password must be at least 8 characters." : "") && ok;
  ok = setError("rg-cpass", cpass !== pass || !cpass ? "Passwords do not match." : "") && ok;
  ok = setError("rg-dob", !dob ? "Date of birth is required." : age(dob) < 13 ? "You must be at least 13 years old." : "") && ok;
  ok = setError("rg-terms", !$("rg-terms").checked ? "You must accept the terms." : "") && ok;

  out.textContent = ok ? "Registration successful! Welcome, " + user + "." : "Please correct the highlighted fields.";
  if (!ok) form.querySelector('[aria-invalid="true"]').focus();
});
