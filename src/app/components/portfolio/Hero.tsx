import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, FileText, MapPin } from "lucide-react";
import heroImg from "../image/yeroimage1.jpg";
import { SectionGlow } from "./SectionGlow";

interface HeroProps {
  onOpenResume: () => void;
}

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yerosan-girma-30005b37a", label: "LinkedIn" },
  { icon: Mail, href: "mailto:yerosang463@gmail.com", label: "Email" },
];

export function Hero({ onOpenResume }: HeroProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative flex items-center justify-center pt-16 pb-8 sm:pt-20 sm:pb-12 min-h-screen sm:min-h-[85vh] overflow-hidden"
    >
      <SectionGlow variant="violet-tr" />
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/*
          Two-column on lg+: text left, portrait right
          Single column on mobile: text then portrait below
        */}
        <div className="flex flex-col lg:grid lg:grid-cols-[1fr_auto] lg:gap-10 lg:items-center gap-6">

          {/* ── Text column ── */}
          <div className="flex flex-col items-start text-left">

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                Open to opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.3, 1] }}
              className="mb-3"
            >
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted-foreground mb-2">
                Hello, I am
              </p>
              <h1 className="type-display font-display text-foreground leading-[1.04] break-words">
                Yerosan{" "}
                <span className="gradient-accent">Girma</span>
              </h1>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-xl font-display font-medium text-foreground/70 tracking-tight leading-snug mb-4"
            >
              Building full-stack web applications —{" "}
              <span className="text-cyan-500 dark:text-cyan-400">from UI to API</span>
            </motion.p>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.27 }}
              className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed mb-5 max-w-[50ch]"
            >
              I'm a Software Engineering student at{" "}
              <strong className="text-foreground/90 font-medium">Haramaya University</strong>,
              Addis Ababa. I build full-stack products with React, TypeScript, Node.js and
              PostgreSQL — including{" "}
              <strong className="text-foreground/90 font-medium">TeamFlow</strong>,{" "}
              <strong className="text-foreground/90 font-medium">Kiray Bet</strong>, and{" "}
              <strong className="text-foreground/90 font-medium">Digital Equb</strong>.
            </motion.p>

            {/* CTAs — compact buttons, NOT pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.33 }}
              className="flex flex-wrap items-center gap-2.5 mb-5"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-cyan-500 hover:bg-cyan-400 text-[#06070B] font-semibold text-sm transition-colors cursor-pointer active:scale-[0.98] group shrink-0"
              >
                <span>View Projects</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-border text-sm font-medium text-foreground hover:border-cyan-400/50 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors cursor-pointer active:scale-[0.98] shrink-0"
              >
                <FileText size={13} />
                <span>View CV</span>
              </button>
            </motion.div>

            {/* Socials + location */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="w-8 h-8 rounded-md border border-border flex items-center justify-center text-muted-foreground hover:text-cyan-500 dark:hover:text-cyan-400 hover:border-cyan-400/50 transition-colors cursor-pointer shrink-0"
                  aria-label={s.label}
                >
                  <s.icon size={14} />
                </a>
              ))}
              <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground/60">
                <MapPin size={11} />
                <span>Addis Ababa, Ethiopia</span>
              </span>
            </motion.div>
          </div>

          {/* ── Portrait ── hidden below lg ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.3, 1] }}
            className="hidden lg:flex shrink-0 flex-col items-center"
          >
            <div className="relative w-[250px] xl:w-[275px]">
              <div
                className="absolute -inset-5 rounded-[36px] bg-gradient-to-tr from-cyan-500/12 via-violet-500/8 to-transparent blur-2xl -z-10"
                aria-hidden="true"
              />
              <div className="relative rounded-[18px] overflow-hidden border border-white/[0.09]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={heroImg}
                    alt="Yerosan Girma — Full-Stack Developer"
                    className="w-full h-full object-cover object-[center_18%]"
                    loading="eager"
                    width={275}
                    height={344}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-sm border border-white/15">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-[11px] text-white/85">Full-Stack Dev</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/65 backdrop-blur-sm border border-white/10 px-3 py-2.5">
                    <p className="text-white text-sm font-semibold font-display">Yerosan Girma</p>
                    <p className="font-mono text-[11px] text-cyan-400 mt-0.5">B.Sc. Software Engineering</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground/35 pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-4 bg-gradient-to-b from-muted-foreground/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
