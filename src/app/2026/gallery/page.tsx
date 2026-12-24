"use client";

import Image from "next/image";
import { useState } from "react";

const slots2026 = [
  { id: "01", category: "Track Testing", title: "Autonomous Circuit Validation", img: "/gallery/a19-track-run.jpg" },
  { id: "02", category: "Autonomy", title: "Sensor Mast & LiDAR Calibration", img: "/gallery/a19-rear-brand.jpg" },
  { id: "03", category: "Chassis", title: "Roll Cage & Suspension Geometry", img: "/gallery/chassis-bare.jpg" },
  { id: "04", category: "Electronics", title: "Steer-By-Wire & Harness Integration", img: "/gallery/a19-garage-build.jpg" },
  { id: "05", category: "Pit Lane", title: "Pre-Race Technical Inspection", img: "/gallery/a19-pit-prep.jpg" },
  { id: "06", category: "Team", title: "2026 Squad — Safety Award Winners", img: "/gallery/baja-2026-lawn-team.jpg" },
];

const filters = ["All", "Track Testing", "Autonomy", "Chassis", "Electronics", "Pit Lane", "Team"];

export default function Gallery2026Page() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? slots2026 : slots2026.filter((s) => s.category === active);

  return (
    <main className="min-h-screen bg-[var(--theme-bg)] text-white px-6 sm:px-10 py-28 max-w-7xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent-hover)] font-semibold">
        2026 Season // Media Archive
      </span>
      <h1 className="text-5xl md:text-7xl font-black italic mt-2 mb-4 tracking-tight">
        2026 <span className="text-[var(--accent)]">GALLERY</span>
      </h1>
      <div className="h-1 w-24 bg-[var(--accent)] mb-8" />

      <div className="flex flex-wrap gap-2.5 mb-10">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold border transition-all cursor-pointer ${
              active === f
                ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--theme-contrast)]"
                : "bg-white/[0.03] border-white/15 text-zinc-300 hover:border-[var(--accent-hover)]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((slot) => (
          <div
            key={slot.id}
            className="group rounded-2xl border border-white/10 hover:border-[rgba(var(--accent-rgb),0.6)] bg-white/[0.02] overflow-hidden transition-all"
          >
            <div className="relative aspect-[16/10] bg-[var(--theme-card)] border-b border-white/10 overflow-hidden">
              <Image
                src={slot.img}
                alt={slot.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 font-mono text-[10px] px-2 py-0.5 rounded bg-black/70 border border-white/15 text-[var(--accent-hover)] backdrop-blur-sm">
                // {slot.id}
              </span>
            </div>
            <div className="p-5">
              <span className="text-[11px] uppercase tracking-widest text-[var(--accent-hover)] font-semibold">
                {slot.category}
              </span>
              <h2 className="text-lg font-bold text-white mt-1">{slot.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
