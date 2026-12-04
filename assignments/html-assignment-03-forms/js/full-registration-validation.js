// Advanced Q1 — HTML5 validation plus a JavaScript password-match check
const form = document.getElementById("reg-form");
const pwd = document.getElementById("rg-pass");
const confirmPwd = document.getElementById("rg-confirm");

function matchPasswords() {
  confirmPwd.setCustomValidity(confirmPwd.value === pwd.value ? "" : "Passwords must match");
}
pwd.addEventListener("input", matchPasswords);
confirmPwd.addEventListener("input", matchPasswords);
form.addEventListener("submit", matchPasswords, true); // runs before the demo submit logger
