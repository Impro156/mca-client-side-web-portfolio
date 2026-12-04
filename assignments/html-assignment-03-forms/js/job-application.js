// Advanced Q5 — "accept" is only a hint, so the extension is also checked here
const resume = document.getElementById("ja-cv");
const msg = document.getElementById("ja-msg");
const allowed = ["pdf", "doc", "docx"];

resume.addEventListener("change", () => {
  const file = resume.files[0];
  if (!file) return;
  const ext = file.name.split(".").pop().toLowerCase();
  if (!allowed.includes(ext)) {
    resume.setCustomValidity("Only PDF or DOC/DOCX files are allowed");
    msg.textContent = '"' + file.name + '" is not allowed. Choose a PDF or DOC/DOCX file.';
  } else {
    resume.setCustomValidity("");
    msg.textContent = "";
  }
});
