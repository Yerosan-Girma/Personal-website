import { useEffect, useRef, useState } from "react";
import {
  m,
  AnimatePresence,
  useReducedMotion,
  useInView,
  useMotionValue,
  useTransform,
  useAnimationFrame,
} from "motion/react";
import { Code2, Server, Database, Wrench } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { TechIcon } from "./TechIcon";
import { useTheme } from "../../context/ThemeContext";

interface SkillLogo {
  iconName: string;
  label: string;
  glow: string;
}

interface SkillSectionCard {
  id: "frontend" | "backend" | "database" | "tools";
  step: string;
  label: string;
  subtitle: string;
  icon: typeof Code2;
  accentColor: string;
  accentText: string;
  accentDot: string;
  cardBorder: string;
  badgeStyle: string;
  topGlowColor: string;
  beamGradient: string;
  orbitSpeed: number;
  items: SkillLogo[];
}

const skillSections: SkillSectionCard[] = [
  {
    id: "frontend",
    step: "01",
    label: "Frontend",
    subtitle: "Interfaces & client architecture",
    icon: Code2,
    accentColor: "var(--primary)",
    accentText: "text-primary",
    accentDot: "bg-primary",
    cardBorder:
      "border-primary/25 hover:border-primary/50 shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_8%,transparent),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    badgeStyle: "border-primary/30 bg-primary/10 text-primary",
    topGlowColor: "color-mix(in oklch, var(--primary) 16%, transparent)",
    beamGradient: "from-transparent via-primary to-transparent",
    orbitSpeed: 9,
    items: [
      { iconName: "React.js", label: "React", glow: "#61DAFB" },
      { iconName: "TypeScript", label: "TypeScript", glow: "#3178C6" },
      { iconName: "JavaScript", label: "JavaScript", glow: "#F7DF1E" },
      { iconName: "Tailwind CSS", label: "Tailwind", glow: "#06B6D4" },
      { iconName: "HTML5", label: "HTML5", glow: "#E34F26" },
      { iconName: "CSS3", label: "CSS3", glow: "#8B5CF6" },
      { iconName: "Bootstrap", label: "Bootstrap", glow: "#A78BFA" },
    ],
  },
  {
    id: "backend",
    step: "02",
    label: "Backend",
    subtitle: "APIs, auth & real-time events",
    icon: Server,
    accentColor: "var(--accent-emerald)",
    accentText: "text-accent-emerald",
    accentDot: "bg-accent-emerald",
    cardBorder:
      "border-accent-emerald/25 hover:border-accent-emerald/50 shadow-[0_0_0_1px_color-mix(in_oklch,var(--accent-emerald)_8%,transparent),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    badgeStyle: "border-accent-emerald/30 bg-accent-emerald/10 text-accent-emerald",
    topGlowColor: "color-mix(in oklch, var(--accent-emerald) 16%, transparent)",
    beamGradient: "from-transparent via-accent-emerald to-transparent",
    orbitSpeed: -8.5,
    items: [
      { iconName: "Node.js", label: "Node.js", glow: "#5FA04E" },
      { iconName: "Express.js", label: "Express", glow: "#94A3B8" },
      { iconName: "REST APIs", label: "REST APIs", glow: "#38BDF8" },
      { iconName: "Socket.IO", label: "Socket.IO", glow: "#94A3B8" },
      { iconName: "WebSockets", label: "WebSockets", glow: "#22D3EE" },
      { iconName: "JWT Auth", label: "JWT", glow: "#F59E0B" },
      { iconName: "MVC Pattern", label: "MVC", glow: "#34D399" },
    ],
  },
  {
    id: "database",
    step: "03",
    label: "Database",
    subtitle: "Schemas, queries & ORMs",
    icon: Database,
    accentColor: "var(--accent-warm)",
    accentText: "text-accent-warm",
    accentDot: "bg-accent-warm",
    cardBorder:
      "border-accent-warm/25 hover:border-accent-warm/50 shadow-[0_0_0_1px_color-mix(in_oklch,var(--accent-warm)_8%,transparent),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    badgeStyle: "border-accent-warm/30 bg-accent-warm/10 text-accent-warm",
    topGlowColor: "color-mix(in oklch, var(--accent-warm) 16%, transparent)",
    beamGradient: "from-transparent via-accent-warm to-transparent",
    orbitSpeed: 8,
    items: [
      { iconName: "PostgreSQL", label: "PostgreSQL", glow: "#60A5FA" },
      { iconName: "MongoDB", label: "MongoDB", glow: "#47A248" },
      { iconName: "Prisma ORM", label: "Prisma", glow: "#94A3B8" },
      { iconName: "Mongoose", label: "Mongoose", glow: "#F87171" },
      { iconName: "MySQL", label: "MySQL", glow: "#38BDF8" },
    ],
  },
  {
    id: "tools",
    step: "04",
    label: "Tools",
    subtitle: "Tooling, testing & deployment",
    icon: Wrench,
    accentColor: "var(--primary)",
    accentText: "text-primary",
    accentDot: "bg-primary",
    cardBorder:
      "border-primary/25 hover:border-primary/50 shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_8%,transparent),inset_0_1px_0_0_rgba(255,255,255,0.06)]",
    badgeStyle: "border-primary/30 bg-primary/10 text-primary",
    topGlowColor: "color-mix(in oklch, var(--primary) 16%, transparent)",
    beamGradient: "from-transparent via-primary to-transparent",
    orbitSpeed: -9,
    items: [
      { iconName: "Git", label: "Git", glow: "#F03C2E" },
      { iconName: "GitHub", label: "GitHub", glow: "#94A3B8" },
      { iconName: "Vite", label: "Vite", glow: "#9135FF" },
      { iconName: "Vercel", label: "Vercel", glow: "#94A3B8" },
      { iconName: "Render", label: "Render", glow: "#38BDF8" },
      { iconName: "Postman", label: "Postman", glow: "#FF6C37" },
      { iconName: "Docker", label: "Docker", glow: "#6172FF" },
    ],
  },
];

