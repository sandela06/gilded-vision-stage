import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { FeaturedProperties, GallerySection } from "@/components/sections";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Properties — Outlier Real Estate" },
      { name: "description", content: "Browse Outlier's curated portfolio of architecturally significant residences." },
      { property: "og:title", content: "Properties — Outlier Real Estate" },
      { property: "og:description", content: "Browse Outlier's curated portfolio of architecturally significant residences." },
    ],
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="px-6 md:px-12 lg:px-16 pt-6">
        <SiteNav />
      </div>
      <header className="px-6 md:px-12 lg:px-16 pt-24 pb-12 max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Portfolio</p>
        <h1 className="text-5xl md:text-7xl font-normal max-w-4xl" style={{ letterSpacing: "-0.04em" }}>
          Properties of distinction.
        </h1>
        <p className="text-gray-300 mt-6 max-w-2xl">
          A private selection of residences spanning skylines, coastlines and quiet hillsides.
        </p>
      </header>
      <FeaturedProperties />
      <GallerySection />
      <Footer />
    </div>
  );
}
