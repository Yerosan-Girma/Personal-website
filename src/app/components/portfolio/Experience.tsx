import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { GraduationCap, Briefcase, Award, ChevronDown, FileText } from "lucide-react";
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
      className="relative pl-7 sm:pl-9 text-left"
    >
      {/* Node */}
      <div className="absolute left-[-5px] sm:left-[-6px] top-0.5 w-5 sm:w-6 h-5 sm:h-6 rounded-full border border-border bg-surface text-cyan-600 dark:text-cyan-400 flex items-center justify-center z-10">
        <Icon size={10} className="sm:w-[11px]" strokeWidth={2.2} />
      </div>

      <div className="pb-6 sm:pb-8 border-b border-border-subtle last:border-b-0 last:pb-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 sm:gap-x-4 gap-y-1 mb-1">
          <span className="font-mono text-[9px] sm:text-[11px] tracking-[0.14em] uppercase text-muted-foreground">
            {kindMeta[item.kind].label}
          </span>
          <span className="font-mono text-[9px] sm:text-[11px] text-muted-foreground/80">{item.period}</span>
        </div>

        <h3 className="text-base sm:text-lg lg:text-xl font-bold font-display text-foreground leading-snug">
          {item.title}
        </h3>
        <p className="text-xs sm:text-[13px] text-muted-foreground mt-0.5">
          <span className="text-cyan-600 dark:text-cyan-400">{item.org}</span>
          <span className="mx-1 text-muted-foreground/40">·</span>
          {item.location}
        </p>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2 max-w-[62ch]">
          {item.desc}
        </p>

        {/* Highlights toggle */}
        <div className="mt-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 font-mono text-[9px] sm:text-[11px] uppercase tracking-[0.12em] text-muted-foreground hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer py-1 min-h-[32px]"
            aria-expanded={expanded}
          >
            <span>Highlights</span>
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} className="inline-flex">
              <ChevronDown size={12} className="sm:w-[13px]" />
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
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 pb-1">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-cyan-500/60 shrink-0 mt-1.5" />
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
          {/* Vertical line */}
          <div className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/40 via-border to-transparent" />

          <div className="space-y-5 sm:space-y-6">
            {timeline.map((item, idx) => (
              <TimelineEntry key={idx} item={item} index={idx} trigger={inView} />
            ))}
          </div>
        </div>

        {/* Resume CTA */}
        {onOpenResume && (
          <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-border-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <p className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <FileText size={14} className="text-cyan-600 dark:text-cyan-400" />
              Need a printable copy?
            </p>
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 h-8 sm:h-9 min-h-[44px] sm:min-h-0 px-3 sm:px-4 rounded-lg border border-border text-foreground text-xs sm:text-sm font-medium hover:border-cyan-400/60 dark:hover:border-cyan-400/50 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer active:scale-[0.98]"
            >
              <FileText size={13} className="sm:w-[14px]" />
              <span>View & Print CV</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
