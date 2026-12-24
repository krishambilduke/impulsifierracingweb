"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  social?: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export const defaultTeamMembers: TeamMember[] = [
  {
    name: "Shantanu Anantwar",
    role: "Software Lead",
    department: "Software & AI",
    bio: "Working on vehicle path planning, control logic, sensor interfacing and simulations.",
    image: "/shantanu_anantwar_pfp - Shantanu.jpg",
    social: { twitter: "#", instagram: "#" },
  },
  {
    name: "Shloak Nioding",
    role: "Chief Engineer",
    department: "Software & AI",
    bio: "Computer science undergrad working at intersection of machine learning and robotics.",
    image: "/Shloak_Nioding_pfp - CSE_C2_34_Shloak Nioding.jpg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Pranil Bankar",
    role: "Software Engineer",
    department: "Software & AI",
    bio: "Senior Software team member.",
    image: "/Pranil_Bankar_pfp - Pranil Bankar.jpeg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Devansh Goel",
    role: "Jr. Software Engineer",
    department: "Software & AI",
    bio: "Tech Nerd working on Emergency braking system and Control Logic.",
    image: "/team/director-1.jpg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Sachin Mardikar",
    role: "Jr. Software Engineer",
    department: "Software & AI",
    bio: "A curious engineer who enjoys building reliable autonomous systems and solving real-world problems through practical AI.",
    image: "/Sachin_Mardikar_pfp - Sachin Mardikar.jpeg",
    social: { twitter: "#", instagram: "#" },
  },
  {
    name: "Ayush Khandwe",
    role: "Electronics Engineer",
    department: "Electronics",
    bio: "Responsible for the electrical and electronics domain of the autonomous A-Baja vehicle, focusing on power distribution and integration.",
    image: "/Ayush_Khandwe_pfp - Dangerous Boi.jpg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Govind Dhengare",
    role: "Electronics Engineer",
    department: "Electronics",
    bio: "Handling electronics and electrical architecture for Steer-By-Wire and Brake-By-Wire, ensuring closed loop control and safe operation.",
    image: "/Govind_Dhengare_pfp - Govind Dhengare.jpg",
    social: { linkedin: "#" },
  },
  {
    name: "Jigisha Mandavkar",
    role: "Creative Media",
    department: "Creative & PR",
    bio: "Creative media enthusiast crafting impactful visuals and stories for Impulsifier's autonomous vehicle team.",
    image: "/Jigisha_Mandavksr_pfp - Jigisha.jpg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Pradaksh Sawai",
    role: "AI/ML Engineer",
    department: "Software & AI",
    bio: "I design autonomous intelligence, teaching machines to perceive the road, reason in motion, and drive the future!",
    image: "/pradaksh_sawai_pfp - Pradaksh Sawai.jpeg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Tamanna Sura",
    role: "Designer",
    department: "Creative & PR",
    bio: "An ambitious and brilliant mind fueled by passion, discipline, and vision, committed to pushing boundaries and achieving excellence in racing.",
    image: "/Tamanna_Sura_photo - Tamanna Sura.jpeg",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Astha Pande",
    role: "PR & Management",
    department: "Creative & PR",
    bio: "I'm Astha, handling PR & Management at Impulsifier Racing, driving partnerships, visibility, and seamless team coordination.",
    image: "/Astha_Pande_pfp - Astha Pande.JPG",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    name: "Yash Dudhabale",
    role: "Jr. Software Engineer",
    department: "Software & AI",
    bio: "Ambitious learner, always eager to grow, explore new ideas, and build meaningful projects through continuous learning.",
    image: "/yash_dudhabale_pfp - Yash Dudhabale.jpg",
    social: { twitter: "#", linkedin: "#" },
  },
];

