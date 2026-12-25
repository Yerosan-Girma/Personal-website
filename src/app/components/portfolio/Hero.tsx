import { useEffect, useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router";
import { useReducedMotion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, FileText, Download } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { ParallaxMedia } from "./ParallaxMedia";
import { ParallaxSection } from "./ParallaxSection";
import { ImageReveal } from "./ImageReveal";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "./Reveal";
import { CountUp } from "./CountUp";
import { Magnetic } from "./Magnetic";
import { BeamBorder } from "./BeamBorder";
import { scrollToSection } from "../../utils/springPhysics";
import { projects } from "../../data/projects";
import { resumeData } from "../../../data/resumeData";

const PDFDownloader = lazy(() =>
  import("./PDFDownloader").then((m) => ({ default: m.PDFDownloader }))
);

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

export function Hero() {
  const navigate = useNavigate();
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const handleDownloadPDF = () => {
    setIsGeneratingPDF(true);
    // This will be handled by the PDFDownloader component
  };
  return (
    <>
      <section
        id="home"
        className="relative flex flex-col justify-center pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-32 lg:pb-24 min-h-[100dvh] overflow-hidden"
      >
        {/* Architectural 3D perspective floor grid + ambient orbs + pointer radial spotlight */}
        <ParallaxSection
          distance={16}
          offset={["start start", "end start"]}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] lg:h-[60%]"
          innerClassName="w-full h-full"
        >
          <div
            aria-hidden="true"
            className="hero-floor-grid w-full h-full opacity-75 dark:opacity-65"
          />
        </ParallaxSection>
        <div className="hero__orb hero__orb--one" aria-hidden="true" />
        <div className="hero__orb hero__orb--two" aria-hidden="true" />
        <div aria-hidden="true" className="hero__spot" />

        <div className="w-full mx-auto px-4 sm:px-7 lg:px-10 xl:px-14 relative z-10">
          <div className="grid min-w-0 grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
            {/* Editorial copy column with Haven Café-inspired sequential entrance */}
            <StaggerContainer
              immediate
              delayChildren={0.04}
              staggerChildren={0.07}
              className="min-w-0 lg:col-span-7 flex flex-col items-start text-left"
            >
              {/* Animated Greeting + Role Eyebrow */}
              <StaggerItem className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mb-4 sm:mb-5">
                <GreetingCycle />
                <span aria-hidden="true" className="text-ink-muted">
                  —
                </span>
                <span className="min-w-0 max-w-full font-mono text-xs font-bold tracking-[0.14em] sm:tracking-[0.16em] uppercase text-primary">
                  Full-Stack Developer · Software Engineering
                </span>
              </StaggerItem>

              {/* Monumental unified geometric display name */}
              <h1
                aria-label="Yerosan Girma"
                className="type-display text-foreground mb-4 sm:mb-5"
              >
                <StaggerItem as="span" className="block pb-0.5 font-bold">
                  Yerosan
                </StaggerItem>
                <StaggerItem as="span" className="hero-name-outline block pb-1.5 font-bold">
                  Girma
                </StaggerItem>
              </h1>

              {/* Sharpened engineering headline */}
              <StaggerItem>
                <p className="text-[17px] sm:text-2xl lg:text-[26px] font-display font-bold text-foreground tracking-tight leading-[1.3] sm:leading-[1.28] mb-3 max-w-[36ch]">
                  I build full-stack web products engineered for{" "}
                  <span className="text-ink-secondary font-semibold">speed, clarity, and real-world use.</span>
                </p>
              </StaggerItem>

              {/* Concise factual portfolio introduction */}
              <StaggerItem>
                <p className="type-body text-ink-secondary mb-6 sm:mb-7 max-w-[58ch]">
                  4th-year Software Engineering student at{" "}
                  <strong className="font-bold text-foreground">Haramaya University</strong>{" "}
                  shipping{" "}
                  <strong className="font-bold text-foreground">Kiray Bet</strong>,{" "}
                  <strong className="font-bold text-foreground">TeamFlow</strong>,{" "}
                  <strong className="font-bold text-foreground">Digital Equb</strong>, and{" "}
                  <strong className="font-bold text-foreground">WabiSeminar Live</strong>.
                </p>
              </StaggerItem>

              {/* Primary & Secondary CTAs */}
              <StaggerItem className="w-full sm:w-auto">
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 mb-6 sm:mb-7 w-full sm:w-auto">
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
                      onClick={() => navigate("/resume")}
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <FileText size={14} aria-hidden="true" />
                      <span>View CV</span>
                    </button>
                  </Magnetic>

                  <Magnetic strength={0.2} className="w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={handleDownloadPDF}
                      disabled={isGeneratingPDF}
                      className="btn-secondary w-full sm:w-auto"
                    >
                      <Download size={14} aria-hidden="true" />
                      <span>{isGeneratingPDF ? "Generating..." : "Download CV"}</span>
                    </button>
                  </Magnetic>
                </div>
              </StaggerItem>

              {isGeneratingPDF && (
                <Suspense fallback={null}>
                  <PDFDownloader
                    data={resumeData}
                    onComplete={() => setIsGeneratingPDF(false)}
                  />
                </Suspense>
              )}

              {/* 1px Top-Bordered Factual Metadata Strip */}
              <StaggerItem className="w-full max-w-2xl">
                <dl className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-start gap-x-4 sm:gap-x-8 gap-y-3 sm:gap-y-4 pt-4 sm:pt-5 border-t border-border w-full mb-5 sm:mb-6">
                  <div>
                    <dt className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                      Projects
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-bold text-primary mt-0.5 tabular-nums">
                      <CountUp value={projects.length} suffix=" shipped" immediate />
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                      Education
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-bold text-accent-violet mt-0.5">
                      B.Sc. Software Eng. · 4th Yr
                    </dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                      Based In
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-bold text-foreground mt-0.5 tabular-nums">
                      Ethiopia · GMT+3
                    </dd>
                  </div>
                </dl>
              </StaggerItem>

              {/* Circular Social Controls */}
              <StaggerItem>
                <div className="flex flex-wrap items-center gap-2.5">
                  {socials.map((s) => (
                    <Magnetic key={s.label} strength={0.28}>
                      <a
                        href={s.href}
                        target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-border bg-surface/85 flex items-center justify-center text-ink-secondary hover:text-primary hover:border-primary/60 hover:-translate-y-0.5 active:scale-[0.95] transition-all cursor-pointer shrink-0"
                        aria-label={s.label}
                      >
                        <s.icon size={16} aria-hidden="true" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </StaggerItem>
            </StaggerContainer>

            {/* Clean full-height Profile Portrait Panel — single ImageReveal, zero double nesting */}
            <div className="min-w-0 lg:col-span-5 relative flex items-stretch justify-center lg:justify-end">
              <div className="hero-portrait-stage w-full flex items-stretch justify-center lg:justify-end">
                <div
                  data-tilt
                  className="portrait-monolith relative z-10 w-full aspect-[4/4.2] sm:aspect-[4/4.4] lg:aspect-auto lg:h-[calc(100svh-8.5rem)] lg:min-h-[520px] lg:max-h-[820px] border border-border-strong"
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
                    <ImageReveal immediate direction="up" delay={100} className="w-full h-full">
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
              </div>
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
          className="marquee-track border-y border-border bg-surface py-3 sm:py-4 overflow-hidden select-none"
        >
          <div className="animate-marquee flex items-center gap-8 sm:gap-10 w-max">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center gap-8 sm:gap-10 shrink-0">
                <span className="font-display text-sm sm:text-[19px] font-bold tracking-tight text-foreground">
                  {item}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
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
