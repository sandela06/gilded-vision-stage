import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Waves,
  Home as HomeIcon,
  Martini,
  Heart,
  ShieldCheck,
  Trees,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ChevronDown,
  Plus,
  Minus,
} from "lucide-react";
import { Counter } from "./Counter";

const properties = [
  {
    title: "Skyline Penthouse",
    location: "Sky District, Floor 88",
    price: "$12.4M",
    beds: 4,
    baths: 5,
    sqft: "6,400",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Oceanfront Villa",
    location: "Pacific Coast, CA",
    price: "$8.9M",
    beds: 6,
    baths: 7,
    sqft: "9,200",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Modern Glass Estate",
    location: "Beverly Hills",
    price: "$15.2M",
    beds: 5,
    baths: 6,
    sqft: "8,100",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Cliffside Retreat",
    location: "Amalfi, Italy",
    price: "$10.7M",
    beds: 5,
    baths: 5,
    sqft: "7,300",
    img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1600&q=80",
  },
];

const amenities = [
  { icon: Waves, title: "Infinity Pool", desc: "Edgeless horizons that meet the sky." },
  { icon: HomeIcon, title: "Smart Homes", desc: "AI-driven climate, light & security." },
  { icon: Martini, title: "Sky Lounge", desc: "Members-only rooftop hospitality." },
  { icon: Heart, title: "Wellness Center", desc: "Spa, sauna & longevity studio." },
  { icon: ShieldCheck, title: "Premium Security", desc: "24/7 concierge & biometric access." },
  { icon: Trees, title: "Private Gardens", desc: "Curated landscapes & quiet retreats." },
];

const gallery = [
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
];

const testimonials = [
  { name: "Sarah Whitman", role: "Investor, NYC", quote: "Outlier doesn't sell properties — they curate legacies. Every step felt bespoke." },
  { name: "Daniel Cho", role: "CEO, Helix Capital", quote: "The most refined acquisition process I've experienced. Truly a different standard." },
  { name: "Amelia Roux", role: "Art Collector, Paris", quote: "From the first viewing to keys in hand, every detail was orchestrated flawlessly." },
  { name: "Marcus Lee", role: "Founder, Northwind", quote: "Their investment insight added measurable value beyond the property itself." },
  { name: "Isabella Rossi", role: "Architect, Milan", quote: "An aesthetic and intellectual partnership. Outlier sets the new benchmark." },
];

const faqs = [
  { q: "What makes Outlier different from other luxury agencies?", a: "We curate a private portfolio of architecturally significant residences and pair each client with a dedicated principal." },
  { q: "Do you assist international buyers?", a: "Yes. We work seamlessly across jurisdictions with vetted legal, tax, and concierge partners worldwide." },
  { q: "Can Outlier advise on investment-grade properties?", a: "Our investment desk publishes proprietary yield and growth models for every listing on request." },
  { q: "How are private viewings arranged?", a: "By invitation. After an initial consultation, we tailor itineraries to your schedule and preferences." },
  { q: "Do you manage properties post-purchase?", a: "We offer a white-glove asset management service covering rentals, staffing, and capital improvements." },
];

