import Link from "next/link";

const sections = [
  { num: "01", title: "Team", desc: "2026 autonomous software, electronics, and design roster.", href: "/2026/team" },
  { num: "02", title: "Gallery", desc: "Track testing, vehicle builds, and pit-lane media archive.", href: "/2026/gallery" },
  { num: "03", title: "Events and updates", desc: "Competition milestones, testing logs, and announcements.", href: "/2026/events-and-updates" },
];

export default function Season2026Page() {
  return (
    <main className="min-h-screen bg-[#08080a] text-white px-6 sm:px-10 py-28 max-w-7xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[#ff8533] font-semibold">Impulsifier Racing // Season Hub</span>
      <h1 className="text-5xl md:text-7xl font-black italic mt-2 mb-4 tracking-tight">2026 <span className="text-[#ff6b00]">SEASON</span></h1>
      <div className="h-1 w-24 bg-[#ff6b00] mb-6" />
      <p className="text-zinc-300 max-w-2xl text-base md:text-lg mb-12">Building Smarter. Racing Stronger.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sections.map((s) => (
          <Link key={s.num} href={s.href} className="group bg-white/[0.03] border border-white/10 hover:border-[#ff6b00] p-8 rounded-2xl transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.22)] flex flex-col justify-between min-h-[230px]">
            <div>
              <span className="font-mono text-sm text-[#ff8533] font-bold">{s.num} {"//"}</span>
              <h2 className="text-2xl font-bold text-white mt-2 mb-3 group-hover:text-[#ffa366] transition-colors">{s.title}</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-white group-hover:text-[#ff6b00]">Explore &rarr;</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
