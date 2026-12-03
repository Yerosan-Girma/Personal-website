import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import { Code2, Server, Database, Lightbulb, ArrowUpRight, GraduationCap, MapPin, Layers } from "lucide-react";

const pillars = [
  {
    num: "01",
    icon: Code2,
    title: "Frontend Engineering",
    desc: "React, TypeScript, and modern CSS — building responsive, accessible UIs that feel fast and work at every screen size.",
    tags: ["React", "TypeScript", "Tailwind"],
    badgeBg: "bg-cyan-600 dark:bg-cyan-500",
    accentText: "text-cyan-700 dark:text-cyan-400",
    accentBar: "from-cyan-500 to-sky-500",
    ringBorder: "border-cyan-500/60 dark:border-cyan-400/60",
    glowBg: "bg-cyan-500/[0.06] dark:bg-cyan-400/[0.07]",
  },
  {
    num: "02",
    icon: Server,
    title: "Backend & APIs",
    desc: "Node.js and Express — designing RESTful APIs, handling authentication, real-time WebSocket events, and middleware pipelines.",
    tags: ["Node.js", "Express", "Socket.IO"],
    badgeBg: "bg-emerald-600 dark:bg-emerald-500",
    accentText: "text-emerald-700 dark:text-emerald-400",
    accentBar: "from-emerald-500 to-teal-500",
    ringBorder: "border-emerald-500/60 dark:border-emerald-400/60",
    glowBg: "bg-emerald-500/[0.06] dark:bg-emerald-400/[0.07]",
  },
  {
    num: "03",
    icon: Database,
    title: "Database Modeling",
    desc: "PostgreSQL and MongoDB — writing schemas, migrations, and queries that keep data consistent and applications reliable.",
    tags: ["PostgreSQL", "MongoDB", "Prisma"],
    badgeBg: "bg-indigo-600 dark:bg-indigo-500",
    accentText: "text-indigo-700 dark:text-indigo-400",
    accentBar: "from-indigo-500 to-violet-500",
    ringBorder: "border-indigo-500/60 dark:border-indigo-400/60",
    glowBg: "bg-indigo-500/[0.06] dark:bg-indigo-400/[0.07]",
  },
  {
    num: "04",
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Building software that addresses real problems — from an Ethiopian rental marketplace to a digitized rotating savings platform.",
    tags: ["Architecture", "UX Flows", "Delivery"],
    badgeBg: "bg-amber-600 dark:bg-amber-500",
    accentText: "text-amber-700 dark:text-amber-400",
    accentBar: "from-amber-500 to-orange-500",
    ringBorder: "border-amber-500/60 dark:border-amber-400/60",
    glowBg: "bg-amber-500/[0.06] dark:bg-amber-400/[0.07]",
  },
];

const quickFacts = [
  { icon: GraduationCap, label: "Degree", value: "B.Sc. Software Engineering · Haramaya University" },
  { icon: Layers, label: "Primary Stack", value: "React, TypeScript, Node.js, PostgreSQL" },
  { icon: MapPin, label: "Based In", value: "Addis Ababa, Ethiopia (GMT+3)" },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [activePillar, setActivePillar] = useState<number>(0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.85fr] gap-8 lg:gap-12 items-start mb-12 sm:mb-14">
          {/* Biography */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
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
              initial={{ opacity: 0, y: 10 }}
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
            initial={{ opacity: 0, y: 18 }}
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

        {/* Full-width Animated "What I focus on" section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="w-full"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 sm:mb-6">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400" />
              <p className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-cyan-700 dark:text-cyan-400">
                What I focus on
              </p>
            </div>
            <p className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-400">
              End-to-end engineering pillars
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              const isActive = activePillar === i;

              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                    delay: 0.28 + i * 0.08,
                  }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.99 }}
                  onMouseEnter={() => setActivePillar(i)}
                  onFocus={() => setActivePillar(i)}
                  onClick={() => setActivePillar(i)}
                  tabIndex={0}
                  className={`group relative rounded-2xl border bg-surface p-5 sm:p-6 shadow-sm transition-colors duration-300 cursor-pointer overflow-hidden flex flex-col justify-between outline-none ${
                    isActive ? p.ringBorder : "border-border"
                  }`}
                >
                  {/* Shared animated active glow backdrop */}
                  {isActive && (
                    <motion.div
                      layoutId="focus-pillar-backdrop"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className={`absolute inset-0 ${p.glowBg} pointer-events-none`}
                      aria-hidden="true"
                    />
                  )}

                  {/* Animated top gradient bar */}
                  <motion.div
                    initial={false}
                    animate={{ scaleX: isActive ? 1 : 0.28, opacity: isActive ? 1 : 0.45 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r ${p.accentBar}`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10">
                    {/* Top icon + number row */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <motion.div
                        animate={isActive ? { scale: 1.08, rotate: -3 } : { scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 340, damping: 20 }}
                        className={`w-11 h-11 rounded-2xl ${p.badgeBg} text-white shadow-md flex items-center justify-center shrink-0`}
                      >
                        <Icon size={20} strokeWidth={2.2} />
                      </motion.div>

                      <span className={`font-mono text-xs font-extrabold tracking-widest ${p.accentText}`}>
                        {p.num}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg font-extrabold font-display text-slate-950 dark:text-white leading-snug mb-2">
                      {p.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                      {p.desc}
                    </p>
                  </div>

                  {/* Bottom tags */}
                  <div className="relative z-10 pt-3 border-t border-border-subtle flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-surface-raised border border-border font-mono text-[10px] font-bold text-slate-800 dark:text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
