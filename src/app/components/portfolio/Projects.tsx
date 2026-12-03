import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import { ProjectCard, ProjectModal } from "./ProjectCard";
import { featuredProjects, moreProjects, type Project } from "../../data/projects";

/* ============================================================
   Section
   ============================================================ */
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <SectionGlow variant="cyan-bl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Selected Work"
          title="Seven products,"
          titleAccent="built end-to-end"
          align="left"
          lead="Full-stack applications with live sites and open source — from a real estate marketplace to a real-time collaboration platform."
        />

        {/* Featured projects — top 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={() => setSelected(p)} />
          ))}
        </div>

        {/* Direct link to the remaining 4 projects */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-surface border border-border shadow-sm hover:border-cyan-500/45 dark:hover:border-cyan-400/40 transition-colors">
          <div className="text-center sm:text-left">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-400">
              More Work · {moreProjects.length} Projects
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 mt-1">
              Explore MarketHub, WabiSeminar Live, Digital Equb, and Future Cafe.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold text-sm shadow-md shadow-cyan-600/20 transition-colors cursor-pointer active:scale-[0.98] group shrink-0 w-full sm:w-auto"
          >
            <span>View More Projects</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
