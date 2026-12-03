import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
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
import { SectionGlow } from "./SectionGlow";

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
    filename: "Udacity certificate.pdf",
    fileUrl: udacityCertPdf,
    credentialType: "Verified Certificate Of Nanodegree Program Completion",
    program: "Programming Fundamentals",
    issuer: "Udacity (Part of Accenture)",
    recipient: "Yerosan Girma Tesema",
    date: "August 11, 2025",
    verifyUrl: "https://www.udacity.com/certificate/e/8db48284-61cc-11f0-b5f3-a3d9d500b06b",
  },
  {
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
  trigger,
  reducedMotion,
}: {
  item: TimelineItem;
  index: number;
  trigger: boolean;
  reducedMotion: boolean | null;
}) {
  const [expanded, setExpanded] = useState(index === 0);
  const Icon = kindMeta[item.kind].icon;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={trigger ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
      className="relative flex items-start gap-3.5 sm:gap-7 text-left"
    >
      {/* Bold Rounded-Square Node */}
      <div className="relative z-10 w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-indigo-600 text-white border-4 border-background shadow-md shadow-indigo-600/25 flex items-center justify-center shrink-0">
        <Icon size={20} className="sm:w-6 sm:h-6" strokeWidth={2.2} />
      </div>

      {/* Elevated High-Contrast Card */}
      <div className="flex-1 min-w-0 rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-surface border border-border shadow-sm hover:border-cyan-500/45 dark:hover:border-indigo-400/45 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-indigo-600 dark:text-indigo-400">
            {kindMeta[item.kind].label}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-raised border border-border font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
            {item.period}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold font-display text-slate-950 dark:text-white leading-snug">
          {item.title}
        </h3>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
          <span className="text-cyan-700 dark:text-cyan-400 font-bold">{item.org}</span>
          <span className="mx-1.5 text-slate-400 dark:text-slate-500">·</span>
          <span>{item.location}</span>
        </p>

        <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed mt-3 max-w-[64ch]">
          {item.desc}
        </p>

        {/* Highlights toggle */}
        <div className="mt-4 pt-3.5 border-t border-border-subtle">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-slate-100 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer py-1 min-h-[36px]"
            aria-expanded={expanded}
          >
            <span>Highlights</span>
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} className="inline-flex">
              <ChevronDown size={14} strokeWidth={2.4} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <ul className="space-y-2.5 pt-2.5 pb-1">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                      <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function CertificateModal({
  cert,
  onClose,
}: {
  cert: CertificateItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="relative z-10 w-full max-w-4xl rounded-2xl sm:rounded-3xl bg-surface border border-border shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-border bg-surface-raised">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <FileCheck2 size={16} />
            </span>
            <div className="min-w-0 text-left">
              <h3
                id="certificate-modal-title"
                className="text-sm sm:text-base font-extrabold font-display text-slate-950 dark:text-white truncate"
              >
                {cert.filename}
              </h3>
              <p className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate">
                {cert.program} · {cert.date}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold text-xs transition-colors"
            >
              <ExternalLink size={13} />
              <span>Open PDF</span>
            </a>
            <a
              href={cert.fileUrl}
              download={cert.filename}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-border bg-surface text-slate-900 dark:text-white font-semibold text-xs hover:border-cyan-500/60 transition-colors"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-lg border border-border bg-surface text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white flex items-center justify-center cursor-pointer"
              aria-label="Close certificate preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer + Mobile Fallback Banner */}
        <div className="flex-1 min-h-[60vh] bg-slate-900/95 flex flex-col">
          <div className="sm:hidden px-4 py-2.5 bg-indigo-600/15 border-b border-indigo-500/25 flex items-center justify-between gap-2 text-xs text-slate-200">
            <span>If inline preview doesn't load on mobile:</span>
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-cyan-300 underline shrink-0"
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
      </motion.div>
    </div>
  );
}

interface ExperienceProps {
  onOpenResume?: () => void;
}

export function Experience({ onOpenResume }: ExperienceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reducedMotion = useReducedMotion();
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section id="experience" ref={ref} className="py-12 sm:py-16 lg:py-24 relative overflow-hidden">
      <SectionGlow variant="emerald-tr" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          number="04"
          eyebrow="Background"
          title="Education,"
          titleAccent="training & certificates"
          align="left"
          lead="Academic foundation, intensive full-stack training, and verified program certificates."
        />

        {/* Education & Training Timeline */}
        <div className="relative">
          {/* Vertical spine */}
          <div className="absolute left-[21px] sm:left-[27px] top-3 bottom-3 w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-6 sm:space-y-8">
            {timeline.map((item, idx) => (
              <TimelineEntry
                key={item.title}
                item={item}
                index={idx}
                trigger={inView}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>

        {/* Verified Certificates integrated into Experience */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-border-subtle"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
                <ShieldCheck size={17} strokeWidth={2.2} />
              </span>
              <div className="text-left">
                <p className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-emerald-700 dark:text-emerald-400">
                  Verified Certificates
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                  Original certificate PDFs — view inline or open directly
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-surface border border-border font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
              {certificates.length} PDFs
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {certificates.map((cert, idx) => (
              <motion.div
                key={cert.filename}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.08 }}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                className="group rounded-2xl sm:rounded-3xl p-5 sm:p-6 bg-surface border border-border shadow-sm hover:border-cyan-500/50 dark:hover:border-cyan-400/45 transition-colors flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20 flex items-center justify-center shrink-0">
                      <FileCheck2 size={20} strokeWidth={2.2} />
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">
                        PDF
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-raised border border-border font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
                        {cert.date}
                      </span>
                    </div>
                  </div>

                  {/* Original filename preserved as displayed certificate name */}
                  <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-950 dark:text-white leading-snug break-words">
                    {cert.filename}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-400 mt-1">
                    {cert.program}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {cert.credentialType}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-border-subtle space-y-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1.5">
                        Issued by:
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white">{cert.issuer}</span>
                    </p>
                    <p>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1.5">
                        Recipient:
                      </span>
                      <span>{cert.recipient}</span>
                    </p>
                  </div>
                </div>

                {/* Actions — work cleanly on desktop & mobile */}
                <div className="mt-4 pt-3.5 border-t border-border-subtle flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center justify-center gap-1.5 h-9 min-h-[40px] sm:min-h-0 px-3.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold text-xs shadow-sm transition-colors cursor-pointer active:scale-[0.98]"
                  >
                    <Eye size={13} />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 h-9 min-h-[40px] sm:min-h-0 px-3 rounded-lg border border-border bg-surface-raised text-slate-900 dark:text-white font-semibold text-xs hover:border-cyan-500/60 dark:hover:border-cyan-400/50 transition-colors"
                  >
                    <ExternalLink size={12} />
                    <span>Open PDF</span>
                  </a>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline"
                    >
                      <span>Verify</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Resume CTA */}
        {onOpenResume && (
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <FileText size={15} className="text-cyan-700 dark:text-cyan-400" />
              Need a printable copy?
            </p>
            <button
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 h-10 min-h-[44px] sm:min-h-0 px-4 rounded-lg border border-border bg-surface text-slate-900 dark:text-white text-sm font-semibold hover:border-cyan-500/60 dark:hover:border-cyan-400/50 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <FileText size={14} />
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
