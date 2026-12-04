// Unit 3 · Practical 5 — data-driven, filterable content
const courses = [
  { code: 101, title: "Object Oriented Programming using Java", type: "Core", credits: 3 },
  { code: 102, title: "Applied Database Management Systems (Oracle)", type: "Core", credits: 4 },
  { code: 103, title: "Computer Organization and Architecture", type: "Core", credits: 3 },
  { code: 104, title: "Lab on Object Oriented Programming using Java", type: "Lab", credits: 2 },
  { code: 105, title: "Client-Side Web Development", type: "Lab", credits: 3 },
  { code: 106, title: "Python Programming", type: "Lab", credits: 2 },
  { code: 107, title: "Soft Skills for Computing Professionals", type: "Skill", credits: 2 },
  { code: 108, title: "Organizational Behaviour", type: "Skill", credits: 2 },
  { code: 109, title: "Open Course", type: "Skill", credits: 2 },
];

const q = document.getElementById("dc-q");
const cat = document.getElementById("dc-cat");
const sort = document.getElementById("dc-sort");
const list = document.getElementById("dc-list");
const count = document.getElementById("dc-count");
const tpl = document.getElementById("dc-card");

function render() {
  const term = q.value.trim().toLowerCase();
  const shown = courses
    .filter((c) => cat.value === "all" || c.type === cat.value)
    .filter((c) => c.title.toLowerCase().includes(term) || String(c.code).includes(term))
    .sort((a, b) => sort.value === "title" ? a.title.localeCompare(b.title) : b[sort.value] - a[sort.value] || a.code - b.code);
  if (sort.value === "code") shown.reverse();

  list.replaceChildren(...shown.map((c) => {
    const node = tpl.content.cloneNode(true);
    node.querySelector(".code").textContent = "Course " + c.code;
    node.querySelector(".title").textContent = c.title;
    node.querySelector(".meta").textContent = c.type + " · " + c.credits + " credits";
    return node;
  }));
  const credits = shown.reduce((s, c) => s + c.credits, 0);
  count.textContent = shown.length + " of " + courses.length + " courses shown · " + credits + " credits";
}

[q, cat, sort].forEach((el) => el.addEventListener("input", render));
render();
