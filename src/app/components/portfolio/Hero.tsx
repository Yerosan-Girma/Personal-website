import { useRef } from "react";
import { Github, Linkedin, Mail, ArrowRight, FileText, MapPin } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { OptimizedPicture } from "./OptimizedPicture";
import { Magnetic } from "./Magnetic";

interface HeroProps {
  onOpenResume: () => void;
}

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yerosan-girma-30005b37a", label: "LinkedIn" },
  { icon: Mail, href: "mailto:yerosang463@gmail.com", label: "Email" },
];

export function Hero({ onOpenResume }: HeroProps) {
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
      className="relative flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:py-24 min-h-[100svh] lg:min-h-[92svh] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[480px] h-[480px] rounded-full opacity-25 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--primary) 24%, transparent) 0%, transparent 68%)",
        }}
      />
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial copy column — renders immediately at opacity 1 for fast FCP/LCP */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-accent-emerald/[0.08] border border-accent-emerald/25 mb-6">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-emerald" />
              </span>
              <span className="font-mono text-[11px] font-bold tracking-[0.15em] uppercase text-foreground">
                Open to opportunities
              </span>
            </div>

            <div className="flex items-center gap-2.5 mb-2.5">
              <span aria-hidden="true" className="w-5 h-px bg-primary/70" />
              <p className="font-mono text-xs font-semibold tracking-[0.18em] uppercase text-primary">
                Hello, I'm
              </p>
            </div>

            <h1 className="type-display text-foreground mb-5">
              Yerosan{" "}
              <span className="font-editorial text-[1.12em] font-normal text-primary">
                Girma
              </span>
            </h1>

            <p className="text-xl sm:text-[26px] font-display font-semibold text-foreground tracking-tight leading-[1.26] mb-4 max-w-[38ch]">
              Crafting fast, reliable web apps
              <br className="hidden sm:inline" />{" "}
              <span className="text-primary sm:whitespace-nowrap">from clean UI to API.</span>
            </p>

            <p className="type-body text-ink-secondary mb-6 max-w-[50ch]">
              I focus on responsive user interfaces, predictable backend services, and real-time
              features built for everyday use.
            </p>

            <div className="flex flex-wrap items-center gap-2 mb-8">
              {[
                { label: "Interface Systems", dot: "bg-primary" },
                { label: "REST & Real-Time APIs", dot: "bg-accent-emerald" },
                { label: "Structured Data", dot: "bg-accent-warm" },
              ].map((pillar) => (
                <span
                  key={pillar.label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface/85 border border-border font-mono text-[11px] font-semibold text-ink-secondary"
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${pillar.dot} shrink-0`}
                    aria-hidden="true"
                  />
                  <span>{pillar.label}</span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2.5 h-11 px-6 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm transition-all cursor-pointer active:scale-[0.98] group shrink-0 shadow-[0_10px_28px_-8px_color-mix(in_oklch,var(--primary)_50%,transparent)]"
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
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-border-strong bg-surface hover:bg-surface-raised/60 hover:border-primary/60 text-foreground hover:text-primary font-semibold text-sm transition-colors cursor-pointer active:scale-[0.98] shrink-0"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>View CV</span>
                </button>
              </Magnetic>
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
              className="relative w-full max-w-[296px] sm:max-w-[380px] lg:max-w-[400px]"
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
                <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 z-20 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-surface/90 dark:bg-background/82 backdrop-blur-md border border-border-strong/70 shadow-md">
                  <div className="text-left min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                      Software Engineering
                    </p>
                    <p className="text-xs font-semibold text-foreground truncate">
                      Product & Systems Builder
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-surface-sunken border border-border font-mono text-[10px] font-bold text-ink-secondary shrink-0 tabular-nums">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald" aria-hidden="true" />
                    GMT+3
                  </span>
                </div>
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