// Normalized SVG coordinate space (0..100) so ring, spokes, and nodes share exact geometry
const ORBIT_RADIUS_PCT = 35;
const SVG_CIRCUMFERENCE = 2 * Math.PI * ORBIT_RADIUS_PCT;

const LIGHT_GLOW_MAP: Record<string, string> = {
  "#61DAFB": "#0284C7",
  "#3178C6": "#1D4ED8",
  "#F7DF1E": "#B45309",
  "#06B6D4": "#0E7490",
  "#E34F26": "#C2410C",
  "#8B5CF6": "#6D28D9",
  "#A78BFA": "#7C3AED",
  "#5FA04E": "#15803D",
  "#94A3B8": "#334155",
  "#38BDF8": "#0369A1",
  "#22D3EE": "#0E7490",
  "#F59E0B": "#B45309",
  "#34D399": "#047857",
  "#60A5FA": "#1D4ED8",
  "#47A248": "#15803D",
  "#F87171": "#B91C1C",
  "#F03C2E": "#DC2626",
  "#9135FF": "#7E22CE",
  "#FF6C37": "#C2410C",
  "#6172FF": "#4338CA",
};

function getSkillGlow(glow: string, isDark: boolean) {
  if (isDark) return glow;
  return LIGHT_GLOW_MAP[glow] ?? glow;
}

