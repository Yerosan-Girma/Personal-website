import { useState } from "react";
import { ExternalLink, Github, ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "../../data/projects";
import { OptimizedPicture } from "./OptimizedPicture";
import { TechIcon } from "./TechIcon";
import { SlideUp } from "./Reveal";

export function ProjectCard({
  project,
  index,
  onOpen,
  variant = "grid",
  eager = false,
  headingAs = "h3",
  displayNumber,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  variant?: "featured" | "grid";
  eager?: boolean;
  headingAs?: "h2" | "h3";
  displayNumber?: number;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const shots = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const labels = project.screenshotLabels ?? [];
  const activeImage = shots[activeShot] ?? project.image;
  const num = displayNumber ?? index + 1;
  const displayIndex = num < 10 ? `0${num}` : `${num}`;
  const CardHeading = headingAs;
  const isContain = project.imageFit === "contain";
  const isFlipped = variant === "featured" && index % 2 === 1;
  const revealDelay = variant === "featured" ? (index % 3) * 60 : (index % 2) * 80;

  const mediaFrame = (
    <div
      {...(variant === "featured" ? { "data-tilt": "" } : {})}
      className="rounded-xl sm:rounded-2xl border border-border bg-surface-sunken overflow-hidden group/frame shadow-[var(--lift-1)] transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-[var(--lift-2)]"
    >
      {/* Minimal Domain & Year Caption Strip */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-border bg-surface/90">
        <div className="flex items-center gap-1.5 min-w-0">
          <Globe size={13} className="text-primary shrink-0" aria-hidden="true" />
          <span className="font-mono text-sm sm:text-[11px] text-ink-muted truncate">
            {project.domainUrl}
          </span>
        </div>
        <span className="font-mono text-sm sm:text-[11px] font-semibold text-ink-muted tabular-nums shrink-0">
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
          className={`relative aspect-video w-full overflow-hidden ${
            isContain ? "bg-surface-raised dark:bg-[#0b101e]" : "bg-surface-sunken"
          }`}
        >
          <OptimizedPicture
            src={activeImage}
            alt={`${project.title} — ${labels[activeShot] ?? project.subtitle}`}
            sizes={
              variant === "featured"
                ? "(max-width: 1024px) 100vw, 620px"
                : "(max-width: 768px) 100vw, 540px"
            }
            loading={eager ? "eager" : "lazy"}
            decoding={eager ? "sync" : "async"}
            className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isContain
                ? "object-contain p-2 md:group-hover/frame:scale-[1.035]"
                : "object-cover object-top md:group-hover/frame:scale-[1.07]"
            }`}
          />
        </div>
      </button>

      {shots.length > 1 && (
        <div className="flex items-center gap-2 px-3 py-2 border-t border-border bg-surface/90 overflow-x-auto snap-x snap-mandatory">
          {shots.slice(0, 5).map((shot, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveShot(i)}
              className={`min-h-[44px] md:min-h-[36px] px-2.5 py-1.5 md:py-1 rounded-lg shrink-0 snap-start border transition-all active:scale-[0.96] cursor-pointer flex items-center gap-2 ${
                activeShot === i
                  ? "border-primary/70 bg-primary/10 text-primary"
                  : "border-border bg-surface-sunken text-ink-muted hover:text-foreground"
              }`}
              aria-label={`Preview ${project.title} ${labels[i] ?? `screen ${i + 1}`}`}
            >
              <span className="h-5 w-8 sm:h-4 sm:w-7 rounded-xs overflow-hidden shrink-0 border border-border-subtle block">
                <OptimizedPicture
                  src={shot}
                  alt=""
                  sizes="40px"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </span>
              {labels[i] && (
                <span className="font-mono text-sm sm:text-[11px] font-medium whitespace-nowrap">
                  {labels[i]}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (variant === "featured") {
    const rowContent = (
      <article className="project-row group @container rounded-[20px] border border-border-strong border-l-4 border-l-primary bg-surface shadow-[var(--lift-1),var(--edge-light)] hover:bg-surface hover:border-primary/50 hover:border-l-primary md:hover:-translate-y-1 hover:shadow-[var(--lift-3),var(--edge-light)] p-4 sm:p-6 lg:p-8 transition-all duration-300 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 items-center">
          <div className={`lg:col-span-7 ${isFlipped ? "lg:order-2" : ""}`}>{mediaFrame}</div>

          <div
            className={`lg:col-span-5 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFlipped ? "lg:order-1" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
              <span className="font-mono text-sm sm:text-xs font-bold text-primary tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true" className="w-5 h-px bg-border-strong" />
              <span className="font-mono text-sm sm:text-[11px] font-semibold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-ink-muted">
                {project.categoryLabel}
              </span>
            </div>

            <CardHeading className="text-[22px] sm:text-[32px] lg:text-[40px] font-display font-bold tracking-[-0.025em] text-foreground leading-tight transition-all duration-300 group-hover:text-primary md:group-hover:translate-x-1">
              {project.title}
            </CardHeading>
            <p className="font-mono text-sm font-medium text-ink-secondary mt-1.5 mb-3.5 sm:mb-4">
              {project.subtitle}
            </p>

            <p className="text-base sm:text-[15.5px] text-ink-secondary leading-[1.68] mb-4 sm:mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5 sm:mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-sm sm:text-xs font-mono font-medium border border-border bg-surface/90 text-ink-secondary group-hover:border-border-strong transition-colors"
                >
                  <TechIcon name={t} className="w-3.5 h-3.5" />
                  <span>{t}</span>
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2.5 pt-4 border-t border-border-subtle">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-11 md:h-10 px-4 sm:px-5 text-sm whitespace-nowrap w-full sm:w-auto"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-secondary h-11 md:h-10 px-4 text-sm whitespace-nowrap w-full sm:w-auto ${
                  !project.demo ? "col-span-1" : ""
                }`}
              >
                <Github size={14} aria-hidden="true" />
                <span>Code</span>
              </a>
              <button
                type="button"
                onClick={onOpen}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] md:min-h-[40px] px-3.5 rounded-full border border-primary/30 bg-primary/8 sm:border-transparent sm:bg-transparent text-sm font-mono font-semibold text-primary hover:bg-primary/10 active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap group/btn ${
                  project.demo ? "col-span-2 sm:col-span-1 sm:ml-auto" : "col-span-1 sm:ml-auto"
                }`}
              >
                <span>Case Study</span>
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </article>
    );

    return (
      <SlideUp delay={revealDelay} immediate={eager}>
        {rowContent}
      </SlideUp>
    );
  }

  const gridCard = (
    <article
      data-tilt
      className="group @container card-base text-left flex flex-col h-full p-4 sm:p-6"
    >
      {mediaFrame}

      <div className="pt-4 @sm:pt-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-2 min-w-0">
            <span className="font-mono text-sm sm:text-xs font-bold text-primary tabular-nums shrink-0">
              {displayIndex}
            </span>
            <span className="font-mono text-sm sm:text-[11px] font-semibold tracking-[0.08em] sm:tracking-[0.12em] uppercase text-ink-muted truncate">
              {project.categoryLabel}
            </span>
          </span>
        </div>

        <CardHeading className="text-[20px] sm:text-[22px] font-display font-bold tracking-[-0.02em] text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </CardHeading>
        <p className="font-mono text-sm text-ink-secondary mt-1 mb-3">{project.subtitle}</p>

        <p className="text-base sm:text-[15px] text-ink-secondary leading-[1.66] mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 6).map((t) => (
            <span
              key={t}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-sm sm:text-xs font-mono font-medium border border-border bg-surface/90 text-ink-secondary"
            >
              <TechIcon name={t} className="w-3.5 h-3.5" />
              <span>{t}</span>
            </span>
          ))}
          {project.tech.length > 6 && (
            <span className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-sm sm:text-xs font-mono font-medium text-ink-muted border border-border">
              +{project.tech.length - 6}
            </span>
          )}
        </div>

        <div className="mt-auto grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2 pt-3.5 border-t border-border-subtle">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-11 md:h-10 px-4 sm:px-5 text-sm whitespace-nowrap w-full sm:w-auto"
            >
              <span>Live</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary h-11 md:h-10 px-4 text-sm whitespace-nowrap w-full sm:w-auto"
          >
            <Github size={13} aria-hidden="true" />
            <span>Code</span>
          </a>
          <button
            type="button"
            onClick={onOpen}
            className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] md:min-h-[38px] px-3.5 rounded-full border border-primary/30 bg-primary/8 sm:border-transparent sm:bg-transparent text-sm font-mono font-semibold text-primary hover:bg-primary/10 active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap group/btn ${
              project.demo ? "col-span-2 sm:col-span-1 sm:ml-auto" : "col-span-1 sm:ml-auto"
            }`}
          >
            <span>Case Study</span>
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <SlideUp delay={revealDelay} immediate={eager} className="h-full">
      {gridCard}
    </SlideUp>
  );
}
