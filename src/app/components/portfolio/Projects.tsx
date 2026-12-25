import { useState, lazy, Suspense } from "react";
import { Link } from "react-router";
import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { StaggerContainer, StaggerItem } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { featuredProjects, moreProjects, type Project } from "../../data/projects";

const ProjectModal = lazy(() =>
  import("./ProjectModal").then((m) => ({ default: m.ProjectModal }))
);

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative">
      <div className="w-full mx-auto px-1.5 sm:px-4 lg:px-6 relative z-10">
        <div className="section-frame">
          <SectionHeader
            index="03"
            eyebrow="Selected Work"
            title="Seven products,"
            titleAccent="built end-to-end"
            align="left"
            accentTone="primary"
            lead="Full-stack applications with live sites and open source — from a real estate marketplace to a real-time collaboration platform."
          />

          {/* Flagship featured showcase rows — exact order preserved */}
          <div className="space-y-5 sm:space-y-8">
            {featuredProjects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                displayNumber={i + 1}
                variant="featured"
                onOpen={() => setSelected(p)}
              />
            ))}
          </div>

          {/* More Work Grid — all 4 remaining full-stack builds showcased directly */}
          <div className="mt-10 sm:mt-16 pt-8 sm:pt-12 border-t border-border">
            <StaggerContainer className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
              <div>
                <StaggerItem className="flex items-center gap-2.5 mb-2">
                  <span aria-hidden="true" className="block w-5 h-[1.5px] bg-accent-violet" />
                  <p className="font-mono text-sm sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-accent-violet">
                    More Work · {moreProjects.length} Projects
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <h3 className="type-sub text-foreground">
                    Apps, platforms &amp;{" "}
                    <span className="font-bold text-accent-violet">
                      collaboration systems
                    </span>
                  </h3>
                </StaggerItem>
                <StaggerItem>
                  <p className="text-base sm:text-[15px] text-ink-secondary leading-[1.68] mt-1.5 max-w-[56ch]">
                    Additional full-stack applications covering multi-vendor commerce, real-time
                    seminars, digital savings groups, and team collaboration.
                  </p>
                </StaggerItem>
              </div>

              <StaggerItem className="w-full sm:w-auto shrink-0">
                <Magnetic strength={0.22} className="w-full sm:w-auto shrink-0">
                  <Link
                    to="/projects"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-5 rounded-full border border-border-strong bg-surface-sunken/80 hover:border-primary/60 hover:text-primary text-foreground font-mono text-sm sm:text-xs font-bold transition-all hover:-translate-y-0.5 active:scale-[0.96] shrink-0 group w-full sm:w-auto"
                  >
                    <span>Dedicated Archive</span>
                    <ArrowRight
                      size={13}
                      className="transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Magnetic>
              </StaggerItem>
            </StaggerContainer>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {moreProjects.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  displayNumber={featuredProjects.length + i + 1}
                  variant="grid"
                  onOpen={() => setSelected(p)}
                />
              ))}
            </div>
          </div>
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