function OrbitalSkillCard({
  section,
  sectionIdx,
  reducedMotion,
}: {
  section: SkillSectionCard;
  sectionIdx: number;
  reducedMotion: boolean | null;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, { amount: 0.2 });

  const [stepCount, setStepCount] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = section.items.length;
  const { isDark } = useTheme();
  const activeIdx = ((stepCount % total) + total) % total;
  const activeSkill = section.items[activeIdx];
  const activeGlow = getSkillGlow(activeSkill.glow, isDark);
  const SectionIcon = section.icon;

  // Smoothly rotatable orbit angle that pauses in-place on hover/focus
  const orbitAngle = useMotionValue(0);
  const counterOrbitAngle = useTransform(orbitAngle, (a) => -a);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || paused || !inView) return;
    // Cap delta so returning from a background tab doesn't cause a jump
    const clampedDelta = Math.min(delta, 50);
    orbitAngle.set(orbitAngle.get() + (clampedDelta / 1000) * section.orbitSpeed);
  });

  // Auto-advance the glowing pulse from one tech to the next along the circle
  useEffect(() => {
    if (reducedMotion || paused || !inView) return;
    const id = window.setInterval(() => {
      setStepCount((prev) => prev + 1);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reducedMotion, paused, inView]);

  // Traveling SVG comet tail ending right at the active tech node
  const segmentAngle = 360 / total;
  const tailFraction = 0.82;
  const tailLength = (SVG_CIRCUMFERENCE / total) * tailFraction;
  const tailStartOffset = -90 - segmentAngle * tailFraction;
  const targetArcRotation = stepCount * segmentAngle;

  const handleSelectNode = (idx: number) => {
    setStepCount((prev) => {
      const currentMod = ((prev % total) + total) % total;
      let diff = idx - currentMod;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      return prev + diff;
    });
  };

  return (
    <m.article
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, delay: sectionIdx * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={isDark ? undefined : { boxShadow: "var(--shadow-card)" }}
      className={`relative rounded-2xl sm:rounded-3xl border bg-surface dark:bg-surface/90 backdrop-blur-xs p-3.5 sm:p-6 overflow-hidden transition-colors duration-300 flex flex-col ${section.cardBorder}`}
    >
      {/* Top corner ambient radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-16 w-72 h-44 rounded-full opacity-55"
        style={{
          background: `radial-gradient(circle, ${section.topGlowColor} 0%, transparent 72%)`,
        }}
      />

      {/* Animated top border light-beam sweep */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[2px] overflow-hidden"
        >
          <m.div
            animate={{ x: ["-40%", "140%"] }}
            transition={{
              duration: 4.2,
              repeat: Infinity,
              repeatDelay: 1.8,
              ease: "easeInOut",
              delay: sectionIdx * 0.9,
            }}
            className={`h-full w-2/5 bg-gradient-to-r ${section.beamGradient}`}
          />
        </div>
      )}

      {/* Card Header */}
      <div className="relative z-10 flex items-center justify-between gap-3 pb-3.5 mb-2 border-b border-border-subtle">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${section.badgeStyle}`}
          >
            <SectionIcon size={17} aria-hidden="true" />
          </span>

          <div className="min-w-0 text-left">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold text-ink-muted tabular-nums">
                {section.step}
              </span>
              <span className={`w-1.5 h-1.5 rounded-full ${section.accentDot} shrink-0`} />
              <h3 className="font-display text-lg sm:text-xl font-bold text-foreground truncate">
                {section.label}
              </h3>
            </div>
            <p className="text-[11px] font-mono text-ink-muted truncate">{section.subtitle}</p>
          </div>
        </div>

        <span
          className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold uppercase tracking-wider shrink-0 tabular-nums ${section.badgeStyle}`}
        >
          0{total}
        </span>
      </div>

      {/* Orbital Ring Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-5 sm:py-6">
        <div className="relative w-full max-w-[296px] sm:max-w-[356px] aspect-square select-none">
          {/* Dynamic ambient glow tied to the currently highlighted tech */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-10 rounded-full transition-colors duration-500 opacity-35 dark:opacity-45 blur-xl"
            style={{
              background: `radial-gradient(circle, ${activeGlow}45 0%, transparent 70%)`,
            }}
          />

          {/* Rotating Orbit Layer (ring track, spokes, traveling pulse, and nodes) */}
          <m.div
            style={reducedMotion ? undefined : { rotate: orbitAngle }}
            className="absolute inset-0"
          >
            {/* Precision SVG Circuit Track & Animated Traveling Signal */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
              aria-hidden="true"
            >
              {/* Dashed base circular track */}
              <circle
                cx="50"
                cy="50"
                r={ORBIT_RADIUS_PCT}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.45"
                strokeDasharray="1.8 1.8"
                className="text-border-strong"
              />

              {/* Inner subtle guide ring */}
              <circle
                cx="50"
                cy="50"
                r="20.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.35"
                className="text-border-subtle"
              />

              {/* Radial spokes from center hub to each tech node */}
              {section.items.map((skill, idx) => {
                const rad = ((-90 + idx * (360 / total)) * Math.PI) / 180;
                const x1 = 50 + 20.5 * Math.cos(rad);
                const y1 = 50 + 20.5 * Math.sin(rad);
                const x2 = 50 + ORBIT_RADIUS_PCT * Math.cos(rad);
                const y2 = 50 + ORBIT_RADIUS_PCT * Math.sin(rad);
                const isActive = idx === activeIdx;

                return (
                  <line
                    key={skill.iconName}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isActive ? getSkillGlow(skill.glow, isDark) : "currentColor"}
                    strokeWidth={isActive ? "0.7" : "0.35"}
                    strokeOpacity={isActive ? 0.85 : 0.45}
                    className={isActive ? "transition-all duration-300" : "text-border"}
                  />
                );
              })}

              {/* Traveling circular beam moving step-by-step between tech nodes */}
              <m.g
                initial={false}
                animate={{ rotate: targetArcRotation }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 120, damping: 18 }
                }
                style={{ transformOrigin: "50px 50px" }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r={ORBIT_RADIUS_PCT}
                  fill="none"
                  stroke={activeGlow}
                  strokeWidth="1.15"
                  strokeLinecap="round"
                  strokeDasharray={`${tailLength} ${SVG_CIRCUMFERENCE}`}
                  transform={`rotate(${tailStartOffset} 50 50)`}
                  opacity={0.85}
                />
                {/* Leading luminous pulse dot arriving right on the active tech node */}
                <circle
                  cx="50"
                  cy={50 - ORBIT_RADIUS_PCT}
                  r="1.45"
                  fill={activeGlow}
                />
              </m.g>
            </svg>

            {/* Orbiting Tech Nodes (counter-rotated so icons & labels stay upright) */}
            {section.items.map((skill, idx) => {
              const angleDeg = -90 + idx * (360 / total);
              const rad = (angleDeg * Math.PI) / 180;
              const leftPct = 50 + ORBIT_RADIUS_PCT * Math.cos(rad);
              const topPct = 50 + ORBIT_RADIUS_PCT * Math.sin(rad);
              const isActive = idx === activeIdx;

              return (
                <div
                  key={skill.iconName}
                  style={{
                    left: `${leftPct.toFixed(3)}%`,
                    top: `${topPct.toFixed(3)}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <m.div style={reducedMotion ? undefined : { rotate: counterOrbitAngle }}>
                    <button
                      type="button"
                      onMouseEnter={() => handleSelectNode(idx)}
                      onFocus={() => {
                        setPaused(true);
                        handleSelectNode(idx);
                      }}
                      onBlur={() => setPaused(false)}
                      onClick={() => handleSelectNode(idx)}
                      aria-label={`Inspect ${skill.label} in ${section.label}`}
                      aria-pressed={isActive}
                      className="group/node relative block w-10 h-10 sm:w-12 sm:h-12 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
                    >
                      {/* Concentric active pulse halo locked around the circular icon */}
                      {isActive && (
                        <m.span
                          initial={reducedMotion ? false : { scale: 0.78, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 260, damping: 20 }
                          }
                          style={{
                            borderColor: getSkillGlow(skill.glow, isDark),
                            boxShadow: `0 0 18px -2px ${getSkillGlow(skill.glow, isDark)}80`,
                          }}
                          className="pointer-events-none absolute -inset-1.5 rounded-full border-2"
                          aria-hidden="true"
                        />
                      )}

                      <span
                        style={
                          isActive
                            ? {
                                borderColor: getSkillGlow(skill.glow, isDark),
                                boxShadow: `0 8px 20px -6px ${getSkillGlow(skill.glow, isDark)}55`,
                              }
                            : undefined
                        }
                        className={`relative z-10 w-full h-full rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? "bg-surface scale-110"
                            : "bg-surface-sunken/95 border-border-strong/75 group-hover/node:border-border-strong group-hover/node:scale-105"
                        }`}
                      >
                        <TechIcon name={skill.iconName} className="w-5 h-5 sm:w-6 sm:h-6" />
                      </span>

                      <span
                        className={`pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-1.5 py-0.5 rounded-md font-mono text-[9px] sm:text-[10px] font-semibold whitespace-nowrap border transition-colors ${
                          isActive
                            ? "bg-surface text-foreground border-border-strong shadow-xs"
                            : "bg-surface-sunken/90 text-ink-muted border-border-subtle group-hover/node:text-foreground"
                        }`}
                      >
                        {skill.label}
                      </span>
                    </button>
                  </m.div>
                </div>
              );
            })}
          </m.div>

          {/* Center Category & Active Tech Hub (fixed upright in the center) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-[104px] h-[104px] sm:w-[130px] sm:h-[130px] rounded-full bg-surface/95 border border-border-strong shadow-lg flex flex-col items-center justify-center p-2.5 text-center">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeSkill.iconName}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col items-center justify-center"
                >
                  <div
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-border flex items-center justify-center mb-1.5 bg-surface-sunken"
                    style={{ boxShadow: `0 0 16px -4px ${activeGlow}75` }}
                  >
                    <TechIcon name={activeSkill.iconName} className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <p className="font-display text-xs sm:text-sm font-bold text-foreground leading-tight max-w-[92px] sm:max-w-[110px] truncate">
                    {activeSkill.label}
                  </p>
                  <p className="font-mono text-[9px] sm:text-[10px] font-semibold text-ink-muted tabular-nums mt-0.5">
                    0{activeIdx + 1} / 0{total}
                  </p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle status footer */}
      <div className="relative z-10 pt-3 border-t border-border-subtle flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
        <span className="truncate">
          Active:{" "}
          <strong className="font-semibold text-foreground">{activeSkill.label}</strong>
        </span>
        <span className="shrink-0 text-[10px] uppercase tracking-wider">
          {paused ? "Paused" : "Orbiting"}
        </span>
      </div>
    </m.article>
  );
}

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="02"
          eyebrow="Skills"
          title="Tools &"
          titleAccent="technologies"
          align="left"
          lead="Technologies I use across frontend interfaces, backend APIs, databases, and deployment. Hover or tap any node to inspect."
        />

        {/* 2x2 grid of orbital skill cards: Frontend, Backend, Database, Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {skillSections.map((section, sectionIdx) => (
            <OrbitalSkillCard
              key={section.id}
              section={section}
              sectionIdx={sectionIdx}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
