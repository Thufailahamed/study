"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

/** Stored choice wins; otherwise the operating system's colour scheme decides. */
export function resolveTheme(): "light" | "dark" {
  const stored = localStorage.getItem("study-theme");
  if (stored === "light" || stored === "dark") return stored;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle({ className = "mk-icon-btn" }: { className?: string }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
    const media = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (localStorage.getItem("study-theme")) return;
      document.documentElement.dataset.theme = media.matches ? "dark" : "light";
      setDark(media.matches);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("study-theme", next ? "dark" : "light");
  }
  return <button type="button" className={className} onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
    {dark ? <Sun size={18} /> : <Moon size={18} />}
  </button>;
}
