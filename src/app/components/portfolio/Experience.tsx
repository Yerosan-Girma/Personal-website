import { useEffect, useRef, useState } from "react";
import {
  m,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  GraduationCap,
  Award,
  ChevronDown,
  FileText,
  CheckCircle2,
  FileCheck2,
  ExternalLink,
  Download,
  Eye,
  X,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";

import udacityCertPdf from "../../../certificate/Udacity certificate.pdf";
import wabiskillsCertPdf from "../../../certificate/wabiskills.pdf";

interface TimelineItem {
  kind: "education" | "training";
  period: string;
  title: string;
  org: string;
  location: string;
  desc: string;
  highlights: string[];
}

interface CertificateItem {
  title: string;
  filename: string;
  fileUrl: string;
  credentialType: string;
  program: string;
  issuer: string;
  recipient: string;
  date: string;
  verifyUrl?: string;
}

const timeline: TimelineItem[] = [
  {
    kind: "education",
    period: "2021 – Present",
    title: "B.Sc. in Software Engineering",
    org: "Haramaya University",
    location: "Ethiopia",
    desc: "Coursework in computer science fundamentals, data structures and algorithms, software engineering methods, database design, and distributed systems.",
    highlights: [
      "Data Structures & Algorithm Optimization (Big-O analysis, trees, graphs, sorting)",
      "Object-Oriented Design & Software Architecture Patterns (MVC, Singleton, Factory)",
      "Relational & Document Database Management Systems (3NF, ACID, Indexing)",
      "Computer Networks, Operating Systems & Distributed Computing",
    ],
  },
  {
    kind: "training",
    period: "2024",
    title: "Full Stack Development Bootcamp",
    org: "WabSkills",
    location: "Intensive Program",
    desc: "Hands-on, immersive bootcamp covering modern web technologies, production deployment workflows, agile collaboration, and building full-stack applications with the MERN stack.",
    highlights: [
      "React application structure and state management",
      "Express.js middleware pipelines, controllers, and error-handling architecture",
      "MongoDB document modeling, schema validation, and indexing",
      "Cloud deployment on Vercel and Render with continuous delivery",
    ],
  },
  {
    kind: "training",
    period: "2023",
    title: "The Complete Web Developer Bootcamp",
    org: "Udemy",
    location: "Online Certification",
    desc: "Coursework covering modern JavaScript, asynchronous programming, component fundamentals, and backend service integration.",
    highlights: [
      "Modern JavaScript ES6+ foundations, asynchronous promises & event loops",
      "Component-based architecture, unidirectional data flow, and props/state",
      "RESTful service creation with Node.js and Express",
      "Client-server request lifecycle management and basic security practices",
    ],
  },
];

const certificates: CertificateItem[] = [
  {
    title: "Programming Fundamentals Nanodegree",
    filename: "Udacity certificate.pdf",
    fileUrl: udacityCertPdf,
    credentialType: "Verified Certificate of Nanodegree Program Completion",
    program: "Programming Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    recipient: "Yerosan Girma Tesema",
    date: "August 11, 2025",
    verifyUrl: "https://www.udacity.com/certificate/e/8db48284-61cc-11f0-b5f3-a3d9d500b06b",
  },
  {
    title: "Full-Stack Development Program",
    filename: "wabiskills.pdf",
    fileUrl: wabiskillsCertPdf,
    credentialType: "Certificate of Achievement",
    program: "Full-Stack Development (6-month training program)",
    issuer: "Wabiskills · Yomtech Global's Educational Platform",
    recipient: "Yerosan Girma",
    date: "May, 2026",
  },
];

const kindMeta = {
  education: { icon: GraduationCap, label: "Education" },
  training: { icon: Award, label: "Training" },
} as const;

function TimelineEntry({
  item,
  index,
  reducedMotion,
}: {
  item: TimelineItem;
  index: number;
  reducedMotion: boolean | null;
}) {
  const [expanded, setExpanded] = useState(index === 0);
  const Icon = kindMeta[item.kind].icon;

  return (
    <m.div
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="relative flex items-start gap-4 sm:gap-7 text-left"
    >
      {/* Spine Milestone Node */}
      <div className="relative z-10 w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-surface border border-border-strong text-primary shadow-sm flex items-center justify-center shrink-0">
        <Icon size={20} strokeWidth={2.1} aria-hidden="true" />
      </div>

      {/* Milestone Card */}
      <div className="flex-1 min-w-0 rounded-2xl p-5 sm:p-7 bg-surface border border-border shadow-[var(--shadow-card)] hover:border-primary/40 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-primary">
            {kindMeta[item.kind].label}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-sunken border border-border font-mono text-[11px] font-bold text-foreground tabular-nums">
            {item.period}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-foreground leading-snug">
          {item.title}
        </h3>
        <p className="text-sm font-semibold text-ink-secondary mt-1">
          <span className="text-primary font-bold">{item.org}</span>
          <span className="mx-1.5 text-ink-muted">·</span>
          <span>{item.location}</span>
        </p>

        <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed mt-3 max-w-[65ch]">
          {item.desc}
        </p>

        {/* Highlights toggle */}
        <div className="mt-4 pt-3.5 border-t border-border-subtle">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-foreground hover:text-primary transition-colors cursor-pointer py-1.5 min-h-[40px]"
            aria-expanded={expanded}
          >
            <span>Highlights</span>
            <m.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="inline-flex"
            >
              <ChevronDown size={14} strokeWidth={2.3} aria-hidden="true" />
            </m.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <m.div
                initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <ul className="space-y-2.5 pt-2.5 pb-1">
                  {item.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-ink-secondary"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-accent-emerald shrink-0 mt-0.5"
                        strokeWidth={2.1}
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </m.div>
  );
}

function CertificateModal({
  cert,
  onClose,
}: {
  cert: CertificateItem;
  onClose: () => void;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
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
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-black/82 backdrop-blur-md" aria-hidden="true" />
      <m.div
        ref={modalRef}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative z-10 w-full max-w-4xl rounded-2xl bg-surface border border-border-strong shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-border bg-surface-sunken">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 text-primary flex items-center justify-center shrink-0">
              <FileCheck2 size={16} aria-hidden="true" />
            </span>
            <div className="min-w-0 text-left">
              <h3
                id="certificate-modal-title"
                className="text-sm sm:text-base font-display font-bold text-foreground truncate"
              >
                {cert.title}
              </h3>
              <p className="font-mono text-[11px] font-medium text-ink-muted truncate">
                {cert.filename} · {cert.date}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs transition-colors"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Open PDF</span>
            </a>
            <a
              href={cert.fileUrl}
              download={cert.filename}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-surface text-foreground font-semibold text-xs hover:border-primary/60 transition-colors"
            >
              <Download size={13} aria-hidden="true" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg border border-border bg-surface text-ink-secondary hover:text-foreground flex items-center justify-center cursor-pointer"
              aria-label="Close certificate preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer + Mobile Fallback Banner */}
        <div className="flex-1 min-h-[60vh] bg-surface-sunken flex flex-col">
          <div className="sm:hidden px-4 py-2.5 bg-primary/10 border-b border-primary/25 flex items-center justify-between gap-2 text-xs text-foreground">
            <span>If inline preview doesn't load on mobile:</span>
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary underline shrink-0"
            >
              Tap to open PDF
            </a>
          </div>
          <iframe
            src={cert.fileUrl}
            title={cert.filename}
            className="w-full flex-1 min-h-[62vh] border-0 bg-white"
          />
        </div>
      </m.div>
    </div>
  );
}

interface ExperienceProps {
  onOpenResume?: () => void;
}

export function Experience({ onOpenResume }: ExperienceProps) {
  const spineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      const el = spineRef.current;
      const line = progressLineRef.current;
      if (!el || !line) return;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.75;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, rect.height)));
      line.style.transform = `scaleY(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reducedMotion]);

  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="04"
          eyebrow="Background"
          title="Education,"
          titleAccent="training & certificates"
          align="left"
          lead="Academic foundation in Software Engineering, intensive full-stack training, and verified certificates."
        />

        {/* Education & Training Timeline with scroll-drawn spine */}
        <div ref={spineRef} className="relative">
          {/* Static rail */}
          <div
            aria-hidden="true"
            className="absolute left-[21px] sm:left-[25px] top-4 bottom-4 w-px bg-border"
          />
          {/* Scroll-drawn progress spine */}
          {!reducedMotion && (
            <div
              ref={progressLineRef}
              aria-hidden="true"
              style={{ transform: "scaleY(0)" }}
              className="absolute left-[21px] sm:left-[25px] top-4 bottom-4 w-px bg-primary origin-top"
            />
          )}

          <div className="space-y-6 sm:space-y-8">
            {timeline.map((item, idx) => (
              <TimelineEntry
                key={item.title}
                item={item}
                index={idx}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>

        {/* Verified Certificates Archive */}
        <div className="mt-12 sm:mt-16 pt-10 border-t border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-accent-emerald/15 border border-accent-emerald/30 text-accent-emerald flex items-center justify-center">
                <ShieldCheck size={18} strokeWidth={2.1} aria-hidden="true" />
              </span>
              <div className="text-left">
                <p className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-accent-emerald">
                  Verified Certificates
                </p>
                <p className="text-xs sm:text-sm font-medium text-ink-muted">
                  Original certificate PDFs — view inline or open directly
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-surface border border-border font-mono text-[11px] font-bold text-foreground tabular-nums">
              {certificates.length} PDFs
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certificates.map((cert, idx) => (
              <m.div
                key={cert.filename}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-2xl p-5 sm:p-6 bg-surface border border-border shadow-[var(--shadow-card)] hover:border-primary/45 transition-colors flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0">
                      <FileCheck2 size={20} strokeWidth={2} aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      <span className="px-2 py-0.5 rounded-full bg-accent-emerald/12 border border-accent-emerald/30 font-mono text-[10px] font-bold uppercase text-accent-emerald">
                        PDF
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-sunken border border-border font-mono text-[11px] font-bold text-foreground">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-display font-bold text-foreground leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-primary mt-1">
                    {cert.program}
                  </p>
                  <p className="text-xs font-medium text-ink-muted mt-0.5">
                    {cert.credentialType}
                  </p>

                  <div className="mt-4 pt-3.5 border-t border-border-subtle space-y-1 text-xs font-medium text-ink-secondary">
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mr-1.5">
                        Issued by:
                      </span>
                      <span className="font-semibold text-foreground">{cert.issuer}</span>
                    </p>
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mr-1.5">
                        Recipient:
                      </span>
                      <span>{cert.recipient}</span>
                    </p>
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink-muted mr-1.5">
                        File:
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">{cert.filename}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-border-subtle flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-3.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-xs transition-colors cursor-pointer active:scale-[0.98]"
                  >
                    <Eye size={13} aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg border border-border bg-surface-sunken text-foreground font-semibold text-xs hover:border-primary/60 transition-colors"
                  >
                    <ExternalLink size={12} aria-hidden="true" />
                    <span>Open PDF</span>
                  </a>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 min-h-[40px] px-2 text-xs font-mono font-bold text-primary hover:underline"
                    >
                      <span>Verify</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </m.div>
            ))}
          </div>
        </div>

        {/* Resume CTA */}
        {onOpenResume && (
          <div className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <p className="flex items-center gap-2 text-sm font-medium text-ink-secondary">
              <FileText size={15} className="text-primary" aria-hidden="true" />
              <span>Need a printable copy?</span>
            </p>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 h-11 sm:h-10 px-4 rounded-xl border border-border-strong bg-surface text-foreground text-sm font-semibold hover:border-primary/60 hover:text-primary transition-colors cursor-pointer active:scale-[0.98]"
            >
              <FileText size={14} aria-hidden="true" />
              <span>View & Print CV</span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeCert && (
          <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
