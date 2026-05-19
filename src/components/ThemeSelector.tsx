"use client";

import { useEffect, useState } from "react";
import { applyTheme, THEMES } from "./ThemeProvider";
import { Palette } from "lucide-react";

export function ThemeSelector({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("concert-theme") ?? "light";
    setTheme(saved);
  }, []);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Palette className="h-4 w-4 opacity-70" aria-hidden />
      <select
        className="select select-bordered select-sm w-full max-w-xs capitalize"
        value={theme}
        aria-label="Choose app theme"
        onChange={(e) => {
          setTheme(e.target.value);
          applyTheme(e.target.value);
        }}
      >
        {THEMES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
    </div>
  );
}
