import { useState, lazy, Suspense } from "react";
import { useNavigate } from "react-router";
import { Github, Linkedin, Mail, ArrowRight, FileText, Download } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { ParallaxMedia } from "./ParallaxMedia";
import { ParallaxSection } from "./ParallaxSection";
import { ImageReveal } from "./ImageReveal";
import { FadeIn } from "./Reveal";
import { Magnetic } from "./Magnetic";
import { AnimatedButton } from "./AnimatedButton";
import { BeamBorder } from "./BeamBorder";
import { scrollToSection } from "../../utils/springPhysics";
import { SHIPPED_PROJECTS_COUNT } from "../../data/portfolioMeta";

const PDFDownloader = lazy(() =>
  import("./PDFDownloader").then((m) => ({ default: m.PDFDownloader }))
);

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
  };
  return (
    <>
      <section
        id="home"
        className="relative flex flex-col justify-start lg:justify-center pt-[clamp(5.75rem,12svh,7.5rem)] pb-10 sm:pb-16 lg:pt-28 lg:pb-20 lg:min-h-[100svh] overflow-hidden"
      >
        {/* Architectural 3D perspective floor grid + ambient orbs + pointer radial spotlight */}
        <ParallaxSection
          distance={16}
          offset={["start start", "end start"]}
          className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-[60%]"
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

        <div className="mobile-container w-full mx-auto lg:px-10 xl:px-14 relative z-10">
          <div className="flex flex-col-reverse items-center lg:grid lg:grid-cols-12 lg:gap-12">
            <div className="w-full lg:flex lg:col-span-7 min-w-0 lg:flex-col lg:items-start text-center lg:text-left">
              <div className="hero-greeting flex justify-center items-center gap-2 mt-5 lg:mt-0 lg:mb-5">
                <span className="font-mono text-[15px] lg:text-xs font-medium lg:font-bold lg:tracking-[0.16em] lg:uppercase text-foreground">
                  Hello
                </span>
                <span aria-hidden="true" className="text-ink-muted">—</span>
                <span className="lg:hidden font-mono text-[15px] text-ink-secondary">
                  Open to opportunities
                </span>
                <span className="hidden lg:inline font-mono text-xs font-bold tracking-[0.16em] uppercase text-primary">
                  Full-Stack Developer · Software Engineering
                </span>
              </div>

              <div className="hero-identity mt-5 lg:mt-0">
                <h1 aria-label="Yerosan Girma" className="type-display text-foreground lg:mb-5">
                  <span className="block sm:inline lg:block lg:pb-0.5">Yerosan</span>{" "}
                  <span className="hero-name-outline block sm:inline lg:block lg:pb-1.5">Girma</span>
                </h1>
                <p className="lg:hidden mt-4 text-[clamp(1.3125rem,5.8vw,1.625rem)] font-semibold tracking-tight leading-tight">
                  Full-Stack Developer{" "}
                  <span className="block sm:inline mt-1 text-base sm:text-lg text-ink-secondary font-normal tracking-normal">
                    <span aria-hidden="true" className="hidden sm:inline">· </span>Software Engineering
                  </span>
                </p>
              </div>

              <div className="hero-summary mt-5 lg:mt-0 min-w-0 w-full">
                <div className="hero-copy">
                  <p className="hero-lead text-lg sm:text-xl lg:text-[26px] font-display font-bold text-foreground tracking-tight lg:leading-[1.28] mb-3 max-lg:mx-auto max-w-[36ch]">
                    I build full-stack web products engineered for{" "}
                    <span className="lg:text-ink-secondary lg:font-semibold">speed, clarity, and <span className="whitespace-nowrap">real-world use.</span></span>
                  </p>
                  <p className="hero-intro type-body text-ink-secondary mb-7 max-lg:mx-auto max-w-[58ch]">
                    4th-year Software Engineering student at{" "}
                    <strong className="lg:font-bold lg:text-foreground">Haramaya University</strong>{" "}
                    shipping{" "}
                    <strong className="lg:font-bold lg:text-foreground whitespace-nowrap">Kiray Bet</strong>,{" "}
                    <strong className="lg:font-bold lg:text-foreground">TeamFlow</strong>,{" "}
                    <strong className="lg:font-bold lg:text-foreground">Digital Equb</strong>, and{" "}
                    <strong className="lg:font-bold lg:text-foreground">WabiSeminar Live</strong>.
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="hero-actions grid grid-cols-[1.35fr_1fr] sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-3 mb-4 lg:mb-7 w-full sm:w-auto">
                  <Magnetic strength={0.26} className="w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => scrollToSection("projects")}
                      className="btn-primary relative overflow-hidden w-full sm:w-auto group max-sm:px-2 max-lg:h-[52px] max-lg:text-base max-[360px]:text-sm"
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
                    className="w-full sm:w-auto !px-2 sm:!px-6 text-sm max-lg:h-[52px] max-lg:text-[15px] max-lg:bg-transparent max-lg:shadow-none whitespace-nowrap"
                  >
                    <FileText size={14} aria-hidden="true" />
                    <span>View CV</span>
                  </AnimatedButton>

                  <AnimatedButton
                    variant="secondary"
                    magneticStrength={0.2}
                    wrapperClassName="col-span-2 justify-center"
                    onClick={handleDownloadPDF}
                    disabled={isGeneratingPDF}
                    aria-busy={isGeneratingPDF}
                    className="max-lg:border-0 max-lg:shadow-none max-lg:bg-transparent max-lg:px-0 max-lg:text-ink-secondary text-sm"
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>{isGeneratingPDF ? "Generating..." : "Download CV"}</span>
                  </AnimatedButton>
                </div>

                {isGeneratingPDF && (
                  <Suspense fallback={null}>
                    <PDFDownloader onComplete={() => setIsGeneratingPDF(false)} />
                  </Suspense>
                )}

                {/* 1px Top-Bordered Factual Metadata Strip */}
                <dl className="hero-details max-w-2xl max-lg:mx-auto grid sm:flex sm:flex-wrap sm:items-start sm:justify-center lg:justify-start sm:gap-x-8 gap-y-3 sm:gap-y-4 pt-5 border-t border-border w-full mb-5 sm:mb-6">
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
                    <dd className="font-display text-base sm:text-lg font-bold text-accent-violet mt-0.5">
                      B.Sc. Software Eng. · 4th Yr
                    </dd>
                  </div>
                </dl>

                {/* Circular Social Controls */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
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

            {/* The same portrait leads the mobile introduction and fills the desktop column. */}
            <div className="lg:col-span-5 min-w-0 relative">
              <div className="hero-portrait-stage w-[clamp(5rem,24vw,7rem)] lg:w-full mx-auto flex items-stretch justify-center lg:justify-end">
                <div
                  data-tilt
                  className="portrait-monolith relative z-10 w-full aspect-square lg:aspect-auto lg:h-[calc(100svh-8.5rem)] lg:min-h-[520px] lg:max-h-[820px] border border-border-strong"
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
                  <ParallaxMedia className="absolute inset-0 lg:-inset-y-[18px]" distance={14}>
                    <ImageReveal immediate className="w-full h-full">
                      <OptimizedPicture
                        src={heroImg}
                        alt="Yerosan Girma"
                        sizes="(max-width: 1023px) 112px, 40vw"
                        loading="eager"
                        fetchPriority="high"
                        decoding="sync"
                        className="w-full h-full object-cover object-[center_36%] lg:object-[center_16%] select-none brightness-[0.95] contrast-[1.04] saturate-[0.94]"
                      />
                    </ImageReveal>
                  </ParallaxMedia>
                </div>
              </div>
              <span aria-hidden="true" className="lg:hidden absolute right-[6%] bottom-[4%] w-[16%] aspect-square ring-[3px] ring-background bg-accent-emerald rounded-full" />
            </div>
          </div>
        </div>

        {/* Reference-style desktop scroll indicator */}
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
