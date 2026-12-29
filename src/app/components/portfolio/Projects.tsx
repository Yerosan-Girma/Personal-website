import { useState, lazy, Suspense } from "react";
import { Link } from "react-router";
import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ResponsiveContainer } from "./ResponsiveContainer";
import { ProjectCard } from "./ProjectCard";
import { Magnetic } from "./Magnetic";
import { SlideUp } from "./Reveal";
import { featuredProjects, moreProjects } from "../../data/projects";
import type { ProjectSelection } from "./ProjectModal";

const ProjectModal = lazy(() =>
  import("./ProjectModal").then((m) => ({ default: m.ProjectModal }))
);

export function Projects() {
  const [selected, setSelected] = useState<ProjectSelection | null>(null);

  return (
    <section id="projects" className="relative">
      <ResponsiveContainer>
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="Seven products,"
            titleAccent="built end-to-end"
            align="left"
            accentTone="primary"
            lead="Full-stack applications with live sites and open source — from a real estate marketplace to a real-time collaboration platform."
          />

          <div className="featured-work-list divide-y divide-border border-t border-border-strong">
            {featuredProjects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                displayNumber={i + 1}
                variant="featured"
                onOpen={(initialIdx) => setSelected({ project: p, initialIdx })}
              />
            ))}
          </div>

          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-border">
            <SlideUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-7 sm:mb-8 text-left">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span aria-hidden="true" className="block w-5 h-[1.5px] bg-accent-violet" />
                  <p className="font-mono text-sm lg:text-xs font-bold tracking-[0.08em] lg:tracking-[0.16em] uppercase text-accent-violet">
                    More Work · {moreProjects.length} Projects
                  </p>
                </div>
                <h3 className="type-sub text-foreground text-balance max-lg:text-2xl!">
                  Apps, platforms &amp;{" "}
                  <span className="font-bold text-accent-violet">
                    collaboration systems
                  </span>
                </h3>
                <p className="mobile-prose lg:text-[15px] text-ink-secondary lg:leading-[1.68] mt-3 lg:mt-1.5 max-w-[56ch]">
                  Additional full-stack applications covering multi-vendor commerce, real-time
                  seminars, digital savings groups, and team collaboration.
                </p>
              </div>

              <Magnetic strength={0.22} className="shrink-0">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 min-h-11 lg:min-h-10 lg:px-5 lg:rounded-full lg:border border-border-strong lg:bg-surface-sunken/80 hover:border-primary/60 hover:text-primary text-accent-violet lg:text-foreground font-mono text-base lg:text-xs font-bold transition duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.96] shrink-0 group"
                >
                  <span>Dedicated Archive</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform motion-safe:group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </SlideUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-9 [&>div]:border-t [&>div]:border-border [&>div]:pt-6">
              {moreProjects.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  displayNumber={featuredProjects.length + i + 1}
                  variant="grid"
                  onOpen={(initialIdx) => setSelected({ project: p, initialIdx })}
                />
              ))}
            </div>
          </div>
      </ResponsiveContainer>

      <AnimatePresence>
        {selected && (
          <Suspense fallback={null}>
            <ProjectModal {...selected} onClose={() => setSelected(null)} />
          </Suspense>
        )}
      </AnimatePresence>
    </section>
  );
}
