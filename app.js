// Find the HTML elements by their id so we can control them
const authScreen = document.getElementById("auth-screen");
const appScreen = document.getElementById("app-screen");
const guestBtn = document.getElementById("guest-btn");
const exitBtn = document.getElementById("exit-btn");

// Show the correct screen based on what is saved
function render() {
  const isGuest = localStorage.getItem("focusflow-mode") === "guest";
  authScreen.hidden = isGuest;   // hide sign-in if already a guest
  appScreen.hidden = !isGuest;   // ! means "not"
}

// On click: remember the choice, then redraw
guestBtn.addEventListener("click", () => {
  localStorage.setItem("focusflow-mode", "guest");
  render();
});

// On click: forget the choice, then redraw
exitBtn.addEventListener("click", () => {
  localStorage.removeItem("focusflow-mode");
  render();
});

render(); // run once when the page loads