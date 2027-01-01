const pomoToggle = document.getElementById("pomo-toggle");
const workInput = document.getElementById("work-input");
const breakInput = document.getElementById("break-input");
const breakText = document.getElementById("break-text");
let breakTicker = null;

// Restore saved settings
pomoToggle.checked = localStorage.getItem("focusflow-pomo") === "on";
workInput.value = localStorage.getItem("focusflow-work") || 25;
breakInput.value = localStorage.getItem("focusflow-break") || 5;

function workMs() {
  return Math.max(1, Number(workInput.value)) * 60000; // minutes to ms
}
[pomoToggle, workInput, breakInput].forEach((input) =>
  input.addEventListener("change", () => {
    localStorage.setItem("focusflow-pomo", pomoToggle.checked ? "on" : "off");
    localStorage.setItem("focusflow-work", workInput.value);
    localStorage.setItem("focusflow-break", breakInput.value);
    if (pomoToggle.checked && "Notification" in window) Notification.requestPermission();
    updateTimer();
  })
);

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");

function askPermission() {
  if (pomoToggle.checked && "Notification" in window && Notification.permission === "default") {
    Notification.requestPermission(); // shows the Allow / Block popup
  }
}
async function notify(message) {
  breakText.textContent = message;
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try {
    const worker = await navigator.serviceWorker.ready;
    worker.showNotification("FocusFlow", { body: message });
  } catch (error) {
    console.log(error.message);
  }
}

function stopBreak() {
  clearInterval(breakTicker);
  breakText.textContent = "";
}
function startBreak() {
  const end = Date.now() + Math.max(1, Number(breakInput.value)) * 60000;
  notify("Work done! Take a break.");
  breakTicker = setInterval(() => {
    const left = end - Date.now();
    if (left > 0) {
      breakText.textContent = "Break: " + format(left);
    } else {
      stopBreak();
      notify("Break over. Press Start when ready.");
    }
  }, 500);
}