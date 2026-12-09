import { useState, useEffect, useRef } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import {
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe,
} from "lucide-react";
import type { Project } from "../../data/projects";
import { OptimizedPicture } from "./OptimizedPicture";
import { TechIcon } from "./TechIcon";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  const images = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const labels = project.screenshotLabels ?? [];
  const isContain = project.imageFit === "contain";

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1));
        return;
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        setActiveIdx((i) => (i === images.length - 1 ? 0 : i + 1));
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose, images.length]);

  return (
    <LazyMotion features={domAnimation}>
      <div
        className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md" aria-hidden="true" />
        <m.div
        ref={modalRef}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 14 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative max-w-4xl w-full bg-surface border border-border-strong rounded-2xl overflow-hidden z-10 max-h-[92dvh] flex flex-col my-auto shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 bg-surface-sunken border-b border-border shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
            </span>
            <span className="ml-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-[11px] text-ink-muted truncate">
              <Globe size={11} className="text-primary shrink-0" aria-hidden="true" />
              <span className="truncate">{project.domainUrl}</span>
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg border border-border bg-surface text-ink-secondary hover:text-foreground flex items-center justify-center cursor-pointer transition-colors shrink-0"
            aria-label="Close project details"
          >
            <X size={16} />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="relative bg-surface-sunken border-b border-border">
            <div
              className={`relative aspect-[16/9] max-h-[360px] w-full overflow-hidden ${
                isContain ? "bg-surface-raised dark:bg-[#0c1020]" : "bg-surface-sunken"
              }`}
            >
              <OptimizedPicture
                src={images[activeIdx]}
                alt={`${project.title} — ${labels[activeIdx] ?? `screenshot ${activeIdx + 1}`}`}
                sizes="(max-width: 768px) 100vw, 860px"
                loading="eager"
                className={`w-full h-full ${isContain ? "object-contain p-2" : "object-cover object-top"}`}
              />
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center border border-white/20 cursor-pointer hover:bg-black/85 transition-colors"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i === images.length - 1 ? 0 : i + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 text-white flex items-center justify-center border border-white/20 cursor-pointer hover:bg-black/85 transition-colors"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>

                <div className="flex items-center gap-2 px-4 py-2.5 bg-surface border-t border-border overflow-x-auto">
                  {images.map((shot, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`inline-flex items-center gap-2 p-1 pr-2.5 rounded-lg shrink-0 border transition-all cursor-pointer ${
                        activeIdx === i
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-surface-sunken text-ink-muted hover:text-foreground"
                      }`}
                      aria-label={`View ${labels[i] ?? `screenshot ${i + 1}`}`}
                    >
                      <span className="h-8 w-14 rounded overflow-hidden shrink-0 border border-border-subtle block">
                        <OptimizedPicture
                          src={shot}
                          alt=""
                          sizes="56px"
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </span>
                      {labels[i] && (
                        <span className="font-mono text-[10px] font-bold whitespace-nowrap">
                          {labels[i]}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="p-5 sm:p-7 space-y-6 text-left">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-primary">
                  {project.categoryLabel}
                </span>
                <span className="text-ink-muted">·</span>
                <span className="font-mono text-[11px] font-semibold text-ink-muted tabular-nums">
                  {project.year}
                </span>
              </div>
              <h2 id="project-modal-title" className="text-xl sm:text-2xl font-display font-bold text-foreground">
                {project.title}
              </h2>
              <p className="text-sm font-medium text-ink-muted mt-0.5">{project.subtitle}</p>
            </div>

            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {project.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {[
                { label: "Problem", text: project.problem },
                { label: "Solution", text: project.solution },
              ].map(({ label, text }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl bg-surface-sunken border border-border"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent-warm mb-1.5">
                    {label}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted mb-2.5">
                Key Features
              </p>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary p-3 rounded-xl bg-surface-sunken border border-border-subtle"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-accent-emerald shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted mb-2">
                Architecture
              </p>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed p-3.5 rounded-xl bg-surface-sunken border border-border font-mono">
                {project.architectureNotes}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium border border-border bg-surface-sunken text-foreground"
                >
                  <TechIcon name={t} className="w-3.5 h-3.5" />
                  <span>{t}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs sm:text-sm transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-border-strong bg-surface text-foreground hover:border-primary/60 hover:text-primary font-semibold text-xs sm:text-sm transition-colors"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="ml-auto h-10 px-4 rounded-xl text-ink-muted hover:text-foreground text-xs sm:text-sm font-medium cursor-pointer transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
        </m.div>
      </div>
    </LazyMotion>
  );
}
