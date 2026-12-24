export type ThemeId = "orange" | "cyan" | "crimson" | "lime" | "violet";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  shortName: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  accentRgb: string;
  bg: string;
  bgAlt: string;
  surface: string;
  card: string;
  fg: string;
  contrast: string;
  hyperspeed: {
    leftCars: [number, number, number];
    rightCars: [number, number, number];
    sticks: number;
  };
}

export const THEMES: ThemeConfig[] = [
  {
    id: "orange",
    name: "Impulsifier Orange",
    shortName: "Orange",
    accent: "#ff6b00",
    accentHover: "#ff8533",
    accentSoft: "#ffb347",
    accentRgb: "255, 107, 0",
    bg: "#08080a",
    bgAlt: "#09090c",
    surface: "#0e0e13",
    card: "#111115",
    fg: "#f1f5f9",
    contrast: "#ffffff",
    hyperspeed: {
      leftCars: [0xff6b00, 0xff8533, 0xffa366],
      rightCars: [0xff5500, 0xff8533, 0xffb347],
      sticks: 0xff6b00,
    },
  },
  {
    id: "cyan",
    name: "Electric Cyan",
    shortName: "Cyan",
    accent: "#00e5ff",
    accentHover: "#38bdf8",
    accentSoft: "#7dd3fc",
    accentRgb: "0, 229, 255",
    bg: "#04070d",
    bgAlt: "#060b14",
    surface: "#09111f",
    card: "#0d172a",
    fg: "#e2e8f0",
    contrast: "#04070d",
    hyperspeed: {
      leftCars: [0x00e5ff, 0x38bdf8, 0x7c3aed],
      rightCars: [0x06b6d4, 0x0ea5e9, 0xa855f7],
      sticks: 0x00e5ff,
    },
  },
  {
    id: "crimson",
    name: "Crimson Apex",
    shortName: "Crimson",
    accent: "#ef4444",
    accentHover: "#f87171",
    accentSoft: "#fca5a5",
    accentRgb: "239, 68, 68",
    bg: "#0a0506",
    bgAlt: "#0d0608",
    surface: "#140a0c",
    card: "#1b0e11",
    fg: "#f5eaec",
    contrast: "#ffffff",
    hyperspeed: {
      leftCars: [0xef4444, 0xf87171, 0xfb7185],
      rightCars: [0xdc2626, 0xf43f5e, 0xf97316],
      sticks: 0xef4444,
    },
  },
  {
    id: "lime",
    name: "Pit Lane Lime",
    shortName: "Lime",
    accent: "#22c55e",
    accentHover: "#4ade80",
    accentSoft: "#86efac",
    accentRgb: "34, 197, 94",
    bg: "#040b06",
    bgAlt: "#060f09",
    surface: "#09150d",
    card: "#0e1f14",
    fg: "#e6f4ea",
    contrast: "#040b06",
    hyperspeed: {
      leftCars: [0x22c55e, 0x4ade80, 0x10b981],
      rightCars: [0x16a34a, 0x84cc16, 0x34d399],
      sticks: 0x22c55e,
    },
  },
  {
    id: "violet",
    name: "Hyper Violet",
    shortName: "Violet",
    accent: "#a855f7",
    accentHover: "#c084fc",
    accentSoft: "#d8b4fe",
    accentRgb: "168, 85, 247",
    bg: "#060010",
    bgAlt: "#090216",
    surface: "#100521",
    card: "#16082c",
    fg: "#ede9fe",
    contrast: "#ffffff",
    hyperspeed: {
      leftCars: [0xa855f7, 0xc084fc, 0xec4899],
      rightCars: [0x7c3aed, 0x8b5cf6, 0x06b6d4],
      sticks: 0xa855f7,
    },
  },
];

export const DEFAULT_THEME_ID: ThemeId = "orange";
export const THEME_STORAGE_KEY = "impulsifier-theme-id";
export const THEME_AUTO_CYCLE_KEY = "impulsifier-theme-auto";

export const THEME_IDS: ThemeId[] = THEMES.map((t) => t.id);

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return typeof value === "string" && THEME_IDS.includes(value as ThemeId);
}

export function getThemeConfig(id: ThemeId): ThemeConfig {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

// Inline synchronous <head> script: applies/cycles theme BEFORE first paint (zero flash).
export const THEME_INIT_SCRIPT = `
(function() {
  try {
    var ids = ${JSON.stringify(THEME_IDS)};
    var idKey = ${JSON.stringify(THEME_STORAGE_KEY)};
    var autoKey = ${JSON.stringify(THEME_AUTO_CYCLE_KEY)};
    var stored = localStorage.getItem(idKey);
    var autoRaw = localStorage.getItem(autoKey);
    var autoCycle = autoRaw !== "false";
    var idx = stored ? ids.indexOf(stored) : -1;
    var nextId;
    if (autoCycle) {
      nextId = idx >= 0 ? ids[(idx + 1) % ids.length] : ids[0];
      localStorage.setItem(idKey, nextId);
    } else {
      nextId = idx >= 0 ? stored : ids[0];
    }
    document.documentElement.setAttribute("data-theme", nextId);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", ${JSON.stringify(DEFAULT_THEME_ID)});
  }
})();
`.trim();
