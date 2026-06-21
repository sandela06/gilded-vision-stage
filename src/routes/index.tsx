import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
import {
  FeaturedProperties,
  AboutSection,
  InvestmentSection,
  AmenitiesSection,
  GallerySection,
  TestimonialsSection,
  FAQSection,
  ContactSection,
} from "@/components/sections";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VEX — Shaping tomorrow with vision and action" },
      { name: "description", content: "We back visionaries and craft ventures that define what comes next." },
      { property: "og:title", content: "VEX — Shaping tomorrow with vision and action" },
      { property: "og:description", content: "We back visionaries and craft ventures that define what comes next." },
    ],
  }),
  component: Index,
});

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4";

function FadeIn({
  children,
  delay = 0,
  duration = 1000,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <div
      className={`transition-opacity ${className}`}
      style={{ opacity: visible ? 1 : 0, transitionDuration: `${duration}ms` }}
    >
      {children}
    </div>
  );
}

function AnimatedHeading({
  text,
  initialDelay = 200,
  charDelay = 30,
  className = "",
  style,
}: {
  text: string;
  initialDelay?: number;
  charDelay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setStarted(true), initialDelay);
    return () => clearTimeout(t);
  }, [initialDelay]);

  const lines = text.split("\n");
  return (
    <h1 className={className} style={style}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {Array.from(line).map((ch, charIndex) => {
            const delay = lineIndex * line.length * charDelay + charIndex * charDelay;
            return (
              <span
                key={charIndex}
                style={{
                  display: "inline-block",
                  opacity: started ? 1 : 0,
                  transform: started ? "translateX(0)" : "translateX(-18px)",
                  transition: `opacity 500ms ease, transform 500ms ease`,
                  transitionDelay: `${delay}ms`,
                  whiteSpace: "pre",
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Index() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // 0% -> 25%: slow zoom into skyline
      tl.to(videoRef.current, { scale: 1.35, ease: "none" }, 0);
      // 25% -> 50%: deeper zoom + text fade out
      tl.to(videoRef.current, { scale: 1.8, ease: "none" }, 0.25);
      tl.to(textRef.current, { opacity: 0, y: -40, ease: "none" }, 0.25);
      // 50% -> 75%: skyscraper becomes focus (vignette + further zoom)
      tl.to(videoRef.current, { scale: 2.3, ease: "none" }, 0.5);
      tl.to(vignetteRef.current, { opacity: 1, ease: "none" }, 0.5);
      // 75% -> 100%: transition out into next section
      tl.to(sectionRef.current, { opacity: 0, ease: "none" }, 0.85);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-black text-white">
      <div
        ref={sectionRef}
        className="relative h-screen w-full overflow-hidden bg-black text-white"
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ transformOrigin: "50% 45%" }}
          src={VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
        />
        <div
          ref={vignetteRef}
          className="pointer-events-none absolute inset-0 opacity-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, transparent 18%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.95) 100%)",
          }}
        />

        <div className="relative z-10 flex h-full flex-col px-6 md:px-12 lg:px-16 pt-6">
          {/* Navbar */}
          <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
            <div className="text-2xl font-semibold tracking-tight">VEX</div>
            <div className="hidden md:flex items-center gap-8">
              {["Story", "Investing", "Building", "Advisory"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm transition-colors hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
            </div>
            <button className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-100">
              Start a Chat
            </button>
          </nav>

          {/* Hero content */}
          <div ref={textRef} className="flex-1 flex flex-col justify-end pb-12 lg:pb-16">
            <div className="lg:grid lg:grid-cols-2 lg:items-end">
              <div>
                <AnimatedHeading
                  text={"Shaping tomorrow\nwith vision and action."}
                  className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4"
                  style={{ letterSpacing: "-0.04em" }}
                />
                <FadeIn delay={800} duration={1000}>
                  <p className="text-base md:text-lg text-gray-300 mb-5">
                    We back visionaries and craft ventures that define what comes next.
                  </p>
                </FadeIn>
                <FadeIn delay={1200} duration={1000}>
                  <div className="flex flex-wrap gap-4">
                    <button className="bg-white text-black px-8 py-3 rounded-lg font-medium">
                      Start a Chat
                    </button>
                    <button className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors hover:bg-white hover:text-black">
                      Explore Now
                    </button>
                  </div>
                </FadeIn>
              </div>

              <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
                <FadeIn delay={1400} duration={1000}>
                  <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                    <span className="text-lg md:text-xl lg:text-2xl font-light">
                      Investing. Building. Advisory.
                    </span>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FeaturedProperties />
      <AboutSection />
      <InvestmentSection />
      <AmenitiesSection />
      <GallerySection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
