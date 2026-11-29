"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = "smm_theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme] = useState<Theme>("light");
  const [resolvedTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Always enforce light mode
    document.documentElement.classList.remove("dark");
    try { localStorage.setItem(STORAGE_KEY, "light"); } catch {}
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const setTheme = (_newTheme: Theme) => { /* light only */ };
  const toggleTheme = () => { /* light only */ };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
