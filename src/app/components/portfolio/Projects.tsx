import { useState, lazy, Suspense } from "react";
import { Link } from "react-router";
import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { featuredProjects, moreProjects, type Project } from "../../data/projects";

const ProjectModal = lazy(() =>
  import("./ProjectModal").then((m) => ({ default: m.ProjectModal }))
);

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="03"
          eyebrow="Selected Work"
          title="Seven products,"
          titleAccent="built end-to-end"
          align="left"
          lead="Full-stack applications with live sites and open source — from a real estate marketplace to a real-time collaboration platform."
        />

        {/* Featured flagship showcase rows — exact order preserved */}
        <div className="space-y-6 sm:space-y-8">
          {featuredProjects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              variant="featured"
              onOpen={() => setSelected(p)}
            />
          ))}
        </div>

        {/* Direct link banner to remaining 4 projects */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-surface border border-border hover:border-primary/45 transition-colors">
          <div className="text-center sm:text-left">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
              More Work · {moreProjects.length} Projects
            </p>
            <p className="text-sm font-medium text-ink-secondary mt-1">
              Explore MarketHub, WabiSeminar Live, Digital Equb, and TeamFlow.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-colors cursor-pointer active:scale-[0.98] group shrink-0 w-full sm:w-auto"
          >
            <span>View More Projects</span>
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <Suspense fallback={null}>
            <ProjectModal project={selected} onClose={() => setSelected(null)} />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
}
