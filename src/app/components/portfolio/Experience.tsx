import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  GraduationCap,
  Award,
  FileCheck2,
  ExternalLink,
  Download,
  Eye,
  X,
  ShieldCheck,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { OptimizedPicture } from "./OptimizedPicture";
import { ImageReveal } from "./ImageReveal";
import { AnimatedCard } from "./AnimatedCard";
import { ResponsiveContainer } from "./ResponsiveContainer";
import { SlideUp, StaggerContainer, StaggerItem } from "./Reveal";
import { acquireModalLock } from "../../utils/modalLock";

import udacityCertPdf from "../../../certificate/Udacity certificate.pdf";
import wabiskillsCertPdf from "../../../certificate/wabiskills.pdf";
import udacityCertPreview from "../image/cert-udacity.jpg";
import wabiskillsCertPreview from "../image/cert-wabiskills.jpg";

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
  previewImage: string;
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
    period: "2023 – Present",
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
    previewImage: udacityCertPreview,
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
    previewImage: wabiskillsCertPreview,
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

function TimelineRow({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const Icon = kindMeta[item.kind].icon;

  return (
    <SlideUp delay={120 + Math.min(index, 2) * 110}>
      <article className="timeline-entry group relative pt-2 pb-9 lg:py-8 lg:px-4 lg:rounded-2xl lg:hover:bg-gradient-to-r lg:hover:from-primary/[0.05] lg:hover:to-transparent transition-colors duration-200 text-left">
        {/* Timeline milestone dot aligned to left rail */}
        <span
          aria-hidden="true"
          className="absolute -left-[25px] top-[15px] size-2.5 lg:-left-8 lg:top-[39px] lg:size-3.5 rounded-full bg-background border-2 border-accent-emerald motion-safe:group-hover:scale-125 group-hover:bg-accent-emerald transition-all duration-200 lg:shadow-[0_0_0_4px_var(--surface)]"
        />
        <div className="flex flex-col lg:flex-row lg:items-start gap-3 lg:gap-10">
          {/* Left Metadata Column — Period, Kind & Location */}
          <div className="lg:w-60 shrink-0 flex flex-wrap lg:flex-col items-center lg:items-start gap-x-4 gap-y-1 lg:gap-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="lg:size-7 lg:rounded-lg lg:border lg:border-accent-emerald/30 lg:bg-accent-emerald/10 text-accent-emerald flex items-center justify-center shrink-0 transition-transform duration-200 motion-safe:group-hover:scale-105">
                <Icon size={14} className="max-lg:size-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-mono text-base lg:text-xs font-semibold lg:font-bold lg:tracking-[0.12em] lg:uppercase text-accent-emerald tabular-nums">
                {item.period}
              </span>
            </div>
            <p className="font-mono text-sm lg:text-xs font-medium text-ink-secondary lg:pl-9">
              {kindMeta[item.kind].label} · {item.location}
            </p>
          </div>

          {/* Right Detail Column — Title, Organization, Description & Bullet Highlights */}
          <div className="flex-1 min-w-0">
            <h3 className="text-[clamp(1.25rem,5.6vw,1.375rem)] lg:text-[22px] font-display font-bold tracking-tight text-foreground leading-[1.25] transition-transform duration-200 motion-safe:lg:group-hover:translate-x-1">
              {item.title}{" "}
              <span className="max-lg:block max-lg:mt-1.5 max-lg:font-sans max-lg:text-[17px] max-lg:font-medium max-lg:tracking-normal text-primary lg:font-bold">
                <span className="hidden lg:inline text-ink-muted font-normal">· </span>
                {item.org}
              </span>
            </h3>

            <SlideUp as="p" delay={120} className="mobile-prose lg:text-[15.5px] text-ink-secondary lg:leading-[1.68] mt-3 lg:mt-2.5 max-w-[65ch]">
              {item.desc}
            </SlideUp>

            <ul className="mt-4 space-y-3 lg:space-y-2">
              {item.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 sm:gap-3 text-base lg:text-[15px] text-ink-secondary leading-relaxed lg:leading-[1.65]"
                >
                  <span
                    aria-hidden="true"
                    className="size-1 lg:size-1.5 rounded-full max-lg:bg-accent-emerald lg:border lg:border-accent-emerald mt-2.5 lg:mt-2 shrink-0"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </SlideUp>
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
    const releaseLock = acquireModalLock();
    closeBtnRef.current?.focus({ preventScroll: true });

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
      releaseLock();
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-6"
      data-lenis-prevent
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-black/85" aria-hidden="true" />
      <m.div
        ref={modalRef}
        initial={reducedMotion ? false : { y: 8 }}
        animate={{ y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-4xl rounded-2xl bg-surface border border-border-strong shadow-2xl overflow-y-auto overscroll-contain lg:flex lg:flex-col max-h-[94dvh] lg:max-h-[92dvh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-6 py-3 border-b border-border bg-surface-sunken shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-12 sm:pr-0">
            <span className="hidden sm:flex w-8 h-8 rounded-lg bg-accent-emerald/15 border border-accent-emerald/25 text-accent-emerald items-center justify-center shrink-0">
              <FileCheck2 size={16} aria-hidden="true" />
            </span>
            <div className="min-w-0 text-left">
              <h3
                id="certificate-modal-title"
                className="text-base font-display font-bold text-foreground leading-[1.25] break-words"
              >
                {cert.title}
              </h3>
              <p className="font-mono text-sm lg:text-xs font-medium text-ink-secondary mt-1">
                {cert.filename} · {cert.date}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-11 lg:min-h-9 px-2 sm:px-3.5 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold text-sm lg:text-xs transition duration-200 motion-safe:active:scale-[0.98]"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Open PDF</span>
            </a>
            <a
              href={cert.fileUrl}
              download={cert.filename}
              className="inline-flex items-center justify-center gap-1.5 min-h-11 lg:min-h-9 px-2 sm:px-3.5 rounded-full border border-border bg-surface text-foreground font-semibold text-sm lg:text-xs hover:border-primary/60 transition duration-200 motion-safe:active:scale-[0.98]"
              aria-label={`Download ${cert.filename}`}
            >
              <Download size={13} aria-hidden="true" />
              <span>Download</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="absolute top-2.5 right-3 sm:static w-11 h-11 lg:w-9 lg:h-9 rounded-full border border-border bg-surface text-ink-secondary hover:text-foreground flex items-center justify-center cursor-pointer transition duration-200 motion-safe:active:scale-95"
              aria-label="Close certificate preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="px-3.5 sm:px-6 py-2.5 border-b border-border bg-surface flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-x-4 gap-y-1 text-sm lg:text-xs text-ink-secondary text-left shrink-0">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-0.5">
            <span>
              <strong className="text-foreground font-semibold">Issued by:</strong> {cert.issuer}
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-ink-muted">·</span>
            <span>
              <strong className="text-foreground font-semibold">Recipient:</strong> {cert.recipient}
            </span>
          </div>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono font-bold text-primary hover:underline shrink-0 min-h-11 lg:min-h-0"
            >
              <span>Verify online</span>
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex-1 bg-surface-sunken lg:overflow-y-auto p-2 sm:p-6 flex items-start justify-center">
          <div className="w-full max-w-3xl rounded-xl overflow-hidden border border-border shadow-lg bg-white">
            <OptimizedPicture
              src={cert.previewImage}
              alt={`${cert.title} — ${cert.recipient}`}
              sizes="(max-width: 768px) 100vw, 860px"
              loading="eager"
              decoding="sync"
              className="w-full h-auto block select-none"
            />
          </div>
        </div>
      </m.div>
    </div>,
    document.body
  );
}

export function Experience() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section id="experience" className="relative">
      <ResponsiveContainer>
        <SectionHeader
          index="04"
          eyebrow="Background"
          title="Education &"
          titleAccent="training"
          align="left"
          accentTone="emerald"
          lead="Academic foundation in Software Engineering, intensive full-stack training, and verified certificates."
        />

        {/* Continuous Vertical Milestone Timeline Rail */}
        <div className="milestone-rail relative max-lg:ml-1 pl-5 lg:pl-6 border-l lg:border-l-2 border-accent-emerald/35">
          {timeline.map((item, idx) => (
            <TimelineRow key={item.title} item={item} index={idx} />
          ))}
        </div>

        {/* Verified Certificates Archive */}
        <div className="mt-6 lg:mt-12 pt-8 sm:pt-10 border-t border-border">
          <SlideUp className="flex flex-wrap items-center justify-between gap-2 lg:gap-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-accent-emerald/12 border border-accent-emerald/30 text-accent-emerald hidden lg:flex items-center justify-center shrink-0">
                <ShieldCheck size={17} strokeWidth={2.1} aria-hidden="true" />
              </span>
              <div className="text-left">
                <p className="max-lg:font-display text-[22px] lg:font-mono lg:text-xs font-bold lg:tracking-[0.16em] lg:uppercase text-accent-emerald">
                  Verified Certificates
                </p>
                <p className="max-lg:mt-1 text-base lg:text-sm lg:font-medium text-ink-secondary">
                  Original certificate PDFs — preview inline or open directly
                </p>
              </div>
            </div>
            <span className="lg:px-3 lg:py-1 lg:rounded-full lg:bg-surface-sunken lg:border lg:border-border font-mono text-sm lg:text-xs font-semibold text-ink-muted lg:text-foreground tabular-nums">
              {certificates.length} PDFs
            </span>
          </SlideUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {certificates.map((cert) => (
              <StaggerItem key={cert.filename} className="h-full">
                <AnimatedCard className="group @container overflow-hidden h-full p-4 sm:p-6 lg:p-7 max-lg:border-l max-lg:border-border max-lg:shadow-none flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center lg:justify-between gap-2 mb-4">
                      <div className="lg:size-10 lg:rounded-xl lg:bg-accent-emerald/10 lg:border lg:border-accent-emerald/25 text-accent-emerald flex items-center justify-center shrink-0 transition-transform duration-200 motion-safe:group-hover:scale-105">
                        <FileCheck2 size={18} strokeWidth={2} aria-hidden="true" />
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap max-lg:flex-1 justify-between lg:justify-end">
                        <span className="lg:px-2 lg:py-0.5 lg:rounded-full lg:bg-accent-emerald/12 lg:border lg:border-accent-emerald/30 font-mono text-sm lg:text-[11px] font-bold uppercase text-accent-emerald">
                          PDF
                        </span>
                        <span className="lg:px-2 lg:py-0.5 lg:rounded-full lg:bg-surface lg:border lg:border-border font-mono text-sm lg:text-[11px] font-semibold text-foreground">
                          {cert.date}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="block w-full mb-4 rounded-xl overflow-hidden border border-border bg-surface-sunken cursor-pointer group/preview focus-visible:outline-offset-[-2px]"
                      aria-label={`Preview ${cert.title}`}
                      aria-haspopup="dialog"
                    >
                      <ImageReveal>
                        <OptimizedPicture
                          src={cert.previewImage}
                          alt={`${cert.title} certificate preview`}
                          sizes="(max-width: 767px) 100vw, 45vw"
                          loading="lazy"
                          className="block w-full h-auto transition-transform duration-200 motion-safe:lg:group-hover/preview:scale-[1.02]"
                        />
                      </ImageReveal>
                    </button>

                    <h3 className="text-[clamp(1.125rem,5.2vw,1.25rem)] font-display font-bold tracking-tight text-foreground leading-[1.25] group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-base lg:text-sm font-semibold text-primary mt-2 lg:mt-1">
                      {cert.program}
                    </p>
                    <p className="text-[15px] lg:text-sm lg:font-medium text-ink-secondary mt-0.5">
                      {cert.credentialType}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-border-subtle space-y-1.5 text-sm font-medium text-ink-secondary">
                      <p>
                        <span className="font-mono text-sm lg:text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1.5">
                          Issued by:
                        </span>
                        <span className="font-semibold text-foreground">{cert.issuer}</span>
                      </p>
                      <p>
                        <span className="font-mono text-sm lg:text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1.5">
                          Recipient:
                        </span>
                        <span>{cert.recipient}</span>
                      </p>
                      <p>
                        <span className="font-mono text-sm lg:text-xs font-semibold uppercase tracking-wider text-ink-muted mr-1.5">
                          File:
                        </span>
                        <span className="font-mono text-sm lg:text-xs text-ink-secondary">
                          {cert.filename}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border-subtle grid grid-cols-2 @sm:flex @sm:flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      aria-haspopup="dialog"
                      className="col-span-full inline-flex items-center justify-center gap-1.5 min-h-11 lg:min-h-[38px] px-4 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold text-sm transition duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] cursor-pointer"
                    >
                      <Eye size={14} aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="last:col-span-full inline-flex items-center justify-center gap-1.5 min-h-11 lg:min-h-[38px] px-2 @sm:px-3.5 rounded-full border border-border bg-surface text-foreground font-semibold text-sm hover:border-primary/60 hover:text-primary motion-safe:active:scale-[0.98] transition duration-200"
                    >
                      <ExternalLink size={13} aria-hidden="true" />
                      <span>Open PDF</span>
                    </a>

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="@sm:ml-auto inline-flex items-center justify-center gap-1 min-h-11 lg:min-h-[38px] px-2 text-sm font-mono font-bold text-primary hover:underline"
                      >
                        <span>Verify</span>
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <i className="process-line" aria-hidden="true" />
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ResponsiveContainer>

      <AnimatePresence>
        {activeCert && (
          <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
