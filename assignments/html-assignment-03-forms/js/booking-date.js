// Advanced Q8 — booking date cannot be in the past
const dateInput = document.getElementById("bk-date");
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = today;
dateInput.value = today;
dateInput.title = "Choose " + today + " or a later date";
