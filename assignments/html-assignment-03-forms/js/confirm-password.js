// Intermediate Q13 — Confirm Password must match Password
const pass = document.getElementById("cp-pass");
const confirmBox = document.getElementById("cp-confirm");
const status = document.getElementById("cp-status");

function checkMatch() {
  if (confirmBox.value && confirmBox.value !== pass.value) {
    confirmBox.setCustomValidity("Passwords do not match");
    status.className = "msg-error";
    status.textContent = "Passwords do not match.";
  } else {
    confirmBox.setCustomValidity("");
    status.className = "msg-ok";
    status.textContent = confirmBox.value ? "Passwords match." : "";
  }
}
pass.addEventListener("input", checkMatch);
confirmBox.addEventListener("input", checkMatch);
