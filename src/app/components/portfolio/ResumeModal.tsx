import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { acquireModalLock } from "../../utils/modalLock";
import {
  X,
  Printer,
  ExternalLink,
  Mail,
  MapPin,
  Code2,
  Database,
  Wrench,
  Globe,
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
    const releaseLock = acquireModalLock();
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
      releaseLock();
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <LazyMotion features={domAnimation}>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
          aria-hidden="true"
        />

        <m.div
          ref={modalRef}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl bg-surface border border-border-strong rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[100dvh] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Action Bar (No-Print) */}
          <div className="no-print flex items-center justify-between gap-2 px-3.5 sm:px-6 py-3 bg-surface-sunken border-b border-border shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-accent-emerald shrink-0" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink-secondary truncate">
                Curriculum Vitae
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-full bg-[#c2410c] hover:bg-[#9a3412] text-white text-xs font-bold transition-colors cursor-pointer"
                title="Print or Save as PDF"
              >
                <Printer size={13} aria-hidden="true" />
                <span className="sm:hidden">Print / PDF</span>
                <span className="hidden sm:inline">Print / Save PDF</span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-border bg-surface text-ink-secondary hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close CV modal"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Printable CV Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-10 text-foreground font-sans leading-relaxed space-y-6 sm:space-y-7 text-left min-h-0">
            {/* Top Identity */}
            <div className="border-b border-border pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 id="resume-modal-title" className="text-3xl sm:text-4xl font-display font-bold text-foreground">
                  Yerosan Girma
                </h1>
                <p className="text-base sm:text-lg font-semibold text-primary mt-1">
                  4th-Year Software Engineering Student · Full-Stack Developer
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs sm:text-sm text-ink-secondary">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} aria-hidden="true" /> Ethiopia
                  </span>
                  <span className="flex items-center gap-1">
                    <Mail size={13} aria-hidden="true" /> yerosang463@gmail.com
                  </span>
                  <span className="flex items-center gap-1">
                    <Globe size={13} aria-hidden="true" /> yerosan-girma-3599.vercel.app
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-2">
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

                {/* Print-only links */}
                <div className="hidden print:flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-secondary">
                  <span>github.com/Yerosan-Girma</span>
                  <span>linkedin.com/in/yerosan-girma-30005b37a</span>
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-secondary mb-2">
                // Professional Summary
              </h2>
              <p className="text-[15px] sm:text-base text-ink-secondary leading-relaxed">
                4th-year Software Engineering student at Haramaya University with a focus on full-stack web development. Experience building production-ready applications with React, TypeScript, Node.js, Express, PostgreSQL, MongoDB, and real-time communication technologies. Demonstrated ability to ship complete products including multi-tenant platforms, real-time collaboration tools, and domain-specific marketplaces. Committed to clean architecture, user-centered design, and continuous learning.
              </p>
            </div>

            {/* Technical Skills */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-secondary mb-3">
                // Technical Skills
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-[13.5px] sm:text-sm">
                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Code2 size={14} className="text-primary" aria-hidden="true" />
                    Frontend
                  </div>
                  <p className="text-ink-secondary">
                    React.js, TypeScript, JavaScript (ES6+), Vite, Tailwind CSS, HTML5, CSS3, Motion (Framer Motion), Responsive UI
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Code2 size={14} className="text-accent-emerald" aria-hidden="true" />
                    Backend
                  </div>
                  <p className="text-ink-secondary">
                    Node.js, Express.js, RESTful APIs, WebSockets, Socket.IO, JWT Authentication, OAuth 2.0, MVC Architecture
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Database size={14} className="text-accent-warm" aria-hidden="true" />
                    Databases & ORM
                  </div>
                  <p className="text-ink-secondary">
                    PostgreSQL, Prisma ORM, MongoDB, Mongoose, MySQL, Sequelize, Schema Design, Query Optimization
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-surface-sunken border border-border">
                  <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
                    <Wrench size={14} className="text-primary" aria-hidden="true" />
                    Tools & Deployment
                  </div>
                  <p className="text-ink-secondary">
                    Git, GitHub, Postman, Docker, Vercel, Render, CI/CD, Stripe Payments, PDF Generation
                  </p>
                </div>
              </div>
            </div>

            {/* Work Experience */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-secondary mb-3">
                // Work Experience
              </h2>
              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      Full-Stack Developer
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2023 – Present</span>
                  </div>
                  <p className="text-ink-secondary font-medium mt-0.5">Freelance / Independent Projects</p>
                  <ul className="mt-2 space-y-1.5 text-ink-secondary list-disc list-inside">
                    <li>Developed 7+ full-stack web applications across real estate, e-commerce, education, fintech, and collaboration domains</li>
                    <li>Implemented real-time features using Socket.IO for chat, presence tracking, and live collaboration</li>
                    <li>Integrated payment processing with Stripe for e-commerce platforms</li>
                    <li>Deployed applications to Vercel and Render with CI/CD workflows</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Selected Projects */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-secondary mb-3">
                // Selected Projects
              </h2>
              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      TeamFlow — Project Management & Collaboration Platform
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2026</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono mt-0.5">
                    React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Socket.IO, Tailwind CSS
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Multi-tenant collaboration platform with real-time Kanban boards, role-based permissions, milestone calendars, and live activity streams using Socket.IO broadcasts and rotating JWT refresh tokens.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      Kiray Bet (ኪራይ ቤት) — Home Rental Marketplace
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono mt-0.5">
                    React, TypeScript, Node.js, Express, MongoDB, WebSockets, Tailwind CSS
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Ethiopian home rental marketplace connecting tenants, property owners, and brokers with map search, role-based dashboards, real-time messaging, and digital lease workflows.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      WabiSeminar Live — Real-Time Seminar Platform
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono mt-0.5">
                    React, Vite, Socket.IO, Node.js, Express, MySQL, Sequelize, JWT, Google OAuth
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Browser-based seminar platform with audio/video calls, room-based text chat, participant presence tracking, and OAuth authentication secured via JWT and Passport.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      Digital Equb (ዲጂታል እቁብ) — Rotational Savings Platform
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono mt-0.5">
                    JavaScript, HTML5, CSS3, Node.js, Express, MongoDB
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Web application for managing Ethiopian rotating savings groups with contribution ledgers, round schedules, payout tracking, and coordinator workspaces.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      E-Learning Platform — Course & Certification Management
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono mt-0.5">
                    React, Node.js, Express, PostgreSQL, JavaScript, HTML/CSS
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Online education system with structured lesson flows, interactive quizzes with automated scoring, digital resource libraries, and PDF certificate generation upon completion.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="font-bold text-foreground">
                      Future Cafe — Restaurant & Reservation Portal
                    </h3>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2024</span>
                  </div>
                  <p className="text-xs text-ink-muted font-mono mt-0.5">
                    React, JavaScript, Tailwind CSS, HTML5, Responsive UI
                  </p>
                  <p className="text-ink-secondary mt-1">
                    Hospitality portal with categorized food/beverage menus, dietary indicators, table reservation engine, and location details.
                  </p>
                </div>
              </div>
            </div>

            {/* Education & Certifications */}
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-ink-secondary mb-3">
                // Education & Certifications
              </h2>
              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-semibold text-foreground">
                    <span>B.Sc. in Software Engineering — Haramaya University</span>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2023 – Present</span>
                  </div>
                  <p className="text-ink-secondary text-xs mt-0.5">
                    Curriculum focus: Data Structures, Algorithms, Software Architecture, Database Systems, Computer Networks.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-semibold text-foreground">
                    <span>Programming Fundamentals Nanodegree — Udacity</span>
                    <span className="font-mono text-xs text-ink-muted shrink-0">August 11, 2025</span>
                  </div>
                  <p className="text-ink-secondary text-xs mt-0.5">
                    Verified Certificate of Nanodegree Program Completion (Udacity certificate.pdf).
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-semibold text-foreground">
                    <span>Full-Stack Development Program — Wabiskills</span>
                    <span className="font-mono text-xs text-ink-muted shrink-0">May, 2026</span>
                  </div>
                  <p className="text-ink-secondary text-xs mt-0.5">
                    Certificate of Achievement — 6-month training program in Full-Stack Development (wabiskills.pdf).
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-semibold text-foreground">
                    <span>The Complete Web Developer Bootcamp — Udemy</span>
                    <span className="font-mono text-xs text-ink-muted shrink-0">2023</span>
                  </div>
                  <p className="text-ink-secondary text-xs mt-0.5">
                    Comprehensive full-stack foundations, asynchronous programming, modern component lifecycles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </m.div>
      </div>
    </LazyMotion>,
    document.body
  );
}
