"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
  size?: "sm" | "md";
}

export function ThemeToggle({ className = "", size = "md" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div
        className={`rounded-lg border border-[var(--app-border)] bg-[var(--app-surface-muted)] ${size === "sm" ? "h-8 w-8" : "h-9 w-9"} ${className}`}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={`inline-flex items-center justify-center rounded-lg border border-[var(--app-border)] bg-[var(--app-surface-muted)] text-[var(--app-text-muted)] transition hover:bg-[var(--app-hover)] hover:text-[var(--app-text)] ${size === "sm" ? "h-8 w-8" : "h-9 w-9"} ${className}`}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <Sun className={size === "sm" ? "h-4 w-4" : "h-4 w-4"} /> : <Moon className={size === "sm" ? "h-4 w-4" : "h-4 w-4"} />}
    </button>
  );
}
