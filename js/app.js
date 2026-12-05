// app.js: the Marks Tracker page (DOM code).
// Calculations live in calc.js.

const body = document.querySelector("#records-body");
const emptyMessage = document.querySelector("#empty-message");
const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");

let records = loadRecords() ?? [...sampleData];

const view = {
  course: "all",
  sort: "newest"
};
// ---------- Filtering and sorting ----------

const sorters = {
  newest:  (a, b) => b.date.localeCompare(a.date),

  highest: (a, b) =>
    percent(b.obtained, b.total) - percent(a.obtained, a.total),

  lowest: (a, b) =>
    percent(a.obtained, a.total) - percent(b.obtained, b.total),

  course: (a, b) =>
    a.course.localeCompare(b.course) || b.date.localeCompare(a.date),
};

function visibleRecords() {
  const list = view.course === "all"
    ? [...records]
    : records.filter(r => r.course === view.course);

  return list.sort(sorters[view.sort]);
}
// ---------- Drawing the page from the data ----------

function makeCell(text) {
  const td = document.createElement("td");
  td.textContent = text;
  return td;
}
function renderRow(record) {
  const pct = percent(record.obtained, record.total);

  const gradeCell = document.createElement("td");
  const badge = document.createElement("span");

  badge.className = "badge";
  badge.dataset.grade = letterGrade(pct);
  badge.textContent = letterGrade(pct);

  gradeCell.append(badge);

  const actionCell = document.createElement("td");
  const button = document.createElement("button");

  button.type = "button";
  button.className = "remove";
  button.dataset.id = record.id;
  button.textContent = "Remove";
  button.setAttribute("aria-label", `Remove ${record.course} ${record.type}`);

  actionCell.append(button);

  const tr = document.createElement("tr");

  tr.append(
    makeCell(record.course),
    makeCell(record.type),
    makeCell(`${record.obtained}/${record.total}`),
    makeCell(pct.toFixed(1) + "%"),
    gradeCell,
    makeCell(record.date),
    actionCell
  );

  return tr;
}
function renderStats(list) {
  const s = summarise(list);

  document.querySelector("#stat-count").textContent = s.count;
  document.querySelector("#stat-average").textContent = s.average.toFixed(1) + "%";
  document.querySelector("#stat-best").textContent = s.best.toFixed(1) + "%";
  document.querySelector("#stat-passed").textContent = s.passed;
}
function renderCourseOptions() {
  const courses = [...new Set(records.map(r => r.course))].sort();

  if (view.course !== "all" && !courses.includes(view.course)) {
    view.course = "all";
  }

  courseSelect.innerHTML = '<option value="all">All courses</option>';

  courses.forEach(code => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = code;
    courseSelect.append(option);
  });

  courseSelect.value = view.course;
}
function render() {
  renderCourseOptions();

  const list = visibleRecords();

  body.innerHTML = "";

  list.forEach(r => body.append(renderRow(r)));

  emptyMessage.hidden = list.length > 0;

  renderStats(list);
}
// ---------- Controls ----------

courseSelect.addEventListener("change", () => {
  view.course = courseSelect.value;
  render();
});

sortSelect.addEventListener("change", () => {
  view.sort = sortSelect.value;
  render();
});

// ===== TASK 5: form code goes below this line =====
// ---------- Form submission and validation ----------

const form = document.querySelector("#record-form");
const formMessage = document.querySelector("#form-message");

function nextId() {
  return records.length
    ? Math.max(...records.map(r => r.id)) + 1
    : 1;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());

  const errors = validateRecord({
    course: data.course.trim().toUpperCase(),
    type: data.type,
    obtained: Number(data.obtained),
    total: Number(data.total),
    date: data.date
  });

  document.querySelectorAll(".error").forEach(el => {
    el.textContent = "";
  });

  Object.entries(errors).forEach(([field, message]) => {
    const errorElement = document.querySelector(`#${field}-error`);
    if (errorElement) errorElement.textContent = message;
  });

  if (Object.keys(errors).length > 0) {
    formMessage.textContent = "Please correct the errors.";
    return;
  }

  records.push({
    id: nextId(),
    course: data.course.trim().toUpperCase(),
    type: data.type,
    obtained: Number(data.obtained),
    total: Number(data.total),
    date: data.date
  });

  saveRecords(records);

  form.reset();
  formMessage.textContent = "Record added successfully.";
  render();
});


// ===== TASK 6: storage and data tools go below this line =====


<section class="panel" aria-labelledby="data-title">
  <h2 id="data-title">Backup and restore</h2>

  <div class="actions">
    <button type="button" class="btn" id="export-json">Export JSON</button>
    <button type="button" class="btn secondary" id="import-json">Import JSON</button>
    <button type="button" class="btn secondary" id="reset-sample">Load sample data</button>
    <button type="button" class="btn danger" id="clear-all">Clear all</button>
  </div>

  <label for="json-box">JSON data</label>
  <textarea id="json-box" rows="8" spellcheck="false"></textarea>

  <p id="data-message" role="status"></p>
</section>
// ---------- Remove, clear, export and import ----------

body.addEventListener("click", (event) => {
  const button = event.target.closest(".remove");
  if (!button) return;

  const id = Number(button.dataset.id);

  records = records.filter(r => r.id !== id);

  saveRecords(records);
  render();
});

const jsonBox = document.querySelector("#json-box");
const dataMessage = document.querySelector("#data-message");

// Export JSON
document.querySelector("#export-json").addEventListener("click", () => {
  jsonBox.value = JSON.stringify(records, null, 2);
  dataMessage.textContent = `Exported ${records.length} records.`;
});

// Import JSON
document.querySelector("#import-json").addEventListener("click", () => {
  const result = parseImport(jsonBox.value);

  dataMessage.textContent = result.message;

  if (!result.ok) return;

  records = result.records;
  saveRecords(records);
  render();
});

// Load sample data
document.querySelector("#reset-sample").addEventListener("click", () => {
  records = [...sampleData];
  saveRecords(records);
  render();

  dataMessage.textContent = "Sample data loaded.";
});

// Clear all records
document.querySelector("#clear-all").addEventListener("click", () => {
  if (!confirm("Delete all records?")) return;

  records = [];
  saveRecords(records);
  render();

  dataMessage.textContent = "All records deleted.";
});
render();


