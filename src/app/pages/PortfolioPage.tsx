import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ArrowUp } from "lucide-react";

import { Navbar } from "../components/portfolio/Navbar";
import { AmbientBackground } from "../components/portfolio/AmbientBackground";
import { Hero } from "../components/portfolio/Hero";
import { About } from "../components/portfolio/About";
import { Skills } from "../components/portfolio/Skills";
import { Projects } from "../components/portfolio/Projects";
import { Experience } from "../components/portfolio/Experience";
import { Contact } from "../components/portfolio/Contact";
import { Footer } from "../components/portfolio/Footer";
import { ResumeModal } from "../components/portfolio/ResumeModal";

function SectionDivider() {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pointer-events-none" aria-hidden="true">
      <div className="h-px bg-gradient-to-r from-transparent via-border-subtle to-transparent" />
    </div>
  );
}

export function PortfolioPage() {
  const [showTop, setShowTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { hash } = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const id = hash.replace(/^#/, "");
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="isolate min-h-screen bg-background text-foreground max-w-full overflow-x-hidden selection:bg-cyan-400/20 dark:selection:bg-cyan-400/25 relative">
      <AmbientBackground />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-500 origin-left z-[60] pointer-events-none"
      />

      <div className="relative z-[2] max-w-full overflow-x-hidden">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main>
          <Hero onOpenResume={() => setIsResumeOpen(true)} />

          <SectionDivider />
          <About />

          <SectionDivider />
          <Skills />

          <SectionDivider />
          <Projects />

          <SectionDivider />
          <Experience />

          <SectionDivider />
          <Contact />
        </main>

        <Footer />
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-5 right-5 w-10 h-10 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#06070B] flex items-center justify-center transition-colors z-40 cursor-pointer shadow-lg shadow-cyan-500/20"
            aria-label="Back to top"
          >
            <ArrowUp size={16} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default PortfolioPage;
