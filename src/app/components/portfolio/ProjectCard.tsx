import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import type { Project } from "../../data/projects";

function techColor(tech: string) {
  const t = tech.toLowerCase();
  if (t.includes("react")) return "text-cyan-700 dark:text-cyan-300 border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10";
  if (t.includes("typescript")) return "text-blue-700 dark:text-blue-300 border-blue-600/30 dark:border-blue-500/30 bg-blue-500/10";
  if (t.includes("node") || t.includes("express")) return "text-emerald-700 dark:text-emerald-300 border-emerald-600/30 dark:border-emerald-500/30 bg-emerald-500/10";
  if (t.includes("mongo") || t.includes("postgres") || t.includes("prisma") || t.includes("sql")) return "text-indigo-700 dark:text-indigo-300 border-indigo-600/30 dark:border-indigo-500/30 bg-indigo-500/10";
  if (t.includes("socket") || t.includes("stripe")) return "text-amber-700 dark:text-amber-300 border-amber-600/30 dark:border-amber-500/30 bg-amber-500/10";
  return "text-slate-700 dark:text-slate-200 border-border bg-surface-raised";
}

/* ============================================================
   Project Detail Modal
   ============================================================ */
export function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const images = project.screenshots.length > 0 ? project.screenshots : [project.image];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto" onClick={onClose}>
      <div className="fixed inset-0 bg-black/82 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className="relative max-w-3xl w-full bg-[#0C0C14] border border-white/10 rounded-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screenshot area */}
        <div className="relative shrink-0 h-40 xs:h-48 sm:h-64 md:h-72 bg-black overflow-hidden">
          <img
            src={images[activeIdx]}
            alt={`${project.title} screenshot ${activeIdx + 1}`}
            className="w-full h-full object-cover object-top"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C14]/90 via-transparent to-black/30 pointer-events-none" />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center border border-white/20 cursor-pointer z-20 hover:bg-black/90 transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>

          {images.length > 1 && (
            <>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    className={`h-1 rounded-full cursor-pointer transition-all ${activeIdx === i ? "w-5 bg-cyan-400" : "w-1.5 bg-white/30"}`}
                    aria-label={`Screenshot ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setActiveIdx((i) => (i === 0 ? images.length - 1 : i - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/15 cursor-pointer hover:bg-black/80 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setActiveIdx((i) => (i === images.length - 1 ? 0 : i + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/15 cursor-pointer hover:bg-black/80 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 text-left">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-cyan-500 dark:text-cyan-400 mb-1">
              {project.categoryLabel} · {project.year}
            </p>
            <h2 id="project-modal-title" className="text-lg sm:text-xl font-semibold font-display text-white">
              {project.title}
            </h2>
            <p className="text-sm text-white/50 mt-0.5">{project.subtitle}</p>
          </div>

          <p className="text-sm text-white/65 leading-relaxed">{project.description}</p>

          <div className="grid sm:grid-cols-2 gap-3">
            {[{ label: "Problem", text: project.problem }, { label: "Solution", text: project.solution }].map(({ label, text }) => (
              <div key={label} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-1">{label}</p>
                <p className="text-xs text-white/60 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Key Features</p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {project.features.slice(0, 4).map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-white/60 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <CheckCircle2 size={13} className="text-cyan-500 shrink-0 mt-0.5" />
                  <span className="leading-snug">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Architecture</p>
            <p className="text-xs text-white/55 leading-relaxed p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] font-mono">
              {project.architectureNotes}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${techColor(t)}`}>
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-3 border-t border-white/[0.07]">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-[#06070B] font-semibold text-xs transition-colors cursor-pointer"
              >
                Live site <ExternalLink size={12} />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-white/15 text-white/80 font-semibold text-xs hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
            >
              <Github size={13} /> GitHub
            </a>
            <button
              onClick={onClose}
              className="ml-auto h-9 px-4 rounded-lg text-white/40 hover:text-white/70 text-xs cursor-pointer transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ============================================================
   Full project card
   ============================================================ */
export function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [activeShot, setActiveShot] = useState(0);
  const shots = project.screenshots;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-2xl bg-surface border border-border shadow-sm hover:border-cyan-500/50 dark:hover:border-cyan-400/40 overflow-hidden transition-colors duration-300 text-left flex flex-col h-full"
    >
      {/* Image */}
      <button
        type="button"
        onClick={onOpen}
        className="block w-full text-left cursor-pointer"
        aria-label={`View details for ${project.title}`}
      >
        <div className="relative overflow-hidden bg-black/50" style={{ aspectRatio: "16/9" }}>
          <img
            src={shots[activeShot] ?? project.image}
            alt={project.title}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 md:group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-[10px] font-mono tracking-wide uppercase text-white/80">
            {project.categoryLabel}
          </span>
          <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </button>

      {/* Thumbnail strip for multi-screenshot projects */}
      {shots.length > 1 && (
        <div className="flex gap-1 sm:gap-1.5 px-3 sm:px-4 pt-2 sm:pt-3 pb-2 overflow-x-auto">
          {shots.slice(0, 5).map((s, i) => (
            <button
              key={i}
              onClick={() => setActiveShot(i)}
              className={`h-7 sm:h-9 w-10 sm:w-16 rounded overflow-hidden shrink-0 border transition-all cursor-pointer ${activeShot === i ? "border-cyan-400/70" : "border-border opacity-50 hover:opacity-80"}`}
              aria-label={`Screenshot ${i + 1}`}
            >
              <img src={s} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      {/* Text content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-2 sm:gap-3 mb-1.5">
          <h3 className="text-base sm:text-lg font-bold font-display text-slate-950 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <span className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">{project.year}</span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className={`px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold border ${techColor(t)}`}>
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 border border-border">
              +{project.tech.length - 5}
            </span>
          )}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold text-xs transition-colors cursor-pointer"
            >
              Live <ExternalLink size={11} />
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-border bg-surface-raised/60 text-slate-900 dark:text-white text-xs font-semibold hover:border-cyan-500/60 dark:hover:border-cyan-400/50 transition-colors cursor-pointer"
          >
            <Github size={12} /> Code
          </a>
          <button
            onClick={onOpen}
            type="button"
            className="ml-auto text-xs text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-pointer font-bold"
          >
            More →
          </button>
        </div>
      </div>
    </motion.article>
  );
}
