import { useState } from "react";
import { m } from "motion/react";
import { ExternalLink, Github, ArrowUpRight, Globe } from "lucide-react";
import type { Project } from "../../data/projects";
import { OptimizedPicture } from "./OptimizedPicture";
import { TechIcon } from "./TechIcon";
import { AnimatedCard } from "./AnimatedCard";
import { EASE_SMOOTH, SlideUp, useAnimationProfile } from "./Reveal";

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
  onOpen: (screenshot: number) => void;
  variant?: "featured" | "grid";
  eager?: boolean;
  headingAs?: "h2" | "h3";
  displayNumber?: number;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const { reducedMotion } = useAnimationProfile();
  const shots = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const labels = project.screenshotLabels ?? [];
  const activeImage = shots[activeShot] ?? project.image;
  const num = displayNumber ?? index + 1;
  const displayIndex = num < 10 ? `0${num}` : `${num}`;
  const CardHeading = headingAs;
  const isContain = project.imageFit === "contain";
  const isFlipped = variant === "featured" && index % 2 === 1;
  const revealDelay = (index % (variant === "featured" ? 3 : 2)) * 50;
  const tech = variant === "featured" ? project.tech : project.tech.slice(0, 6);

  const mediaFrame = (
    <div
      {...(variant === "featured" ? { "data-tilt": "" } : {})}
      className="group/frame lg:rounded-2xl lg:border border-border lg:bg-surface-sunken lg:overflow-hidden lg:shadow-[var(--lift-1)] transition-all duration-300 lg:group-hover:border-primary/40 lg:group-hover:shadow-[var(--lift-2)]"
    >
      <div className="flex items-center justify-between gap-3 lg:gap-2 lg:px-3.5 pb-2.5 lg:py-2 lg:border-b border-border lg:bg-surface/90">
        <div className="flex items-center gap-2 min-w-0">
          {project.demo ? (
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-accent-emerald shrink-0 lg:shadow-[0_0_8px_var(--accent-emerald)]"
            />
          ) : (
            <Globe size={13} className="text-primary shrink-0" aria-hidden="true" />
          )}
          <span className="font-mono text-sm lg:text-[11px] text-ink-secondary lg:text-ink-muted wrap-anywhere text-balance">
            {project.domainUrl}
          </span>
        </div>
        <span className="font-mono text-sm lg:text-[11px] font-semibold text-ink-muted tabular-nums shrink-0">
          {project.year}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onOpen(activeShot)}
        aria-haspopup="dialog"
        className="block w-full relative overflow-hidden max-lg:rounded-xl bg-surface-sunken cursor-pointer focus-visible:outline-offset-[-2px]"
        aria-label={`Inspect ${project.title} case study`}
      >
        <div
          className={`relative aspect-video w-full overflow-hidden ${
            isContain ? "bg-surface-raised dark:bg-[#0b101e]" : "bg-surface-sunken"
          }`}
        >
          <m.div
            key={activeShot}
            initial={reducedMotion ? false : { opacity: 0.86 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18, ease: EASE_SMOOTH }}
            className="w-full h-full"
          >
            <OptimizedPicture
              src={activeImage}
              alt={`${project.title} — ${labels[activeShot] ?? project.subtitle}`}
              sizes={
                variant === "featured"
                  ? "(max-width: 1023px) 100vw, 52vw"
                  : "(max-width: 767px) 100vw, 44vw"
              }
              loading={eager ? "eager" : "lazy"}
              className={`w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isContain
                  ? "p-2 motion-safe:lg:group-hover/frame:scale-[1.035]"
                  : "lg:object-cover lg:object-top motion-safe:lg:group-hover/frame:scale-[1.07]"
              }`}
            />
          </m.div>
        </div>
      </button>

      {shots.length > 1 && (
        <div className="flex flex-wrap items-stretch gap-x-2 pt-1 lg:py-2 lg:gap-2 lg:px-3 lg:border-t border-border lg:bg-surface/90">
          {shots.map((shot, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveShot(i)}
              aria-pressed={activeShot === i}
              className={`min-h-11 lg:min-h-9 px-1 lg:px-2.5 py-1 lg:rounded-lg grow lg:grow-0 border-b-2 lg:border transition duration-200 motion-safe:active:scale-[0.96] cursor-pointer flex items-center justify-center gap-2 ${
                activeShot === i
                  ? "border-primary lg:border-primary/70 lg:bg-primary/10 text-primary"
                  : "border-border lg:bg-surface-sunken text-ink-secondary lg:text-ink-muted hover:text-foreground"
              }`}
              aria-label={`Preview ${project.title} ${labels[i] ?? `screen ${i + 1}`}`}
            >
              <span className="h-5 w-8 lg:h-4 lg:w-7 rounded-xs overflow-hidden shrink-0 border border-border-subtle hidden @sm:block lg:block">
                <OptimizedPicture
                  src={shot}
                  alt=""
                  sizes="40px"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </span>
              {labels[i] && (
                <span className="font-mono text-sm lg:text-[11px] font-medium">
                  {labels[i]}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  const stack = (
    <div className={`flex flex-wrap gap-x-4 gap-y-2 lg:gap-1.5 mb-5 ${variant === "featured" ? "lg:mb-6" : ""}`}>
      {tech.map((t) => (
        <span
          key={t}
          className={`inline-flex items-center gap-1.5 lg:px-3 lg:py-1.5 lg:rounded-full text-sm lg:text-xs font-mono font-medium lg:border border-border lg:bg-surface/90 text-ink-secondary ${
            variant === "featured" ? "lg:group-hover:border-border-strong transition-colors" : ""
          }`}
        >
          <TechIcon name={t} className="size-4 lg:size-3.5" />
          <span>{t}</span>
        </span>
      ))}
      {project.tech.length > tech.length && (
        <span className="lg:px-3 lg:py-1.5 lg:rounded-full text-sm lg:text-xs font-mono font-medium text-ink-muted lg:border border-border">
          +{project.tech.length - tech.length}
        </span>
      )}
    </div>
  );

  const actions = (
    <div className={`grid grid-cols-2 @sm:flex @sm:items-center max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:justify-between gap-2 lg:border-t border-border-subtle ${
      variant === "featured" ? "lg:gap-2.5 lg:pt-4" : "lg:pt-3.5 mt-auto"
    }`}>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary min-h-11 lg:min-h-10 h-auto px-3 lg:px-2 @sm:px-5 max-lg:gap-1.5 text-sm"
          aria-label={`Live Demo — ${project.title}`}
        >
          <span>{variant === "featured" ? "Live Demo" : "Live"}</span>
          <ExternalLink size={variant === "featured" ? 13 : 12} aria-hidden="true" />
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-secondary min-h-11 lg:min-h-10 h-auto max-lg:border-0 max-lg:bg-transparent max-lg:shadow-none max-lg:gap-1.5 px-0 lg:px-2 lg:@sm:px-4 text-sm"
        aria-label={`Code on GitHub — ${project.title}`}
      >
        <Github size={variant === "featured" ? 14 : 13} aria-hidden="true" />
        <span>Code</span>
      </a>
      <button
        type="button"
        onClick={() => onOpen(activeShot)}
        aria-label={`Case Study — ${project.title}`}
        aria-haspopup="dialog"
        className={`inline-flex items-center justify-center gap-1.5 min-h-11 lg:min-h-10 lg:px-2 lg:@sm:px-3.5 rounded-full lg:border border-primary/30 lg:bg-primary/8 lg:@sm:border-transparent lg:@sm:bg-transparent lg:@sm:ml-auto text-sm font-mono font-semibold text-primary hover:bg-primary/10 motion-safe:active:scale-[0.96] transition duration-200 cursor-pointer group/btn ${
          project.demo ? "col-span-2" : ""
        }`}
      >
        <span>Case Study</span>
        <ArrowUpRight
          size={14}
          className="transition-transform motion-safe:group-hover/btn:translate-x-0.5 motion-safe:group-hover/btn:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );

  if (variant === "featured") {
    const rowContent = (
      <article className="project-row group @container lg:rounded-[20px] lg:border border-border-strong lg:border-l-4 border-l-primary lg:bg-surface lg:shadow-[var(--lift-1),var(--edge-light)] lg:hover:bg-surface hover:border-primary/50 hover:border-l-primary motion-safe:lg:hover:-translate-y-1 lg:hover:shadow-[var(--lift-3),var(--edge-light)] lg:p-8 transition-all duration-300 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 items-center">
          <div className={`min-w-0 lg:col-span-7 ${isFlipped ? "lg:order-2" : ""}`}>{mediaFrame}</div>

          <div
            className={`@container lg:col-span-5 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFlipped ? "lg:order-1" : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-2.5 sm:mb-3">
              <span className="font-mono text-sm lg:text-xs font-bold text-primary tabular-nums">
                {displayIndex}
              </span>
              <span aria-hidden="true" className="w-5 h-px bg-border-strong" />
              <span className="font-mono text-sm lg:text-[11px] font-semibold lg:tracking-[0.14em] lg:uppercase text-ink-muted text-balance">
                {project.categoryLabel}
              </span>
            </div>

            <CardHeading className="text-[clamp(1.5rem,6.5vw,2rem)] lg:text-[40px] font-display font-bold tracking-[-0.025em] text-foreground leading-tight transition-all duration-300 lg:group-hover:text-primary motion-safe:lg:group-hover:translate-x-1">
              {project.title}
            </CardHeading>
            <p className="font-mono text-[15px] lg:text-sm font-medium text-ink-secondary mt-1.5 mb-3.5 sm:mb-4">
              {project.subtitle}
            </p>

            <p className="text-[clamp(1rem,4.4vw,1.0625rem)] lg:text-[15.5px] text-ink-secondary leading-[1.65] lg:leading-[1.68] mb-4 sm:mb-5">
              {project.description}
            </p>

            {stack}
            {actions}
          </div>
        </div>
      </article>
    );

    return (
      <SlideUp delay={revealDelay}>
        {rowContent}
      </SlideUp>
    );
  }

  const gridCard = (
    <AnimatedCard className="group @container text-left flex flex-col h-full max-lg:bg-transparent max-lg:shadow-none max-lg:border-0 max-lg:rounded-none max-lg:transform-none lg:p-6">
      {mediaFrame}

      <div className="pt-4 @sm:pt-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-2 min-w-0">
            <span className="font-mono text-sm lg:text-xs font-bold text-primary tabular-nums shrink-0">
              {displayIndex}
            </span>
            <span className="font-mono text-sm lg:text-[11px] font-semibold lg:tracking-[0.12em] lg:uppercase text-ink-muted text-balance">
              {project.categoryLabel}
            </span>
          </span>
        </div>

        <CardHeading className="text-[clamp(1.375rem,5.6vw,1.5rem)] lg:text-[22px] max-lg:leading-tight text-balance font-display font-bold tracking-[-0.02em] text-foreground lg:group-hover:text-primary transition-colors">
          {project.title}
        </CardHeading>
        <p className="font-mono text-[15px] lg:text-sm text-ink-secondary mt-1 mb-3">{project.subtitle}</p>

        <p className="text-[clamp(1rem,4.4vw,1.0625rem)] lg:text-[15px] text-ink-secondary leading-[1.66] mb-4">
          {project.description}
        </p>

        {stack}
        {actions}
      </div>
    </AnimatedCard>
  );

  return (
    <SlideUp delay={revealDelay} className="h-full">
      {gridCard}
    </SlideUp>
  );
}
