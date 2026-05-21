"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Download, Mail, MousePointer2, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BackgroundFX } from "@/components/BackgroundFX";
import { CompassIndicator } from "@/components/CompassIndicator";
import { CustomCursor } from "@/components/CustomCursor";
import { LoadingScreen } from "@/components/LoadingScreen";
import { OrbitNavigation } from "@/components/OrbitNavigation";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SectionPanel } from "@/components/SectionPanel";
import { SmoothScroll } from "@/components/SmoothScroll";
import { profile, SectionId } from "@/lib/portfolio-data";

const PortfolioScene = dynamic(() => import("@/components/three/PortfolioScene").then((mod) => mod.PortfolioScene), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-cyanx">Initializing assistant...</div>
});

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [hoveredSection, setHoveredSection] = useState<SectionId | null>(null);
  const interactionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.18], [1, 0.92]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0.18]);

  const selectSection = (id: SectionId) => {
    setActiveSection(id);
    document.getElementById("interaction")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const section = interactionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const middleZone = rect.top < window.innerHeight * 0.18 && rect.bottom > window.innerHeight * 0.72;
      if (!middleZone && activeSection) {
        setActiveSection(null);
        setHoveredSection(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeSection]);

  return (
    <>
      <SmoothScroll />
      <LoadingScreen />
      <ScrollProgress />
      <CustomCursor />
      <BackgroundFX />
      <main className="relative overflow-hidden">
        <motion.section style={{ scale: heroScale, opacity: heroOpacity }} className="relative flex min-h-screen items-center px-5 py-24 md:px-10 lg:px-16">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <motion.div initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8 }} className="z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyanx/30 bg-cyanx/10 px-4 py-2 text-sm text-cyanx shadow-glow">
                <Sparkles size={16} /> Futuristic product design control center
              </div>
              <h1 className="max-w-4xl text-5xl font-black leading-[0.95] md:text-7xl lg:text-8xl">
                <span className="block text-white">{profile.name}</span>
                <span className="holo-text block">{profile.role.split(" · ")[0]}</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72 md:text-xl">{profile.summary}</p>
              <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-4">
                {profile.highlights.map((item) => (
                  <div key={item} className="glass rounded-lg p-4 text-sm font-bold text-white/82">{item}</div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/Balaji_Kommuru_UX_Designer_Resume.docx" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 font-black text-void transition hover:scale-105">
                  <Download size={18} /> View Resume
                </a>
                <button onClick={() => selectSection("contact")} className="inline-flex items-center gap-2 rounded-full border border-cyanx/40 bg-cyanx/10 px-6 py-4 font-black text-cyanx transition hover:bg-cyanx/20">
                  <Mail size={18} /> Contact Me
                </button>
                <button onClick={() => selectSection("projects")} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-4 font-black text-white/86 transition hover:border-violex/60">
                  <MousePointer2 size={18} /> Explore Portfolio
                </button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.82 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.65, duration: 1.1 }} className="relative h-[54vh] min-h-[390px] lg:h-[76vh]">
              <div className="absolute inset-0 rounded-full bg-cyanx/10 blur-3xl" />
              <PortfolioScene activeSection={activeSection ?? "about"} hoveredSection={hoveredSection} mode="hero" />
            </motion.div>
          </div>
          <motion.a href="#interaction" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/55" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown />
          </motion.a>
        </motion.section>

        <section id="interaction" ref={interactionRef} className="relative min-h-screen px-5 py-20 md:px-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            {!activeSection ? (
              <div className="relative grid min-h-[86vh] place-items-center">
                <div className="relative flex h-[84vh] min-h-[600px] w-full max-w-5xl items-center justify-center">
                  <CompassIndicator hoveredSection={hoveredSection} />
                  <div className="absolute inset-0 hidden md:block">
                    <OrbitNavigation activeSection={activeSection} hoveredSection={hoveredSection} onHover={setHoveredSection} onSelect={selectSection} />
                  </div>
                </div>
                <div className="relative z-20 -mt-8 w-full md:hidden">
                  <OrbitNavigation compact activeSection={activeSection} hoveredSection={hoveredSection} onHover={setHoveredSection} onSelect={selectSection} />
                </div>
              </div>
            ) : (
              <motion.div layout className="grid min-h-[86vh] items-center gap-8 lg:grid-cols-[0.98fr_1.02fr]">
                <div className="order-2 lg:order-1">
                  <SectionPanel section={activeSection} onBack={() => setActiveSection(null)} />
                </div>
                <div className="order-1 lg:order-2">
                  <motion.div layout className="h-[45vh] min-h-[360px] lg:h-[62vh]">
                    <PortfolioScene activeSection={activeSection} hoveredSection={hoveredSection ?? activeSection} mode="side" />
                  </motion.div>
                  <div className="mt-2">
                    <OrbitNavigation compact activeSection={activeSection} hoveredSection={hoveredSection} onHover={setHoveredSection} onSelect={selectSection} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>

        <footer className="px-5 pb-10 pt-4 md:px-10 lg:px-16">
          <div className="mx-auto max-w-7xl">
            {/* CTA strip */}
            <div className="glass mb-6 flex flex-col items-center gap-6 rounded-xl p-8 text-center md:flex-row md:justify-between md:text-left">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.28em] text-cyanx">Open to opportunities</p>
                <h2 className="text-2xl font-black text-white md:text-3xl">Available for UI/UX roles &amp; freelance</h2>
                <p className="mt-2 max-w-xl text-sm leading-7 text-white/60">
                  Based in Philadelphia, USA · Designing across SaaS, fintech, AI, and mobile products.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyanx to-violex px-6 py-3 text-sm font-black text-void shadow-glow transition hover:scale-105"
                >
                  <Mail size={16} /> Email Me
                </a>
                <a
                  href="https://www.linkedin.com/in/balajikommuru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cyanx/40 bg-cyanx/10 px-6 py-3 text-sm font-black text-cyanx transition hover:bg-cyanx/20"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-5 text-xs text-white/35 sm:flex-row">
              <span>© {new Date().getFullYear()} Balaji Kommuru · UI/UX Designer</span>
              <div className="flex gap-5">
                {["About", "Projects", "Skills", "Contact"].map((label) => (
                  <button
                    key={label}
                    onClick={() => document.getElementById("interaction")?.scrollIntoView({ behavior: "smooth" })}
                    className="transition hover:text-cyanx"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <span>Philadelphia, USA</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
