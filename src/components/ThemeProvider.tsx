"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_THEME_ID,
  THEME_AUTO_CYCLE_KEY,
  THEME_IDS,
  THEME_STORAGE_KEY,
  getThemeConfig,
  isThemeId,
  type ThemeConfig,
  type ThemeId,
} from "@/lib/themes";

interface ThemeContextValue {
  themeId: ThemeId;
  theme: ThemeConfig;
  autoCycleOnRefresh: boolean;
  setTheme: (id: ThemeId) => void;
  cycleTheme: () => void;
  setAutoCycleOnRefresh: (enabled: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME_ID);
  const [autoCycleOnRefresh, setAutoCycleState] = useState<boolean>(true);

  // Sync with the attribute already set by the inline <head> script before first paint
  useEffect(() => {
    try {
      const domTheme = document.documentElement.getAttribute("data-theme");
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      const resolved = isThemeId(domTheme)
        ? domTheme
        : isThemeId(storedTheme)
          ? storedTheme
          : DEFAULT_THEME_ID;
      setThemeId(resolved);
      document.documentElement.setAttribute("data-theme", resolved);

      const autoRaw = localStorage.getItem(THEME_AUTO_CYCLE_KEY);
      setAutoCycleState(autoRaw !== "false");
    } catch {
      document.documentElement.setAttribute("data-theme", DEFAULT_THEME_ID);
    }
  }, []);

  const setTheme = useCallback((id: ThemeId) => {
    setThemeId(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, id);
    } catch {
      // Ignore storage errors (private mode / restricted context)
    }
  }, []);

  const cycleTheme = useCallback(() => {
    setThemeId((prev) => {
      const next = THEME_IDS[(THEME_IDS.indexOf(prev) + 1) % THEME_IDS.length];
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const setAutoCycleOnRefresh = useCallback((enabled: boolean) => {
    setAutoCycleState(enabled);
    try {
      localStorage.setItem(THEME_AUTO_CYCLE_KEY, enabled ? "true" : "false");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      themeId,
      theme: getThemeConfig(themeId),
      autoCycleOnRefresh,
      setTheme,
      cycleTheme,
      setAutoCycleOnRefresh,
    }),
    [themeId, autoCycleOnRefresh, setTheme, cycleTheme, setAutoCycleOnRefresh]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return ctx;
}
