const THEME_STORAGE_KEY = "vet_hospital_theme";

export function getSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "dark";
}

export function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "light" ? "#EBF4FF" : "#070E1A");
  }
  window.dispatchEvent(new CustomEvent("vet-theme-change", { detail: next }));
  return next;
}

export function initTheme() {
  return applyTheme(getSavedTheme());
}
