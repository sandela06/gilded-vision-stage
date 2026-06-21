import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { ContactSection } from "@/components/sections";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Outlier Real Estate" },
      { name: "description", content: "Begin a private conversation with an Outlier principal." },
      { property: "og:title", content: "Contact — Outlier Real Estate" },
      { property: "og:description", content: "Begin a private conversation with an Outlier principal." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="px-6 md:px-12 lg:px-16 pt-6">
        <SiteNav />
      </div>
      <header className="px-6 md:px-12 lg:px-16 pt-24 pb-4 max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-4">Contact</p>
        <h1 className="text-5xl md:text-7xl font-normal max-w-4xl" style={{ letterSpacing: "-0.04em" }}>
          Speak with a principal.
        </h1>
      </header>
      <ContactSection />
      <Footer />
    </div>
  );
}
