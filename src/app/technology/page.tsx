import Image from "next/image";
import Link from "next/link";

const techSystems = [
  {
    tag: "01 // PERCEPTION",
    title: "3D LiDAR & Vision Fusion",
    desc: "Real-time point-cloud clustering and camera detection tuned for dust, glare, and rugged off-road Baja circuits.",
    image: "/autonomous-stack.jpg",
    alt: "3D LiDAR perception rays on autonomous buggy",
  },
  {
    tag: "02 // SOFTWARE LAB",
    title: "ROS 2 Planning & Telemetry",
    desc: "Closed-loop waypoint generation, simulation replay, and live pit-wall diagnostics engineered in our software lab.",
    image: "/gallery/lab-vision.jpg",
    alt: "Software lab laptops with autonomous vision screen",
  },
  {
    tag: "03 // CHASSIS",
    title: "Tubular Spaceframe & Suspension",
    desc: "Lightweight chrome-moly roll cage paired with long-travel off-road suspension built to handle autonomous cornering.",
    image: "/gallery/chassis-bare.jpg",
    alt: "Bare tubular roll cage and suspension assembly",
  },
  {
    tag: "04 // DRIVETRAIN & SAFETY",
    title: "Drive-By-Wire, Beacons & Dual EBS",
    desc: "High-torque steer-by-wire actuation, redundant emergency braking, and award-winning electrical safety discipline.",
    image: "/gallery/a19-rear-brand.jpg",
    alt: "A19 rear forged-carbon panel, safety beacons, and drivetrain",
  },
  {
    tag: "05 // INTEGRATION",
    title: "A19 Garage Assembly",
    desc: "End-to-end packaging of batteries, controllers, actuator mounts, and sensor wiring harnesses inside our workshop.",
    image: "/gallery/a19-garage-build.jpg",
    alt: "A19 vehicle assembled inside the garage",
  },
  {
    tag: "06 // TRACK OPS",
    title: "Pit Inspection & Live Debugging",
    desc: "Rapid pre-run calibration, sensor health verification, and real-time tuning during SAEINDIA aBAJA track sessions.",
    image: "/gallery/a19-pit-prep.jpg",
    alt: "Team inspecting A19 electronics in pit bay",
  },
];

export default function TechnologyPage() {
  return (
    <div className="bg-[var(--theme-bg)] min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-racing-grid opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[380px] sm:w-[720px] h-[380px] sm:h-[720px] rounded-full bg-[rgba(var(--accent-rgb),0.1)] blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 py-20 sm:py-28 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[var(--accent-hover)] text-xs font-mono uppercase tracking-[0.26em] block mb-4">
              Autonomous Stack // A19 Hardware
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Our <span className="text-[var(--accent)]">Technology</span>
            </h1>
            <p className="text-white/65 text-base sm:text-lg leading-relaxed">
              From raw 3D point clouds to drive-by-wire torque commands — explore the software,
              electronics, and mechanical architecture behind Impulsifier Racing&apos;s A19 vehicle.
            </p>
          </div>
        </div>
      </section>

      {/* Systems Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techSystems.map((sys) => (
              <article
                key={sys.tag}
                className="group rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[rgba(var(--accent-rgb),0.6)] transition-colors"
              >
                <div className="relative aspect-[16/10] bg-[var(--theme-card)] overflow-hidden border-b border-white/10">
                  <Image
                    src={sys.image}
                    alt={sys.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent-hover)]">
                    {sys.tag}
                  </span>
                  <h2 className="text-xl font-bold text-white mt-2 mb-3">{sys.title}</h2>
                  <p className="text-white/65 text-sm leading-relaxed">{sys.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/2026/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] text-sm font-semibold transition-colors"
            >
              Explore 2026 Build Archive &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
