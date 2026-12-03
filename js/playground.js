// playground.js: practice functions and objects.

const out = document.querySelector("#out");

function show(label, value) {
  const text = typeof value === "object"
    ? JSON.stringify(value)
    : String(value);

  out.textContent += label + ": " + text + "\n";

  console.log(label, value);
}
// ---------- A. Three ways to write a function ----------

// 1. Function Declaration
function percent(obtained, total) {
  return (obtained / total) * 100;
}

// 2. Function Expression
const letter = function (pct) {
  if (pct >= 85) return "A";
  if (pct >= 70) return "B";
  if (pct >= 60) return "C";
  if (pct >= 50) return "D";
  return "F";
};

// 3. Arrow Function
const isPass = (pct) => pct >= 50;

// Testing
show("A1 percent(42, 50)", percent(42, 50));
show("A2 letter(84)", letter(84));
show("A3 isPass(49)", isPass(49));