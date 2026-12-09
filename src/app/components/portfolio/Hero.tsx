import { useRef } from "react";
import { Github, Linkedin, Mail, ArrowRight, FileText, MapPin, Command } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { Magnetic } from "./Magnetic";

interface HeroProps {
  onOpenResume: () => void;
  onOpenCommand?: () => void;
}

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yerosan-girma-30005b37a", label: "LinkedIn" },
  { icon: Mail, href: "mailto:yerosang463@gmail.com", label: "Email" },
];

export function Hero({ onOpenResume, onOpenCommand }: HeroProps) {
  const monolithRef = useRef<HTMLDivElement>(null);

  const scrollTo = (id: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!monolithRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = monolithRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    monolithRef.current.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
  };

  const resetPortrait = () => {
    if (monolithRef.current) {
      monolithRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 min-h-[100svh] lg:min-h-[92svh] overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial copy column — renders immediately at opacity 1 for fast FCP/LCP */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border mb-6">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-emerald" />
              </span>
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase text-foreground">
                Open to opportunities
              </span>
            </div>

            <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-primary mb-2.5">
              Hello, I am
            </p>

            <h1 className="type-display text-foreground mb-5">
              Yerosan{" "}
              <span className="font-editorial text-[1.12em] font-normal text-primary">
                Girma
              </span>
            </h1>

            <p className="text-lg sm:text-2xl font-display font-semibold text-foreground tracking-tight leading-snug mb-4 max-w-[34ch]">
              Building full-stack web applications —{" "}
              <span className="text-primary">from UI to API</span>
            </p>

            <p className="type-body text-ink-secondary mb-8 max-w-[54ch]">
              I'm a Software Engineering student at{" "}
              <strong className="text-foreground font-semibold">Haramaya University</strong>,
              Addis Ababa. I build full-stack products with React, TypeScript, Node.js and
              PostgreSQL — including{" "}
              <strong className="text-foreground font-semibold">TeamFlow</strong>,{" "}
              <strong className="text-foreground font-semibold">Kiray Bet</strong>, and{" "}
              <strong className="text-foreground font-semibold">Digital Equb</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2.5 h-11 px-6 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-colors cursor-pointer active:scale-[0.98] group shrink-0"
                >
                  <span>View Projects</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>

              <Magnetic strength={0.14}>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border-strong bg-surface hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm transition-colors cursor-pointer active:scale-[0.98] shrink-0"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>View CV</span>
                </button>
              </Magnetic>

              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="hidden sm:inline-flex items-center gap-1.5 h-11 px-3.5 rounded-xl text-xs font-mono text-ink-muted hover:text-foreground transition-colors cursor-pointer"
                  aria-label="Open quick jump palette"
                >
                  <Command size={13} aria-hidden="true" />
                  <span>K</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-5 border-t border-border-subtle w-full max-w-md">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="w-11 h-11 md:w-10 md:h-10 rounded-xl border border-border bg-surface flex items-center justify-center text-ink-secondary hover:text-primary hover:border-primary/50 transition-colors cursor-pointer shrink-0"
                  aria-label={s.label}
                >
                  <s.icon size={16} aria-hidden="true" />
                </a>
              ))}
              <span className="flex items-center gap-1.5 font-mono text-xs font-medium text-ink-muted ml-1 sm:ml-2">
                <MapPin size={13} className="text-primary shrink-0" aria-hidden="true" />
                <span>Addis Ababa, Ethiopia</span>
              </span>
            </div>
          </div>

          {/* Art-directed portrait monolith — immediate render for fast LCP */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end lg:pt-2">
            <div
              onPointerMove={handlePortraitMove}
              onPointerLeave={resetPortrait}
              className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[400px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2.25rem_2.25rem_1.5rem_1.5rem] border border-border-strong/65 translate-x-2.5 translate-y-2.5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 rounded-full opacity-35 dark:opacity-30"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in oklch, var(--primary) 26%, transparent) 0%, transparent 66%)",
                }}
              />

              <div
                ref={monolithRef}
                className="portrait-monolith relative z-10 aspect-[4/5] border border-border-strong transition-transform duration-300 ease-out"
              >
                <OptimizedPicture
                  src={heroImg}
                  alt="Yerosan Girma"
                  sizes="(max-width: 640px) 330px, 400px"
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  width={400}
                  height={500}
                  className="w-full h-full object-cover object-[center_14%] select-none brightness-[0.94] contrast-[1.06] saturate-[0.92]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator shown on desktop lg+ so it never crowds tablet/mobile */}
      <div
        className="hidden lg:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-ink-muted pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase">scroll</span>
        <span className="w-px h-5 bg-gradient-to-b from-primary/60 to-transparent" />
      </div>
    </section>
  );
}
