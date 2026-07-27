"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const THEME_KEY = "shapeshift.colorScheme";

/**
 * Independent from the industry theme system: this toggles light/dark
 * mode (the `dark` class on <html>), while IndustryContext controls the
 * brand color palette. The two compose — any industry can be viewed in
 * either light or dark mode.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = stored ? stored === "dark" : prefersDark;
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
  };

  if (!mounted) return <div className="h-10 w-10" aria-hidden />;

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center rounded-full",
        "border border-ink/10 bg-surface-muted/80 text-ink shadow-sm backdrop-blur-md",
        "transition-transform duration-300 hover:scale-105 active:scale-95"
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-brand-accent" />
      ) : (
        <Moon className="h-4 w-4 text-ink" />
      )}
    </button>
  );
}
