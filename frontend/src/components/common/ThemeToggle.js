import React, { useEffect, useState } from "react";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import { applyTheme, getSavedTheme } from "../../utils/theme";

export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(getSavedTheme);

  useEffect(() => {
    const onThemeChange = (e) => {
      if (e.detail === "light" || e.detail === "dark") {
        setTheme(e.detail);
      }
    };
    window.addEventListener("vet-theme-change", onThemeChange);
    return () => window.removeEventListener("vet-theme-change", onThemeChange);
  }, []);

  function handleToggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(applyTheme(next));
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`vet-theme-toggle ${className}`.trim()}
      title={isDark ? "Switch to Light Blue Theme" : "Switch to Dark Blue Theme"}
      aria-label={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
    >
      <span className="vet-theme-toggle-icon">
        {isDark ? (
          <LightModeRoundedIcon sx={{ fontSize: 17 }} />
        ) : (
          <DarkModeRoundedIcon sx={{ fontSize: 17 }} />
        )}
      </span>
      <span>{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
