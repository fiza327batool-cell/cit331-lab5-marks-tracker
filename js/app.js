// app.js: the Marks Tracker page (DOM code).
// Calculations live in calc.js.

const body = document.querySelector("#records-body");
const emptyMessage = document.querySelector("#empty-message");
const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");

let records = [...sampleData];

const view = {
  course: "all",
  sort: "newest"
};