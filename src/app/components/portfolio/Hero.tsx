import { useEffect, useRef, type CSSProperties } from "react";
import { downloadCV } from "../../utils/downloadCV";
import { useNavigate } from "react-router";
import { Github, Linkedin, Mail, ArrowRight, FileText, Download } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { ImageReveal } from "./ImageReveal";
import { RevealWords } from "./RevealWords";
import { FadeIn } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { AnimatedButton } from "./AnimatedButton";
import { BeamBorder } from "./BeamBorder";
import { scrollToSection } from "../../utils/springPhysics";
import { SHIPPED_PROJECTS_COUNT } from "../../data/portfolioMeta";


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

function NameLine({ name, accent = false }: { name: string; accent?: boolean }) {
  return (
    <span aria-hidden="true" className={`name-line block ${accent ? "text-primary" : ""}`}>
      {Array.from(name, (letter, index) => (
        <span key={index} style={{ "--letter": index } as CSSProperties}>{letter}</span>
      ))}
    </span>
  );
}

export function Hero() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);

  // Decorative loops only run while their own region is visible.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const elements = [heroRef.current, ribbonRef.current].filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("motion-in-view", entry.isIntersecting);
      }
    }, { threshold: 0 });
    elements.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      elements.forEach((el) => el.classList.remove("motion-in-view"));
    };
  }, []);

  return (
    <>
      <section
        id="home"
        ref={heroRef}
        className="relative flex flex-col justify-start lg:justify-center pt-[clamp(5.5rem,11.5svh,7.5rem)] pb-10 sm:pb-16 lg:pt-28 lg:pb-20 lg:min-h-[min(100svh,850px)] overflow-hidden"
      >
        {/* Static floor grid avoids competing scroll-linked background layers. */}
        <div aria-hidden="true" className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-[60%]">
          <div className="hero-floor-grid w-full h-full opacity-75 dark:opacity-65" />
        </div>
        <div className="hero__orb hero__orb--one" aria-hidden="true" />
        <div className="hero__orb hero__orb--two" aria-hidden="true" />
        <div aria-hidden="true" className="hero__spot" />

        <div className="mobile-container hero-shell w-full mx-auto lg:px-10 xl:px-14 relative z-10">
          <div className="hero-layout grid min-w-0 grid-cols-[minmax(0,1fr)_23%] items-center gap-x-3 sm:gap-x-6 lg:grid-cols-12 lg:gap-12">
            <div className="contents lg:flex lg:col-span-7 min-w-0 lg:flex-col lg:items-start text-left">
              <div className="hero-greeting col-span-2 flex flex-wrap items-center gap-2.5 mb-5 lg:gap-2">
                <span className="font-mono text-sm lg:text-xs font-bold tracking-[0.12em] lg:tracking-[0.16em] uppercase text-foreground">
                  Hello
                </span>
                <span aria-hidden="true" className="text-ink-muted">—</span>
                <span className="inline-flex items-center gap-2 lg:hidden text-sm sm:text-base font-medium text-ink-secondary">
                  <span aria-hidden="true" className="size-2 rounded-full bg-accent-emerald" />
                  Open to opportunities
                </span>
                <span className="hidden lg:inline font-mono text-xs font-bold tracking-[0.16em] uppercase text-primary">
                  Full-Stack Developer · Software Engineering
                </span>
              </div>

              <div className="hero-identity min-w-0">
                <h1 aria-label="Yerosan Girma" className="type-display text-foreground lg:mb-5">
                  <NameLine name="Yerosan" />
                  <NameLine name="Girma" accent />
                </h1>
                <p className="lg:hidden mt-3 text-[clamp(1.125rem,5.35vw,1.625rem)] text-primary font-bold tracking-[-0.015em] leading-tight">
                  Full-Stack Developer{" "}
                  <span className="block mt-1 text-[clamp(0.875rem,3.95vw,1.125rem)] text-ink-secondary font-medium tracking-normal leading-snug">
                    Based in Ethiopia
                  </span>
                </p>
              </div>

              <div className="hero-summary col-span-2 mt-7 sm:mt-9 lg:mt-0 min-w-0 w-full">
                <div className="hero-copy">
                  <p className="hero-lead text-foreground mb-3">
                    <RevealWords text="I build web apps for" />{" "}
                    <span className="text-primary">
                      <RevealWords text="housing, teamwork, and live events." offset={5} />
                    </span>
                  </p>
                  <p className="hero-intro type-body text-ink-secondary mb-6 lg:mb-7 max-w-[58ch]">
                    I’m a fourth-year Software Engineering student at{" "}
                    <strong>Haramaya&nbsp;University</strong>.{" "}
                    <span className="max-lg:block">
                      I’ve shipped <strong>Kiray&nbsp;Bet</strong>, <strong>TeamFlow</strong>,{" "}
                      <strong>Digital&nbsp;Equb</strong>, and <strong>WabiSeminar&nbsp;Live</strong>.
                    </span>
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="hero-actions grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 mb-6 lg:mb-7 w-full sm:w-auto">
                  <Magnetic strength={0.26} className="col-span-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      className="btn-primary relative overflow-hidden w-full sm:w-auto group max-lg:h-[52px] max-lg:text-base"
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

                  <AnimatedButton
                    variant="secondary"
                    magneticStrength={0.2}
                    wrapperClassName="w-full sm:w-auto"
                    onClick={() => navigate("/resume")}
                    className="w-full sm:w-auto px-2 sm:px-6 max-lg:h-12 text-sm max-lg:bg-transparent max-lg:shadow-none"
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>View CV</span>
                  </AnimatedButton>

                  <AnimatedButton
                    variant="secondary"
                    magneticStrength={0.2}
                    wrapperClassName="w-full sm:w-auto"
                    onClick={downloadCV}
                    className="w-full sm:w-auto px-2 sm:px-6 max-lg:h-12 text-sm max-lg:bg-transparent max-lg:shadow-none"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download CV</span>
                  </AnimatedButton>
                </div>

                {/* 1px Top-Bordered Factual Metadata Strip */}
                <dl className="hero-details max-w-2xl grid sm:flex sm:flex-wrap sm:items-start sm:gap-x-8 gap-y-3 sm:gap-y-4 pt-5 border-t border-border w-full mb-5 sm:mb-6">
                  <div>
                    <dt className="font-mono text-sm sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-ink-muted">
                      Projects
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-bold text-primary mt-0.5 tabular-nums">
                      {SHIPPED_PROJECTS_COUNT} shipped
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-sm sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-ink-muted">
                      Based In
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-bold text-foreground mt-0.5 tabular-nums">
                      Ethiopia · GMT+3
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-sm sm:text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-ink-muted">
                      Education
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-bold text-foreground mt-0.5">
                      B.Sc. Software Eng. · 4th Yr
                    </dd>
                  </div>
                </dl>

                {/* Circular Social Controls */}
                <div className="hero-socials flex flex-wrap items-center gap-2.5">
                  {socials.map((s) => (
                    <Magnetic key={s.label} strength={0.28}>
                      <a
                        href={s.href}
                        target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                        className="w-11 h-11 md:w-10 md:h-10 rounded-full border border-border bg-surface/85 flex items-center justify-center text-ink-secondary hover:text-primary hover:border-primary/60 hover:-translate-y-0.5 active:scale-[0.95] transition-all cursor-pointer shrink-0"
                        aria-label={s.label}
                      >
                        <s.icon size={16} aria-hidden="true" />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </div>

            {/* Keep the portrait alongside the name without narrowing the introduction. */}
            <div className="hero-photo col-start-2 row-start-2 lg:row-auto lg:col-span-5 min-w-0 relative">
              <div className="hero-portrait-stage w-full max-w-56 lg:max-w-[390px] mx-auto flex items-stretch justify-center">
                <div
                  data-tilt
                  className="portrait-monolith relative z-10 w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] border border-border-strong"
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
                  <div className="absolute inset-0">
                    <ImageReveal immediate className="w-full h-full">
                      <OptimizedPicture
                        src={heroImg}
                        alt="Yerosan Girma"
                        sizes="(max-width: 639px) 32vw, (max-width: 1023px) 224px, 390px"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                        className="w-full h-full object-cover object-[center_36%] lg:object-[center_28%] select-none brightness-[0.95] contrast-[1.04] saturate-[0.94]"
                      />
                    </ImageReveal>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop scroll indicator */}
        <FadeIn
          immediate
          delay={120}
          className="hidden lg:flex flex-col items-center gap-1.5 pointer-events-none select-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10"
        >
          <span className="font-mono text-[11px] font-semibold tracking-[0.26em] uppercase text-ink-muted">
            Scroll
          </span>
          <span className="hero__scroll-line !h-6" />
        </FadeIn>
      </section>

      {/* Restrained architectural capabilities marquee divider */}
      <FadeIn delay={60}>
        <div
          aria-hidden="true"
          ref={ribbonRef}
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
