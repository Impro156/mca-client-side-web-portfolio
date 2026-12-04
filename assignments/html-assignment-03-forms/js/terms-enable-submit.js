// Intermediate Q9 — enable Submit only while the terms checkbox is ticked
const terms = document.getElementById("terms");
const submitBtn = document.getElementById("terms-submit");
terms.addEventListener("change", () => {
  submitBtn.disabled = !terms.checked;
});
