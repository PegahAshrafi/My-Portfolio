"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  // جلوگیری از خطای عدم تطابق هیدریشن سمت سرور و کلاینت
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9" />
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="flex h-9 w-9 items-center justify-center rounded-full Navbar  border-[var(--nav-border-card)] bg-[var(--nav-border-card)] text-[var(--nav-active-text)]   hover: bg-[var(--nav-border-card)] hover:opacity-70 dark:border-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-300 dark:hover:bg-neutral-700"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="w-5 h-5 text-amber-500" />
      ) : (
        <Moon className="w-5 h-5 text-blue-950" />
      )}
    </button>
  );
};

export default ThemeToggle;
