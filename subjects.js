const subjectForm = document.getElementById("subject-form");
const subjectInput = document.getElementById("subject-input");
const subjectList = document.getElementById("subject-list");

// we use separate lists for each account, and one for guests
function storageKey() {
  return "focusflow-subjects-" + (user ? user.id : "guest");
}
// localStorage holds only text, so convert with JSON
function loadSubjects() {
  return JSON.parse(localStorage.getItem(storageKey()) || "[]");
}
function saveSubjects(subjects) {
  localStorage.setItem(storageKey(), JSON.stringify(subjects));
  showSubjects();
}
function makeButton(label, action) {
  const button = document.createElement("button");
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}
// Rebuild the list on screen from the saved data
function showSubjects() {
  subjectList.innerHTML = "";
  loadSubjects().forEach((subject) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = subject.name; // shows input as plain text, never as HTML
    item.append(
      name,
      makeButton("Edit", () => editSubject(subject.id)),
      makeButton("Delete", () => deleteSubject(subject.id))
    );
    subjectList.append(item);
  });
  showTracker();
}
function editSubject(id) {
  const subjects = loadSubjects();
  const subject = subjects.find((s) => s.id === id);
  const newName = prompt("Rename subject", subject.name);
  if (newName && newName.trim()) { // ignore Cancel or blank
    subject.name = newName.trim();
    saveSubjects(subjects);
  }
}
function deleteSubject(id) {
  if (confirm("Delete this subject?")) {
    saveSubjects(loadSubjects().filter((s) => s.id !== id)); // keep all others
  }
}
subjectForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page reloading
  const name = subjectInput.value.trim(); // remove extra spaces
  if (!name) return;
  saveSubjects([...loadSubjects(), { id: Date.now(), name }]); // old list + new one
  subjectForm.reset(); // empty the box
});