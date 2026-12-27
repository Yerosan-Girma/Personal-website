import {
  Code2,
  Server,
  Database,
  Lightbulb,
  ArrowUpRight,
  FolderGit2,
  Github,
  Briefcase,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { ResponsiveContainer } from "./ResponsiveContainer";
import { SlideUp, StaggerContainer, StaggerItem } from "./Reveal";
import { CountUp } from "./CountUp";
import { Magnetic } from "./Magnetic";
import { scrollToSection } from "../../utils/springPhysics";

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
    I&apos;m in my{" "}
    <strong className="font-bold text-foreground">4th year</strong> of a{" "}
    <strong className="font-bold text-foreground">B.Sc. in Software Engineering</strong> at{" "}
    <strong className="font-bold text-primary sm:whitespace-nowrap">
      Haramaya University
    </strong>
    , Ethiopia. My path into
    engineering began with genuine curiosity about how the digital products people rely on every
    day are designed and built beneath the surface.
  </>,
  <>
    I build full-stack products with{" "}
    <strong className="font-bold text-foreground">React and TypeScript</strong> on the
    frontend,{" "}
    <strong className="font-bold text-primary">Node.js and Express</strong> for REST APIs and
    real-time WebSocket workflows, and{" "}
    <strong className="font-bold text-foreground">PostgreSQL and MongoDB</strong> for reliable
    data modeling across my shipped portfolio projects.
  </>,
  <>
    Between builds, I study software architecture, refine existing systems for clarity and
    performance, and turn practical everyday problems into dependable software. I&apos;m currently
    open to{" "}
    <strong className="font-bold text-primary">full-stack engineering roles</strong>,
    internships, and collaborative projects.
  </>,
];

export function About() {
  const summaryItems = [
    {
      icon: FolderGit2,
      value: "7+",
      label: "Projects",
      iconClass: "text-primary",
      onClick: () => scrollToSection("projects"),
    },
    {
      icon: Github,
      value: "20+",
      label: "GitHub",
      iconClass: "text-accent-violet",
      onClick: () => window.open("https://github.com/Yerosan-Girma", "_blank", "noopener,noreferrer"),
    },
    {
      icon: Briefcase,
      value: "2+",
      label: "Experience",
      iconClass: "text-accent-emerald",
      onClick: () => scrollToSection("experience"),
    },
  ];

  return (
    <section id="about" className="relative">
      <ResponsiveContainer>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Who I am &"
            titleAccent="how I work"
            lead="Building dependable interfaces, REST APIs, and database-backed products that hold up in real use."
            align="left"
            accentTone="primary"
          />

          {/* Editorial Bio + Summary Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 pb-8 sm:pb-12 border-b border-border">
            <StaggerContainer
              className="lg:col-span-8 max-w-[64ch] lg:border-l-2 border-primary/40 lg:pl-7 text-left space-y-5"
              delayChildren={0.04}
            >
              {bioParagraphs.map((paragraph, idx) => (
                <StaggerItem key={idx}>
                  <p className="font-sans text-[clamp(1rem,4.3vw,1.125rem)] lg:text-[17.5px] lg:font-medium text-ink-secondary leading-[1.7] lg:leading-[1.78] max-lg:[&_strong]:font-medium">
                    {paragraph}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="lg:col-span-4 flex flex-col justify-between gap-5">
              {/* The three statistics share a single row on mobile. */}
              <StaggerContainer
                className="grid grid-cols-3 lg:flex lg:flex-col gap-1 lg:gap-2.5"
                delayChildren={0.04}
              >
                {summaryItems.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <StaggerItem
                      key={stat.label}
                      className="@container min-w-0 lg:flex-none"
                    >
                      <button
                        type="button"
                        onClick={stat.onClick}
                        data-tilt
                        className="group w-full min-h-[58px] flex flex-col-reverse lg:flex-row items-center lg:justify-between gap-1 lg:gap-2 py-2 lg:px-4 lg:py-3.5 rounded-2xl lg:border border-border-strong lg:border-l-4 border-l-primary lg:bg-surface-sunken/90 lg:shadow-[var(--lift-1),var(--edge-light)] lg:hover:bg-surface-raised/80 hover:border-primary/50 hover:border-l-primary lg:hover:shadow-[var(--lift-2),var(--edge-light)] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer text-left h-full"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <StatIcon
                            size={16}
                            className={`${stat.iconClass} shrink-0 hidden sm:block`}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold text-ink-secondary group-hover:text-foreground transition-colors leading-snug">
                            {stat.label}
                          </span>
                        </div>
                        <span className="font-display text-2xl lg:text-xl font-bold text-foreground tabular-nums shrink-0">
                          <CountUp value={stat.value} />
                        </span>
                      </button>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              {/* Action buttons */}
              <SlideUp delay={80} className="flex flex-wrap lg:flex-col gap-2.5">
                <Magnetic strength={0.22} className="grow lg:grow-0">
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects")}
                    className="btn-primary w-full max-lg:px-3 max-[360px]:text-sm whitespace-nowrap"
                  >
                    <span>See my projects</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="btn-secondary grow lg:grow-0 max-lg:px-3 max-lg:bg-transparent max-lg:shadow-none whitespace-nowrap"
                >
                  Get in touch
                </button>
              </SlideUp>
            </div>
          </div>

          {/* What I focus on — Clean Architectural Working Approach Grid */}
          <div id="about-focus" className="pt-8 sm:pt-12 text-left">
            <SlideUp className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="block w-5 h-[1.5px] bg-primary" />
                <h3 className="font-mono text-sm sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-primary">
                  What I focus on
                </h3>
              </div>
              <span className="font-mono text-sm sm:text-xs text-ink-muted tabular-nums">
                0{pillars.length} Engineering Pillars
              </span>
            </SlideUp>

            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6 lg:gap-5"
            >
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <StaggerItem key={p.title} className="h-full">
                    <article
                      data-tilt
                      className="group @container card-base mobile-plain lg:overflow-hidden h-full lg:p-7 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-3 lg:mb-4">
                          <span
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${p.iconSurface}`}
                          >
                            <Icon size={18} strokeWidth={2} aria-hidden="true" />
                          </span>
                          <span className="font-mono text-sm sm:text-xs font-bold text-ink-muted tabular-nums">
                            0{i + 1}
                          </span>
                        </div>

                        <h4 className="font-display text-[19px] sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {p.title}
                        </h4>
                        <p className="text-base lg:text-[15.5px] text-ink-secondary leading-[1.68]">{p.desc}</p>
                      </div>

                      <div className="flex flex-wrap gap-x-3 gap-y-1 lg:gap-1.5 mt-3 lg:mt-5 lg:pt-4 lg:border-t border-border-subtle">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="lg:px-3 lg:py-1 lg:rounded-full lg:border border-border lg:bg-surface-sunken font-mono text-sm lg:text-xs font-medium text-ink-muted lg:text-ink-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <i className="process-line hidden lg:block" aria-hidden="true" />
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
      </ResponsiveContainer>
    </section>
  );
}
