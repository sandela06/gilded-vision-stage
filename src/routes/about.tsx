import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { AboutSection, AmenitiesSection, TestimonialsSection } from "@/components/sections";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Outlier Real Estate" },
      { name: "description", content: "A studio of rare estates pairing visionary architecture with discerning collectors." },
      { property: "og:title", content: "About — Outlier Real Estate" },
      { property: "og:description", content: "A studio of rare estates pairing visionary architecture with discerning collectors." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="px-6 md:px-12 lg:px-16 pt-6">
        <SiteNav />
      </div>
      <header className="px-6 md:px-12 lg:px-16 pt-24 pb-12 max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Our Story</p>
        <h1 className="text-5xl md:text-7xl font-normal max-w-4xl" style={{ letterSpacing: "-0.04em" }}>
          A decade of singular addresses.
        </h1>
      </header>
      <AboutSection />
      <AmenitiesSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
