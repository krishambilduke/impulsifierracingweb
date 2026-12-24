import Image from "next/image";
import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="py-20 sm:py-24 bg-[var(--theme-bg-alt)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="text-[var(--accent)]">Impulsifier</span>
            </h2>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-xl">
              We&apos;re a student autonomous racing team built on precision engineering and
              relentless iteration. From the workshop to the track, every decision is driven by
              speed, safety, and teamwork.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/about"
                className="px-7 py-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] font-semibold rounded-full transition-colors duration-300 text-sm sm:text-base"
              >
                Learn More
              </Link>
              <Link
                href="/2026/team"
                className="px-7 py-3 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors duration-300 text-sm sm:text-base"
              >
                Meet the Team
              </Link>
            </div>
          </div>

          <div className="relative h-[260px] sm:h-[320px] md:h-[380px] rounded-2xl overflow-hidden border border-white/10 bg-[var(--theme-card)]">
            <Image
              src="/gallery/baja-2026-lawn-team.jpg"
              alt="Impulsifier Racing 2026 team celebrating Safety Award"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
