const root = document.documentElement;
const theme = document.querySelector("#theme");
const menu = document.querySelector("#menu");
const sections = document.querySelector("#sections");
const compact = window.matchMedia("(max-width: 59rem)");
const darkPreference = window.matchMedia("(prefers-color-scheme: dark)");

let themeOverride = null;
try {
  const savedTheme = localStorage.getItem("openworks-theme");
  if (savedTheme === "light" || savedTheme === "dark") themeOverride = savedTheme;
} catch {
  // The theme still works when browser storage is unavailable.
}

function renderTheme() {
  const currentTheme = themeOverride ?? (darkPreference.matches ? "dark" : "light");
  root.dataset.theme = currentTheme;
  theme.setAttribute("aria-label", currentTheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
}

theme.addEventListener("click", () => {
  themeOverride = root.dataset.theme === "dark" ? "light" : "dark";
  renderTheme();
  try {
    localStorage.setItem("openworks-theme", themeOverride);
  } catch {
    // Keep the selection for the current page.
  }
});

darkPreference.addEventListener("change", renderTheme);
renderTheme();
theme.hidden = false;

function setMenu(open) {
  menu.hidden = !compact.matches;
  menu.setAttribute("aria-expanded", String(open));
  sections.hidden = compact.matches && !open;
}

compact.addEventListener("change", () => setMenu(false));
menu.addEventListener("click", event => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open && event.detail === 0) sections.querySelector("a").focus();
});

sections.addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!compact.matches || !link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const target = document.getElementById(link.hash.slice(1));
  setMenu(false);
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
});

document.querySelector(".top").addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

setMenu(false);
