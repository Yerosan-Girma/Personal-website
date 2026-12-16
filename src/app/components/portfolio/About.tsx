import { m, useReducedMotion } from "motion/react";
import {
  Code2,
  Server,
  Database,
  Lightbulb,
  ArrowUpRight,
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
    accentText: "text-primary",
    iconSurface: "border-primary/25 bg-primary/10 text-primary",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Designing clear REST endpoints, role-based access control, validation layers, and live WebSocket channels that handle edge cases cleanly.",
    tags: ["REST Endpoints", "Auth & RBAC", "WebSockets"],
    accentText: "text-accent-emerald",
    iconSurface: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald",
  },
  {
    icon: Database,
    title: "Database Modeling",
    desc: "Structuring normalized schemas, indexed queries, and safe migrations so application state stays consistent under real usage.",
    tags: ["Schema Design", "Indexing", "Migrations"],
    accentText: "text-accent-violet",
    iconSurface: "border-accent-violet/25 bg-accent-violet/10 text-accent-violet",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Scoping practical workflows from problem statement to deployment, prioritizing clarity, speed, and maintainability over unnecessary complexity.",
    tags: ["Clear Scope", "Maintainability", "Shipped Value"],
    accentText: "text-primary",
    iconSurface: "border-primary/25 bg-primary/10 text-primary",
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

export function About() {
  const reducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const summaryItems = [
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
      iconClass: "text-accent-violet",
      onClick: () => scrollTo("about-focus"),
    },
    {
      icon: Award,
      value: 2,
      label: "Certs",
      iconClass: "text-accent-emerald",
      onClick: () => scrollTo("experience"),
    },
  ];

  return (
    <section id="about" className="py-5 sm:py-7 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-frame rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden">
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Who I am &"
            titleAccent="how I work"
            lead="Software Engineering student in Addis Ababa building dependable interfaces, REST APIs, and database-backed products."
            align="left"
            accentTone="primary"
          />

          {/* Editorial Bio + Summary Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 sm:pb-12 border-b border-border">
            <m.div
              initial={reducedMotion ? false : { y: 10 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 max-w-[64ch] space-y-5 border-l-2 border-primary/40 pl-5 sm:pl-7 text-left"
            >
              {bioParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-sans text-[15.5px] sm:text-[17px] font-normal text-ink-secondary leading-[1.78]"
                >
                  {paragraph}
                </p>
              ))}
            </m.div>

            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              {/* Compact factual stats cards — full labels visible on all screens */}
              <div className="flex flex-wrap lg:flex-col gap-2.5">
                {summaryItems.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <button
                      key={stat.label}
                      type="button"
                      onClick={stat.onClick}
                      className="group flex-1 min-w-[118px] lg:flex-none flex items-center justify-between gap-2.5 px-3.5 sm:px-4 py-3 rounded-xl border border-border bg-surface-sunken/80 hover:bg-surface-raised/70 hover:border-border-strong transition-all cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <StatIcon
                          size={15}
                          className={`${stat.iconClass} shrink-0`}
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-sm font-medium text-ink-secondary group-hover:text-foreground transition-colors whitespace-nowrap">
                          {stat.label}
                        </span>
                      </div>
                      <span className="font-display text-base sm:text-lg font-bold text-foreground tabular-nums shrink-0">
                        {stat.value}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="sm:flex-1 lg:flex-none inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-colors cursor-pointer active:scale-[0.98] whitespace-nowrap"
                >
                  <span>See my projects</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="sm:flex-1 lg:flex-none inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-border-strong bg-surface-sunken/70 hover:bg-surface-raised hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm transition-colors cursor-pointer active:scale-[0.98] whitespace-nowrap"
                >
                  Get in touch
                </button>
              </div>
            </div>
          </div>

          {/* What I focus on — Clean Architectural Working Approach Grid */}
          <div id="about-focus" className="pt-10 sm:pt-12 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-5 h-[1.5px] bg-primary" />
                <h3 className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-primary">
                  What I focus on
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                0{pillars.length} Engineering Pillars
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <m.article
                    key={p.title}
                    initial={reducedMotion ? false : { y: 10 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.35,
                      delay: i * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group rounded-2xl border border-border bg-surface-sunken/75 hover:bg-surface-raised/65 hover:border-border-strong p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span
                          className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${p.iconSurface}`}
                        >
                          <Icon size={18} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
                          0{i + 1}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-sm text-ink-secondary leading-relaxed">{p.desc}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-border-subtle">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full border border-border bg-surface/80 font-mono text-[11px] font-medium text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </m.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
