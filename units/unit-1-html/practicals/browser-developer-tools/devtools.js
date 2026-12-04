// Unit 1 practical — generates console output to inspect in DevTools
document.getElementById("log-btn").addEventListener("click", () => {
  console.log("console.log: normal message");
  console.info("console.info: information");
  console.warn("console.warn: a warning (yellow)");
  console.table([{ unit: 1, topic: "HTML5" }, { unit: 2, topic: "CSS3" }, { unit: 3, topic: "JavaScript" }]);
  console.log("The inspected element:", document.getElementById("inspect-me"));
  document.getElementById("log-hint").textContent =
    "4 messages and a table were written. Open DevTools → Console (F12) to see them.";
});
