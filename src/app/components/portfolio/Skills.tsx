import { useState } from "react";
import { Code2, Server, Database, Wrench } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { TechIcon } from "./TechIcon";
import { SlideUp, StaggerContainer, StaggerItem } from "./Reveal";

interface SkillLogo {
  iconName: string;
  label: string;
}

interface SkillCategory {
  id: "frontend" | "backend" | "database" | "tools";
  step: string;
  label: string;
  subtitle: string;
  icon: typeof Code2;
  accentText: string;
  iconSurface: string;
  items: SkillLogo[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    step: "01",
    label: "Frontend",
    subtitle: "Interfaces & client architecture",
    icon: Code2,
    accentText: "text-primary",
    iconSurface: "border-primary/25 bg-primary/10 text-primary",
    items: [
      { iconName: "React.js", label: "React" },
      { iconName: "TypeScript", label: "TypeScript" },
      { iconName: "JavaScript", label: "JavaScript" },
      { iconName: "Tailwind CSS", label: "Tailwind" },
      { iconName: "HTML5", label: "HTML5" },
      { iconName: "CSS3", label: "CSS3" },
      { iconName: "Bootstrap", label: "Bootstrap" },
    ],
  },
  {
    id: "backend",
    step: "02",
    label: "Backend",
    subtitle: "APIs, auth & real-time events",
    icon: Server,
    accentText: "text-accent-emerald",
    iconSurface: "border-accent-emerald/25 bg-accent-emerald/10 text-accent-emerald",
    items: [
      { iconName: "Node.js", label: "Node.js" },
      { iconName: "Express.js", label: "Express" },
      { iconName: "REST APIs", label: "REST APIs" },
      { iconName: "Socket.IO", label: "Socket.IO" },
      { iconName: "WebSockets", label: "WebSockets" },
      { iconName: "JWT Auth", label: "JWT" },
      { iconName: "MVC Pattern", label: "MVC" },
    ],
  },
  {
    id: "database",
    step: "03",
    label: "Database",
    subtitle: "Schemas, queries & ORMs",
    icon: Database,
    accentText: "text-accent-violet",
    iconSurface: "border-accent-violet/25 bg-accent-violet/10 text-accent-violet",
    items: [
      { iconName: "PostgreSQL", label: "PostgreSQL" },
      { iconName: "MongoDB", label: "MongoDB" },
      { iconName: "Prisma ORM", label: "Prisma" },
      { iconName: "Mongoose", label: "Mongoose" },
      { iconName: "MySQL", label: "MySQL" },
    ],
  },
  {
    id: "tools",
    step: "04",
    label: "Tools",
    subtitle: "Tooling, testing & deployment",
    icon: Wrench,
    accentText: "text-primary",
    iconSurface: "border-primary/25 bg-primary/10 text-primary",
    items: [
      { iconName: "Git", label: "Git" },
      { iconName: "GitHub", label: "GitHub" },
      { iconName: "Vite", label: "Vite" },
      { iconName: "Vercel", label: "Vercel" },
      { iconName: "Render", label: "Render" },
      { iconName: "Postman", label: "Postman" },
      { iconName: "Docker", label: "Docker" },
    ],
  },
];

type FilterId = "all" | SkillCategory["id"];

