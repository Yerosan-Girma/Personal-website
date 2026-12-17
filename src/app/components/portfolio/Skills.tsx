import { useState } from "react";
import { Code2, Server, Database, Wrench } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { TechIcon } from "./TechIcon";
import { ScrollReveal, SlideUp, StaggerContainer, StaggerItem } from "./Reveal";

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
    <section id="skills" className="py-5 sm:py-7 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="section-frame rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden">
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
          <ScrollReveal
            variant="slideInDown"
            mobileVariant="fade"
            delay={60}
            className="mb-8"
          >
            <div
              className="flex flex-wrap items-center gap-2 pb-7 border-b border-border"
              role="tablist"
              aria-label="Filter technical skills by layer"
            >
              <button
                type="button"
                role="tab"
                aria-selected={filter === "all"}
                onClick={() => setFilter("all")}
                className={`h-10 px-4 rounded-full text-[13px] font-mono font-semibold transition-all cursor-pointer active:scale-[0.96] inline-flex items-center gap-2 border ${
                  filter === "all"
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_6px_18px_-6px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                    : "bg-surface-sunken/80 text-ink-secondary border-border hover:border-border-strong hover:text-foreground"
                }`}
              >
                <span>All Layers</span>
                <span className="opacity-75 tabular-nums">{totalSkills}</span>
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
                    className={`h-10 px-4 rounded-full text-[13px] font-mono font-semibold transition-all cursor-pointer active:scale-[0.96] inline-flex items-center gap-2 border ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-[0_6px_18px_-6px_color-mix(in_srgb,var(--primary)_45%,transparent)]"
                        : "bg-surface-sunken/80 text-ink-secondary border-border hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="opacity-75 tabular-nums">{cat.items.length}</span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Categorized Architectural Technology Grid — each category observes viewport independently */}
          <div className="space-y-8 sm:space-y-10">
            {visibleCategories.map((category, catIdx) => {
              const CategoryIcon = category.icon;
              return (
                <div
                  key={`${filter}-${category.id}`}
                  className={
                    catIdx > 0 ? "pt-8 sm:pt-9 border-t border-border-subtle" : ""
                  }
                >
                  <SlideUp delay={catIdx === 0 ? 40 : 0}>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b-2 border-primary/60 text-left">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${category.iconSurface}`}
                        >
                          <CategoryIcon size={16} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold text-ink-muted tabular-nums">
                              {category.step}
                            </span>
                            <h3 className="font-display text-base sm:text-lg font-bold text-foreground">
                              {category.label}
                            </h3>
                          </div>
                          <p className="text-xs text-ink-muted truncate">{category.subtitle}</p>
                        </div>
                      </div>

                      <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                        0{category.items.length} technologies
                      </span>
                    </div>
                  </SlideUp>

                  {/* Clean horizontal logo + label tiles inspired by reference site */}
                  <StaggerContainer
                    as="ul"
                    delayChildren={0.04}
                    staggerChildren={0.045}
                    className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
                  >
                    {category.items.map((skill) => (
                      <StaggerItem
                        key={skill.iconName}
                        as="li"
                        variant="scale"
                        className="group card-base flex items-center gap-3 px-4 py-3.5 min-h-[64px]"
                      >
                        <span className="w-9 h-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
                          <TechIcon name={skill.iconName} className="w-4.5 h-4.5" />
                        </span>
                        <span className="text-sm sm:text-[15px] font-semibold text-foreground truncate group-hover:text-primary transition-colors">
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
