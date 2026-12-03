import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import { Code2, Server, Database, Lightbulb, ArrowUpRight } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    desc: "React, TypeScript, and modern CSS — building responsive, accessible UIs that feel fast and work at every screen size.",
    badgeBg: "bg-cyan-600 dark:bg-cyan-500",
    accentBar: "from-cyan-500 to-sky-500",
    hoverBorder: "hover:border-cyan-500/60 dark:hover:border-cyan-400/55",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Node.js and Express — designing RESTful APIs, handling authentication, real-time WebSocket events, and middleware pipelines.",
    badgeBg: "bg-emerald-600 dark:bg-emerald-500",
    accentBar: "from-emerald-500 to-teal-500",
    hoverBorder: "hover:border-emerald-500/60 dark:hover:border-emerald-400/55",
  },
  {
    icon: Database,
    title: "Database Modeling",
    desc: "PostgreSQL and MongoDB — writing schemas, migrations, and queries that keep data consistent and applications reliable.",
    badgeBg: "bg-indigo-600 dark:bg-indigo-500",
    accentBar: "from-indigo-500 to-violet-500",
    hoverBorder: "hover:border-indigo-500/60 dark:hover:border-indigo-400/55",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Building software that addresses real problems — from an Ethiopian rental marketplace to a digitized rotating savings platform.",
    badgeBg: "bg-amber-600 dark:bg-amber-500",
    accentBar: "from-amber-500 to-orange-500",
    hoverBorder: "hover:border-amber-500/60 dark:hover:border-amber-400/55",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reducedMotion = useReducedMotion();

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

        {/* Biography */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4 mb-6 sm:mb-8"
        >
          <p className="text-sm sm:text-[15px] lg:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-[68ch]">
            I'm a full-stack developer completing my{" "}
            <strong className="text-slate-950 dark:text-white font-bold">B.Sc. in Software Engineering at Haramaya University</strong>,
            Ethiopia. My path into software engineering started from genuine curiosity — wanting
            to understand how the digital products people use every day are actually built.
          </p>
          <p className="text-sm sm:text-[15px] lg:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-[68ch]">
            Over the past few years I've grown from learning HTML and JavaScript into building
            complete, production-deployed applications. I work across the entire stack: React
            and TypeScript interfaces, Node.js APIs, PostgreSQL and MongoDB databases. I'm
            particularly drawn to projects that solve practical problems — the kind of tools
            people genuinely need.
          </p>
          <p className="text-sm sm:text-[15px] lg:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed max-w-[68ch]">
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
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-10 sm:mb-14"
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

        {/* What I focus on — animated existing 4 cards across full width */}
        <div className="w-full">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="font-mono text-xs font-bold tracking-[0.18em] uppercase text-cyan-700 dark:text-cyan-400 mb-4 sm:mb-5"
          >
            What I focus on
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                    delay: 0.28 + i * 0.09,
                  }}
                  whileHover={reducedMotion ? undefined : { y: -6, scale: 1.015 }}
                  className={`group relative rounded-2xl border border-border bg-surface p-5 sm:p-6 shadow-sm ${p.hoverBorder} transition-colors duration-300 overflow-hidden`}
                >
                  {/* Animated top gradient bar on hover / reveal */}
                  <motion.div
                    initial={reducedMotion ? false : { scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.55, delay: 0.35 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r ${p.accentBar} opacity-75 group-hover:opacity-100 transition-opacity`}
                    aria-hidden="true"
                  />

                  {/* Subtle hover glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-28 h-28 rounded-full bg-cyan-500/0 group-hover:bg-cyan-500/12 dark:group-hover:bg-cyan-400/15 blur-2xl transition-colors duration-300"
                  />

                  <div className="relative z-10">
                    {/* Animated icon badge */}
                    <div className="mb-4 inline-flex relative">
                      {!reducedMotion && (
                        <motion.span
                          animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0, 0.35] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.45,
                            ease: "easeInOut",
                          }}
                          className={`absolute inset-0 rounded-2xl ${p.badgeBg}`}
                          aria-hidden="true"
                        />
                      )}
                      <motion.div
                        whileHover={reducedMotion ? undefined : { rotate: -6, scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 320, damping: 18 }}
                        className={`relative w-11 h-11 rounded-2xl ${p.badgeBg} text-white shadow-md flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon size={20} strokeWidth={2.2} />
                      </motion.div>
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
    </section>
  );
}
