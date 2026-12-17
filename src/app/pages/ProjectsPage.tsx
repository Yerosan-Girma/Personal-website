import { useState, useEffect, lazy, Suspense } from "react";
import { Link } from "react-router";
import { LazyMotion, domMax, MotionConfig, AnimatePresence, m } from "motion/react";
import { ArrowLeft, ArrowUp } from "lucide-react";

import { Navbar } from "../components/portfolio/Navbar";
import { AmbientField } from "../components/portfolio/AmbientField";
import { SmoothScroll } from "../components/portfolio/SmoothScroll";
import { CustomCursor } from "../components/portfolio/CustomCursor";
import { InteractiveEffects } from "../components/portfolio/InteractiveEffects";
import { ScrollProgress } from "../components/portfolio/ScrollProgress";
import { FadeIn } from "../components/portfolio/Reveal";
import { Magnetic } from "../components/portfolio/Magnetic";
import { SectionHeader } from "../components/portfolio/SectionHeader";
import { ProjectCard } from "../components/portfolio/ProjectCard";
import { Footer } from "../components/portfolio/Footer";
import { scrollToTopSmooth } from "../utils/springPhysics";
import { moreProjects, type Project } from "../data/projects";

const ProjectModal = lazy(() =>
  import("../components/portfolio/ProjectModal").then((m) => ({ default: m.ProjectModal }))
);
const ResumeModal = lazy(() =>
  import("../components/portfolio/ResumeModal").then((m) => ({ default: m.ResumeModal }))
);
const CommandPalette = lazy(() =>
  import("../components/portfolio/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);

export function ProjectsPage() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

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
    window.scrollTo({ top: 0, behavior: "auto" });
    const prevTitle = document.title;
    document.title = "More Projects — Yerosan Girma";
    return () => {
      document.title = prevTitle;
    };
  }, []);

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
        <div className="isolate min-h-screen bg-background text-foreground max-w-full overflow-x-clip relative flex flex-col">
          <SmoothScroll paused={isResumeOpen || commandOpen || Boolean(selected)} />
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

          <div className="relative z-[2] max-w-full overflow-x-clip flex-1 flex flex-col">
            <Navbar
              onOpenResume={() => setIsResumeOpen(true)}
              onOpenCommand={() => setCommandOpen(true)}
            />

            <main id="main-content" className="flex-1 pt-24 sm:pt-28 pb-10">
              <section className="py-4 sm:py-6 relative">
                <div className="max-w-[1216px] mx-auto px-2 sm:px-3 lg:px-4 relative z-10">
                  <FadeIn immediate className="px-2 sm:px-0">
                    <Link
                      to="/#projects"
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border-strong bg-surface shadow-[var(--lift-1),var(--edge-light)] text-xs sm:text-sm font-mono font-semibold text-foreground hover:border-primary/60 hover:text-primary active:scale-[0.96] transition-all mb-6 group"
                    >
                      <ArrowLeft
                        size={14}
                        className="transition-transform group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span>Back to Featured Projects</span>
                    </Link>
                  </FadeIn>

                  <div className="section-frame">
                    <SectionHeader
                      as="h1"
                      eyebrow="More Projects"
                      title="Four more products,"
                      titleAccent="built end-to-end"
                      align="left"
                      accentTone="violet"
                      lead="Additional full-stack applications covering multi-vendor commerce, real-time seminars, digital savings groups, and team collaboration."
                      immediate
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {moreProjects.map((project, index) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          index={index}
                          displayNumber={index + 1}
                          variant="grid"
                          headingAs="h2"
                          eager
                          onOpen={() => setSelected(project)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </main>

            <Footer />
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
                onSelectProject={(project) => setSelected(project)}
              />
            </Suspense>
          )}

          <AnimatePresence>
            {selected && (
              <Suspense fallback={null}>
                <ProjectModal project={selected} onClose={() => setSelected(null)} />
              </Suspense>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showTop && (
              <m.div
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.9 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="fixed bottom-5 right-5 z-40"
              >
                <Magnetic strength={0.26}>
                  <button
                    type="button"
                    onClick={scrollToTopSmooth}
                    className="w-11 h-11 md:w-10 md:h-10 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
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

export default ProjectsPage;
