// Q12 — current date and time in a message box (alert)
document.getElementById("dt-btn").addEventListener("click", () => {
  const now = new Date();
  const text = "Date: " + now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
    "\nTime: " + now.toLocaleTimeString("en-IN");
  alert(text);
  document.getElementById("dt-last").textContent = "Last shown:\n" + text;
});
