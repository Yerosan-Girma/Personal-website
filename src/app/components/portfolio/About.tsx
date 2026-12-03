import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import { Code2, Server, Database, Lightbulb, ArrowUpRight } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    desc: "React, TypeScript, and modern CSS for building responsive, accessible UIs that feel fast at every screen size.",
    badgeBg: "bg-cyan-600 dark:bg-cyan-500",
    accentBar: "from-cyan-400 via-sky-400 to-cyan-500",
    activeRing: "border-cyan-500/80 dark:border-cyan-400/80 shadow-lg shadow-cyan-500/15",
    spotlightRgba: "rgba(34, 211, 238, 0.16)",
    connectorDot: "bg-cyan-400",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Node.js and Express for designing RESTful APIs, authentication flows, real-time WebSocket events, and middleware pipelines.",
    badgeBg: "bg-emerald-600 dark:bg-emerald-500",
    accentBar: "from-emerald-400 via-teal-400 to-emerald-500",
    activeRing: "border-emerald-500/80 dark:border-emerald-400/80 shadow-lg shadow-emerald-500/15",
    spotlightRgba: "rgba(52, 211, 153, 0.16)",
    connectorDot: "bg-emerald-400",
  },
  {
    icon: Database,
    title: "Database Modeling",
    desc: "PostgreSQL and MongoDB for writing schemas, migrations, and queries that keep data consistent and reliable.",
    badgeBg: "bg-indigo-600 dark:bg-indigo-500",
    accentBar: "from-indigo-400 via-violet-400 to-indigo-500",
    activeRing: "border-indigo-500/80 dark:border-indigo-400/80 shadow-lg shadow-indigo-500/15",
    spotlightRgba: "rgba(129, 140, 248, 0.18)",
    connectorDot: "bg-indigo-400",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Building software that solves real problems, from an Ethiopian rental marketplace to a digital rotating savings platform.",
    badgeBg: "bg-amber-600 dark:bg-amber-500",
    accentBar: "from-amber-400 via-orange-400 to-amber-500",
    activeRing: "border-amber-500/80 dark:border-amber-400/80 shadow-lg shadow-amber-500/15",
    spotlightRgba: "rgba(251, 191, 36, 0.16)",
    connectorDot: "bg-amber-400",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reducedMotion = useReducedMotion();

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pointer, setPointer] = useState<{ idx: number; x: number; y: number } | null>(null);

  // Smoothly cycle spotlight between cards when idle and in view
  useEffect(() => {
    if (!inView || paused || reducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % pillars.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [inView, paused, reducedMotion]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 relative overflow-hidden" ref={ref}>
      <SectionGlow variant="cyan-tl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="About Me"
          title="Who I am &"
          titleAccent="how I work"
          align="left"
        />

        {/* Biography — three equal, uniformly styled editorial paragraphs */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-5 sm:space-y-6 max-w-5xl mb-8 sm:mb-10 text-left"
        >
          {[
            <>
              I'm a full-stack developer completing my{" "}
              <strong className="font-bold text-slate-950 dark:text-white">
                B.Sc. in Software Engineering
              </strong>{" "}
              at{" "}
              <strong className="font-bold text-cyan-700 dark:text-cyan-400 sm:whitespace-nowrap">
                Haramaya University
              </strong>
              , Ethiopia. My path into software engineering started from genuine curiosity, wanting to understand how the digital products people use every day are actually built.
            </>,
            <>
              Over the past few years, I grew from learning HTML and JavaScript into building complete, deployed web applications. I work across{" "}
              <strong className="font-bold text-slate-950 dark:text-white">
                React and TypeScript
              </strong>{" "}
              interfaces,{" "}
              <strong className="font-bold text-cyan-700 dark:text-cyan-400">
                Node.js APIs
              </strong>
              , and{" "}
              <strong className="font-bold text-slate-950 dark:text-white">
                PostgreSQL and MongoDB
              </strong>{" "}
              databases to build tools people genuinely need.
            </>,
            <>
              When I'm not building, I spend time studying{" "}
              <strong className="font-bold text-slate-950 dark:text-white">
                software architecture
              </strong>
              , exploring new project ideas, and making existing systems cleaner and easier to maintain. I am currently open to new{" "}
              <strong className="font-bold text-cyan-700 dark:text-cyan-400">
                full-stack engineering roles
              </strong>{" "}
              and collaborative software projects.
            </>,
          ].map((paragraph, idx) => (
            <p
              key={idx}
              className="font-display text-lg sm:text-xl lg:text-[21px] font-semibold text-slate-900 dark:text-slate-100 leading-[1.58] pl-4 sm:pl-5 border-l-[3px] border-cyan-600 dark:border-cyan-400"
            >
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-12 sm:mb-16"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold text-sm shadow-md shadow-cyan-600/20 transition-colors cursor-pointer active:scale-[0.98]"
          >
            <span>See my projects</span>
            <ArrowUpRight size={15} />
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-surface text-sm font-semibold text-slate-900 dark:text-white hover:border-cyan-500/60 dark:hover:border-cyan-400/50 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer active:scale-[0.98]"
          >
            Get in touch
          </button>
        </motion.div>

        {/* What I focus on — Interactive & Animated Between Cards */}
        <div
          className="w-full"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            setPointer(null);
          }}
        >
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-cyan-700 dark:text-cyan-400 mb-5 sm:mb-6"
          >
            What I focus on
          </motion.p>

          <div className="relative">
            {/* Desktop horizontal signal beam connecting the 4 cards */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute left-[12%] right-[12%] top-11 h-0.5 bg-slate-200 dark:bg-slate-800 z-0 overflow-hidden rounded-full"
            >
              {!reducedMotion && (
                <motion.div
                  animate={{
                    left: `${(activeIdx / (pillars.length - 1)) * 75}%`,
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  className="absolute top-0 bottom-0 w-1/4 bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400"
                />
              )}
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                const isActive = activeIdx === i;
                const hasPointer = pointer?.idx === i;

                return (
                  <motion.div
                    key={p.title}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveIdx(i)}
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
                    initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                    animate={
                      inView
                        ? reducedMotion
                          ? { opacity: 1, y: 0, scale: 1 }
                          : {
                              opacity: isActive ? 1 : 0.78,
                              y: isActive ? -4 : 0,
                              scale: isActive ? 1.02 : 0.99,
                            }
                        : {}
                    }
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                      delay: inView && !paused ? 0 : 0.1 + i * 0.06,
                    }}
                    whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                    className={`group relative rounded-2xl border bg-surface p-5 sm:p-6 transition-colors duration-300 cursor-pointer overflow-hidden outline-none ${
                      isActive ? `z-20 ${p.activeRing}` : "z-10 border-border shadow-sm"
                    }`}
                  >
                    {/* Shared-layout animated highlight frame gliding between cards */}
                    {isActive && (
                      <motion.div
                        layoutId="focus-card-glider"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent dark:from-white/[0.04] dark:to-transparent"
                        aria-hidden="true"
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

                    {/* Animated top gradient bar */}
                    <motion.div
                      initial={false}
                      animate={{
                        scaleX: isActive ? 1 : 0.25,
                        opacity: isActive ? 1 : 0.35,
                      }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r ${p.accentBar}`}
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        {/* Animated icon badge */}
                        <div className="relative inline-flex">
                          {isActive && !reducedMotion && (
                            <motion.span
                              animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                              className={`absolute inset-0 rounded-2xl ${p.badgeBg}`}
                              aria-hidden="true"
                            />
                          )}
                          <motion.div
                            animate={
                              isActive && !reducedMotion
                                ? { scale: 1.1, rotate: -5 }
                                : { scale: 1, rotate: 0 }
                            }
                            transition={{ type: "spring", stiffness: 340, damping: 18 }}
                            className={`relative w-11 h-11 rounded-2xl ${p.badgeBg} text-white shadow-md flex items-center justify-center shrink-0`}
                          >
                            <Icon size={20} strokeWidth={2.2} />
                          </motion.div>
                        </div>

                        {/* Shared-layout traveling active dot */}
                        <div className="relative w-3 h-3 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                          {isActive && (
                            <motion.span
                              layoutId="focus-active-dot"
                              transition={{ type: "spring", stiffness: 360, damping: 24 }}
                              className={`absolute w-2.5 h-2.5 rounded-full ${p.connectorDot} shadow-sm`}
                            />
                          )}
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-950 dark:text-white leading-snug mb-2">
                        {p.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                        {p.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
