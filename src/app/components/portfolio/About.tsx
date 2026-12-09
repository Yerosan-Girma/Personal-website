import { Fragment, useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import {
  Code2,
  Server,
  Database,
  Lightbulb,
  ArrowUpRight,
  ChevronRight,
  ChevronDown,
  FolderGit2,
  Layers,
  Award,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { projects } from "../../data/projects";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    desc: "Building responsive, accessible layouts with predictable state, keyboard navigation, and fast initial page loads across devices.",
    tags: ["Responsive UI", "Accessibility", "Fast Paint"],
    badgeBg: "bg-primary text-primary-foreground",
    accentBar: "from-primary via-accent-cyan to-primary",
    activeRing:
      "border-primary/85 ring-1 ring-primary/35 shadow-[0_16px_38px_-12px_color-mix(in_oklch,var(--primary)_52%,transparent)]",
    spotlightRgba: "color-mix(in oklch, var(--primary) 16%, transparent)",
    connectorDot: "bg-primary",
    accentText: "text-primary",
    accentHex: "var(--primary)",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Designing clear REST endpoints, role-based access control, validation layers, and live WebSocket channels that handle edge cases cleanly.",
    tags: ["REST Endpoints", "Auth & RBAC", "WebSockets"],
    badgeBg: "bg-accent-emerald text-primary-foreground",
    accentBar: "from-accent-emerald via-primary to-accent-emerald",
    activeRing:
      "border-accent-emerald/85 ring-1 ring-accent-emerald/35 shadow-[0_16px_38px_-12px_color-mix(in_oklch,var(--accent-emerald)_52%,transparent)]",
    spotlightRgba: "color-mix(in oklch, var(--accent-emerald) 16%, transparent)",
    connectorDot: "bg-accent-emerald",
    accentText: "text-accent-emerald",
    accentHex: "var(--accent-emerald)",
  },
  {
    icon: Database,
    title: "Database Modeling",
    desc: "Structuring normalized schemas, indexed queries, and safe migrations so application state stays consistent under real usage.",
    tags: ["Schema Design", "Indexing", "Migrations"],
    badgeBg: "bg-accent-warm text-primary-foreground",
    accentBar: "from-accent-warm via-primary to-accent-warm",
    activeRing:
      "border-accent-warm/85 ring-1 ring-accent-warm/35 shadow-[0_16px_38px_-12px_color-mix(in_oklch,var(--accent-warm)_52%,transparent)]",
    spotlightRgba: "color-mix(in oklch, var(--accent-warm) 16%, transparent)",
    connectorDot: "bg-accent-warm",
    accentText: "text-accent-warm",
    accentHex: "var(--accent-warm)",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Scoping practical workflows from problem statement to deployment, prioritizing clarity, speed, and maintainability over unnecessary complexity.",
    tags: ["Clear Scope", "Maintainability", "Shipped Value"],
    badgeBg: "bg-primary text-primary-foreground",
    accentBar: "from-primary via-accent-emerald to-accent-warm",
    activeRing:
      "border-primary/85 ring-1 ring-primary/35 shadow-[0_16px_38px_-12px_color-mix(in_oklch,var(--primary)_52%,transparent)]",
    spotlightRgba: "color-mix(in oklch, var(--primary) 16%, transparent)",
    connectorDot: "bg-primary",
    accentText: "text-primary",
    accentHex: "var(--primary)",
  },
];

const bioParagraphs = [
  <>
    I&apos;m a Software Engineering student completing my{" "}
    <strong className="font-semibold text-foreground">B.Sc. in Software Engineering</strong> at{" "}
    <strong className="font-semibold text-primary sm:whitespace-nowrap">
      Haramaya University
    </strong>
    , Ethiopia, based in{" "}
    <strong className="font-semibold text-foreground">Addis Ababa</strong>. My path into
    engineering began with genuine curiosity about how the digital products people rely on every
    day are designed and built beneath the surface.
  </>,
  <>
    I build full-stack products with{" "}
    <strong className="font-semibold text-foreground">React and TypeScript</strong> on the
    frontend,{" "}
    <strong className="font-semibold text-primary">Node.js and Express</strong> for REST APIs and
    real-time WebSocket workflows, and{" "}
    <strong className="font-semibold text-foreground">PostgreSQL and MongoDB</strong> for reliable
    data modeling across applications like{" "}
    <strong className="font-semibold text-foreground">TeamFlow</strong>,{" "}
    <strong className="font-semibold text-foreground">Kiray Bet</strong>, and{" "}
    <strong className="font-semibold text-foreground">Digital Equb</strong>.
  </>,
  <>
    Between builds, I study software architecture, refine existing systems for clarity and
    performance, and turn practical everyday problems into dependable software. I&apos;m currently
    open to{" "}
    <strong className="font-semibold text-primary">full-stack engineering roles</strong>,
    internships, and collaborative projects.
  </>,
];

