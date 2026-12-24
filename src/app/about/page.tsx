"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CoreValuesGrid from "@/components/CoreValuesGrid";

const journeyPhotos = [
  {
    src: "/gallery/chassis-bare.jpg",
    stage: "01 // Fabrication",
    title: "Roll Cage & Chassis",
  },
  {
    src: "/gallery/a19-garage-build.jpg",
    stage: "02 // Integration",
    title: "A19 Garage Build",
  },
  {
    src: "/gallery/a19-pit-prep.jpg",
    stage: "03 // Inspection",
    title: "Pit Lane Readiness",
  },
  {
    src: "/gallery/baja-2026-winner.jpg",
    stage: "04 // Victory",
    title: "BAJA 2026 Safety Award",
  },
];

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--theme-bg)]">
      {/* Hero Section */}
      <section className="relative py-16 pt-24 sm:pt-32 lg:pt-40 bg-[var(--theme-bg)] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] sm:w-[800px] h-[400px] sm:h-[800px] rounded-full bg-[rgba(var(--accent-rgb),0.1)] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 sm:mb-8">
              About <span className="text-[var(--accent)]">Impulsifier</span>
            </h1>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed">
              Impulsifier Racing is more than a team—it&apos;s a family united by passion for speed,
              precision engineering, and the relentless pursuit of autonomous racing excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section ref={sectionRef} className="py-14 sm:py-20 bg-[var(--theme-bg)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <span className="text-[var(--accent)] text-sm font-medium tracking-wider uppercase block mb-5">
                Our Journey
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                The Journey That Defines Our <span className="text-[var(--accent)]">Speed</span>
              </h2>
              <div className="text-white/60 leading-relaxed space-y-5 text-sm sm:text-base">
                <p>
                  Impulsifier Racing began as a small group of engineering enthusiasts with a shared
                  dream: to build autonomous off-road racing machines that push the boundaries of
                  what&apos;s possible.
                </p>
                <p>
                  What began in a modest college garage has grown into a national competitor at
                  SAEINDIA aBAJA, bringing home the 2026 Safety Award (₹20,000) in Chennai.
                </p>
                <p>
                  Every sensor mount, wire harness, and line of ROS 2 planning code is built and
                  tested by our students—united by one goal: racing glory.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div
              className={`grid grid-cols-2 gap-4 sm:gap-6 transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              {[
                { number: "2015", label: "Founded" },
                { number: "25+", label: "Race Victories" },
                { number: "150+", label: "Team Members" },
                { number: "2026", label: "Safety Award" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all duration-300 p-6 sm:p-8"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-[var(--accent)] mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/60 text-xs sm:text-sm uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Journey Photo Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {journeyPhotos.map((photo) => (
              <div
                key={photo.src}
                className="group rounded-2xl overflow-hidden border border-white/10 hover:border-[rgba(var(--accent-rgb),0.55)] bg-[var(--theme-card)] transition-colors"
              >
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent-hover)]">
                    {photo.stage}
                  </span>
                  <h3 className="text-white font-semibold text-sm mt-1">{photo.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 sm:py-20 bg-[var(--theme-bg)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-[var(--accent)] text-sm font-medium tracking-wider uppercase block mb-4">
              Our Purpose
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Mission &amp; <span className="text-[var(--accent)]">Vision</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="group bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 p-7 sm:p-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[rgba(var(--accent-rgb),0.12)] flex items-center justify-center text-[var(--accent)] group-hover:scale-110 transition-transform duration-300 mb-6">
                <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                To push the limits of racing technology and human performance, creating machines and
                experiences that inspire the next generation of racers and engineers.
              </p>
            </div>

            <div className="group bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 p-7 sm:p-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[rgba(var(--accent-rgb),0.12)] flex items-center justify-center text-[var(--accent)] group-hover:scale-110 transition-transform duration-300 mb-6">
                <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-white/60 leading-relaxed text-sm sm:text-base">
                To become the world&apos;s most innovative and successful student racing team, known
                for cutting-edge autonomous technology, exceptional talent, and unwavering excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 sm:py-20 bg-[var(--theme-bg)]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center mb-12 sm:mb-16">
            <span className="text-[var(--accent)] text-sm font-medium tracking-wider uppercase block mb-4">
              What Drives Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Our Core <span className="text-[var(--accent)]">Values</span>
            </h2>
          </div>

          <CoreValuesGrid
            values={[
              {
                title: "Excellence",
                description: "We strive for perfection in everything we do, from engineering to execution.",
                icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Innovation",
                description: "We embrace new ideas and technologies to stay ahead of the competition.",
                icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
              },
              {
                title: "Teamwork",
                description: "We succeed together as one unified team, supporting each other every step.",
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
              },
              {
                title: "Integrity",
                description: "We compete fairly and honestly, upholding the highest standards of sportsmanship.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Passion",
                description: "We love what we do and it shows in every race, every design, every victory.",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              },
              {
                title: "Resilience",
                description: "We learn from setbacks and come back stronger, never giving up on our goals.",
                icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
              },
            ]}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[var(--theme-bg)]">
        <div className="max-w-4xl mx-auto px-5 sm:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Want to be part of our <span className="text-[var(--accent)]">story</span>?
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Whether you&apos;re a potential sponsor, aspiring team member, or racing enthusiast,
            we&apos;d love to hear from you.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] font-semibold rounded-full transition-colors duration-300 px-8 py-3.5 text-base"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
