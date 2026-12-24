"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";

interface Milestone {
  id: string;
  sector: string;
  date: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  href: string;
  cta: string;
}

const milestones: Milestone[] = [
  {
    id: "sector-01",
    sector: "01",
    date: "2026 // PHASE 01",
    title: "Chassis & Powertrain Assembly",
    desc: "Tubular chrome-moly roll-cage fabrication, long-travel off-road suspension geometry, and ruggedized electrical harness integration built for endurance terrain.",
    image: "/gallery/vehicle1.jpeg",
    alt: "Impulsifier Racing off-road chassis and suspension build",
    href: "/2026/events-and-updates",
    cta: "View 2026 timeline",
  },
  {
    id: "sector-02",
    sector: "02",
    date: "2026 // PHASE 02",
    title: "Drive-By-Wire & Dual EBS",
    desc: "High-torque steer-by-wire actuation paired with electronic throttle control and dual-circuit Emergency Braking Systems for safe autonomous intervention.",
    image: "/gallery/vehicle.jpeg",
    alt: "Impulsifier Racing buggy cockpit and safety systems",
    href: "/2026/team",
    cta: "Meet the engineering team",
  },
  {
    id: "sector-03",
    sector: "03",
    date: "2026 // PHASE 03",
    title: "360° LiDAR & ROS 2 Perception",
    desc: "Real-time point-cloud obstacle detection, sensor fusion, and closed-loop waypoint trajectory planning engineered to handle dust, ruts, and tight corners.",
    image: "/autonomous-stack.jpg",
    alt: "Autonomous LiDAR perception and trajectory visualization",
    href: "/2026/gallery",
    cta: "Explore 2026 media",
  },
  {
    id: "sector-04",
    sector: "04",
    date: "AUG 2026 // SAEINDIA ABAJA",
    title: "Dynamic Track Validation & Safety Award",
    desc: "Full autonomous circuit shakedowns, live pit telemetry monitoring, and Safety Award victory (₹20,000) at Sri Sairam Engineering College, Chennai.",
    image: "/gallery/hero-car.jpg",
    alt: "Impulsifier Racing A19 vehicle on asphalt test track",
    href: "/events",
    cta: "See race calendar",
  },
  {
    id: "sector-05",
    sector: "05",
    date: "2027 // NEXT GENERATION",
    title: "Next-Gen Autonomous R&D",
    desc: "Freezing the 2027 vehicle architecture, upgrading high-frequency perception pipelines, and onboarding the next wave of motorsport engineers.",
    image: "/hero-bg.jpg",
    alt: "Next-generation carbon autonomous racing prototype",
    href: "/2027",
    cta: "Explore 2027 roadmap",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const CENTER_TRACK_D =
  "M 60 0 C 26 95, 94 175, 60 260 C 32 330, 82 365, 60 400";
const LEFT_TIRE_D =
  "M 48 0 C 14 95, 82 175, 48 260 C 20 330, 70 365, 48 400";
const RIGHT_TIRE_D =
  "M 72 0 C 38 95, 106 175, 72 260 C 44 330, 94 365, 72 400";

export default function RacingLineTimeline() {
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const centerPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const leftTireRefs = useRef<(SVGPathElement | null)[]>([]);
  const rightTireRefs = useRef<(SVGPathElement | null)[]>([]);
  const carRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathLengths = useRef(new Map<SVGPathElement, number>());

  const [activeIndex, setActiveIndex] = useState(0);
  const [reached, setReached] = useState<boolean[]>(() => milestones.map(() => false));
  const [unfurled, setUnfurled] = useState<boolean[]>(() => milestones.map(() => false));

  const jumpToSector = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(milestones.length - 1, index));
    const el = rowRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const getLen = (path: SVGPathElement | null) => {
      if (!path) return 440;
      let len = pathLengths.current.get(path);
      if (len === undefined) {
        try {
          len = path.getTotalLength();
        } catch {
          len = 440;
        }
        pathLengths.current.set(path, len);
      }
      return len;
    };

    const drawTrail = (path: SVGPathElement | null, progress: number) => {
      if (!path) return;
      const len = getLen(path);
      path.style.strokeDasharray = len.toFixed(1);
      path.style.strokeDashoffset = (len * (1 - progress)).toFixed(1);
    };

    const updateProgress = () => {
      rafId = 0;
      const focusY = window.innerHeight * 0.5 + Math.min(78, window.innerHeight * 0.15);
      let closestIdx = 0;
      let closestDist = Infinity;

      const nextReached: boolean[] = [];
      const nextUnfurled: boolean[] = [];

      milestones.forEach((_, idx) => {
        const row = rowRefs.current[idx];
        const centerPath = centerPathRefs.current[idx];
        const leftTire = leftTireRefs.current[idx];
        const rightTire = rightTireRefs.current[idx];
        const carEl = carRefs.current[idx];

        if (!row) {
          nextReached.push(false);
          nextUnfurled.push(false);
          return;
        }

        const rect = row.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - focusY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }

        nextUnfurled.push(rect.top < window.innerHeight * 0.92);

        const progress =
          rect.height > 0
            ? clamp01((window.innerHeight * 0.65 - rect.top) / rect.height)
            : 0;

        nextReached.push(progress > 0.45);

        drawTrail(centerPath, reducedMotion.matches ? 1 : progress);
        drawTrail(leftTire, reducedMotion.matches ? 1 : clamp01((progress - 0.02) / 0.98));
        drawTrail(rightTire, reducedMotion.matches ? 1 : clamp01((progress - 0.02) / 0.98));

        if (carEl && centerPath) {
          if (progress <= 0.02 || progress >= 0.98) {
            carEl.style.opacity = "0";
          } else {
            const len = getLen(centerPath);
            const distAlong = len * progress;
            try {
              const pt = centerPath.getPointAtLength(distAlong);
              const ahead = centerPath.getPointAtLength(Math.min(len, distAlong + 6));
              const behind = centerPath.getPointAtLength(Math.max(0, distAlong - 6));
              const angleRad = Math.atan2(ahead.x - behind.x, ahead.y - behind.y);
              const angleDeg = -(angleRad * 180) / Math.PI;

              carEl.style.left = `${(pt.x / 1.2).toFixed(2)}%`;
              carEl.style.top = `${(pt.y / 4).toFixed(2)}%`;
              carEl.style.transform = `translate(-50%, -50%) rotate(${angleDeg.toFixed(1)}deg)`;
              carEl.style.opacity = "1";
            } catch {
              carEl.style.opacity = "0";
            }
          }
        }
      });

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
      setReached((prev) =>
        prev.every((v, i) => v === nextReached[i]) ? prev : nextReached
      );
      setUnfurled((prev) =>
        prev.every((v, i) => v === nextUnfurled[i]) ? prev : nextUnfurled
      );
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  return (
    <section
      id="race-line"
      className="w-full py-24 md:py-32 bg-[var(--theme-bg)] relative overflow-x-clip border-t border-white/5 scroll-mt-20"
    >
      <div className="absolute inset-0 bg-racing-grid opacity-25 pointer-events-none" />
      <div className="absolute top-32 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full bg-[rgba(var(--accent-rgb),0.08)] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[var(--accent-hover)] text-xs font-mono font-semibold tracking-[0.28em] uppercase mb-4">
              <span className="w-5 h-px bg-[var(--accent)]" />
              Chase Cam // 2026–2027
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Follow the{" "}
              <span className="italic text-[var(--accent)] drop-shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]">
                racing line
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-white/65 text-base md:text-lg leading-relaxed">
            Follow our autonomous buggy down the circuit. Scroll to drive through five engineering
            sectors—leaving glowing tire trails and exhaust smoke along the apex.
          </p>
        </div>

        <div className="sticky top-24 z-30 my-8">
          <nav
            aria-label="Racing line sector navigation"
            className="mx-auto max-w-2xl bg-[var(--theme-surface)]/90 backdrop-blur-md border border-[rgba(var(--accent-rgb),0.35)] rounded-full px-4 sm:px-6 py-2.5 flex items-center gap-3 shadow-[0_12px_35px_rgba(0,0,0,0.65)]"
          >
            <span className="font-mono text-xs font-bold text-[var(--accent-hover)] whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(milestones.length).padStart(2, "0")}
            </span>

            <div className="hidden sm:block w-16 h-1.5 rounded-full bg-white/10 overflow-hidden flex-shrink-0">
              <div
                className="h-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-soft)] transition-all duration-300"
                style={{ width: `${((activeIndex + 1) / milestones.length) * 100}%` }}
              />
            </div>

            <select
              aria-label="Jump to an engineering sector"
              value={activeIndex}
              onChange={(e) => jumpToSector(Number(e.target.value))}
              className="flex-1 min-w-0 bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none cursor-pointer truncate"
            >
              {milestones.map((item, idx) => (
                <option
                  key={item.id}
                  value={idx}
                  className="bg-[var(--theme-surface)] text-white"
                >
                  Sector {item.sector} · {item.title}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                aria-label="Previous sector"
                disabled={activeIndex === 0}
                onClick={() => jumpToSector(activeIndex - 1)}
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next sector"
                disabled={activeIndex === milestones.length - 1}
                onClick={() => jumpToSector(activeIndex + 1)}
                className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>

        <div className="relative mt-6">
          {milestones.map((item, idx) => {
            const isEven = idx % 2 === 1;
            const isLit = reached[idx];
            const isShown = unfurled[idx];

            return (
              <article
                key={item.id}
                id={item.id}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className={`relative grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-36 py-12 lg:py-16 transition-all duration-700 ${
                  isShown ? "opacity-100 translate-y-0" : "opacity-25 translate-y-6"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`hidden lg:block absolute top-0 bottom-0 left-1/2 w-[120px] -translate-x-1/2 pointer-events-none z-10 ${
                    isEven ? "-scale-x-100" : ""
                  }`}
                >
                  <svg
                    viewBox="0 0 120 400"
                    preserveAspectRatio="none"
                    className="w-full h-full overflow-visible"
                  >
                    <path
                      d={CENTER_TRACK_D}
                      fill="none"
                      stroke="rgba(255,255,255,0.045)"
                      strokeWidth="44"
                      strokeLinecap="round"
                    />
                    <path
                      d={CENTER_TRACK_D}
                      fill="none"
                      stroke="rgba(var(--accent-rgb),0.14)"
                      strokeWidth="46"
                      strokeDasharray="10 14"
                    />
                    <path
                      d={CENTER_TRACK_D}
                      fill="none"
                      stroke="#0a0a0d"
                      strokeWidth="38"
                    />
                    <path
                      d={CENTER_TRACK_D}
                      fill="none"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="1.5"
                      strokeDasharray="8 10"
                    />
                    <path
                      ref={(el) => {
                        leftTireRefs.current[idx] = el;
                      }}
                      d={LEFT_TIRE_D}
                      fill="none"
                      stroke="rgba(var(--accent-rgb), 0.45)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      ref={(el) => {
                        rightTireRefs.current[idx] = el;
                      }}
                      d={RIGHT_TIRE_D}
                      fill="none"
                      stroke="rgba(var(--accent-rgb), 0.45)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      ref={(el) => {
                        centerPathRefs.current[idx] = el;
                      }}
                      d={CENTER_TRACK_D}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      style={{ filter: "drop-shadow(0 0 8px rgba(var(--accent-rgb),0.75))" }}
                    />
                  </svg>

                  <div
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold transition-all duration-500 z-10 ${
                      isEven ? "-scale-x-100" : ""
                    } ${
                      isLit
                        ? "bg-[var(--accent)] border-[var(--accent-soft)] text-white shadow-[0_0_24px_rgba(var(--accent-rgb),0.7)] scale-110"
                        : "bg-[var(--theme-surface)] border-white/20 text-white/50"
                    }`}
                  >
                    {item.sector}
                  </div>

                  <div
                    ref={(el) => {
                      carRefs.current[idx] = el;
                    }}
                    className="absolute w-12 h-16 pointer-events-none z-20 opacity-0 transition-opacity duration-150"
                  >
                    <span className="absolute left-[32%] -top-2 w-4 h-4 rounded-full bg-zinc-300/45 blur-[4px] animate-smoke-1" />
                    <span className="absolute left-[68%] -top-2 w-4 h-4 rounded-full bg-[var(--accent-hover)]/40 blur-[4px] animate-smoke-2" />
                    <span className="absolute left-1/2 -top-4 w-6 h-6 rounded-full bg-zinc-400/35 blur-[6px] animate-smoke-3" />

                    <svg
                      viewBox="0 0 48 64"
                      fill="none"
                      className="w-full h-full drop-shadow-[0_6px_14px_rgba(var(--accent-rgb),0.55)]"
                    >
                      <path
                        d="M15 56 L9 64 L21 64 Z"
                        fill="rgba(var(--accent-rgb),0.38)"
                      />
                      <path
                        d="M33 56 L27 64 L39 64 Z"
                        fill="rgba(var(--accent-rgb),0.38)"
                      />
                      <rect x="4" y="10" width="8" height="14" rx="2.5" fill="#18181b" stroke="#52525b" strokeWidth="1" />
                      <rect x="36" y="10" width="8" height="14" rx="2.5" fill="#18181b" stroke="#52525b" strokeWidth="1" />
                      <rect x="5" y="40" width="7" height="13" rx="2.5" fill="#18181b" stroke="#52525b" strokeWidth="1" />
                      <rect x="36" y="40" width="7" height="13" rx="2.5" fill="#18181b" stroke="#52525b" strokeWidth="1" />
                      <line x1="12" y1="17" x2="18" y2="19" stroke="#71717a" strokeWidth="1.5" />
                      <line x1="36" y1="17" x2="30" y2="19" stroke="#71717a" strokeWidth="1.5" />
                      <line x1="12" y1="46" x2="18" y2="45" stroke="#71717a" strokeWidth="1.5" />
                      <line x1="36" y1="46" x2="30" y2="45" stroke="#71717a" strokeWidth="1.5" />
                      <path
                        d="M16 10 L32 10 L35 28 L30 53 L24 57 L18 53 L13 28 Z"
                        fill="#111116"
                        stroke="var(--accent)"
                        strokeWidth="1.6"
                      />
                      <path d="M21 12 L27 12 L26 51 L22 51 Z" fill="var(--accent)" />
                      <circle cx="24" cy="27" r="4.5" fill="#09090b" stroke="var(--accent-soft)" strokeWidth="1.4" />
                      <circle cx="24" cy="27" r="1.8" fill="var(--accent)" />
                      <rect x="19" y="7" width="10" height="3" rx="1.5" fill="var(--accent-hover)" />
                    </svg>
                  </div>
                </div>

                <div
                  className={`relative aspect-[16/10] rounded-2xl overflow-hidden border transition-all duration-500 bg-[var(--theme-card)] group ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  } ${
                    isLit
                      ? "border-[rgba(var(--accent-rgb),0.6)] shadow-[0_0_32px_rgba(var(--accent-rgb),0.16)]"
                      : "border-white/10"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)]/80 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 border border-[rgba(var(--accent-rgb),0.4)] backdrop-blur-md">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-hover)]">
                      Sector {item.sector}
                    </span>
                  </div>
                </div>

                <div
                  className={`bg-carbon-weave border rounded-2xl p-7 sm:p-9 transition-all duration-500 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  } ${
                    isLit
                      ? "border-[rgba(var(--accent-rgb),0.5)] shadow-[0_0_28px_rgba(var(--accent-rgb),0.12)]"
                      : "border-white/10"
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-hover)] font-semibold mb-3">
                    {item.date}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    {item.title}
                  </h3>
                  <p className="text-white/65 text-sm sm:text-base leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white hover:text-[var(--accent)] border-b border-[rgba(var(--accent-rgb),0.5)] pb-1 transition-colors group"
                  >
                    {item.cta}
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-center gap-5 text-center">
          <div className="w-12 h-12 rounded-full bg-[rgba(var(--accent-rgb),0.15)] border border-[rgba(var(--accent-rgb),0.5)] flex items-center justify-center shadow-[0_0_25px_rgba(var(--accent-rgb),0.3)]">
            <span className="w-3.5 h-3.5 rotate-45 bg-[var(--accent)]" />
          </div>
          <Link
            href="/2026/events-and-updates"
            className="px-7 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] text-sm font-semibold tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(var(--accent-rgb),0.35)]"
          >
            View All Milestones &amp; Updates &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}