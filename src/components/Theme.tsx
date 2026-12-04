"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export const ThemeChanger = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const handleThemeChange = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button onClick={handleThemeChange} className="cursor-pointer rounded-md p-2 transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-800">
      <Sun size={18} className="dark:hidden " />
      <Moon size={18} className="hidden dark:block " />
    </button>
  );
};
