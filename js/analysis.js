// analysis.js: practise array methods on sampleData.
const out = document.querySelector("#out");

function show(label, value) {
  const text = typeof value === "object"
    ? JSON.stringify(value)
    : String(value);

  out.textContent += label + ": " + text + "\n";
  console.log(label, value);
}

const pct = (r) => Math.round((r.obtained / r.total) * 100);

show("K0 records", sampleData.length);
// ---------- K. map: transform every record ----------
const percentages = sampleData.map(pct);
show("K1 percentages", percentages);

const labels = sampleData.map(r => `${r.course} ${r.type}`);
show("K2 first three labels", labels.slice(0, 3));