import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { useLocation } from "react-router";
import { ArrowUp } from "lucide-react";

import { Navbar } from "../components/portfolio/Navbar";
import { AmbientField } from "../components/portfolio/AmbientField";
import { SmoothScroll } from "../components/portfolio/SmoothScroll";
import { Hero } from "../components/portfolio/Hero";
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
  const [mountBelowFold, setMountBelowFold] = useState(
    () => typeof window !== "undefined" && Boolean(window.location.hash)
  );
  const [showTop, setShowTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [quickProject, setQuickProject] = useState<Project | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { hash } = useLocation();

  // Mount below-the-fold sections cleanly on first interaction or after initial idle window
  useEffect(() => {
    if (mountBelowFold) return;
    const activate = () => setMountBelowFold(true);
    const events: (keyof WindowEventMap)[] = ["scroll", "wheel", "pointermove", "pointerdown", "keydown", "touchstart"];
    events.forEach((ev) => window.addEventListener(ev, activate, { once: true, passive: true }));
    const timer = window.setTimeout(activate, 5500);
    return () => {
      window.clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, activate));
    };
  }, [mountBelowFold]);

  useEffect(() => {
    if (hash) setMountBelowFold(true);
  }, [hash]);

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
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let attempts = 0;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      } else if (attempts < 20) {
        attempts += 1;
        window.setTimeout(tryScroll, 80);
      }
    };
    const timer = window.setTimeout(tryScroll, 40);
    return () => window.clearTimeout(timer);
  }, [hash, mountBelowFold]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 520);
      if (progressRef.current) {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
        progressRef.current.style.transform = `scaleX(${Math.min(1, y / max)})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="isolate min-h-screen bg-background text-foreground max-w-full overflow-x-clip relative">
      <SmoothScroll paused={isResumeOpen || commandOpen || Boolean(quickProject)} />
      <AmbientField />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-primary focus:text-primary-foreground focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[60] pointer-events-none transition-transform duration-75"
      />

      <div className="relative z-[2] max-w-full overflow-x-clip">
        <Navbar
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main id="main-content">
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenCommand={() => setCommandOpen(true)}
          />

          {mountBelowFold ? (
            <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
              <BelowFoldPortfolio />
            </Suspense>
          ) : (
            <div className="min-h-screen" aria-hidden="true" />
          )}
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

      {showTop && (
        <button
          type="button"
          onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          }}
          className="fixed bottom-5 right-5 w-11 h-11 md:w-10 md:h-10 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground flex items-center justify-center transition-all z-40 cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          aria-label="Back to top"
        >
          <ArrowUp size={16} strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default PortfolioPage;
