const goalInput = document.getElementById("goal-input");
const goalBar = document.getElementById("goal-bar");
const goalText = document.getElementById("goal-text");
const chart = document.getElementById("chart");

function goalKey() {
  return "focusflow-goal-" + (user ? user.id : "guest");
}
// Total minutes studied on one particular day
function minutesOn(sessions, day) {
  const ms = sessions
    .filter((s) => new Date(s.date).toDateString() === day.toDateString())
    .reduce((sum, s) => sum + s.ms, 0); // add up the durations
  return Math.floor(ms / 60000);
}
function showProgress(sessions) {
  const goal = Number(localStorage.getItem(goalKey())) || 60; // default 60
  const done = minutesOn(sessions, new Date());
  goalInput.value = goal;
  goalBar.value = (done / goal) * 100;
  goalText.textContent = done + " of " + goal + " minutes";

  const days = [];
  for (let i = 6; i >= 0; i--) { // 6 days ago up to today
    const day = new Date();
    day.setDate(day.getDate() - i);
    days.push(day);
  }
  const totals = days.map((day) => minutesOn(sessions, day));
  const max = Math.max(...totals, 1); // tallest bar; avoids dividing by 0

  chart.innerHTML = "";
  days.forEach((day, i) => {
    const column = document.createElement("div");
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.style.height = (totals[i] / max) * 100 + "px";
    const name = day.toLocaleDateString("en", { weekday: "short" });
    column.append(String(totals[i]), bar, name);
    chart.append(column);
  });
}
goalInput.addEventListener("change", () => {
  if (goalInput.value >= 1) {
    localStorage.setItem(goalKey(), goalInput.value);
    pushData(); // send the new goal to the cloud
  }
  showTracker();
});