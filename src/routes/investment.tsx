import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { InvestmentSection, FAQSection } from "@/components/sections";

export const Route = createFileRoute("/investment")({
  head: () => ({
    meta: [
      { title: "Investment — Outlier Real Estate" },
      { name: "description", content: "Investment-grade residences, proprietary yield models, and end-to-end structuring." },
      { property: "og:title", content: "Investment — Outlier Real Estate" },
      { property: "og:description", content: "Investment-grade residences, proprietary yield models, and end-to-end structuring." },
    ],
  }),
  component: InvestmentPage,
});

function InvestmentPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="px-6 md:px-12 lg:px-16 pt-6">
        <SiteNav />
      </div>
      <header className="px-6 md:px-12 lg:px-16 pt-24 pb-12 max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Investment</p>
        <h1 className="text-5xl md:text-7xl font-normal max-w-4xl" style={{ letterSpacing: "-0.04em" }}>
          Architecture as an asset class.
        </h1>
        <p className="text-gray-300 mt-6 max-w-2xl">
          Curated opportunities, transparent yield modeling and a global desk of specialists.
        </p>
      </header>
      <InvestmentSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
