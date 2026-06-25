"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

type ThemeContextType = {
  darkMode: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(true);

  // Load saved theme (optional but pro)
  useEffect(() => {
    const saved = Cookies.get('theme');
    if (saved) {
      setDarkMode(saved === "dark");
    }
  }, [setDarkMode]);

  // Apply dark class to <html> (IMPORTANT FIX)
  useEffect(() => {
    const root = document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    // save preference
    Cookies.set('theme', darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
};