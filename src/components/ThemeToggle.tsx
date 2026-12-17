import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "axe-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const initial = saved === "dark" ? "dark" : "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggle = () => {
    if (busy) return;
    setBusy(true);
    const next = theme === "light" ? "dark" : "light";

    // Phase 1: letters drift away + fade
    document.documentElement.classList.add("theme-transitioning");

    window.setTimeout(() => {
      // Phase 2: swap palette while content is invisible
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem(STORAGE_KEY, next);
      setTheme(next);

      // Phase 3: letters drift in from the opposite side
      document.documentElement.classList.remove("theme-transitioning");
      document.documentElement.classList.add("theme-entering");

      window.setTimeout(() => {
        document.documentElement.classList.remove("theme-entering");
        setBusy(false);
      }, 700);
    }, 550);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      disabled={busy}
      className="inline-flex items-center gap-2 rounded-full border border-primary/15 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-primary transition hover:border-accent-gold hover:text-accent-gold disabled:opacity-60"
    >
      {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
      {theme === "light" ? "Dark" : "Light"}
    </button>
  );
}
