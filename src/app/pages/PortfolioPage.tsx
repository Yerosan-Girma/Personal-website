import { useState, useEffect, lazy, Suspense } from "react";
import { useLocation } from "react-router";
import { LazyMotion, domMax, MotionConfig, AnimatePresence, m } from "motion/react";
import { ArrowUp } from "lucide-react";

import { Navbar } from "../components/portfolio/Navbar";
import { AmbientField } from "../components/portfolio/AmbientField";
import { SmoothScroll } from "../components/portfolio/SmoothScroll";
import { CustomCursor } from "../components/portfolio/CustomCursor";
import { InteractiveEffects } from "../components/portfolio/InteractiveEffects";
import { ScrollProgress } from "../components/portfolio/ScrollProgress";
import { Magnetic } from "../components/portfolio/Magnetic";
import { Hero } from "../components/portfolio/Hero";
import { scrollToSection, scrollToTopSmooth } from "../utils/springPhysics";
import { useAnyModalOpen } from "../utils/modalLock";
import type { Project } from "../data/projects";

const BelowFoldPortfolio = lazy(() => import("./BelowFoldPortfolio"));
const ResumeModal = lazy(() =>
  import("../components/portfolio/ResumeModal").then((m) => ({ default: m.ResumeModal }))
);
const CommandPalette = lazy(() =>
  import("../components/portfolio/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);
const ProjectModal = lazy(() =>
  import("../components/portfolio/ProjectModal").then((m) => ({ default: m.ProjectModal }))
);

export function PortfolioPage() {
  const [showTop, setShowTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [quickProject, setQuickProject] = useState<Project | null>(null);
  const anyModalOpen = useAnyModalOpen();
  const { hash } = useLocation();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    const id = hash.replace(/^#/, "");
    let attempts = 0;
    let timer = 0;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        scrollToSection(id);
      } else if (attempts < 20) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 80);
      }
    };
    timer = window.setTimeout(tryScroll, 40);
    return () => window.clearTimeout(timer);
  }, [hash]);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <div className="isolate min-h-screen bg-background text-foreground max-w-full overflow-x-clip relative">
          <SmoothScroll paused={anyModalOpen} />
          <CustomCursor />
          <InteractiveEffects />
          <AmbientField />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-primary focus:text-primary-foreground focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <ScrollProgress />

      <div className="relative z-[2] max-w-full overflow-x-clip">
        <Navbar
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main id="main-content">
          <Hero onOpenResume={() => setIsResumeOpen(true)} />

          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <BelowFoldPortfolio onOpenResume={() => setIsResumeOpen(true)} />
          </Suspense>
        </main>
      </div>

      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        </Suspense>
      )}

      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onOpenChange={setCommandOpen}
            onOpenResume={() => setIsResumeOpen(true)}
            onSelectProject={(project) => setQuickProject(project)}
          />
        </Suspense>
      )}

      {quickProject && (
        <Suspense fallback={null}>
          <ProjectModal project={quickProject} onClose={() => setQuickProject(null)} />
        </Suspense>
      )}

          <AnimatePresence>
            {showTop && !anyModalOpen && (
              <m.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40"
              >
                <Magnetic strength={0.26}>
                  <button
                    type="button"
                    onClick={scrollToTopSmooth}
                    className="w-10 h-10 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                    aria-label="Back to top"
                  >
                    <ArrowUp size={16} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </Magnetic>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default PortfolioPage;
