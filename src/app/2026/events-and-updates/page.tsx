import Image from "next/image";

const updates2026 = [
  {
    date: "AUG 24, 2026 // OUTREACH",
    status: "COMPLETED",
    title: "Autonomous Vehicle Workshop & Live A19 Demo",
    desc: "Hosted a hands-on campus seminar covering ROS 2 perception, path planning, and drive-by-wire architecture, followed by a live garage walkthrough of A19.",
    image: "/gallery/workshop-seminar.jpg",
    alt: "Impulsifier Racing autonomous vehicle workshop seminar",
  },
  {
    date: "AUG 02, 2026 // CHENNAI",
    status: "WINNER",
    title: "BAJA SAEINDIA 2026 aBAJA — Safety Award Winner (₹20,000)",
    desc: "Impulsifier Racing won the Safety Award at BAJA SAEINDIA 2026 aBAJA held at Sri Sairam Engineering College, Chennai, recognizing our redundant EBS, wiring discipline, and operational safety.",
    image: "/gallery/baja-2026-winner.jpg",
    alt: "Impulsifier Racing team holding BAJA SAEINDIA 2026 Safety Award winner cheque",
  },
  {
    date: "2026 // PHASE 03",
    status: "COMPLETED",
    title: "Autonomous Dynamic Track Validation",
    desc: "Closed-loop waypoint navigation, emergency braking (EBS), and steer-by-wire track testing across dusk and daylight sessions.",
    image: "/gallery/a19-blue-hour.jpg",
    alt: "Impulsifier Racing A19 during blue-hour track validation",
  },
  {
    date: "2026 // PHASE 02",
    status: "COMPLETED",
    title: "Sensor Suite & ROS 2 Integration",
    desc: "Full perception, path planning, and pit telemetry stack deployment validated inside the software lab and pit bay.",
    image: "/gallery/lab-vision.jpg",
    alt: "Impulsifier Racing software lab perception testing",
  },
  {
    date: "2026 // PHASE 01",
    status: "COMPLETED",
    title: "Chassis & Powertrain Assembly",
    desc: "Roll-cage fabrication, drive-by-wire actuators, and electrical harness completion ahead of competition inspection.",
    image: "/gallery/chassis-bare.jpg",
    alt: "Impulsifier Racing roll cage and chassis build",
  },
];

export default function EventsUpdates2026Page() {
  return (
    <main className="min-h-screen bg-[var(--theme-bg)] text-white px-6 sm:px-10 py-28 max-w-5xl mx-auto">
      <span className="text-xs uppercase tracking-[0.25em] text-[var(--accent-hover)] font-semibold">
        2026 Season // Timeline
      </span>
      <h1 className="text-4xl md:text-6xl font-black italic mt-2 mb-4 tracking-tight">
        2026 <span className="text-[var(--accent)]">EVENTS &amp; UPDATES</span>
      </h1>
      <div className="h-1 w-24 bg-[var(--accent)] mb-12" />

      <div className="space-y-6 border-l-2 border-[rgba(var(--accent-rgb),0.4)] pl-6 sm:pl-8">
        {updates2026.map((item, idx) => (
          <div
            key={idx}
            className="relative bg-white/[0.03] border border-white/10 hover:border-[rgba(var(--accent-rgb),0.6)] rounded-2xl overflow-hidden transition-all"
          >
            <span className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-[var(--accent)] border-4 border-[var(--theme-bg)]" />
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-4 relative min-h-[190px] bg-[var(--theme-card)]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover"
                />
              </div>
              <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-center">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-[var(--accent-hover)] font-semibold">
                    {item.date}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest px-2.5 py-1 bg-[rgba(var(--accent-rgb),0.2)] text-[var(--accent-soft)] border border-[rgba(var(--accent-rgb),0.4)] font-semibold">
                    {item.status}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {item.title}
                </h2>
                <p className="text-zinc-300 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