export function Skills() {
  const [filter, setFilter] = useState<FilterId>("all");

  const totalSkills = skillCategories.reduce((sum, c) => sum + c.items.length, 0);
  const visibleCategories =
    filter === "all" ? skillCategories : skillCategories.filter((c) => c.id === filter);

  return (
    <section id="skills" className="relative">
      <div className="w-full mx-auto px-1.5 sm:px-4 lg:px-6 relative z-10">
        <div className="section-frame">
          <SectionHeader
            index="02"
            eyebrow="Skills"
            title="Tools &"
            titleAccent="technologies"
            align="left"
            accentTone="violet"
            lead="Technologies I use across frontend interfaces, backend APIs, databases, and deployment."
          />

          {/* Clean Category Filter Strip */}
          <SlideUp
            delay={40}
            className="mb-6 sm:mb-8"
          >
            <div
              className="flex flex-wrap items-center gap-2 pb-5 sm:pb-7 border-b border-border"
              role="tablist"
              aria-label="Filter technical skills by layer"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                onClick={() => setFilter("all")}
                className={`min-h-[44px] md:min-h-[40px] px-3.5 sm:px-4 rounded-full text-sm font-mono font-bold transition-all cursor-pointer active:scale-[0.96] inline-flex items-center gap-1.5 sm:gap-2 border ${
                  filter === "all"
                    ? "bg-[#c2410c] text-white border-[#c2410c] shadow-[0_6px_18px_-6px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                    : "bg-surface-sunken/80 text-ink-secondary border-border hover:border-border-strong hover:text-foreground"
                }`}
              >
                <span>All Layers</span>
                <span className="opacity-85 tabular-nums">{totalSkills}</span>
              </button>

              {skillCategories.map((cat) => {
                const isSelected = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(cat.id)}
                    className={`min-h-[44px] md:min-h-[40px] px-3.5 sm:px-4 rounded-full text-sm font-mono font-bold transition-all cursor-pointer active:scale-[0.96] inline-flex items-center gap-1.5 sm:gap-2 border ${
                      isSelected
                        ? "bg-[#c2410c] text-white border-[#c2410c] shadow-[0_6px_18px_-6px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                        : "bg-surface-sunken/80 text-ink-secondary border-border hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="opacity-85 tabular-nums">{cat.items.length}</span>
                  </button>
                );
              })}
            </div>
          </SlideUp>

          {/* Categorized Architectural Technology Grid — each category observes viewport independently */}
          <div className="space-y-7 sm:space-y-10">
            {visibleCategories.map((category, catIdx) => {
              const CategoryIcon = category.icon;
              return (
                <div
                  key={`${filter}-${category.id}`}
                  className={
                    catIdx > 0 ? "pt-7 sm:pt-9 border-t border-border-subtle" : ""
                  }
                >
                  <SlideUp delay={catIdx === 0 ? 40 : 0}>
                    <div className="flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-x-3 gap-y-1.5 mb-4 pb-3 border-b-2 border-primary/60 text-left">
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${category.iconSurface}`}
                        >
                          <CategoryIcon size={16} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm sm:text-xs font-semibold text-ink-muted tabular-nums">
                              {category.step}
                            </span>
                            <h3 className="font-display text-[19px] sm:text-xl font-bold text-foreground">
                              {category.label}
                            </h3>
                          </div>
                          <p className="text-sm text-ink-secondary leading-relaxed mt-0.5">
                            {category.subtitle}
                          </p>
                        </div>
                      </div>

                      <span className="font-mono text-sm sm:text-xs font-medium text-ink-muted tabular-nums shrink-0 pl-[46px] sm:pl-0 sm:pt-0">
                        0{category.items.length} technologies
                      </span>
                    </div>
                  </SlideUp>

                  <StaggerContainer
                    as="ul"
                    delayChildren={0.02}
                    staggerChildren={0.04}
                    className="grid grid-cols-2 gap-2 min-[360px]:gap-2.5 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3"
                  >
                    {category.items.map((skill) => (
                      <StaggerItem
                        key={skill.iconName}
                        as="li"
                        className="group card-base min-w-0 overflow-hidden flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-3 pl-2 pr-1.5 py-2.5 min-[360px]:px-3 sm:px-4 sm:py-3.5 min-h-[58px] sm:min-h-[64px]"
                      >
                        <span className="w-6 h-6 min-[360px]:w-8 min-[360px]:h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-surface-sunken border border-border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                          <TechIcon
                            name={skill.iconName}
                            className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4 sm:w-4.5 sm:h-4.5"
                          />
                        </span>
                        <span className="min-w-0 flex-1 text-[13px] min-[360px]:text-sm sm:text-[15px] font-bold text-foreground leading-snug break-normal group-hover:text-primary transition-colors">
                          {skill.label}
                        </span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
