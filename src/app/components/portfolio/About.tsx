import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import {
  Code2,
  Server,
  Database,
  Lightbulb,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Layers,
  CheckCircle2,
} from "lucide-react";

interface FocusPillar {
  num: string;
  icon: typeof Code2;
  title: string;
  shortDesc: string;
  desc: string;
  highlights: string[];
  tags: string[];
  badgeBg: string;
  accentText: string;
  accentBar: string;
  ringBorder: string;
  glowBg: string;
  dotColor: string;
}

const pillars: FocusPillar[] = [
  {
    num: "01",
    icon: Code2,
    title: "Frontend Engineering",
    shortDesc: "Accessible, responsive React & TypeScript interfaces.",
    desc: "Building component-driven interfaces with React, TypeScript, and Tailwind CSS — prioritizing clarity, keyboard accessibility, and responsive layouts across desktop and mobile.",
    highlights: [
      "Modular React & TypeScript component systems",
      "Responsive CSS Grid & mobile-first layouts",
      "Smooth, reduced-motion aware UI transitions",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS"],
    badgeBg: "bg-cyan-600 dark:bg-cyan-500",
    accentText: "text-cyan-700 dark:text-cyan-400",
    accentBar: "from-cyan-500 to-sky-500",
    ringBorder: "border-cyan-500/70 dark:border-cyan-400/65",
    glowBg: "bg-cyan-500/[0.08] dark:bg-cyan-400/[0.09]",
    dotColor: "bg-cyan-500",
  },
  {
    num: "02",
    icon: Server,
    title: "Backend & APIs",
    shortDesc: "Structured REST APIs, auth & real-time WebSockets.",
    desc: "Designing Node.js and Express services with clean route/controller separation, JWT authentication, role-based access control, and real-time Socket.IO event streams.",
    highlights: [
      "RESTful API pipelines with Express & middleware",
      "JWT authentication & role-based permissions",
      "Real-time collaboration events via Socket.IO",
    ],
    tags: ["Node.js", "Express.js", "Socket.IO"],
    badgeBg: "bg-emerald-600 dark:bg-emerald-500",
    accentText: "text-emerald-700 dark:text-emerald-400",
    accentBar: "from-emerald-500 to-teal-500",
    ringBorder: "border-emerald-500/70 dark:border-emerald-400/65",
    glowBg: "bg-emerald-500/[0.08] dark:bg-emerald-400/[0.09]",
    dotColor: "bg-emerald-500",
  },
  {
    num: "03",
    icon: Database,
    title: "Database Modeling",
    shortDesc: "Reliable relational & document schemas with indexing.",
    desc: "Modeling application entities in PostgreSQL, MongoDB, and MySQL using Prisma and Mongoose — keeping schemas normalized, validated, and structured for predictable queries.",
    highlights: [
      "Relational tables & migrations with Prisma ORM",
      "Document schemas & validation with Mongoose",
      "Query indexing & consistent data relationships",
    ],
    tags: ["PostgreSQL", "MongoDB", "Prisma"],
    badgeBg: "bg-indigo-600 dark:bg-indigo-500",
    accentText: "text-indigo-700 dark:text-indigo-400",
    accentBar: "from-indigo-500 to-violet-500",
    ringBorder: "border-indigo-500/70 dark:border-indigo-400/65",
    glowBg: "bg-indigo-500/[0.08] dark:bg-indigo-400/[0.09]",
    dotColor: "bg-indigo-500",
  },
  {
    num: "04",
    icon: Lightbulb,
    title: "Product Thinking",
    shortDesc: "Practical full-stack systems built for real users.",
    desc: "Turning real-world needs into complete, deployed products — from team workspaces like TeamFlow to local marketplaces and savings tools like Kiray Bet and Digital Equb.",
    highlights: [
      "End-to-end user flows from discovery to checkout",
      "Clean separation between client state and APIs",
      "Iterative delivery deployed on Vercel & Render",
    ],
    tags: ["TeamFlow", "Kiray Bet", "Digital Equb"],
    badgeBg: "bg-amber-600 dark:bg-amber-500",
    accentText: "text-amber-700 dark:text-amber-400",
    accentBar: "from-amber-500 to-orange-500",
    ringBorder: "border-amber-500/70 dark:border-amber-400/65",
    glowBg: "bg-amber-500/[0.08] dark:bg-amber-400/[0.09]",
    dotColor: "bg-amber-500",
  },
];

const quickFacts = [
  { icon: GraduationCap, label: "Degree", value: "B.Sc. Software Engineering · Haramaya University" },
  { icon: Layers, label: "Primary Stack", value: "React, TypeScript, Node.js, PostgreSQL" },
  { icon: MapPin, label: "Based In", value: "Addis Ababa, Ethiopia (GMT+3)" },
];

/** Bespoke lightweight animated visual illustration per focus area */
function FocusVisual({ index, reducedMotion }: { index: number; reducedMotion: boolean | null }) {
  if (index === 0) {
    // Frontend Engineering: animated responsive UI layout wireframe
    return (
      <div className="relative h-36 sm:h-40 rounded-xl bg-slate-950/90 border border-cyan-400/25 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400/80" />
            <span className="w-2 h-2 rounded-full bg-amber-400/80" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[10px] font-bold text-cyan-300">UI · Responsive Grid</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          {[0, 1, 2].map((col) => (
            <motion.div
              key={col}
              initial={reducedMotion ? false : { opacity: 0.4, y: 6 }}
              animate={
                reducedMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: [0.65, 1, 0.65], y: [0, -3, 0] }
              }
              transition={{ duration: 2.6, repeat: Infinity, delay: col * 0.35, ease: "easeInOut" }}
              className="rounded-lg bg-cyan-500/10 border border-cyan-400/25 p-2 space-y-1.5"
            >
              <div className="h-2 w-2/3 rounded bg-cyan-400/60" />
              <div className="h-1.5 w-full rounded bg-slate-600/70" />
              <div className="h-1.5 w-4/5 rounded bg-slate-700/80" />
            </motion.div>
          ))}
        </div>
        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            animate={reducedMotion ? undefined : { x: ["-100%", "200%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/3 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400"
          />
        </div>
      </div>
    );
  }

  if (index === 1) {
    // Backend & APIs: animated request/WebSocket stream between nodes
    return (
      <div className="relative h-36 sm:h-40 rounded-xl bg-slate-950/90 border border-emerald-400/25 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-emerald-300">REST + Socket.IO Bus</span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 my-auto">
          {["Client", "Auth", "Express", "Events"].map((node, i) => (
            <div key={node} className="flex items-center flex-1 last:flex-none">
              <motion.div
                animate={
                  reducedMotion
                    ? undefined
                    : { borderColor: ["rgba(52,211,153,0.25)", "rgba(52,211,153,0.75)", "rgba(52,211,153,0.25)"] }
                }
                transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
                className="px-2 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-400/30 text-center"
              >
                <span className="font-mono text-[10px] font-bold text-white">{node}</span>
              </motion.div>
              {i < 3 && (
                <div className="relative flex-1 h-0.5 mx-1 bg-emerald-500/20 overflow-hidden">
                  <motion.div
                    animate={reducedMotion ? undefined : { x: ["-100%", "200%"] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.3, ease: "linear" }}
                    className="h-full w-1/2 bg-emerald-400"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
          <span>JWT · RBAC</span>
          <span className="text-emerald-300">200 OK · WS</span>
        </div>
      </div>
    );
  }

  if (index === 2) {
    // Database Modeling: animated connected schema entities
    return (
      <div className="relative h-36 sm:h-40 rounded-xl bg-slate-950/90 border border-indigo-400/25 p-3.5 overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-bold text-indigo-300">Schema & Relations</span>
          <span className="font-mono text-[10px] text-slate-400">PostgreSQL · MongoDB</span>
        </div>
        <div className="grid grid-cols-2 gap-3 my-auto">
          {[
            { name: "users", fields: ["id (PK)", "role", "email_idx"] },
            { name: "projects", fields: ["id (PK)", "owner_id", "status"] },
          ].map((tbl, idx) => (
            <motion.div
              key={tbl.name}
              animate={reducedMotion ? undefined : { y: [0, idx === 0 ? -2 : 2, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-lg bg-indigo-500/10 border border-indigo-400/30 p-2"
            >
              <div className="font-mono text-[10px] font-bold text-indigo-300 border-b border-indigo-400/20 pb-1 mb-1">
                {tbl.name}
              </div>
              {tbl.fields.map((f) => (
                <div key={f} className="font-mono text-[9px] text-slate-300 leading-tight">
                  · {f}
                </div>
              ))}
            </motion.div>
          ))}
        </div>
        <div className="h-1 w-full rounded-full bg-indigo-500/20 overflow-hidden">
          <motion.div
            animate={reducedMotion ? undefined : { x: ["-100%", "200%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/3 bg-gradient-to-r from-indigo-400 to-violet-400"
          />
        </div>
      </div>
    );
  }

  // Product Thinking: animated end-to-end delivery pipeline
  return (
    <div className="relative h-36 sm:h-40 rounded-xl bg-slate-950/90 border border-amber-400/25 p-3.5 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold text-amber-300">Product Lifecycle</span>
        <span className="font-mono text-[10px] text-slate-400">Shipped End-to-End</span>
      </div>
      <div className="grid grid-cols-3 gap-2 my-auto">
        {[
          { step: "Problem", sub: "Real Need" },
          { step: "Build", sub: "Full-Stack" },
          { step: "Ship", sub: "Live App" },
        ].map((item, idx) => (
          <motion.div
            key={item.step}
            animate={
              reducedMotion
                ? undefined
                : { scale: [1, 1.04, 1], borderColor: ["rgba(251,191,36,0.22)", "rgba(251,191,36,0.6)", "rgba(251,191,36,0.22)"] }
            }
            transition={{ duration: 2.7, repeat: Infinity, delay: idx * 0.45 }}
            className="rounded-lg bg-amber-500/10 border border-amber-400/25 p-2 text-center"
          >
            <p className="font-mono text-[10px] font-bold text-amber-300">{item.step}</p>
            <p className="font-mono text-[9px] text-slate-300 mt-0.5">{item.sub}</p>
          </motion.div>
        ))}
      </div>
      <div className="font-mono text-[10px] text-slate-300 flex items-center justify-between">
        <span>TeamFlow · Kiray Bet</span>
        <span className="text-amber-300">Digital Equb</span>
      </div>
    </div>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reducedMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState<number>(0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const current = pillars[activePillar];
  const CurrentIcon = current.icon;

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 relative overflow-hidden" ref={ref}>
      <SectionGlow variant="cyan-tl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          number="01"
          eyebrow="About Me"
          title="Who I am &"
          titleAccent="how I work"
          align="left"
        />

        {/* Top row: balanced two-column bio + snapshot */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
          {/* Biography */}
          <div>
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 mb-6 sm:mb-8"
            >
              <p className="text-sm sm:text-[15px] lg:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-[64ch]">
                I'm a full-stack developer completing my{" "}
                <strong className="text-slate-950 dark:text-white font-bold">B.Sc. in Software Engineering at Haramaya University</strong>,
                Ethiopia. My path into software engineering started from genuine curiosity — wanting
                to understand how the digital products people use every day are actually built.
              </p>
              <p className="text-sm sm:text-[15px] lg:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-[64ch]">
                Over the past few years I've grown from learning HTML and JavaScript into building
                complete, production-deployed applications. I work across the entire stack: React
                and TypeScript interfaces, Node.js APIs, PostgreSQL and MongoDB databases. I'm
                particularly drawn to projects that solve practical problems — the kind of tools
                people genuinely need.
              </p>
              <p className="text-sm sm:text-[15px] lg:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-[64ch]">
                When I'm not building, I'm reading about software architecture, contributing to
                personal experiments, or thinking through how to make existing systems cleaner and
                more maintainable. I'm currently open to full-stack engineering roles and
                collaborative projects.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="flex flex-wrap gap-3"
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
          </div>

          {/* Snapshot card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="rounded-2xl sm:rounded-3xl border border-border bg-surface p-5 sm:p-6 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-border-subtle">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-400">
                Developer Profile
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </span>
            </div>

            <div className="space-y-4">
              {quickFacts.map((fact) => {
                const FactIcon = fact.icon;
                return (
                  <div key={fact.label} className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-surface-raised border border-border flex items-center justify-center shrink-0 text-cyan-700 dark:text-cyan-400">
                      <FactIcon size={16} strokeWidth={2.2} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        {fact.label}
                      </p>
                      <p className="text-sm font-bold text-slate-950 dark:text-white leading-snug mt-0.5">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Full-width Interactive & Animated "What I Focus On" Showcase */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
            <div className="flex items-center gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full ${current.dotColor} transition-colors duration-300`} />
              <p className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-cyan-700 dark:text-cyan-400">
                What I focus on
              </p>
            </div>
            <p className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              Select or hover a pillar to inspect
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-5 sm:gap-6 items-stretch">
            {/* Left: 2x2 Interactive Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                const isActive = activePillar === i;

                return (
                  <motion.button
                    key={p.title}
                    type="button"
                    initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                    animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                      delay: 0.25 + i * 0.08,
                    }}
                    whileHover={reducedMotion ? undefined : { y: -4 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                    onMouseEnter={() => setActivePillar(i)}
                    onFocus={() => setActivePillar(i)}
                    onClick={() => setActivePillar(i)}
                    aria-pressed={isActive}
                    className={`group relative text-left rounded-2xl border bg-surface p-4 sm:p-5 shadow-sm transition-colors duration-300 cursor-pointer overflow-hidden flex flex-col justify-between outline-none ${
                      isActive ? p.ringBorder : "border-border hover:border-slate-400/60 dark:hover:border-slate-600"
                    }`}
                  >
                    {/* Shared animated active backdrop */}
                    {isActive && (
                      <motion.div
                        layoutId="focus-active-backdrop"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className={`absolute inset-0 ${p.glowBg} pointer-events-none`}
                        aria-hidden="true"
                      />
                    )}

                    {/* Sweeping top gradient bar */}
                    <motion.div
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0.22, opacity: isActive ? 1 : 0.45 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r ${p.accentBar}`}
                      aria-hidden="true"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <div className="relative">
                          {isActive && !reducedMotion && (
                            <motion.span
                              animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
                              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                              className={`absolute inset-0 rounded-2xl ${p.badgeBg}`}
                              aria-hidden="true"
                            />
                          )}
                          <motion.div
                            animate={isActive && !reducedMotion ? { scale: 1.08, rotate: -4 } : { scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 340, damping: 20 }}
                            className={`relative w-11 h-11 rounded-2xl ${p.badgeBg} text-white shadow-md flex items-center justify-center shrink-0`}
                          >
                            <Icon size={20} strokeWidth={2.2} />
                          </motion.div>
                        </div>

                        <span className={`font-mono text-xs font-extrabold tracking-widest ${p.accentText}`}>
                          {p.num}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-950 dark:text-white leading-snug mb-1.5">
                        {p.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                        {p.shortDesc}
                      </p>
                    </div>

                    <div className="relative z-10 mt-4 pt-3 border-t border-border-subtle flex flex-wrap gap-1.5">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-surface-raised border border-border font-mono text-[10px] font-bold text-slate-800 dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Right: Animated Live Focus Stage with Custom Visual Illustration */}
            <div className="relative rounded-2xl sm:rounded-3xl border border-border bg-surface p-5 sm:p-6 shadow-sm overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-30 transition-colors duration-500 ${current.badgeBg}`}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col h-full justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className={`inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] ${current.accentText}`}>
                        <CurrentIcon size={15} strokeWidth={2.3} />
                        <span>Pillar {current.num}</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-raised border border-border font-mono text-[10px] font-bold text-slate-700 dark:text-slate-200">
                        Active Focus
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold font-display text-slate-950 dark:text-white leading-snug mb-2">
                      {current.title}
                    </h3>

                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                      {current.desc}
                    </p>

                    {/* Animated Bespoke Illustration */}
                    <FocusVisual index={activePillar} reducedMotion={reducedMotion} />
                  </div>

                  {/* Key Workflow Highlights */}
                  <ul className="space-y-2 pt-3 border-t border-border-subtle">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                        <CheckCircle2 size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.2} />
                        <span className="leading-snug">{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
