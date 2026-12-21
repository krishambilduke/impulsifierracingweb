"use client";

import { useState } from "react";

const slots2026 = [
  { id: "01", category: "Track Testing", title: "Autonomous Circuit Validation", note: "Slot ready for track run photo" },
  { id: "02", category: "Autonomy", title: "Sensor Mast & LiDAR Calibration", note: "Slot ready for hardware photo" },
  { id: "03", category: "Chassis", title: "Roll Cage & Suspension Geometry", note: "Slot ready for build photo" },
  { id: "04", category: "Electronics", title: "Steer-By-Wire & Harness Integration", note: "Slot ready for electronics photo" },
  { id: "05", category: "Pit Lane", title: "Pre-Race Technical Inspection", note: "Slot ready for competition photo" },
  { id: "06", category: "Team", title: "2026 Squad on Track", note: "Slot ready for group photo" },
];

const filters = ["All", "Track Testing", "Autonomy", "Chassis", "Electronics", "Pit Lane", "Team"];

export default function Gallery2026Page() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? slots2026 : slots2026.filter((s) => s.category === active);

  return (
    <main className="min-h-screen bg-[#08080a] text-white px-6 sm:px-10 py-28 max-w-7xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[#ff8533] font-semibold">2026 Season // Media Template</span>
      <h1 className="text-5xl md:text-7xl font-black italic mt-2 mb-4 tracking-tight">2026 <span className="text-[#ff6b00]">GALLERY</span></h1>
      <div className="h-1 w-24 bg-[#ff6b00] mb-8" />

      <div className="flex flex-wrap gap-2.5 mb-10">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-4 py-2 text-xs uppercase tracking-widest font-semibold border transition-all cursor-pointer ${
              active === f ? "bg-[#ff6b00] border-[#ff6b00] text-white" : "bg-white/[0.03] border-white/15 text-zinc-300 hover:border-[#ff8533]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((slot) => (
          <div key={slot.id} className="rounded-2xl border border-white/10 hover:border-[#ff6b00]/60 bg-white/[0.02] overflow-hidden transition-all">
            <div className="aspect-[16/10] bg-[#121216] border-b border-white/10 flex flex-col items-center justify-center p-6 text-center">
              <span className="font-mono text-xs text-[#ff8533] mb-1">MEDIA SLOT // {slot.id}</span>
              <span className="text-xs text-zinc-500">{slot.note}</span>
            </div>
            <div className="p-5">
              <span className="text-[11px] uppercase tracking-widest text-[#ff8533] font-semibold">{slot.category}</span>
              <h2 className="text-lg font-bold text-white mt-1">{slot.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
