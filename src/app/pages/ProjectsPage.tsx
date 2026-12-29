import { useState, useEffect, lazy, Suspense } from "react";
import { Link } from "react-router";
import { AnimatePresence, m } from "motion/react";
import { ArrowLeft, ArrowUp } from "lucide-react";

import { Navbar } from "../components/portfolio/Navbar";
import { AmbientField } from "../components/portfolio/AmbientField";
import { DesktopEffects } from "../components/portfolio/DesktopEffects";
import { ScrollProgress } from "../components/portfolio/ScrollProgress";
import { Magnetic } from "../components/portfolio/Magnetic";
import { SectionHeader } from "../components/portfolio/SectionHeader";
import { ProjectCard } from "../components/portfolio/ProjectCard";
import { Footer } from "../components/portfolio/Footer";
import { scrollToTopSmooth } from "../utils/springPhysics";
import { useAnyModalOpen } from "../utils/modalLock";
import { moreProjects } from "../data/projects";
import type { ProjectSelection } from "../components/portfolio/ProjectModal";

const ProjectModal = lazy(() =>
  import("../components/portfolio/ProjectModal").then((m) => ({ default: m.ProjectModal }))
);
const CommandPalette = lazy(() =>
  import("../components/portfolio/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);

export function ProjectsPage() {
  const [selected, setSelected] = useState<ProjectSelection | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const anyModalOpen = useAnyModalOpen();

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
    <div className="isolate min-h-screen bg-background text-foreground max-w-full relative flex flex-col">
      <DesktopEffects paused={anyModalOpen} />
      <AmbientField />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-primary focus:text-primary-foreground focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <ScrollProgress />

      <div className="relative z-[2] max-w-full flex-1 flex flex-col">
        <Navbar
          onOpenCommand={() => setCommandOpen(true)}
        />

        <main id="main-content" className="flex-1 pt-20 lg:pt-28 pb-8 sm:pb-10">
          <section className="py-2 lg:py-6 relative">
            <div className="mobile-container w-full max-w-[1320px] mx-auto lg:px-[clamp(3rem,5vw,5rem)] relative z-10">
              <div>
                <Link
                  to="/#projects"
                  className="inline-flex items-center gap-2 min-h-11 lg:min-h-10 lg:px-4 lg:rounded-full lg:border border-border-strong lg:bg-surface lg:shadow-[var(--lift-1),var(--edge-light)] text-sm font-mono font-semibold text-ink-secondary lg:text-foreground hover:border-primary/60 hover:text-primary active:scale-[0.96] transition duration-200 mb-5 sm:mb-6 group"
                >
                  <ArrowLeft
                    size={14}
                    className="transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>Back to Featured Projects</span>
                </Link>
              </div>

              <div>
                <SectionHeader
                  as="h1"
                  eyebrow="Project archive"
                  title="More"
                  titleAccent="projects"
                  align="left"
                  accentTone="violet"
                  lead="Additional full-stack applications covering multi-vendor commerce, real-time seminars, digital savings groups, and team collaboration."
                  immediate
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-9 [&>div]:border-t [&>div]:border-border [&>div]:pt-6">
                  {moreProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      displayNumber={index + 1}
                      variant="grid"
                      headingAs="h2"
                      eager={index < 2}
                      onOpen={(initialIdx) => setSelected({ project, initialIdx })}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandOpen}
            onOpenChange={setCommandOpen}
            onSelectProject={(project) => setSelected({ project })}
          />
        </Suspense>
      )}

      <AnimatePresence>
        {selected && (
          <Suspense fallback={null}>
            <ProjectModal {...selected} onClose={() => setSelected(null)} />
          </Suspense>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTop && !anyModalOpen && (
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] right-3 sm:bottom-5 sm:right-5 z-30"
          >
            <Magnetic strength={0.26}>
              <button
                type="button"
                onClick={scrollToTopSmooth}
                className="w-11 h-11 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white border border-white/20 flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                aria-label="Back to top"
              >
                <ArrowUp size={16} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </Magnetic>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ProjectsPage;
