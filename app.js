// Connect to your Supabase project
const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const authScreen = document.getElementById("auth-screen");
const appScreen = document.getElementById("app-screen");
const googleBtn = document.getElementById("google-btn");
const guestBtn = document.getElementById("guest-btn");
const exitBtn = document.getElementById("exit-btn");
const statusText = document.getElementById("status");

let user = null; // the Google user; null means not signed in

function render() {
  const isGuest = localStorage.getItem("focusflow-mode") === "guest";
  const inApp = isGuest || user !== null; // || means "or"
  authScreen.hidden = inApp;
  appScreen.hidden = !inApp;

    if (user) {
    statusText.textContent = "Signed in as " + user.email;
    exitBtn.textContent = "Sign out";
  } else {
    statusText.textContent = "Guest mode: data stays on this device.";
    exitBtn.textContent = "Exit guest mode";
  }
  showSubjects();
}

googleBtn.addEventListener("click", async () => {
  const { error } = await client.auth.signInWithOAuth({
    provider: "google",
    // come back to this same page after signing in
    options: { redirectTo: window.location.origin + window.location.pathname }
  });
  if (error) alert(error.message);
});

guestBtn.addEventListener("click", () => {
  localStorage.setItem("focusflow-mode", "guest");
  render();
});

exitBtn.addEventListener("click", async () => {
  resetTimer();
  stopBreak();
  if (user) {
    const { error } = await client.auth.signOut();
    if (error) alert(error.message);
  }
  localStorage.removeItem("focusflow-mode");
  render();
});

// Supabase runs this on page load, sign-in and sign-out
client.auth.onAuthStateChange((event, session) => {
  user = session ? session.user : null; // if session exists, take its user
  if (user) localStorage.removeItem("focusflow-mode"); // no longer a guest
  render();
    // setTimeout lets Supabase finish signing in before we query it
  if (user) setTimeout(pullData, 0);
});

render();