const themeBtn = document.getElementById("theme-btn");

function applyTheme(theme) {
  // add the "light" class only when the theme is light
  document.documentElement.classList.toggle("light", theme === "light");
  themeBtn.textContent = theme === "light" ? "Dark mode" : "Light mode";
}

applyTheme(localStorage.getItem("focusflow-theme")); // nothing saved = dark

themeBtn.addEventListener("click", () => {
  const isLight = document.documentElement.classList.contains("light");
  const next = isLight ? "dark" : "light";
  localStorage.setItem("focusflow-theme", next); // remember the choice
  applyTheme(next);
});