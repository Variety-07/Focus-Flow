const subjectSelect = document.getElementById("subject-select");
const timeText = document.getElementById("time");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const finishBtn = document.getElementById("finish-btn");
const todayText = document.getElementById("today");
const totalsList = document.getElementById("totals");
const historyList = document.getElementById("history");

let startedAt = null;     // when the timer last started (null = not running)
let savedMs = 0;          // time collected before pausing, in milliseconds
let ticker = null;        // the repeating screen update
let activeSubject = null; // the subject being studied

function elapsed() {
  return savedMs + (startedAt ? Date.now() - startedAt : 0);
}
// Turn milliseconds into hh:mm:ss
function format(ms) {
  const s = Math.floor(ms / 1000);
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
function sessionsKey() {
  return "focusflow-sessions-" + (user ? user.id : "guest");
}
function loadSessions() {
  return JSON.parse(localStorage.getItem(sessionsKey()) || "[]");
}
function updateTimer() {
  timeText.textContent = format(pomoToggle.checked ? Math.max(0, workMs() - elapsed()) : elapsed());
  startBtn.disabled = startedAt !== null;
  pauseBtn.disabled = startedAt === null;
  finishBtn.disabled = activeSubject === null;
  subjectSelect.disabled = activeSubject !== null; // lock during a session
  pomoToggle.disabled = workInput.disabled = activeSubject !== null;
  if (pomoToggle.checked && activeSubject && elapsed() >= workMs()) {
    completeSession(workMs());
    startBreak();
  }
}
function resetTimer() {
  clearInterval(ticker);
  startedAt = null;
  savedMs = 0;
  activeSubject = null;
  updateTimer();
}
startBtn.addEventListener("click", () => {
  stopBreak();
  askPermission();
  if (!activeSubject) {
    activeSubject = loadSubjects().find((s) => s.id === Number(subjectSelect.value));
  }
  if (!activeSubject) return alert("Add a subject first");
  startedAt = Date.now();
  ticker = setInterval(updateTimer, 500); // refresh twice a second
  updateTimer();
});
pauseBtn.addEventListener("click", () => {
  savedMs = elapsed();
  startedAt = null;
  clearInterval(ticker);
  updateTimer();
});
function completeSession(ms) {
  const session = { subjectId: activeSubject.id, name: activeSubject.name, ms: ms, date: Date.now() };
  localStorage.setItem(sessionsKey(), JSON.stringify([...loadSessions(), session]));
  resetTimer();
  showTracker();
  pushData();
}
finishBtn.addEventListener("click", () => completeSession(elapsed()));
function addRow(list, text) {
  const item = document.createElement("li");
  item.textContent = text;
  list.append(item);
}
function showTracker() {
  // refill the dropdown, keeping the current choice
  const chosen = subjectSelect.value;
  const subjects = loadSubjects();
  subjectSelect.innerHTML = "";
  subjects.forEach((s) => subjectSelect.add(new Option(s.name, s.id)));
  if (subjects.some((s) => String(s.id) === chosen)) subjectSelect.value = chosen;

  const sessions = loadSessions();
  const today = new Date().toDateString();
  let todayMs = 0;
  const totals = {}; // one entry per subject id
  historyList.innerHTML = "";
  totalsList.innerHTML = "";

  sessions.forEach((s) => {
    if (new Date(s.date).toDateString() === today) todayMs += s.ms;
    if (!totals[s.subjectId]) totals[s.subjectId] = { name: s.name, ms: 0 };
    totals[s.subjectId].ms += s.ms;
  });
  todayText.textContent = "Today: " + format(todayMs);
  Object.values(totals).forEach((t) => addRow(totalsList, t.name + ": " + format(t.ms)));
[...sessions].reverse().forEach((s) => {
    addRow(historyList, s.name + " · " + format(s.ms) + " · " + new Date(s.date).toLocaleDateString());
    historyList.lastChild.append(makeButton("Delete", () => deleteSession(s.date)));
  });
  showProgress(sessions);
  updateTimer();

function deleteSession(date) {
  if (!confirm("Delete this session?")) return;
  const remaining = loadSessions().filter((s) => s.date !== date); // keep the others
  localStorage.setItem(sessionsKey(), JSON.stringify(remaining));
  showTracker();
  pushData(); // update the cloud too
}
}