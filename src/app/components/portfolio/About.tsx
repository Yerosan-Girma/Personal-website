import { useState } from "react";
import { m, AnimatePresence, useReducedMotion } from "motion/react";
import { Code2, Server, Database, Lightbulb, ArrowUpRight, ChevronRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { projects } from "../../data/projects";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    desc: "React, TypeScript, and modern CSS for building responsive, accessible UIs that feel fast at every screen size.",
    accentClass: "text-primary bg-primary/10 border-primary/25",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Node.js and Express for designing RESTful APIs, authentication flows, real-time WebSocket events, and middleware pipelines.",
    accentClass: "text-accent-emerald bg-accent-emerald/10 border-accent-emerald/25",
  },
  {
    icon: Database,
    title: "Database Modeling",
    desc: "PostgreSQL and MongoDB for writing schemas, migrations, and queries that keep data consistent and reliable.",
    accentClass: "text-accent-warm bg-accent-warm/10 border-accent-warm/25",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Building software that solves real problems, from an Ethiopian rental marketplace to a digital rotating savings platform.",
    accentClass: "text-primary bg-primary/10 border-primary/25",
  },
];

const bioParagraphs = [
  <>
    I'm a full-stack developer completing my{" "}
    <strong className="font-semibold text-foreground">B.Sc. in Software Engineering</strong> at{" "}
    <strong className="font-semibold text-primary sm:whitespace-nowrap">Haramaya University</strong>,
    Ethiopia. My path into software engineering started from genuine curiosity, wanting to
    understand how the digital products people use every day are actually built.
  </>,
  <>
    Over the past few years, I grew from learning HTML and JavaScript into building complete,
    deployed web applications. I work across{" "}
    <strong className="font-semibold text-foreground">React and TypeScript</strong> interfaces,{" "}
    <strong className="font-semibold text-primary">Node.js APIs</strong>, and{" "}
    <strong className="font-semibold text-foreground">PostgreSQL and MongoDB</strong> databases to
    build tools people genuinely need.
  </>,
  <>
    When I'm not building, I spend time studying{" "}
    <strong className="font-semibold text-foreground">software architecture</strong>, exploring new
    project ideas, and making existing systems cleaner and easier to maintain. I am currently open
    to new{" "}
    <strong className="font-semibold text-primary">full-stack engineering roles</strong> and
    collaborative software projects.
  </>,
];

export function About() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const activePillar = pillars[activeIdx];
  const ActiveIcon = activePillar.icon;

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title="Who I am &"
          titleAccent="how I work"
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial narrative */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {bioParagraphs.map((paragraph, idx) => (
                <m.div
                  key={idx}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="py-5 sm:py-6 flex gap-4 sm:gap-5 items-start"
                >
                  <span className="font-mono text-xs font-bold text-accent-warm tabular-nums pt-1.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-base sm:text-[18px] font-medium text-ink-secondary leading-[1.68]">
                    {paragraph}
                  </p>
                </m.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-colors cursor-pointer active:scale-[0.98]"
              >
                <span>See my projects</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border-strong bg-surface hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm transition-colors cursor-pointer active:scale-[0.98]"
              >
                Get in touch
              </button>
            </div>
          </div>

          {/* Interactive architectural discipline switcher */}
          <div className="lg:col-span-5 text-left">
            <div className="rounded-2xl border border-border bg-surface overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <p className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-primary">
                  What I focus on
                </p>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                  0{activeIdx + 1} / 0{pillars.length}
                </span>
              </div>

              {/* Selectable discipline list */}
              <div className="divide-y divide-border-subtle" role="tablist" aria-label="Focus disciplines">
                {pillars.map((p, i) => {
                  const Icon = p.icon;
                  const isActive = activeIdx === i;
                  return (
                    <button
                      key={p.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIdx(i)}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault();
                          setActiveIdx((i + 1) % pillars.length);
                        } else if (e.key === "ArrowUp") {
                          e.preventDefault();
                          setActiveIdx((i - 1 + pillars.length) % pillars.length);
                        }
                      }}
                      className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors cursor-pointer min-h-[54px] ${
                        isActive ? "bg-surface-raised/70" : "hover:bg-surface-raised/40"
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? p.accentClass
                              : "border-border bg-surface-sunken text-ink-muted"
                          }`}
                        >
                          <Icon size={17} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span
                          className={`font-display text-sm sm:text-base font-bold truncate ${
                            isActive ? "text-foreground" : "text-ink-secondary"
                          }`}
                        >
                          {p.title}
                        </span>
                      </span>
                      <ChevronRight
                        size={15}
                        className={`shrink-0 transition-transform duration-200 ${
                          isActive ? "rotate-90 text-primary" : "text-ink-muted"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active detail readout */}
              <div className="px-5 py-5 bg-surface-sunken border-t border-border min-h-[126px] flex items-center">
                <AnimatePresence mode="wait">
                  <m.div
                    key={activePillar.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                      <ActiveIcon size={13} aria-hidden="true" />
                      <span>{activePillar.title}</span>
                    </div>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {activePillar.desc}
                    </p>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Derived factual index strip */}
            <div className="mt-4 grid grid-cols-3 rounded-2xl border border-border bg-surface divide-x divide-border text-left">
              <div className="p-4">
                <p className="font-display text-2xl font-bold text-foreground tabular-nums">
                  {projects.length}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-0.5">
                  Projects
                </p>
              </div>
              <div className="p-4">
                <p className="font-display text-2xl font-bold text-foreground tabular-nums">
                  {pillars.length}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-0.5">
                  Core Pillars
                </p>
              </div>
              <div className="p-4">
                <p className="font-display text-2xl font-bold text-foreground tabular-nums">
                  2
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-0.5">
                  Certificates
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
