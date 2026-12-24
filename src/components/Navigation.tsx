"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

const season2026Links = [
  { label: "Team", href: "/2026/team" },
  { label: "Gallery", href: "/2026/gallery" },
  { label: "Events & Updates", href: "/2026/events-and-updates" },
];

const season2027Links = [
  { label: "Team", href: "/2027/team" },
  { label: "Gallery", href: "/2027/gallery" },
  { label: "Events & Updates", href: "/2027/events-and-updates" },
];

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Technology", href: "/technology" },
  { label: "Events", href: "/events" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close on Escape key & lock background scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-[var(--theme-bg)]/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-10 lg:px-12 flex items-center justify-between">
          {/* Top-Left: Club Logo + Brand Name */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <Image
              src="/logo.jpeg"
              alt="Impulsifier Racing"
              width={40}
              height={40}
              className="w-10 h-10 object-contain flex-shrink-0"
              priority
            />
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold tracking-wider text-base sm:text-lg uppercase">
                Impulsifier
              </span>
              <span className="text-[var(--accent)] font-mono text-[10px] tracking-[0.28em] uppercase mt-0.5">
                Racing
              </span>
            </div>
          </Link>

          {/* Top-Right: Theme Switcher + MENU Trigger Button */}
          <div className="flex items-center gap-2.5">
            <ThemeSwitcher />
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--theme-card)] border border-white/20 hover:border-[var(--accent)] text-white text-xs font-mono font-semibold tracking-[0.2em] uppercase transition-all duration-200 cursor-pointer"
            >
              <span>Menu</span>
              <Menu className="w-4 h-4 text-[var(--accent)]" />
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-50 bg-black/75 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-Over Quick Navigation Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-[380px] bg-[var(--theme-surface)] border-l border-[rgba(var(--accent-rgb),0.3)] shadow-[-20px_0_60px_rgba(0,0,0,0.85)] flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[var(--accent-hover)] mb-1">
              Quick Navigation
            </p>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Impulsifier Racing
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          {/* 2026 SEASON */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold tracking-wider uppercase text-white">
                2026 Season
              </span>
              <Link
                href="/2026"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold uppercase tracking-widest text-[var(--accent-hover)] hover:text-[var(--accent)] transition-colors"
              >
                Hub
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2">
              {season2026Links.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 group ${
                      active
                        ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--theme-contrast)] shadow-[0_0_20px_rgba(var(--accent-rgb),0.35)]"
                        : "bg-[var(--theme-card)]/80 border-white/10 text-white/80 hover:border-[rgba(var(--accent-rgb),0.6)] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        active ? "text-white" : "text-[var(--accent-hover)]"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* 2027 SEASON */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold tracking-wider uppercase text-white">
                2027 Season
              </span>
              <Link
                href="/2027"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold uppercase tracking-widest text-[var(--accent-hover)] hover:text-[var(--accent)] transition-colors"
              >
                Hub
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-2">
              {season2027Links.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-medium transition-all duration-200 group ${
                      active
                        ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--theme-contrast)] shadow-[0_0_20px_rgba(var(--accent-rgb),0.35)]"
                        : "bg-[var(--theme-card)]/80 border-white/10 text-white/80 hover:border-[rgba(var(--accent-rgb),0.6)] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        active ? "text-white" : "text-[var(--accent-hover)]"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/50 mb-3">
              Explore
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {exploreLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2.5 rounded-lg border text-sm font-medium text-center transition-all duration-200 ${
                      active
                        ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--theme-contrast)] shadow-[0_0_16px_rgba(var(--accent-rgb),0.3)]"
                        : "bg-[var(--theme-card)]/80 border-white/10 text-white/80 hover:border-[rgba(var(--accent-rgb),0.6)] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Drawer Footer CTA */}
        <div className="p-6 border-t border-white/10">
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--theme-contrast)] font-semibold text-sm tracking-wide transition-colors shadow-[0_0_24px_rgba(var(--accent-rgb),0.35)]"
          >
            Get In Touch
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </>
  );
}