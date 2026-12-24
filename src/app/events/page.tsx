"use client";

import Image from "next/image";
import Link from "next/link";

const upcomingEvents = [
  {
    date: "2027 Season",
    title: "Next-Gen Autonomous Track Shakedown & Competition",
    location: "SAEINDIA aBAJA 2027",
    type: "Race",
    status: "Upcoming",
  },
];

const pastEvents = [
  {
    date: "Aug 24, 2026",
    title: "Autonomous Vehicle Workshop",
    location: "Campus Seminar & Workshop Bay",
    type: "Workshop",
    result: "Live A19 Demo",
    image: "/gallery/workshop-seminar.jpg",
    alt: "Autonomous Vehicle Workshop seminar hall",
  },
  {
    date: "Aug 02, 2026",
    title: "BAJA SAEINDIA 2026 — aBAJA",
    location: "Sri Sairam Engineering College, Chennai",
    type: "Competition",
    result: "Safety Award Winner (₹20,000)",
    image: "/gallery/baja-2026-winner.jpg",
    alt: "BAJA SAEINDIA 2026 Safety Award winning team",
  },
];

export default function EventsPage() {
  return (
    <div className="bg-[var(--theme-bg)]">
      {/* Hero Section */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden bg-[var(--theme-bg)] border-b border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] md:w-[800px] h-[400px] md:h-[800px] rounded-full bg-[rgba(var(--accent-rgb),0.1)] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 py-20 md:py-28 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[var(--accent)] text-xs sm:text-sm font-medium tracking-wider uppercase block mb-3">
              Race Calendar
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6">
              Events &amp; <span className="text-[var(--accent)]">Milestones</span>
            </h1>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed">
              Follow Impulsifier Racing from national autonomous competitions to campus engineering workshops.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 md:py-16 bg-[var(--theme-bg)] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-8">
            Upcoming <span className="text-[var(--accent)]">Events</span>
          </h2>
          <div className="space-y-4 md:space-y-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row md:items-center justify-between bg-white/5 border border-white/10 rounded-xl md:rounded-2xl hover:bg-white/10 hover:border-[rgba(var(--accent-rgb),0.5)] transition-all duration-300 p-5 sm:p-6 md:p-7"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8">
                  <div className="text-[var(--accent)] font-mono text-xs sm:text-sm font-medium min-w-[120px]">
                    {event.date}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{event.title}</h3>
                    <p className="text-white/60 text-xs sm:text-sm">{event.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 md:gap-3 mt-3 md:mt-0">
                  <span className="bg-[rgba(var(--accent-rgb),0.1)] text-[var(--accent)] rounded-full text-[10px] sm:text-xs font-medium uppercase border border-[rgba(var(--accent-rgb),0.25)] px-3 py-1">
                    {event.type}
                  </span>
                  <span className="bg-green-500/10 text-green-400 rounded-full text-[10px] sm:text-xs font-medium uppercase border border-green-500/20 px-3 py-1">
                    {event.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events */}
      <section className="py-12 md:py-16 pb-20 md:pb-24 bg-[var(--theme-bg)]">
        <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-8">
            Completed <span className="text-[var(--accent)]">2026 Events</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {pastEvents.map((event) => (
              <div
                key={event.title}
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[rgba(var(--accent-rgb),0.55)] transition-all duration-300"
              >
                <div className="relative aspect-video bg-[var(--theme-card)] overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs text-[var(--accent-hover)]">{event.date}</span>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent-soft)] border border-[rgba(var(--accent-rgb),0.35)]">
                      {event.result}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
                  <p className="text-white/60 text-sm">{event.location}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/2026/events-and-updates"
              className="inline-flex items-center gap-2 text-[var(--accent)] hover:text-[var(--accent-hover)] font-medium transition-colors duration-300 text-sm sm:text-base"
            >
              View Full 2026 Timeline
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
