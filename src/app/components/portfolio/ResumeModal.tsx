import { useEffect, useRef } from "react";
import { LazyMotion, domAnimation, m, AnimatePresence, useReducedMotion } from "motion/react";
import {
  X,
  Printer,
  ExternalLink,
  Mail,
  MapPin,
  Code2,
  Database,
  Wrench,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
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

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            aria-hidden="true"
          />

          <m.div
          ref={modalRef}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className="relative w-full max-w-4xl bg-surface border border-border-strong rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92dvh] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Action Bar (No-Print) */}
          <div className="no-print flex items-center justify-between px-4 sm:px-6 py-3 bg-surface-sunken border-b border-border shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-emerald" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                Curriculum Vitae
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 h-10 sm:h-9 px-3.5 rounded-lg bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-bold transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer size={13} aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg border border-border bg-surface text-ink-secondary hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close CV modal"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Printable CV Content */}
          <div className="overflow-y-auto p-5 sm:p-10 text-foreground font-sans leading-relaxed space-y-7 text-left">
            {/* Top Identity */}
            <div className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 id="resume-modal-title" className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                  Yerosan Girma
                </h1>
                <p className="text-base sm:text-lg font-semibold text-primary mt-1">
                  Software Engineering Student · Full-Stack Developer
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs sm:text-sm text-ink-muted">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} aria-hidden="true" /> Addis Ababa, Ethiopia
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail size={13} aria-hidden="true" /> yerosang463@gmail.com
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 no-print">
                <a
                  href="https://github.com/Yerosan-Girma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-surface-sunken border border-border text-xs font-mono font-medium hover:text-primary hover:border-primary/50 flex items-center gap-1 transition-colors"
                >
                  <span>github.com/Yerosan-Girma</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/yerosan-girma-30005b37a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-surface-sunken border border-border text-xs font-mono font-medium hover:text-primary hover:border-primary/50 flex items-center gap-1 transition-colors"
                >
                  <span>linkedin.com/in/yerosan-girma</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-muted mb-2">
                // Professional Summary
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Software Engineering student at Haramaya University focused on full-stack web development. Builds responsive interfaces with React and TypeScript, APIs with Node.js and Express, and data-backed applications with PostgreSQL, MongoDB, and MySQL. Current projects explore authentication, real-time features, and practical product workflows.
              </p>
            </div>

            {/* Core Competencies */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-muted mb-3">
                // Technical Competencies
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Code2 size={14} className="text-primary" aria-hidden="true" />
                    Frontend Engineering
                  </div>
                  <p className="text-ink-secondary">
                    React.js, TypeScript, JavaScript (ES6+), Tailwind CSS, Bootstrap, HTML5, CSS3, Motion
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Code2 size={14} className="text-accent-emerald" aria-hidden="true" />
                    Backend Development
                  </div>
                  <p className="text-ink-secondary">
                    Node.js, Express.js, RESTful APIs, WebSockets, JWT Authentication, MVC Architecture
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Database size={14} className="text-accent-warm" aria-hidden="true" />
                    Databases & Data Modeling
                  </div>
                  <p className="text-ink-secondary">
                    PostgreSQL, MongoDB (Mongoose), MySQL, Schema Normalization, Query Indexing
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Wrench size={14} className="text-primary" aria-hidden="true" />
                    DevOps, Tools & Workflows
                  </div>
                  <p className="text-ink-secondary">
                    Git, GitHub, Postman, Docker, Vercel, Render, CI/CD, Responsive UI Design
                  </p>
                </div>
              </div>
            </div>

            {/* Selected Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-muted mb-3">
                // Selected Projects
              </h2>
              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-foreground">
                      Kiray Bet (ኪራይ ቤት) — Home Rental Marketplace
                    </h3>
                    <span className="font-mono text-xs text-ink-muted">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono">
                    React, TypeScript, Node.js, Express, MongoDB, WebSockets, Tailwind CSS
                  </p>
                  <p className="text-ink-secondary mt-1">
                    A home rental marketplace connecting tenants, property owners, and brokers with map search, role-based dashboards, and chat.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-foreground">
                      E-Learning Platform — Course & Certification Management
                    </h3>
                    <span className="font-mono text-xs text-ink-muted">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono">
                    React, Node.js, Express, PostgreSQL, HTML/CSS
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Online education system with lesson progression, interactive quizzes, digital libraries, and automated completion certificate generation.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-foreground">
                      MarketHub — Multi-Vendor E-Commerce Platform
                    </h3>
                    <span className="font-mono text-xs text-ink-muted">2023</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono">
                    React, Node.js, Express, MongoDB, Stripe
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Multi-storefront marketplace with vendor dashboards, product catalog filters, and Stripe checkout integration.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-foreground">
                      TeamFlow — Team Collaboration Platform
                    </h3>
                    <span className="font-mono text-xs text-ink-muted">2026</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono">
                    React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Socket.IO
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Team workspaces with Kanban boards, role-based permissions, and real-time updates.
                  </p>
                </div>
              </div>
            </div>

            {/* Education & Certifications */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-muted mb-3">
                // Education & Certifications
              </h2>
              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <div className="flex items-center justify-between font-semibold text-foreground">
                    <span>B.Sc. in Software Engineering — Haramaya University</span>
                    <span className="font-mono text-xs text-ink-muted">2021 – Present</span>
                  </div>
                  <p className="text-ink-secondary text-xs">
                    Curriculum focus: Data Structures, Algorithms, Software Architecture, Database Systems, Computer Networks.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between font-semibold text-foreground">
                    <span>Udacity certificate.pdf — Programming Fundamentals (Udacity)</span>
                    <span className="font-mono text-xs text-ink-muted">August 11, 2025</span>
                  </div>
                  <p className="text-ink-secondary text-xs">
                    Verified Certificate Of Nanodegree Program Completion.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between font-semibold text-foreground">
                    <span>wabiskills.pdf — Full-Stack Development (Wabiskills)</span>
                    <span className="font-mono text-xs text-ink-muted">May, 2026</span>
                  </div>
                  <p className="text-ink-secondary text-xs">
                    Certificate of Achievement — 6-month training program in Full-Stack Development (Yomtech Global's Educational Platform).
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between font-semibold text-foreground">
                    <span>The Complete Web Developer Bootcamp — Udemy</span>
                    <span className="font-mono text-xs text-ink-muted">2023</span>
                  </div>
                  <p className="text-ink-secondary text-xs">
                    Comprehensive full-stack foundations, asynchronous programming, modern component lifecycles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </div>
      </AnimatePresence>
    </LazyMotion>
  );
}
