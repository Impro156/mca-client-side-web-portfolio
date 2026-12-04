// Unit 3 · Practical 4 — selecting and modifying elements
const log = document.getElementById("dom-log");
const headline = document.getElementById("headline");           // by id
const pic = document.querySelector("#pic");                       // CSS selector, first match
const list = document.querySelector("#items");
let added = 0;

const actions = {
  text() {
    headline.textContent = document.getElementById("new-text").value;
    return "headline.textContent = input value  (text only, tags are shown literally)";
  },
  html() {
    headline.innerHTML = "Welcome to the <em>DOM</em> lab";
    return "headline.innerHTML = 'Welcome to the <em>DOM</em> lab'  (parses HTML — never use with user input)";
  },
  style() {
    headline.style.color = headline.style.color ? "" : "#b4441b";
    return "headline.style.color toggled";
  },
  class() {
    const on = headline.classList.toggle("boxed");
    return "headline.classList.toggle('boxed') → " + on;
  },
  all() {
    const paras = document.querySelectorAll(".para");                // NodeList of all matches
    paras.forEach((p, i) => { p.textContent = "Paragraph " + (i + 1) + " updated via querySelectorAll"; });
    return "querySelectorAll('.para') found " + paras.length + " elements";
  },
  attr() {
    const next = pic.getAttribute("src").includes("library") ? "computer-lab" : "library";
    pic.setAttribute("src", "../../../../assets/img/" + next + ".svg");
    pic.setAttribute("alt", next.replace("-", " "));
    return "pic.setAttribute('src', …" + next + ".svg')";
  },
  add() {
    const li = document.createElement("li");
    li.textContent = "New item " + (++added);
    list.append(li);
    return "createElement('li') + list.append(li) → " + list.children.length + " items";
  },
  remove() {
    const last = list.lastElementChild;
    if (!last) return "Nothing left to remove";
    last.remove();
    return "list.lastElementChild.remove() → " + list.children.length + " items";
  },
};

document.querySelector(".btns").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (btn) log.textContent = actions[btn.dataset.act]();
});
