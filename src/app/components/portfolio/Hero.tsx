import { m, useReducedMotion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, FileText } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { Magnetic } from "./Magnetic";
import { BeamBorder } from "./BeamBorder";
import { scrollToSection } from "../../utils/springPhysics";

interface HeroProps {
  onOpenResume: () => void;
}

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yerosan-girma-30005b37a", label: "LinkedIn" },
  { icon: Mail, href: "mailto:yerosang463@gmail.com", label: "Email" },
];

const marqueeItems = [
  "Interface Systems",
  "REST & Real-Time APIs",
  "Structured Data",
  "React & TypeScript",
  "Node.js & Express",
  "PostgreSQL & MongoDB",
  "WebSockets & Socket.IO",
  "Full-Stack Engineering",
];

export function Hero({ onOpenResume }: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section
        id="home"
        className="relative flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 min-h-[100svh] lg:min-h-[92svh] overflow-hidden"
      >
        {/* Architectural 3D perspective floor grid + pointer radial spotlight inspired by reference */}
        <div
          aria-hidden="true"
          className="hero-floor-grid pointer-events-none absolute inset-x-0 bottom-0 h-[48%] lg:h-[60%] opacity-65 dark:opacity-55"
        />
        <div aria-hidden="true" className="hero__spot" />

        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial copy column — immediate render at opacity 1 for fast FCP/LCP */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Eyebrow row */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-5">
                <span className="font-mono text-xs font-bold tracking-[0.16em] uppercase text-foreground">
                  Hello, I&apos;m
                </span>
                <span aria-hidden="true" className="text-ink-muted">
                  —
                </span>
                <span className="font-mono text-xs font-semibold tracking-[0.15em] uppercase text-primary">
                  Software Engineering · Full-Stack Developer
                </span>
              </div>

              {/* Monumental stacked name composition with masked GPU slide reveal */}
              <h1 className="type-display text-foreground mb-5">
                <span className="block overflow-hidden pb-1">
                  <m.span
                    initial={reducedMotion ? false : { y: "28%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    Yerosan
                  </m.span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <m.span
                    initial={reducedMotion ? false : { y: "28%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="block font-editorial text-[1.08em] font-normal text-primary"
                  >
                    Girma
                  </m.span>
                </span>
              </h1>

              {/* Headline */}
              <p className="text-xl sm:text-2xl font-display font-semibold text-foreground tracking-tight leading-[1.3] mb-3.5 max-w-[36ch]">
                Crafting fast, reliable web apps{" "}
                <span className="text-ink-secondary">from clean UI to API.</span>
              </p>

              {/* Supporting copy */}
              <p className="type-body text-ink-secondary mb-7 max-w-[50ch]">
                I focus on responsive user interfaces, predictable backend services, and real-time
                features built for everyday use.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-8 w-full sm:w-auto">
                <Magnetic strength={0.26} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects")}
                    className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96] cursor-pointer group shadow-[0_12px_30px_-10px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                  >
                    <BeamBorder
                      colorFrom="#fff7df"
                      colorTo="var(--accent-violet)"
                      duration={4.5}
                      thickness={2}
                      arc={130}
                      radius={999}
                      className="z-10 opacity-85"
                    />
                    <span className="relative z-20">View Projects</span>
                    <ArrowRight
                      size={15}
                      className="relative z-20 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </Magnetic>

                <Magnetic strength={0.2} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-border-strong bg-surface/85 hover:bg-surface-raised hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96] cursor-pointer"
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>View CV</span>
                  </button>
                </Magnetic>
              </div>

              {/* 1px Top-Bordered Factual Metadata Strip (inspired by reference hero facts) */}
              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-5 border-t border-border w-full max-w-xl mb-6">
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Focus
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-primary mt-0.5">
                    UI to Live APIs
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Education
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-accent-violet mt-0.5">
                    B.Sc. Software Eng.
                  </dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Based In
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-foreground mt-0.5 tabular-nums">
                    Addis Ababa · GMT+3
                  </dd>
                </div>
              </dl>

              {/* Circular Social Controls + Open to opportunities badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                {socials.map((s) => (
                  <Magnetic key={s.label} strength={0.28}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      className="w-10 h-10 rounded-full border border-border bg-surface/85 flex items-center justify-center text-ink-secondary hover:text-primary hover:border-primary/60 hover:-translate-y-0.5 active:scale-[0.95] transition-all cursor-pointer shrink-0"
                      aria-label={s.label}
                    >
                      <s.icon size={16} aria-hidden="true" />
                    </a>
                  </Magnetic>
                ))}

                <span className="inline-flex items-center gap-2 px-3.5 h-10 rounded-full bg-surface/85 border border-border font-mono text-[11px] font-medium text-ink-secondary ml-0.5">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-emerald" />
                  </span>
                  <span>Open to opportunities</span>
                </span>
              </div>
            </div>

            {/* Depth-layered Portrait Panel (delegated [data-tilt] spring physics + orbiting border beam) */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[390px]">
                {/* Architectural offset backplate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-primary/25 bg-primary/[0.04] translate-x-3 translate-y-3"
                />

                {/* Top-left floating pillar chip (desktop/tablet) */}
                <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/95 border border-border-strong shadow-[var(--shadow-card)] font-mono text-[11px] font-semibold text-foreground absolute -top-3.5 -left-4 z-30 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-violet shrink-0" aria-hidden="true" />
                  <span>Interface Systems</span>
                </div>

                {/* Bottom-right floating pillar chip (desktop/tablet) */}
                <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/95 border border-border-strong shadow-[var(--shadow-card)] font-mono text-[11px] font-semibold text-foreground absolute -bottom-3.5 -right-3 z-30 pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span>REST &amp; Real-Time APIs</span>
                </div>

                {/* Main portrait monolith */}
                <div
                  data-tilt
                  className="portrait-monolith relative z-10 aspect-[4/5] border border-border-strong"
                >
                  <BeamBorder
                    colorFrom="var(--primary)"
                    colorTo="var(--accent-violet)"
                    duration={7}
                    thickness={2.5}
                    arc={160}
                    radius={24}
                    className="z-[25]"
                  />
                  <OptimizedPicture
                    src={heroImg}
                    alt="Yerosan Girma"
                    sizes="(max-width: 640px) 330px, 400px"
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    width={400}
                    height={500}
                    className="w-full h-full object-cover object-[center_14%] select-none brightness-[0.94] contrast-[1.05] saturate-[0.92]"
                  />

                  <div className="pointer-events-none absolute inset-x-3.5 bottom-4 z-20 flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-surface/92 dark:bg-[#070a12]/85 backdrop-blur-md border border-border-strong/70 shadow-lg">
                    <div className="text-left min-w-0">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                        Haramaya University
                      </p>
                      <p className="text-xs font-semibold text-foreground truncate">
                        Product &amp; Systems Builder
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-sunken border border-border font-mono text-[10px] font-semibold text-ink-secondary shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
                      Structured Data
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reference-style desktop scroll indicator */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col items-center gap-2 pointer-events-none select-none absolute bottom-5 left-1/2 -translate-x-1/2 z-10"
        >
          <span className="font-mono text-[10px] font-semibold tracking-[0.26em] uppercase text-ink-muted">
            Scroll
          </span>
          <span className="hero__scroll-line" />
        </div>
      </section>

      {/* Restrained architectural capabilities marquee divider */}
      <div
        aria-hidden="true"
        className="marquee-track border-y border-border bg-surface-sunken/90 py-3.5 overflow-hidden select-none"
      >
        <div className="animate-marquee flex items-center gap-8 w-max">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight text-ink-secondary">
                {item}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  idx % 3 === 0
                    ? "bg-primary"
                    : idx % 3 === 1
                      ? "bg-accent-violet"
                      : "bg-accent-emerald"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
