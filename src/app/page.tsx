import Hero from "@/components/Hero";
import GlobeVideoSection from "@/components/GlobeVideoSection";
import RacingLineTimeline from "@/components/RacingLineTimeline";
import FeaturesSection from "@/components/FeaturesSection";
import PartnersSection from "@/components/PartnersSection";
import GallerySection from "@/components/GallerySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--theme-bg)] text-white overflow-x-clip">
      <Hero />
      <GlobeVideoSection />
      <RacingLineTimeline />
      <FeaturesSection />
      <PartnersSection />
      <GallerySection />
      <CTASection />
      <Footer />
    </main>
  );
}