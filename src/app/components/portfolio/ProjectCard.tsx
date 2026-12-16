import { Fragment, useState, type PointerEvent } from "react";
import { ExternalLink, Github, ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "../../data/projects";
import { OptimizedPicture } from "./OptimizedPicture";
import { TechIcon } from "./TechIcon";
import { Reveal } from "./Reveal";

export function ProjectCard({
  project,
  index,
  onOpen,
  variant = "grid",
  immediate = false,
  headingAs = "h3",
  displayNumber,
  onRowMove,
  onRowLeave,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
  variant?: "featured" | "grid";
  immediate?: boolean;
  headingAs?: "h2" | "h3";
  displayNumber?: number;
  onRowMove?: (
    e: PointerEvent<HTMLElement>,
    project: Project,
    activeImage: string
  ) => void;
  onRowLeave?: () => void;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const shots = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const labels = project.screenshotLabels ?? [];
  const activeImage = shots[activeShot] ?? project.image;
  const num = displayNumber ?? index + 1;
  const displayIndex = num < 10 ? `0${num}` : `${num}`;
  const CardHeading = headingAs;
  const isContain = project.imageFit === "contain";
  const revealDelay = Math.min(index * 65, 220);

  const mediaFrame = (
    <div
      data-no-preview="true"
      className="rounded-xl sm:rounded-2xl border border-border bg-surface-sunken overflow-hidden group/frame transition-colors duration-300 group-hover:border-primary/35"
    >
      {/* Minimal Domain & Year Caption Strip */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 border-b border-border bg-surface/90">
        <div className="flex items-center gap-1.5 min-w-0">
          <Globe size={11} className="text-primary shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] text-ink-muted truncate">
            {project.domainUrl}
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-ink-muted tabular-nums shrink-0">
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
          className={`relative aspect-[16/10] w-full overflow-hidden ${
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
            loading={immediate ? "eager" : "lazy"}
            decoding={immediate ? "sync" : "async"}
            className={`w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isContain
                ? "object-contain p-2 md:group-hover/frame:scale-[1.035]"
                : "object-cover object-top md:group-hover/frame:scale-[1.07]"
            }`}
          />
        </div>
      </button>

      {shots.length > 1 && (
        <div className="flex items-center gap-1.5 px-3 py-2 border-t border-border bg-surface/90 overflow-x-auto">
          {shots.slice(0, 5).map((shot, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveShot(i)}
              className={`h-7 px-2 rounded-md shrink-0 border transition-all active:scale-[0.95] cursor-pointer flex items-center gap-1.5 ${
                activeShot === i
                  ? "border-primary/70 bg-primary/10 text-primary"
                  : "border-border bg-surface-sunken text-ink-muted hover:text-foreground"
              }`}
              aria-label={`Preview ${project.title} ${labels[i] ?? `screen ${i + 1}`}`}
            >
              <span className="h-4 w-7 rounded-xs overflow-hidden shrink-0 border border-border-subtle block">
                <OptimizedPicture
                  src={shot}
                  alt=""
                  sizes="40px"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </span>
              {labels[i] && (
                <span className="font-mono text-[10px] font-medium whitespace-nowrap hidden sm:inline">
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
    const isFlipped = index % 2 === 1;
    const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
      if (!onRowMove) return;
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest("[data-no-preview], a, button")) {
        onRowLeave?.();
        return;
      }
      onRowMove(e, project, activeImage);
    };

    const rowContent = (
      <article
        onPointerMove={handlePointerMove}
        onPointerLeave={() => onRowLeave?.()}
        className="project-row group rounded-2xl border border-transparent border-b-border bg-surface-sunken/45 hover:bg-primary/[0.045] hover:border-primary/35 hover:shadow-[var(--shadow-elevated)] p-5 sm:p-7 transition-all duration-300 text-left"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className={`lg:col-span-7 ${isFlipped ? "lg:order-2" : ""}`}>{mediaFrame}</div>

          <div
            className={`lg:col-span-5 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFlipped ? "lg:order-1" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs font-bold text-primary tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true" className="w-5 h-px bg-border-strong" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
                {project.categoryLabel}
              </span>
            </div>

            <CardHeading className="text-2xl sm:text-[27px] font-display font-bold text-foreground leading-tight transition-all duration-300 group-hover:text-primary group-hover:translate-x-1">
              {project.title}
            </CardHeading>
            <p className="font-mono text-xs font-medium text-ink-muted mt-1.5 mb-4">
              {project.subtitle}
            </p>

            <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mb-5">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border border-border bg-surface/90 text-ink-secondary group-hover:border-border-strong transition-colors"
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
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs transition-all hover:-translate-y-0.5 active:scale-[0.96] whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-border-strong bg-surface text-foreground text-xs font-semibold hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 active:scale-[0.96] transition-all whitespace-nowrap shrink-0"
                >
                  <Github size={13} aria-hidden="true" />
                  <span>Code</span>
                </a>
              </div>
              <button
                type="button"
                onClick={onOpen}
                className="inline-flex items-center gap-1 h-10 px-3 rounded-full text-xs font-mono font-semibold text-primary hover:bg-primary/10 active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap shrink-0 group/btn"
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

    if (immediate) return <Fragment>{rowContent}</Fragment>;
    return <Reveal delay={revealDelay}>{rowContent}</Reveal>;
  }

  const gridCard = (
    <article
      data-tilt
      className="group rounded-2xl border border-border bg-surface-sunken/70 hover:bg-surface-raised/65 hover:border-primary/45 hover:shadow-[var(--shadow-elevated)] transition-all duration-300 text-left flex flex-col h-full p-4 sm:p-5 shadow-[var(--shadow-card)]"
    >
      {mediaFrame}

      <div className="pt-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-primary tabular-nums">
              {displayIndex}
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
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
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border border-border bg-surface/90 text-ink-secondary"
            >
              <TechIcon name={t} className="w-3 h-3" />
              <span>{t}</span>
            </span>
          ))}
          {project.tech.length > 6 && (
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium text-ink-muted border border-border">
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
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs transition-all hover:-translate-y-0.5 active:scale-[0.96] whitespace-nowrap"
              >
                <span>Live</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-border-strong bg-surface text-foreground text-xs font-semibold hover:border-primary/60 hover:text-primary hover:-translate-y-0.5 active:scale-[0.96] transition-all whitespace-nowrap"
            >
              <Github size={12} aria-hidden="true" />
              <span>Code</span>
            </a>
          </div>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1 h-9 px-3 rounded-full text-xs font-mono font-semibold text-primary hover:bg-primary/10 active:scale-[0.96] transition-all cursor-pointer whitespace-nowrap group/btn"
          >
            <span>Case Study</span>
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );

  if (immediate) return gridCard;
  return (
    <Reveal delay={revealDelay} className="h-full">
      {gridCard}
    </Reveal>
  );
}
