import { useEffect, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, FileText } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { ParallaxMedia } from "./ParallaxMedia";
import { ParallaxSection } from "./ParallaxSection";
import { ImageReveal } from "./ImageReveal";
import {
  EASE_OUT_EXPO,
  FadeIn,
  ScrollReveal,
  SlideUp,
  StaggerContainer,
  StaggerItem,
} from "./Reveal";
import { CountUp } from "./CountUp";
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
        <ParallaxSection
          distance={16}
          offset={["start start", "end start"]}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] lg:h-[60%]"
          innerClassName="w-full h-full"
        >
          <div
            aria-hidden="true"
            className="hero-floor-grid w-full h-full opacity-65 dark:opacity-55"
          />
        </ParallaxSection>
        <div aria-hidden="true" className="hero__spot" />

        <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 items-center">
            {/* Editorial copy column with a coordinated entrance */}
            <div className="min-w-0 lg:col-span-7 flex flex-col items-start text-left">
              {/* Animated Greeting + Role Eyebrow */}
              <FadeIn immediate delay={20} className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-5">
                <GreetingCycle />
                <span aria-hidden="true" className="text-ink-muted">
                  —
                </span>
                <span className="min-w-0 max-w-full font-mono text-xs font-semibold tracking-[0.15em] uppercase text-primary">
                  Full-Stack Developer · Software Engineering
                </span>
              </FadeIn>

              {/* Monumental unified geometric display name */}
              <h1 className="type-display text-foreground mb-5">
                <span className="block overflow-hidden pb-0.5">
                  <m.span
                    initial={reducedMotion ? false : { y: "100%", opacity: 0.001 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: reducedMotion ? 0 : 0.78, ease: EASE_OUT_EXPO }}
                    className="block font-extrabold"
                  >
                    Yerosan
                  </m.span>
                </span>
                <span className="block overflow-hidden pb-1.5">
                  <m.span
                    initial={reducedMotion ? false : { y: "100%", opacity: 0.001 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.82,
                      delay: reducedMotion ? 0 : 0.09,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="hero-name-outline block font-extrabold"
                  >
                    Girma
                  </m.span>
                </span>
              </h1>

              {/* Sharpened engineering headline */}
              <SlideUp immediate delay={150} distance={16}>
                <p className="text-xl sm:text-2xl font-display font-semibold text-foreground tracking-tight leading-[1.3] mb-3.5 max-w-[34ch]">
                  I build full-stack web products engineered for{" "}
                  <span className="text-ink-secondary">speed, clarity, and real-world use.</span>
                </p>
              </SlideUp>

              {/* Concise factual portfolio introduction */}
              <SlideUp immediate delay={220} distance={16}>
                <p className="type-body text-ink-secondary mb-7 max-w-[52ch]">
                  B.Sc. Software Engineering student in Addis Ababa shipping React, TypeScript, Node.js,
                  and PostgreSQL/MongoDB platforms across{" "}
                  <strong className="font-semibold text-foreground">Kiray Bet</strong>,{" "}
                  <strong className="font-semibold text-foreground">TeamFlow</strong>,{" "}
                  <strong className="font-semibold text-foreground">Digital Equb</strong>, and{" "}
                  <strong className="font-semibold text-foreground">WabiSeminar Live</strong>.
                </p>
              </SlideUp>

              {/* Primary & Secondary CTAs */}
              <SlideUp immediate delay={280} distance={14} className="w-full sm:w-auto">
                <div className="flex flex-wrap items-center gap-3 mb-7 w-full sm:w-auto">
                  <Magnetic strength={0.26} className="w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      className="btn-primary relative overflow-hidden w-full sm:w-auto group"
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
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <FileText size={14} aria-hidden="true" />
                      <span>View CV</span>
                    </button>
                  </Magnetic>
                </div>
              </SlideUp>

              {/* 1px Top-Bordered Factual Metadata Strip */}
              <StaggerContainer
                as="dl"
                immediate
                delayChildren={0.32}
                staggerChildren={0.07}
                className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-start gap-x-7 gap-y-4 pt-5 border-t border-border w-full max-w-xl mb-6"
              >
                <StaggerItem>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Projects
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-primary mt-0.5 tabular-nums">
                    <CountUp value={projects.length} suffix=" shipped" immediate />
                  </dd>
                </StaggerItem>
                <StaggerItem>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Education
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-accent-violet mt-0.5">
                    B.Sc. Software Eng.
                  </dd>
                </StaggerItem>
                <StaggerItem className="col-span-2 sm:col-span-1">
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Based In
                  </dt>
                  <dd className="font-display text-sm sm:text-base font-bold text-foreground mt-0.5 tabular-nums">
                    Addis Ababa · GMT+3
                  </dd>
                </StaggerItem>
              </StaggerContainer>

              {/* Circular Social Controls */}
              <StaggerContainer
                immediate
                delayChildren={0.38}
                staggerChildren={0.055}
                className="flex flex-wrap items-center gap-2.5"
              >
                {socials.map((s) => (
                  <StaggerItem key={s.label} variant="scale">
                    <Magnetic strength={0.28}>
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
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            {/* Clean full-height Profile Portrait Panel — zero overlay text/chips */}
            <div className="min-w-0 lg:col-span-5 relative flex items-stretch justify-center lg:justify-end">
              <ScrollReveal
                immediate
                variant="scale"
                delay={100}
                className="w-full flex items-stretch justify-center lg:justify-end"
              >
                <div
                  data-tilt
                  className="portrait-monolith relative z-10 w-full aspect-[4/5] sm:aspect-[4/4.4] lg:aspect-auto lg:h-[calc(100svh-8.5rem)] lg:min-h-[500px] lg:max-h-[760px] border border-border-strong"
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
                  <ParallaxMedia className="absolute -inset-y-[18px] inset-x-0" distance={14}>
                    <ImageReveal immediate direction="up" delay={120} className="w-full h-full">
                      <OptimizedPicture
                        src={heroImg}
                        alt="Yerosan Girma"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 680px"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                        className="w-full h-full object-cover object-[center_16%] select-none brightness-[0.95] contrast-[1.04] saturate-[0.94]"
                      />
                    </ImageReveal>
                  </ParallaxMedia>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Reference-style desktop scroll indicator */}
        <FadeIn
          immediate
          delay={440}
          className="hidden lg:flex flex-col items-center gap-1.5 pointer-events-none select-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10"
        >
          <span className="font-mono text-[10px] font-semibold tracking-[0.26em] uppercase text-ink-muted">
            Scroll
          </span>
          <span className="hero__scroll-line !h-6" />
        </FadeIn>
      </section>

      {/* Restrained architectural capabilities marquee divider */}
      <FadeIn delay={60}>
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
      </FadeIn>
    </>
  );
}
