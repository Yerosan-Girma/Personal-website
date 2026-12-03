import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

interface Tech {
  name: string;
  logo?: string;
  invertDark?: boolean;
  note?: string;
}

interface Category {
  id: string;
  label: string;
  color: string;
  techs: Tech[];
}

const categories: Category[] = [
  {
    id: "frontend",
    label: "Frontend",
    color: "text-cyan-700 dark:text-cyan-400 border-cyan-600/25 dark:border-cyan-500/25 bg-cyan-600/10 dark:bg-cyan-500/10",
    techs: [
      { name: "React.js", logo: `${DEVICON}/react/react-original.svg` },
      { name: "TypeScript", logo: `${DEVICON}/typescript/typescript-original.svg` },
      { name: "JavaScript", logo: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "Tailwind CSS", logo: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
      { name: "HTML5", logo: `${DEVICON}/html5/html5-original.svg` },
      { name: "CSS3", logo: `${DEVICON}/css3/css3-original.svg` },
      { name: "Bootstrap", logo: `${DEVICON}/bootstrap/bootstrap-original.svg` },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    color: "text-emerald-700 dark:text-emerald-400 border-emerald-600/25 dark:border-emerald-500/25 bg-emerald-600/10 dark:bg-emerald-500/10",
    techs: [
      { name: "Node.js", logo: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: "Express.js", logo: `${DEVICON}/express/express-original.svg`, invertDark: true },
      { name: "REST APIs", note: "Architecture" },
      { name: "WebSockets", note: "Real-time" },
      { name: "JWT Auth", note: "Security" },
      { name: "Socket.IO", note: "Real-time" },
      { name: "MVC Pattern", note: "Architecture" },
    ],
  },
  {
    id: "database",
    label: "Databases",
    color: "text-indigo-700 dark:text-indigo-400 border-indigo-600/25 dark:border-indigo-500/25 bg-indigo-600/10 dark:bg-indigo-500/10",
    techs: [
      { name: "PostgreSQL", logo: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: "MongoDB", logo: `${DEVICON}/mongodb/mongodb-original.svg` },
      { name: "MySQL", logo: `${DEVICON}/mysql/mysql-original.svg` },
      { name: "Prisma ORM", note: "ORM" },
      { name: "Mongoose", note: "ODM" },
    ],
  },
  {
    id: "tools",
    label: "Tools & DevOps",
    color: "text-amber-700 dark:text-amber-400 border-amber-600/25 dark:border-amber-500/25 bg-amber-600/10 dark:bg-amber-500/10",
    techs: [
      { name: "Git", logo: `${DEVICON}/git/git-original.svg` },
      { name: "GitHub", logo: `${DEVICON}/github/github-original.svg`, invertDark: true },
      { name: "Docker", logo: `${DEVICON}/docker/docker-original.svg` },
      { name: "Postman", logo: `${DEVICON}/postman/postman-original.svg` },
      { name: "Vercel", note: "Deployment" },
      { name: "Render", note: "Cloud Host" },
      { name: "Vite", logo: `${DEVICON}/vitejs/vitejs-original.svg` },
    ],
  },
];

function TechChip({ tech, inView, index }: { tech: Tech; inView: boolean; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.3, delay: 0.05 + index * 0.03 }}
      className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-surface-raised/80 dark:bg-surface-raised border border-border hover:border-cyan-500/50 dark:hover:border-cyan-400/40 transition-colors group cursor-default"
    >
      {tech.logo ? (
        <img
          src={tech.logo}
          alt={tech.name}
          loading="lazy"
          className={`w-4 sm:w-[18px] h-4 sm:h-[18px] object-contain shrink-0 ${tech.invertDark ? "dark:invert dark:brightness-200" : ""}`}
        />
      ) : (
        <span className="w-4 sm:w-[18px] h-4 sm:h-[18px] flex items-center justify-center shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400 transition-colors" />
        </span>
      )}
      <div className="min-w-0">
        <p className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white transition-colors truncate">
          {tech.name}
        </p>
        {tech.note && (
          <p className="font-mono text-[10px] font-medium text-slate-600 dark:text-slate-300 truncate">{tech.note}</p>
        )}
      </div>
    </motion.div>
  );
}

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="skills" ref={ref} className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <SectionGlow variant="violet-tr" />
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <SectionHeader
          number="02"
          eyebrow="Technical Skills"
          title="Technologies &"
          titleAccent="tools I use"
          align="left"
          lead="The stack I work with across frontend, backend, databases, and tooling."
        />

        <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + ci * 0.08 }}
              className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden"
            >
              {/* Category header */}
              <div className={`flex items-center gap-2 sm:gap-2.5 px-4 py-3 border-b border-border ${cat.color}`}>
                <span className="font-mono text-xs font-bold tracking-wider uppercase">
                  {cat.label}
                </span>
                <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200 ml-auto">
                  {cat.techs.length}
                </span>
              </div>

              {/* Tech chips grid */}
              <div className="p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {cat.techs.map((tech, ti) => (
                  <TechChip
                    key={tech.name}
                    tech={tech}
                    inView={inView}
                    index={ci * 7 + ti}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom context note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 text-center font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Actively learning: Prisma, Redis, CI/CD pipelines, cloud infrastructure
        </motion.p>
      </div>
    </section>
  );
}
