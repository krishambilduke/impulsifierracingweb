"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Globe from "./Globe";
import PlayButton from "./PlayButton";

export default function GlobeVideoSection() {
  const [isShowcaseOpen, setIsShowcaseOpen] = useState(false);

  return (
    <section className="w-full py-20 md:py-24 bg-[var(--theme-bg-alt)] relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-racing-grid opacity-25 pointer-events-none" />
      <div className="absolute right-12 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[rgba(var(--accent-rgb),0.12)] blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl bg-carbon-weave border border-white/10 p-8 sm:p-12 md:p-14">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[var(--accent-hover)] text-xs font-mono font-semibold tracking-[0.26em] uppercase mb-4">
              <span className="w-5 h-px bg-[var(--accent)]" />
              Global Autonomous Vision
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
              Engineered for{" "}
              <span className="text-[var(--accent)]">Every Terrain</span>
            </h2>
            <p className="text-white/65 text-base md:text-lg leading-relaxed max-w-xl mb-8">
              From local test circuits to national SAEINDIA ABAJA competition tracks, our
              autonomous stack is built to perceive, plan, and perform without boundaries.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setIsShowcaseOpen(true)}
                className="px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-[0_0_22px_rgba(var(--accent-rgb),0.35)] cursor-pointer"
              >
                Watch Vehicle Preview
              </button>
              <Link
                href="/2026/gallery"
                className="px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 hover:border-[rgba(var(--accent-rgb),0.6)] text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300"
              >
                Explore 2026 Media
              </Link>
            </div>
          </div>

          {/* Right: Play Video Button centered directly on the Earth */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <Globe>
            </Globe>
          </div>
        </div>
      </div>

      {/* Vehicle & Telemetry Preview Modal */}
      {isShowcaseOpen && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-[10002] flex items-center justify-center p-4"
          onClick={() => setIsShowcaseOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-[var(--theme-surface)] border border-[rgba(var(--accent-rgb),0.4)] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(var(--accent-rgb),0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsShowcaseOpen(false)}
              aria-label="Close showcase"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 border border-white/15 text-white/80 hover:text-[var(--accent)] hover:border-[var(--accent)] flex items-center justify-center z-20 transition-colors cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative aspect-video w-full bg-black">
              <Image
                src="/gallery/hero-car.jpg"
                alt="Impulsifier Racing A19 Autonomous Vehicle"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-surface)] via-transparent to-black/40" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--accent-hover)]">
                    Track Preview // A19 Autonomous Prototype
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mt-1">
                    Built for Off-Road Autonomy
                  </h3>
                </div>
                <Link
                  href="/2026/gallery"
                  onClick={() => setIsShowcaseOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Open Full Gallery
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 border-t border-white/10 bg-[var(--theme-surface)]">
              <div>
                <p className="font-mono text-[11px] text-white/45 uppercase">Perception</p>
                <p className="text-sm font-semibold text-white mt-1">360° 3D LiDAR + Vision</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-white/45 uppercase">Middleware</p>
                <p className="text-sm font-semibold text-white mt-1">ROS 2 Real-Time Stack</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-white/45 uppercase">Actuation</p>
                <p className="text-sm font-semibold text-white mt-1">Drive-By-Wire + EBS</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-white/45 uppercase">Drivetrain</p>
                <p className="text-sm font-semibold text-[var(--accent-hover)] mt-1">All-Terrain Baja Platform</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
