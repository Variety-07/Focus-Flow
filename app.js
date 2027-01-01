// Connect to your Supabase project
const client = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const authScreen = document.getElementById("auth-screen");
const appScreen = document.getElementById("app-screen");
const googleBtn = document.getElementById("google-btn");
const guestBtn = document.getElementById("guest-btn");
const exitBtn = document.getElementById("exit-btn");
const statusText = document.getElementById("status");

let user = null; // the Google user; null means not signed in

let cloudChecked = false; // have we looked for a saved name online?
function nameKey() {
  return "focusflow-name-" + (user ? user.id : "guest");
}

function render() {
  const inApp = user !== null || localStorage.getItem("focusflow-mode") === "guest";
  const name = localStorage.getItem(nameKey());
  const askName = inApp && !name && (!user || cloudChecked);
  authScreen.hidden = inApp;
  document.getElementById("name-screen").hidden = !askName;
  appScreen.hidden = !inApp || askName;

  document.getElementById("welcome").textContent =
    "Welcome to your study space" + (name ? ", " + name : "");
  statusText.textContent = (user ? "Signed in as " : "Guest: ") + (name || "");
  document.getElementById("email").textContent = user ? user.email : "Saved on this device";
  exitBtn.textContent = user ? "Sign out" : "Exit guest mode";
  showSubjects();
}

document.getElementById("name-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name-input").value.trim();
  if (!name) return;
  localStorage.setItem(nameKey(), name);
  render();
  pushData();
});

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
    if (user) setTimeout(async () => {
    await pullData();
    cloudChecked = true;
    render();
  }, 0);
});

render();