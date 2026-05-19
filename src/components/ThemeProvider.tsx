"use client";

import { useEffect } from "react";

const THEMES = [
  "light",
  "dark",
  "cupcake",
  "retro",
  "cyberpunk",
  "forest",
  "synthwave",
  "aqua",
  "bumblebee",
  "emerald",
] as const;

export type Theme = (typeof THEMES)[number];

export function applyTheme(theme: string) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("concert-theme", theme);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = localStorage.getItem("concert-theme") ?? "light";
    applyTheme(saved);
  }, []);

  return <>{children}</>;
}

export { THEMES };