interface TeamShowcaseProps {
  eyebrow: string;
  headingPrefix: string;
  headingAccent: string;
  subtitle: string;
  members?: TeamMember[];
  showDepartmentFilter?: boolean;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default function TeamShowcase({
  eyebrow,
  headingPrefix,
  headingAccent,
  subtitle,
  members = defaultTeamMembers,
  showDepartmentFilter = true,
}: TeamShowcaseProps) {
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [revealed, setRevealed] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const gridRef = useRef<HTMLElement | null>(null);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(members.map((m) => m.department)));
    return ["All", ...unique];
  }, [members]);

  const filteredMembers = useMemo(
    () =>
      selectedDept === "All"
        ? members
        : members.filter((m) => m.department === selectedDept),
    [members, selectedDept]
  );

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Re-trigger staggered reveal when filter changes
  const handleSelectDept = (dept: string) => {
    setSelectedDept(dept);
    setSelectedIdx(null);
    setRevealed(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setRevealed(true));
    });
  };

  const activeMember = selectedIdx !== null ? filteredMembers[selectedIdx] ?? null : null;

  return (
    <div className="bg-[var(--theme-bg)] min-h-screen">
      {/* Header Banner */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden bg-[var(--theme-bg)] border-b border-white/10">
        <div className="absolute inset-0 bg-racing-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[680px] h-[680px] rounded-full bg-[rgba(var(--accent-rgb),0.12)] blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-24 md:py-28 relative z-10 w-full">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[var(--accent-hover)] text-xs font-mono font-semibold tracking-[0.26em] uppercase mb-5">
              <span className="w-5 h-px bg-[var(--accent)]" />
              {eyebrow}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-5 tracking-tight">
              {headingPrefix} <span className="text-[var(--accent)]">{headingAccent}</span>
            </h1>
            <p className="text-white/65 text-base md:text-lg leading-relaxed mb-9 max-w-2xl">
              {subtitle}
            </p>

            {/* Department Filter Bar with Counts */}
            {showDepartmentFilter && (
              <div className="flex flex-wrap gap-2.5">
                {departments.map((dept) => {
                  const count =
                    dept === "All"
                      ? members.length
                      : members.filter((m) => m.department === dept).length;
                  const active = selectedDept === dept;

                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => handleSelectDept(dept)}
                      className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-semibold border transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                        active
                          ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--theme-contrast)] shadow-[0_0_22px_rgba(var(--accent-rgb),0.4)]"
                          : "bg-white/[0.03] border-white/15 text-white/70 hover:border-[var(--accent-hover)] hover:text-white"
                      }`}
                    >
                      <span>{dept}</span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                          active ? "bg-black/25 text-white" : "bg-white/10 text-white/60"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Team Reveal Grid */}
      <section ref={gridRef} className="py-20 md:py-24 bg-[var(--theme-bg)] relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
            {filteredMembers.map((member, index) => (
              <TeamCard
                key={`${selectedDept}-${member.name}`}
                member={member}
                index={index}
                revealed={revealed}
                hasBrokenImage={Boolean(brokenImages[member.image])}
                onImageError={() =>
                  setBrokenImages((prev) => ({ ...prev, [member.image]: true }))
                }
                onSelect={() => setSelectedIdx(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Clean Profile Inspection Modal */}
      {activeMember && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-[10002] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[var(--theme-surface)] border border-[rgba(var(--accent-rgb),0.45)] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(var(--accent-rgb),0.22)] grid grid-cols-1 sm:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close profile"
              onClick={() => setSelectedIdx(null)}
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/70 border border-white/15 text-white/80 hover:text-[var(--accent)] hover:border-[var(--accent)] flex items-center justify-center z-20 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="sm:col-span-5 relative aspect-[4/5] sm:aspect-auto min-h-[280px] bg-[var(--theme-card)]">
              {!brokenImages[activeMember.image] ? (
                <Image
                  src={activeMember.image}
                  alt={activeMember.name}
                  fill
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [activeMember.image]: true }))
                  }
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-carbon-weave">
                  <span className="text-4xl font-black text-[var(--accent)] font-mono">
                    {getInitials(activeMember.name)}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-surface)] via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[var(--theme-surface)]/40" />
            </div>

            <div className="sm:col-span-7 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs text-[var(--accent-hover)] font-bold">
                    #{String(selectedIdx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent-soft)] border border-[rgba(var(--accent-rgb),0.3)] font-semibold">
                    {activeMember.department}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {activeMember.name}
                </h2>
                <p className="text-[var(--accent)] text-xs font-semibold uppercase tracking-[0.2em] mt-1.5 mb-5">
                  {activeMember.role}
                </p>
                <p className="text-white/75 text-sm leading-relaxed">
                  {activeMember.bio}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 mt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + filteredMembers.length) % filteredMembers.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-white/70 hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>
                <span className="font-mono text-xs text-white/40">
                  {selectedIdx + 1} / {filteredMembers.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % filteredMembers.length)
                  }
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-white/70 hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface TeamCardProps {
  member: TeamMember;
  index: number;
  revealed: boolean;
  hasBrokenImage: boolean;
  onImageError: () => void;
  onSelect: () => void;
}

function TeamCard({
  member,
  index,
  revealed,
  hasBrokenImage,
  onImageError,
  onSelect,
}: TeamCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 7;
    const rotateX = (0.5 - y) * 7;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transitionDelay: revealed ? `${index * 65}ms` : "0ms",
        clipPath: revealed ? "inset(0% 0% 0% 0% round 16px)" : "inset(100% 0% 0% 0% round 16px)",
      }}
      className={`group relative text-left rounded-2xl overflow-hidden bg-[var(--theme-surface)] border border-white/10 hover:border-[rgba(var(--accent-rgb),0.65)] transition-[clip-path,opacity,border-color,box-shadow,transform] duration-700 ease-out hover:shadow-[0_14px_38px_rgba(var(--accent-rgb),0.18)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
        revealed ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Subtle cursor spotlight border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
        style={{
          background:
            "radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--accent-rgb),0.16), transparent 65%)",
        }}
      />

      {/* Sweeping orange reveal line on top edge */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent z-20 transition-opacity duration-700 ${
          revealed ? "opacity-60 group-hover:opacity-100" : "opacity-0"
        }`}
      />

      {/* Portrait container */}
      <div className="aspect-[3/4] relative overflow-hidden bg-[var(--theme-card)]">
        {!hasBrokenImage ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onError={onImageError}
            className="object-cover grayscale-[22%] contrast-[1.04] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-carbon-weave flex flex-col items-center justify-center gap-2">
            <div className="w-16 h-16 rounded-full bg-[rgba(var(--accent-rgb),0.15)] border border-[rgba(var(--accent-rgb),0.45)] flex items-center justify-center">
              <span className="font-mono text-xl font-black text-[var(--accent)]">
                {getInitials(member.name)}
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
              {member.department}
            </span>
          </div>
        )}

        {/* Base vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/25 to-transparent" />

        {/* Top Pit Number & Division Tag */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-black/70 border border-white/15 text-[var(--accent-hover)] backdrop-blur-sm">
            #{String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/70 border border-white/10 text-white/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {member.department}
          </span>
        </div>

        {/* Bottom Info + Slide-Up Bio Drawer (keeps portrait visible) */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-5 bg-gradient-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/92 to-transparent">
          <h3 className="text-lg font-bold text-white leading-snug group-hover:text-[var(--accent-soft)] transition-colors">
            {member.name}
          </h3>
          <p className="text-[var(--accent)] text-xs font-semibold uppercase tracking-wider mt-0.5">
            {member.role}
          </p>

          {/* Bio slides open cleanly inside the drawer */}
          <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
            <div className="overflow-hidden">
              <p className="text-white/75 text-xs leading-relaxed pt-3 border-t border-white/10 mt-3 line-clamp-3">
                {member.bio}
              </p>
              <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-[var(--accent-hover)] mt-2">
                Click to inspect &rarr;
              </span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
