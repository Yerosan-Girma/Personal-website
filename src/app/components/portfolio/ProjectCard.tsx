import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { ExternalLink, Github, ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "../../data/projects";
import { OptimizedPicture } from "./OptimizedPicture";
import { TechIcon } from "./TechIcon";

export function ProjectCard({
  project,
  index,
  onOpen,
  variant = "grid",
  immediate = false,
  headingAs = "h3",
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  variant?: "featured" | "grid";
  immediate?: boolean;
  headingAs?: "h2" | "h3";
}) {
  const [activeShot, setActiveShot] = useState(0);
  const reducedMotion = useReducedMotion();
  const shots = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const labels = project.screenshotLabels ?? [];
  const displayIndex = `0${index + 1}`;
  const CardHeading = headingAs;
  const isContain = project.imageFit === "contain";

  const motionProps = immediate
    ? {
        initial: reducedMotion ? false : { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: Math.min(index * 0.06, 0.2) },
      }
    : {
        initial: reducedMotion ? false : { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.06 },
        transition: { duration: 0.45, delay: Math.min(index * 0.06, 0.18) },
      };

  const browserMockup = (
    <div className="rounded-2xl border border-border-strong bg-surface-sunken overflow-hidden shadow-lg group/frame">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-border bg-surface">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
          <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
          <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="flex-1 min-w-0 max-w-xs mx-auto px-2.5 py-1 rounded-md bg-surface-sunken border border-border-subtle flex items-center justify-center gap-1.5">
          <Globe size={11} className="text-primary shrink-0" aria-hidden="true" />
          <span className="font-mono text-[10px] sm:text-[11px] text-ink-muted truncate">
            {project.domainUrl}
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold text-ink-muted tabular-nums shrink-0">
          {project.year}
        </span>
      </div>

      <button
        type="button"
        onClick={onOpen}
        className="block w-full relative overflow-hidden bg-surface-sunken cursor-pointer focus-visible:outline-offset-[-2px]"
        aria-label={`Inspect ${project.title} case study`}
      >
        <div
          className={`relative aspect-[16/9] w-full overflow-hidden ${
            isContain ? "bg-surface-raised dark:bg-[#0c1020]" : "bg-surface-sunken"
          }`}
        >
          <OptimizedPicture
            src={shots[activeShot] ?? project.image}
            alt={`${project.title} — ${labels[activeShot] ?? project.subtitle}`}
            sizes={
              variant === "featured"
                ? "(max-width: 1024px) 100vw, 640px"
                : "(max-width: 768px) 100vw, 540px"
            }
            loading={immediate ? "eager" : "lazy"}
            decoding={immediate ? "sync" : "async"}
            className={`w-full h-full transition-transform duration-500 ease-out ${
              isContain
                ? "object-contain p-1.5 md:group-hover/frame:scale-[1.02]"
                : "object-cover object-top md:group-hover/frame:scale-[1.03]"
            }`}
          />
        </div>
      </button>

      {shots.length > 1 && (
        <div className="flex items-center gap-1.5 px-3 py-2 border-t border-border bg-surface overflow-x-auto">
          {shots.slice(0, 5).map((shot, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveShot(i)}
              className={`h-8 w-14 rounded overflow-hidden shrink-0 border transition-all cursor-pointer ${
                activeShot === i
                  ? "border-primary ring-2 ring-primary/25 opacity-100"
                  : "border-border opacity-55 hover:opacity-90"
              }`}
              aria-label={`Preview ${project.title} ${labels[i] ?? `screen ${i + 1}`}`}
            >
              <OptimizedPicture
                src={shot}
                alt=""
                sizes="56px"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (variant === "featured") {
    const isFlipped = index % 2 === 1;
    return (
      <m.article
        {...motionProps}
        className="group rounded-3xl border border-border bg-surface p-5 sm:p-7 lg:p-8 shadow-[var(--shadow-card)] hover:border-primary/45 transition-colors duration-300 text-left"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          <div className={`lg:col-span-7 ${isFlipped ? "lg:order-2" : ""}`}>{browserMockup}</div>

          <div className={`lg:col-span-5 flex flex-col ${isFlipped ? "lg:order-1" : ""}`}>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-sm font-bold text-accent-warm tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true" className="w-5 h-px bg-border-strong" />
              <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-primary">
                {project.categoryLabel}
              </span>
            </div>

            <CardHeading className="text-2xl sm:text-[26px] font-display font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
              {project.title}
            </CardHeading>
            <p className="font-mono text-xs font-medium text-ink-muted mt-1 mb-4">
              {project.subtitle}
            </p>

            <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium border border-border bg-surface-sunken text-foreground"
                >
                  <TechIcon name={t} className="w-3 h-3" />
                  <span>{t}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-border-subtle">
              <div className="flex items-center gap-2">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-4 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-3 sm:px-3.5 rounded-xl border border-border-strong bg-surface-sunken text-foreground text-xs font-semibold hover:border-primary/60 hover:text-primary transition-colors whitespace-nowrap shrink-0"
                >
                  <Github size={13} aria-hidden="true" />
                  <span>Code</span>
                </a>
              </div>
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex items-center gap-1 h-10 px-2.5 sm:px-3 rounded-xl text-xs font-mono font-bold text-primary hover:bg-primary/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Case Study</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </m.article>
    );
  }

  return (
    <m.article
      {...motionProps}
      className="group rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-[var(--shadow-card)] hover:border-primary/45 transition-colors duration-300 text-left flex flex-col h-full"
    >
      {browserMockup}

      <div className="pt-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-accent-warm tabular-nums">
              {displayIndex}
            </span>
            <span className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-primary">
              {project.categoryLabel}
            </span>
          </span>
        </div>

        <CardHeading className="text-lg sm:text-xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </CardHeading>
        <p className="font-mono text-[11px] text-ink-muted mt-0.5 mb-3">{project.subtitle}</p>

        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 6).map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono font-medium border border-border bg-surface-sunken text-foreground"
            >
              <TechIcon name={t} className="w-3 h-3" />
              <span>{t}</span>
            </span>
          ))}
          {project.tech.length > 6 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold text-ink-muted border border-border">
              +{project.tech.length - 6}
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 pt-3.5 border-t border-border-subtle">
          <div className="flex items-center gap-2">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs transition-colors whitespace-nowrap"
              >
                <span>Live</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border-strong bg-surface-sunken text-foreground text-xs font-semibold hover:border-primary/60 hover:text-primary transition-colors whitespace-nowrap"
            >
              <Github size={12} aria-hidden="true" />
              <span>Code</span>
            </a>
          </div>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1 h-9 px-2.5 rounded-lg text-xs font-mono font-bold text-primary hover:bg-primary/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>More</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </m.article>
  );
}
