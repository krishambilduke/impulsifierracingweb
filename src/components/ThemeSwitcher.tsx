"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Palette, RefreshCw } from "lucide-react";
import { THEMES } from "@/lib/themes";
import { useTheme } from "./ThemeProvider";

export default function ThemeSwitcher() {
  const {
    themeId,
    theme,
    autoCycleOnRefresh,
    setTheme,
    cycleTheme,
    setAutoCycleOnRefresh,
  } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", onOutside);
      document.addEventListener("touchstart", onOutside, { passive: true });
      window.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("touchstart", onOutside);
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
        className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-full bg-[var(--theme-card)] border border-white/20 hover:border-[var(--accent)] text-white text-xs font-mono font-semibold tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer"
        style={{ touchAction: "manipulation", minHeight: "36px" }}
      >
        <span
          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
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
          className="absolute right-0 mt-2.5 w-64 rounded-2xl border border-[rgba(var(--accent-rgb),0.35)] p-3 z-[9999]"
          style={{
            backgroundColor: "var(--theme-surface)",
            boxShadow: "0 18px 50px rgba(0, 0, 0, 0.85)",
            maxWidth: "calc(100vw - 2rem)",
          }}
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
              style={{ touchAction: "manipulation" }}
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
                  className={`w-full flex items-center justify-between px-2.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer border ${
                    active
                      ? "bg-[rgba(var(--accent-rgb),0.14)] border-[rgba(var(--accent-rgb),0.55)] text-white"
                      : "bg-transparent border-transparent text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                  style={{ touchAction: "manipulation" }}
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
              className="w-full flex items-center justify-between px-2 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
              style={{ touchAction: "manipulation" }}
            >
              <span className="text-[11px] text-white/75">Cycle on refresh</span>
              <span
                className="relative rounded-full border flex-shrink-0"
                style={{
                  width: "34px",
                  height: "18px",
                  backgroundColor: autoCycleOnRefresh ? "var(--accent)" : "rgba(255,255,255,0.12)",
                  borderColor: autoCycleOnRefresh ? "var(--accent)" : "rgba(255,255,255,0.22)",
                  transition: "background-color 200ms ease, border-color 200ms ease",
                }}
              >
                <span
                  className="absolute rounded-full"
                  style={{
                    top: "2px",
                    left: "2px",
                    width: "12px",
                    height: "12px",
                    backgroundColor: autoCycleOnRefresh ? "var(--theme-contrast)" : "rgba(255,255,255,0.75)",
                    transform: autoCycleOnRefresh ? "translate3d(16px, 0, 0)" : "translate3d(0, 0, 0)",
                    WebkitTransform: autoCycleOnRefresh ? "translate3d(16px, 0, 0)" : "translate3d(0, 0, 0)",
                    transition: "transform 200ms ease, -webkit-transform 200ms ease",
                  }}
                />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
