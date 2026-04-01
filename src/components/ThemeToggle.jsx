import { useEffect, useState } from "react";
import { readLocalStorage, STORAGE_KEYS, writeLocalStorage } from "../utils/storage";

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => readLocalStorage(STORAGE_KEYS.theme, "light"));

  useEffect(() => {
    document.body.className = theme;
    writeLocalStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--text)]"
    >
      {theme === "dark" ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
