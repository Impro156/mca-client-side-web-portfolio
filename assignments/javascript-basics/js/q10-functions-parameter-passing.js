// Q10 — functions with different kinds of parameter passing
const out = document.getElementById("fn-out");
const num = (id) => Number(document.getElementById(id).value);

// 1. Simple parameters
function add(a, b) {
  return a + b;
}

// 2. Default parameter
function greet(name = "Student") {
  return "Hello, " + name + "!";
}

// 3. Rest parameter: any number of arguments
function sumAll(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

// 4. Primitives are passed by value
function doubleIt(x) {
  x = x * 2;
  return x;
}

// 5. Objects are passed by reference (a copy of the reference)
function addBonus(student) {
  student.marks += 5;
}

// 6. A function passed as a parameter (callback)
function applyOperation(a, b, operation) {
  return operation(a, b);
}

const demos = {
  basic() {
    const a = num("fn-a"), b = num("fn-b");
    return "add(" + a + ", " + b + ") = " + add(a, b);
  },
  default() {
    const name = document.getElementById("fn-name").value.trim();
    return name ? 'greet("' + name + '") → ' + greet(name) : "greet() → " + greet() + "   (default value used)";
  },
  rest() {
    const a = num("fn-a"), b = num("fn-b");
    return "sumAll(" + [a, b, 10, 20].join(", ") + ") = " + sumAll(a, b, 10, 20);
  },
  value() {
    let x = num("fn-a");
    const result = doubleIt(x);
    return "x before call = " + x + "\ndoubleIt(x) returned " + result + "\nx after call  = " + x + "   (unchanged: primitives are copied)";
  },
  reference() {
    const s = { name: "Riya", marks: num("fn-a") };
    const before = s.marks;
    addBonus(s);
    return "student.marks before = " + before + "\naddBonus(student)\nstudent.marks after  = " + s.marks + "   (changed: the function received a reference)";
  },
  callback() {
    const a = num("fn-a"), b = num("fn-b");
    return "applyOperation(a, b, (x, y) => x * y) = " + applyOperation(a, b, (x, y) => x * y) +
      "\napplyOperation(a, b, Math.max)       = " + applyOperation(a, b, Math.max);
  },
};

document.querySelectorAll("[data-demo]").forEach((btn) => {
  btn.addEventListener("click", () => { out.textContent = demos[btn.dataset.demo](); });
});
