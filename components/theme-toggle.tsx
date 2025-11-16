"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("theme") as
      | "light"
      | "dark"
      | null;
    if (stored) {
      setTheme(stored);
      document.documentElement.classList.toggle("dark", stored === "dark");
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(prefersDark ? "dark" : "light");
      document.documentElement.classList.toggle("dark", prefersDark);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      if (next === "light") {
        document.documentElement.classList.remove("dark");
      }
      if (next === "dark") {
        document.documentElement.classList.add("dark");
      }
    }
  };

  if (!mounted) return null;

  return (
    <Button
      variant="outline"
      size="sm"
      className="rounded-full gap-2"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      <span className="text-xs font-medium">
        {theme === "light" ? "Light" : "Dark"} mode
      </span>
    </Button>
  );
}
