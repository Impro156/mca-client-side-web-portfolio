// Basic Q9 — show the real current date inside <time>
const t = document.getElementById("today");
const now = new Date();
t.dateTime = now.toISOString().slice(0, 10);
t.textContent = now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
