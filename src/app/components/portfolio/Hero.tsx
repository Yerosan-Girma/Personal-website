import { useEffect, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, FileText } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { Magnetic } from "./Magnetic";
import { BeamBorder } from "./BeamBorder";
import { scrollToSection } from "../../utils/springPhysics";
import { projects } from "../../data/projects";

interface HeroProps {
  onOpenResume: () => void;
}

const greetings = ["Hello", "Selam", "Akkam", "Bonjour", "Ciao", "Hola"];

function GreetingCycle() {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    let swapTimer = 0;
    const interval = window.setInterval(() => {
      setFadingOut(true);
      swapTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % greetings.length);
        setFadingOut(false);
      }, 260);
    }, 2400);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
    };
  }, [reducedMotion]);

  return (
    <span
      aria-live="polite"
      className={`inline-block min-w-[6.8ch] font-mono text-xs font-bold tracking-[0.16em] uppercase text-foreground transition-all duration-300 ${
        fadingOut ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      {greetings[index]}
    </span>
  );
}

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yerosan-girma-30005b37a", label: "LinkedIn" },
  { icon: Mail, href: "mailto:yerosang463@gmail.com", label: "Email" },
];

const marqueeItems = [
  "React & TypeScript",
  "Node.js & Express",
  "PostgreSQL & MongoDB",
  "REST & Real-Time APIs",
  "WebSockets & Socket.IO",
  "Prisma & Mongoose",
  "Responsive UI Systems",
  "Full-Stack Engineering",
];

export function Hero({ onOpenResume }: HeroProps) {
  const reducedMotion = useReducedMotion();

  return (
    <>
      <section
        id="home"
        className="relative flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-32 lg:pb-24 min-h-[100dvh] overflow-hidden"
      >
        {/* Architectural 3D perspective floor grid + pointer radial spotlight inspired by reference */}
        <div
          aria-hidden="true"
          className="hero-floor-grid pointer-events-none absolute inset-x-0 bottom-0 h-[48%] lg:h-[60%] opacity-65 dark:opacity-55"
        />
        <div aria-hidden="true" className="hero__spot" />

        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 items-center">
            {/* Editorial copy column — immediate render at opacity 1 for fast FCP/LCP */}
            <div className="min-w-0 lg:col-span-6 flex flex-col items-start text-left">
              {/* Animated Greeting + Role Eyebrow */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-5">
                <GreetingCycle />
                <span aria-hidden="true" className="text-ink-muted">
                  —
                </span>
                <span className="min-w-0 max-w-full font-mono text-xs font-semibold tracking-[0.15em] uppercase text-primary">
                  Full-Stack Developer · Software Engineering
                </span>
              </div>

              {/* Monumental unified geometric display name */}
              <h1 className="type-display text-foreground mb-5">
                <span className="block overflow-hidden pb-0.5">
                  <m.span
                    initial={reducedMotion ? false : { y: "28%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="block font-extrabold"
                  >
                    Yerosan
                  </m.span>
                </span>
                <span className="block overflow-hidden pb-1.5">
                  <m.span
                    initial={reducedMotion ? false : { y: "28%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="hero-name-outline block font-extrabold"
                  >
                    Girma
                  </m.span>
                </span>
              </h1>

              {/* Sharpened engineering headline */}
              <p className="text-xl sm:text-2xl font-display font-semibold text-foreground tracking-tight leading-[1.3] mb-3.5 max-w-[34ch]">
                I build full-stack web products engineered for{" "}
                <span className="text-ink-secondary">speed, clarity, and real-world use.</span>
              </p>

              {/* Concise factual portfolio introduction */}
              <p className="type-body text-ink-secondary mb-7 max-w-[52ch]">
                B.Sc. Software Engineering student in Addis Ababa shipping React, TypeScript, Node.js,
                and PostgreSQL/MongoDB platforms across{" "}
                <strong className="font-semibold text-foreground">Kiray Bet</strong>,{" "}
                <strong className="font-semibold text-foreground">TeamFlow</strong>,{" "}
                <strong className="font-semibold text-foreground">Digital Equb</strong>, and{" "}
                <strong className="font-semibold text-foreground">WabiSeminar Live</strong>.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-7 w-full sm:w-auto">
                <Magnetic strength={0.26} className="w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => scrollToSection("projects")}
                    className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.96] cursor-pointer group shadow-[0_12px_30px_-10px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                  >
                    <BeamBorder
                      colorFrom="#fff0e8"
                      colorTo="var(--primary)"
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

              {/* 1px Top-Bordered Factual Metadata Strip */}
              <dl className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-start gap-x-7 gap-y-4 pt-5 border-t border-border w-full max-w-xl mb-6">
                <div>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Projects
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-primary mt-0.5 tabular-nums">
                    {projects.length} shipped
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

              {/* Circular Social Controls */}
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
              </div>
            </div>

            {/* Clean full-height Profile Portrait Panel — zero overlay text/chips */}
            <div className="min-w-0 lg:col-span-6 relative flex items-stretch justify-center lg:justify-end">
              <div
                data-tilt
                className="portrait-monolith relative z-10 w-full aspect-[4/5] sm:aspect-[4/4.4] lg:aspect-auto lg:h-[calc(100svh-8.5rem)] lg:min-h-[500px] lg:max-h-[780px] border border-border-strong"
              >
                <BeamBorder
                  colorFrom="var(--primary)"
                  colorTo="#f07048"
                  duration={7}
                  thickness={2.5}
                  arc={160}
                  radius={24}
                  className="z-[25]"
                />
                <OptimizedPicture
                  src={heroImg}
                  alt="Yerosan Girma"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 680px"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full h-full object-cover object-[center_16%] select-none brightness-[0.95] contrast-[1.04] saturate-[0.94]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Reference-style desktop scroll indicator */}
        <div
          aria-hidden="true"
          className="hidden lg:flex flex-col items-center gap-1.5 pointer-events-none select-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10"
        >
          <span className="font-mono text-[10px] font-semibold tracking-[0.26em] uppercase text-ink-muted">
            Scroll
          </span>
          <span className="hero__scroll-line !h-6" />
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
