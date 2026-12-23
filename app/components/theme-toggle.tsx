"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Both icons are always rendered and CSS shows the right one, so the server
 * HTML matches whatever theme the inline script picked before hydration.
 */
export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Private mode can block storage; the toggle still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="-m-1.5 rounded-full p-3 text-muted transition duration-300 hover:rotate-12 hover:text-text"
    >
      <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
      <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
    </button>
  );
}
