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
import { FadeIn, ScrollReveal, SlideUp, StaggerContainer, StaggerItem } from "./Reveal";
import { CountUp } from "./CountUp";
import { Magnetic } from "./Magnetic";
import { projects } from "../../data/projects";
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
  const summaryItems = [
    {
      icon: FolderGit2,
      value: projects.length,
      label: "Projects",
      iconClass: "text-primary",
      onClick: () => scrollToSection("projects"),
    },
    {
      icon: Layers,
      value: pillars.length,
      label: "Pillars",
      iconClass: "text-accent-violet",
      onClick: () => scrollToSection("about-focus"),
    },
    {
      icon: Award,
      value: 2,
      label: "Certs",
      iconClass: "text-accent-emerald",
      onClick: () => scrollToSection("experience"),
    },
  ];

  return (
    <section id="about" className="relative">
      <div className="max-w-[1216px] mx-auto px-2 sm:px-3 lg:px-4 relative z-10">
        <div className="section-frame">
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
            <ScrollReveal
              variant="slideInLeft"
              mobileVariant="slideInUp"
              className="lg:col-span-8 max-w-[64ch] border-l-2 border-primary/40 pl-5 sm:pl-7 text-left"
            >
              <StaggerContainer className="space-y-5" delayChildren={0.05} staggerChildren={0.09}>
                {bioParagraphs.map((paragraph, idx) => (
                  <StaggerItem key={idx} variant="slideInUp">
                    <p className="font-sans text-[15.5px] sm:text-[17px] font-normal text-ink-secondary leading-[1.78]">
                      {paragraph}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </ScrollReveal>

            <ScrollReveal
              variant="slideInRight"
              mobileVariant="slideInUp"
              delay={80}
              className="lg:col-span-4 flex flex-col justify-between gap-5"
            >
              {/* Compact factual stats cards — full labels visible on all screens */}
              <StaggerContainer
                className="flex flex-wrap lg:flex-col gap-2.5"
                delayChildren={0.08}
                staggerChildren={0.065}
              >
                {summaryItems.map((stat) => {
                  const StatIcon = stat.icon;
                  return (
                    <StaggerItem key={stat.label} variant="scale" className="flex-1 min-w-[118px] lg:flex-none">
                      <button
                        type="button"
                        onClick={stat.onClick}
                        data-tilt
                        className="group w-full flex items-center justify-between gap-2.5 px-3.5 sm:px-4 py-3.5 rounded-2xl border border-border-strong border-l-4 border-l-primary bg-surface-sunken/90 shadow-[var(--lift-1),var(--edge-light)] hover:bg-surface-raised/80 hover:border-primary/50 hover:border-l-primary hover:shadow-[var(--lift-2),var(--edge-light)] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer text-left"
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
                          <CountUp value={stat.value} />
                        </span>
                      </button>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>

              {/* Action buttons */}
              <SlideUp delay={160} className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                <Magnetic strength={0.22} className="sm:flex-1 lg:flex-none">
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects")}
                    className="btn-primary w-full whitespace-nowrap"
                  >
                    <span>See my projects</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                </Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="btn-secondary sm:flex-1 lg:flex-none whitespace-nowrap"
                >
                  Get in touch
                </button>
              </SlideUp>
            </ScrollReveal>
          </div>

          {/* What I focus on — Clean Architectural Working Approach Grid */}
          <div id="about-focus" className="pt-10 sm:pt-12 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <ScrollReveal variant="widthExpand" delay={20}>
                  <span aria-hidden="true" className="block w-5 h-[1.5px] bg-primary" />
                </ScrollReveal>
                <FadeIn delay={60}>
                  <h3 className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-primary">
                    What I focus on
                  </h3>
                </FadeIn>
              </div>
              <FadeIn delay={100}>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  0{pillars.length} Engineering Pillars
                </span>
              </FadeIn>
            </div>

            <StaggerContainer
              className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
              staggerChildren={0.08}
            >
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <StaggerItem key={p.title} variant="slideInUp" className="h-full">
                    <article
                      data-tilt
                      className="group card-base overflow-hidden h-full p-6 sm:p-7 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${p.iconSurface}`}
                          >
                            <Icon size={18} strokeWidth={2} aria-hidden="true" />
                          </span>
                          <span className="font-mono text-xs font-bold text-ink-muted tabular-nums">
                            0{i + 1}
                          </span>
                        </div>

                        <h4 className="font-display text-lg sm:text-xl font-extrabold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {p.title}
                        </h4>
                        <p className="text-sm text-ink-secondary leading-relaxed">{p.desc}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-border-subtle">
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full border border-border bg-surface-sunken font-mono text-[11px] font-medium text-ink-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <i className="process-line" aria-hidden="true" />
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
