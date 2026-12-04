// Advanced Q9 — live preview of the picture and theme colour
const pic = document.getElementById("ps-pic");
const preview = document.getElementById("ps-preview");
const theme = document.getElementById("ps-theme");
const card = document.getElementById("ps-card");

pic.addEventListener("change", () => {
  const file = pic.files[0];
  if (file && file.type.startsWith("image/")) {
    preview.src = URL.createObjectURL(file);
  }
});
function applyTheme() {
  card.style.borderColor = theme.value;
  card.style.boxShadow = "inset 6px 0 0 " + theme.value;
}
theme.addEventListener("input", applyTheme);
applyTheme();
