import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { m, useReducedMotion } from "motion/react";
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
import { acquireModalLock } from "../../utils/modalLock";

export interface ProjectSelection {
  project: Project;
  initialIdx?: number;
}

export function ProjectModal({
  project,
  initialIdx = 0,
  onClose,
}: ProjectSelection & { onClose: () => void }) {
  const [activeIdx, setActiveIdx] = useState(initialIdx);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const activeThumbRef = useRef<HTMLButtonElement>(null);
  const firstRender = useRef(true);
  const reducedMotion = useReducedMotion();

  const images = project.screenshots.length > 0 ? project.screenshots : [project.image];
  const labels = project.screenshotLabels ?? [];
  const isContain = project.imageFit === "contain";

  useLayoutEffect(() => {
    // Keep the selected thumbnail in view without scrolling the dialog body.
    const thumb = activeThumbRef.current;
    const strip = thumb?.parentElement;
    if (!thumb || !strip || strip.scrollWidth <= strip.clientWidth) return;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: firstRender.current || reducedMotion ? "instant" : "smooth",
    });
    firstRender.current = false;
  }, [activeIdx, reducedMotion]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const releaseLock = acquireModalLock();
    closeBtnRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft" && images.length > 1) {
        e.preventDefault();
        setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1));
        return;
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        e.preventDefault();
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
      releaseLock();
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose, images.length]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6"
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-black/80 lg:backdrop-blur-md" aria-hidden="true" />
      <m.div
        ref={modalRef}
        initial={reducedMotion ? false : { y: 10 }}
        animate={{ y: 0 }}
        exit={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
        transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="relative min-w-0 max-w-4xl w-full bg-surface border border-border-strong rounded-2xl overflow-hidden z-10 max-h-[min(100%,96dvh)] lg:max-h-[92dvh] flex flex-col shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-surface-sunken border-b border-border shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface border border-border font-mono text-sm lg:text-xs text-ink-muted">
            <Globe size={12} className="text-primary shrink-0" aria-hidden="true" />
            <span className="wrap-anywhere text-balance">{project.domainUrl}</span>
          </span>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="size-11 lg:size-9 rounded-full border border-border bg-surface text-ink-secondary hover:text-foreground flex items-center justify-center cursor-pointer transition duration-200 motion-safe:active:scale-95 shrink-0"
            aria-label="Close project details"
          >
            <X size={16} />
          </button>
        </div>

        <div data-lenis-prevent className="min-h-0 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] lg:grid-cols-1 items-center bg-surface-sunken border-b border-border">
            <div
              aria-live="polite"
              className={`col-span-full row-start-1 aspect-video max-h-[min(48dvh,360px)] w-full overflow-hidden ${
                isContain ? "bg-surface-raised dark:bg-[#0c1020]" : "bg-surface-sunken"
              }`}
            >
              <OptimizedPicture
                key={images[activeIdx]}
                src={images[activeIdx]}
                alt={`${project.title} — ${labels[activeIdx] ?? `screenshot ${activeIdx + 1}`}`}
                sizes="(max-width: 944px) 100vw, 896px"
                loading="eager"
                className={`w-full h-full object-contain ${isContain ? "p-2" : ""}`}
              />
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1))}
                  className="col-start-1 row-start-2 lg:row-start-1 justify-self-start z-10 mx-2 lg:mx-3 size-11 lg:size-10 rounded-full bg-black/65 text-white flex items-center justify-center border border-white/20 cursor-pointer hover:bg-black/85 transition duration-200 motion-safe:active:scale-95"
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i === images.length - 1 ? 0 : i + 1))}
                  className="col-start-3 lg:col-start-1 row-start-2 lg:row-start-1 justify-self-end z-10 mx-2 lg:mx-3 size-11 lg:size-10 rounded-full bg-black/65 text-white flex items-center justify-center border border-white/20 cursor-pointer hover:bg-black/85 transition duration-200 motion-safe:active:scale-95"
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={18} />
                </button>

                <div className="relative col-start-2 lg:col-start-1 row-start-2 flex items-center gap-2 lg:px-4 py-2.5 lg:bg-surface lg:border-t border-border overflow-x-auto overscroll-x-contain snap-x snap-mandatory">
                  {images.map((shot, i) => (
                    <button
                      key={i}
                      type="button"
                      ref={activeIdx === i ? activeThumbRef : undefined}
                      aria-pressed={activeIdx === i}
                      onClick={() => setActiveIdx(i)}
                      className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-11 lg:min-h-10 p-1.5 lg:pr-3 rounded-lg shrink-0 snap-center border transition duration-200 cursor-pointer motion-safe:active:scale-[0.97] focus-visible:outline-offset-[-3px] ${
                        activeIdx === i
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-surface-sunken text-ink-muted hover:text-foreground"
                      }`}
                      aria-label={`View ${labels[i] ?? `screenshot ${i + 1}`}`}
                    >
                      <span className="h-7 w-12 sm:h-8 sm:w-14 rounded overflow-hidden shrink-0 border border-border-subtle block">
                        <OptimizedPicture
                          src={shot}
                          alt=""
                          sizes="56px"
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </span>
                      {labels[i] && (
                        <span className="font-mono text-sm lg:text-xs font-bold wrap-anywhere">
                          {labels[i]}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="p-4 sm:p-7 space-y-5 sm:space-y-6 text-left">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-mono text-sm lg:text-xs font-bold tracking-[0.06em] lg:tracking-[0.12em] uppercase text-primary text-balance">
                  {project.categoryLabel}
                </span>
                <span className="text-ink-muted">·</span>
                <span className="font-mono text-sm lg:text-xs font-semibold text-ink-muted tabular-nums">
                  {project.year}
                </span>
              </div>
              <h2 id="project-modal-title" className="text-[22px] sm:text-2xl leading-tight text-balance font-display font-bold text-foreground">
                {project.title}
              </h2>
              <p className="text-sm font-medium text-ink-secondary mt-1">{project.subtitle}</p>
            </div>

            <p className="mobile-prose lg:text-base text-ink-secondary lg:leading-relaxed">
              {project.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-5 lg:gap-3.5">
              {[
                { label: "Problem", text: project.problem },
                { label: "Solution", text: project.solution },
              ].map(({ label, text }) => (
                <div
                  key={label}
                  className="lg:p-4 lg:rounded-xl lg:bg-surface-sunken lg:border border-border"
                >
                  <p className="font-mono text-sm lg:text-xs font-bold uppercase tracking-[0.1em] lg:tracking-[0.16em] text-accent-warm mb-1.5">
                    {label}
                  </p>
                  <p className="mobile-prose lg:text-sm text-ink-secondary lg:leading-relaxed">{text}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="font-mono text-sm lg:text-[11px] font-bold uppercase tracking-[0.1em] lg:tracking-[0.16em] text-ink-muted mb-2.5">
                Key Features
              </p>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-base lg:text-sm text-ink-secondary lg:p-3 lg:rounded-xl lg:bg-surface-sunken lg:border border-border-subtle"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-accent-emerald shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-normal lg:leading-snug">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-sm lg:text-xs font-bold uppercase tracking-[0.1em] lg:tracking-[0.16em] text-ink-muted mb-2">
                Architecture
              </p>
              <p className="mobile-prose lg:text-sm text-ink-secondary lg:leading-relaxed lg:p-3.5 lg:rounded-xl lg:bg-surface-sunken lg:border border-border font-mono">
                {project.architectureNotes}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm lg:text-xs font-mono font-medium border border-border bg-surface-sunken text-foreground"
                >
                  <TechIcon name={t} className="w-3.5 h-3.5" />
                  <span>{t}</span>
                </span>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-4 border-t border-border">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 lg:min-h-10 px-2 sm:px-5 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold text-sm transition duration-200 motion-safe:active:scale-[0.97]"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-11 lg:min-h-10 px-2 sm:px-4 rounded-full border border-border-strong bg-surface text-foreground hover:border-primary/60 hover:text-primary font-semibold text-sm transition duration-200 motion-safe:active:scale-[0.97]"
              >
                <Github size={14} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="col-span-full sm:ml-auto min-h-11 lg:min-h-10 px-4 rounded-full text-ink-secondary hover:text-foreground text-sm font-medium cursor-pointer transition duration-200 motion-safe:active:scale-[0.97]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </m.div>
    </div>,
    document.body
  );
}
