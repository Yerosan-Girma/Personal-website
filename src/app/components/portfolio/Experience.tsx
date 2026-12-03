import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { GraduationCap, Briefcase, Award, ChevronDown, FileText, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";

interface TimelineItem {
  kind: "education" | "work" | "training";
  period: string;
  title: string;
  org: string;
  location: string;
  desc: string;
  highlights: string[];
}

const timeline: TimelineItem[] = [
  {
    kind: "education",
    period: "2021 – Present",
    title: "B.Sc. in Software Engineering",
    org: "Haramaya University",
    location: "Ethiopia",
    desc: "Coursework in computer science fundamentals, data structures and algorithms, software engineering methods, database design, and distributed systems.",
    highlights: [
      "Data Structures & Algorithm Optimization (Big-O analysis, trees, graphs, sorting)",
      "Object-Oriented Design & Software Architecture Patterns (MVC, Singleton, Factory)",
      "Relational & Document Database Management Systems (3NF, ACID, Indexing)",
      "Computer Networks, Operating Systems & Distributed Computing",
    ],
  },
  {
    kind: "work",
    period: "2023 – Present",
    title: "Freelance Full-Stack Developer",
    org: "Self-Employed",
    location: "Addis Ababa · Remote",
    desc: "Building full-stack web applications for freelance and personal projects with React, TypeScript, Node.js, and MongoDB. Focused on responsive interfaces, reusable components, and clear API design.",
    highlights: [
      "Developed application features across data models, API routes, and responsive interfaces",
      "Built REST APIs with JWT authentication and role-based access control",
      "Used WebSockets for real-time features in seminar and collaboration projects",
      "Checked responsive layouts at desktop, tablet, and mobile widths",
    ],
  },
  {
    kind: "training",
    period: "2024",
    title: "Full Stack Development Bootcamp",
    org: "WabSkills",
    location: "Intensive Program",
    desc: "Hands-on, immersive bootcamp covering modern web technologies, production deployment workflows, agile collaboration, and building full-stack applications with the MERN stack.",
    highlights: [
      "React application structure and state management",
      "Express.js middleware pipelines, controllers, and error-handling architecture",
      "MongoDB document modeling, schema validation, and indexing",
      "Cloud deployment on Vercel and Render with continuous delivery",
    ],
  },
  {
    kind: "training",
    period: "2023",
    title: "The Complete Web Developer Bootcamp",
    org: "Udemy",
    location: "Online Certification",
    desc: "Coursework covering modern JavaScript, asynchronous programming, component fundamentals, and backend service integration.",
    highlights: [
      "Modern JavaScript ES6+ foundations, asynchronous promises & event loops",
      "Component-based architecture, unidirectional data flow, and props/state",
      "RESTful service creation with Node.js and Express",
      "Client-server request lifecycle management and basic security practices",
    ],
  },
];

const kindMeta = {
  education: { icon: GraduationCap, label: "Education" },
  work: { icon: Briefcase, label: "Experience" },
  training: { icon: Award, label: "Training" },
} as const;

function TimelineEntry({ item, index, trigger }: { item: TimelineItem; index: number; trigger: boolean }) {
  const [expanded, setExpanded] = useState(index < 2);
  const Icon = kindMeta[item.kind].icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={trigger ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
      className="relative flex items-start gap-3.5 sm:gap-7 text-left"
    >
      {/* Bold Rounded-Square Node */}
      <div className="relative z-10 w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-indigo-600 text-white border-4 border-background shadow-md shadow-indigo-600/25 flex items-center justify-center shrink-0">
        <Icon size={20} className="sm:w-6 sm:h-6" strokeWidth={2.2} />
      </div>

      {/* Elevated High-Contrast Card */}
      <div className="flex-1 min-w-0 rounded-2xl sm:rounded-3xl p-4 sm:p-7 bg-surface border border-border shadow-sm hover:border-cyan-500/45 dark:hover:border-indigo-400/45 transition-colors">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.14em] uppercase text-indigo-600 dark:text-indigo-400">
            {kindMeta[item.kind].label}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-surface-raised border border-border font-mono text-[11px] font-bold text-slate-800 dark:text-slate-200">
            {item.period}
          </span>
        </div>

        <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold font-display text-slate-950 dark:text-white leading-snug">
          {item.title}
        </h3>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1">
          <span className="text-cyan-700 dark:text-cyan-400 font-bold">{item.org}</span>
          <span className="mx-1.5 text-slate-400 dark:text-slate-500">·</span>
          <span>{item.location}</span>
        </p>

        <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed mt-3 max-w-[64ch]">
          {item.desc}
        </p>

        {/* Highlights toggle */}
        <div className="mt-4 pt-3.5 border-t border-border-subtle">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-slate-900 dark:text-slate-100 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer py-1 min-h-[36px]"
            aria-expanded={expanded}
          >
            <span>Highlights</span>
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} className="inline-flex">
              <ChevronDown size={14} strokeWidth={2.4} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden"
              >
                <ul className="space-y-2.5 pt-2.5 pb-1">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                      <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

interface ExperienceProps {
  onOpenResume?: () => void;
}

export function Experience({ onOpenResume }: ExperienceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" ref={ref} className="py-12 sm:py-16 lg:py-24 relative overflow-hidden">
      <SectionGlow variant="emerald-tr" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          number="04"
          eyebrow="Background"
          title="Education &"
          titleAccent="experience"
          align="left"
          lead="Degree coursework, freelance full-stack work, and technical training."
        />

        <div className="relative">
          {/* Vertical spine */}
          <div className="absolute left-[21px] sm:left-[27px] top-3 bottom-3 w-0.5 bg-slate-200 dark:bg-slate-800" />

          <div className="space-y-6 sm:space-y-8">
            {timeline.map((item, idx) => (
              <TimelineEntry key={idx} item={item} index={idx} trigger={inView} />
            ))}
          </div>
        </div>

        {/* Resume CTA */}
        {onOpenResume && (
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <p className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              <FileText size={15} className="text-cyan-700 dark:text-cyan-400" />
              Need a printable copy?
            </p>
            <button
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 h-10 min-h-[44px] sm:min-h-0 px-4 rounded-lg border border-border bg-surface text-slate-900 dark:text-white text-sm font-semibold hover:border-cyan-500/60 dark:hover:border-cyan-400/50 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <FileText size={14} />
              <span>View & Print CV</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