export function FeaturedProperties() {
  return (
    <section id="properties" className="bg-black text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Featured</p>
            <h2 className="text-4xl md:text-5xl font-normal" style={{ letterSpacing: "-0.04em" }}>
              Iconic residences
            </h2>
          </div>
          <Link to="/properties" className="text-sm border-b border-white/30 hover:border-white pb-1">
            View all properties →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {properties.map((p) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-3xl bg-neutral-900"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-light" style={{ letterSpacing: "-0.03em" }}>
                      {p.title}
                    </h3>
                    <p className="text-sm text-gray-300 flex items-center gap-1.5 mt-1">
                      <MapPin className="h-3.5 w-3.5" /> {p.location}
                    </p>
                  </div>
                  <span className="text-lg md:text-xl font-medium whitespace-nowrap">{p.price}</span>
                </div>
                <div className="flex items-center gap-5 text-xs text-gray-300 pt-3 border-t border-white/15">
                  <span className="flex items-center gap-1.5"><BedDouble className="h-3.5 w-3.5" /> {p.beds} beds</span>
                  <span className="flex items-center gap-1.5"><Bath className="h-3.5 w-3.5" /> {p.baths} baths</span>
                  <span className="flex items-center gap-1.5"><Maximize className="h-3.5 w-3.5" /> {p.sqft} sqft</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="bg-neutral-950 text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1400&q=80"
            alt="Outlier Real Estate"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">About Outlier</p>
          <h2 className="text-4xl md:text-5xl font-normal mb-6" style={{ letterSpacing: "-0.04em" }}>
            A studio of rare estates.
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Outlier was founded on a single belief: extraordinary lives deserve extraordinary spaces.
            For over a decade we have shepherded the world's most discerning collectors of architecture,
            land and altitude.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            <div className="liquid-glass rounded-2xl p-6">
              <h3 className="text-lg font-medium mb-2">Our Mission</h3>
              <p className="text-sm text-gray-300">
                To match singular residences with the people who will steward them next.
              </p>
            </div>
            <div className="liquid-glass rounded-2xl p-6">
              <h3 className="text-lg font-medium mb-2">Our Vision</h3>
              <p className="text-sm text-gray-300">
                A world where architecture and ambition are inseparable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InvestmentSection() {
  const stats = [
    { label: "Avg. annual ROI", value: 14.6, suffix: "%" },
    { label: "Portfolio value", value: 2.8, prefix: "$", suffix: "B" },
    { label: "Properties placed", value: 412, suffix: "+" },
    { label: "Markets covered", value: 22, suffix: "" },
  ];

  const bars = [38, 52, 61, 70, 84, 92, 100];

  return (
    <section id="investment" className="bg-black text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Investment</p>
        <h2 className="text-4xl md:text-5xl font-normal mb-12 max-w-3xl" style={{ letterSpacing: "-0.04em" }}>
          Architecture that appreciates — by design.
        </h2>

        <div className="grid gap-6 md:grid-cols-4 mb-16">
          {stats.map((s) => (
            <div key={s.label} className="liquid-glass rounded-2xl p-6">
              <div className="text-4xl md:text-5xl font-light mb-2" style={{ letterSpacing: "-0.03em" }}>
                <Counter target={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="text-xs uppercase tracking-wider text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <div className="liquid-glass rounded-3xl p-8">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-400">Market Growth</p>
                <p className="text-lg">Indexed value 2018 – 2024</p>
              </div>
              <span className="text-sm text-emerald-300">+182%</span>
            </div>
            <div className="flex items-end gap-3 h-48">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-white/10 to-white/70 transition-all duration-1000"
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[10px] text-gray-500">'{18 + i}</span>
                </div>
              ))}
            </div>
          </div>
          <ul className="space-y-5">
            {[
              "Off-market access to architecturally significant assets.",
              "Proprietary yield models tailored per micro-market.",
              "End-to-end structuring with private banking partners.",
              "Post-acquisition asset management & rental optimization.",
            ].map((t) => (
              <li key={t} className="flex gap-4">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                <p className="text-gray-200 leading-relaxed">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AmenitiesSection() {
  return (
    <section className="bg-neutral-950 text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Amenities</p>
        <h2 className="text-4xl md:text-5xl font-normal mb-12 max-w-2xl" style={{ letterSpacing: "-0.04em" }}>
          Every residence, a private resort.
        </h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {amenities.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="liquid-glass rounded-2xl p-7 transition-transform duration-500 hover:-translate-y-1 cursor-pointer"
            >
              <Icon className="h-7 w-7 mb-5 text-white/80" strokeWidth={1.4} />
              <h3 className="text-xl font-light mb-2" style={{ letterSpacing: "-0.02em" }}>
                {title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="bg-black text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Gallery</p>
        <h2 className="text-4xl md:text-5xl font-normal mb-12" style={{ letterSpacing: "-0.04em" }}>
          A portrait of the portfolio.
        </h2>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {gallery.map((src, i) => (
            <button
              key={src}
              onClick={() => setActive(src)}
              className="mb-4 block w-full overflow-hidden rounded-2xl group"
            >
              <img
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>
      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setActive(null)}
        >
          <img src={active} alt="" className="max-h-full max-w-full rounded-2xl" />
        </div>
      )}
    </section>
  );
}

export function TestimonialsSection() {
  const loop = [...testimonials, ...testimonials];
  return (
    <section className="bg-neutral-950 text-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 mb-12">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Testimonials</p>
        <h2 className="text-4xl md:text-5xl font-normal max-w-2xl" style={{ letterSpacing: "-0.04em" }}>
          Trusted by the world's quiet collectors.
        </h2>
      </div>
      <div className="relative">
        <div className="flex gap-6 marquee">
          {loop.map((t, i) => (
            <article
              key={i}
              className="liquid-glass rounded-2xl p-7 w-[340px] shrink-0"
            >
              <p className="text-gray-200 leading-relaxed mb-6">"{t.quote}"</p>
              <div className="text-sm font-medium">{t.name}</div>
              <div className="text-xs text-gray-400">{t.role}</div>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        .marquee { width: max-content; animation: marquee 40s linear infinite; }
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
      `}</style>
    </section>
  );
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-black text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">FAQ</p>
        <h2 className="text-4xl md:text-5xl font-normal mb-12" style={{ letterSpacing: "-0.04em" }}>
          Frequently asked.
        </h2>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg font-light">{f.q}</span>
                  {isOpen ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
                </button>
                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-300 pb-6 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="bg-neutral-950 text-white py-24 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50 mb-3">Contact</p>
          <h2 className="text-4xl md:text-5xl font-normal mb-6" style={{ letterSpacing: "-0.04em" }}>
            Begin a private conversation.
          </h2>
          <p className="text-gray-300 mb-10 max-w-md">
            Tell us what you're looking for. A principal will respond within one business day.
          </p>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you. A principal will be in touch shortly.");
            }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input className="liquid-glass rounded-xl px-4 py-3 bg-transparent placeholder-gray-400 outline-none" placeholder="Full name" required />
              <input className="liquid-glass rounded-xl px-4 py-3 bg-transparent placeholder-gray-400 outline-none" placeholder="Email" type="email" required />
            </div>
            <input className="liquid-glass rounded-xl px-4 py-3 w-full bg-transparent placeholder-gray-400 outline-none" placeholder="Interested in (e.g. Penthouse, Coastal)" />
            <textarea rows={5} className="liquid-glass rounded-xl px-4 py-3 w-full bg-transparent placeholder-gray-400 outline-none resize-none" placeholder="Tell us more..." />
            <button className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Send inquiry
            </button>
          </form>
        </div>
        <div className="liquid-glass rounded-3xl overflow-hidden min-h-[420px] relative">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.12), transparent 60%), linear-gradient(135deg, #1a1a1a, #0a0a0a)",
            }}
          />
          <div className="relative h-full flex flex-col justify-between p-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Headquarters</p>
              <p className="text-2xl font-light leading-snug" style={{ letterSpacing: "-0.02em" }}>
                Outlier Tower<br />
                Sky District, Floor 64
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-gray-400 mb-1">Email</p>
                <p>hello@outlier.estate</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Phone</p>
                <p>+1 (555) 010-2024</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Hours</p>
                <p>Mon – Sat · 9 to 7</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">By appointment</p>
                <p>Private viewings</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScrollHint() {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs flex flex-col items-center gap-2 animate-bounce">
      <span className="uppercase tracking-[0.3em]">Scroll</span>
      <ChevronDown className="h-4 w-4" />
    </div>
  );
}
