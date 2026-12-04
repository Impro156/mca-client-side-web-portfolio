// Unit 3 · Practical 8 — To-do list application with localStorage
const KEY = "mca-portfolio-tasks";
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-text");
const priority = document.getElementById("todo-pri");
const list = document.getElementById("todo-list");
const count = document.getElementById("todo-count");
const empty = document.getElementById("todo-empty");
let filter = "all";

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch { /* storage blocked or corrupt — start fresh */ }
  return [
    { id: 1, text: "Finish HTML Assignment 4", done: true, priority: "normal" },
    { id: 2, text: "Practise Flexbox layouts", done: false, priority: "high" },
    { id: 3, text: "Write JavaScript journal", done: false, priority: "normal" },
  ];
}
let tasks = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch { /* ignore */ }
}

function render() {
  const visible = tasks.filter((t) => filter === "all" || (filter === "done" ? t.done : !t.done));
  list.replaceChildren(...visible.map((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    li.className = (t.done ? "done " : "") + (t.priority === "high" ? "high" : "");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = t.done;
    box.id = "task-" + t.id;
    const label = document.createElement("label");
    label.htmlFor = box.id;
    label.className = "t-text";
    label.textContent = t.text;                   // textContent: user text is never parsed as HTML
    const edit = document.createElement("button");
    edit.type = "button"; edit.dataset.act = "edit"; edit.textContent = "Edit";
    edit.setAttribute("aria-label", "Edit task: " + t.text);
    const del = document.createElement("button");
    del.type = "button"; del.dataset.act = "delete"; del.textContent = "Delete";
    del.setAttribute("aria-label", "Delete task: " + t.text);
    li.append(box, label, edit, del);
    return li;
  }));
  const left = tasks.filter((t) => !t.done).length;
  count.textContent = left + (left === 1 ? " task" : " tasks") + " left";
  empty.hidden = visible.length > 0;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, done: false, priority: priority.value });
  input.value = "";
  save(); render();
  input.focus();
});

list.addEventListener("change", (e) => {
  if (e.target.type !== "checkbox") return;
  const task = tasks.find((t) => t.id === Number(e.target.closest("li").dataset.id));
  task.done = e.target.checked;
  save(); render();
});

list.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const li = btn.closest("li");
  const task = tasks.find((t) => t.id === Number(li.dataset.id));
  if (btn.dataset.act === "delete") {
    tasks = tasks.filter((t) => t !== task);
    save(); render();
  } else if (btn.dataset.act === "edit") {
    const field = document.createElement("input");
    field.type = "text";
    field.value = task.text;
    field.setAttribute("aria-label", "Edit task text");
    li.querySelector(".t-text").replaceWith(field);
    field.focus();
    const commit = () => {
      const v = field.value.trim();
      if (v) task.text = v;
      save(); render();
    };
    field.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") commit();
      if (ev.key === "Escape") render();
    });
    field.addEventListener("blur", commit, { once: true });
  }
});

document.querySelector(".filters").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  filter = btn.dataset.filter;
  document.querySelectorAll(".filters button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  render();
});

document.getElementById("todo-clear").addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  save(); render();
});

render();
