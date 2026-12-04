// Q21 — find every "m", replace it with "a"
document.getElementById("rm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = document.getElementById("rm-text").value;
  const out = document.getElementById("rm-out");
  const positions = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] === "m") positions.push(i);
  }
  const modified = text.replaceAll("m", "a");

  out.replaceChildren();
  const p1 = document.createElement("p");
  p1.textContent = "Occurrences of 'm': " + positions.length +
    (positions.length ? " (at index " + positions.join(", ") + ")" : "");
  const p2 = document.createElement("p");
  p2.append("Original: ");
  const p3 = document.createElement("p");
  p3.append("Modified: ");
  [...text].forEach((ch, i) => {
    if (positions.includes(i)) {
      const m1 = document.createElement("mark"); m1.textContent = ch; p2.append(m1);
      const m2 = document.createElement("mark"); m2.textContent = "a"; p3.append(m2);
    } else {
      p2.append(ch); p3.append(ch);
    }
  });
  const p4 = document.createElement("p");
  p4.textContent = "Modified string: " + modified;
  out.append(p1, p2, p3, p4);
});
