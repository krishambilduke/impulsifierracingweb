export default function Gallery2027Page() {
  const slots2027 = [
    { id: "01", category: "CAD", title: "2027 Chassis Concept Architecture", note: "Slot ready for CAD render" },
    { id: "02", category: "Simulation", title: "ROS 2 Digital Twin Path Planning", note: "Slot ready for simulation capture" },
    { id: "03", category: "Prototyping", title: "Next-Gen Actuator Bench Test", note: "Slot ready for R&D photo" },
  ];

  return (
    <main className="min-h-screen bg-[var(--theme-bg)] text-white px-6 sm:px-10 py-28 max-w-7xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent-hover)] font-semibold">2027 Season // Media Template</span>
      <h1 className="text-5xl md:text-7xl font-black italic mt-2 mb-4 tracking-tight">2027 <span className="text-[var(--accent)]">GALLERY</span></h1>
      <div className="h-1 w-24 bg-[var(--accent)] mb-10" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {slots2027.map((slot) => (
          <div key={slot.id} className="rounded-2xl border border-white/10 hover:border-[rgba(var(--accent-rgb),0.6)] bg-white/[0.02] overflow-hidden transition-all">
            <div className="aspect-[16/10] bg-[var(--theme-card)] border-b border-white/10 flex flex-col items-center justify-center p-6 text-center">
              <span className="font-mono text-xs text-[var(--accent-hover)] mb-1">MEDIA SLOT // {slot.id}</span>
              <span className="text-xs text-zinc-500">{slot.note}</span>
            </div>
            <div className="p-5">
              <span className="text-[11px] uppercase tracking-widest text-[var(--accent-hover)] font-semibold">{slot.category}</span>
              <h2 className="text-lg font-bold text-white mt-1">{slot.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
