const roadmap2027 = [
  { date: "Q1 2027", status: "UPCOMING", title: "2027 Team Recruitment & Subsystem Onboarding", desc: "Opening engineering roles across AI perception, embedded electronics, and vehicle dynamics." },
  { date: "Q2 2027", status: "PLANNED", title: "Next-Gen Vehicle Architecture Freeze", desc: "Finalizing 2027 CAD chassis, upgraded actuator response, and sensor fusion pipeline." },
  { date: "Q3 2027", status: "PLANNED", title: "Track Shakedown & National Competition", desc: "Full-scale endurance testing and competitive deployment for the 2027 season." },
];

export default function EventsUpdates2027Page() {
  return (
    <main className="min-h-screen bg-[#08080a] text-white px-6 sm:px-10 py-28 max-w-5xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[#ff8533] font-semibold">2027 Season // Roadmap</span>
      <h1 className="text-4xl md:text-6xl font-black italic mt-2 mb-4 tracking-tight">2027 <span className="text-[#ff6b00]">EVENTS & UPDATES</span></h1>
      <div className="h-1 w-24 bg-[#ff6b00] mb-12" />

      <div className="space-y-6 border-l-2 border-[#ff6b00]/40 pl-6 sm:pl-8">
        {roadmap2027.map((item, idx) => (
          <div key={idx} className="relative bg-white/[0.03] border border-white/10 hover:border-[#ff6b00]/60 p-6 sm:p-8 rounded-2xl transition-all">
            <span className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-[#ff8533] border-4 border-[#08080a]" />
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-xs text-[#ff8533] font-semibold">{item.date}</span>
              <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-[#ff6b00]/15 text-[#ffa366] border border-[#ff6b00]/30 font-semibold">{item.status}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">{item.title}</h2>
            <p className="text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