const STEP_DURATION_MS = 2300;

export function About() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardsInView = useInView(cardsRef, { once: false, amount: 0.05 });
  const cardsEntered = useInView(cardsRef, { once: true, amount: 0.05 });
  const reducedMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pointer, setPointer] = useState<{ idx: number; x: number; y: number } | null>(null);

  // Continuous step-by-step flow from card 1 -> 2 -> 3 -> 4 -> 1 whenever cards are on screen
  useEffect(() => {
    if (!cardsInView || paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % pillars.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [cardsInView, paused, reducedMotion]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Who I am &"
          titleAccent="how I work"
          align="left"
        />

        {/* Editorial bio prose (no cards) + action & compact icon pills */}
        <div className="mb-14 sm:mb-16 pb-12 sm:pb-14 border-b border-border-subtle text-left">
          <m.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="max-w-[66ch] space-y-5 sm:space-y-6 sm:border-l-2 sm:border-primary/35 sm:pl-7"
          >
            {bioParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="font-sans text-[15.5px] sm:text-[18px] font-normal text-ink-secondary leading-[1.8]"
              >
                {paragraph}
              </p>
            ))}
          </m.div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mt-8 sm:mt-10">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-all cursor-pointer active:scale-[0.98] shadow-[0_10px_28px_-8px_color-mix(in_oklch,var(--primary)_45%,transparent)]"
              >
                <span>See my projects</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border-strong bg-surface hover:bg-surface-raised/60 hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm transition-colors cursor-pointer active:scale-[0.98]"
              >
                Get in touch
              </button>
            </div>

            {/* Compact icon-only summary pills */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                {
                  icon: FolderGit2,
                  value: projects.length,
                  label: "Projects",
                  iconClass: "text-primary",
                  onClick: () => scrollTo("projects"),
                },
                {
                  icon: Layers,
                  value: pillars.length,
                  label: "Pillars",
                  iconClass: "text-accent-emerald",
                  onClick: () => setActiveIdx((prev) => (prev + 1) % pillars.length),
                },
                {
                  icon: Award,
                  value: 2,
                  label: "Certs",
                  iconClass: "text-accent-warm",
                  onClick: () => scrollTo("experience"),
                },
              ].map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={stat.onClick}
                    title={`Jump to ${stat.label}`}
                    className="group inline-flex items-center gap-2 h-10 px-3 rounded-xl border border-border bg-surface hover:border-primary/50 text-xs font-mono transition-colors cursor-pointer"
                  >
                    <StatIcon size={14} className={`${stat.iconClass} shrink-0`} aria-hidden="true" />
                    <span className="font-bold text-foreground tabular-nums">{stat.value}</span>
                    <span className="text-ink-muted group-hover:text-foreground transition-colors">
                      {stat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom showcase: 4 separate cards with continuous visible flow between each card */}
        <div className="w-full text-left">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                {!reducedMotion && (
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              <p className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-primary">
                What I focus on
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border font-mono text-[11px] font-semibold text-ink-muted">
              <span className="text-foreground tabular-nums">
                0{activeIdx + 1} / 0{pillars.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className={pillars[activeIdx].accentText}>{pillars[activeIdx].title}</span>
            </div>
          </div>

          {/* Visible Continuous Flow Conduit Rail above the cards */}
          <div className="relative mb-5 px-1" aria-hidden="true">
            <div className="relative h-1.5 rounded-full bg-surface-raised border border-border overflow-hidden">
              {/* Continuous streaming energy wave moving left-to-right non-stop */}
              {!reducedMotion && cardsInView && (
                <m.div
                  animate={{ x: ["-35%", "135%"] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 w-1/3 rounded-full bg-gradient-to-r from-transparent via-primary to-accent-emerald opacity-90"
                />
              )}

              {/* Active milestone glow segment */}
              <m.div
                animate={{
                  left: `${(activeIdx / pillars.length) * 100}%`,
                  width: `${100 / pillars.length}%`,
                }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 260, damping: 26 }
                }
                className="absolute inset-y-0 rounded-full bg-gradient-to-r from-primary via-accent-emerald to-accent-warm opacity-65"
              />
            </div>

            {/* 4 aligned step dots */}
            <div className="grid grid-cols-4 gap-3 sm:gap-5 lg:gap-8 -mt-2.5 relative z-10">
              {pillars.map((p, i) => {
                const isActive = activeIdx === i;
                return (
                  <div key={p.title} className="flex justify-center">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? `${p.connectorDot} border-background scale-110 shadow-[0_0_14px_var(--primary)]`
                          : "bg-surface border-border-strong"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Cards + Visible Animated Connectors between each card */}
          <div
            ref={cardsRef}
            className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-y-2 sm:gap-4 lg:gap-0"
          >
            {pillars.map((p, i) => {
              const Icon = p.icon;
              const isActive = activeIdx === i;
              const hasPointer = pointer?.idx === i;
              const isFlowingLink = activeIdx === i || (activeIdx + 1) % pillars.length === i + 1;

              return (
                <Fragment key={p.title}>
                  <m.div
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onMouseEnter={() => {
                      setPaused(true);
                      setActiveIdx(i);
                    }}
                    onMouseLeave={() => {
                      setPaused(false);
                      setPointer(null);
                    }}
                    onFocus={() => {
                      setPaused(true);
                      setActiveIdx(i);
                    }}
                    onBlur={() => setPaused(false)}
                    onClick={() => setActiveIdx(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                        e.preventDefault();
                        setActiveIdx((i + 1) % pillars.length);
                      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                        e.preventDefault();
                        setActiveIdx((i - 1 + pillars.length) % pillars.length);
                      }
                    }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      setPointer({
                        idx: i,
                        x: e.clientX - rect.left,
                        y: e.clientY - rect.top,
                      });
                    }}
                    initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                    animate={
                      cardsEntered || reducedMotion
                        ? reducedMotion
                          ? { opacity: 1, y: 0, scale: 1 }
                          : {
                              opacity: isActive ? 1 : 0.76,
                              y: isActive ? -6 : 2,
                              scale: isActive ? 1.02 : 0.985,
                            }
                        : undefined
                    }
                    transition={{
                      type: "spring",
                      stiffness: 210,
                      damping: 24,
                    }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    className={`group relative rounded-2xl border bg-surface p-4 sm:p-5 shadow-[var(--shadow-card)] transition-colors duration-300 cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-primary flex flex-col justify-between ${
                      isActive ? `z-20 ${p.activeRing}` : "z-10 border-border hover:border-border-strong"
                    }`}
                  >
                    {/* Shared-layout animated highlight frame gliding from card to card */}
                    {isActive && (
                      <m.div
                        layoutId="focus-card-glider"
                        transition={{ type: "spring", stiffness: 280, damping: 26 }}
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/[0.08] dark:from-white/[0.05] to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    {/* Continuous surface shimmer sweep on active card */}
                    {isActive && !reducedMotion && (
                      <m.div
                        aria-hidden="true"
                        animate={{ x: ["-120%", "220%"] }}
                        transition={{
                          duration: 2.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-primary/[0.08] dark:via-white/[0.05] to-transparent"
                      />
                    )}

                    {/* Pointer-following radial spotlight */}
                    {hasPointer && !reducedMotion && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                        style={{
                          background: `radial-gradient(220px circle at ${pointer.x}px ${pointer.y}px, ${p.spotlightRgba}, transparent 75%)`,
                        }}
                      />
                    )}

                    {/* Top border rail + continuous progress fill for active card */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-1 bg-surface-sunken overflow-hidden"
                    >
                      <m.div
                        key={isActive ? `fill-${activeIdx}-${paused ? "p" : "r"}` : `idle-${i}`}
                        initial={{ scaleX: isActive && !paused && !reducedMotion ? 0 : isActive ? 1 : 0.25 }}
                        animate={{
                          scaleX: isActive ? 1 : 0.25,
                          opacity: isActive ? 1 : 0.35,
                        }}
                        transition={{
                          duration: isActive && !paused && !reducedMotion ? STEP_DURATION_MS / 1000 : 0.3,
                          ease: isActive && !paused ? "linear" : "easeOut",
                        }}
                        className={`h-full w-full origin-left bg-gradient-to-r ${p.accentBar}`}
                      />
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        {/* Animated icon badge */}
                        <div className="relative inline-flex">
                          {isActive && !reducedMotion && (
                            <m.span
                              animate={{ scale: [1, 1.38, 1], opacity: [0.55, 0, 0.55] }}
                              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                              className={`absolute inset-0 rounded-xl ${p.badgeBg}`}
                              aria-hidden="true"
                            />
                          )}
                          <m.div
                            animate={
                              isActive && !reducedMotion
                                ? { scale: [1, 1.08, 1.04], rotate: [0, -5, -2] }
                                : { scale: 1, rotate: 0 }
                            }
                            transition={{ duration: 0.45 }}
                            className={`relative w-11 h-11 rounded-xl ${p.badgeBg} shadow-md flex items-center justify-center shrink-0`}
                          >
                            <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                          </m.div>
                        </div>

                        {/* Shared-layout traveling active dot */}
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-ink-muted tabular-nums">
                            0{i + 1}
                          </span>
                          <div className="relative w-3.5 h-3.5 flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-border-strong" />
                            {isActive && (
                              <m.span
                                layoutId="focus-active-dot"
                                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                                className={`absolute w-2.5 h-2.5 rounded-full ${p.connectorDot} shadow-[0_0_10px_var(--primary)]`}
                              />
                            )}
                          </div>
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold font-display text-foreground leading-snug mb-2">
                        {p.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-ink-secondary leading-relaxed">
                        {p.desc}
                      </p>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-1.5 mt-4 pt-3.5 border-t border-border-subtle">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md border border-border bg-surface-sunken/85 font-mono text-[10px] font-semibold text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </m.div>

                  {/* Visible Animated Flow Connector BETWEEN adjacent cards */}
                  {i < pillars.length - 1 && (
                    <>
                      {/* Desktop horizontal connector bridge */}
                      <div
                        aria-hidden="true"
                        className="hidden lg:flex items-center justify-center w-8 relative"
                      >
                        <div className="relative w-full h-6 flex items-center justify-center">
                          <span className="w-full h-[2px] bg-border-strong/60 rounded-full" />
                          {!reducedMotion && cardsInView && (
                            <m.span
                              animate={{
                                x: [-12, 12],
                                opacity: isFlowingLink ? [0.25, 1, 0.25] : [0.15, 0.75, 0.15],
                                scale: isFlowingLink ? [0.85, 1.25, 0.85] : [0.75, 1, 0.75],
                              }}
                              transition={{
                                duration: 1.25,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: i * 0.3,
                              }}
                              style={{
                                backgroundColor: p.accentHex,
                                boxShadow: `0 0 12px ${p.accentHex}`,
                              }}
                              className="absolute w-2.5 h-2.5 rounded-full"
                            />
                          )}
                          <ChevronRight
                            size={14}
                            className={`relative z-10 transition-colors duration-300 ${
                              isFlowingLink ? p.accentText : "text-ink-muted/60"
                            }`}
                          />
                        </div>
                      </div>

                      {/* Mobile vertical connector bridge */}
                      <div
                        aria-hidden="true"
                        className="flex sm:hidden items-center justify-center h-6 relative"
                      >
                        <span className="w-[2px] h-full bg-border-strong/60 rounded-full" />
                        {!reducedMotion && cardsInView && (
                          <m.span
                            animate={{
                              y: [-7, 7],
                              opacity: [0.25, 1, 0.25],
                            }}
                            transition={{
                              duration: 1.25,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.3,
                            }}
                            style={{
                              backgroundColor: p.accentHex,
                              boxShadow: `0 0 10px ${p.accentHex}`,
                            }}
                            className="absolute w-2 h-2 rounded-full"
                          />
                        )}
                        <ChevronDown
                          size={13}
                          className={`absolute bg-background rounded-full ${
                            isFlowingLink ? p.accentText : "text-ink-muted/70"
                          }`}
                        />
                      </div>
                    </>
                  )}
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
