"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Palette, RefreshCw } from "lucide-react";
import { THEMES } from "@/lib/themes";
import { useTheme } from "./ThemeProvider";

export default function ThemeSwitcher() {
  const { themeId, theme, autoCycleOnRefresh, setTheme, cycleTheme, setAutoCycleOnRefresh } =
    useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", onPointerDown);
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Change color theme"
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-full bg-[var(--theme-card)] border border-white/20 hover:border-[var(--accent)] text-white text-xs font-mono font-semibold tracking-[0.16em] uppercase transition-all duration-200 cursor-pointer"
      >
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0 transition-colors duration-200"
          style={{
            backgroundColor: theme.accent,
            boxShadow: `0 0 10px ${theme.accent}`,
          }}
        />
        <span className="hidden sm:inline">{theme.shortName}</span>
        <Palette className="w-3.5 h-3.5 text-[var(--accent)] sm:hidden" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select theme"
          className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-[var(--theme-surface)] border border-[rgba(var(--accent-rgb),0.35)] shadow-[0_18px_50px_rgba(0,0,0,0.8)] p-3 z-[60] backdrop-blur-md"
        >
          <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-white/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/60">
              Color Theme
            </span>
            <button
              type="button"
              onClick={cycleTheme}
              title="Next theme"
              className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[var(--accent-hover)] hover:text-[var(--accent)] cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              Next
            </button>
          </div>

          <div className="space-y-1">
            {THEMES.map((item) => {
              const active = item.id === themeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => setTheme(item.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs font-medium transition-all cursor-pointer border ${
                    active
                      ? "bg-[rgba(var(--accent-rgb),0.14)] border-[rgba(var(--accent-rgb),0.55)] text-white"
                      : "bg-transparent border-transparent text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="w-4 h-4 rounded-full border border-white/25 flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.accent} 55%, ${item.bg} 100%)`,
                      }}
                    />
                    <span>{item.name}</span>
                  </span>
                  {active && <Check className="w-3.5 h-3.5 text-[var(--accent)]" />}
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 pt-2.5 border-t border-white/10">
            <button
              type="button"
              onClick={() => setAutoCycleOnRefresh(!autoCycleOnRefresh)}
              className="w-full flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span className="text-[11px] text-white/75">Cycle on refresh</span>
              <span
                className={`relative w-8 h-4.5 rounded-full transition-colors border ${
                  autoCycleOnRefresh
                    ? "bg-[var(--accent)] border-[var(--accent)]"
                    : "bg-white/10 border-white/20"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-3 h-3 rounded-full transition-transform ${
                    autoCycleOnRefresh
                      ? "translate-x-4 bg-[var(--theme-contrast)]"
                      : "translate-x-0.5 bg-white/70"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
