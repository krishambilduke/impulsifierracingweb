"use client";

import Image from "next/image";
import Link from "next/link";

const updatePosts = [
  {
    slug: "baja-2026-safety-award",
    title: "BAJA SAEINDIA 2026 aBAJA: Safety Award Winners",
    excerpt: "Our team brought home the Safety Award (₹20,000) at Sri Sairam Engineering College, Chennai, recognizing our redundant EBS, wiring discipline, and pit safety.",
    date: "Aug 02, 2026",
    category: "Award",
    readTime: "4 min read",
    featured: true,
    image: "/gallery/baja-2026-winner.jpg",
    href: "/2026/events-and-updates",
  },
  {
    slug: "a19-challenger-build",
    title: "Inside The A19 Autonomous Challenger",
    excerpt: "Get a close look at our 2026 A19 vehicle—from tubular roll-cage fabrication and forged-carbon rear panels to steer-by-wire actuation and safety beacons.",
    date: "Jul 24, 2026",
    category: "Technology",
    readTime: "5 min read",
    featured: true,
    image: "/gallery/a19-garage-build.jpg",
    href: "/2026/gallery",
  },
  {
    slug: "autonomous-vehicle-workshop",
    title: "Autonomous Vehicle Workshop & Live Demo",
    excerpt: "Sharing ROS 2 perception, path planning, and real-world autonomous systems with students on campus, capped off with a live A19 walkthrough.",
    date: "Aug 24, 2026",
    category: "Workshop",
    readTime: "3 min read",
    featured: false,
    image: "/gallery/workshop-demo.jpg",
    href: "/2026/events-and-updates",
  },
  {
    slug: "engineering-deep-dive",
    title: "Software & Perception Lab Deep Dive",
    excerpt: "Behind the scenes with the team building sensor fusion, point-cloud processing, and closed-loop waypoint tracking pipelines.",
    date: "Feb 02, 2026",
    category: "Technology",
    readTime: "6 min read",
    featured: false,
    image: "/gallery/lab-vision.jpg",
    href: "/technology",
  },
  {
    slug: "team-celebration-2026",
    title: "Celebrating With The Full 2026 Squad",
    excerpt: "Months of late nights in the workshop paid off at BAJA SAEINDIA 2026—meet the engineers, designers, and strategists who made A19 possible.",
    date: "Aug 03, 2026",
    category: "Team",
    readTime: "3 min read",
    featured: false,
    image: "/gallery/baja-2026-lawn-team.jpg",
    href: "/2026/team",
  },
  {
    slug: "valedictory-moments",
    title: "On Stage At The Valedictory Ceremony",
    excerpt: "Highlights from receiving the Safety Award on stage in Chennai and celebrating with the team.",
    date: "Aug 02, 2026",
    category: "Behind the Scenes",
    readTime: "4 min read",
    featured: false,
    image: "/gallery/baja-2026-stage.jpg",
    href: "/gallery",
  },
];

export default function UpdatesPage() {
  const featuredPosts = updatePosts.filter((post) => post.featured);
  const regularPosts = updatePosts.filter((post) => !post.featured);

  return (
    <div className="bg-[var(--theme-bg)]">
      {/* Hero Section */}
      <section className="relative min-h-[55vh] flex items-center overflow-hidden bg-[var(--theme-bg)] border-b border-white/5">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-[rgba(var(--accent-rgb),0.1)] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 py-28 relative z-10">
          <div className="max-w-3xl">
            <span className="text-[var(--accent)] text-sm font-medium tracking-wider uppercase block" style={{ marginBottom: "24px" }}>
              Latest News
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white" style={{ marginBottom: "32px" }}>
              Team <span className="text-[var(--accent)]">Updates</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              Stay up to date with real milestones, build logs, and competition stories from Impulsifier Racing.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 bg-[var(--theme-bg)] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ marginBottom: "40px" }}>
            Featured <span className="text-[var(--accent)]">Stories</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={post.href}
                className="group block bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-[rgba(var(--accent-rgb),0.55)] transition-all duration-300"
              >
                <div className="aspect-video bg-[var(--theme-card)] relative border-b border-white/10 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div style={{ padding: "28px" }}>
                  <div className="flex items-center gap-4" style={{ marginBottom: "16px" }}>
                    <span className="text-[var(--accent)] text-xs font-medium uppercase tracking-wider">{post.category}</span>
                    <span className="text-white/40 text-xs">{post.date}</span>
                    <span className="text-white/40 text-xs">• {post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent)] transition-colors" style={{ marginBottom: "12px" }}>
                    {post.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Posts */}
      <section className="py-20 bg-[var(--theme-bg)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ marginBottom: "30px" }}>
            All <span className="text-[var(--accent)]">Stories</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {regularPosts.map((post) => (
              <Link
                key={post.slug}
                href={post.href}
                className="group block bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 hover:border-[rgba(var(--accent-rgb),0.55)] transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-[var(--theme-card)] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div style={{ padding: "20px" }}>
                  <div className="flex items-center gap-3" style={{ marginBottom: "10px" }}>
                    <span className="text-[var(--accent)] text-xs font-medium uppercase tracking-wider">{post.category}</span>
                    <span className="text-white/40 text-xs">{post.date}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-[var(--accent)] transition-colors" style={{ marginBottom: "8px" }}>
                    {post.title}
                  </h3>
                  <p className="text-white/60 text-xs leading-relaxed line-clamp-3" style={{ marginBottom: "12px" }}>
                    {post.excerpt}
                  </p>
                  <div className="text-white/40 text-xs">{post.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
