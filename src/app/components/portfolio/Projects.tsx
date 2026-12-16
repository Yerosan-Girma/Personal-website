import { useState, useRef, useCallback, lazy, Suspense, type PointerEvent } from "react";
import { Link } from "react-router";
import { AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { Magnetic } from "./Magnetic";
import { OptimizedPicture } from "./OptimizedPicture";
import { featuredProjects, moreProjects, type Project } from "../../data/projects";

const ProjectModal = lazy(() =>
  import("./ProjectModal").then((m) => ({ default: m.ProjectModal }))
);

interface PreviewState {
  visible: boolean;
  x: number;
  y: number;
  project: Project;
  image: string;
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [preview, setPreview] = useState<PreviewState>(() => ({
    visible: false,
    x: 0,
    y: 0,
    project: featuredProjects[0],
    image: featuredProjects[0].image,
  }));
  const finePointerRef = useRef<boolean | null>(null);

  const canShowHoverPreview = () => {
    if (typeof window === "undefined") return false;
    if (finePointerRef.current === null) {
      finePointerRef.current =
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return finePointerRef.current && window.innerWidth >= 1024;
  };

  const handleRowMove = useCallback(
    (e: PointerEvent<HTMLElement>, project: Project, activeImage: string) => {
      if (!canShowHoverPreview()) return;
      const clampedY = Math.min(Math.max(e.clientY - 105, 84), window.innerHeight - 250);
      const clampedX = Math.min(e.clientX + 26, window.innerWidth - 360);
      setPreview({
        visible: true,
        x: clampedX,
        y: clampedY,
        project,
        image: activeImage,
      });
    },
    []
  );

  const handleRowLeave = useCallback(() => {
    setPreview((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  }, []);

  return (
    <section id="projects" className="py-5 sm:py-7 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-frame rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden">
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
          <div className="pt-4 border-t-2 border-foreground/75 space-y-5 sm:space-y-6">
            {featuredProjects.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                displayNumber={i + 1}
                variant="featured"
                onOpen={() => setSelected(p)}
                onRowMove={handleRowMove}
                onRowLeave={handleRowLeave}
              />
            ))}
          </div>

          {/* More Work Grid — all 4 remaining full-stack builds showcased directly */}
          <div className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span aria-hidden="true" className="w-5 h-[1.5px] bg-accent-violet" />
                  <p className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-accent-violet">
                    More Work · {moreProjects.length} Projects
                  </p>
                </div>
                <h3 className="type-sub text-foreground">
                  Apps, platforms &amp;{" "}
                  <span className="font-editorial text-[1.12em] font-normal text-accent-violet">
                    collaboration systems
                  </span>
                </h3>
                <p className="text-sm text-ink-secondary mt-1.5 max-w-[56ch]">
                  Additional full-stack applications covering multi-vendor commerce, real-time
                  seminars, digital savings groups, and team collaboration.
                </p>
              </div>

              <Magnetic strength={0.22} className="w-full sm:w-auto shrink-0">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full border border-border-strong bg-surface-sunken/80 hover:border-primary/60 hover:text-primary text-foreground font-mono text-xs font-semibold transition-all hover:-translate-y-0.5 active:scale-[0.96] shrink-0 group w-full sm:w-auto"
                >
                  <span>Dedicated Archive</span>
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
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

      {/* Reference-style floating desktop row hover preview */}
      <div
        aria-hidden="true"
        className={`featured-preview bg-surface ${preview.visible ? "is-visible" : ""}`}
        style={{
          transform: `translate3d(${preview.x}px, ${preview.y}px, 0) rotate(-1deg)`,
        }}
      >
        <div className="relative w-full h-full bg-surface-sunken">
          <OptimizedPicture
            src={preview.image}
            alt=""
            sizes="340px"
            loading="eager"
            className={`w-full h-full ${
              preview.project.imageFit === "contain"
                ? "object-contain p-2 bg-surface-raised dark:bg-[#0b101e]"
                : "object-cover object-top"
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-center justify-between gap-2">
            <span className="font-display text-xs font-bold text-white truncate">
              {preview.project.title}
            </span>
            <span className="font-mono text-[10px] font-semibold text-primary shrink-0 tabular-nums">
              {preview.project.year}
            </span>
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
