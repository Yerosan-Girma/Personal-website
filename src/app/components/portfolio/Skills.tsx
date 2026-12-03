import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import {
  LayoutGrid,
  Code2,
  Server,
  Database,
  Wrench,
  Radio,
  ShieldCheck,
  GitBranch,
  Layers,
  Cloud,
  Boxes,
} from "lucide-react";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

interface Tech {
  name: string;
  logo?: string;
  fallbackIcon?: typeof Code2;
  invertDark?: boolean;
  note?: string;
}

interface Category {
  id: "frontend" | "backend" | "database" | "tools";
  label: string;
  shortLabel: string;
  summary: string;
  icon: typeof Code2;
  accentBar: string;
  headerBg: string;
  dotColor: string;
  chipHoverBorder: string;
  chipGlow: string;
  techs: Tech[];
}

const categories: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    summary: "Component UIs, static typing, and responsive styling",
    icon: Code2,
    accentBar: "from-cyan-500 to-sky-500",
    headerBg: "text-cyan-700 dark:text-cyan-400 border-cyan-600/25 dark:border-cyan-500/25 bg-cyan-600/10 dark:bg-cyan-500/10",
    dotColor: "bg-cyan-500",
    chipHoverBorder: "hover:border-cyan-500/60 dark:hover:border-cyan-400/55",
    chipGlow: "group-hover:bg-cyan-500/10",
    techs: [
      { name: "React.js", logo: `${DEVICON}/react/react-original.svg`, note: "UI Components" },
      { name: "TypeScript", logo: `${DEVICON}/typescript/typescript-original.svg`, note: "Type Safety" },
      { name: "JavaScript", logo: `${DEVICON}/javascript/javascript-original.svg`, note: "ES6+" },
      { name: "Tailwind CSS", logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg`, note: "Utility CSS" },
      { name: "HTML5", logo: `${DEVICON}/html5/html5-original.svg`, note: "Markup" },
      { name: "CSS3", logo: `${DEVICON}/css3/css3-original.svg`, note: "Layouts" },
      { name: "Bootstrap", logo: `${DEVICON}/bootstrap/bootstrap-original.svg`, note: "UI Kit" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    summary: "APIs, middleware pipelines, auth, and real-time events",
    icon: Server,
    accentBar: "from-emerald-500 to-teal-500",
    headerBg: "text-emerald-700 dark:text-emerald-400 border-emerald-600/25 dark:border-emerald-500/25 bg-emerald-600/10 dark:bg-emerald-500/10",
    dotColor: "bg-emerald-500",
    chipHoverBorder: "hover:border-emerald-500/60 dark:hover:border-emerald-400/55",
    chipGlow: "group-hover:bg-emerald-500/10",
    techs: [
      { name: "Node.js", logo: `${DEVICON}/nodejs/nodejs-original.svg`, note: "Runtime" },
      { name: "Express.js", logo: `${DEVICON}/express/express-original.svg`, invertDark: true, note: "API Framework" },
      { name: "REST APIs", fallbackIcon: Layers, note: "Architecture" },
      { name: "WebSockets", fallbackIcon: Radio, note: "Real-time" },
      { name: "Socket.IO", fallbackIcon: Radio, note: "Real-time" },
      { name: "JWT Auth", fallbackIcon: ShieldCheck, note: "Security" },
      { name: "MVC Pattern", fallbackIcon: GitBranch, note: "Architecture" },
    ],
  },
  {
    id: "database",
    label: "Databases",
    shortLabel: "Databases",
    summary: "Relational schemas, document models, and ORMs",
    icon: Database,
    accentBar: "from-indigo-500 to-violet-500",
    headerBg: "text-indigo-700 dark:text-indigo-400 border-indigo-600/25 dark:border-indigo-500/25 bg-indigo-600/10 dark:bg-indigo-500/10",
    dotColor: "bg-indigo-500",
    chipHoverBorder: "hover:border-indigo-500/60 dark:hover:border-indigo-400/55",
    chipGlow: "group-hover:bg-indigo-500/10",
    techs: [
      { name: "PostgreSQL", logo: `${DEVICON}/postgresql/postgresql-original.svg`, note: "Relational SQL" },
      { name: "MongoDB", logo: `${DEVICON}/mongodb/mongodb-original.svg`, note: "Document DB" },
      { name: "MySQL", logo: `${DEVICON}/mysql/mysql-original.svg`, note: "Relational SQL" },
      { name: "Prisma ORM", fallbackIcon: Boxes, note: "ORM" },
      { name: "Mongoose", fallbackIcon: Database, note: "ODM" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Development Technologies",
    shortLabel: "Tools & Dev",
    summary: "Version control, API testing, bundling, and deployment",
    icon: Wrench,
    accentBar: "from-amber-500 to-orange-500",
    headerBg: "text-amber-700 dark:text-amber-400 border-amber-600/25 dark:border-amber-500/25 bg-amber-600/10 dark:bg-amber-500/10",
    dotColor: "bg-amber-500",
    chipHoverBorder: "hover:border-amber-500/60 dark:hover:border-amber-400/55",
    chipGlow: "group-hover:bg-amber-500/10",
    techs: [
      { name: "Git", logo: `${DEVICON}/git/git-original.svg`, note: "Version Control" },
      { name: "GitHub", logo: `${DEVICON}/github/github-original.svg`, invertDark: true, note: "Collaboration" },
      { name: "Docker", logo: `${DEVICON}/docker/docker-original.svg`, note: "Containers" },
      { name: "Postman", logo: `${DEVICON}/postman/postman-original.svg`, note: "API Testing" },
      { name: "Vite", logo: `${DEVICON}/vitejs/vitejs-original.svg`, note: "Build Tool" },
      { name: "Vercel", fallbackIcon: Cloud, note: "Deployment" },
      { name: "Render", fallbackIcon: Cloud, note: "Cloud Host" },
    ],
  },
];

function TechChip({
  tech,
  cat,
  index,
  reducedMotion,
}: {
  tech: Tech;
  cat: Category;
  index: number;
  reducedMotion: boolean | null;
}) {
  const FallbackIcon = tech.fallbackIcon ?? Code2;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 280,
        damping: 22,
        delay: Math.min(index * 0.03, 0.35),
      }}
      whileHover={reducedMotion ? undefined : { y: -3, scale: 1.015 }}
      whileTap={reducedMotion ? undefined : { scale: 0.985 }}
      className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-surface-raised/85 dark:bg-surface-raised border border-border ${cat.chipHoverBorder} transition-colors duration-200 cursor-default overflow-hidden`}
    >
      {/* Subtle hover shimmer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${cat.chipGlow}`}
      />

      {/* Animated Icon Container */}
      <motion.div
        whileHover={reducedMotion ? undefined : { rotate: -6, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 360, damping: 18 }}
        className="relative z-10 w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center shrink-0 shadow-xs"
      >
        {tech.logo ? (
          <img
            src={tech.logo}
            alt={tech.name}
            loading="lazy"
            className={`w-4.5 h-4.5 object-contain transition-transform duration-200 group-hover:scale-110 ${
              tech.invertDark ? "dark:invert dark:brightness-200" : ""
            }`}
          />
        ) : (
          <FallbackIcon
            size={16}
            className={`transition-transform duration-200 group-hover:scale-110 ${cat.headerBg.split(" ")[0]} ${cat.headerBg.split(" ")[1]}`}
            strokeWidth={2.2}
          />
        )}
      </motion.div>

      {/* Name + Context */}
      <div className="relative z-10 min-w-0 flex-1">
        <p className="font-mono text-xs sm:text-sm font-bold text-slate-950 dark:text-white truncate">
          {tech.name}
        </p>
        {tech.note && (
          <p className="font-mono text-[10px] font-semibold text-slate-600 dark:text-slate-300 truncate">
            {tech.note}
          </p>
        )}
      </div>

      {/* Subtle status dot on hover */}
      <span
        aria-hidden="true"
        className={`relative z-10 w-1.5 h-1.5 rounded-full ${cat.dotColor} opacity-45 group-hover:opacity-100 group-hover:scale-125 transition-all shrink-0`}
      />
    </motion.div>
  );
}

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<"all" | Category["id"]>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" ref={ref} className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <SectionGlow variant="violet-tr" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          number="02"
          eyebrow="Technical Skills"
          title="Technologies &"
          titleAccent="tools I use"
          align="left"
          lead="The stack I work with across frontend, backend, databases, and development tooling."
        />

        {/* Animated Category Filter Switcher */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="flex flex-wrap items-center gap-2 mb-6 sm:mb-8 p-1.5 rounded-2xl bg-surface border border-border shadow-sm w-fit max-w-full"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "text-white dark:text-[#06070B]"
                : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
            }`}
          >
            {selectedCategory === "all" && (
              <motion.span
                layoutId="skills-tab-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-cyan-600 dark:bg-cyan-500 shadow-sm"
              />
            )}
            <LayoutGrid size={14} className="relative z-10" />
            <span className="relative z-10">All</span>
          </button>

          {categories.map((cat) => {
            const Icon = cat.icon;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "text-white dark:text-[#06070B]"
                    : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-cyan-600 dark:bg-cyan-500 shadow-sm"
                  />
                )}
                <Icon size={14} className="relative z-10" />
                <span className="relative z-10">{cat.shortLabel}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Animated Category Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`grid gap-5 sm:gap-6 ${
              visibleCategories.length === 1 ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
            }`}
          >
            {visibleCategories.map((cat, ci) => {
              const CatIcon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.08 + ci * 0.07 }}
                  className="relative rounded-2xl border border-border bg-surface shadow-sm overflow-hidden"
                >
                  {/* Top animated accent line */}
                  <div className={`h-1 w-full bg-gradient-to-r ${cat.accentBar}`} aria-hidden="true" />

                  {/* Category header */}
                  <div className={`flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-border ${cat.headerBg}`}>
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        {!reducedMotion && (
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${cat.dotColor} opacity-60`} />
                        )}
                        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${cat.dotColor}`} />
                      </span>
                      <CatIcon size={16} strokeWidth={2.3} className="shrink-0" />
                      <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wider uppercase truncate">
                        {cat.label}
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface border border-border font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200 shrink-0">
                      {cat.techs.length}
                    </span>
                  </div>

                  {/* Category summary */}
                  <div className="px-4 sm:px-5 pt-3.5 pb-1">
                    <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                      {cat.summary}
                    </p>
                  </div>

                  {/* Interactive Tech chips grid */}
                  <div
                    className={`p-4 sm:p-5 grid gap-2.5 ${
                      visibleCategories.length === 1
                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                        : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    {cat.techs.map((tech, ti) => (
                      <TechChip
                        key={tech.name}
                        tech={tech}
                        cat={cat}
                        index={ci * 4 + ti}
                        reducedMotion={reducedMotion}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom context note */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-8 text-center font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Actively learning: Prisma, Redis, CI/CD pipelines, cloud infrastructure
        </motion.p>
      </div>
    </section>
  );
}
