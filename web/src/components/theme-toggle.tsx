"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "@/components/icons";
import { currentTheme, setTheme, subscribeTheme } from "@/lib/theme";

/**
 * One button: light to dark and back. The icon is chosen by CSS, so it is right before hydration.
 * The new theme spreads out from the button itself.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => null);
  const label = theme === "dark" ? "Switch to light theme" : theme === "light" ? "Switch to dark theme" : "Switch colour theme";
  return (
    <button
      type="button"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setTheme(currentTheme() === "dark" ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }}
      aria-label={label}
      title={label}
      className={`btn size-10 flex-none px-0 lg:size-9 ${className}`}
    >
      <Moon className="theme-icon size-[1.05rem] dark:hidden" />
      <Sun className="theme-icon hidden size-[1.1rem] dark:block" />
    </button>
  );
}
