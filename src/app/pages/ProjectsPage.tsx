import { useState, useEffect } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ArrowLeft, ArrowUp } from "lucide-react";

import { Navbar } from "../components/portfolio/Navbar";
import { AmbientBackground } from "../components/portfolio/AmbientBackground";
import { SectionHeader } from "../components/portfolio/SectionHeader";
import { SectionGlow } from "../components/portfolio/SectionGlow";
import { ProjectCard, ProjectModal } from "../components/portfolio/ProjectCard";
import { Footer } from "../components/portfolio/Footer";
import { ResumeModal } from "../components/portfolio/ResumeModal";
import { moreProjects, type Project } from "../data/projects";

export function ProjectsPage() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const prevTitle = document.title;
    document.title = "More Projects — Yerosan Girma";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="isolate min-h-screen bg-background text-foreground max-w-full overflow-x-hidden selection:bg-cyan-400/20 dark:selection:bg-cyan-400/25 relative flex flex-col">
      <AmbientBackground />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-cyan-300 to-violet-500 origin-left z-[60] pointer-events-none"
      />

      <div className="relative z-[2] max-w-full overflow-x-hidden flex-1 flex flex-col">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main className="flex-1 pt-20 sm:pt-24">
          <section className="py-10 sm:py-14 lg:py-16 relative overflow-hidden">
            <SectionGlow variant="cyan-bl" />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Link
                to="/#projects"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg border border-border bg-surface text-xs sm:text-sm font-mono font-semibold text-slate-800 dark:text-slate-200 hover:border-cyan-500/60 dark:hover:border-cyan-400/50 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors mb-8 group"
              >
                <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
                <span>Back to Featured Projects</span>
              </Link>

              <SectionHeader
                eyebrow="More Projects"
                title="Four more products,"
                titleAccent="built end-to-end"
                align="left"
                lead="Additional full-stack applications covering multi-vendor commerce, real-time seminars, digital savings groups, and team collaboration."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
                {moreProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onOpen={() => setSelected(project)}
                  />
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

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

export default ProjectsPage;
