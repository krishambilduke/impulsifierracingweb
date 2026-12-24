"use client";

import Image from "next/image";
import { useState } from "react";

const galleryItems = [
  { id: 1, title: "Safety Award Victory", category: "Celebrations", size: "large", img: "/gallery/baja-2026-winner.jpg" },
  { id: 2, title: "Pit Lane Prep", category: "Race Day", size: "small", img: "/gallery/a19-pit-prep.jpg" },
  { id: 3, title: "Team Briefing", category: "Behind the Scenes", size: "small", img: "/gallery/workshop-briefing.jpg" },
  { id: 4, title: "A19 In The Garage", category: "Cars", size: "medium", img: "/gallery/a19-garage-build.jpg" },
  { id: 5, title: "Valedictory Stage", category: "Celebrations", size: "small", img: "/gallery/baja-2026-stage.jpg" },
  { id: 6, title: "Blue Hour Track Run", category: "Race Day", size: "large", img: "/gallery/a19-blue-hour.jpg" },
  { id: 7, title: "Software & Vision Lab", category: "Team", size: "small", img: "/gallery/lab-vision.jpg" },
  { id: 8, title: "Campus Track Testing", category: "Behind the Scenes", size: "medium", img: "/gallery/a19-track-run.jpg" },
  { id: 9, title: "Driver In Cockpit", category: "Team", size: "small", img: "/gallery/a19-driver-cockpit.jpg" },
  { id: 10, title: "Victory Celebration", category: "Celebrations", size: "small", img: "/gallery/baja-2026-selfie.jpg" },
  { id: 11, title: "Chassis & Rear Drive", category: "Cars", size: "medium", img: "/gallery/a19-rear-brand.jpg" },
  { id: 12, title: "Ready For The Grid", category: "Race Day", size: "large", img: "/gallery/a19-front-day.jpg" },
];

export default function GalleryPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedItem = galleryItems.find((item) => item.id === selectedId) ?? null;

  return (
    <div className="bg-[var(--theme-bg)]">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden bg-[var(--theme-bg)] border-b border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-[rgba(var(--accent-rgb),0.1)] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 py-32 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[var(--accent)] text-sm font-medium tracking-wider uppercase block" style={{ marginBottom: "24px" }}>
              Moments Captured
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white" style={{ marginBottom: "32px" }}>
              Photo <span className="text-[var(--accent)]">Gallery</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed" style={{ marginBottom: "48px" }}>
              Capturing the speed, engineering, and glory of our A19 autonomous racing journey.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-[var(--theme-bg)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 auto-rows-[240px] sm:auto-rows-[250px]">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 cursor-pointer hover:border-[rgba(var(--accent-rgb),0.55)] transition-all duration-500 ${
                  item.size === "large"
                    ? "sm:col-span-2 sm:row-span-2"
                    : item.size === "medium"
                      ? "sm:col-span-2"
                      : ""
                }`}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes={item.size === "large" ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/85 to-transparent" style={{ padding: "24px 20px" }}>
                  <h3 className="text-white font-bold text-lg" style={{ marginBottom: "4px", lineHeight: "1.3" }}>
                    {item.title}
                  </h3>
                  <p className="text-[var(--accent)] text-xs font-medium uppercase tracking-wider">
                    {item.category}
                  </p>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/95 z-[10002] flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedId(null)}
        >
          <button
            onClick={() => setSelectedId(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div
            className="max-w-5xl w-full bg-[var(--theme-surface)] rounded-2xl border border-[rgba(var(--accent-rgb),0.4)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh] bg-black">
              <Image
                src={selectedItem.img}
                alt={selectedItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="p-5 flex items-center justify-between border-t border-white/10">
              <div>
                <h3 className="text-white font-bold text-lg">{selectedItem.title}</h3>
                <p className="text-[var(--accent)] text-xs font-mono uppercase tracking-widest mt-0.5">
                  {selectedItem.category}
                </p>
              </div>
              <span className="text-white/40 text-xs font-mono">Click outside to close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
