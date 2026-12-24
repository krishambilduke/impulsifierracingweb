"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cpu, Radar, ShieldCheck, Wrench } from "lucide-react";
import HyperspeedWrapper from "./HyperspeedWrapper";

function AnimatedCounter({ target }: { target: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const numericValue = parseFloat(target.replace(/[^0-9.]/g, ""));
  const suffix = target.replace(/[0-9.]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const increment = numericValue / 45;
          const timer = setInterval(() => {
            start += increment;
            if (start >= numericValue) {
              setCount(numericValue);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numericValue, hasAnimated]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

const telemetryStats = [
  { value: "360°", label: "LiDAR Perception Field" },
  { value: "100Hz", label: "Sensor Fusion Loop" },
  { value: "20ms", label: "Obstacle Response" },
  { value: "4x4", label: "All-Terrain Drivetrain" },
];

const engineeringPillars = [
  {
    icon: Radar,
    tag: "01 // PERCEPTION",
    title: "3D LiDAR & Vision Fusion",
    desc: "Real-time point-cloud clustering and camera cone detection tuned for dust, glare, and high-speed off-road terrain.",
  },
  {
    icon: Cpu,
    tag: "02 // AUTONOMY",
    title: "ROS 2 Path Planning",
    desc: "Dynamic racing-line optimization and closed-loop waypoint tracking engineered for unpredictable Baja circuits.",
  },
  {
    icon: ShieldCheck,
    tag: "03 // SAFETY",
    title: "Drive-By-Wire & EBS",
    desc: "Redundant steer-by-wire actuators paired with dual-circuit Emergency Braking Systems and live pit telemetry.",
  },
  {
    icon: Wrench,
    tag: "04 // CHASSIS",
    title: "Carbon & Chrome-Moly",
    desc: "Lightweight tubular spaceframe with long-travel suspension designed to handle aggressive autonomous cornering.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="w-full py-24 md:py-32 bg-[var(--theme-bg)] relative overflow-hidden border-t border-white/5">
      {/* Hyperspeed Background Animation */}
      <HyperspeedWrapper opacity={0.42} />
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--theme-bg)] via-[var(--theme-bg)]/75 to-[var(--theme-bg)] pointer-events-none z-[1]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 text-[var(--accent-hover)] text-xs font-mono font-semibold tracking-[0.28em] uppercase mb-4">
            <span className="w-6 h-px bg-[var(--accent)]" />
            Engineering & Autonomy
            <span className="w-6 h-px bg-[var(--accent)]" />
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Why Impulsifier is the{" "}
            <span className="text-[var(--accent)] drop-shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]">
              Future
            </span>
          </h2>
          <p className="text-white/65 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            We combine autonomous intelligence with rugged motorsport hardware to make off-road
            racing smarter, faster, and relentlessly competitive.
          </p>
        </div>

        {/* Live Telemetry Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {telemetryStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-carbon-weave border border-white/10 hover:border-[rgba(var(--accent-rgb),0.5)] rounded-2xl p-6 text-center transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-black text-[var(--accent)] font-mono">
                {stat.value === "4x4" ? (
                  "4×4"
                ) : (
                  <AnimatedCounter target={stat.value} />
                )}
              </div>
              <div className="text-xs uppercase tracking-widest text-white/60 mt-2">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Autonomous Stack Visual + Engineering Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Left: Featured Autonomous Stack Graphic */}
          <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--theme-card)] group">
            <Image
              src="/autonomous-stack.jpg"
              alt="Impulsifier Autonomous Baja Chassis and LiDAR Scan"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/25 to-transparent" />

            {/* HUD Corner Brackets */}
            <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[var(--accent)]" />
            <div className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[var(--accent)]" />

            <div className="absolute top-5 left-7 px-3 py-1 rounded-full bg-black/75 border border-[rgba(var(--accent-rgb),0.4)] backdrop-blur-md">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-hover)]">
                LIDAR // TRAJECTORY HUD
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <h3 className="text-2xl font-bold text-white">
                Full-Stack Autonomous Architecture
              </h3>
              <p className="text-white/70 text-sm mt-2 leading-relaxed">
                From raw LiDAR point clouds to steering torque commands — engineered end-to-end by
                our student motorsport divisions.
              </p>
            </div>
          </div>

          {/* Right: 4 Engineering Bento Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {engineeringPillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.tag}
                  className="bg-carbon-weave border border-white/10 hover:border-[rgba(var(--accent-rgb),0.6)] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_28px_rgba(var(--accent-rgb),0.16)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[rgba(var(--accent-rgb),0.15)] border border-[rgba(var(--accent-rgb),0.3)] flex items-center justify-center text-[var(--accent)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[11px] text-[rgba(var(--accent-rgb),0.8)] tracking-wider">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2026 & 2027 Season Hubs Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/2026"
            className="group relative h-64 rounded-2xl overflow-hidden border border-white/10 hover:border-[var(--accent)] transition-all duration-300"
          >
            <Image
              src="/gallery/vehicle1.jpeg"
              alt="Impulsifier 2026 Season Prototype"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-bg)] via-[var(--theme-bg)]/75 to-transparent" />
            <div className="relative z-10 h-full p-8 flex flex-col justify-end">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-hover)]">
                Season 01 // Active Competition
              </span>
              <h3 className="text-3xl font-black italic text-white mt-1 group-hover:text-[var(--accent)] transition-colors">
                2026 SEASON HUB &rarr;
              </h3>
              <p className="text-white/70 text-sm mt-2 max-w-sm">
                Explore the 2026 team roster, track validation logs, and competition media.
              </p>
            </div>
          </Link>

          <Link
            href="/2027"
            className="group relative h-64 rounded-2xl overflow-hidden border border-white/10 hover:border-[var(--accent)] transition-all duration-300"
          >
            <Image
              src="/gallery/hero-car.jpg"
              alt="Impulsifier 2027 Next-Gen Autonomous Prototype"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--theme-bg)] via-[var(--theme-bg)]/75 to-transparent" />
            <div className="relative z-10 h-full p-8 flex flex-col justify-end">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-hover)]">
                Season 02 // Next-Generation R&amp;D
              </span>
              <h3 className="text-3xl font-black italic text-white mt-1 group-hover:text-[var(--accent)] transition-colors">
                2027 ROADMAP &rarr;
              </h3>
              <p className="text-white/70 text-sm mt-2 max-w-sm">
                Discover next-gen CAD architecture, sensor fusion upgrades, and recruitment.
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}