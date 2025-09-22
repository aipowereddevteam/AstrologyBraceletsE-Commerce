"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center space-x-2">
        <div className="h-10 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
      </div>
    );
  }

  const currentTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <div className="flex items-center space-x-1 bg-white dark:bg-slate-800 p-1 rounded-lg border border-gray-200 dark:border-slate-600 shadow-sm">
      <button
        onClick={() => setTheme("light")}
        className={`p-2 rounded-md transition-all duration-200 ${
          currentTheme === "light"
            ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300 shadow-sm"
            : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-700 dark:hover:text-gray-300"
        }`}
        aria-label="Light theme"
        title="Light mode"
      >
        <Sun className="h-4 w-4" />
      </button>

      <button
        onClick={() => setTheme("dark")}
        className={`p-2 rounded-md transition-all duration-200 ${
          currentTheme === "dark"
            ? "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 shadow-sm"
            : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-700 dark:hover:text-gray-300"
        }`}
        aria-label="Dark theme"
        title="Dark mode"
      >
        <Moon className="h-4 w-4" />
      </button>

      <button
        onClick={() => setTheme("system")}
        className={`p-2 rounded-md transition-all duration-200 ${
          theme === "system"
            ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 shadow-sm"
            : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-700 dark:hover:text-gray-300"
        }`}
        aria-label="System theme"
        title="System preference"
      >
        <Monitor className="h-4 w-4" />
      </button>
    </div>
  );
}
