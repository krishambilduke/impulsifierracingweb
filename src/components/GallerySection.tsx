"use client";

import Masonry from "./Masonry";

const galleryItems = [
  { id: 1, height: 460, img: "/gallery/a19-rear-brand.jpg" },
  { id: 2, height: 340, img: "/gallery/baja-2026-winner.jpg" },
  { id: 3, height: 420, img: "/gallery/a19-front-day.jpg" },
  { id: 4, height: 440, img: "/gallery/a19-blue-hour.jpg" },
  { id: 5, height: 320, img: "/gallery/a19-garage-build.jpg" },
  { id: 6, height: 420, img: "/gallery/a19-dusk-beacon.jpg" },
  { id: 7, height: 360, img: "/gallery/baja-2026-selfie.jpg" },
  { id: 8, height: 400, img: "/gallery/a19-side-profile.jpg" },
  { id: 9, height: 330, img: "/gallery/baja-2026-lawn-team.jpg" },
  { id: 10, height: 410, img: "/gallery/a19-track-run.jpg" },
];

export default function GallerySection() {
  return (
    <section className="w-full pt-48 pb-32 bg-[var(--theme-bg)] relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-8 sm:px-10 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center" style={{ marginBottom: "48px", marginTop: "58px" }}>
          <span className="text-[var(--accent)] text-sm font-medium tracking-wider uppercase mb-4 block">
            Our Gallery
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
            style={{ marginBottom: "24px" }}
          >
            Racing <span className="text-[var(--accent)]">Moments</span>
          </h2>
        </div>

        {/* Masonry Gallery */}
        <div className="w-full min-h-[720px] relative">
          <Masonry
            items={galleryItems}
            scaleOnHover={true}
            hoverScale={1.05}
            blurToFocus={true}
            colorShiftOnHover={true}
          />
        </div>
      </div>
    </section>
  );
}
