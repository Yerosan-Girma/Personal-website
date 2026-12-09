import { useState } from "react";
import { useReducedMotion } from "motion/react";
import { LayoutGrid, Code2, Server, Database, Wrench } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { TechIcon } from "./TechIcon";

interface Tech {
  name: string;
  note?: string;
}

interface Category {
  id: "frontend" | "backend" | "database" | "tools";
  label: string;
  shortLabel: string;
  summary: string;
  icon: typeof Code2;
  accentDot: string;
  accentText: string;
  techs: Tech[];
}

const categories: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    shortLabel: "Frontend",
    summary: "Component UIs, static typing, and responsive styling",
    icon: Code2,
    accentDot: "bg-primary",
    accentText: "text-primary",
    techs: [
      { name: "React.js", note: "UI Components" },
      { name: "TypeScript", note: "Type Safety" },
      { name: "JavaScript", note: "ES6+" },
      { name: "Tailwind CSS", note: "Utility CSS" },
      { name: "HTML5", note: "Markup" },
      { name: "CSS3", note: "Layouts" },
      { name: "Bootstrap", note: "UI Kit" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    shortLabel: "Backend",
    summary: "APIs, middleware pipelines, auth, and real-time events",
    icon: Server,
    accentDot: "bg-accent-emerald",
    accentText: "text-accent-emerald",
    techs: [
      { name: "Node.js", note: "Runtime" },
      { name: "Express.js", note: "API Framework" },
      { name: "REST APIs", note: "Architecture" },
      { name: "WebSockets", note: "Real-time" },
      { name: "Socket.IO", note: "Real-time" },
      { name: "JWT Auth", note: "Security" },
      { name: "MVC Pattern", note: "Architecture" },
    ],
  },
  {
    id: "database",
    label: "Databases",
    shortLabel: "Databases",
    summary: "Relational schemas, document models, and ORMs",
    icon: Database,
    accentDot: "bg-accent-warm",
    accentText: "text-accent-warm",
    techs: [
      { name: "PostgreSQL", note: "Relational SQL" },
      { name: "MongoDB", note: "Document DB" },
      { name: "MySQL", note: "Relational SQL" },
      { name: "Prisma ORM", note: "ORM" },
      { name: "Mongoose", note: "ODM" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Development Technologies",
    shortLabel: "Tools & Dev",
    summary: "Version control, API testing, bundling, and deployment",
    icon: Wrench,
    accentDot: "bg-primary",
    accentText: "text-primary",
    techs: [
      { name: "Git", note: "Version Control" },
      { name: "GitHub", note: "Collaboration" },
      { name: "Docker", note: "Containers" },
      { name: "Postman", note: "API Testing" },
      { name: "Vite", note: "Build Tool" },
      { name: "Vercel", note: "Deployment" },
      { name: "Render", note: "Cloud Host" },
    ],
  },
];

const marqueeTechs = categories.flatMap((c) => c.techs);

export function Skills() {
  const reducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<"all" | Category["id"]>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Technologies &"
          titleAccent="tools I use"
          align="left"
          lead="The stack I work with across frontend, backend, databases, and development tooling."
        />

        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="marquee-track relative mb-8 overflow-hidden py-3 border-y border-border-subtle"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div className="flex w-max animate-marquee gap-3">
              {[...marqueeTechs, ...marqueeTechs].map((tech, idx) => (
                <span
                  key={`${tech.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-surface text-xs font-mono font-semibold text-foreground shrink-0"
                >
                  <TechIcon name={tech.name} className="w-3.5 h-3.5" />
                  <span>{tech.name}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        <div
          className="flex flex-wrap items-center gap-1.5 mb-8 p-1.5 rounded-xl bg-surface border border-border w-fit max-w-full"
          role="tablist"
          aria-label="Filter skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-ink-secondary hover:text-foreground"
            }`}
          >
            <LayoutGrid size={14} aria-hidden="true" />
            <span>All</span>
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
                className={`inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-ink-secondary hover:text-foreground"
                }`}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1 ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
          }`}
        >
          {visibleCategories.map((cat) => {
            const CatIcon = cat.icon;
            return (
              <div
                key={cat.id}
                className="rounded-2xl border border-border bg-surface overflow-hidden text-left"
              >
                <div className="px-5 py-4 border-b border-border flex items-start justify-between gap-3 bg-surface-sunken">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${cat.accentDot} shrink-0`} />
                      <CatIcon size={15} className={cat.accentText} aria-hidden="true" />
                      <h3 className="font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-foreground truncate">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-muted mt-1">{cat.summary}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface border border-border font-mono text-[11px] font-bold text-foreground tabular-nums shrink-0">
                    {cat.techs.length}
                  </span>
                </div>

                <ul
                  className={`grid divide-y divide-border-subtle ${
                    visibleCategories.length === 1
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:divide-y-0"
                      : "grid-cols-1 sm:grid-cols-2 sm:divide-y-0"
                  }`}
                >
                  {cat.techs.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center gap-3 px-5 py-3.5 border-b border-border-subtle hover:bg-surface-raised/60 transition-colors"
                    >
                      <span className="w-8 h-8 rounded-lg bg-surface-sunken border border-border flex items-center justify-center shrink-0">
                        <TechIcon name={tech.name} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs sm:text-sm font-bold text-foreground truncate">
                          {tech.name}
                        </p>
                        {tech.note && (
                          <p className="font-mono text-[11px] text-ink-muted truncate">
                            {tech.note}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center font-mono text-xs font-medium text-ink-muted">
          Actively learning: Prisma, Redis, CI/CD pipelines, cloud infrastructure
        </p>
      </div>
    </section>
  );
}
