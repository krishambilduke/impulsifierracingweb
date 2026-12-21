const updates2026 = [
  { date: "2026 // PHASE 03", status: "COMPLETED", title: "Autonomous Dynamic Track Validation", desc: "Closed-loop waypoint navigation, emergency braking (EBS), and steer-by-wire track testing." },
  { date: "2026 // PHASE 02", status: "COMPLETED", title: "Sensor Suite & ROS 2 Integration", desc: "Full perception, path planning, and pit telemetry stack deployment." },
  { date: "2026 // PHASE 01", status: "COMPLETED", title: "Chassis & Powertrain Assembly", desc: "Roll-cage fabrication, drive-by-wire actuators, and electrical harness completion." },
];

export default function EventsUpdates2026Page() {
  return (
    <main className="min-h-screen bg-[#08080a] text-white px-6 sm:px-10 py-28 max-w-5xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[#ff8533] font-semibold">2026 Season // Timeline</span>
      <h1 className="text-4xl md:text-6xl font-black italic mt-2 mb-4 tracking-tight">2026 <span className="text-[#ff6b00]">EVENTS & UPDATES</span></h1>
      <div className="h-1 w-24 bg-[#ff6b00] mb-12" />

      <div className="space-y-6 border-l-2 border-[#ff6b00]/40 pl-6 sm:pl-8">
        {updates2026.map((item, idx) => (
          <div key={idx} className="relative bg-white/[0.03] border border-white/10 hover:border-[#ff6b00]/60 p-6 sm:p-8 rounded-2xl transition-all">
            <span className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-[#ff6b00] border-4 border-[#08080a]" />
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-xs text-[#ff8533] font-semibold">{item.date}</span>
              <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-[#ff6b00]/20 text-[#ffa366] border border-[#ff6b00]/40 font-semibold">{item.status}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{item.title}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
